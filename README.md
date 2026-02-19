# LaunchKit AI – Modern SaaS Landing System

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

A premium, production-ready SaaS landing page system built with pure HTML, CSS, and JavaScript. No frameworks, no dependencies – just clean, modular, high-converting code.

![LaunchKit AI Preview](https://via.placeholder.com/1200x630/1a1a24/8b5cf6?text=LaunchKit+AI+Landing+System)

## ✨ Features

### 🎨 Design System
- **Dark & Light Theme** – Full theme support with localStorage persistence
- **Glassmorphism UI** – Modern glass blur effects throughout
- **Gradient Accents** – Beautiful gradient overlays and text effects
- **Premium Typography** – Inter font family with perfect scale
- **Responsive Design** – Mobile-first, works on all devices

### 🧩 Components (20+ Sections)
- **3 Hero Variations** – AI SaaS, Analytics, Startup/Productivity
- **Feature Grids** – Standard and advanced feature layouts
- **Pricing Tables** – 3 plan layouts with monthly/yearly toggle
- **Testimonials** – Grid layout with featured cards
- **FAQ Accordion** – Smooth animated expand/collapse
- **Team Section** – Profile cards with social links
- **Blog Preview** – Featured post with grid layout
- **Timeline** – Company journey visualization
- **Stats Counters** – Animated number counters
- **Comparison Table** – Feature comparison matrix
- **Integration Icons** – Orbital animation display
- **CTA Sections** – Multiple call-to-action layouts
- **Newsletter Capture** – Email subscription form
- **Complex Footer** – Multi-column with badges

### ⚡ Functionality
- **Theme Toggle** – Dark/light mode with system preference detection
- **Smooth Scrolling** – Native smooth scroll for anchor links
- **Mobile Navigation** – Hamburger menu with overlay
- **Scroll Animations** – Intersection Observer reveal effects
- **Animated Counters** – Count-up animation on scroll
- **Pricing Toggle** – Monthly/yearly price switching
- **FAQ Accordion** – Expandable question/answer
- **Form Validation** – Client-side email & field validation
- **Modal Popup** – Signup modal with form
- **Toast Notifications** – Success/error/info/warning toasts
- **Sticky Navbar** – Glassmorphic navbar on scroll

### 🚀 Performance
- Zero dependencies
- Optimized CSS with custom properties
- Efficient JavaScript with event delegation
- Lazy-load ready image markup
- Minimal repaints and reflows
- ~15KB CSS, ~8KB JS (before minification)

## 📁 Folder Structure

```
launchkit-ai/
├── index.html          # Main HTML file with all sections
├── css/
│   ├── styles.css      # Core styles, components, and layouts
│   └── animations.css  # Keyframes and animation utilities
├── js/
│   └── main.js         # All JavaScript functionality
├── assets/             # Images, icons, etc. (add your own)
│   ├── images/
│   ├── icons/
│   └── fonts/
└── README.md           # This file
```

## 🛠️ Installation

1. **Download or Clone**
   ```bash
   git clone https://github.com/yourusername/launchkit-ai.git
   cd launchkit-ai
   ```

2. **Open in Browser**
   ```bash
   # Simply open index.html in your browser
   # Or use a local server:
   npx serve .
   # or
   python -m http.server 8000
   ```

3. **Start Customizing!**

## 🎨 Customization

### Colors

All colors are defined as CSS custom properties in `css/styles.css`. Edit the `:root` section:

```css
:root {
    /* Primary Colors */
    --accent-purple: #8b5cf6;
    --accent-blue: #3b82f6;
    --accent-green: #10b981;
    
    /* Background Colors (Dark Theme) */
    --bg-primary: #0a0a0f;
    --bg-secondary: #12121a;
    --bg-tertiary: #1a1a24;
    
    /* Text Colors */
    --text-primary: #ffffff;
    --text-secondary: #a1a1aa;
    
    /* Gradients */
    --gradient-primary: linear-gradient(135deg, #8b5cf6 0%, #ec4899 50%, #f59e0b 100%);
}
```

### Typography

Change the font family:

```css
:root {
    --font-family: 'Your Font', -apple-system, BlinkMacSystemFont, sans-serif;
}
```

### Content

All text content is in `index.html`. Simply find and replace:

- Company name: "LaunchKit AI"
- Headlines and copy
- Feature descriptions
- Pricing amounts
- Testimonial quotes

### Adding Sections

Each section follows a consistent pattern:

```html
<section class="section your-section" id="your-section">
    <div class="container">
        <div class="section-header" data-animate="fade-up">
            <span class="section-tag">Tag</span>
            <h2 class="section-title">Your <span class="gradient-text">Title</span></h2>
            <p class="section-subtitle">Your description here.</p>
        </div>
        
        <!-- Your content here -->
    </div>
</section>
```

### Animations

Add scroll animations with data attributes:

```html
<div data-animate="fade-up">Animates up</div>
<div data-animate="fade-up" data-delay="100">With 100ms delay</div>
<div data-animate="fade-left">Animates from left</div>
<div data-animate="scale">Scale animation</div>
```

## 📱 Responsive Breakpoints

```css
/* Tablet */
@media (max-width: 1024px) { }

/* Mobile Landscape */
@media (max-width: 768px) { }

/* Mobile Portrait */
@media (max-width: 480px) { }
```

## 🔧 JavaScript API

### Toast Notifications

```javascript
// Show a toast
showToast('Message here', 'success');  // success, error, warning, info
showToast('Custom duration', 'info', 6000);  // 6 seconds
```

### Modal Control

```javascript
// Open modal
openModal();

// Close modal
closeModal();
```

### Theme Toggle

```javascript
// Get current theme
const theme = document.documentElement.getAttribute('data-theme');

// Set theme programmatically
document.documentElement.setAttribute('data-theme', 'light');
localStorage.setItem('theme', 'light');
```

## 🚀 Deployment

### Static Hosting (Recommended)

Upload files to any static host:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop folder
- **GitHub Pages**: Push to `gh-pages` branch
- **Cloudflare Pages**: Connect repository

### Traditional Hosting

Upload all files to your web server's public directory.

### Build Optimization (Optional)

For production, consider:

```bash
# Minify CSS
npx clean-css-cli css/styles.css css/animations.css -o dist/styles.min.css

# Minify JS
npx terser js/main.js -o dist/main.min.js

# Minify HTML
npx html-minifier index.html -o dist/index.html
```

## 📋 Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

Uses modern CSS features:
- CSS Custom Properties
- CSS Grid & Flexbox
- Backdrop Filter (glassmorphism)
- Intersection Observer API

## 🎯 Use Cases

Perfect for:
- SaaS product landing pages
- Startup websites
- AI/ML product showcases
- Developer tools
- Analytics platforms
- Productivity apps
- Any modern web product

## 📄 License

MIT License – Feel free to use for personal and commercial projects.

```
MIT License

Copyright (c) 2024 LaunchKit AI

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🤝 Support

Need help? Have questions?

- 📧 Email: support@launchkit.ai
- 💬 Discord: [Join Community](#)
- 📚 Docs: [Documentation](#)

---

**Built with ❤️ for the modern web**

Made by [Your Name](https://yourwebsite.com)
