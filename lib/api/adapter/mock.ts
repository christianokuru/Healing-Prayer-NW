import type { Api } from "@/lib/api/contracts"
import { DEMO_ADMIN, mockApi, resetMockData } from "@/lib/api/mock"

import type { DemoTools } from "./types"

/** Demo builds only (NEXT_PUBLIC_API_MODE=demo): the browser mock, its demo login and reset. */
export const adapterApi: Api = mockApi
export const demoTools: DemoTools | null = { admin: DEMO_ADMIN, reset: resetMockData }
