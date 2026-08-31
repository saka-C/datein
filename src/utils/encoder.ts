import LZString from 'lz-string';
import type { DateData } from '../types/date';

export function encodeData(data: DateData): string {
  return LZString.compressToEncodedURIComponent(JSON.stringify(data));
}

export function decodeData(encoded: string): DateData | null {
  if (!encoded) return null;
  try {
    // Try direct decompression
    let decompressed = LZString.decompressFromEncodedURIComponent(encoded);

    // If failed, try with spaces converted back to '+' (URL search params often replace + with spaces)
    if (!decompressed && encoded.includes(' ')) {
      decompressed = LZString.decompressFromEncodedURIComponent(encoded.replace(/ /g, '+'));
    }

    // If still failed, try URI decoding first
    if (!decompressed) {
      try {
        const uriDecoded = decodeURIComponent(encoded);
        decompressed = LZString.decompressFromEncodedURIComponent(uriDecoded)
          || LZString.decompressFromEncodedURIComponent(uriDecoded.replace(/ /g, '+'));
      } catch {
        // ignore URI decode errors
      }
    }

    if (!decompressed) return null;
    return JSON.parse(decompressed) as DateData;
  } catch {
    return null;
  }
}

export function buildInviteUrl(data: DateData, baseUrl: string = window.location.origin): string {
  const encoded = encodeData(data);
  return `${baseUrl}/invite?d=${encodeURIComponent(encoded)}`;
}

