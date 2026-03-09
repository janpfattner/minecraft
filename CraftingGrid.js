/**
 * CRAFTING GRID COMPONENT
 * 
 * Visualizes 3x3 crafting grid layout:
 * [0] [1] [2]
 * [3] [4] [5]
 * [6] [7] [8]
 * 
 * Each cell displays ingredient or is empty
 */

import React from 'https://esm.sh/react@18.3.1';

function CraftingGrid({ ingredients }) {
    // Item emoji map for visualization
    const ingredientEmojis = {
        'wood': '🪵',
        'stick': '📏',
        'iron-ingot': '⬜',
        'diamond': '💎',
        'cobblestone': '🪨',
        'coal': '🖤',
        'string': '🧵',
        'book': '📖',
        'null': null
    };

    return (
        <div style={{
            display: 'inline-block',
            padding: '16px',
            backgroundColor: '#2a2a3e',
            border: '2px solid #d4af37',
            borderRadius: '8px'
        }}>
            {/* Title */}
            <p style={{
                margin: '0 0 12px 0',
                fontSize: '14px',
                fontWeight: 700,
                color: '#d4af37',
                textTransform: 'uppercase',
                letterSpacing: '1px'
            }}>
                Crafting Grid
            </p>

            {/* 3x3 Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 60px)',
                gridTemplateRows: 'repeat(3, 60px)',
                gap: '8px'
            }}>
                {ingredients.map((ingredient, index) => (
                    <div
                        key={index}
                        style={{
                            backgroundColor: ingredient ? '#0f3460' : '#16213e',
                            border: '2px solid #404050',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '28px',
                            cursor: ingredient ? 'default' : 'not-allowed',
                            opacity: ingredient ? 1 : 0.4,
                            transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                            if (ingredient) {
                                e.currentTarget.style.backgroundColor = '#0f5a8f';
                                e.currentTarget.style.borderColor = '#d4af37';
                                e.currentTarget.style.boxShadow = '0 0 10px rgba(212, 175, 55, 0.3)';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (ingredient) {
                                e.currentTarget.style.backgroundColor = '#0f3460';
                                e.currentTarget.style.borderColor = '#404050';
                                e.currentTarget.style.boxShadow = 'none';
                            }
                        }}
                    >
                        {ingredientEmojis[ingredient] || ''}
                    </div>
                ))}
            </div>

            {/* Legend */}
            <p style={{
                fontSize: '12px',
                color: '#b0b0b0',
                margin: '12px 0 0 0',
                textAlign: 'center'
            }}>
                {ingredients.filter(i => i).length} ingredient{ingredients.filter(i => i).length !== 1 ? 's' : ''} used
            </p>
        </div>
    );
}

export default CraftingGrid;
