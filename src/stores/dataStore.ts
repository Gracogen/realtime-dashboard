// PINIA STORE FOR MANAGING REAL-TIME DATA POINTS


import { defineStore } from 'pinia';
import type { DataPoint } from '../types/dataModels';

export const useDataStore = defineStore('data', {
  state: () => ({
    dataPoints: [] as DataPoint[],
    isPaused: false,
    isStreaming: false
  }),

  actions: {
    addDataPoint(point: DataPoint) {
      if (!this.isPaused) {
        this.dataPoints.push(point);
        // Keep only last 1000 points
        if (this.dataPoints.length > 1000) {
          this.dataPoints = this.dataPoints.slice(-1000);
        }
      }
    },

    clearData() {
      this.dataPoints = [];
    },

    togglePause() {
      this.isPaused = !this.isPaused;
    },
    setStreaming(status: boolean) {
      this.isStreaming = status
    }
  },

  getters: {
    // Get data for last N minutes
    getLastMinutes: (state) => (minutes: number) => {
      const now = Date.now();
      const cutoff = now - (minutes * 60 * 1000);
      return state.dataPoints.filter(point => point.timestamp >= cutoff);
    },

    // Get latest value for a specific category
    getLatestValue: (state) => (category: string) => {
      const reversed = [...state.dataPoints].reverse();
      const found = reversed.find(point => point.category === category);
      return found?.value || 0;
    }
  }
});
