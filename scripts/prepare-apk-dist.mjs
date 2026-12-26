import fs from 'fs';
import path from 'path';

const DIST_DIR = path.resolve('dist');

function removeDirIfExists(dirPath) {
  if (fs.existsSync(dirPath)) {
    fs.rmSync(dirPath, { recursive: true, force: true });
  }
}

function stripHeavyOriginals(dir) {
  let removedBytes = 0;
  let removedCount = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const sub = stripHeavyOriginals(full);
      removedBytes += sub.removedBytes;
      removedCount += sub.removedCount;
    } else if (/\.(png|jpe?g)$/i.test(entry.name)) {
      removedBytes += fs.statSync(full).size;
      fs.unlinkSync(full);
      removedCount++;
    }
  }
  return { removedBytes, removedCount };
}

// APK shows only products + footer (no banners or event galleries)
removeDirIfExists(path.join(DIST_DIR, 'banners'));
removeDirIfExists(path.join(DIST_DIR, 'event'));

const { removedBytes, removedCount } = stripHeavyOriginals(DIST_DIR);
console.log(
  `Prepared slim APK dist: removed ${removedCount} heavy PNG/JPG files (${(removedBytes / 1024 / 1024).toFixed(2)} MB) + banners/event.`
);
