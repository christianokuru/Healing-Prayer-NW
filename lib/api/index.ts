import { adapterApi } from "@/lib/api/adapter"

/**
 * The FastAPI backend, through this site's /api bridge (API_URL), or the browser
 * demo when NEXT_PUBLIC_API_MODE=demo (see lib/config/demo.ts and next.config.ts).
 */
export const defaultApi = adapterApi

export { isDemoApi } from "@/lib/config/demo"
export type { Api } from "@/lib/api/contracts"
