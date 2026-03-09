/**
 * MINECRAFT MOBS DATABASE
 * 
 * Contains detailed information about Minecraft creatures:
 * - Hostile vs Passive
 * - Health points
 * - Drops
 * - Behavior and spawning
 * - Difficulty to fight
 */

export const MOBS = [
    // ===== HOSTILE MOBS =====
    {
        id: 'zombie',
        name: 'Zombie',
        type: 'hostile',
        health: 20,
        damage: 'medium',
        description: 'Green undead creature. Spawns at night or in dark places.',
        behavior: 'Walks slowly toward players. Burns in daylight.',
        drops: 'rotten-flesh',
        difficulty: 'easy',
        image: '🧟',
        spawnLocation: 'Overworld (night)'
    },
    {
        id: 'skeleton',
        name: 'Skeleton',
        type: 'hostile',
        health: 20,
        damage: 'high',
        description: 'Bone creature with bow. Shoots arrows from distance.',
        behavior: 'Stands back and shoots. Burns in daylight.',
        drops: 'bone',
        difficulty: 'medium',
        image: '💀',
        spawnLocation: 'Overworld (night)'
    },
    {
        id: 'creeper',
        name: 'Creeper',
        type: 'hostile',
        health: 20,
        damage: 'very-high',
        description: 'Green explosive creature. Silent and dangerous.',
        behavior: 'Walks toward player and explodes if close. No sound warning.',
        drops: 'gunpowder',
        difficulty: 'medium',
        image: '💥',
        spawnLocation: 'Overworld (night)'
    },
    {
        id: 'spider',
        name: 'Spider',
        type: 'hostile',
        health: 16,
        damage: 'medium',
        description: 'Large eight-legged creature. Fast and can climb walls.',
        behavior: 'Climbs walls and ceilings. Active at night.',
        drops: 'string',
        difficulty: 'medium',
        image: '🕷️',
        spawnLocation: 'Overworld (night)'
    },
    {
        id: 'cave-spider',
        name: 'Cave Spider',
        type: 'hostile',
        health: 12,
        damage: 'medium',
        description: 'Smaller spider that poisons players.',
        behavior: 'Spawns in mine shafts. Applies poison effect.',
        drops: 'string',
        difficulty: 'hard',
        image: '🕷️',
        spawnLocation: 'Mine shafts'
    },
    {
        id: 'enderman',
        name: 'Enderman',
        type: 'hostile',
        health: 40,
        damage: 'high',
        description: 'Tall dark creature from The End. Teleports away.',
        behavior: 'Teleports when hit. Attacks if you look at it.',
        drops: 'ender-pearl',
        difficulty: 'hard',
        image: '👤',
        spawnLocation: 'The End, dark areas'
    },
    {
        id: 'witch',
        name: 'Witch',
        type: 'hostile',
        health: 26,
        damage: 'poison',
        description: 'Magical creature that drinks potions for healing.',
        behavior: 'Drinks healing potions and throws poison potions.',
        drops: 'potion',
        difficulty: 'hard',
        image: '🧙',
        spawnLocation: 'Swamps, night'
    },
    {
        id: 'blaze',
        name: 'Blaze',
        type: 'hostile',
        health: 20,
        damage: 'high',
        description: 'Fire mob from the Nether. Shoots fireballs.',
        behavior: 'Shoots fireballs. Immune to fire.',
        drops: 'blaze-rod',
        difficulty: 'hard',
        image: '🔥',
        spawnLocation: 'Nether fortresses'
    },
    {
        id: 'ghast',
        name: 'Ghast',
        type: 'hostile',
        health: 10,
        damage: 'very-high',
        description: 'Large floating creature from the Nether.',
        behavior: 'Shoots explosive fireballs from distance.',
        drops: 'ghast-tear',
        difficulty: 'hard',
        image: '👻',
        spawnLocation: 'The Nether'
    },
    {
        id: 'magma-cube',
        name: 'Magma Cube',
        type: 'hostile',
        health: 'varies',
        damage: 'medium',
        description: 'Hot jumping mob from the Nether.',
        behavior: 'Jumps around and burns players on contact.',
        drops: 'magma-cream',
        difficulty: 'medium',
        image: '🟥',
        spawnLocation: 'Nether'
    },
    {
        id: 'ender-dragon',
        name: 'Ender Dragon',
        type: 'hostile',
        health: 200,
        damage: 'extreme',
        description: 'Final boss of Minecraft. Found in The End.',
        behavior: 'Flies around and shoots projectiles. Very dangerous.',
        drops: 'dragon-egg',
        difficulty: 'extreme',
        image: '🐉',
        spawnLocation: 'The End dimension'
    },
    {
        id: 'wither',
        name: 'Wither',
        type: 'hostile',
        health: 300,
        damage: 'extreme',
        description: 'Boss mob summoned by player. Destroys blocks.',
        behavior: 'Three-headed flying skeleton. Destroys terrain.',
        drops: 'nether-star',
        difficulty: 'extreme',
        image: '💀',
        spawnLocation: 'Summoned by player'
    },
    {
        id: 'slime',
        name: 'Slime',
        type: 'hostile',
        health: 'varies',
        damage: 'low',
        description: 'Bouncy green cube. Splits into smaller slimes when defeated.',
        behavior: 'Bounces around. Splits into smaller versions.',
        drops: 'slimeball',
        difficulty: 'easy',
        image: '💚',
        spawnLocation: 'Swamps, caves'
    },
    {
        id: 'silverfish',
        name: 'Silverfish',
        type: 'hostile',
        health: 8,
        damage: 'low',
        description: 'Tiny creature from stone blocks in strongholds.',
        behavior: 'Fast and small. Hides in stone blocks.',
        drops: 'none',
        difficulty: 'medium',
        image: '🐛',
        spawnLocation: 'Strongholds'
    },
    
    // ===== PASSIVE MOBS =====
    {
        id: 'chicken',
        name: 'Chicken',
        type: 'passive',
        health: 4,
        damage: 'none',
        description: 'Common farm animal. Drops eggs and meat.',
        behavior: 'Walks around randomly. Flies short distances.',
        drops: 'egg',
        difficulty: 'none',
        image: '🐔',
        spawnLocation: 'Grassland biomes'
    },
    {
        id: 'cow',
        name: 'Cow',
        type: 'passive',
        health: 10,
        damage: 'none',
        description: 'Brown animal. Drops beef and leather.',
        behavior: 'Walks around. Can be bred with wheat.',
        drops: 'beef',
        difficulty: 'none',
        image: '🐄',
        spawnLocation: 'Grassland biomes'
    },
    {
        id: 'pig',
        name: 'Pig',
        type: 'passive',
        health: 10,
        damage: 'none',
        description: 'Pink farm animal. Drops pork chops.',
        behavior: 'Walks randomly. Can be bred.',
        drops: 'pork-chop',
        difficulty: 'none',
        image: '🐷',
        spawnLocation: 'Grassland biomes'
    },
    {
        id: 'sheep',
        name: 'Sheep',
        type: 'passive',
        health: 8,
        damage: 'none',
        description: 'Woolly animal. Drops wool blocks.',
        behavior: 'Eats grass. Can be bred. Drops dyed wool.',
        drops: 'wool',
        difficulty: 'none',
        image: '🐑',
        spawnLocation: 'Grassland biomes'
    },
    {
        id: 'horse',
        name: 'Horse',
        type: 'passive',
        health: 30,
        damage: 'none',
        description: 'Fast animal. Can be tamed and ridden.',
        behavior: 'Runs around. Can be bred. Various colors.',
        drops: 'leather',
        difficulty: 'none',
        image: '🐴',
        spawnLocation: 'Plains'
    },
    {
        id: 'donkey',
        name: 'Donkey',
        type: 'passive',
        health: 30,
        damage: 'none',
        description: 'Similar to horse. Can carry items in chest.',
        behavior: 'Can be tamed. Has inventory slots.',
        drops: 'leather',
        difficulty: 'none',
        image: '🫏',
        spawnLocation: 'Plains'
    },
    {
        id: 'wolf',
        name: 'Wolf',
        type: 'passive',
        health: 8,
        damage: 'none',
        description: 'Can be tamed with bones. Fights for you.',
        behavior: 'Tameable with bones. Becomes loyal pet.',
        drops: 'none',
        difficulty: 'none',
        image: '🐺',
        spawnLocation: 'Forests'
    },
    {
        id: 'cat',
        name: 'Cat',
        type: 'passive',
        health: 10,
        damage: 'none',
        description: 'Tameable pet. Catches mice.',
        behavior: 'Tameable with fish. Follows players.',
        drops: 'string',
        difficulty: 'none',
        image: '🐱',
        spawnLocation: 'Villages'
    },
    {
        id: 'rabbit',
        name: 'Rabbit',
        type: 'passive',
        health: 3,
        damage: 'none',
        description: 'Small hopping animal. Drops rabbit foot.',
        behavior: 'Hops around. Runs away from players.',
        drops: 'rabbit-foot',
        difficulty: 'none',
        image: '🐰',
        spawnLocation: 'Various biomes'
    },
    {
        id: 'villager',
        name: 'Villager',
        type: 'passive',
        health: 20,
        damage: 'none',
        description: 'NPC trader. Different professions offer different trades.',
        behavior: 'Stays in villages. Trades items for emeralds.',
        drops: 'emerald',
        difficulty: 'none',
        image: '👨',
        spawnLocation: 'Villages'
    },
    {
        id: 'parrot',
        name: 'Parrot',
        type: 'passive',
        health: 6,
        damage: 'none',
        description: 'Colorful tameable bird. Mimics mob sounds.',
        behavior: 'Can be tamed with seeds. Sits on shoulders.',
        drops: 'feather',
        difficulty: 'none',
        image: '🦜',
        spawnLocation: 'Jungle'
    },
    {
        id: 'bee',
        name: 'Bee',
        type: 'passive',
        health: 10,
        damage: 'low',
        description: 'Small pollinating insect. Produces honey.',
        behavior: 'Pollinates flowers. Creates honey in hives.',
        drops: 'honeycomb',
        difficulty: 'none',
        image: '🐝',
        spawnLocation: 'Flowers'
    },
    {
        id: 'axolotl',
        name: 'Axolotl',
        type: 'passive',
        health: 14,
        damage: 'none',
        description: 'Water creature. Can be captured with buckets.',
        behavior: 'Lives in water. Can be bred. Fights drowned.',
        drops: 'axolotl',
        difficulty: 'none',
        image: '🦎',
        spawnLocation: 'Caves with water'
    },
];

