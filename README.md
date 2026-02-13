# Algorist Agency Website

A modern, animated agency website for **Algorist** - a digital agency focused on designing thoughtful experiences, building reliable platforms, and automating systems.

## Tech Stack

- **Next.js** - React framework for production
- **React** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library

## Project Structure

```
/project
├── /components        # UI components
│   ├── Navbar.js
│   ├── Hero.js
│   ├── About.js
│   ├── Process.js
│   ├── Services.js
│   ├── Portfolio.js
│   ├── Testimonials.js
│   ├── Contact.js
│   ├── Footer.js
│   └── index.js       # Component exports
├── /data
│   └── projects.json  # Portfolio projects data
├── /pages
│   ├── _app.js
│   ├── _document.js
│   └── index.js
├── /styles
│   └── globals.css    # Global styles & Tailwind
├── /assets            # Static assets
└── /public            # Public files
```

## Features

- 🎨 **Dark Theme** with primary brand color (#620808)
- ✨ **Smooth Animations** using Framer Motion
- 📱 **Fully Responsive** design
- 🔄 **Dynamic Portfolio** loaded from JSON
- 🖼️ **Image Effects** - B&W to color on hover
- 📝 **Contact Form** with validation
- 🧭 **Sticky Navigation** with blur effect

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## Adding Portfolio Projects

To add new projects, edit `/data/projects.json`:

```json
{
  "id": 7,
  "title": "Project Name",
  "category": "Category • Tags • Here",
  "image": "https://example.com/image.jpg",
  "description": "Brief project description."
}
```

The website will automatically display new projects when items are added to this file.

## Customization

### Colors
Edit `tailwind.config.js` to change brand colors:

```javascript
colors: {
  primary: '#620808',      // Main brand color
  'primary-light': '#8a1a1a',
  'primary-dark': '#4a0606',
}
```

### Typography
The site uses Inter font by default. Modify in `globals.css` and `tailwind.config.js`.

## Build for Production

```bash
npm run build
npm start
```

## License

© 2026 Global Coders LLC. All rights reserved.
