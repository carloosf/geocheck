import type { RefObject } from 'react'
import type { EvapotranspirationResponse } from './responses/evapotranspiration'
import type { NotificationsGetResponse } from './responses/notifications'
import type { PhenologyStageResponse } from './responses/phenologyPhase'
import type { SensorsGetResponse } from './responses/sensors'
import type { CountSensitivity, InferenceResult, Point, SystemNotice } from './types'

export interface ActivationStore extends ActivationState, ActivationActions {}

interface ActivationState {
	sensorTab: 'datasheet' | 'historic' | 'dashboard'
	sideMenuOpen: boolean
	meteorologicStationSubMenuOpen: boolean
	soilSensingSubMenuOpen: boolean
	mapPickerOpen: boolean
	NotificationsOptionsOpen: boolean
	heatmapOptionsOpen: boolean
}
interface ActivationActions {
	setState: <k extends keyof ActivationState>(key: k, value: ActivationState[k]) => void
	closeSubMenu: <
		k extends keyof Pick<
			ActivationState,
			'meteorologicStationSubMenuOpen' | 'soilSensingSubMenuOpen'
		>,
	>(
		key?: k,
	) => void
}

export interface EvapotranspirationStore
	extends EvapotranspirationState,
		EvapotranspirationActions {}

interface EvapotranspirationState {
	evapotranspiration: Array<EvapotranspirationResponse>
}

interface EvapotranspirationActions {
	setState: <k extends keyof EvapotranspirationState>(
		key: k,
		value: EvapotranspirationState[k],
	) => void
}

export interface LimitStore extends LimitState, LimitActions {}

interface LimitState {
	temperatureMin: string
	temperatureMax: string
	moistureMin: string
	moistureMax: string
	conductivityMin: string
	conductivityMax: string
	phMin: string
	phMax: string
	phosphorusMin: string
	phosphorusMax: string
	nitrogenMin: string
	nitrogenMax: string
	potassiumMin: string
	potassiumMax: string
	angleMin: string
	angleMax: string
	velocityMin: string
	velocityMax: string
	humidityMin: string
	humidityMax: string
	counterMin: string
	counterMax: string
	internalTemperatureMin: string
	internalTemperatureMax: string
}

interface LimitActions {
	setState: <k extends keyof LimitState>(key: k, value: LimitState[k]) => void
}

export interface MeasurementStore extends MeasurementState, MeasurementActions {}

export type SensorMode = 'temperature' | 'ph' | 'moisture' | 'nitrogen' | 'phosphorus' | 'potassium'
interface MeasurementState {
	sensorMode: SensorMode
	day: string
	hour: string
}

interface MeasurementActions {
	setState: <k extends keyof MeasurementState>(key: k, value: MeasurementState[k]) => void
}

export interface MeteorologicStore extends MeteorologicState, MeteorologicActions {}

interface MeteorologicState {
	coordinates: {
		lat: number
		lng: number
	}
}

interface MeteorologicActions {
	setState: <k extends keyof MeteorologicState>(key: k, value: MeteorologicState[k]) => void
}

export interface NotificationsStore extends NotificationsState, NotificationsActions {}

interface NotificationsState {
	notifications: Array<NotificationsGetResponse>
	filtredNotifications: Array<NotificationsGetResponse>
	lastNotifications: Array<NotificationsGetResponse>
	newNotifications: number
	totalNotifications: number
	offset: number
	limit: number
}

interface NotificationsActions {
	setState: <k extends keyof NotificationsState>(key: k, value: NotificationsState[k]) => void
}

export interface NotificationsFilterStore
	extends NotificationsFilterState,
		NotificationsFilterActions {}

interface NotificationsFilterState {
	byText: string
	notificationType: string
	startDay: string
	startHour: string
	endDay: string
	endHour: string
}

interface NotificationsFilterActions {
	setState: <k extends keyof NotificationsFilterState>(
		key: k,
		value: NotificationsFilterState[k],
	) => void
	resetState: () => void
}

export interface PhenologicalStageStore extends PhenologicalStageState, PhenologicalStageActions {}
interface PhenologicalStageState {
	phenologicalStage: string | null
	phenologicalStages: Array<PhenologyStageResponse>
}

interface PhenologicalStageActions {
	setState: <k extends keyof PhenologicalStageState>(
		key: k,
		value: PhenologicalStageState[k],
	) => void
}

export interface ProductionEstimateStore
	extends ProductionEstimateRef,
		ProductionEstimateState,
		ProductionEstimateActions {}

interface ProductionEstimateRef {
	isPreviewScrubbingRef: RefObject<boolean>
	previewThumbnailRequestIdRef: RefObject<number>
	previewVideoRef: RefObject<string | null>
	queuedPreviewThumbnailPositionRef: RefObject<number | null>
}

interface ProductionEstimateState {
	countSensitivity: CountSensitivity
	currentStep: number
	draggedPointId: number | null
	file: File | null
	frameUrl: string | null
	hoverPoint: Point | null
	isExtracting: boolean
	isPolygonClosed: boolean
	isPreviewFrameLoading: boolean
	isPreviewScrubbing: boolean
	notice: SystemNotice | null
	points: Array<Point>
	previewFramePosition: number
	previewThumbnailUrl: string | null
	previewVideoDurationS: number | null
	result: InferenceResult | null
	videoUrl: string | null
}

interface ProductionEstimateActions {
	setState: <k extends keyof ProductionEstimateState>(
		key: k,
		value: ProductionEstimateState[k],
	) => void
	updateRef: <k extends keyof ProductionEstimateRef>(
		key: k,
		value: ProductionEstimateRef[k]['current'],
	) => void
	incrementRef: (
		key: {
			[k in keyof ProductionEstimateRef]: ProductionEstimateRef[k] extends RefObject<number>
				? k
				: never
		}[keyof ProductionEstimateRef],
	) => number
	setPreviewScrubbing: (nextValue: boolean) => void
}

export interface RecommendationStore extends RecommendationState, RecommendationActions {}

export interface FlatRecommendation {
	data: string
	alert: string
	recommendation: string
	priority: boolean
	resolved: boolean
}

interface RecommendationState {
	recommendations: Array<FlatRecommendation>
	priority: Array<FlatRecommendation>
	pendency: Array<FlatRecommendation>
}

interface RecommendationActions {
	setState: <k extends keyof RecommendationState>(key: k, value: RecommendationState[k]) => void
}

export interface SensorsStore extends SensorsState, SensorsActions {}

interface SensorsState {
	sensors: SensorsGetResponse[]
	selectedSensorId?: string
	sensorsLoaded: boolean
}

interface SensorsActions {
	setSensors: (value: SensorsGetResponse[]) => void
	setSelectedSensorId: (value: string) => void
	resetSensorsLoaded: () => void
}
