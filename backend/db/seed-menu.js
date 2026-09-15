const { menuItemImage } = require('./menu-images');

/** Al-Quds menu — synced with Al Quds menu Design_compressed.pdf */
module.exports = [
  // BURGERS (Beef)
  { id: 'b1', name: 'Cocain', description: 'Buttered brioche bun loaded with double smash patties, melted American cheese, apple cider relish, cinnamon sauce & garlic mustard sauce.', price: 1099, category: 'burgers', image: menuItemImage('b1'), rating: 4.9, prepTime: 18 },
  { id: 'b12', name: 'Al-Quds Royal', description: 'Buttered brosh bun, dual smash patty, cocktail punch sauce & Mexican cheese with caramel onion & Mexican sauce.', price: 1099, category: 'burgers', image: menuItemImage('b12'), rating: 4.9, prepTime: 18 },
  { id: 'b13', name: 'Mushroom Melt Smash', description: 'Buttered brosh bun, dual smash patty, Mexican mushroom sauce & jalapeño, Swiss cheese with mint sauce & coconut milk sauce.', price: 1099, category: 'burgers', image: menuItemImage('b13'), rating: 4.9, prepTime: 18 },
  { id: 'b14', name: 'Forest Smash', description: 'Buttered brioche bun layered with juicy double smash patties, melted Swiss cheese, black pan sauce & three signature sauces.', price: 999, category: 'burgers', image: menuItemImage('b14'), rating: 4.8, prepTime: 17 },
  { id: 'b15', name: 'Cross Line', description: 'Buttered brioche bun, dual smash patties, caramelized onion, cucumber & onion pickles with jalapeño & mushroom.', price: 999, category: 'burgers', image: menuItemImage('b15'), rating: 4.8, prepTime: 17 },
  { id: 'b4', name: 'Snacher', description: 'Dual smash patties with cheese, grilled veggies, jalapeño, mushroom, caramelized onion & signature sauces.', price: 849, category: 'burgers', image: menuItemImage('b4'), rating: 4.8, prepTime: 16 },
  { id: 'b6', name: 'Mount Everest', description: 'Potato bun loaded with tender grilled steak chunks, double Mexican cheese, fresh cucumber, onion, pickles & signature mushroom sauce.', price: 1099, category: 'burgers', image: menuItemImage('b6'), rating: 4.9, prepTime: 18 },
  { id: 'b16', name: 'Ambition Smash', description: 'Buttered brioche bun loaded with double smash patties, melted American cheese, apple cider relish, cinnamon sauce & garlic mustard sauce.', price: 899, category: 'burgers', image: menuItemImage('b16'), rating: 4.8, prepTime: 16 },
  { id: 'b2', name: 'Addiction', description: 'Buttered bun loaded with double smash patties, melted cheese, caramelized onion & signature red and white sauces.', price: 849, category: 'burgers', image: menuItemImage('b2'), rating: 4.8, prepTime: 16 },
  { id: 'b8', name: 'Capture Single', description: 'Juicy BBQ-flavoured smash patty with fresh cucumber, onion & signature sauce.', price: 599, category: 'burgers', image: menuItemImage('b8'), rating: 4.7, prepTime: 14 },
  { id: 'b9', name: 'Capture Double', description: 'Juicy BBQ-flavoured double smash patty with fresh cucumber, onion & signature sauce.', price: 749, category: 'burgers', image: menuItemImage('b9'), rating: 4.8, prepTime: 16 },
  // BURGERS (Chicken)
  { id: 'b17', name: 'The Ultimate Smash', description: 'Soft potato bun with a juicy smash patty, double American cheese, steak chunks, fresh cucumber, onion & signature white and red sauces.', price: 750, category: 'burgers', image: menuItemImage('b17'), rating: 4.8, prepTime: 15 },
  { id: 'b18', name: 'The Elite Smash', description: 'Buttered brioche bun, double smash patties, caramelized onion, cucumber & onion pickles with jalapeño & mushroom.', price: 750, category: 'burgers', image: menuItemImage('b18'), rating: 4.8, prepTime: 15 },
  { id: 'b19', name: 'Curiosity Smash', description: 'Buttered brosh bun, dual smash patty, cocktail punch sauce & Mexican cheese with caramel onion & Mexican sauce.', price: 750, category: 'burgers', image: menuItemImage('b19'), rating: 4.7, prepTime: 15 },
  { id: 'b20', name: 'Imagination', description: 'Buttered brioche bun layered with Thai steak, melted Swiss cheese, black pan sauce & three signature sauces.', price: 750, category: 'burgers', image: menuItemImage('b20'), rating: 4.7, prepTime: 15 },
  { id: 'b21', name: 'Brosta', description: 'Buttered bun loaded with grilled Thai steak, melted cheese, caramelized onion & a blend of two signature sauces.', price: 750, category: 'burgers', image: menuItemImage('b21'), rating: 4.7, prepTime: 15 },
  { id: 'b10', name: 'Smokiya', description: 'Bun with two pieces of fried chicken, cheese, signature sauce & creamy cabbage sauce.', price: 699, category: 'burgers', image: menuItemImage('b10'), rating: 4.7, prepTime: 14 },
  { id: 'b3', name: 'Chicken Royale Tower', description: 'Buttered bun with grilled Thai steak, melted cheese, grilled veggies, jalapeño, mushroom, caramelized onion & signature sauces.', price: 699, category: 'burgers', image: menuItemImage('b3'), rating: 4.8, prepTime: 14 },
  { id: 'b7', name: 'Marijuana', description: 'Buttered brioche bun with Thai steak, Mexican mushroom sauce, jalapeño, Swiss cheese, mint sauce & coconut milk sauce.', price: 699, category: 'burgers', image: menuItemImage('b7'), rating: 4.7, prepTime: 14 },
  // ARABIAN
  { id: 'a7', name: 'Khubs Al Buraq', description: 'Smoky grilled beef steak chunks shawarma with melted American cheese, Lubna sauce, tomato puree, tangy vinegar veggies & grilled vegetables.', price: 1299, category: 'arabian', image: menuItemImage('a7'), rating: 4.9, prepTime: 20 },
  { id: 'a8', name: 'Khubs Al Rumansia', description: 'Smoky grilled chicken steak chunks shawarma with melted American cheese, Lubna sauce, tomato puree, tangy vinegar veggies & grilled vegetables.', price: 999, category: 'arabian', image: menuItemImage('a8'), rating: 4.9, prepTime: 18 },
  { id: 'a2', name: 'Khubs Al Dajaj', description: 'Baik chicken with Lubna sauce & hummus vinegar veggies.', price: 899, category: 'arabian', image: menuItemImage('a2'), rating: 4.8, prepTime: 15 },
  { id: 'a1', name: 'Khubs Al Laham', description: 'Baik beef with Lubna sauce & hummus vinegar veggies.', price: 999, category: 'arabian', image: menuItemImage('a1'), rating: 4.8, prepTime: 15 },
  { id: 'a3', name: 'Laham Batatus', description: 'Loaded fries topped with smashed beef, Swiss cheese, mushroom, jalapeño, extra cheese & a blend of three signature sauces.', price: 849, category: 'arabian', image: menuItemImage('a3'), rating: 4.8, prepTime: 14 },
  { id: 'a6', name: 'Baik Al Batatus', description: 'Loaded fries topped with smashed chicken, Swiss cheese, mushroom, jalapeño, extra cheese & a blend of three signature sauces.', price: 749, category: 'arabian', image: menuItemImage('a6'), rating: 4.7, prepTime: 12 },
  // PASTA
  { id: 'p7', name: 'Alfredo Pasta', description: 'Creamy Alfredo pasta with signature sauce.', price: 750, category: 'pasta', image: menuItemImage('p7'), rating: 4.8, prepTime: 16 },
  { id: 'p8', name: 'Alfredo Rumansia', description: 'Alfredo pasta with Rumansia-style grilled chicken & signature sauce.', price: 750, category: 'pasta', image: menuItemImage('p8'), rating: 4.8, prepTime: 16 },
  // FRIED
  { id: 'f3', name: 'Crispy Chicken Tender - 5pcs', description: 'Crispy chicken tender strips coated with signature red sauce.', price: 999, category: 'fried', image: menuItemImage('f3'), rating: 4.7, prepTime: 12 },
  { id: 'f4', name: 'Crispy Chicken Tender - 10pcs', description: 'Crispy chicken tender strips coated with signature red sauce.', price: 1899, category: 'fried', image: menuItemImage('f4'), rating: 4.8, prepTime: 18 },
  { id: 'f7', name: 'Cheesy Stuff Rolat - 6pcs', description: 'Boneless chicken roll stuffed with fresh veggies and cooked to perfection.', price: 599, category: 'fried', image: menuItemImage('f7'), rating: 4.8, prepTime: 12 },
  { id: 'f8', name: 'Cheesy Stuff Rolat - 12pcs', description: 'Boneless chicken roll stuffed with fresh veggies and cooked to perfection.', price: 1129, category: 'fried', image: menuItemImage('f8'), rating: 4.8, prepTime: 18 },
  { id: 'f5', name: 'Funky Wings - 5pcs', description: 'Crispy wings tossed in red pan sauce, topped with sesame seeds & signature red sauce.', price: 599, category: 'fried', image: menuItemImage('f5'), rating: 4.7, prepTime: 10 },
  // FRIES
  { id: 'fr1', name: 'Plain Fries', description: 'Classic crispy plain fries.', price: 220, category: 'fries', image: menuItemImage('fr1'), rating: 4.5, prepTime: 8 },
  { id: 'fr2', name: 'Curly Fries', description: 'Seasoned curly fries.', price: 399, category: 'fries', image: menuItemImage('fr2'), rating: 4.6, prepTime: 10 },
  // DRINKS
  { id: 'd1', name: 'Cola Next', description: 'Refreshing cola drink.', price: 100, category: 'drinks', image: menuItemImage('d1'), rating: 4.5, prepTime: 2 },
  { id: 'd2', name: 'Fizz Up', description: 'Sparkling fizzy drink.', price: 100, category: 'drinks', image: menuItemImage('d2'), rating: 4.5, prepTime: 2 },
];
