const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, '_site');
const files = [
  'index.html',
  'app.js',
  'style.css',
  'public/favicon.svg',
  'public/images/film-poster.jpg',
  'public/images/cup-product.jpg',
  'public/images/carafe-product.jpg',
  'public/videos/coffee.mp4',
  'public/videos/SOURCE.md'
];

for (const relativePath of files) {
  const source = path.join(root, relativePath);
  if (!fs.existsSync(source)) {
    throw new Error(`Missing Pages asset: ${relativePath}`);
  }
  const destination = path.join(output, relativePath);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination);
}

console.log(`Prepared ${files.length} files in _site for GitHub Pages.`);
