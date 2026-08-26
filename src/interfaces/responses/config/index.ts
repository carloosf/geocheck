export interface ConfigLimitsGetResponse {
	temperature: { min: number | null; max: number | null }
	moisture: { min: number | null; max: number | null }
	conductivity: { min: number | null; max: number | null }
	nitrogen: { min: number | null; max: number | null }
	phosphorus: { min: number | null; max: number | null }
	potassium: { min: number | null; max: number | null }
	ph: { min: number | null; max: number | null }
}

export interface ConfigPhenologicalStageGetResponse {
	phenologicalStage: string | null
}

export interface ConfigGetResponse {
	limits: ConfigLimitsGetResponse
	phenologicalStage: ConfigPhenologicalStageGetResponse
}
export interface ConfigLimitsDefaultGetResponse {
	temperatureMax: string | null
	temperatureMin: string | null
	conductivityMax: string | null
	conductivityMin: string | null
	moistureMax: string | null
	moistureMin: string | null
	phMax: string | null
	phMin: string | null
	phosphorusMax: string | null
	phosphorusMin: string | null
	nitrogenMax: string | null
	nitrogenMin: string | null
	potassiumMax: string | null
	potassiumMin: string | null
}

export interface ConfigLimitsPutRequest {
	limits: ConfigLimitsGetResponse
}

export interface ConfigPhenologicalStagePutRequest {
	phenologicalStage: ConfigPhenologicalStageGetResponse
}

export interface ConfigPutRequest {
	limits: ConfigLimitsGetResponse
	phenologicalStage: ConfigPhenologicalStageGetResponse
}
