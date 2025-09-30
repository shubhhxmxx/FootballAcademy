import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // If your repo is github.com/shubhhxmxx/FootballAcademy
  base: '/FootballAcademy/',
  plugins: [react()]
})
