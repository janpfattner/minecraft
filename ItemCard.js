/**
 * ITEM CARD COMPONENT
 * 
 * Displays individual item with:
 * - Item image/icon
 * - Name and description
 * - Rarity badge
 * - Category
 * - Favorite button
 */

import React from 'https://esm.sh/react@18.3.1';
import { useAppContext } from './AppContext.jsx';
import FavoriteButton from './FavoriteButton.jsx';

function ItemCard({ item }) {
    const { isFavorited, toggleFavorite } = useAppContext();
    const isLiked = isFavorited(item.id, 'item');

    // Determine badge color based on rarity
    const rarityColors = {
        'common': '#4caf50',
        'rare': '#64b5f6',
        'legendary': '#d4af37'
    };

    return (
        <div style={{
            backgroundColor: '#2a2a3e',
            border: isLiked ? '3px solid #d4af37' : '2px solid #404050',
            borderRadius: '12px',
            padding: '16px',
            transition: 'all 0.3s ease',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden'
        }}
        onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#d4af37';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.5)';
            e.currentTarget.style.transform = 'translateY(-4px)';
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = isLiked ? '#d4af37' : '#404050';
            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.3)';
            e.currentTarget.style.transform = 'translateY(0)';
        }}
        >
            {/* Favorite Button */}
            <div style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                zIndex: 10
            }}>
                <FavoriteButton
                    isLiked={isLiked}
                    onToggle={() => toggleFavorite(item.id, 'item')}
                />
            </div>

            {/* Item Image/Icon */}
            <div style={{
                fontSize: '48px',
                textAlign: 'center',
                marginBottom: '12px'
            }}>
                {item.image}
            </div>

            {/* Item Name */}
            <h3 style={{
                fontSize: '18px',
                fontWeight: 700,
                margin: '0 0 8px 0',
                color: '#d4af37',
                wordBreak: 'break-word'
            }}>
                {item.name}
            </h3>

            {/* Rarity Badge */}
            <div style={{
                display: 'inline-block',
                backgroundColor: rarityColors[item.rarity] || '#d4af37',
                color: item.rarity === 'legendary' ? '#1a1a2e' : '#ffffff',
                padding: '4px 12px',
                borderRadius: '4px',
                fontSize: '11px',
                fontWeight: 700,
                marginBottom: '12px',
                textTransform: 'uppercase',
                letterSpacing: '1px'
            }}>
                {item.rarity}
            </div>

            {/* Description */}
            <p style={{
                color: '#b0b0b0',
                fontSize: '14px',
                margin: '12px 0 8px 0',
                lineHeight: '1.5'
            }}>
                {item.description}
            </p>

            {/* Uses/Category */}
            <div style={{
                borderTop: '1px solid #404050',
                paddingTop: '8px',
                marginTop: '8px'
            }}>
                <p style={{
                    fontSize: '13px',
                    color: '#b0b0b0',
                    margin: '0'
                }}>
                    <strong style={{ color: '#4caf50' }}>Uses:</strong> {item.uses}
                </p>
                <p style={{
                    fontSize: '12px',
                    color: '#b0b0b0',
                    margin: '4px 0 0 0'
                }}>
                    <strong style={{ color: '#64b5f6' }}>Category:</strong> {item.category}
                </p>
                <p style={{
                    fontSize: '12px',
                    color: '#b0b0b0',
                    margin: '4px 0 0 0'
                }}>
                    <strong style={{ color: '#f44336' }}>Stackable:</strong> {item.stackable ? 'Yes' : 'No'}
                </p>
            </div>
        </div>
    );
}

export default ItemCard;
