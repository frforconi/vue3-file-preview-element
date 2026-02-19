<script setup>
import { computed } from 'vue'
import { formatBytes } from '../utils/fileInfo.js'

const props = defineProps({
  files:        { type: Array, default: () => [] },
  totalSize:    { type: Number, default: 0 },
  previewCount: { type: Number, default: 0 },
})
</script>

<template>
  <div class="stats-bar">
    <div class="stat">
      <span class="stat-value">{{ files.length }}</span>
      <span class="stat-label">Files uploaded</span>
    </div>
    <div class="stat">
      <span class="stat-value">{{ previewCount }}</span>
      <span class="stat-label">With preview</span>
    </div>
    <div class="stat">
      <span class="stat-value">{{ formatBytes(totalSize) }}</span>
      <span class="stat-label">Total size</span>
    </div>
  </div>
</template>

<style scoped>
.stats-bar {
  display: flex;
  gap: 1px;
  background: var(--border);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
}
.stat {
  flex: 1;
  background: var(--surface);
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.stat-value {
  font-size: 24px;
  font-weight: 800;
  color: var(--accent);
  line-height: 1;
}
.stat-label {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--muted);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
@media (max-width: 600px) {
  .stats-bar { flex-direction: column; gap: 0; }
}
</style>
