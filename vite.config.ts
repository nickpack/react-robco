import react from '@vitejs/plugin-react';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { basename, extname, resolve } from 'node:path';
import { type Plugin, defineConfig } from 'vite';

/**
 * Generates stable, predictable class names (e.g. `robco-menu__item`) so that
 * consumers can target library elements from their own stylesheets without
 * relying on hashed CSS module output.
 */
const scopedName = (local: string, filename: string) => {
    const component = basename(filename)
        .replace(/\.module\.scss$/, '')
        .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
        .toLowerCase();
    return local === 'root'
        ? `robco-${component}`
        : `robco-${component}__${local}`;
};

const HARDWARE = resolve(import.meta.dirname, 'src/assets/hardware');

const digest = (source: Uint8Array) =>
    createHash('sha256').update(source).digest('hex').slice(0, 8);

/**
 * Library builds inline every asset referenced from CSS. That suits the
 * terminal font, which every page needs, but not the hardware artwork, so
 * this moves inlined images back out into `dist/assets`. Browsers then only
 * fetch the artwork for components that are actually rendered.
 */
const extractImages = (): Plugin => {
    const names = new Map(
        readdirSync(HARDWARE).map((file) => [
            digest(readFileSync(resolve(HARDWARE, file))),
            basename(file, extname(file)),
        ]),
    );

    return {
        name: 'robco-extract-images',
        apply: 'build',
        enforce: 'post',
        generateBundle(_, bundle) {
            for (const asset of Object.values(bundle)) {
                if (
                    asset.type !== 'asset' ||
                    !asset.fileName.endsWith('.css')
                ) {
                    continue;
                }
                asset.source = String(asset.source).replace(
                    /url\((['"]?)data:image\/(webp|png|jpeg|avif);base64,([^)'"]+)\1\)/g,
                    (_match, _quote, type: string, data: string) => {
                        const source = Buffer.from(data, 'base64');
                        const hash = digest(source);
                        const name = names.get(hash) ?? 'image';
                        const fileName = `assets/${name}-${hash}.${type === 'jpeg' ? 'jpg' : type}`;
                        this.emitFile({ type: 'asset', fileName, source });
                        return `url(./${fileName})`;
                    },
                );
            }
        },
    };
};

export default defineConfig(({ command, mode }) => {
    const shared = {
        plugins: [react()],
        css: {
            modules: { generateScopedName: scopedName },
        },
    };

    if (command === 'serve' || mode === 'playground') {
        return {
            ...shared,
            root: 'playground',
            // Relative URLs, so the build works from any path (it is
            // published under /react-robco/playground/ on GitHub Pages).
            base: './',
            server: { port: 3000 },
            build: { outDir: '../playground-dist', emptyOutDir: true },
        };
    }

    return {
        ...shared,
        plugins: [...shared.plugins, extractImages()],
        build: {
            // Inline the bundled terminal font so consumers never have to
            // configure asset loading (e.g. in Next.js) to get the right look.
            // Images are moved back out to files by `extractImages`.
            assetsInlineLimit: () => true,
            cssCodeSplit: false,
            sourcemap: true,
            lib: {
                entry: resolve(import.meta.dirname, 'src/index.ts'),
                formats: ['es'],
                fileName: () => 'react-robco.js',
                cssFileName: 'styles',
            },
            rolldownOptions: {
                external: ['react', 'react-dom', 'react/jsx-runtime'],
                output: {
                    // Everything in the library is interactive or effect
                    // driven, so mark the bundle as client side for RSC.
                    banner: "'use client';",
                },
            },
        },
    };
});
