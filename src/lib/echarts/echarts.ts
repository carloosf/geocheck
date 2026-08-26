// lib/echarts/echarts.ts

import { BarChart, GaugeChart, LineChart, ScatterChart } from 'echarts/charts'
import {
	DataZoomComponent,
	GridComponent,
	LegendComponent,
	TitleComponent,
	ToolboxComponent,
	TooltipComponent,
} from 'echarts/components'
import * as echarts from 'echarts/core'

import { CanvasRenderer } from 'echarts/renderers'

echarts.use([
	LineChart,
	BarChart,
	GaugeChart,
	ScatterChart,
	TitleComponent,
	GridComponent,
	TooltipComponent,
	ToolboxComponent,
	LegendComponent,
	DataZoomComponent,
	CanvasRenderer,
])

export { echarts }
