# triCreazione Portfolio

Clean and modern portfolio website for 3D design and printing.

## 🎯 Features

- **Hero Section with 3D Viewer**: Interactive STL model viewer on the home page
- **About Section**: Stats and MakerWorld link
- **Contact Section**: Links to MakerWorld and Buy Me a Coffee
- **Responsive Design**: Works perfectly on all devices
- **Clean Animations**: Subtle, professional animations

## 📁 Structure

```
triCreazione_v2/
├── index.html              # Main HTML file
├── assets/
│   ├── css/
│   │   └── style.css       # All styles in one file
│   ├── js/
│   │   └── main.js         # Main JavaScript
│   └── stl/
│       └── your-model.stl  # Place your STL file here
```

## 🚀 Setup

1. **Add your STL file**:
   - Place your STL file in `assets/stl/`
   - Update filename in `main.js` line 133:
     ```javascript
     loader.load('assets/stl/YOUR-FILENAME.stl', ...)
     ```

2. **Update your information**:
   - Stats in the About section (index.html)
   - Links to your profiles

3. **Deploy to GitHub Pages**:
   - Create a new repository
   - Upload all files
   - Enable GitHub Pages in Settings

## 🎨 Customization

### Colors
Edit CSS variables in `style.css`:
```css
:root {
    --primary: #6366f1;
    --secondary: #8b5cf6;
    --accent: #ec4899;
    /* ... */
}
```

### Animations
All animations are defined in `style.css` with keyframes.
Easy to modify timing and effects.

## 📝 TODO

- [ ] Add your STL file to assets/stl/
- [ ] Update filename in main.js
- [ ] Test locally (use Live Server or Python server)
- [ ] Deploy to GitHub Pages

## 🛠️ Local Development

```bash
# Using Python
python -m http.server 8000

# Then open: http://localhost:8000
```

## 📄 License

Personal portfolio project - All rights reserved.

---

Made with ❤️ for the 3D printing community
