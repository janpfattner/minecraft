/**
 * MINECRAFT ITEMS DATABASE
 * 
 * Complete list of common Minecraft items with:
 * - Unique ID
 * - Display name
 * - Category (tools, weapons, food, etc.)
 * - Description
 * - Stackable info
 * - Rarity level
 */

export const ITEMS = [
    // ===== TOOLS =====
    {
        id: 'diamond-pickaxe',
        name: 'Diamond Pickaxe',
        category: 'tools',
        description: 'Used to mine diamonds and obsidian. The strongest pickaxe in vanilla Minecraft.',
        stackable: false,
        rarity: 'legendary',
        image: '⛏️',
        uses: 'Mining ore and stone blocks'
    },
    {
        id: 'iron-pickaxe',
        name: 'Iron Pickaxe',
        category: 'tools',
        description: 'A versatile tool for mining stone and various ores.',
        stackable: false,
        rarity: 'rare',
        image: '⛏️',
        uses: 'Mining stone, coal, iron, and redstone'
    },
    {
        id: 'wooden-pickaxe',
        name: 'Wooden Pickaxe',
        category: 'tools',
        description: 'The first pickaxe you can craft. Essential for early game mining.',
        stackable: false,
        rarity: 'common',
        image: '⛏️',
        uses: 'Mining cobblestone and wood'
    },
    {
        id: 'diamond-axe',
        name: 'Diamond Axe',
        category: 'tools',
        description: 'The best axe for chopping wood. Can also be used as a weapon.',
        stackable: false,
        rarity: 'legendary',
        image: '🪓',
        uses: 'Chopping wood and leaves'
    },
    {
        id: 'diamond-shovel',
        name: 'Diamond Shovel',
        category: 'tools',
        description: 'The fastest tool for digging sand, gravel, and dirt.',
        stackable: false,
        rarity: 'legendary',
        image: '🔧',
        uses: 'Digging sand, dirt, and gravel'
    },
    
    // ===== WEAPONS =====
    {
        id: 'diamond-sword',
        name: 'Diamond Sword',
        category: 'weapons',
        description: 'The strongest melee weapon dealing 7 damage per hit.',
        stackable: false,
        rarity: 'legendary',
        image: '⚔️',
        uses: 'Combat against mobs and players'
    },
    {
        id: 'iron-sword',
        name: 'Iron Sword',
        category: 'weapons',
        description: 'A reliable weapon dealing 6 damage per hit.',
        stackable: false,
        rarity: 'rare',
        image: '⚔️',
        uses: 'Mid-game combat'
    },
    {
        id: 'bow',
        name: 'Bow',
        category: 'weapons',
        description: 'Ranged weapon that shoots arrows. Requires arrows as ammunition.',
        stackable: false,
        rarity: 'rare',
        image: '🏹',
        uses: 'Ranged combat with arrows'
    },
    
    // ===== FOOD =====
    {
        id: 'apple',
        name: 'Apple',
        category: 'food',
        description: 'Restores 4 hunger points. Found on oak leaves.',
        stackable: true,
        rarity: 'common',
        image: '🍎',
        uses: 'Restoring hunger'
    },
    {
        id: 'cooked-beef',
        name: 'Cooked Beef',
        category: 'food',
        description: 'Restores 8 hunger points. Obtained by cooking raw beef.',
        stackable: true,
        rarity: 'common',
        image: '🍖',
        uses: 'Restoring hunger'
    },
    {
        id: 'golden-apple',
        name: 'Golden Apple',
        category: 'food',
        description: 'Restores 4 hunger points and grants temporary absorption hearts.',
        stackable: true,
        rarity: 'legendary',
        image: '🍎',
        uses: 'Healing and protection'
    },
    {
        id: 'bread',
        name: 'Bread',
        category: 'food',
        description: 'Restores 5 hunger points. Made from wheat.',
        stackable: true,
        rarity: 'common',
        image: '🍞',
        uses: 'Restoring hunger'
    },
    
    // ===== MATERIALS =====
    {
        id: 'diamond',
        name: 'Diamond',
        category: 'materials',
        description: 'Rare gem used for crafting the best tools and weapons.',
        stackable: true,
        rarity: 'legendary',
        image: '💎',
        uses: 'Crafting legendary tools and armor'
    },
    {
        id: 'iron-ingot',
        name: 'Iron Ingot',
        category: 'materials',
        description: 'Obtained by smelting iron ore. Used for mid-tier tools and armor.',
        stackable: true,
        rarity: 'rare',
        image: '⬜',
        uses: 'Crafting iron tools and armor'
    },
    {
        id: 'gold-ingot',
        name: 'Gold Ingot',
        category: 'materials',
        description: 'Obtained by smelting gold ore. Soft metal used for decoration.',
        stackable: true,
        rarity: 'rare',
        image: '🟨',
        uses: 'Crafting and decoration'
    },
    {
        id: 'emerald',
        name: 'Emerald',
        category: 'materials',
        description: 'Rare green gem used for trading with villagers.',
        stackable: true,
        rarity: 'legendary',
        image: '🟢',
        uses: 'Trading with villagers'
    },
    {
        id: 'redstone-dust',
        name: 'Redstone Dust',
        category: 'materials',
        description: 'Powers circuits and mechanisms. Essential for redstone contraptions.',
        stackable: true,
        rarity: 'rare',
        image: '🔴',
        uses: 'Redstone circuits and contraptions'
    },
    {
        id: 'lapis-lazuli',
        name: 'Lapis Lazuli',
        category: 'materials',
        description: 'Blue ore used for enchanting and decoration.',
        stackable: true,
        rarity: 'rare',
        image: '🔵',
        uses: 'Enchanting and decoration'
    },
    {
        id: 'stick',
        name: 'Stick',
        category: 'materials',
        description: 'Obtained from wood. Used in many recipes.',
        stackable: true,
        rarity: 'common',
        image: '📏',
        uses: 'Crafting tools and decorations'
    },
    {
        id: 'string',
        name: 'String',
        category: 'materials',
        description: 'Dropped by spiders. Used in crafting and for fishing rods.',
        stackable: true,
        rarity: 'common',
        image: '🧵',
        uses: 'Crafting bows, fishing rods'
    },
    
    // ===== ARMOR =====
    {
        id: 'diamond-helmet',
        name: 'Diamond Helmet',
        category: 'armor',
        description: 'The strongest helmet providing maximum protection.',
        stackable: false,
        rarity: 'legendary',
        image: '⚪',
        uses: 'Head protection'
    },
    {
        id: 'iron-chestplate',
        name: 'Iron Chestplate',
        category: 'armor',
        description: 'Provides significant chest protection.',
        stackable: false,
        rarity: 'rare',
        image: '⬜',
        uses: 'Chest protection'
    },
    
    // ===== BLOCKS =====
    {
        id: 'crafting-table',
        name: 'Crafting Table',
        category: 'blocks',
        description: 'Used to craft items with a 3x3 grid.',
        stackable: true,
        rarity: 'common',
        image: '📦',
        uses: 'Crafting items'
    },
    {
        id: 'furnace',
        name: 'Furnace',
        category: 'blocks',
        description: 'Used to smelt ore into ingots and cook food.',
        stackable: true,
        rarity: 'common',
        image: '🔥',
        uses: 'Smelting and cooking'
    },
    {
        id: 'chest',
        name: 'Chest',
        category: 'blocks',
        description: 'Storage container for items.',
        stackable: true,
        rarity: 'common',
        image: '📦',
        uses: 'Item storage'
    },
    {
        id: 'bookshelf',
        name: 'Bookshelf',
        category: 'blocks',
        description: 'Used for enchanting and decoration. Boosts enchantment table.',
        stackable: true,
        rarity: 'common',
        image: '📚',
        uses: 'Enchanting boost and decoration'
    },
    {
        id: 'torch',
        name: 'Torch',
        category: 'blocks',
        description: 'Light source for illuminating areas.',
        stackable: true,
        rarity: 'common',
        image: '🔦',
        uses: 'Light source'
    },
];

/**
 * Search items by name or description
 * @param {string} query - Search query
 * @returns {Array} Matching items
 */
export const searchItems = (query) => {
    const lowercaseQuery = query.toLowerCase();
    return ITEMS.filter(item =>
        item.name.toLowerCase().includes(lowercaseQuery) ||
        item.description.toLowerCase().includes(lowercaseQuery) ||
        item.category.toLowerCase().includes(lowercaseQuery)
    );
};

/**
 * Get items by category
 * @param {string} category - Category name
 * @returns {Array} Items in category
 */
export const getItemsByCategory = (category) => {
    return ITEMS.filter(item => item.category === category);
};

/**
 * Get item by ID
 * @param {string} id - Item ID
 * @returns {Object} Item object or null
 */
export const getItemById = (id) => {
    return ITEMS.find(item => item.id === id) || null;
};

/**
 * Get all unique categories
 * @returns {Array} Category names
 */
export const getCategories = () => {
    return [...new Set(ITEMS.map(item => item.category))];
};
