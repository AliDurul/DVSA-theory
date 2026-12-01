import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: mode === 'single' ? [vue(), viteSingleFile()] : [vue()],
  build: {
    outDir: mode === 'single' ? 'dist-single' : 'dist',
    // Sign SVGs are small; inline them so the app also works as one file.
    assetsInlineLimit: mode === 'single' ? 100000000 : 4096
  }
}))
