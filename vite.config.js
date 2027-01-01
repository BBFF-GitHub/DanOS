// External Components
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Internal Components
import { claudeProxy } from './claudeProxy.js'

export default defineConfig(({ mode }) => ({
  plugins: [react(), claudeProxy(loadEnv(mode, process.cwd(), 'ANTHROPIC_').ANTHROPIC_KEY)],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  server: {
    // The Python servers only answer this address (server_utils.py), so stop rather than move to another port
    port: 5173,
    strictPort: true,
  },
}))
