import { defineConfig } from 'vite';
import { VitePWA } from '@unplugin-pwa/vite';
import { execSync } from 'child_process';

const getGitVersion = () => {
  try {
    return execSync('git describe --tags --always --dirty').toString().trim();
  } catch {
    return 'unknown';
  }
};

export default defineConfig({
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(getGitVersion()),
  },
  test: {
    setupFiles: ['./vitest.setup.js'],
    reporters: ['verbose'],
    environment: 'jsdom',
    define: {
      __APP_VERSION__: JSON.stringify(getGitVersion()),
    },
  },
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      // globPatterns below already precaches the manifest and all icons
      includeManifest: false,
      includeManifestIcons: false,
      manifest: {
        name: 'Walk Cycle',
        short_name: 'WalkCycle',
        description: 'Track repeated walk cycles: up, pause, down.',
        theme_color: '#0f172a',
        background_color: '#0f172a',
        display: 'standalone',
        orientation: 'portrait',
        start_url: './',
        scope: './',
        icons: [
          {
            src: 'icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      generateSW: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest}'],
        navigateFallback: 'index.html',
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
});
