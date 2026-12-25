import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const routeHeadMap = {
    '/about': path.resolve(__dirname, '../head-codes/about.html'),
    '/contact': path.resolve(__dirname, '../head-codes/contact.html'),
    '/products': path.resolve(__dirname, '../head-codes/products.html'),
    '/non-slip-socks': path.resolve(__dirname, '../head-codes/non-slip-socks.html'),
};

function perRouteHeadPlugin() {
    let currentUrl = '/';
    return {
        name: 'per-route-head',
        enforce: 'pre',
        configureServer(server) {
            server.middlewares.use((req, _res, next) => {
                currentUrl = (req.url || '/').split('?')[0];
                next();
            });
        },
        transformIndexHtml: {
            order: 'pre',
            handler(html) {
                const headFile = routeHeadMap[currentUrl];
                if (!headFile || !fs.existsSync(headFile)) return html;
                const headSource = fs.readFileSync(headFile, 'utf-8');
                const match = headSource.match(/<head>[\s\S]*?<\/head>/i);
                if (!match) return html;
                return html.replace(/<head>[\s\S]*?<\/head>/i, match[0]);
            },
        },
    };
}

export default defineConfig({
    plugins: [react(), perRouteHeadPlugin()],
    server: {
        port: 3000,
        open: true,
        host: true,
    },
    build: {
        outDir: 'build',
    },
});
