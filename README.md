# terminal portfolio

a high-end, single-page portfolio inspired by macos terminal with silver/pro theme.

## features

- 🖥️ authentic terminal interface with macos window controls
- ✨ smooth boot sequence animation
- 🎨 dark mode with custom color palette
- 📱 fully responsive design
- 🎭 scanline overlay and blinking cursor effects
- 🖱️ clickable commands with smooth scroll navigation
- ⚡ built with astro, tailwind css, and framer motion

## tech stack

- **astro** - web framework
- **react** - ui components
- **tailwind css** - styling
- **framer motion** - animations
- **jetbrains mono** - typography

## getting started

1. install dependencies:
```bash
npm install
```

2. start development server:
```bash
npm run dev
```

3. build for production:
```bash
npm run build
```

## customization

edit the `content` object in `src/components/Terminal.tsx` to customize:

- introduction
- experience
- projects
- tech stack
- contact links

### adding your photos

1. place your images in `public/images/`
2. update the `introImages` array in `src/components/Terminal.tsx`:

```typescript
introImages: [
  "/images/your-photo-1.jpg",
  "/images/your-photo-2.jpg",
],
```

**image effects:**
- grayscale by default (color on hover)
- scanline overlay for terminal aesthetic
- terminal window frame with controls
- responsive grid layout

**recommended specs:**
- format: jpg or png
- size: 800x800px - 1200x1200px (square)
- file size: under 500kb each

## design features

- all-lowercase typography
- custom backdrop blur (80px)
- apple-inspired color palette
- terminal-style command interface
- responsive grid layout for projects
- smooth scroll animations

## color palette

- primary text: `#EDEDED`
- secondary text: `#A1A1A1`
- accent: `#007AFF` (apple blue)
- background: `#1E1E1E` with 80% opacity
- window controls: apple red, yellow, green

## license

mit
