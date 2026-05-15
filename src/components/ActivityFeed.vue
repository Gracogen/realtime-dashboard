<!-- This file handles the upadating of events -->

<template>
  <div class="activity-feed">
    <div class="feed-header">
      <h3>Live Activity Feed</h3>
      <button @click="clearFeed" class="clear-btn">Clear</button>
    </div>
    <div class="feed-list">
      <div
        v-for="event in events"
        :key="event.id"
        class="feed-item"
        :class="`severity-${event.severity}`"
      >
        <div class="feed-time">{{ formatTime(event.timestamp) }}</div>
        <div class="feed-content">
          <strong>{{ event.category }}</strong>
          <span>changed to</span>
          <strong>{{ event.value.toFixed(1) }}</strong>
        </div>
        <div class="feed-severity">{{ event.severity.toUpperCase() }}</div>
      </div>
      <div v-if="events.length === 0" class="empty-feed">
        No events yet. Waiting for data...
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
import { ref, watch } from 'vue';
// import { useDataGenerator } from '../composables/useDataGenerator';
import type { DataPoint } from '../types/dataModels';
import { useDataStore } from '@/stores/dataStore';

// Get the data stream
// const { currentData } = useDataGenerator();
const store = useDataStore();
const currentData = store.dataPoints;
console.log('ActivityFeed: store.dataPoints is', currentData);

// Events array - starts empty
const events = ref<Array<DataPoint & { id: number }>>([]);

// Counter for unique IDs (so Vue can track each event)
let nextId = 0;

// Watch for new data points
// Check if the last timestamp changed: a new point arrives
// watch(currentData, (newData, oldData) => {
//   if (newData && newData.length > 0) {
//     const newPoint = newData[newData.length - 1];
    
//     // Safety check: make sure newPoint exists
//     if (!newPoint) return;
    
//     const oldPoint = oldData && oldData.length > 0 ? oldData[oldData.length - 1] : null;
    
//     // If no old point, or timestamps are different, add event
//     if (!oldPoint || newPoint.timestamp !== oldPoint.timestamp) {
//       events.value.unshift({
//         timestamp: newPoint.timestamp,
//         value: newPoint.value,
//         category: newPoint.category,
//         severity: newPoint.severity,
//         id: nextId++
//       });
      
//       if (events.value.length > 20) {
//         events.value = events.value.slice(0, 20);
//       }
//     }
//   }
// }, { deep: true });

watch(() => currentData.length, (newLength, oldLength) => {
  console.log('Length changed:', oldLength, '->', newLength);
  
  if (newLength > oldLength && currentData.length > 0) {
    const newPoint = currentData[currentData.length - 1];
    
    // Safety check
    if (!newPoint || !newPoint.timestamp) {
      console.log('Invalid newPoint:', newPoint);
      return;
    }
    
    console.log('New point from length watch:', newPoint);
    
    events.value.unshift({
      timestamp: newPoint.timestamp,
      value: newPoint.value,
      category: newPoint.category,
      severity: newPoint.severity,
      id: nextId++
    });
    
    if (events.value.length > 20) {
      events.value = events.value.slice(0, 20);
    }
  }
});

// Clear all events
const clearFeed = () => {
  events.value = [];
};

// Format timestamp to readable time (HH:MM:SS)
const formatTime = (timestamp: number) => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString();
};
</script>



<style scoped>
.activity-feed {
  background: white;
  border-radius: 16px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.1);
  border: 1px solid #e9eef2;
  overflow: hidden;
}

.feed-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #e9eef2;
  background: #fafbfc;
}

.feed-header h3 {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a2e;
  margin: 0;
}

.clear-btn {
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  padding: 6px 14px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  color: #475569;
  transition: all 0.2s;
}

.clear-btn:hover {
  background: #e2e8f0;
  color: #0f172a;
}

.feed-list {
  max-height: 400px;
  overflow-y: auto;
}

.feed-list::-webkit-scrollbar {
  width: 6px;
}

.feed-list::-webkit-scrollbar-track {
  background: #f1f5f9;
}

.feed-list::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 3px;
}

.feed-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 20px;
  border-bottom: 1px solid #f1f5f9;
  transition: background 0.15s;
}

.feed-item:hover {
  background: #fafbfc;
}

.feed-time {
  font-size: 12px;
  color: #94a3b8;
  min-width: 70px;
  font-family: monospace;
}

.feed-content {
  flex: 1;
  font-size: 13px;
  color: #334155;
}

.feed-content strong {
  color: #0f172a;
  font-weight: 600;
}

.feed-severity {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 20px;
  text-transform: uppercase;
}

.severity-low .feed-severity {
  background: #dcfce7;
  color: #15803d;
}

.severity-medium .feed-severity {
  background: #fef9c3;
  color: #854d0e;
}

.severity-high .feed-severity {
  background: #fee2e2;
  color: #b91c1c;
}

.empty-feed {
  padding: 48px;
  text-align: center;
  color: #94a3b8;
  font-size: 14px;
}
</style>