/**
 * Get mob by ID
 * @param {string} id - Mob ID
 * @returns {Object} Mob object or null
 */
export const getMobById = (id) => {
    return MOBS.find(mob => mob.id === id) || null;
};

/**
 * Get mobs by type
 * @param {string} type - 'hostile' or 'passive'
 * @returns {Array} Mobs of type
 */
export const getMobsByType = (type) => {
    return MOBS.filter(mob => mob.type === type);
};

/**
 * Get hostile mobs only
 * @returns {Array} All hostile mobs
 */
export const getHostileMobs = () => {
    return getMobsByType('hostile');
};

/**
 * Get passive mobs only
 * @returns {Array} All passive mobs
 */
export const getPassiveMobs = () => {
    return getMobsByType('passive');
};

/**
 * Search mobs by name or description
 * @param {string} query - Search query
 * @returns {Array} Matching mobs
 */
export const searchMobs = (query) => {
    const lowercaseQuery = query.toLowerCase();
    return MOBS.filter(mob =>
        mob.name.toLowerCase().includes(lowercaseQuery) ||
        mob.description.toLowerCase().includes(lowercaseQuery)
    );
};

/**
 * Get mobs by difficulty
 * @param {string} difficulty - Difficulty level
 * @returns {Array} Mobs of difficulty
 */
export const getMobsByDifficulty = (difficulty) => {
    return MOBS.filter(mob => mob.difficulty === difficulty);
};
