# 🎯 CSS Quick Reference Guide

## Color Variables

### Primary & Secondary
```css
--primary: #ec4899         /* Pink - Main brand color */
--primary-dark: #db2777    /* Dark Pink */
--primary-light: #fbf1f7   /* Light Pink background */

--secondary: #14b8a6       /* Tosca - Accent color */
--secondary-dark: #0f9f91  /* Dark Tosca */
--secondary-light: #e0f9f7 /* Light Tosca background */
```

### Neutral Colors
```css
--dark: #0f172a            /* Dark background & headings */
--text: #334155            /* Primary text */
--text-light: #64748b      /* Secondary text */
--text-lighter: #94a3b8    /* Tertiary text */
--light: #f8fafc           /* Light background */
--white: #ffffff           /* Pure white */
```

### Gradients
```css
--gradient-main: linear-gradient(135deg, #ec4899 0%, #14b8a6 100%)
--gradient-soft: linear-gradient(135deg, rgba(236, 72, 153, 0.12), rgba(20, 184, 166, 0.12))
--gradient-primary: linear-gradient(135deg, #fb7185, #ec4899)
--gradient-secondary: linear-gradient(135deg, #14b8a6, #10b981)
```

---

## Spacing Reference

| Var | Size | Usage |
|-----|------|-------|
| `--spacing-xs` | 4px | Tiny gaps |
| `--spacing-sm` | 8px | Small gaps |
| `--spacing-md` | 16px | Default gaps |
| `--spacing-lg` | 24px | Component padding |
| `--spacing-xl` | 32px | Section padding |
| `--spacing-2xl` | 40px | Large sections |
| `--spacing-3xl` | 48px | Hero sections |

---

## Border Radius

```css
--radius-sm: 8px          /* Small buttons, inputs */
--radius-md: 12px         /* Default */
--radius-lg: 16px         /* Cards */
--radius-xl: 24px         /* Large cards, modals */
--radius-full: 999px      /* Pills, circles */
```

---

## Shadows

```css
--shadow-xs: 0 4px 12px rgba(15, 23, 42, 0.04)     /* Subtle */
--shadow-sm: 0 8px 24px rgba(15, 23, 42, 0.08)     /* Hover card */
--shadow-md: 0 16px 40px rgba(15, 23, 42, 0.12)    /* Elevated */
--shadow-lg: 0 24px 60px rgba(15, 23, 42, 0.16)    /* Modal/Drawer */
--shadow-xl: 0 32px 80px rgba(15, 23, 42, 0.2)     /* Maximum */
```

---

## Transitions

```css
--transition-fast: 0.15s ease  /* Quick feedback */
--transition-base: 0.3s ease   /* Normal animations */
--transition-slow: 0.5s ease   /* Entrance/exit */
```

---

## Common Patterns

### Primary Button
```jsx
<button className="btn btn-primary">Click me</button>
```
CSS: Gradient background, shine effect on hover, scale up

### Secondary Button
```jsx
<button className="btn btn-white">Click me</button>
```
CSS: Glassmorphism, backdrop blur, hover elevation

### Card with Hover
```jsx
<div className="course-card">
  <div className="course-thumb">📚</div>
  <h3>Title</h3>
  <p>Description</p>
</div>
```
CSS: Subtle shadow, translateY(-8px) on hover, zoom image

### Form Input
```jsx
<input type="text" className="auth-form" placeholder="Enter text" />
```
CSS: Soft background, pink border on focus, glow effect

### Hero Section
```jsx
<section className="hero-clean">
  <div className="container hero-clean-grid">
    <div className="hero-clean-left">
      <div className="hero-badge">Badge</div>
      <h1 className="hero-clean-title">
        Title with <span>gradient</span>
      </h1>
      <p className="hero-clean-desc">Description</p>
    </div>
  </div>
</section>
```
CSS: Floating blobs, gradient text, animations

---

## Utility Classes Quick List

### Spacing
```
.mt-sm, .mt-md, .mt-lg, .mt-xl     /* Margin top */
.mb-sm, .mb-md, .mb-lg, .mb-xl     /* Margin bottom */
.p-sm, .p-md, .p-lg, .p-xl         /* Padding */
.mx-auto                            /* Center horizontally */
.gap-sm, .gap-md, .gap-lg           /* Flex gaps */
```

