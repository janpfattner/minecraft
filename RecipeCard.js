/**
 * RECIPE CARD COMPONENT
 * 
 * Displays crafting recipe with:
 * - Recipe name and description
 * - Crafting grid visualization
 * - Output item and quantity
 * - Difficulty level
 * - Favorite button
 */

import React from 'https://esm.sh/react@18.3.1';
import CraftingGrid from './CraftingGrid.jsx';
import { useAppContext } from './AppContext.jsx';
import FavoriteButton from './FavoriteButton.jsx';

function RecipeCard({ recipe }) {
    const { isFavorited, toggleFavorite } = useAppContext();
    const isLiked = isFavorited(recipe.id, 'recipe');

    // Difficulty colors
    const difficultyColors = {
        'beginner': '#4caf50',
        'intermediate': '#ff9800',
        'advanced': '#f44336'
    };

    return (
        <div style={{
            backgroundColor: '#2a2a3e',
            border: isLiked ? '3px solid #d4af37' : '2px solid #404050',
            borderRadius: '12px',
            padding: '20px',
            transition: 'all 0.3s ease',
            marginBottom: '16px'
        }}
        onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#d4af37';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.5)';
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = isLiked ? '#d4af37' : '#404050';
            e.currentTarget.style.boxShadow = 'none';
        }}
        >
            {/* Header with Title and Favorite */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'start',
                marginBottom: '16px'
            }}>
                <div style={{ flex: 1 }}>
                    <h3 style={{
                        fontSize: '20px',
                        fontWeight: 700,
                        margin: '0 0 8px 0',
                        color: '#d4af37'
                    }}>
                        {recipe.name}
                    </h3>
                    <p style={{
                        margin: '0',
                        color: '#b0b0b0',
                        fontSize: '14px'
                    }}>
                        {recipe.description}
                    </p>
                </div>
                <FavoriteButton
                    isLiked={isLiked}
                    onToggle={() => toggleFavorite(recipe.id, 'recipe')}
                />
            </div>

            {/* Main Content Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'auto 1fr auto',
                gap: '32px',
                alignItems: 'center',
                marginBottom: '16px',
                '@media (max-width: 768px)': {
                    gridTemplateColumns: '1fr',
                    gap: '16px'
                }
            }}>
                {/* Crafting Grid */}
                <CraftingGrid ingredients={recipe.ingredients} />

                {/* Arrow and Output */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '16px'
                }}>
                    <span style={{
                        fontSize: '32px',
                        color: '#d4af37'
                    }}>
                        →
                    </span>
                </div>

                {/* Output */}
                <div style={{
                    backgroundColor: '#0f3460',
                    border: '2px solid #d4af37',
                    borderRadius: '8px',
                    padding: '16px',
                    textAlign: 'center',
                    minWidth: '120px'
                }}>
                    <p style={{
                        fontSize: '12px',
                        color: '#b0b0b0',
                        margin: '0 0 8px 0',
                        textTransform: 'uppercase'
                    }}>
                        Output
                    </p>
                    <p style={{
                        fontSize: '36px',
                        margin: '8px 0'
                    }}>
                        📦
                    </p>
                    <p style={{
                        fontSize: '14px',
                        fontWeight: 700,
                        color: '#d4af37',
                        margin: '0'
                    }}>
                        {recipe.output.itemId}
                    </p>
                    <p style={{
                        fontSize: '12px',
                        color: '#64b5f6',
                        margin: '4px 0 0 0'
                    }}>
                        × {recipe.output.quantity}
                    </p>
                </div>
            </div>

            {/* Footer with Difficulty and Category */}
            <div style={{
                display: 'flex',
                gap: '16px',
                borderTop: '1px solid #404050',
                paddingTop: '12px'
            }}>
                {/* Difficulty Badge */}
                <div>
                    <span style={{
                        backgroundColor: difficultyColors[recipe.difficulty],
                        color: recipe.difficulty === 'beginner' ? '#ffffff' : '#1a1a2e',
                        padding: '6px 12px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                    }}>
                        {recipe.difficulty}
                    </span>
                </div>

                {/* Category */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    color: '#b0b0b0',
                    fontSize: '12px'
                }}>
                    <span style={{ marginRight: '6px' }}>📂</span>
                    {recipe.category}
                </div>
            </div>
        </div>
    );
}

export default RecipeCard;
