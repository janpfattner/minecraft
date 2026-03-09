/**
 * MOBS PAGE
 * 
 * Features:
 * - Search mobs by name/description
 * - Filter by type (hostile/passive)
 * - Filter by difficulty
 * - Display mob stats and behavior
 */

import React, { useState } from 'https://esm.sh/react@18.3.1';
import SearchBar from './SearchBar.jsx';
import MobCard from './MobCard.jsx';
import { MOBS, searchMobs } from './mobs.js';

function MobsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedType, setSelectedType] = useState('');
    const [selectedDifficulty, setSelectedDifficulty] = useState('');

    const mobTypes = ['hostile', 'passive'];
    const difficulties = ['none', 'easy', 'medium', 'hard', 'extreme'];

    // Filter mobs
    const filteredMobs = React.useMemo(() => {
        let results = searchQuery ? searchMobs(searchQuery) : MOBS;
        
        if (selectedType) {
            results = results.filter(mob => mob.type === selectedType);
        }

        if (selectedDifficulty) {
            results = results.filter(mob => mob.difficulty === selectedDifficulty);
        }
        
        return results;
    }, [searchQuery, selectedType, selectedDifficulty]);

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
                    👹 Mobs Guide
                </h1>
                <p style={{
                    fontSize: '16px',
                    color: '#b0b0b0',
                    margin: '0 0 32px 0'
                }}>
                    Learn about Minecraft mobs: their behavior, drops, and combat difficulty.
                </p>

                {/* Search Bar */}
                <div style={{ marginBottom: '32px' }}>
                    <SearchBar
                        placeholder="Search mobs (e.g., creeper, zombie, dragon)..."
                        onSearch={setSearchQuery}
                        onClear={() => setSearchQuery('')}
                    />
                </div>

                {/* Type Filter */}
                <div style={{ marginBottom: '24px' }}>
                    <p style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: '#d4af37',
                        margin: '0 0 12px 0',
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                    }}>
                        Filter by Type
                    </p>
                    <div style={{
                        display: 'flex',
                        gap: '12px',
                        flexWrap: 'wrap'
                    }}>
                        <button
                            onClick={() => setSelectedType('')}
                            style={{
                                backgroundColor: !selectedType ? '#d4af37' : '#2a2a3e',
                                color: !selectedType ? '#1a1a2e' : '#ffffff',
                                border: !selectedType ? 'none' : '2px solid #404050',
                                padding: '8px 16px',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontWeight: 600,
                                fontSize: '14px',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            All Mobs
                        </button>

                        {mobTypes.map(type => (
                            <button
                                key={type}
                                onClick={() => setSelectedType(type)}
                                style={{
                                    backgroundColor: selectedType === type ? '#d4af37' : '#2a2a3e',
                                    color: selectedType === type ? '#1a1a2e' : '#ffffff',
                                    border: selectedType === type ? 'none' : '2px solid #404050',
                                    padding: '8px 16px',
                                    borderRadius: '6px',
                                    cursor: 'pointer',
                                    fontWeight: 600,
                                    fontSize: '14px',
                                    transition: 'all 0.2s ease',
                                    textTransform: 'capitalize'
                                }}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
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
                        >
                            All Difficulties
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
                    Found <strong style={{ color: '#d4af37' }}>{filteredMobs.length}</strong> mob{filteredMobs.length !== 1 ? 's' : ''}
                </p>

                {/* Mobs Grid */}
                {filteredMobs.length > 0 ? (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: '20px'
                    }}>
                        {filteredMobs.map(mob => (
                            <MobCard key={mob.id} mob={mob} />
                        ))}
                    </div>
                ) : (
                    <div style={{
                        textAlign: 'center',
                        padding: '60px 20px',
                        color: '#b0b0b0'
                    }}>
                        <p style={{ fontSize: '18px', margin: '0 0 12px 0' }}>
                            No mobs found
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

export default MobsPage;
