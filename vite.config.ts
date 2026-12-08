import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_AUTH_CONFIRM_')
  const projectRef = env.VITE_AUTH_CONFIRM_PROJECT_REF
  const publishableKey = env.VITE_AUTH_CONFIRM_PUBLISHABLE_KEY

  if ((projectRef || publishableKey) && (!/^[a-z]{20}$/.test(projectRef ?? '') ||
    !/^sb_publishable_[A-Za-z0-9_-]+$/.test(publishableKey ?? ''))) {
    throw new Error('Account confirmation requires a Supabase project ref and a publishable key.')
  }

  return {
    plugins: [react()],
    build: {
      rolldownOptions: {
        input: ['index.html', 'privacidad/index.html', 'eliminar-cuenta/index.html', 'confirmar-cuenta/index.html', 'qa/abrir-finzora/index.html'],
      },
    },
  }
})
