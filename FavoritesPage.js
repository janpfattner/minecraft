/**
 * FAVORITES PAGE
 * 
 * Features:
 * - Display all favorited items and recipes
 * - Show which items/recipes are saved
 * - Quick access to favorites
 * - Remove from favorites
 */

import React from 'https://esm.sh/react@18.3.1';
import ItemCard from './ItemCard.jsx';
import RecipeCard from './RecipeCard.jsx';
import { getItemById } from './items.js';
import { getRecipeById } from './recipes.js';

function FavoritesPage({ favorites }) {
    // Separate favorites by type
    const favoriteItems = favorites
        .filter(fav => fav.type === 'item')
        .map(fav => getItemById(fav.id))
        .filter(Boolean);

    const favoriteRecipes = favorites
        .filter(fav => fav.type === 'recipe')
        .map(fav => getRecipeById(fav.id))
        .filter(Boolean);

    return (
        <div style={{
            minHeight: '100vh',
            padding: '40px 20px',
            backgroundColor: '#1a1a2e'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto'
            }}>
                {/* Header */}
                <h1 style={{
                    fontSize: '36px',
                    fontWeight: 700,
                    color: '#d4af37',
                    margin: '0 0 12px 0',
                    letterSpacing: '1px'
                }}>
                    ⭐ Favorites
                </h1>
                <p style={{
                    fontSize: '16px',
                    color: '#b0b0b0',
                    margin: '0 0 32px 0'
                }}>
                    Your saved items and recipes for quick access.
                </p>

                {/* Empty State */}
                {favorites.length === 0 ? (
                    <div style={{
                        backgroundColor: '#2a2a3e',
                        border: '2px solid #404050',
                        borderRadius: '12px',
                        padding: '60px 20px',
                        textAlign: 'center'
                    }}>
                        <p style={{
                            fontSize: '36px',
                            margin: '0 0 16px 0'
                        }}>
                            ☆
                        </p>
                        <p style={{
                            fontSize: '20px',
                            fontWeight: 700,
                            color: '#d4af37',
                            margin: '0 0 12px 0'
                        }}>
                            No Favorites Yet
                        </p>
                        <p style={{
                            fontSize: '14px',
                            color: '#b0b0b0',
                            margin: '0 0 24px 0'
                        }}>
                            Start bookmarking items and recipes to see them here.
                        </p>
                        <p style={{
                            fontSize: '12px',
                            color: '#b0b0b0',
                            margin: '0'
                        }}>
                            Click the ⭐ icon on any item or recipe to add it to your favorites.
                        </p>
                    </div>
                ) : (
                    <div>
                        {/* Favorite Items Section */}
                        {favoriteItems.length > 0 && (
                            <div style={{ marginBottom: '48px' }}>
                                <h2 style={{
                                    fontSize: '24px',
                                    fontWeight: 700,
                                    color: '#d4af37',
                                    margin: '0 0 24px 0',
                                    paddingBottom: '12px',
                                    borderBottom: '2px solid #404050'
                                }}>
                                    📦 Favorite Items ({favoriteItems.length})
                                </h2>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                                    gap: '20px'
                                }}>
                                    {favoriteItems.map(item => (
                                        <ItemCard key={item.id} item={item} />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Favorite Recipes Section */}
                        {favoriteRecipes.length > 0 && (
                            <div>
                                <h2 style={{
                                    fontSize: '24px',
                                    fontWeight: 700,
                                    color: '#d4af37',
                                    margin: '0 0 24px 0',
                                    paddingBottom: '12px',
                                    borderBottom: '2px solid #404050'
                                }}>
                                    🔨 Favorite Recipes ({favoriteRecipes.length})
                                </h2>
                                <div style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '20px'
                                }}>
                                    {favoriteRecipes.map(recipe => (
                                        <RecipeCard key={recipe.id} recipe={recipe} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Total Count */}
                {favorites.length > 0 && (
                    <div style={{
                        marginTop: '48px',
                        paddingTop: '24px',
                        borderTop: '2px solid #404050',
                        textAlign: 'center'
                    }}>
                        <p style={{
                            fontSize: '14px',
                            color: '#b0b0b0',
                            margin: '0'
                        }}>
                            Total favorites: <strong style={{ color: '#d4af37' }}>{favorites.length}</strong>
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default FavoritesPage;
