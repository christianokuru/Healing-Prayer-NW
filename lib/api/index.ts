import { liveApi } from "@/lib/api/live"

/** The FastAPI backend, through this site's /api bridge (API_URL). */
export const defaultApi = liveApi

export type { Api } from "@/lib/api/contracts"
