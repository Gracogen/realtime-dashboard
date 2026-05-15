import { onUnmounted } from 'vue';
import { useDataStore } from '../stores/dataStore';
import type { DataPoint } from '../types/dataModels';

export function useDataGenerator() {
  const store = useDataStore();
  let intervalId: ReturnType<typeof setInterval> | null = null;

  function generateDataPoint(): DataPoint {
    const categories = ['CPU', 'Memory', 'Requests', 'Temperature'];
    const severities = ['low', 'medium', 'high'];

    const randomCategory = categories[Math.floor(Math.random() * categories.length)] || 'CPU';
    const randomSeverity = severities[Math.floor(Math.random() * severities.length)] || 'low';

    return {
      timestamp: Date.now(),
      value: Math.random() * 100,
      category: randomCategory,
      severity: randomSeverity
    };
  }

  function startStreaming() {
    if (intervalId) return;
    store.setStreaming(true);

    intervalId = setInterval(() => {
      if (!store.isPaused) {
        const newPoint = generateDataPoint();
        store.addDataPoint(newPoint);
      }
    }, 1000);
  }

  function stopStreaming() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
    store.setStreaming(false);
  }

  function togglePause() {
    store.togglePause();
  }

  function clearData() {
    store.clearData();
  }

  onUnmounted(() => {
    stopStreaming();
  });

  return {
    currentData: store.dataPoints,
    isStreaming: store.isStreaming,
    isPaused: store.isPaused,
    startStreaming,
    stopStreaming,
    togglePause,
    clearData
  };
}
