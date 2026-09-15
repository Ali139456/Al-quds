/**
 * Copy AI-generated menu images into backend/uploads/menu/
 *
 * Place generated JPGs named by item id (e.g. b12.jpg, a7.jpg) in:
 *   FoodOrderApp/assets/generated-menu/
 *
 * Usage: node scripts/sync-generated-menu-images.js
 */
const fs = require('fs');
const path = require('path');

const ids = [
  'b12', 'b13', 'b14', 'b15', 'b16', 'b17', 'b18', 'b19', 'b20', 'b21',
  'a7', 'a8', 'p7', 'p8', 'fr1', 'fr2', 'd1', 'd2',
];

const srcDir = path.join(__dirname, '..', '..', 'assets', 'generated-menu');
const destDir = path.join(__dirname, '..', 'uploads', 'menu');

if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });

let copied = 0;
for (const id of ids) {
  const src = path.join(srcDir, `${id}.jpg`);
  const dest = path.join(destDir, `${id}.jpg`);
  if (!fs.existsSync(src)) {
    console.warn('Skip (missing):', src);
    continue;
  }
  fs.copyFileSync(src, dest);
  copied++;
  console.log('Copied', `${id}.jpg`);
}

console.log(`Done: ${copied}/${ids.length} images synced to uploads/menu`);
