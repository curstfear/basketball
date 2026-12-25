import { build, context } from 'esbuild'; import fs from 'fs'; import http from 'http'; import path from 'path';
const serve = process.argv.includes('--serve');
const o = { entryPoints: ['src/main.js'], bundle: true, minify: !serve, format: 'iife', target: ['safari15'], outfile: 'game.js', legalComments: 'none', logLevel: 'info' };
await build(o);
const v = Date.now().toString(36);
fs.writeFileSync('sw.js', fs.readFileSync('src/sw.js', 'utf8').replace('__V__', v));
