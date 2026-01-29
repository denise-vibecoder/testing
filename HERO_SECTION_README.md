# Chakrit's Mango's Hero Section

A premium hero section for Chakrit's Mango's website, designed for upperclass expats in Bangkok.

## Features

- **Responsive Design**: Fully responsive for desktop (1024px+), tablet (768px-1024px), and mobile (below 768px)
- **Custom SVG Logo**: Yellow mango with 'C' letter integrated into the design
- **Premium Typography**: Uses Comic Sans MS font family as specified
- **Brand Colors**: 
  - Primary red (#c32f1d) for main title
  - Dark teal (#2f4f4f) for logo letter
  - White for subtitle
  - Deep brown (#a94e21) for CTA button
- **Smooth Animations**: Fade-in animations for all elements
- **Background Image Support**: Full-screen mango field background

## Files Included

1. **index.html** - Main HTML structure
2. **styles.css** - Complete responsive CSS styling
3. **logo.svg** - Custom mango logo with 'C'
4. **HERO_SECTION_README.md** - This documentation file

## Setup Instructions

### Adding the Background Image

The hero section requires a background image of a mango field. Follow these steps:

1. **Obtain a Background Image**:
   - Find or take a high-quality photo of a mango field/orchard
   - Recommended minimum resolution: 1920x1080px
   - Format: JPG or PNG
   - Optimize the image for web (compress to reduce file size while maintaining quality)

2. **Add the Image**:
   - Place the image in the `testing` folder
   - Rename it to: `mango-field-background.jpg`
   - Alternatively, update the CSS file (line 18 in styles.css) to match your image filename:
     ```css
     background-image: url('your-image-name.jpg');
     ```

### Alternative: Using a Free Stock Photo

If you don't have a mango field photo, you can use free stock photo sites:
- **Unsplash**: https://unsplash.com/s/photos/mango-tree
- **Pexels**: https://www.pexels.com/search/mango%20orchard/
- **Pixabay**: https://pixabay.com/images/search/mango%20farm/

Search terms: "mango orchard", "mango farm", "mango trees", "mango plantation"

## Usage

1. Open `index.html` in a web browser to view the hero section
2. Test responsiveness by resizing the browser window
3. The "Order Now" button is ready for integration with your ordering system

## Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px to 1024px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## Customization

### Changing Colors

Edit the following in `styles.css`:

- Title color: `.hero-title { color: #c32f1d; }`
- Subtitle color: `.hero-subtitle { color: #ffffff; }`
- Button color: `.cta-button { background-color: #a94e21; }`
- Logo 'C' color: Edit `logo.svg` line with `fill="#2f4f4f"`

### Changing Text

Edit the following in `index.html`:

- Title: `<h1 class="hero-title">Chakrit's Mango's</h1>`
- Subtitle: `<h2 class="hero-subtitle">Premium Mango's From Bangkok</h2>`
- Button text: `<button class="cta-button">Order Now</button>`

### Adding Button Functionality

Add an onclick event or link to the button:

```html
<!-- Option 1: Link to order page -->
<a href="/order"><button class="cta-button">Order Now</button></a>

<!-- Option 2: JavaScript function -->
<button class="cta-button" onclick="handleOrder()">Order Now</button>
```

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Full support

## Performance Tips

1. **Optimize Background Image**: 
   - Compress to 200-500KB for fast loading
   - Use modern formats like WebP with JPG fallback
   
2. **Lazy Loading**: For production, consider lazy loading the background image

3. **Font Loading**: Comic Sans MS is a system font, so it loads instantly

## Support

For questions or customization requests, contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: January 2026  
**Brand**: Chakrit's Mango's
