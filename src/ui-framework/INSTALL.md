# Eldrish Electron UI Framework

## 📦 Installation from Private Repository

Since this is a private repository, users with access can install it directly:

### Method 1: Install via Git URL

```bash
npm install git+ssh://git@github.com/yourusername/electroncustomui.git#main:src/ui-framework
```

Or add to `package.json`:

```json
{
  "dependencies": {
    "eldrish-electron-ui": "git+ssh://git@github.com/yourusername/electroncustomui.git#main:src/ui-framework"
  }
}
```

### Method 2: Install Specific Version/Tag

Tag a release first:
```bash
git tag ui-v1.0.0
git push origin ui-v1.0.0
```

Then install:
```bash
npm install git+ssh://git@github.com/yourusername/electroncustomui.git#ui-v1.0.0:src/ui-framework
```

### Method 3: Using HTTPS (if repo has token access)

```bash
npm install git+https://github.com/yourusername/electroncustomui.git#main:src/ui-framework
```

## 🔑 Authentication

Users need to:

1. **Have SSH access** to your private repository
2. **GitHub Personal Access Token** (for HTTPS method)
3. **Be added as collaborators** to the repository

### Setting up SSH (Recommended)

```bash
# Generate SSH key if not already done
ssh-keygen -t ed25519 -C "your_email@example.com"

# Add to GitHub: Settings → SSH and GPG keys → New SSH key
```

### Using Personal Access Token (Alternative)

Create `.npmrc` in user's project root:
```
//github.com/:_authToken=YOUR_GITHUB_TOKEN
```

## 🚀 Usage After Installation

### Import CSS

```javascript
// In your JavaScript/TypeScript
import 'eldrish-electron-ui/css';
```

Or in HTML:
```html
<link rel="stylesheet" href="node_modules/eldrish-electron-ui/eldrish-ui.css">
```

### Import JavaScript

```javascript
import { EldrishUI } from 'eldrish-electron-ui';

EldrishUI.setTheme('dark');
EldrishUI.toast('Hello!', 'success');
```

### Import Individual Stylesheets

```javascript
// Just themes
import 'eldrish-electron-ui/themes';

// Just components
import 'eldrish-electron-ui/components';

// Just utilities
import 'eldrish-electron-ui/utilities';
```

## 📝 Example in Electron Project

```javascript
// main.js or renderer
import 'eldrish-electron-ui/css';
import { EldrishUI } from 'eldrish-electron-ui';

// Initialize
EldrishUI.init();

// Set theme
const theme = localStorage.getItem('theme') || 'default';
EldrishUI.setTheme(theme);
```

## 🔄 Updating

```bash
npm update eldrish-electron-ui
```

Or to get latest from main branch:
```bash
npm uninstall eldrish-electron-ui
npm install git+ssh://git@github.com/yourusername/electroncustomui.git#main:src/ui-framework
```

## 📌 Version Management

### Create Release Tags

```bash
# Tag the current commit
git tag ui-v1.0.0 -m "Release version 1.0.0"
git push origin ui-v1.0.0

# Users can then install specific versions
npm install git+ssh://git@github.com/yourusername/electroncustomui.git#ui-v1.0.0:src/ui-framework
```

### Versioning Best Practices

- `ui-v1.0.0` - Major releases
- `ui-v1.1.0` - New features
- `ui-v1.0.1` - Bug fixes

## 🎯 Quick Start for Team Members

Add this to your project's README:

```markdown
## Installing UI Framework

1. Ensure you have SSH access to the electroncustomui repository
2. Run: `npm install git+ssh://git@github.com/yourusername/electroncustomui.git#main:src/ui-framework`
3. Import in your code: `import 'eldrish-electron-ui/css'`
```

## 🔒 Security Notes

- Only users with repository access can install
- No public exposure of your UI framework
- Team members need to be added as collaborators
- SSH keys or personal access tokens required

## 📦 Package Contents

- `eldrish-ui.css` - Complete framework (all styles)
- `eldrish-ui.js` - JavaScript utilities
- `styles/themes.css` - Theme definitions
- `styles/components.css` - UI components
- `styles/utilities.css` - Utility classes
- `styles/base.css` - Base styles

## 💡 Tips

1. **Pin to specific commit** for stability:
   ```bash
   npm install git+ssh://git@github.com/user/repo.git#abc1234:src/ui-framework
   ```

2. **Use branch names** for development:
   ```bash
   npm install git+ssh://git@github.com/user/repo.git#dev:src/ui-framework
   ```

3. **Add to `.npmrc`** for easier installs:
   ```
   @yourusername:registry=https://github.com/yourusername/electroncustomui.git
   ```
