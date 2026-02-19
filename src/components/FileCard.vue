<script setup>
import { ref, onUnmounted } from 'vue'
import { formatBytes } from '../utils/fileInfo.js'

// Vue 3: defineProps to declare received props
const props = defineProps({
  info:  { type: Object,  required: true },
  index: { type: Number,  default: 0     },
})

// Vue 3: defineEmits to declare emitted events
const emit = defineEmits(['remove'])

const open      = ref(false)
const previewEl = ref(null)  // template ref per <file-preview-element>
let objectUrl   = null

function toggleOpen() {
  open.value = !open.value
  if (open.value) {
    // Wait for Vue to render the custom element in the DOM
    setTimeout(() => mountPreview(), 50)
  }
}

function mountPreview() {
  if (!previewEl.value) return
  if (objectUrl) URL.revokeObjectURL(objectUrl)

  objectUrl = URL.createObjectURL(props.info.file)
  // Pass attributes to the web component via native DOM
  previewEl.value.setAttribute('src', objectUrl)
  previewEl.value.setAttribute('type', props.info.file.type || '')
  previewEl.value.setAttribute('file-name', props.info.file.name)
    previewEl.value.setAttribute('file',JSON.stringify({name: props.info.file.name, url:objectUrl}))

}


function download() {
  const url = URL.createObjectURL(props.info.file)
  const a   = document.createElement('a')
  a.href = url; a.download = props.info.file.name
  a.click()
  URL.revokeObjectURL(url)
}

// Cleanup object URL when the component is unmounted
onUnmounted(() => {
  if (objectUrl) URL.revokeObjectURL(objectUrl)
})
</script>

<template>
  <div class="file-card" :style="{ animationDelay: `${index * 60}ms` }">

    <!-- Header -->
    <div class="file-card-header" @click="toggleOpen">
      <span
        class="file-type-badge"
        :style="{ color: info.typeColor, background: info.typeBg }"
      >
        {{ info.typeLabel }}
      </span>

      <span class="file-name">{{ info.file.name }}</span>
      <span class="file-size">{{ formatBytes(info.file.size) }}</span>

      <div class="file-actions" @click.stop>
        <button class="icon-btn" title="Download" @click="download">⬇</button>
        <button class="icon-btn danger" title="Remove" @click="emit('remove', info)">✕</button>
      </div>

      <span class="chevron" :class="{ open }">▾</span>
    </div>

    <!-- Preview panel -->
    <div class="preview-wrapper" :class="{ open }">
      <!-- Vue 3: v-if removes the node from the DOM when closed -->
      <div v-if="open" class="preview-inner">

        <template v-if="info.canPreview">
          <!--
            In Vue 3, the custom tag does NOT generate warnings because we declared
            isCustomElement in vite.config.js.
            ref="previewEl" gives us access to the native DOM element.
          -->
          <file-preview ref="previewEl" :showHeader="false"/>
        </template>

        <template v-else>
          <div class="no-preview">
            <span class="no-preview-icon">🔒</span>
            <span class="no-preview-text">
              Preview not available for this file type
            </span>
          </div>
        </template>

      </div>
    </div>

  </div>
</template>

<style scoped>
.file-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  transition: border-color .2s;
  animation: fadeUp .25s ease both;
}
.file-card:hover { border-color: rgba(232,255,71,.25); }

.file-card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  cursor: pointer;
  user-select: none;
}

.file-type-badge {
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 0.1em;
  padding: 3px 8px;
  border-radius: 4px;
  text-transform: uppercase;
  flex-shrink: 0;
}

.file-name {
  flex: 1;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.file-size {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--muted);
  flex-shrink: 0;
}

.file-actions { display: flex; align-items: center; gap: 8px; }

.icon-btn {
  width: 28px; height: 28px;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  display: grid; place-items: center;
  font-size: 13px;
  transition: background .15s, color .15s, border-color .15s;
}
.icon-btn:hover        { background: var(--border); color: var(--text); }
.icon-btn.danger:hover { background: rgba(255,95,95,.15); border-color: var(--danger); color: var(--danger); }

.chevron { transition: transform .2s; font-size: 11px; color: var(--muted); }
.chevron.open { transform: rotate(180deg); }

.preview-wrapper {
  border-top: 1px solid var(--border);
  background: var(--surface);
  overflow: hidden;
  max-height: 0;
  transition: max-height .35s ease;
}
.preview-wrapper.open { max-height: 600px; overflow-y: auto; }

.preview-inner { padding: 24px; }

/* Stile per il custom element nativo */
file-preview-element {
  display: block;
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  min-height: 200px;
}

.no-preview {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 32px 0;
  color: var(--muted);
}
.no-preview-icon { font-size: 36px; }
.no-preview-text { font-family: var(--font-mono); font-size: 12px; }

@media (max-width: 600px) { .file-size { display: none; } }
</style>
