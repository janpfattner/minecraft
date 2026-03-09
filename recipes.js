/**
 * MINECRAFT CRAFTING RECIPES DATABASE
 * 
 * Crafting grid layout (3x3):
 * [0] [1] [2]
 * [3] [4] [5]
 * [6] [7] [8]
 * 
 * Each recipe contains:
 * - ingredients: Array of 9 positions (empty = null)
 * - output: Result item and quantity
 * - description: How to craft
 */

export const RECIPES = [
    // ===== BASIC TOOLS =====
    {
        id: 'wooden-pickaxe',
        name: 'Wooden Pickaxe',
        description: 'Essential first tool for mining stone',
        output: { itemId: 'wooden-pickaxe', quantity: 1 },
        ingredients: [
            'wood', 'wood', 'wood',    // [0] [1] [2]
            null, 'stick', null,       // [3] [4] [5]
            null, 'stick', null        // [6] [7] [8]
        ],
        difficulty: 'beginner',
        category: 'tools'
    },
    {
        id: 'stone-pickaxe',
        name: 'Stone Pickaxe',
        description: 'Better than wooden, can mine iron ore',
        output: { itemId: 'iron-pickaxe', quantity: 1 },
        ingredients: [
            'cobblestone', 'cobblestone', 'cobblestone',
            null, 'stick', null,
            null, 'stick', null
        ],
        difficulty: 'beginner',
        category: 'tools'
    },
    {
        id: 'iron-pickaxe',
        name: 'Iron Pickaxe',
        description: 'Can mine diamonds and obsidian',
        output: { itemId: 'iron-pickaxe', quantity: 1 },
        ingredients: [
            'iron-ingot', 'iron-ingot', 'iron-ingot',
            null, 'stick', null,
            null, 'stick', null
        ],
        difficulty: 'intermediate',
        category: 'tools'
    },
    {
        id: 'diamond-pickaxe',
        name: 'Diamond Pickaxe',
        description: 'The best pickaxe for mining everything',
        output: { itemId: 'diamond-pickaxe', quantity: 1 },
        ingredients: [
            'diamond', 'diamond', 'diamond',
            null, 'stick', null,
            null, 'stick', null
        ],
        difficulty: 'advanced',
        category: 'tools'
    },
    {
        id: 'wooden-axe',
        name: 'Wooden Axe',
        description: 'Basic tool for chopping wood',
        output: { itemId: 'wooden-pickaxe', quantity: 1 },
        ingredients: [
            'wood', 'wood', null,
            'wood', 'stick', null,
            null, 'stick', null
        ],
        difficulty: 'beginner',
        category: 'tools'
    },
    {
        id: 'wooden-shovel',
        name: 'Wooden Shovel',
        description: 'Used for digging dirt and sand',
        output: { itemId: 'wooden-pickaxe', quantity: 1 },
        ingredients: [
            null, 'wood', null,
            null, 'stick', null,
            null, 'stick', null
        ],
        difficulty: 'beginner',
        category: 'tools'
    },
    
    // ===== WEAPONS =====
    {
        id: 'wooden-sword',
        name: 'Wooden Sword',
        description: 'Basic weapon for early game combat',
        output: { itemId: 'wooden-pickaxe', quantity: 1 },
        ingredients: [
            null, 'wood', null,
            null, 'wood', null,
            null, 'stick', null
        ],
        difficulty: 'beginner',
        category: 'weapons'
    },
    {
        id: 'iron-sword',
        name: 'Iron Sword',
        description: 'Strong weapon for mid-game combat',
        output: { itemId: 'iron-sword', quantity: 1 },
        ingredients: [
            null, 'iron-ingot', null,
            null, 'iron-ingot', null,
            null, 'stick', null
        ],
        difficulty: 'intermediate',
        category: 'weapons'
    },
    {
        id: 'diamond-sword',
        name: 'Diamond Sword',
        description: 'Strongest melee weapon in vanilla Minecraft',
        output: { itemId: 'diamond-sword', quantity: 1 },
        ingredients: [
            null, 'diamond', null,
            null, 'diamond', null,
            null, 'stick', null
        ],
        difficulty: 'advanced',
        category: 'weapons'
    },
    {
        id: 'bow',
        name: 'Bow',
        description: 'Ranged weapon requiring arrows as ammunition',
        output: { itemId: 'bow', quantity: 1 },
        ingredients: [
            null, 'stick', 'string',
            'stick', null, 'string',
            null, 'stick', 'string'
        ],
        difficulty: 'beginner',
        category: 'weapons'
    },
    
    // ===== ARMOR =====
    {
        id: 'iron-helmet',
        name: 'Iron Helmet',
        description: 'Iron head protection',
        output: { itemId: 'iron-chestplate', quantity: 1 },
        ingredients: [
            'iron-ingot', 'iron-ingot', 'iron-ingot',
            'iron-ingot', null, 'iron-ingot',
            null, null, null
        ],
        difficulty: 'intermediate',
        category: 'armor'
    },
    {
        id: 'diamond-helmet',
        name: 'Diamond Helmet',
        description: 'Diamond head protection for maximum safety',
        output: { itemId: 'diamond-helmet', quantity: 1 },
        ingredients: [
            'diamond', 'diamond', 'diamond',
            'diamond', null, 'diamond',
            null, null, null
        ],
        difficulty: 'advanced',
        category: 'armor'
    },
    {
        id: 'iron-chestplate',
        name: 'Iron Chestplate',
        description: 'Iron chest protection',
        output: { itemId: 'iron-chestplate', quantity: 1 },
        ingredients: [
            'iron-ingot', null, 'iron-ingot',
            'iron-ingot', 'iron-ingot', 'iron-ingot',
            'iron-ingot', 'iron-ingot', 'iron-ingot'
        ],
        difficulty: 'intermediate',
        category: 'armor'
    },
    
    // ===== BLOCKS & STRUCTURES =====
    {
        id: 'crafting-table',
        name: 'Crafting Table',
        description: 'Essential for accessing the 3x3 grid',
        output: { itemId: 'crafting-table', quantity: 1 },
        ingredients: [
            'wood', 'wood', null,
            'wood', 'wood', null,
            null, null, null
        ],
        difficulty: 'beginner',
        category: 'blocks'
    },
    {
        id: 'furnace',
        name: 'Furnace',
        description: 'Used for smelting ore and cooking food',
        output: { itemId: 'furnace', quantity: 1 },
        ingredients: [
            'cobblestone', 'cobblestone', 'cobblestone',
            'cobblestone', null, 'cobblestone',
            'cobblestone', 'cobblestone', 'cobblestone'
        ],
        difficulty: 'beginner',
        category: 'blocks'
    },
    {
        id: 'chest',
        name: 'Chest',
        description: 'Basic storage container for items',
        output: { itemId: 'chest', quantity: 1 },
        ingredients: [
            'wood', 'wood', 'wood',
            'wood', null, 'wood',
            'wood', 'wood', 'wood'
        ],
        difficulty: 'beginner',
        category: 'blocks'
    },
    {
        id: 'torch',
        name: 'Torch',
        description: 'Light source - craft 4 at a time',
        output: { itemId: 'torch', quantity: 4 },
        ingredients: [
            null, 'coal', null,
            null, 'stick', null,
            null, null, null
        ],
        difficulty: 'beginner',
        category: 'blocks'
    },
    {
        id: 'bookshelf',
        name: 'Bookshelf',
        description: 'Boosts enchanting table power',
        output: { itemId: 'bookshelf', quantity: 1 },
        ingredients: [
            'wood', 'wood', 'wood',
            'book', 'book', 'book',
            'wood', 'wood', 'wood'
        ],
        difficulty: 'beginner',
        category: 'blocks'
    },
    {
        id: 'crafting-table-full',
        name: 'Crafting Table (Full)',
        description: 'Standard 4-plank version',
        output: { itemId: 'crafting-table', quantity: 1 },
        ingredients: [
            'wood', 'wood', null,
            'wood', 'wood', null,
            null, null, null
        ],
        difficulty: 'beginner',
        category: 'blocks'
    },
];

