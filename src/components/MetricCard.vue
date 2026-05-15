<template>
  <div class="metric-card">
    <h3>{{ title }}</h3>
    <div class="metric-value">{{ value.toFixed(1) }}</div>
    <div class="metric-severity" :class="`severity-${severity}`">
      {{ severity === 'low' ? 'Low' : severity === 'medium' ? 'Medium' : 'High' }}
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  value: number;
  severity: string;
}>();
</script>

<!-- <style scoped>
.metric-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  text-align: center;
}
.metric-card h3 {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
}
.metric-value {
  font-size: 32px;
  font-weight: bold;
  color: #1a1a1a;
}
.metric-severity {
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 20px;
  display: inline-block;
  margin-top: 8px;
}
.severity-low {
  background: #dcfce7;
  color: #166534;
}
.severity-medium {
  background: #fef9c3;
  color: #854d0e;
}
.severity-high {
  background: #fee2e2;
  color: #991b1b;
}
</style> -->

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700&display=swap');

* {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}


.metric-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.1);
  transition: all 0.2s ease;
  cursor: pointer;
  border: 1px solid #e9eef2;
}

.metric-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.02);
  border-color: #cbd5e1;
}

.metric-card h3 {
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
  margin-bottom: 12px;
  letter-spacing: 0.3px;
}

.metric-value {
  font-size: 32px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 8px;
}

.metric-severity {
  font-size: 12px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 20px;
  display: inline-block;
}

.severity-low {
  background: #dcfce7;
  color: #15803d;
}

.severity-medium {
  background: #fef9c3;
  color: #854d0e;
}

.severity-high {
  background: #fee2e2;
  color: #b91c1c;
}
</style>