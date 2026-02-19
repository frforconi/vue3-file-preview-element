<script setup>
import { useFiles } from './composables/useFiles.js'
import DropZone  from './components/DropZone.vue'
import FileCard  from './components/FileCard.vue'
import StatsBar  from './components/StatsBar.vue'
import Toast     from './components/Toast.vue'

// Tutto lo stato è gestito dal composable
const {
  files, toast, hasFiles,
  totalSize, previewCount,
  addFiles, removeFile, clearAll,
} = useFiles()
</script>

<template>
  <div class="app">

    <!-- Header -->
    <header class="header">
      <div class="logo">
        <div class="logo-icon">📂</div>
        <div>
          <div class="logo-text">FilePreview</div>
          <div class="logo-sub">powered by file-preview-element</div>
        </div>
      </div>
      <div class="badge">npm i file-preview-element</div>
    </header>

    <!-- Drop Zone -->
    <DropZone @files-added="addFiles" />

    <!-- Stats — v-if hides the component if there are no files -->
    <StatsBar
      v-if="hasFiles"
      :files="files"
      :total-size="totalSize"
      :preview-count="previewCount"
    />

    <!-- File list -->
    <section v-if="hasFiles" class="files-section">
      <div class="section-header">
        <span class="section-title">Uploaded files</span>
        <button class="clear-btn" @click="clearAll">Remove all</button>
      </div>

      <!-- Vue 3: :key is required to identify each list item -->
      <FileCard
        v-for="(info, i) in files"
        :key="info.id"
        :info="info"
        :index="i"
        @remove="removeFile"
      />
    </section>

  </div>

  <!-- Toast outside the app for correct stacking context -->
  <Toast :message="toast" />
</template>

<style scoped>
.app {
  max-width: 900px;
  margin: 0 auto;
  padding: 48px 24px 80px;
  display: flex;
  flex-direction: column;
  gap: 40px;
  position: relative;
  z-index: 1;
}

.header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.logo { display: flex; align-items: center; gap: 12px; }

.logo-icon {
  width: 44px; height: 44px;
  background: var(--accent);
  border-radius: 10px;
  display: grid; place-items: center;
  font-size: 22px;
  flex-shrink: 0;
}

.logo-text { font-size: 22px; font-weight: 800; letter-spacing: -0.5px; line-height: 1.1; }

.logo-sub {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--muted);
  font-weight: 300;
  letter-spacing: 0.05em;
}

.badge {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--accent);
  border: 1px solid var(--accent);
  padding: 4px 10px;
  border-radius: 100px;
  letter-spacing: 0.08em;
  white-space: nowrap;
  margin-top: 4px;
}

.files-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
  animation: fadeUp .3s ease both;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.section-title {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

.clear-btn {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--danger);
  background: transparent;
  border: 1px solid rgba(255,95,95,.3);
  border-radius: 6px;
  padding: 4px 12px;
  cursor: pointer;
  transition: background .15s;
}
.clear-btn:hover { background: rgba(255,95,95,.1); }
</style>
