/**
 * MINECRAFT COMPANION - MAIN APP COMPONENT
 * 
 * Root component that:
 * - Sets up global context (favorites, dark mode, theme)
 * - Manages page routing/navigation
 * - Handles layout and responsiveness
 * - Provides error boundary
 */

import React, { useState } from 'https://esm.sh/react@18.3.1';
import Navigation from './Navigation.js';
import HomePage from './pages/HomePage.js';
import ItemSearchPage from './pages/ItemSearchPage.js';
import CraftingGuidePage from './pages/CraftingGuidePage.js';
import BlocksPage from './pages/BlocksPage.js';
import MobsPage from './pages/MobsPage.js';
import FavoritesPage from './pages/FavoritesPage.js';
import { AppContext } from './context/AppContext.js';

/**
 * Main App Component
 * Routes between different pages based on currentPage state
 */
function App() {
    // State for page routing
    const [currentPage, setCurrentPage] = useState('home');
    
    // State for favorites (stored items/recipes)
    const [favorites, setFavorites] = useState(() => {
        try {
            const saved = localStorage.getItem('minecraft-favorites');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });
    
    // State for dark mode (always enabled in this design)
    const [darkMode] = useState(true);

    /**
     * Toggle favorite - add or remove from favorites
     * @param {string} id - Item/recipe ID
     * @param {string} type - 'item' or 'recipe'
     */
    const toggleFavorite = (id, type) => {
        setFavorites(prev => {
            const isFavorited = prev.some(fav => fav.id === id && fav.type === type);
            const updated = isFavorited
                ? prev.filter(fav => !(fav.id === id && fav.type === type))
                : [...prev, { id, type }];
            
            // Persist to localStorage
            localStorage.setItem('minecraft-favorites', JSON.stringify(updated));
            return updated;
        });
    };

    /**
     * Check if an item/recipe is favorited
     * @param {string} id - Item/recipe ID
     * @param {string} type - 'item' or 'recipe'
     * @returns {boolean} Whether it's favorited
     */
    const isFavorited = (id, type) => {
        return favorites.some(fav => fav.id === id && fav.type === type);
    };

    /**
     * Render current page based on routing state
     */
    const renderPage = () => {
        switch (currentPage) {
            case 'items':
                return React.createElement(ItemSearchPage);
            case 'crafting':
                return React.createElement(CraftingGuidePage);
            case 'blocks':
                return React.createElement(BlocksPage);
            case 'mobs':
                return React.createElement(MobsPage);
            case 'favorites':
                return React.createElement(FavoritesPage, { favorites });
            case 'home':
            default:
                return React.createElement(HomePage, { onNavigate: setCurrentPage });
        }
    };

    const navigationProps = {
        currentPage,
        onNavigate: setCurrentPage,
        favoritesCount: favorites.length
    };

    const appContextValue = {
        favorites,
        toggleFavorite,
        isFavorited,
        darkMode,
        currentPage
    };

    const appStyle = {
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: darkMode ? '#1a1a2e' : '#ffffff',
        color: darkMode ? '#ffffff' : '#000000'
    };

    const mainStyle = {
        flex: 1,
        width: '100%',
        overflowY: 'auto'
    };

    const footerStyle = {
        borderTop: '2px solid #404050',
        padding: '20px',
        textAlign: 'center',
        color: '#b0b0b0',
        fontSize: '0.875rem',
        backgroundColor: '#16213e'
    };

    const footerPStyle = {
        fontSize: '0.75rem',
        marginTop: '8px'
    };

    return React.createElement(
        AppContext.Provider,
        { value: appContextValue },
        React.createElement(
            'div',
            { className: 'app', style: appStyle },
            React.createElement(Navigation, navigationProps),
            React.createElement('main', { style: mainStyle }, renderPage()),
            React.createElement(
                'footer',
                { style: footerStyle },
                React.createElement('p', null, '⛏️ Minecraft Companion v1.0 | Your Ultimate Minecraft Helper'),
                React.createElement('p', { style: footerPStyle }, 'Not affiliated with Mojang/Microsoft. Minecraft is a registered trademark.')
            )
        )
    );
}

export default App;
