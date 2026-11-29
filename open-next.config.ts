import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// No incremental cache is configured on purpose: every page reads the database
// fresh on each request, so stock and prices are always current after an order
// or a dashboard change. (An R2 cache + D1 tag cache can be added later if the
// store grows and needs it.)
export default defineCloudflareConfig({});
