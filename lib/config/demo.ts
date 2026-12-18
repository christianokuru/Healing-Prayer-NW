/**
 * Set NEXT_PUBLIC_API_MODE=demo at build time for a preview with sample data kept in
 * the visitor's browser and no backend. Normal builds (and every Docker build) use the real API.
 */
export const isDemoApi = process.env.NEXT_PUBLIC_API_MODE === "demo"
