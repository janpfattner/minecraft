/**
 * MOB CARD COMPONENT
 * 
 * Displays Minecraft mob with:
 * - Mob icon
 * - Name and type (hostile/passive)
 * - Description and behavior
 * - Health and damage
 * - Drops
 * - Spawn location
 * - Difficulty indicator
 */

import React from 'https://esm.sh/react@18.3.1';

function MobCard({ mob }) {
    // Difficulty colors
    const difficultyColors = {
        'none': '#4caf50',
        'easy': '#8bc34a',
        'medium': '#ff9800',
        'hard': '#ff5722',
        'extreme': '#d32f2f'
    };

    // Type colors
    const typeColors = {
        'hostile': '#f44336',
        'passive': '#4caf50'
    };

    return (
        <div style={{
            backgroundColor: '#2a2a3e',
            border: '2px solid #404050',
            borderRadius: '12px',
            padding: '16px',
            transition: 'all 0.3s ease'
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
            {/* Mob Icon */}
            <div style={{
                fontSize: '48px',
                textAlign: 'center',
                marginBottom: '12px'
            }}>
                {mob.image}
            </div>

            {/* Name and Type */}
            <h3 style={{
                fontSize: '18px',
                fontWeight: 700,
                margin: '0 0 8px 0',
                color: '#d4af37'
            }}>
                {mob.name}
            </h3>

            {/* Type Badge */}
            <div style={{
                display: 'inline-block',
                backgroundColor: mob.type === 'hostile' ? 'rgba(244, 67, 54, 0.2)' : 'rgba(76, 175, 80, 0.2)',
                color: typeColors[mob.type],
                padding: '4px 12px',
                borderRadius: '4px',
                fontSize: '11px',
                fontWeight: 700,
                marginBottom: '12px',
                textTransform: 'uppercase',
                border: `1px solid ${typeColors[mob.type]}`
            }}>
                {mob.type}
            </div>

            {/* Description */}
            <p style={{
                color: '#b0b0b0',
                fontSize: '13px',
                margin: '12px 0 8px 0',
                lineHeight: '1.5'
            }}>
                {mob.description}
            </p>

            {/* Behavior */}
            <p style={{
                color: '#b0b0b0',
                fontSize: '12px',
                fontStyle: 'italic',
                margin: '8px 0 12px 0',
                lineHeight: '1.5',
                paddingLeft: '12px',
                borderLeft: '2px solid #404050'
            }}>
                💬 {mob.behavior}
            </p>

            {/* Stats Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '12px',
                marginTop: '12px',
                paddingTop: '12px',
                borderTop: '1px solid #404050'
            }}>
                {/* Health */}
                <div>
                    <p style={{
                        fontSize: '11px',
                        color: '#b0b0b0',
                        margin: '0 0 4px 0',
                        textTransform: 'uppercase',
                        fontWeight: 600
                    }}>
                        Health
                    </p>
                    <p style={{
                        fontSize: '13px',
                        color: '#f44336',
                        margin: '0',
                        fontWeight: 600
                    }}>
                        {mob.health === 'varies' ? 'Variable' : `${mob.health} ❤️`}
                    </p>
                </div>

                {/* Damage */}
                <div>
                    <p style={{
                        fontSize: '11px',
                        color: '#b0b0b0',
                        margin: '0 0 4px 0',
                        textTransform: 'uppercase',
                        fontWeight: 600
                    }}>
                        Damage
                    </p>
                    <p style={{
                        fontSize: '13px',
                        color: mob.damage === 'none' ? '#4caf50' : '#ff9800',
                        margin: '0',
                        fontWeight: 600,
                        textTransform: 'capitalize'
                    }}>
                        {mob.damage === 'none' ? 'None' : mob.damage}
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
                        {mob.drops === 'none' ? 'None' : mob.drops}
                    </p>
                </div>

                {/* Spawn Location */}
                <div>
                    <p style={{
                        fontSize: '11px',
                        color: '#b0b0b0',
                        margin: '0 0 4px 0',
                        textTransform: 'uppercase',
                        fontWeight: 600
                    }}>
                        Spawns
                    </p>
                    <p style={{
                        fontSize: '12px',
                        color: '#64b5f6',
                        margin: '0',
                        fontWeight: 600
                    }}>
                        {mob.spawnLocation}
                    </p>
                </div>
            </div>

            {/* Difficulty */}
            <div style={{
                marginTop: '12px',
                paddingTop: '12px',
                borderTop: '1px solid #404050'
            }}>
                <span style={{
                    backgroundColor: difficultyColors[mob.difficulty],
                    color: mob.difficulty === 'none' || mob.difficulty === 'easy' ? '#ffffff' : '#1a1a2e',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                }}>
                    Difficulty: {mob.difficulty}
                </span>
            </div>
        </div>
    );
}

export default MobCard;
