import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read the image
const imagePath = path.join(__dirname, 'public', 'psyduck.png');
const imageBuffer = fs.readFileSync(imagePath);
const base64Image = imageBuffer.toString('base64');
const dataUri = `data:image/png;base64,${base64Image}`;

// Create SVG content with a circular clip path
const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <defs>
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
  </defs>
  <image width="100" height="100" href="${dataUri}" clip-path="url(#circleView)" preserveAspectRatio="xMidYMid slice" />
</svg>`;

// Write to public/psyduck-favicon.svg
const svgPath = path.join(__dirname, 'public', 'psyduck-favicon.svg');
fs.writeFileSync(svgPath, svgContent);

console.log('Successfully created psyduck-favicon.svg');
