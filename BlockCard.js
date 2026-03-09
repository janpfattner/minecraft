/**
 * BLOCK CARD COMPONENT
 * 
 * Displays Minecraft block with:
 * - Block icon
 * - Name and description
 * - Tool required
 * - Drops
 * - Light level
 * - Hardness
 */

import React from 'https://esm.sh/react@18.3.1';

function BlockCard({ block }) {
    // Get color for tool required
    const toolColors = {
        'pickaxe': '#64b5f6',
        'shovel': '#ff9800',
        'axe': '#4caf50',
        'sword': '#f44336',
        'any': '#d4af37',
        'none': '#b0b0b0'
    };

    // Get color for hardness
    const hardnessColors = {
        'very-soft': '#4caf50',
        'soft': '#8bc34a',
        'medium': '#ff9800',
        'hard': '#ff5722',
        'very-hard': '#f44336',
        'extremely-hard': '#d32f2f',
        'liquid': '#64b5f6'
    };

    return (
        <div style={{
            backgroundColor: '#2a2a3e',
            border: '2px solid #404050',
            borderRadius: '12px',
            padding: '16px',
            transition: 'all 0.3s ease',
            cursor: 'default'
        }}
        onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#d4af37';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.5)';
            e.currentTarget.style.transform = 'translateY(-4px)';
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#404050';
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.transform = 'translateY(0)';
        }}
        >
            {/* Block Icon */}
            <div style={{
                fontSize: '48px',
                textAlign: 'center',
                marginBottom: '12px'
            }}>
                {block.image}
            </div>

            {/* Block Name */}
            <h3 style={{
                fontSize: '18px',
                fontWeight: 700,
                margin: '0 0 8px 0',
                color: '#d4af37'
            }}>
                {block.name}
            </h3>

            {/* Category Badge */}
            <div style={{
                display: 'inline-block',
                backgroundColor: '#0f3460',
                color: '#64b5f6',
                padding: '4px 12px',
                borderRadius: '4px',
                fontSize: '11px',
                fontWeight: 700,
                marginBottom: '12px',
                textTransform: 'uppercase',
                border: '1px solid #64b5f6'
            }}>
                {block.category}
            </div>

            {/* Description */}
            <p style={{
                color: '#b0b0b0',
                fontSize: '14px',
                margin: '12px 0 12px 0',
                lineHeight: '1.5'
            }}>
                {block.description}
            </p>

            {/* Properties Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '12px',
                marginTop: '12px',
                paddingTop: '12px',
                borderTop: '1px solid #404050'
            }}>
                {/* Tool Required */}
                <div>
                    <p style={{
                        fontSize: '11px',
                        color: '#b0b0b0',
                        margin: '0 0 4px 0',
                        textTransform: 'uppercase',
                        fontWeight: 600
                    }}>
                        Tool Required
                    </p>
                    <p style={{
                        fontSize: '13px',
                        color: toolColors[block.toolRequired] || '#d4af37',
                        margin: '0',
                        fontWeight: 600
                    }}>
                        {block.toolRequired === 'none' ? 'None' : block.toolRequired}
                    </p>
                </div>

                {/* Drops */}
                <div>
                    <p style={{
                        fontSize: '11px',
                        color: '#b0b0b0',
                        margin: '0 0 4px 0',
                        textTransform: 'uppercase',
                        fontWeight: 600
                    }}>
                        Drops
                    </p>
                    <p style={{
                        fontSize: '13px',
                        color: '#4caf50',
                        margin: '0',
                        fontWeight: 600
                    }}>
                        {block.drops === 'none' ? 'None' : block.drops}
                    </p>
                </div>

                {/* Light Level */}
                <div>
                    <p style={{
                        fontSize: '11px',
                        color: '#b0b0b0',
                        margin: '0 0 4px 0',
                        textTransform: 'uppercase',
                        fontWeight: 600
                    }}>
                        Light Level
                    </p>
                    <p style={{
                        fontSize: '13px',
                        color: block.lightLevel > 0 ? '#fdd835' : '#b0b0b0',
                        margin: '0',
                        fontWeight: 600
                    }}>
                        {block.lightLevel}
                    </p>
                </div>

                {/* Hardness */}
                <div>
                    <p style={{
                        fontSize: '11px',
                        color: '#b0b0b0',
                        margin: '0 0 4px 0',
                        textTransform: 'uppercase',
                        fontWeight: 600
                    }}>
                        Hardness
                    </p>
                    <p style={{
                        fontSize: '13px',
                        color: hardnessColors[block.hardness] || '#d4af37',
                        margin: '0',
                        fontWeight: 600,
                        textTransform: 'capitalize'
                    }}>
                        {block.hardness.replace('-', ' ')}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default BlockCard;
