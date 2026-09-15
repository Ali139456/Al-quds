const DEFAULT_BURGER_VARIETIES_JSON = JSON.stringify([
  { name: 'Regular', priceModifier: 0 },
  { name: 'Large', priceModifier: 150 },
  { name: 'XLarge', priceModifier: 250 },
]);
const DEFAULT_ADDON_IDS_JSON = JSON.stringify([
  'addon_fries',
  'addon_drink',
  'addon_pepsi',
  'addon_coca_cola',
  'addon_fanta',
  'addon_sprite',
  'addon_7up',
  'addon_mirinda',
]);

/** Upsert menu_items from seed-menu.js and hide removed categories. */
function syncMenuFromSeed({ run, save }) {
  const menuRows = require('./seed-menu.js');
  const ids = menuRows.map((r) => r.id);

  for (const row of menuRows) {
    const isBurger = row.category === 'burgers';
    run(
      `INSERT OR REPLACE INTO menu_items (id, name, description, price, category, image, rating, prep_time, in_stock, varieties, addon_ids)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`,
      [
        row.id,
        row.name,
        row.description || '',
        row.price,
        row.category,
        row.image || '🍔',
        row.rating ?? 4.5,
        row.prepTime ?? 15,
        isBurger ? DEFAULT_BURGER_VARIETIES_JSON : null,
        isBurger ? DEFAULT_ADDON_IDS_JSON : null,
      ]
    );
  }

  if (ids.length) {
    const placeholders = ids.map(() => '?').join(', ');
    run(`UPDATE menu_items SET in_stock = 0 WHERE id NOT IN (${placeholders})`, ids);
  }

  run("UPDATE menu_categories SET active = 0 WHERE id = 'chinese'");
  run("UPDATE menu_categories SET active = 1, sort_order = 1 WHERE id = 'burgers'");
  run("UPDATE menu_categories SET active = 1, sort_order = 2 WHERE id = 'arabian'");
  run("UPDATE menu_categories SET active = 1, sort_order = 3 WHERE id = 'fried'");
  run("UPDATE menu_categories SET active = 1, sort_order = 4 WHERE id = 'pasta'");
  run("UPDATE menu_categories SET active = 1, sort_order = 5 WHERE id = 'fries'");
  run("UPDATE menu_categories SET active = 1, sort_order = 6 WHERE id = 'drinks'");

  if (save) save();
  return menuRows.length;
}

module.exports = { syncMenuFromSeed };
