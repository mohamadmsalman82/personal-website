# Images Directory

## Adding Your Photos

Place your personal photos in this directory to display them in your portfolio.

### For the "Who Am I?" Section

1. Add your photos with these filenames (or update the paths in `Terminal.tsx`):
   - `profile-1.jpg`
   - `profile-2.jpg`
   - (Add as many as you want)

2. Recommended image specifications:
   - Format: JPG or PNG
   - Size: 800x800px to 1200x1200px (square format works best)
   - File size: Under 500KB each (compress if needed)

### Updating Image Paths

To use different filenames, edit `src/components/Terminal.tsx`:

```typescript
introImages: [
  "/images/your-photo-1.jpg",
  "/images/your-photo-2.jpg",
  "/images/your-photo-3.jpg",
],
```

### Effects Applied

Images will automatically have:
- ✓ Grayscale filter (color on hover)
- ✓ Scanline overlay for retro terminal aesthetic
- ✓ Terminal window frame with macOS controls
- ✓ Smooth transitions

### Tips

- Use high-quality, well-lit photos
- Square aspect ratio works best
- Professional or casual - both work!
- Images will display in a responsive grid (1 column mobile, 2 columns desktop)
