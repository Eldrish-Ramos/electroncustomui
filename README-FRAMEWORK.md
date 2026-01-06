# Eldrish Electron UI

A modern, customizable UI framework with 7 beautiful themes and ready-to-use components for Electron applications.

## ✨ Features

- 🎨 **7 Color Themes** - Default, Dark, Forest, Pink, Ocean, Sunset, Monochrome
- 🧩 **Rich Components** - Buttons, Cards, Forms, Modals, Sidebars, and more
- 🌙 **Dark Mode Ready** - Perfect contrast ratios for all themes
- 📱 **Responsive** - Mobile-friendly components
- ⚡ **Lightweight** - Pure CSS with optional JavaScript
- 🎯 **Easy to Use** - Simple class-based API
- ♿ **Accessible** - ARIA labels and keyboard navigation

## 📦 Quick Start

### 1. Copy the Framework

Copy the `src/ui-framework` folder to your project.

### 2. Import CSS

```html
<link rel="stylesheet" href="path/to/ui-framework/eldrish-ui.css">
```

### 3. (Optional) Import JavaScript

```html
<script type="module">
  import { EldrishUI } from './path/to/ui-framework/eldrish-ui.js';
  EldrishUI.init();
</script>
```

### 4. Use Components

```html
<button class="btn btn-primary">Hello World</button>

<div class="card">
  <div class="card-header">Card Title</div>
  <div class="card-body">Your content here</div>
</div>
```

## 🎨 Themes

Change themes programmatically:

```javascript
import { EldrishUI } from './eldrish-ui.js';
EldrishUI.setTheme('dark');
```

Or via HTML:

```html
<html data-theme="dark">
```

Available themes: `default`, `dark`, `forest`, `pink`, `ocean`, `sunset`, `monochrome`

## 📚 Documentation

See [USAGE.md](./USAGE.md) for complete documentation with examples for all components.

## 🎯 Components Included

- **Buttons** - Multiple variants and sizes
- **Cards** - With themed variants
- **Forms** - Inputs, textareas, selects, checkboxes
- **Sidebar Navigation** - With active states
- **Kebab Menus** - Dropdown action menus
- **Avatars & Profiles** - Various sizes
- **Badges** - Colored tags
- **Modals** - Dialog boxes
- **Polls** - Interactive voting components
- **Utility Classes** - Flexbox, spacing, typography

## 🔧 Customization

Override CSS variables to customize:

```css
:root {
  --primary: #your-color;
  --radius-md: 16px;
}
```

## 📦 Distribution Options

### Option 1: Direct Copy (Current)
Copy `src/ui-framework` to your project and import

### Option 2: NPM Package (Prepare for publishing)
```bash
# From your project root
npm publish ./package-ui.json
```

### Option 3: Git Submodule
```bash
git submodule add https://your-repo.git ui-framework
```

## 🤝 Contributing

Contributions welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use in your projects!

## 🌟 Credits

Built with love for the Electron community.
