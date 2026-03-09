/**
 * APP CONTEXT
 * 
 * Global state management for:
 * - Favorites (saved items/recipes)
 * - Dark mode setting
 * - Favorite toggle functions
 */

import React from 'https://esm.sh/react@18.3.1';

export const AppContext = React.createContext({
    favorites: [],
    toggleFavorite: () => {},
    isFavorited: () => false,
    darkMode: true,
    currentPage: 'home'
});

/**
 * Hook to use AppContext
 * @returns {Object} Context value
 */
export const useAppContext = () => {
    const context = React.useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within AppContext.Provider');
    }
    return context;
};
