/**
 * FAVORITE BUTTON COMPONENT
 * 
 * Reusable star button for:
 * - Adding/removing favorites
 * - Visual feedback with filled/empty star
 * - Smooth animations
 */

import React from 'https://esm.sh/react@18.3.1';

function FavoriteButton({ isLiked, onToggle }) {
    return (
        <button
            onClick={(e) => {
                e.stopPropagation();
                onToggle();
            }}
            style={{
                backgroundColor: 'transparent',
                border: 'none',
                fontSize: '24px',
                cursor: 'pointer',
                padding: '4px 8px',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '6px'
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(212, 175, 55, 0.1)';
                e.currentTarget.style.transform = 'scale(1.2)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.transform = 'scale(1)';
            }}
            title={isLiked ? 'Remove from favorites' : 'Add to favorites'}
        >
            {isLiked ? '⭐' : '☆'}
        </button>
    );
}

export default FavoriteButton;
