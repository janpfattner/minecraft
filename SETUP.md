# 🚀 Minecraft Companion - Complete Setup Guide

## ⚡ Quick Start (2 minutes)

### Option 1: Open in Browser (Easiest)
1. Download all files to a folder
2. Double-click `index.html`
3. App opens in browser - Done! 🎉

### Option 2: Local Server (Better Performance)
```bash
# Navigate to project folder
cd minecraft-companion

# Start server (choose one):
python -m http.server 8000          # Python 3
python -m SimpleHTTPServer 8000     # Python 2
npx serve .                         # Node.js
php -S localhost:8000               # PHP

# Visit in browser:
http://localhost:8000
```

---

## 📦 File Checklist

Make sure you have all these files:

### Core Files
- ✅ `index.html` - Entry point
- ✅ `App.jsx` - Root component
- ✅ `AppContext.jsx` - Global state

### Navigation & Main Components
- ✅ `Navigation.jsx` - Top bar
- ✅ `SearchBar.jsx` - Search input
- ✅ `FavoriteButton.jsx` - Star button

### Card Components
- ✅ `ItemCard.jsx` - Item display
- ✅ `RecipeCard.jsx` - Recipe display
- ✅ `BlockCard.jsx` - Block display
- ✅ `MobCard.jsx` - Mob display
- ✅ `CraftingGrid.jsx` - 3×3 grid

### Pages
- ✅ `HomePage.jsx` - Landing page
- ✅ `ItemSearchPage.jsx` - Item browser
- ✅ `CraftingGuidePage.jsx` - Recipe browser
- ✅ `BlocksPage.jsx` - Block database
- ✅ `MobsPage.jsx` - Mob guide
- ✅ `FavoritesPage.jsx` - Bookmarks

### Data Files
- ✅ `items.js` - Item database
- ✅ `recipes.js` - Recipe database
- ✅ `blocks.js` - Block database
- ✅ `mobs.js` - Mob database

### Styling
- ✅ `globals.css` - Global styles

### Documentation
- ✅ `README.md` - Full documentation
- ✅ `SETUP.md` - This file

---

## 🖥️ System Requirements

### Minimum
- Modern browser (2020+)
- 50 MB disk space
- Internet connection (first time only for CDN libraries)

### Recommended
- Chrome 90+ / Firefox 88+ / Safari 14+ / Edge 90+
- 4GB RAM
- Local server for development

### NOT Required
- Node.js (unless you want dev tools)
- npm/yarn
- Webpack/Babel
- Server backend

---

## 🔧 Installation Methods

### Method 1: Direct File Opening (Simplest)

**Steps:**
1. Create folder: `minecraft-companion`
2. Download all `.jsx`, `.js`, `.css`, `.md`, `.html` files
3. Save to folder, preserving names
4. Double-click `index.html`
5. Browser opens automatically

**Pros:**
- No installation
- No dependencies
- Works offline (after first load)

**Cons:**
- Some browser security restrictions
- No hot reload
- No dev tools

---

### Method 2: Python Server (Recommended)

**Requirements:** Python 3.6+ (pre-installed on Mac/Linux)

**Windows:**
```bash
# Open Command Prompt
cd C:\path\to\minecraft-companion
python -m http.server 8000

# Open browser: http://localhost:8000
```

**Mac/Linux:**
```bash
# Open Terminal
cd ~/path/to/minecraft-companion
python3 -m http.server 8000

# Open browser: http://localhost:8000
```

**Benefits:**
- Better performance
- Proper MIME types
- No CORS issues
- Real server simulation

---

### Method 3: Node.js Server

**Requirements:** Node.js 14+ (download from nodejs.org)

**Installation:**
```bash
# Navigate to project
cd minecraft-companion

# Install serve globally
npm install -g serve

# Start server
serve .

# Open: http://localhost:5000
```

**Or single command:**
```bash
npx serve .
```

---

### Method 4: Web Server Deployment

#### GitHub Pages (Free)
```bash
# 1. Create GitHub account
# 2. Create new repository "minecraft-companion"
# 3. Clone repository locally
git clone https://github.com/YOUR_USERNAME/minecraft-companion.git
cd minecraft-companion

# 4. Add all files
git add .
git commit -m "Initial commit"
git push

# 5. Go to Settings > Pages > Enable
# 6. Access at: https://YOUR_USERNAME.github.io/minecraft-companion
```

