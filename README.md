# Custom UI Framework - Electron

A custom UI framework built with Electron and TypeScript.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

1. Build the TypeScript files:
```bash
npm run build
```

2. Start the application:
```bash
npm start
```

Or combine both steps:
```bash
npm run dev
```

### Development with Auto-Rebuild

To automatically rebuild on file changes:
```bash
npm run watch
```

Then in another terminal:
```bash
npm start
```

## Project Structure

```
electroncustomui/
├── src/
│   ├── main.ts          # Main process (Electron)
│   ├── preload.ts       # Preload script
│   └── renderer.ts      # Renderer process (UI logic)
├── styles/
│   └── main.css         # Application styles
├── dist/                # Compiled JavaScript (generated)
├── index.html           # Application HTML
├── package.json         # Project dependencies
└── tsconfig.json        # TypeScript configuration
```

## Building Your Custom UI Framework

The basic structure is in place. You can now:

1. **Add custom components** in the `src/renderer.ts` file
2. **Create new component files** in a `src/components/` directory
3. **Style your components** in the `styles/` directory
4. **Add IPC communication** between main and renderer processes as needed

## Scripts

- `npm start` - Start the Electron application
- `npm run build` - Compile TypeScript to JavaScript
- `npm run dev` - Build and start the application
- `npm run watch` - Watch for changes and rebuild automatically

## Next Steps

1. Install dependencies: `npm install`
2. Build the project: `npm run build`
3. Run the application: `npm start`
4. Start building your custom UI components!

## License

MIT
