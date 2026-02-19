<script setup>
import { ref } from 'vue'

// Vue 3: defineEmits to declare emitted events
const emit = defineEmits(['files-added'])

const fileInput = ref(null)
const dragOver  = ref(false)

function onDragOver(e) {
  e.preventDefault()
  dragOver.value = true
}

function onDrop(e) {
  e.preventDefault()
  dragOver.value = false
  if (e.dataTransfer?.files?.length) {
    emit('files-added', e.dataTransfer.files)
  }
}

function openPicker() {
  fileInput.value?.click()
}

function onFileChange(e) {
  if (e.target.files?.length) {
    emit('files-added', e.target.files)
    e.target.value = ''
  }
}
</script>

<template>
  <div
    class="dropzone"
    :class="{ 'drag-over': dragOver }"
    @dragover="onDragOver"
    @dragleave="dragOver = false"
    @drop="onDrop"
    @click="openPicker"
  >
    <span class="drop-icon">🗂️</span>
    <div class="drop-title">Drag your files here</div>
    <div class="drop-sub">
      Supports <strong>PDF, images, video, audio, text</strong> and many other formats<br />
      In-browser preview via native web component
    </div>
    <button class="drop-btn" type="button" @click.stop="openPicker">
      ＋ Select files
    </button>
    <input ref="fileInput" type="file" multiple @change="onFileChange" />
  </div>
</template>

<style scoped>
.dropzone {
  border: 2px dashed var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  padding: 56px 32px;
  text-align: center;
  cursor: pointer;
  transition: border-color .2s, background .2s, transform .15s;
  position: relative;
  overflow: hidden;
}

.dropzone::before {
  content: '';
  position: absolute; inset: 0;
  background: radial-gradient(circle at 50% 0%, rgba(232,255,71,.06) 0%, transparent 70%);
  opacity: 0;
  transition: opacity .3s;
}

.dropzone:hover::before,
.dropzone.drag-over::before { opacity: 1; }

.dropzone:hover,
.dropzone.drag-over {
  border-color: var(--accent);
  background: #14141f;
}

.dropzone.drag-over { transform: scale(1.01); }

.drop-icon {
  font-size: 48px;
  margin-bottom: 16px;
  display: block;
  transition: transform .3s;
}
.dropzone:hover .drop-icon { transform: translateY(-4px) scale(1.05); }

.drop-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
}

.drop-sub {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--muted);
  line-height: 1.6;
}
.drop-sub strong { color: var(--accent); font-weight: 400; }

.drop-btn {
  margin-top: 20px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--accent);
  color: #0a0a0f;
  border: none;
  border-radius: 8px;
  padding: 10px 22px;
  font-family: var(--font-head);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: transform .15s, box-shadow .15s;
}
.drop-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 24px rgba(232,255,71,.3);
}

input[type="file"] { display: none; }
</style>
