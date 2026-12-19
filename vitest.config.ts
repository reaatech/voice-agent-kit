import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vitest/config';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['packages/**/tests/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'json-summary', 'html', 'lcov'],
      reportsDirectory: './coverage',
      thresholds: {
        global: {
          statements: 80,
          branches: 70,
          functions: 80,
          lines: 80,
        },
      },
      exclude: [
        'node_modules/**',
        'packages/**/dist/**',
        'packages/**/tests/**',
        'packages/**/coverage/**',
        'coverage/**',
        '**/*.d.ts',
        '**/*.config.ts',
        '**/src/index.ts',
        '**/src/types/**',
        '**/src/types.ts',
        '**/src/transport/index.ts',
        '**/src/vad/interface.ts',
        '**/src/observability/exporter.ts',
      ],
    },
    setupFiles: [],
    sequence: {
      concurrent: false,
      shuffle: false,
    },
    testTimeout: 30000,
    hookTimeout: 10000,
  },
  resolve: {
    alias: {
      '@reaatech/voice-agent-core': resolve(__dirname, 'packages/core/src/index.ts'),
      '@reaatech/voice-agent-stt': resolve(__dirname, 'packages/stt/src/index.ts'),
      '@reaatech/voice-agent-tts': resolve(__dirname, 'packages/tts/src/index.ts'),
      '@reaatech/voice-agent-telephony': resolve(__dirname, 'packages/telephony/src/index.ts'),
      '@reaatech/voice-agent-mcp-client': resolve(__dirname, 'packages/mcp-client/src/index.ts'),
      '@reaatech/voice-agent-webrtc': resolve(__dirname, 'packages/webrtc/src/index.ts'),
    },
  },
});
