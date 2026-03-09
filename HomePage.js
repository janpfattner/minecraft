/**
 * HOME PAGE
 * 
 * Landing page with:
 * - Welcome message
 * - Feature cards
 * - Quick navigation buttons
 * - Information about the app
 */

import React from 'https://esm.sh/react@18.3.1';

function HomePage({ onNavigate }) {
    // Feature cards
    const features = [
        {
            title: 'Item Search',
            description: 'Find any Minecraft item quickly with detailed information and crafting uses.',
            icon: '📦',
            action: 'items'
        },
        {
            title: 'Crafting Recipes',
            description: 'Explore crafting recipes with visual 3x3 grid representation.',
            icon: '🔨',
            action: 'crafting'
        },
        {
            title: 'Blocks Database',
            description: 'Learn about all Minecraft blocks, their properties, and tools needed.',
            icon: '⛏️',
            action: 'blocks'
        },
        {
            title: 'Mobs Guide',
            description: 'Discover hostile and passive mobs with their behaviors and drops.',
            icon: '👹',
            action: 'mobs'
        },
        {
            title: 'Save Favorites',
            description: 'Bookmark your favorite items and recipes for quick access.',
            icon: '⭐',
            action: 'favorites'
        },
        {
            title: 'Dark Mode UI',
            description: 'Beautiful dark-themed interface optimized for long gaming sessions.',
            icon: '🌙',
            action: null
        }
    ];

    return (
        <div style={{
            minHeight: '100vh',
            padding: '40px 20px',
            backgroundColor: '#1a1a2e'
        }}>
            {/* Hero Section */}
            <div style={{
                textAlign: 'center',
                marginBottom: '60px',
                animation: 'slideInDown 0.6s ease'
            }}>
                <h1 style={{
                    fontSize: '48px',
                    fontWeight: 700,
                    color: '#d4af37',
                    margin: '0 0 16px 0',
                    letterSpacing: '2px'
                }}>
                    ⛏️ Minecraft Companion
                </h1>
                <p style={{
                    fontSize: '20px',
                    color: '#b0b0b0',
                    margin: '0 0 32px 0',
                    lineHeight: '1.6',
                    maxWidth: '600px',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                }}>
                    Your ultimate companion for Minecraft. Explore items, crafting recipes, blocks, and mobs all in one place!
                </p>
            </div>

            {/* Quick Stats */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '16px',
                maxWidth: '800px',
                margin: '0 auto 60px',
                padding: '0 20px'
            }}>
                {[
                    { icon: '📦', label: '30+ Items', count: '30' },
                    { icon: '🔨', label: '20+ Recipes', count: '20' },
                    { icon: '⛏️', label: '40+ Blocks', count: '40' },
                    { icon: '👹', label: '26+ Mobs', count: '26' }
                ].map((stat, idx) => (
                    <div key={idx} style={{
                        backgroundColor: '#2a2a3e',
                        border: '2px solid #404050',
                        borderRadius: '8px',
                        padding: '16px',
                        textAlign: 'center',
                        transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#d4af37';
                        e.currentTarget.style.transform = 'translateY(-4px)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = '#404050';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }}
                    >
                        <p style={{ fontSize: '28px', margin: '0 0 8px 0' }}>{stat.icon}</p>
                        <p style={{ fontSize: '18px', fontWeight: 700, color: '#d4af37', margin: '0' }}>
                            {stat.count}
                        </p>
                        <p style={{ fontSize: '12px', color: '#b0b0b0', margin: '4px 0 0 0' }}>
                            {stat.label}
                        </p>
                    </div>
                ))}
            </div>

            {/* Features Grid */}
            <div style={{
                maxWidth: '1000px',
                margin: '0 auto',
                padding: '0 20px'
            }}>
                <h2 style={{
                    fontSize: '32px',
                    fontWeight: 700,
                    color: '#d4af37',
                    textAlign: 'center',
                    marginBottom: '40px',
                    letterSpacing: '1px'
                }}>
                    Features
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '24px',
                    marginBottom: '60px'
                }}>
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            onClick={() => feature.action && onNavigate(feature.action)}
                            style={{
                                backgroundColor: '#2a2a3e',
                                border: '2px solid #404050',
                                borderRadius: '12px',
                                padding: '24px',
                                cursor: feature.action ? 'pointer' : 'default',
                                transition: 'all 0.3s ease',
                                textAlign: 'center'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = '#d4af37';
                                e.currentTarget.style.boxShadow = '0 8px 24px rgba(212, 175, 55, 0.2)';
                                e.currentTarget.style.transform = 'translateY(-8px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = '#404050';
                                e.currentTarget.style.boxShadow = 'none';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <p style={{ fontSize: '48px', margin: '0 0 16px 0' }}>
                                {feature.icon}
                            </p>
                            <h3 style={{
                                fontSize: '18px',
                                fontWeight: 700,
                                color: '#d4af37',
                                margin: '0 0 12px 0'
                            }}>
                                {feature.title}
                            </h3>
                            <p style={{
                                fontSize: '14px',
                                color: '#b0b0b0',
                                margin: '0',
                                lineHeight: '1.6'
                            }}>
                                {feature.description}
                            </p>
                            {feature.action && (
                                <button style={{
                                    marginTop: '16px',
                                    backgroundColor: '#d4af37',
                                    color: '#1a1a2e',
                                    border: 'none',
                                    padding: '10px 20px',
                                    borderRadius: '6px',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                    fontSize: '14px'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.backgroundColor = '#e5c158';
                                    e.target.style.transform = 'scale(1.05)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.backgroundColor = '#d4af37';
                                    e.target.style.transform = 'scale(1)';
                                }}
                                >
                                    Explore →
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA Section */}
            <div style={{
                backgroundColor: '#0f3460',
                border: '2px solid #d4af37',
                borderRadius: '12px',
                padding: '40px',
                textAlign: 'center',
                maxWidth: '600px',
                margin: '0 auto',
                marginBottom: '40px'
            }}>
                <h2 style={{
                    fontSize: '28px',
                    fontWeight: 700,
                    color: '#d4af37',
                    margin: '0 0 16px 0'
                }}>
                    Ready to Craft?
                </h2>
                <p style={{
                    fontSize: '16px',
                    color: '#b0b0b0',
                    margin: '0 0 24px 0',
                    lineHeight: '1.6'
                }}>
                    Start exploring items, recipes, and guides now to become a Minecraft master!
                </p>
                <button
                    onClick={() => onNavigate('items')}
                    style={{
                        backgroundColor: '#d4af37',
                        color: '#1a1a2e',
                        border: 'none',
                        padding: '14px 32px',
                        borderRadius: '8px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        fontSize: '16px',
                        transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.backgroundColor = '#e5c158';
                        e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.backgroundColor = '#d4af37';
                        e.target.style.transform = 'translateY(0)';
                    }}
                >
                    Get Started →
                </button>
            </div>
        </div>
    );
}

export default HomePage;
