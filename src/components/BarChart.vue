<template>
  <div ref="chartRef" class="chart-container"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import * as echarts from 'echarts';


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
    title: { text: `${props.category} - Bar Chart`, left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: times.slice(-20) },
    yAxis: { type: 'value' },
    series: [{ type: 'bar', data: values.slice(-20), itemStyle: { borderRadius: [4,4,0,0] } }]
  };
};

onMounted(() => {
  if (chartRef.value) {
    import('echarts').then(echarts => {
      chart = echarts.init(chartRef.value);
      chart.setOption(getOption());
    });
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
