import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: '/vue3-file-preview-element/',
  plugins: [
    vue({
      // Tells Vue to NOT treat file-preview-element as a Vue component
      // but as a native browser custom element
      compilerOptions: {
        isCustomElement: tag => tag === 'file-preview-element',
      },
    }),
  ],
  optimizeDeps: {
    // Avoids the "require is not defined" error with CommonJS packages
    include: ['file-preview-element'],
  },
})
