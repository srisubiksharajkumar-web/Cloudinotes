import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/@tiptap/')) return 'rich-editor'
          if (id.includes('/node_modules/@supabase/')) return 'supabase'
        },
      },
    },
  },
})
