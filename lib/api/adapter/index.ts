/**
 * The adapter for this build: the real API. next.config.ts points this import at
 * `mock.ts` only when NEXT_PUBLIC_API_MODE=demo, so demo data and logins never
 * reach a normal build.
 */
export { adapterApi, demoTools } from "./live"
