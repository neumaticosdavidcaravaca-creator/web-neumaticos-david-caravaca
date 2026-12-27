import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'node:fs';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  const mapsApiKey =
    env.VITE_GOOGLE_MAPS_API_KEY ||
    env.GOOGLE_MAPS_API_KEY ||
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    '';

  return {
    plugins: [react(), tailwindcss(), {
      name: 'ndc-analytics-consent',
      apply: 'build' as const,
      closeBundle() {
        const dist = path.resolve(__dirname, 'dist');
        const tag = '<script defer src="/ndc-analytics.js"></script>';
        for (const name of ['index.html', 'neumaticos-nuevos.html', 'neumaticos-ocasion.html', 'alineacion-3d.html', 'equilibrado-neumaticos.html', 'frenos.html', 'cambio-aceite.html', 'diagnosis.html']) {
          const file = path.join(dist, name);
          const html = fs.readFileSync(file, 'utf8');
          if (!html.includes('/ndc-analytics.js')) fs.writeFileSync(file, html.replace('</head>', tag + '\n</head>'));
        }
      },
    }],
    define: {
      'import.meta.env.VITE_GOOGLE_MAPS_API_KEY': JSON.stringify(mapsApiKey),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
