
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the project root.
  // Using '.' instead of process.cwd() to resolve TypeScript 'Property cwd does not exist' error.
  const env = loadEnv(mode, '.', '');
  
  // Use either API_KEY or VITE_GEMINI_API_KEY from your .env file
  const apiKey = env.API_KEY || env.VITE_GEMINI_API_KEY || '';

  return {
    plugins: [react()],
    define: {
      // Direct string replacement for process.env.API_KEY
      'process.env.API_KEY': JSON.stringify(apiKey),
      // Shim for the whole process.env object to prevent 'process is not defined'
      'process.env': {
        API_KEY: JSON.stringify(apiKey)
      }
    },
    server: {
      port: 5173,
      host: true
    }
  };
});
