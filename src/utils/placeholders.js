export function svgPlaceholderDataUri({
  text = 'Platzhalter',
  width = 800,
  height = 500,
  bg = '#e9eef2',
  fg = '#5c5c5c',
  border = '#c9d6e1',
} = {}) {
  const safeText = String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect x="0" y="0" width="${width}" height="${height}" fill="${bg}"/>
  <rect x="10" y="10" width="${width - 20}" height="${height - 20}" fill="none" stroke="${border}" stroke-width="2"/>
  <g font-family="Open Sans, Arial, sans-serif" fill="${fg}">
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="${Math.round(
      Math.min(width, height) / 12,
    )}">
      ${safeText}
    </text>
  </g>
</svg>`

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

