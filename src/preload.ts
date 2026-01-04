// Preload script - runs before renderer process
// Use this to expose specific Node.js APIs to the renderer

window.addEventListener('DOMContentLoaded', () => {
  console.log('Preload script loaded');
  
  // Example: Expose version information
  const replaceText = (selector: string, text: string) => {
    const element = document.getElementById(selector);
    if (element) {
      element.innerText = text;
    }
  };

  for (const dependency of ['chrome', 'node', 'electron']) {
    replaceText(`${dependency}-version`, (process.versions as any)[dependency]);
  }
});
