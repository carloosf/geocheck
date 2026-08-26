export interface RecommendationResponse {
	generatedAt: string
	items: Array<{
		alert: string
		recommendation: string
		priority: boolean
		resolved: boolean
	}>
}
