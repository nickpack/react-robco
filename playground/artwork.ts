// Original line art for the playground, drawn as black strokes on white so
// it can be shown with <PhosphorImage mode="lineart">.

const lineArt = (body: string, width = 200, height = 200) =>
    `data:image/svg+xml;utf8,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${String(width)}" height="${String(height)}" viewBox="0 0 ${String(width)} ${String(height)}">` +
            '<rect width="100%" height="100%" fill="#fff"/>' +
            '<g fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">' +
            body +
            '</g></svg>',
    )}`;

export const LAPTOP = lineArt(
    `<rect x="40" y="40" width="120" height="80" rx="6"/>
     <path d="M56 62l14 12-14 12M78 88h26"/>
     <path d="M24 136h152l-12 18H36z"/>`,
);

export const MUG = lineArt(
    `<path d="M50 80h80v70a20 20 0 0 1-20 20H70a20 20 0 0 1-20-20z"/>
     <path d="M130 96h12a18 18 0 0 1 0 36h-12"/>
     <path d="M72 64c-8-10 8-16 0-28M98 64c-8-10 8-16 0-28M124 64c-8-10 8-16 0-28"/>`,
);

export const CASSETTE = lineArt(
    `<rect x="26" y="50" width="148" height="100" rx="10"/>
     <rect x="50" y="68" width="100" height="40" rx="6"/>
     <circle cx="76" cy="88" r="10"/><circle cx="124" cy="88" r="10"/>
     <path d="M60 150l10-22h60l10 22"/>`,
);

export const GEAR = lineArt(
    `<circle cx="100" cy="100" r="44"/><circle cx="100" cy="100" r="16"/>
     <path d="M100 40v-20M100 160v20M40 100H20M160 100h20M58 58 44 44M142 142l14 14M58 142l-14 14M142 58l14-14"/>`,
);

export const BULB = lineArt(
    `<path d="M70 120c-14-12-22-28-22-44a52 52 0 0 1 104 0c0 16-8 32-22 44v18H70z"/>
     <path d="M72 152h56M80 168h40"/>
     <path d="M100 96v42M88 108l12-12 12 12"/>`,
);