/**
 * Get recipe by ID
 * @param {string} id - Recipe ID
 * @returns {Object} Recipe object or null
 */
export const getRecipeById = (id) => {
    return RECIPES.find(recipe => recipe.id === id) || null;
};

/**
 * Get recipes by difficulty
 * @param {string} difficulty - 'beginner', 'intermediate', 'advanced'
 * @returns {Array} Recipes matching difficulty
 */
export const getRecipesByDifficulty = (difficulty) => {
    return RECIPES.filter(recipe => recipe.difficulty === difficulty);
};

/**
 * Get recipes by category
 * @param {string} category - Category name
 * @returns {Array} Recipes in category
 */
export const getRecipesByCategory = (category) => {
    return RECIPES.filter(recipe => recipe.category === category);
};

/**
 * Search recipes by name
 * @param {string} query - Search query
 * @returns {Array} Matching recipes
 */
export const searchRecipes = (query) => {
    const lowercaseQuery = query.toLowerCase();
    return RECIPES.filter(recipe =>
        recipe.name.toLowerCase().includes(lowercaseQuery) ||
        recipe.description.toLowerCase().includes(lowercaseQuery)
    );
};

/**
 * Get all unique categories
 * @returns {Array} Category names
 */
export const getRecipeCategories = () => {
    return [...new Set(RECIPES.map(recipe => recipe.category))];
};
