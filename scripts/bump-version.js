#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'fs';

const [, , newVersion] = process.argv;

if (!newVersion || !/^\d+\.\d+\.\d+$/.test(newVersion)) {
  console.error('Usage: node scripts/bump-version.js <major.minor.patch>');
  process.exit(1);
}

const pkgPath = new URL('../package.json', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const srcPath = new URL('../src/index.js', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');

const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
const oldVersion = pkg.version;
pkg.version = newVersion;
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');

let src = readFileSync(srcPath, 'utf8');
src = src.replace(/version: '[^']+'/, `version: '${newVersion}'`);
writeFileSync(srcPath, src);

console.log(`Version bumped: ${oldVersion} → ${newVersion}`);
console.log('Run `npm run build` to rebuild dist files.');
