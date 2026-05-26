const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const publicDir = '/Users/arushisingh/Desktop/PROJECT1/jain-dental-clinic/public';

const conversions = [
  {
    src: path.join(publicDir, 'images/teeth whitening/yellowish teeth.png'),
    dest: path.join(publicDir, 'images/gallery/whitening-before.webp')
  },
  {
    src: path.join(publicDir, 'images/teeth whitening/whitened teeth.png'),
    dest: path.join(publicDir, 'images/gallery/whitening-after.webp')
  },
  {
    src: path.join(publicDir, 'images/dental filling/cavity.png'),
    dest: path.join(publicDir, 'images/gallery/filling-before.webp')
  },
  {
    src: path.join(publicDir, 'images/dental filling/cavity restored.png'),
    dest: path.join(publicDir, 'images/gallery/filling-after.webp')
  }
];

async function convert() {
  for (const item of conversions) {
    if (fs.existsSync(item.src)) {
      console.log(`Converting ${item.src} to ${item.dest}...`);
      await sharp(item.src)
        .webp({ quality: 80 })
        .toFile(item.dest);
      console.log('  -> Done.');
    } else {
      console.error(`Source not found: ${item.src}`);
    }
  }
  console.log('All before/after images converted!');
}

convert().catch(console.error);
