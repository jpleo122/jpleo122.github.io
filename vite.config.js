import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// User site published at https://jpleo122.github.io/ — served from root,
// so base stays '/'. (A project sub-repo would need base: '/repo-name/'.)
export default defineConfig({
  base: '/',
  plugins: [react()],
})
