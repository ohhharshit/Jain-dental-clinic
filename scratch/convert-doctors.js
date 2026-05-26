const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const publicDir = '/Users/arushisingh/Desktop/PROJECT1/jain-dental-clinic/public';

const conversions = [
  {
    src: path.join(publicDir, 'images/Team/dr. preeti.jpg'),
    destinations: [
      path.join(publicDir, 'images/dr-preeti.webp'),
      path.join(publicDir, 'images/gallery/dr. preeti.webp')
    ]
  },
  {
    src: path.join(publicDir, 'images/Team/dr. vaibhav.jpg'),
    destinations: [
      path.join(publicDir, 'images/dr-vaibhav.webp'),
      path.join(publicDir, 'images/gallery/dr. vaibhav.webp')
    ]
  },
  {
    src: path.join(publicDir, 'images/Team/dr. prajesh.jpg'),
    destinations: [
      path.join(publicDir, 'images/dr-prajesh.webp'),
      path.join(publicDir, 'images/gallery/dr. prajesh.webp')
    ]
  },
  {
    src: path.join(publicDir, 'images/Team/dr. shobhana.jpg'),
    destinations: [
      path.join(publicDir, 'images/dr-shobhana.webp'),
      path.join(publicDir, 'images/gallery/dr. shobhana.webp')
    ]
  }
];

async function convert() {
  for (const item of conversions) {
    if (fs.existsSync(item.src)) {
      console.log(`Converting ${item.src}...`);
      for (const dest of item.destinations) {
        await sharp(item.src)
          .webp({ quality: 85 })
          .toFile(dest);
        console.log(`  -> Saved to ${dest}`);
      }
    } else {
      console.error(`Source not found: ${item.src}`);
    }
  }
  console.log('Conversion complete!');
}

convert().catch(console.error);