#### Vercel (Very Easy)
```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
cd minecraft-companion
vercel

# 3. Follow prompts
# 4. Get instant public URL
```

#### Netlify (Drag & Drop)
1. Visit netlify.com
2. Sign up free
3. Drag & drop project folder
4. Done! Get live URL instantly

---

## 🎯 Folder Structure Setup

**Recommended folder layout:**
```
minecraft-companion/
├── index.html
├── globals.css
├── App.jsx
├── AppContext.jsx
├── Navigation.jsx
├── SearchBar.jsx
├── FavoriteButton.jsx
├── ItemCard.jsx
├── RecipeCard.jsx
├── BlockCard.jsx
├── MobCard.jsx
├── CraftingGrid.jsx
├── HomePage.jsx
├── ItemSearchPage.jsx
├── CraftingGuidePage.jsx
├── BlocksPage.jsx
├── MobsPage.jsx
├── FavoritesPage.jsx
├── items.js
├── recipes.js
├── blocks.js
├── mobs.js
├── README.md
└── SETUP.md
```

**All files in ONE folder** - No subfolders needed!

---

## ✔️ Verification Checklist

After setup, verify everything works:

### Step 1: File Check
```
□ All files downloaded
□ Files in same folder
□ No missing imports
□ Correct file names (case-sensitive on Mac/Linux)
```

### Step 2: Browser Check
```
□ Can open index.html
□ See Minecraft Companion title
□ Navigation bar visible
□ Gold/blue colors showing
□ No console errors
```

### Step 3: Functionality Check
```
□ Click "Items" - see item list
□ Search an item - results filter
□ Click favorite star - toggles
□ Visit Favorites page - shows saved items
□ Click "Recipes" - see recipes with grids
□ Try other pages - all working
```

### Step 4: Local Storage Check
```
□ Add favorite item
□ Refresh page
□ Favorite still there
□ Clear favorites in DevTools
□ Favorites cleared on page
```

**If all checked: Installation successful! 🎉**

---

## 🐛 Common Installation Issues

### Issue 1: "Cannot find module"

**Error:**
```
Cannot find module 'React'
```

**Solution:**
- All imports use full URLs from CDN
- No local npm modules
- Check internet connection
- Clear browser cache

### Issue 2: CORS Error

**Error:**
```
CORS error: No Access-Control-Allow-Origin
```

**Solution:**
- Use local server (Python/Node)
- Don't open HTML directly
- Deploy to web server

### Issue 3: Styles Not Loading

**Error:**
- No colors showing
- All white/gray text

**Solution:**
```
1. Check globals.css is in same folder
2. Hard refresh (Ctrl+Shift+R)
3. Check file name (lowercase)
4. Check browser DevTools > Resources
```

### Issue 4: Imports Not Working

**Error:**
```
Uncaught SyntaxError: import declarations may only appear at top level
```

**Solution:**
- Use local server, not direct file
- Use Python/Node/PHP server
- Not a real issue, just setup problem

### Issue 5: Favorites Not Saving

**Error:**
- Favorites lost on refresh

**Solution:**
```javascript
// Check localStorage is enabled
if (typeof(Storage) === "undefined") {
    console.log("localStorage not supported");
}

// Check data is saving
console.log(localStorage.getItem('minecraft-favorites'));
```

---

## 🔄 Updating the App

### Adding New Items

Edit `items.js`:
```javascript
export const ITEMS = [
    // ... existing items
    {
        id: 'new-item',
        name: 'New Item',
        category: 'tools',
        description: 'My new item',
        stackable: true,
        rarity: 'rare',
        image: '🎮',
        uses: 'Something awesome'
    }
];
```

### Adding New Recipes

Edit `recipes.js`:
```javascript
{
    id: 'new-recipe',
    name: 'New Recipe',
    description: 'My new recipe',
    output: { itemId: 'result-item', quantity: 1 },
    ingredients: [
        'wood', 'wood', 'wood',
        null, 'stick', null,
        null, 'stick', null
    ],
    difficulty: 'beginner',
    category: 'tools'
}
```

