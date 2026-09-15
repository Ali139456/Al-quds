/**
 * Force-sync menu_items from seed-menu.js (for existing DBs after menu PDF updates).
 * Usage: node scripts/reseed-menu.js
 */
const path = require('path');
const { init } = require('../db/connection');
const { syncMenuFromSeed } = require('../db/sync-menu-from-seed');

async function main() {
  const { run, save } = await init();
  const count = syncMenuFromSeed({ run, save });
  console.log(`Menu reseeded: ${count} items active, old items marked out of stock.`);
  console.log('DB path:', path.resolve(__dirname, '../data/alquds.db'));
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
