import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    plugins: [react()],
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/setupTests.ts',
        css: {
            include: /.+/,
            modules: { classNameStrategy: 'non-scoped' },
        },
        coverage: {
            provider: 'istanbul',
            reporter: ['text', 'lcov', 'html'],
            reportsDirectory: './coverage',
            include: ['src/**/*.{ts,tsx}'],
            exclude: [
                'src/setupTests.ts',
                'src/testUtils.tsx',
                '**/__tests__/**',
                '**/*.test.ts',
                '**/*.test.tsx',
            ],
            thresholds: {
                statements: 100,
                branches: 100,
                functions: 100,
                lines: 100,
            },
        },
    },
});
