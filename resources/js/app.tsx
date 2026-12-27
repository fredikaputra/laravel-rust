import '@css/app.css';
import { theme } from '@/theme';
import { createInertiaApp, router } from '@inertiajs/react';
import { ConfigProvider } from 'antd';

function handleRestart(event: Event): void {
    event.preventDefault();
    router.reload();
}

if (import.meta.env.DEV && typeof document !== 'undefined') {
    document.addEventListener('laravel:restarted', handleRestart);
    import.meta.hot?.dispose(() => {
        document.removeEventListener('laravel:restarted', handleRestart);
    });
}

await createInertiaApp({
    serverHead: true,
    progress: {
        color: '#F53003',
    },
    withApp: (app) => <ConfigProvider theme={theme}>{app}</ConfigProvider>,
});
