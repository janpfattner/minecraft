/**
 * CRAFTING GUIDE PAGE
 * 
 * Features:
 * - Search recipes by name
 * - Filter by difficulty level
 * - Filter by category (tools, weapons, food, etc.)
 * - Display crafting cards with visual grids
 */

import React, { useState } from 'https://esm.sh/react@18.3.1';
import SearchBar from './SearchBar.jsx';
import RecipeCard from './RecipeCard.jsx';
import { RECIPES, getRecipesByDifficulty, searchRecipes } from './recipes.js';

function CraftingGuidePage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDifficulty, setSelectedDifficulty] = useState('');

    const difficulties = ['beginner', 'intermediate', 'advanced'];

    // Filter recipes based on search and difficulty
    const filteredRecipes = React.useMemo(() => {
        let results = searchQuery ? searchRecipes(searchQuery) : RECIPES;
        
        if (selectedDifficulty) {
            results = results.filter(recipe => recipe.difficulty === selectedDifficulty);
        }
        
        return results;
    }, [searchQuery, selectedDifficulty]);

    return (
        <div style={{
            minHeight: '100vh',
            padding: '40px 20px',
            backgroundColor: '#1a1a2e'
        }}>
            <div style={{
                maxWidth: '1000px',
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
                    🔨 Crafting Guide
                </h1>
                <p style={{
                    fontSize: '16px',
                    color: '#b0b0b0',
                    margin: '0 0 32px 0'
                }}>
                    Explore crafting recipes with visual 3x3 grid representations to master the craft.
                </p>

                {/* Search Bar */}
                <div style={{ marginBottom: '32px' }}>
                    <SearchBar
                        placeholder="Search recipes (e.g., diamond sword, pickaxe)..."
                        onSearch={setSearchQuery}
                        onClear={() => setSearchQuery('')}
                    />
                </div>

                {/* Difficulty Filter */}
                <div style={{ marginBottom: '32px' }}>
                    <p style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: '#d4af37',
                        margin: '0 0 12px 0',
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                    }}>
                        Filter by Difficulty
                    </p>
                    <div style={{
                        display: 'flex',
                        gap: '12px',
                        flexWrap: 'wrap'
                    }}>
                        <button
                            onClick={() => setSelectedDifficulty('')}
                            style={{
                                backgroundColor: !selectedDifficulty ? '#d4af37' : '#2a2a3e',
                                color: !selectedDifficulty ? '#1a1a2e' : '#ffffff',
                                border: !selectedDifficulty ? 'none' : '2px solid #404050',
                                padding: '8px 16px',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontWeight: 600,
                                fontSize: '14px',
                                transition: 'all 0.2s ease'
                            }}
                            onMouseEnter={(e) => {
                                if (selectedDifficulty !== '') {
                                    e.target.style.borderColor = '#d4af37';
                                    e.target.style.color = '#d4af37';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (selectedDifficulty !== '') {
                                    e.target.style.borderColor = '#404050';
                                    e.target.style.color = '#ffffff';
                                }
                            }}
                        >
                            All Recipes
                        </button>

                        {difficulties.map(difficulty => (
                            <button
                                key={difficulty}
                                onClick={() => setSelectedDifficulty(difficulty)}
                                style={{
                                    backgroundColor: selectedDifficulty === difficulty ? '#d4af37' : '#2a2a3e',
                                    color: selectedDifficulty === difficulty ? '#1a1a2e' : '#ffffff',
                                    border: selectedDifficulty === difficulty ? 'none' : '2px solid #404050',
                                    padding: '8px 16px',
                                    borderRadius: '6px',
                                    cursor: 'pointer',
                                    fontWeight: 600,
                                    fontSize: '14px',
                                    transition: 'all 0.2s ease',
                                    textTransform: 'capitalize'
                                }}
                                onMouseEnter={(e) => {
                                    if (selectedDifficulty !== difficulty) {
                                        e.target.style.borderColor = '#d4af37';
                                        e.target.style.color = '#d4af37';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (selectedDifficulty !== difficulty) {
                                        e.target.style.borderColor = '#404050';
                                        e.target.style.color = '#ffffff';
                                    }
                                }}
                            >
                                {difficulty}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Results Count */}
                <p style={{
                    fontSize: '14px',
                    color: '#b0b0b0',
                    margin: '0 0 24px 0'
                }}>
                    Found <strong style={{ color: '#d4af37' }}>{filteredRecipes.length}</strong> recipe{filteredRecipes.length !== 1 ? 's' : ''}
                </p>

                {/* Recipes List */}
                {filteredRecipes.length > 0 ? (
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '20px'
                    }}>
                        {filteredRecipes.map(recipe => (
                            <RecipeCard key={recipe.id} recipe={recipe} />
                        ))}
                    </div>
                ) : (
                    <div style={{
                        textAlign: 'center',
                        padding: '60px 20px',
                        color: '#b0b0b0'
                    }}>
                        <p style={{ fontSize: '18px', margin: '0 0 12px 0' }}>
                            No recipes found
                        </p>
                        <p style={{ fontSize: '14px', margin: '0' }}>
                            Try adjusting your search or filters
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default CraftingGuidePage;
