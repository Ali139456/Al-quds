#!/usr/bin/env node
/**
 * Set the production API URL across mobile app, web app, and EAS build config.
 * Usage: node scripts/set-api-url.js https://your-app.up.railway.app
 */
const fs = require('fs');
const path = require('path');

const url = process.argv[2]?.trim().replace(/\/$/, '');
if (!url || !/^https?:\/\/.+/i.test(url)) {
  console.error('Usage: node scripts/set-api-url.js https://your-app.up.railway.app');
  process.exit(1);
}

const root = path.join(__dirname, '..');
const webRoot = path.join(root, 'web');

function write(rel, content) {
  const file = path.join(root, rel);
  fs.writeFileSync(file, content, 'utf8');
  console.log('  updated', rel);
}

function patch(rel, fn) {
  const file = path.join(root, rel);
  const next = fn(fs.readFileSync(file, 'utf8'));
  fs.writeFileSync(file, next, 'utf8');
  console.log('  updated', rel);
}

function patchWeb(rel, fn) {
  const file = path.join(webRoot, rel);
  const next = fn(fs.readFileSync(file, 'utf8'));
  fs.writeFileSync(file, next, 'utf8');
  console.log('  updated web/', rel);
}

console.log('\nSetting production API URL to:', url, '\n');

write(
  'config/production-api.js',
  `/**\n * Production backend URL (Railway). Update with:\n *   node scripts/set-api-url.js https://YOUR-APP.up.railway.app\n */\nmodule.exports = '${url}';\n`
);

patch('constants/api.ts', (c) =>
  c.replace(/const PRODUCTION_API_URL = '[^']*';/, `const PRODUCTION_API_URL = '${url}';`)
);

patch('app.json', (c) => {
  const json = JSON.parse(c);
  json.expo.extra = json.expo.extra || {};
  json.expo.extra.apiUrl = url;
  return JSON.stringify(json, null, 2) + '\n';
});

patch('eas.json', (c) => c.replace(/"EXPO_PUBLIC_API_URL": "[^"]*"/g, `"EXPO_PUBLIC_API_URL": "${url}"`));

patchWeb('src/lib/api.ts', (c) =>
  c.replace(
    /\(process\.env\.NEXT_PUBLIC_API_URL \|\| '[^']*'\)/,
    `(process.env.NEXT_PUBLIC_API_URL || '${url}')`
  )
);

patchWeb('src/lib/utils.ts', (c) =>
  c.replace(
    /\(process\.env\.NEXT_PUBLIC_API_URL \|\| '[^']*'\)/,
    `(process.env.NEXT_PUBLIC_API_URL || '${url}')`
  )
);

patchWeb('next.config.ts', (c) =>
  c.replace(
    /process\.env\.NEXT_PUBLIC_API_URL \|\| '[^']*'/,
    `process.env.NEXT_PUBLIC_API_URL || '${url}'`
  )
);

patchWeb('.env.example', () => `NEXT_PUBLIC_API_URL=${url}\n`);

const envLocal = path.join(webRoot, '.env.local');
fs.writeFileSync(envLocal, `NEXT_PUBLIC_API_URL=${url}\n`, 'utf8');
console.log('  updated web/.env.local');

const envExample = path.join(root, '.env.example');
let example = fs.readFileSync(envExample, 'utf8');
if (/^NEXT_PUBLIC_API_URL=/m.test(example)) {
  example = example.replace(/^NEXT_PUBLIC_API_URL=.*$/m, `NEXT_PUBLIC_API_URL=${url}`);
} else {
  example += `\nNEXT_PUBLIC_API_URL=${url}\n`;
}
fs.writeFileSync(envExample, example, 'utf8');
console.log('  updated .env.example');

console.log('\nDone. Next steps:');
console.log('  1. Deploy backend to Railway (FoodOrderApp/backend)');
console.log('  2. Test:', url + '/api/menu');
console.log('  3. Build APK: npx eas-cli build --profile preview --platform android');
console.log('  4. Local dev still uses EXPO_PUBLIC_API_URL in .env (LAN IP or localhost)\n');