### Modifying Styles

Edit `globals.css`:
```css
:root {
    --primary-dark: #1a1a2e;      /* Main background */
    --accent-gold: #d4af37;       /* Primary accent */
    --accent-blue: #64b5f6;       /* Secondary accent */
    /* ... other variables */
}
```

---

## 🚀 Performance Tips

### Optimize Loading
```html
<!-- index.html -->
<!-- Preload critical resources -->
<link rel="preload" href="globals.css" as="style">
<link rel="preload" href="App.jsx" as="script">
```

### Cache Strategy
- Browser auto-caches React/CDN
- localStorage persists favorites
- Refresh to update data

### Speed Improvements
```javascript
// Use React.memo for expensive components
const ItemCard = React.memo(({ item }) => {
    return (/* component JSX */);
});

// Use useMemo for filtered data
const filtered = React.useMemo(() => {
    return items.filter(i => i.name.includes(query));
}, [items, query]);
```

---

## 📱 Mobile Support

App is fully responsive!

### Mobile Testing
```bash
# Using Chrome DevTools
1. Press F12
2. Click device icon
3. Select mobile device
4. Test functionality
```

### Mobile Considerations
- Touch-friendly buttons (larger hit areas)
- Readable text (16px minimum)
- Full-width layout
- No hover requirements
- Fast loading

---

## 🔐 Browser Privacy

### Cookies & Storage
- No cookies used
- Only localStorage for favorites
- No tracking/analytics
- No external data collection

### Data Privacy
```javascript
// All data stored locally
localStorage.setItem('minecraft-favorites', JSON.stringify(data));

// Clear anytime
localStorage.removeItem('minecraft-favorites');

// Or clear all
localStorage.clear();
```

---

## 📚 Helpful Commands

### Python Server
```bash
python3 -m http.server 8000
# Visit: http://localhost:8000
```

### Node Server
```bash
npx serve .
# Visit: http://localhost:5000
```

### PHP Server
```bash
php -S localhost:8000
# Visit: http://localhost:8000
```

### Check Port in Use
```bash
# Mac/Linux
lsof -i :8000

# Windows
netstat -ano | findstr :8000
```

### Kill Process on Port
```bash
# Mac/Linux
kill -9 <PID>

# Windows
taskkill /PID <PID> /F
```

---

## 🎓 Developer Tips

### Using DevTools

**View Console:**
- Press F12
- Click Console tab
- Check for errors

**View Network:**
- Click Network tab
- Reload page
- See all requests

**View Storage:**
- Click Application
- Expand localStorage
- Check saved favorites

**Debug Code:**
- Set breakpoints
- Step through code
- Inspect variables

### Hot Reload Development

**Simple alternative to webpack:**
```bash
# Use Live Server extension in VS Code
# or Python server with auto-refresh browser extension
```

---

## 🎯 Next Steps

1. **Complete setup** - Follow steps above
2. **Test thoroughly** - Check all features
3. **Customize data** - Add your own items/recipes
4. **Deploy** - Put online with GitHub Pages/Vercel
5. **Share** - Tell other Minecraft players! 

---

## 📞 Support

**Having issues?**

1. Check console (F12)
2. Review README.md
3. Check file names and paths
4. Try different server method
5. Clear cache and refresh

**Common solutions:**
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Clear storage: DevTools > Application > Clear All
- Check server: Visit http://localhost:8000 in browser
- Verify files: All in same folder, correct names

---

## ✨ You're All Set!

**Minecraft Companion is ready to use!** 🎮⛏️

Explore items, find recipes, learn about blocks and mobs, and save your favorites.

**Happy crafting!** 🎉

---

### Quick Reference
- **Folder:** All files in one directory
- **Start:** Open index.html or use local server
- **Browser:** Chrome, Firefox, Safari, Edge (all modern versions)
- **Storage:** Favorites saved in localStorage
- **Offline:** Works after first load
- **Mobile:** Fully responsive

---

**Version:** 1.0
**Last Updated:** 2024
**Status:** Ready to Use ✅
