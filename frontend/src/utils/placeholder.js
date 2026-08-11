// A lightweight inline placeholder so product/category cards never show a
// blank box or a broken-image icon when no photo has been uploaded yet.
// It's a data URI, so it needs no network request and works offline.
export const PLACEHOLDER_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <rect width="400" height="300" fill="#FCECEF"/>
      <text x="50%" y="46%" font-family="serif" font-size="64" text-anchor="middle" dominant-baseline="middle">🍰</text>
      <text x="50%" y="72%" font-family="sans-serif" font-size="16" fill="#9E1B32" text-anchor="middle" dominant-baseline="middle">Image coming soon</text>
    </svg>
  `);