### Text
```
.text-center, .text-left, .text-right
.text-dark, .text-primary, .text-secondary, .text-muted
.font-small, .font-medium, .font-large
.font-weight-normal, .font-weight-medium, .font-weight-bold
.line-clamp-1, .line-clamp-2, .line-clamp-3
```

### Layout
```
.flex                    /* Display: flex */
.flex-col                /* Flex column */
.flex-center             /* Center items */
.flex-between            /* Space between */
.grid                    /* Display: grid */
.block, .inline-block    /* Display types */
```

### Colors
```
.bg-primary, .bg-secondary, .bg-dark, .bg-light, .bg-white
.bg-gradient, .bg-gradient-soft
.text-primary, .text-secondary, .text-dark, .text-muted
```

### Effects
```
.hover-lift              /* TranslateY + shadow on hover */
.hover-glow              /* Box-shadow glow on hover */
.shadow-sm, .shadow-md, .shadow-lg
.rounded, .rounded-lg, .rounded-full
```

### Visibility
```
.hidden                  /* Display: none */
.block                   /* Display: block */
.opacity-75, .opacity-50, .opacity-25
```

---

## Animation Classes

### Available Animations (Keyframes)
- `fadeUp` - Fade in from bottom
- `fadeSoft` - Soft fade in
- `titleReveal` - Title animation
- `floatBlob` - Floating shapes
- `floatCard` - Card float effect
- `floatSmall` - Small float
- `pulseSoft` - Soft pulse
- `pulsePlay` - Play button pulse
- `gradientShift` - Gradient animation
- `ripplePlay` - Ripple effect
- `progressMove` - Progress bar animation

### Usage
```css
animation: fadeUp 0.8s ease;
animation: pulseSoft 2.5s infinite;
animation: gradientShift 5s ease infinite;
```

---

## Responsive Classes

### Hide on Mobile
```jsx
<div className="hide-mobile">Only desktop</div>
<div className="show-mobile">Only mobile</div>
```

### Breakpoints
- **Desktop**: 1400px+ (default)
- **Tablet**: 1100px - 1399px
- **Mobile**: 768px - 1099px
- **Small Mobile**: < 480px

---

## Component Examples

### Icon Button with Badge
```jsx
<button className="btn btn-primary large">
  🎯 Get Started
</button>
```

### Feature Card
```jsx
<div className="featured-card shadow-md hover-lift">
  <img src="image" alt="Feature" />
  <div className="featured-card-content">
    <h3>Title</h3>
    <p>Description</p>
    <a href="#" className="featured-link">Learn More</a>
  </div>
</div>
```

### Form Section
```jsx
<section className="auth-section">
  <div className="auth-card">
    <h1>Login</h1>
    <form className="auth-form">
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button className="btn btn-primary full">Sign In</button>
    </form>
  </div>
</section>
```

### Grid Layout
```jsx
<div className="grid-3">
  {items.map(item => (
    <div className="course-card" key={item.id}>
      {/* Content */}
    </div>
  ))}
</div>
```

---

## Pro Tips

1. **Always use CSS variables** - Never hardcode colors/spacing
2. **Combine utility classes** - `mt-lg mb-md text-center flex gap-md`
3. **Use semantic classes** - `.course-card` not `.blue-box`
4. **Mobile-first styling** - Base on mobile, enhance on desktop
5. **Group related styles** - All button variants together
6. **Test dark & light** - Design for both themes
7. **Check focus states** - Ensure keyboard accessibility
8. **Use animations wisely** - Not too many, smooth transitions

---

## Customization Quick Guide

### Change Primary Color
```css
:root {
  --primary: #YourColor;
  --primary-dark: #DarkerVersion;
  --primary-light: #LighterVersion;
}
```

### Change Font
```css
body {
  font-family: 'Your Font', sans-serif;
}
```

### Change Border Radius
```css
:root {
  --radius-lg: 20px;  /* from 16px */
  --radius-xl: 28px;  /* from 24px */
}
```

### Disable Animations
```css
* {
  animation: none !important;
  transition: none !important;
}
```

---

## Performance Checklist

- ✅ Use `transform` & `opacity` for animations
- ✅ Use `will-change` for heavy animations
- ✅ Avoid animating `width` & `height`
- ✅ Debounce hover effects
- ✅ Use `backdrop-filter` sparingly
- ✅ Minimize repaints with `contain`

---

**Last Updated**: April 2026  
**Learnify CSS System v1.0**
