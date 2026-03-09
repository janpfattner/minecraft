/**
 * BLOCKS PAGE
 * 
 * Features:
 * - Search blocks by name/description
 * - Filter by category (ore, natural, special, crafted)
 * - Display block properties (tool, drops, light level, hardness)
 */

import React, { useState } from 'https://esm.sh/react@18.3.1';
import SearchBar from './SearchBar.jsx';
import BlockCard from './BlockCard.jsx';
import { BLOCKS, getBlockCategories, searchBlocks } from './blocks.js';

function BlocksPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const categories = getBlockCategories();

    // Filter blocks
    const filteredBlocks = React.useMemo(() => {
        let results = searchQuery ? searchBlocks(searchQuery) : BLOCKS;
        
        if (selectedCategory) {
            results = results.filter(block => block.category === selectedCategory);
        }
        
        return results;
    }, [searchQuery, selectedCategory]);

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
                    ⛏️ Blocks Database
                </h1>
                <p style={{
                    fontSize: '16px',
                    color: '#b0b0b0',
                    margin: '0 0 32px 0'
                }}>
                    Explore all Minecraft blocks, their properties, and what tools you need to mine them.
                </p>

                {/* Search Bar */}
                <div style={{ marginBottom: '32px' }}>
                    <SearchBar
                        placeholder="Search blocks (e.g., diamond ore, cobblestone)..."
                        onSearch={setSearchQuery}
                        onClear={() => setSearchQuery('')}
                    />
                </div>

                {/* Category Filter */}
                <div style={{ marginBottom: '32px' }}>
                    <p style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: '#d4af37',
                        margin: '0 0 12px 0',
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                    }}>
                        Filter by Category
                    </p>
                    <div style={{
                        display: 'flex',
                        gap: '12px',
                        flexWrap: 'wrap'
                    }}>
                        <button
                            onClick={() => setSelectedCategory('')}
                            style={{
                                backgroundColor: !selectedCategory ? '#d4af37' : '#2a2a3e',
                                color: !selectedCategory ? '#1a1a2e' : '#ffffff',
                                border: !selectedCategory ? 'none' : '2px solid #404050',
                                padding: '8px 16px',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontWeight: 600,
                                fontSize: '14px',
                                transition: 'all 0.2s ease'
                            }}
                            onMouseEnter={(e) => {
                                if (selectedCategory !== '') {
                                    e.target.style.borderColor = '#d4af37';
                                    e.target.style.color = '#d4af37';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (selectedCategory !== '') {
                                    e.target.style.borderColor = '#404050';
                                    e.target.style.color = '#ffffff';
                                }
                            }}
                        >
                            All Blocks
                        </button>

                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                style={{
                                    backgroundColor: selectedCategory === category ? '#d4af37' : '#2a2a3e',
                                    color: selectedCategory === category ? '#1a1a2e' : '#ffffff',
                                    border: selectedCategory === category ? 'none' : '2px solid #404050',
                                    padding: '8px 16px',
                                    borderRadius: '6px',
                                    cursor: 'pointer',
                                    fontWeight: 600,
                                    fontSize: '14px',
                                    transition: 'all 0.2s ease',
                                    textTransform: 'capitalize'
                                }}
                                onMouseEnter={(e) => {
                                    if (selectedCategory !== category) {
                                        e.target.style.borderColor = '#d4af37';
                                        e.target.style.color = '#d4af37';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (selectedCategory !== category) {
                                        e.target.style.borderColor = '#404050';
                                        e.target.style.color = '#ffffff';
                                    }
                                }}
                            >
                                {category}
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
                    Found <strong style={{ color: '#d4af37' }}>{filteredBlocks.length}</strong> block{filteredBlocks.length !== 1 ? 's' : ''}
                </p>

                {/* Blocks Grid */}
                {filteredBlocks.length > 0 ? (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: '20px'
                    }}>
                        {filteredBlocks.map(block => (
                            <BlockCard key={block.id} block={block} />
                        ))}
                    </div>
                ) : (
                    <div style={{
                        textAlign: 'center',
                        padding: '60px 20px',
                        color: '#b0b0b0'
                    }}>
                        <p style={{ fontSize: '18px', margin: '0 0 12px 0' }}>
                            No blocks found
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

export default BlocksPage;
