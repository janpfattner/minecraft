/**
 * NAVIGATION COMPONENT
 * 
 * Top navigation bar with:
 * - App logo and title
 * - Navigation menu
 * - Active page indicator
 * - Responsive design
 */

import React from 'https://esm.sh/react@18.3.1';

function Navigation({ currentPage, onNavigate, favoritesCount }) {
    // Navigation menu items with icons
    const navItems = [
        { id: 'home', label: 'Home', icon: '🏠' },
        { id: 'items', label: 'Items', icon: '📦' },
        { id: 'crafting', label: 'Recipes', icon: '🔨' },
        { id: 'blocks', label: 'Blocks', icon: '⛏️' },
        { id: 'mobs', label: 'Mobs', icon: '👹' },
        { id: 'favorites', label: 'Favorites', icon: '⭐' }
    ];

    return (
        <nav style={{
            backgroundColor: '#16213e',
            borderBottom: '3px solid #d4af37',
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '70px',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)'
        }}>
            {/* Logo and Title */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                cursor: 'pointer',
                transition: 'transform 0.3s ease'
            }}
            onClick={() => onNavigate('home')}
            >
                <span style={{ fontSize: '32px' }}>⛏️</span>
                <div>
                    <h1 style={{
                        fontSize: '24px',
                        fontWeight: 700,
                        margin: 0,
                        color: '#d4af37',
                        letterSpacing: '1px'
                    }}>
                        Minecraft Companion
                    </h1>
                    <p style={{
                        fontSize: '11px',
                        color: '#b0b0b0',
                        margin: '2px 0 0 0',
                        textTransform: 'uppercase',
                        letterSpacing: '2px'
                    }}>
                        Your Ultimate Helper
                    </p>
                </div>
            </div>

            {/* Navigation Menu */}
            <ul style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                listStyle: 'none',
                margin: 0,
                padding: 0,
                flexWrap: 'wrap'
            }}>
                {navItems.map(item => (
                    <li key={item.id}>
                        <button
                            onClick={() => onNavigate(item.id)}
                            style={{
                                backgroundColor: currentPage === item.id ? '#d4af37' : 'transparent',
                                color: currentPage === item.id ? '#1a1a2e' : '#ffffff',
                                border: currentPage === item.id ? 'none' : '2px solid #404050',
                                padding: '8px 16px',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontWeight: 600,
                                fontSize: '14px',
                                transition: 'all 0.2s ease',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                whiteSpace: 'nowrap'
                            }}
                            onMouseEnter={(e) => {
                                if (currentPage !== item.id) {
                                    e.target.style.borderColor = '#d4af37';
                                    e.target.style.color = '#d4af37';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (currentPage !== item.id) {
                                    e.target.style.borderColor = '#404050';
                                    e.target.style.color = '#ffffff';
                                }
                            }}
                        >
                            <span style={{ fontSize: '16px' }}>{item.icon}</span>
                            <span style={{ display: 'none', '@media (min-width: 768px)': { display: 'inline' } }}>
                                {item.label}
                            </span>
                        </button>
                    </li>
                ))}
            </ul>

            {/* Favorites Badge */}
            {favoritesCount > 0 && (
                <div style={{
                    backgroundColor: '#f44336',
                    color: '#ffffff',
                    borderRadius: '50%',
                    width: '24px',
                    height: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px',
                    fontWeight: 700,
                    marginLeft: '12px'
                }}>
                    {favoritesCount}
                </div>
            )}
        </nav>
    );
}

export default Navigation;
