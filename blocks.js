/**
 * MINECRAFT BLOCKS DATABASE
 * 
 * Contains information about various Minecraft blocks including:
 * - Name and description
 * - Tool required to mine
 * - Drop items
 * - Light level
 * - Type/category
 * - Unique properties
 */

export const BLOCKS = [
    // ===== NATURAL BLOCKS =====
    {
        id: 'stone',
        name: 'Stone',
        description: 'Common block found underground. Drops cobblestone when mined.',
        category: 'natural',
        toolRequired: 'pickaxe',
        drops: 'cobblestone',
        lightLevel: 0,
        hardness: 'hard',
        image: '⬜'
    },
    {
        id: 'cobblestone',
        name: 'Cobblestone',
        description: 'Dropped from stone. Main building block for early game structures.',
        category: 'natural',
        toolRequired: 'pickaxe',
        drops: 'cobblestone',
        lightLevel: 0,
        hardness: 'hard',
        image: '🪨'
    },
    {
        id: 'dirt',
        name: 'Dirt',
        description: 'Common block found on the surface and underground.',
        category: 'natural',
        toolRequired: 'shovel',
        drops: 'dirt',
        lightLevel: 0,
        hardness: 'soft',
        image: '🟫'
    },
    {
        id: 'grass-block',
        name: 'Grass Block',
        description: 'Top layer of the surface. Grows seeds.',
        category: 'natural',
        toolRequired: 'shovel',
        drops: 'dirt',
        lightLevel: 0,
        hardness: 'soft',
        image: '🌱'
    },
    {
        id: 'sand',
        name: 'Sand',
        description: 'Found in deserts and beaches. Falls when not supported.',
        category: 'natural',
        toolRequired: 'shovel',
        drops: 'sand',
        lightLevel: 0,
        hardness: 'soft',
        image: '🟨'
    },
    {
        id: 'gravel',
        name: 'Gravel',
        description: 'Found in gravel patches. Falls when unsupported, drops flint.',
        category: 'natural',
        toolRequired: 'shovel',
        drops: 'flint',
        lightLevel: 0,
        hardness: 'soft',
        image: '⬜'
    },
    {
        id: 'oak-wood',
        name: 'Oak Wood',
        description: 'Wood from oak trees. Used for crafting planks.',
        category: 'natural',
        toolRequired: 'axe',
        drops: 'oak-wood',
        lightLevel: 0,
        hardness: 'soft',
        image: '🪵'
    },
    {
        id: 'oak-leaves',
        name: 'Oak Leaves',
        description: 'Leaves from oak trees. Can drop apples when broken.',
        category: 'natural',
        toolRequired: 'sword',
        drops: 'sapling',
        lightLevel: 0,
        hardness: 'soft',
        image: '🍃'
    },
    
    // ===== ORE BLOCKS =====
    {
        id: 'coal-ore',
        name: 'Coal Ore',
        description: 'Black ore found underground. Drops coal for fuel.',
        category: 'ore',
        toolRequired: 'pickaxe',
        drops: 'coal',
        lightLevel: 0,
        hardness: 'medium',
        image: '🖤'
    },
    {
        id: 'iron-ore',
        name: 'Iron Ore',
        description: 'Gray ore found deep underground. Must be smelted.',
        category: 'ore',
        toolRequired: 'stone-pickaxe',
        drops: 'iron-ore',
        lightLevel: 0,
        hardness: 'hard',
        image: '⬜'
    },
    {
        id: 'gold-ore',
        name: 'Gold Ore',
        description: 'Yellow ore found in lower layers. Drops gold ore which must be smelted.',
        category: 'ore',
        toolRequired: 'iron-pickaxe',
        drops: 'gold-ore',
        lightLevel: 0,
        hardness: 'hard',
        image: '🟨'
    },
    {
        id: 'diamond-ore',
        name: 'Diamond Ore',
        description: 'Cyan ore found in deepest layers. Extremely valuable!',
        category: 'ore',
        toolRequired: 'iron-pickaxe',
        drops: 'diamond',
        lightLevel: 0,
        hardness: 'very-hard',
        image: '💎'
    },
    {
        id: 'redstone-ore',
        name: 'Redstone Ore',
        description: 'Red ore used for making redstone dust for circuits.',
        category: 'ore',
        toolRequired: 'iron-pickaxe',
        drops: 'redstone-dust',
        lightLevel: 0,
        hardness: 'hard',
        image: '🔴'
    },
    {
        id: 'lapis-ore',
        name: 'Lapis Ore',
        description: 'Blue ore used for enchanting and decoration.',
        category: 'ore',
        toolRequired: 'stone-pickaxe',
        drops: 'lapis-lazuli',
        lightLevel: 0,
        hardness: 'hard',
        image: '🔵'
    },
    {
        id: 'emerald-ore',
        name: 'Emerald Ore',
        description: 'Green ore from mountain biomes. Used for trading.',
        category: 'ore',
        toolRequired: 'iron-pickaxe',
        drops: 'emerald',
        lightLevel: 0,
        hardness: 'hard',
        image: '💚'
    },
    
    // ===== SPECIAL BLOCKS =====
    {
        id: 'obsidian',
        name: 'Obsidian',
        description: 'Black volcanic rock. Takes long to mine. Used for Nether portal.',
        category: 'special',
        toolRequired: 'diamond-pickaxe',
        drops: 'obsidian',
        lightLevel: 0,
        hardness: 'extremely-hard',
        image: '🖤'
    },
    {
        id: 'lava',
        name: 'Lava',
        description: 'Hot flowing liquid. Dangerous! Used with water to create obsidian.',
        category: 'special',
        toolRequired: 'none',
        drops: 'none',
        lightLevel: 15,
        hardness: 'liquid',
        image: '🔥'
    },
    {
        id: 'water',
        name: 'Water',
        description: 'Flowing liquid. Essential for many farms and mechanisms.',
        category: 'special',
        toolRequired: 'none',
        drops: 'none',
        lightLevel: 0,
        hardness: 'liquid',
        image: '💧'
    },
    {
        id: 'end-stone',
        name: 'End Stone',
        description: 'Block found in The End dimension. Very hard to mine.',
        category: 'special',
        toolRequired: 'pickaxe',
        drops: 'end-stone',
        lightLevel: 0,
        hardness: 'very-hard',
        image: '🟨'
    },
    {
        id: 'netherrack',
        name: 'Netherrack',
        description: 'Red block from the Nether. Breaks fast with any tool.',
        category: 'special',
        toolRequired: 'any',
        drops: 'netherrack',
        lightLevel: 0,
        hardness: 'very-soft',
        image: '🔴'
    },
    
    // ===== CRAFTED BLOCKS =====
    {
        id: 'crafting-table',
        name: 'Crafting Table',
        description: 'Access to 3x3 crafting grid. Essential for progression.',
        category: 'crafted',
        toolRequired: 'any',
        drops: 'crafting-table',
        lightLevel: 0,
        hardness: 'soft',
        image: '📦'
    },
    {
        id: 'furnace',
        name: 'Furnace',
        description: 'Smelts ore into ingots and cooks food.',
        category: 'crafted',
        toolRequired: 'pickaxe',
        drops: 'furnace',
        lightLevel: 13,
        hardness: 'hard',
        image: '🔥'
    },
    {
        id: 'chest',
        name: 'Chest',
        description: '27 inventory slots. Double chests have 54 slots.',
        category: 'crafted',
        toolRequired: 'any',
        drops: 'chest',
        lightLevel: 0,
        hardness: 'soft',
        image: '📦'
    },
    {
        id: 'torch',
        name: 'Torch',
        description: 'Light source. Place on walls or ground.',
        category: 'crafted',
        toolRequired: 'none',
        drops: 'torch',
        lightLevel: 14,
        hardness: 'very-soft',
        image: '🔦'
    },
    {
        id: 'bookshelf',
        name: 'Bookshelf',
        description: 'Increases enchanting table power. Store books.',
        category: 'crafted',
        toolRequired: 'any',
        drops: 'book',
        lightLevel: 0,
        hardness: 'soft',
        image: '📚'
    },
    {
        id: 'workbench',
        name: 'Crafting Table',
        description: 'Wooden crafting surface for 3x3 recipes.',
        category: 'crafted',
        toolRequired: 'any',
        drops: 'crafting-table',
        lightLevel: 0,
        hardness: 'soft',
        image: '🪵'
    },
];

