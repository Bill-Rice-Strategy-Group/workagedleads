import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

export const client = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
    })
  : null;

/**
 * Same project, uncached API host (<id>.api.sanity.io rather than
 * <id>.apicdn.sanity.io). sanityFetch uses it for the last retry only: every
 * failure Vercel logged was a connect timeout, TLS reset or closed socket on
 * the CDN host's single address, from at least six regions. The live API is a
 * separate host, so a CDN-side blip no longer fails the read. Not for general
 * use: it is slower and counts against the uncached API quota.
 */
export const fallbackClient = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
    })
  : null;
