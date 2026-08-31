import LZString from 'lz-string';
import type { DateData } from '../types/date';

export function encodeData(data: DateData): string {
  return LZString.compressToEncodedURIComponent(JSON.stringify(data));
}

export function decodeData(encoded: string): DateData | null {
  try {
    const decompressed = LZString.decompressFromEncodedURIComponent(encoded);
    if (!decompressed) return null;
    return JSON.parse(decompressed) as DateData;
  } catch {
    return null;
  }
}

export function buildInviteUrl(data: DateData, baseUrl: string = window.location.origin): string {
  const encoded = encodeData(data);
  return `${baseUrl}/invite?d=${encoded}`;
}
