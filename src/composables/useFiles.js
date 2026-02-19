import { ref, computed } from 'vue'
import { buildFileInfo } from '../utils/fileInfo.js'

// Vue 3 Composable: reusable logic extracted from the component
export function useFiles() {
  const files = ref([])
  const toast = ref(null)
  let toastTimer = null

  const hasFiles       = computed(() => files.value.length > 0)
  const totalSize      = computed(() => files.value.reduce((s, f) => s + f.file.size, 0))
  const previewCount   = computed(() => files.value.filter(f => f.canPreview).length)

  function addFiles(fileList) {
    const incoming     = Array.from(fileList)
    const existingNames = new Set(files.value.map(f => f.file.name))

    const unique  = incoming.filter(f => !existingNames.has(f.name))
    const skipped = incoming.length - unique.length

    if (unique.length > 0) {
      files.value = [...files.value, ...unique.map(buildFileInfo)]
    }

    if (skipped > 0) {
      showToast(`${skipped} file(s) already present, skipped`)
    } else if (unique.length > 0) {
      showToast(`${unique.length} file(s) added ✓`)
    }
  }

  function removeFile(info) {
    files.value = files.value.filter(f => f !== info)
  }

  function clearAll() {
    files.value = []
  }

  function showToast(msg) {
    clearTimeout(toastTimer)
    toast.value = msg
    toastTimer = setTimeout(() => { toast.value = null }, 2500)
  }

  return { files, toast, hasFiles, totalSize, previewCount, addFiles, removeFile, clearAll }
}
