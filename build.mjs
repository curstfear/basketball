import { build, context } from 'esbuild'; import fs from 'fs'; import http from 'http'; import path from 'path';
const serve = process.argv.includes('--serve');
const o = { entryPoints: ['src/main.js'], bundle: true, minify: !serve, format: 'iife', target: ['safari15'], outfile: 'game.js', legalComments: 'none', logLevel: 'info' };
await build(o);
const ls = (d, re) => fs.readdirSync(d).filter(f => re.test(f)).map(f => d + '/' + f), extra = [...ls('fonts', /woff2$/), ...ls('icons', /png$/), ...ls('assets', /\.(bin|jpg|png|webp)$/), ...ls('assets/world', /webp$/), 'assets/audio/sfx.mp3', 'assets/audio/edit.mp3'];
const v = Date.now().toString(36);
fs.writeFileSync('sw.js', fs.readFileSync('src/sw.js', 'utf8').replace('__V__', v).replace("['__EXTRA__']", JSON.stringify(extra)));
