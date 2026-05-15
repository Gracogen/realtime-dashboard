<template>
  <div ref="chartRef" class="chart-container"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import * as echarts from 'echarts';
// import VChart from 'vue-echarts';
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { LineChart as ELineChart } from 'echarts/charts';
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
} from 'echarts/components';

use([CanvasRenderer, ELineChart, TitleComponent, TooltipComponent, LegendComponent, GridComponent]);

const props = defineProps<{
  data: Array<{ timestamp: number; value: number; category: string }>;
  category: string;
}>();

const chartRef = ref(null);
let chart: echarts.ECharts | null = null;


const getOption = () => {
  const filtered = props.data.filter(d => d.category === props.category);
  const times = filtered.map(d => new Date(d.timestamp).toLocaleTimeString());
  const values = filtered.map(d => d.value);

  return {
    title: { text: `${props.category} - Last 10 minutes`, left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: times.slice(-50) },
    yAxis: { type: 'value', name: 'Value' },
    series: [{ type: 'line', data: values.slice(-50), smooth: true, lineStyle: { width: 2 } }]
  };
};

onMounted(() => {
  if (chartRef.value) {

    // chart = new (window as any).echarts.init(chartRef.value);
    chart = echarts.init(chartRef.value);


    chart.setOption(getOption());
  }
});

watch(() => props.data, () => {
  if (chart) {
    chart.setOption(getOption());
  }
}, { deep: true });
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 400px;
}
</style>
