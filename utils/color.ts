import { Hct, argbFromHex, hexFromArgb } from '@material/material-color-utilities';

export interface HctColorData {
  hex: string;
  hue: number;
  chroma: number;
  tone: number;
  id: string;
}

export const isValidHex = (hex: string): boolean => {
  return /^#([0-9A-F]{3}){1,2}$/i.test(hex);
};

export const parseColorsFromText = (text: string): HctColorData[] => {
  // Match all hex codes
  const matches = text.match(/#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})\b/g) || [];
  
  // Deduplicate and process
  const uniqueHexes = Array.from(new Set(matches.map(h => {
      // Normalize short hex to long hex
      if (h.length === 4) {
          return `#${h[1]}${h[1]}${h[2]}${h[2]}${h[3]}${h[3]}`;
      }
      return h;
  })));

  return uniqueHexes.map(hex => {
    try {
      const argb = argbFromHex(hex);
      const hct = Hct.fromInt(argb);
      return {
        hex: hex.toUpperCase(),
        hue: hct.hue,
        chroma: hct.chroma,
        tone: hct.tone,
        id: `${hex}-${Math.random().toString(36).substr(2, 9)}`
      };
    } catch (e) {
      return null;
    }
  }).filter((c): c is HctColorData => c !== null);
};

export const getContrastText = (hex: string): string => {
   const argb = argbFromHex(hex);
   const hct = Hct.fromInt(argb);
   return hct.tone > 50 ? '#000000' : '#FFFFFF';
}
