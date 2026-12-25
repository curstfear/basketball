import { build, context } from 'esbuild'; import fs from 'fs'; import http from 'http'; import crypto from 'crypto'; import path from 'path';
const serve = process.argv.includes('--serve');
const o = { entryPoints: ['src/main.js'], bundle: true, minify: !serve, format: 'iife', target: ['safari15'], outfile: 'game.js', legalComments: 'none', define: { __BUILD__: JSON.stringify(new Date().toISOString()) }, logLevel: 'info' };
const sum = f => crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 8); // a changed font or sound bank gets a new address, so a phone cannot show the old one from memory
for (const p of ['style.css', 'game.html', 'index.html', 'manifest.webmanifest']) fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/((?:fonts|icons)\/[\w-]+\.(?:woff2|png))(\?v=\w+)?/g, (m, f) => `${f}?v=${sum(f)}`)); o.define.__SFX__ = JSON.stringify(sum('assets/audio/sfx.mp3'));
await build(o);
const ls = (d, re) => fs.readdirSync(d).filter(f => re.test(f)).map(f => d + '/' + f), extra = [...ls('fonts', /woff2$/), ...ls('icons', /png$/), ...ls('assets', /\.(bin|jpg|png|webp)$/), ...ls('assets/world', /webp$/), 'assets/audio/sfx.mp3', 'assets/audio/edit.mp3'];
const v = Date.now().toString(36);
const music = ls('assets/audio', /mp3$/).filter(f => !extra.includes(f)), vm = music.reduce((q, f) => (q * 31 + fs.statSync(f).size) >>> 0, 7).toString(36);
fs.writeFileSync('sw.js', fs.readFileSync('src/sw.js', 'utf8').replace('__V__', v).replace('__VM__', vm).replace("['__MUSIC__']", JSON.stringify(music)).replace("['__EXTRA__']", JSON.stringify(extra)).replace('{}/*HASH*/', JSON.stringify(Object.fromEntries(extra.map(f => [f, crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 10)])))));