/**
 * Get block by ID
 * @param {string} id - Block ID
 * @returns {Object} Block object or null
 */
export const getBlockById = (id) => {
    return BLOCKS.find(block => block.id === id) || null;
};

/**
 * Get blocks by category
 * @param {string} category - Category name
 * @returns {Array} Blocks in category
 */
export const getBlocksByCategory = (category) => {
    return BLOCKS.filter(block => block.category === category);
};

/**
 * Search blocks by name or description
 * @param {string} query - Search query
 * @returns {Array} Matching blocks
 */
export const searchBlocks = (query) => {
    const lowercaseQuery = query.toLowerCase();
    return BLOCKS.filter(block =>
        block.name.toLowerCase().includes(lowercaseQuery) ||
        block.description.toLowerCase().includes(lowercaseQuery) ||
        block.category.toLowerCase().includes(lowercaseQuery)
    );
};

/**
 * Get blocks that require specific tool
 * @param {string} tool - Tool name
 * @returns {Array} Blocks that require tool
 */
export const getBlocksByTool = (tool) => {
    return BLOCKS.filter(block =>
        block.toolRequired === tool ||
        block.toolRequired === 'any'
    );
};

/**
 * Get all unique categories
 * @returns {Array} Category names
 */
export const getBlockCategories = () => {
    return [...new Set(BLOCKS.map(block => block.category))];
};

/**
 * Get blocks that emit light
 * @returns {Array} Light-emitting blocks
 */
export const getLightEmittingBlocks = () => {
    return BLOCKS.filter(block => block.lightLevel > 0);
};
