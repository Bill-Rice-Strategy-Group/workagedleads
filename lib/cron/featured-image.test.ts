import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { pickPhoto } from "./featured-image";

/**
 * 2026-12-09 audit: the credit backfill gave four photos to three posts each,
 * because the picker only avoided photos used earlier in the same hourly run.
 * 26 of the first 36 posts also went to one photographer. Bill: "give each
 * post its own photo."
 */

function photo(id: string, user: string, alt = "a woman on a phone call at a desk") {
  return {
    id,
    urls: { raw: `https://images.unsplash.com/${id}` },
    links: { download_location: `https://api.unsplash.com/photos/${id}/download` },
    user: { name: user },
    alt_description: alt,
  };
}

describe("pickPhoto", () => {
  test("never returns a photo already used on any post", () => {
    const photos = [photo("a", "Ann"), photo("b", "Bo")];
    const picked = pickPhoto(photos, new Set(["a"]), new Map());
    assert.equal(picked?.id, "b");
  });

  test("returns null when every result is used, so the caller tries more results instead of repeating", () => {
    const photos = [photo("a", "Ann"), photo("b", "Bo")];
    assert.equal(pickPhoto(photos, new Set(["a", "b"]), new Map()), null);
  });

  test("prefers a photographer we've used less, when the photos score the same", () => {
    const photos = [photo("a", "Vitaly Gariev"), photo("b", "Helena Lopes")];
    const used = new Map([["Vitaly Gariev", 20]]);
    assert.equal(pickPhoto(photos, new Set(), used)?.id, "b");
  });

  test("still picks a clearly better photo from a frequent photographer over a poor one", () => {
    const good = photo("a", "Vitaly Gariev", "a man on a phone call with a client in an office");
    const poor = photo("b", "Helena Lopes", "abstract texture background pattern");
    const used = new Map([["Vitaly Gariev", 1]]);
    assert.equal(pickPhoto([poor, good], new Set(), used)?.id, "a");
  });
});
