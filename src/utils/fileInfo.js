const TYPE_MAP = {
  pdf:  { label: 'PDF',  color: '#ff5f5f', bg: 'rgba(255,95,95,.12)'   },
  doc:  { label: 'DOC',  color: '#4a9eff', bg: 'rgba(74,158,255,.12)'  },
  docx: { label: 'DOCX', color: '#4a9eff', bg: 'rgba(74,158,255,.12)'  },
  xls:  { label: 'XLS',  color: '#47ffb8', bg: 'rgba(71,255,184,.12)'  },
  xlsx: { label: 'XLSX', color: '#47ffb8', bg: 'rgba(71,255,184,.12)'  },
  ppt:  { label: 'PPT',  color: '#ff9f47', bg: 'rgba(255,159,71,.12)'  },
  pptx: { label: 'PPTX', color: '#ff9f47', bg: 'rgba(255,159,71,.12)'  },
  png:  { label: 'PNG',  color: '#e8ff47', bg: 'rgba(232,255,71,.12)'  },
  jpg:  { label: 'JPG',  color: '#e8ff47', bg: 'rgba(232,255,71,.12)'  },
  jpeg: { label: 'JPEG', color: '#e8ff47', bg: 'rgba(232,255,71,.12)'  },
  gif:  { label: 'GIF',  color: '#e8ff47', bg: 'rgba(232,255,71,.12)'  },
  svg:  { label: 'SVG',  color: '#e8ff47', bg: 'rgba(232,255,71,.12)'  },
  webp: { label: 'WEBP', color: '#e8ff47', bg: 'rgba(232,255,71,.12)'  },
  mp4:  { label: 'MP4',  color: '#b47fff', bg: 'rgba(180,127,255,.12)' },
  mp3:  { label: 'MP3',  color: '#b47fff', bg: 'rgba(180,127,255,.12)' },
  wav:  { label: 'WAV',  color: '#b47fff', bg: 'rgba(180,127,255,.12)' },
  txt:  { label: 'TXT',  color: '#aaaacc', bg: 'rgba(170,170,204,.12)' },
}

const PREVIEWABLE = new Set([
  'pdf', 'png', 'jpg', 'jpeg', 'gif', 'svg', 'webp',
  'mp4', 'mp3', 'wav', 'ogg', 'txt',
])

export function getExt(file) {
  return file.name.split('.').pop()?.toLowerCase() ?? ''
}

export function buildFileInfo(file) {
  const ext  = getExt(file)
  const meta = TYPE_MAP[ext] ?? {
    label: ext.toUpperCase() || 'FILE',
    color: '#6b6b8a',
    bg: 'rgba(107,107,138,.12)',
  }
  return {
    file,
    id:         `${file.name}-${file.size}-${Date.now()}-${Math.random()}`,
    typeLabel:  meta.label,
    typeColor:  meta.color,
    typeBg:     meta.bg,
    canPreview: PREVIEWABLE.has(ext),
    open:       false,
  }
}

export function formatBytes(bytes) {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
}
