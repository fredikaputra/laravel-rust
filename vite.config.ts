import inertia from '@inertiajs/vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { defineConfig, lazyPlugins, loadEnv, type ViteUserConfig } from 'vite-plus';

import { fmt } from './vite.fmt.ts';
import { lint } from './vite.lint.ts';

const plugins =
    lazyPlugins(() => [
        laravel({
            detectTls: false,
            input: 'resources/js/app.tsx',
            refresh: ['resources/views/**'],
        }),
        inertia(),
        react(),
    ]) ?? [];
const resolve = {
    tsconfigPaths: true,
};

function buildServer(mode: string): NonNullable<ViteUserConfig['server']> {
    const { APP_URL, VITE_WS_URL } = loadEnv(mode, process.cwd(), '');
    const server: NonNullable<ViteUserConfig['server']> = {
        host: 'localhost',
        watch: { ignored: ['**/storage/**', '**/target/**'] },
    };

    if (APP_URL !== undefined && APP_URL !== '') {
        server.cors = { origin: new URL(APP_URL).origin };
    }

    if (VITE_WS_URL !== undefined && VITE_WS_URL !== '') {
        const wsUrl = new URL(VITE_WS_URL);
        const defaultWsPort = wsUrl.protocol === 'https:' ? 443 : 80;
        server.ws = {
            clientPort: wsUrl.port === '' ? defaultWsPort : Number(wsUrl.port),
            host: wsUrl.hostname,
            protocol: wsUrl.protocol === 'https:' ? 'wss' : 'ws',
        };
    }

    return server;
}

export default defineConfig(({ mode }) => ({
    fmt,
    lint,
    plugins,
    resolve,
    server: buildServer(mode),
}));
