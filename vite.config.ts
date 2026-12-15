import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

export default defineConfig({
  base: '/volumen-estudio/',
  plugins: [react()],
  optimizeDeps: {
    // Sin esto Vite también escanea los .html exportados en design/.
    entries: ['index.html'],
  },
});
