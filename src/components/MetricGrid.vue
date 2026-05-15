<template>
  <div class="metric-grid">
    <MetricCard
      v-for="metric in metrics"
      :key="metric.category"
      :title="metric.category"
      :value="metric.value"
      :severity="metric.severity"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useDataGenerator } from '../composables/useDataGenerator';
import MetricCard from './MetricCard.vue';

const { currentData } = useDataGenerator();

// Get latest value for each category
const metrics = computed(() => {
  const categories = ['CPU', 'Memory', 'Requests', 'Temperature'];

    // const dataArray = Array.isArray(currentData.value) ? currentData.value : [];


  return categories.map(category => {
    // Find most recent data point for this category.
    //currentData is an array of data points, we need to find the latest one for each category. We can do this by filtering the array for the category and then taking the last element (most recent).
    const latest = [...currentData].reverse().find(d => d.category === category);




    return {
      category,
      value: latest?.value || 0,
      severity: latest?.severity || 'low'
    };
  });
});
</script>

<style scoped>
.metric-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}
</style>
