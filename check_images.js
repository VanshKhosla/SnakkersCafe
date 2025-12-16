
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const menuPath = path.join(__dirname, 'src/components/RestaurantMenu.jsx');
const imagesDir = path.join(__dirname, 'public/Images');

const menuContent = fs.readFileSync(menuPath, 'utf8');
const imgRegex = /img:\s*["']([^"']+)["']/g;
const matches = [...menuContent.matchAll(imgRegex)];

const missingImages = [];
const existingImages = [];

console.log(`Checking ${matches.length} images...`);

matches.forEach(match => {
    let imgPath = match[1];
    // Remove leading slash if present for filesystem check
    if (imgPath.startsWith('/')) {
        imgPath = imgPath.substring(1);
    }

    // Check if it is in Images folder
    if (!imgPath.startsWith('Images/')) {
        console.warn(`Warning: Image path does not start with Images/: ${imgPath}`);
        return;
    }

    const filename = path.basename(imgPath);
    const fullPath = path.join(imagesDir, filename);

    if (!fs.existsSync(fullPath)) {
        missingImages.push(imgPath);
    } else {
        existingImages.push(imgPath);
    }
});

console.log('\n--- Summary ---');
console.log(`Total Referenced: ${matches.length}`);
console.log(`Found: ${existingImages.length}`);
console.log(`Missing: ${missingImages.length}`);

if (missingImages.length > 0) {
    console.log('\n--- Missing Images ---');
    missingImages.forEach(img => console.log(img));
}
