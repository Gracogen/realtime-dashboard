<script setup lang="ts">
import { onMounted } from 'vue';
import { useDataGenerator } from './composables/useDataGenerator';
import MetricGrid from './components/MetricGrid.vue';
import LineChart from './components/LineChart.vue';
import BarChart from './components/BarChart.vue';
import AreaChart from './components/AreaChart.vue';
import ActivityFeed from './components/ActivityFeed.vue'

const { currentData, startStreaming } = useDataGenerator();

onMounted(() => {
  startStreaming();
});
</script>

<template>
  <div class="app">
    <h1>Real-Time Dashboard</h1>
    <MetricGrid />

    <div class="charts-grid">
      <LineChart :data="currentData" category="CPU" />
      <BarChart :data="currentData" category="Memory" />
      <AreaChart :data="currentData" category="Temperature" />
    </div>

        <div class="feed-section">
      <ActivityFeed />
    </div>
  </div>
</template>

<!-- <style>
.app {
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
  font-family: Arial, sans-serif;
}
h1 {
  margin-bottom: 20px;
}
.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.feed-section {
  margin-top: 30px;
}

</style> -->

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background: #f5f7fa;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.app {
  max-width: 1400px;
  margin: 0 auto;
  padding: 24px;
}

h1 {
  font-size: 28px;
  font-weight: 600;
  color: #1a1a2e;
  margin-bottom: 24px;
  letter-spacing: -0.3px;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 24px;
  margin-top: 24px;
}

.feed-section {
  margin-top: 32px;
}
</style>