const zlib = require('zlib');
const fs = require('fs');

const buf = fs.readFileSync('D:/ACEE/frontend/src/components/ui/Logo.png');

// Parse PNG chunks
let pos = 8;
let width, height, bitDepth, colorType;
let idat = Buffer.alloc(0);

while (pos < buf.length) {
  const len = buf.readUInt32BE(pos);
  const type = buf.slice(pos+4, pos+8).toString();
  const data = buf.slice(pos+8, pos+8+len);
  
  if (type === 'IHDR') {
    width = data.readUInt32BE(0);
    height = data.readUInt32BE(4);
    bitDepth = data[8];
    colorType = data[9];
  } else if (type === 'IDAT') {
    idat = Buffer.concat([idat, data]);
  }
  
  pos += 12 + len;
}

// Decompress IDAT
const raw = zlib.inflateSync(idat);

// Calculate bytes per pixel based on color type
let bytesPerPixel;
if (colorType === 2) bytesPerPixel = 3; // RGB
else if (colorType === 6) bytesPerPixel = 4; // RGBA
else if (colorType === 0) bytesPerPixel = 1; // Grayscale
else bytesPerPixel = 3;

const stride = width * bytesPerPixel + 1; // +1 for filter byte

// Sample colors from the image (skip filter bytes)
const colorCounts = {};
const sampleStep = 4; // sample every 4th pixel

for (let y = 0; y < height; y += sampleStep) {
  const rowStart = y * stride;
  for (let x = 0; x < width; x += sampleStep) {
    const pixelStart = rowStart + 1 + x * bytesPerPixel;
    let r, g, b, a;
    
    if (colorType === 6) { // RGBA
      r = raw[pixelStart];
      g = raw[pixelStart+1];
      b = raw[pixelStart+2];
      a = raw[pixelStart+3];
    } else if (colorType === 2) { // RGB
      r = raw[pixelStart];
      g = raw[pixelStart+1];
      b = raw[pixelStart+2];
      a = 255;
    } else if (colorType === 0) { // Grayscale
      r = g = b = raw[pixelStart];
      a = 255;
    }
    
    if (a > 128) { // Only count non-transparent pixels
      const hex = '#' + [r,g,b].map(v => v.toString(16).padStart(2,'0')).join('');
      colorCounts[hex] = (colorCounts[hex] || 0) + 1;
    }
  }
}

// Sort by count
const sorted = Object.entries(colorCounts).sort((a,b) => b[1] - a[1]);
console.log('Top 15 colors:');
sorted.slice(0, 15).forEach(([color, count]) => {
  console.log(color + ' - ' + count + ' pixels');
});