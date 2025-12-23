import fs from 'fs';
import sharp from 'sharp';

(async () => {
  await sharp('jcced.png')
    .resize(64, 64)
    .toFile('favicon.png');
})();
