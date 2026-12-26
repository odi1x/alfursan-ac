import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// The Cloudflare build uses the default `npm run build` (Turbopack):
// the Prisma workerd-runtime client imports its query compiler via
// `import("./query_compiler_*.wasm?module")`, which Turbopack understands
// natively. A webpack build cannot process that import and is not supported
// for this setup (see opennext.js.org/cloudflare/howtos/db).
export default defineCloudflareConfig({});