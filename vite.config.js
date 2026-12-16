import {defineConfig} from 'vite';
import {readFileSync} from 'node:fs';
import path from 'node:path';

const routes = JSON.parse(readFileSync(new URL('./src/routes.json',import.meta.url)));
export default defineConfig({
  esbuild:{jsx:'automatic'},
  build:{assetsDir:'static',rollupOptions:{input:[...Object.keys(routes),'/sangamam/','/committees/annual-summit/','/committees/executive-committee/','/committees/international-relations/'].map(route=>path.resolve('.'+route,'index.html')).concat(path.resolve('404.html'))}}
});
