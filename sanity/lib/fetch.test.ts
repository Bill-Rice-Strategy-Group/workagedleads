import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readWithRetry } from "./fetch";
import type { RetryOptions } from "./retry";

const fast: RetryOptions = { attempts: 4, timeoutMs: 1_000, baseDelayMs: 1, sleep: async () => {} };

function fetchFailed(code: string): Error {
  const err = new TypeError("fetch failed");
  (err as Error & { cause: object }).cause = { code };
  return err;
}

/** A client that records calls and answers from a script. */
function fakeClient(name: string, log: string[], answer: () => unknown) {
  return {
    async fetch<T>(query: string): Promise<T> {
      log.push(`${name}:${query}`);
      return answer() as T;
    },
  };
}

describe("readWithRetry", () => {
  test("reads from the CDN client when it answers", async () => {
    const log: string[] = [];
    const cdn = fakeClient("cdn", log, () => "doc");
    const api = fakeClient("api", log, () => "unused");
    assert.equal(await readWithRetry("q", {}, cdn, api, fast), "doc");
    assert.deepEqual(log, ["cdn:q"]);
  });

  test("moves to the uncached API host for the last attempt only", async () => {
    // The CDN host's single address was the source of every logged failure;
    // the last try goes to a different host.
    const log: string[] = [];
    const cdn = fakeClient("cdn", log, () => {
      throw fetchFailed("ETIMEDOUT");
    });
    const api = fakeClient("api", log, () => "doc");
    assert.equal(await readWithRetry("q", {}, cdn, api, fast), "doc");
    assert.deepEqual(log, ["cdn:q", "cdn:q", "cdn:q", "api:q"]);
  });

  test("still rethrows when the fallback fails too", async () => {
    // Rethrowing keeps ISR's last good page; returning null would cache a 404.
    const log: string[] = [];
    const down = () => {
      throw fetchFailed("ECONNRESET");
    };
    await assert.rejects(
      readWithRetry("q", {}, fakeClient("cdn", log, down), fakeClient("api", log, down), fast),
      /fetch failed/
    );
    assert.equal(log.length, 4);
  });

  test("stays on the CDN client when there is no fallback", async () => {
    const log: string[] = [];
    let calls = 0;
    const cdn = fakeClient("cdn", log, () => {
      if (++calls < 4) throw fetchFailed("ECONNRESET");
      return "doc";
    });
    assert.equal(await readWithRetry("q", {}, cdn, null, fast), "doc");
    assert.deepEqual(log, ["cdn:q", "cdn:q", "cdn:q", "cdn:q"]);
  });

  test("does not touch the fallback for a query error", async () => {
    const log: string[] = [];
    const cdn = fakeClient("cdn", log, () => {
      throw Object.assign(new Error("bad query"), { statusCode: 400 });
    });
    await assert.rejects(readWithRetry("q", {}, cdn, fakeClient("api", log, () => "x"), fast), /bad query/);
    assert.deepEqual(log, ["cdn:q"]);
  });
});
