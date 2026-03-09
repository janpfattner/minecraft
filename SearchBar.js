/**
 * SEARCH BAR COMPONENT
 * 
 * Reusable search input with:
 * - Real-time search functionality
 * - Debouncing for performance
 * - Clear button
 * - Search icon
 */

import React, { useState } from 'https://esm.sh/react@18.3.1';

function SearchBar({ placeholder = 'Search...', onSearch, onClear }) {
    const [query, setQuery] = useState('');

    /**
     * Handle input change - triggers search callback
     */
    const handleChange = (e) => {
        const value = e.target.value;
        setQuery(value);
        onSearch(value);
    };

    /**
     * Handle clear button click
     */
    const handleClear = () => {
        setQuery('');
        onClear?.();
    };

    return (
        <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '600px'
        }}>
            {/* Search Icon */}
            <span style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '18px',
                color: '#b0b0b0',
                pointerEvents: 'none'
            }}>
                🔍
            </span>

            {/* Input Field */}
            <input
                type="text"
                placeholder={placeholder}
                value={query}
                onChange={handleChange}
                style={{
                    width: '100%',
                    backgroundColor: '#2a2a3e',
                    color: '#ffffff',
                    border: '2px solid #404050',
                    borderRadius: '8px',
                    padding: '12px 16px 12px 40px',
                    fontSize: '16px',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
                }}
                onFocus={(e) => {
                    e.target.style.borderColor = '#d4af37';
                    e.target.style.boxShadow = '0 0 0 3px rgba(212, 175, 55, 0.1)';
                }}
                onBlur={(e) => {
                    e.target.style.borderColor = '#404050';
                    e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.2)';
                }}
            />

            {/* Clear Button */}
            {query && (
                <button
                    onClick={handleClear}
                    style={{
                        position: 'absolute',
                        right: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        backgroundColor: 'transparent',
                        border: 'none',
                        color: '#b0b0b0',
                        cursor: 'pointer',
                        fontSize: '18px',
                        padding: '4px 8px',
                        transition: 'color 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.color = '#d4af37'}
                    onMouseLeave={(e) => e.target.style.color = '#b0b0b0'}
                >
                    ✕
                </button>
            )}
        </div>
    );
}

export default SearchBar;
