# Eldrish Electron UI - Usage Guide

A modern, customizable UI framework with multiple color themes and ready-to-use components.

## 📦 Installation

### Method 1: Direct Import (Recommended for Electron)

1. Copy the `src/ui-framework` folder to your project
2. Import the CSS in your HTML:

```html
<link rel="stylesheet" href="path/to/ui-framework/eldrish-ui.css">
```

3. Import the JavaScript (optional, for interactive components):

```html
<script type="module">
  import { EldrishUI } from './path/to/ui-framework/eldrish-ui.js';
  EldrishUI.init();
</script>
```

### Method 2: CDN (Coming Soon)

```html
<link rel="stylesheet" href="https://cdn.example.com/eldrish-ui/eldrish-ui.css">
<script src="https://cdn.example.com/eldrish-ui/eldrish-ui.js"></script>
```

### Method 3: NPM Package (Coming Soon)

```bash
npm install eldrish-electron-ui
```

## 🎨 Themes

The framework includes 7 built-in themes:

- **Default** - Original ACNH-inspired colors
- **Dark** - Dark mode with muted colors
- **Forest** - Nature-inspired greens
- **Pink** - Soft pastels
- **Ocean** - Cool blues
- **Sunset** - Warm oranges
- **Monochrome** - Grayscale

### Setting a Theme

#### Via JavaScript:
```javascript
import { EldrishUI } from './eldrish-ui.js';

// Set theme programmatically
EldrishUI.setTheme('dark');
```

#### Via HTML:
```html
<html data-theme="dark">
```

#### Via User Preference:
The theme is automatically saved to localStorage when changed.

## 🧩 Components

### Buttons

```html
<!-- Basic buttons -->
<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-success">Success</button>
<button class="btn btn-danger">Danger</button>

<!-- Button sizes -->
<button class="btn btn-primary btn-sm">Small</button>
<button class="btn btn-primary">Regular</button>
<button class="btn btn-primary btn-lg">Large</button>

<!-- Button variants -->
<button class="btn btn-outline">Outline</button>
<button class="btn btn-ghost">Ghost</button>
<button class="btn btn-icon">🌟</button>
```

### Cards

```html
<!-- Basic card -->
<div class="card">
  <div class="card-header">Card Title</div>
  <div class="card-body">Card content goes here.</div>
  <div class="card-footer">
    <button class="btn btn-primary btn-sm">Action</button>
  </div>
</div>

<!-- Colored cards -->
<div class="card card-sky">Sky themed card</div>
<div class="card card-peach">Peach themed card</div>
<div class="card card-mint">Mint themed card</div>
<div class="card card-lavender">Lavender themed card</div>
```

### Forms

```html
<form>
  <div class="form-group">
    <div class="input-group">
      <label class="input-label">Name</label>
      <input type="text" class="input" placeholder="Enter your name">
      <span class="input-hint">Helper text here</span>
    </div>
  </div>

  <div class="form-group">
    <label class="checkbox-group">
      <input type="checkbox">
      <span>I agree to the terms</span>
    </label>
  </div>

  <button type="submit" class="btn btn-primary btn-block">Submit</button>
</form>
```

### Sidebar Navigation

```html
<div class="sidebar">
  <a href="#" class="nav-item active">
    <span>🏠</span>
    <span>Dashboard</span>
  </a>
  <a href="#" class="nav-item">
    <span>📊</span>
    <span>Analytics</span>
  </a>
  <a href="#" class="nav-item">
    <span>⚙️</span>
    <span>Settings</span>
  </a>
</div>
```

### Kebab Menu

```html
<div class="kebab-menu">
  <button class="kebab-btn">
    <div class="kebab-dot"></div>
    <div class="kebab-dot"></div>
    <div class="kebab-dot"></div>
  </button>
  <div class="kebab-dropdown">
    <div class="kebab-item">✏️ Edit</div>
    <div class="kebab-item">📋 Duplicate</div>
    <div class="kebab-divider"></div>
    <div class="kebab-item">🗑️ Delete</div>
  </div>
</div>
```

### Avatars & Profiles

```html
<!-- Avatars -->
<div class="avatar avatar-sm">
  <img src="avatar.jpg" alt="User">
</div>
<div class="avatar avatar-md avatar-placeholder">AB</div>
<div class="avatar avatar-lg avatar-placeholder">CD</div>

<!-- Profile Card -->
<div class="profile-card">
  <div class="avatar avatar-md avatar-placeholder">JS</div>
  <div class="profile-info">
    <div class="profile-name">John Smith</div>
    <div class="profile-subtitle">Developer</div>
  </div>
  <button class="btn btn-primary btn-sm">Follow</button>
</div>
```

### Badges

```html
<span class="badge badge-sky">New</span>
<span class="badge badge-grass">Active</span>
<span class="badge badge-rose">Featured</span>
```

### Poll Component

```html
<div class="poll">
  <div class="poll-question">What's your favorite feature?</div>
  
  <div class="poll-option">
    <input type="radio" name="poll" id="opt1">
    <label for="opt1" class="poll-option-label">
      <div class="poll-results-bar" style="width: 45%"></div>
      <div class="poll-radio"></div>
      <div class="poll-option-text">Option 1</div>
      <div class="poll-option-percentage">45%</div>
    </label>
  </div>
  
  <div class="poll-footer">
    <span>123 votes</span>
    <span>Ends in 2 days</span>
  </div>
</div>
```

### Modal

```html
<div class="modal-overlay">
  <div class="modal">
    <div class="modal-header">Modal Title</div>
    <div class="modal-body">Modal content goes here.</div>
    <div class="modal-footer">
      <button class="btn btn-ghost">Cancel</button>
      <button class="btn btn-primary">Confirm</button>
    </div>
  </div>
</div>
```

## 🛠️ Utility Classes

```html
<!-- Flexbox -->
<div class="flex items-center justify-between gap-md">

<!-- Text -->
<p class="text-lg font-bold text-muted">

<!-- Spacing -->
<div class="p-lg m-md">
```

## 🎯 JavaScript API

```javascript
import { EldrishUI } from './eldrish-ui.js';

// Set theme
EldrishUI.setTheme('dark');

// Show toast notification
EldrishUI.toast('Action completed!', 'success');
EldrishUI.toast('Warning message', 'warning', 5000);

// Initialize all components
EldrishUI.init();

// Initialize only kebab menus
EldrishUI.initKebabMenus();
```

## 🎨 CSS Custom Properties

You can override any CSS variable to customize the framework:

```css
:root {
  --primary: #your-color;
  --radius-md: 16px;
  --space-lg: 32px;
}
```

## 📱 Responsive Design

The framework is mobile-friendly with responsive breakpoints. Grid components automatically adjust to smaller screens.

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Proper color contrast ratios

## 🔧 Customization

Create custom themes by extending the theme system:

```css
[data-theme="custom"] {
  --primary: #your-primary;
  --bg-primary: #your-bg;
  --text-primary: #your-text;
  /* ... other variables */
}
```

## 📝 License

MIT License - Feel free to use in your projects!

## 🤝 Contributing

Contributions are welcome! Please submit pull requests or open issues.

## 📚 Examples

See the `index.html` file for a complete showcase of all components and themes.
