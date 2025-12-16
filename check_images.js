
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const menuPath = path.join(__dirname, 'src/components/RestaurantMenu.jsx');
const imagesDir = path.join(__dirname, 'public/Images');

const menuContent = fs.readFileSync(menuPath, 'utf8');
const imgRegex = /img:\s*["']([^"']+)["']/g;
const matches = [...menuContent.matchAll(imgRegex)];

const existingFiles = fs.readdirSync(imagesDir);
const existingFilesLower = existingFiles.map(f => f.toLowerCase());
const existingFilesMap = new Map();
existingFiles.forEach(f => existingFilesMap.set(f.toLowerCase(), f));

const missingImages = [];
const caseMismatch = [];
const existingImages = [];

console.log(`Checking ${matches.length} images...`);

matches.forEach(match => {
    let imgPath = match[1];
    // Remove leading slash for checking
    if (imgPath.startsWith('/')) {
        imgPath = imgPath.substring(1);
    }

    if (!imgPath.startsWith('Images/')) return;

    const filename = path.basename(imgPath);
    const filenameLower = filename.toLowerCase();

    if (existingFiles.includes(filename)) {
        existingImages.push(imgPath);
    } else if (existingFilesMap.has(filenameLower)) {
        const actualName = existingFilesMap.get(filenameLower);
        caseMismatch.push({
            referenced: filename,
            actual: actualName,
            fullReferenced: imgPath
        });
    } else {
        missingImages.push(imgPath);
    }
});

console.log('\n--- Summary ---');
console.log(`Total Referenced: ${matches.length}`);
console.log(`Exact Match: ${existingImages.length}`);
console.log(`Case Mismatch (Fixable): ${caseMismatch.length}`);
console.log(`Truly Missing: ${missingImages.length}`);

if (caseMismatch.length > 0) {
    console.log('\n--- Case Mismatches (Referenced -> On Disk) ---');
    caseMismatch.forEach(m => console.log(`${m.referenced} -> ${m.actual}`));
}

if (missingImages.length > 0) {
    console.log('\n--- Truly Missing Images (Action Required) ---');
    missingImages.forEach(img => console.log(img));
}
