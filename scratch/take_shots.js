const http = require('http');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  let filePath = path.join(root, req.url === '/' ? 'index.html' : req.url.split('?')[0]);
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(8097, () => {
  console.log('Server started on 8097');
  const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const outDir = '/Users/macbook/.gemini/antigravity/brain/b2d6c821-51e5-4de5-85d8-86ed00d56c6f';
  
  try {
    execSync(`"${chrome}" --headless --disable-gpu --window-size=1440,3200 --screenshot="${outDir}/preview_game_tracks_desktop.png" "http://localhost:8097"`, { stdio: 'inherit' });
    console.log('Desktop screenshot taken');

    execSync(`"${chrome}" --headless --disable-gpu --window-size=390,3200 --screenshot="${outDir}/preview_game_tracks_mobile.png" "http://localhost:8097"`, { stdio: 'inherit' });
    console.log('Mobile screenshot taken');
  } catch (err) {
    console.error('Error during screenshot:', err);
  } finally {
    server.close();
    console.log('Server closed');
  }
});
