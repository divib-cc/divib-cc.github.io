export interface PantoneColor {
  id: string;
  name: string;
  /** CIE-L* (0-100), a*, b* */
  L: number;
  a: number;
  b: number;
  hex: string;
}

const END_MARKER = [0x73, 0x70, 0x66, 0x6c, 0x73, 0x70, 0x6f, 0x74]; // "spflspot"

const clampByte = (value: number): number => Math.min(255, Math.max(0, Math.round(value)));

function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
}

/** Convert CIE-Lab (D65) to sRGB hex. */
export function labToHex(L: number, a: number, b: number): string {
  const epsilon = 0.008856;
  const kappa = 903.3;
  const fy = (L + 16) / 116;
  const fx = a / 500 + fy;
  const fz = fy - b / 200;

  const xr = fx ** 3 > epsilon ? fx ** 3 : (fx * 116 - 16) / kappa;
  const yr = L > kappa * epsilon ? fy ** 3 : L / kappa;
  const zr = fz ** 3 > epsilon ? fz ** 3 : (fz * 116 - 16) / kappa;

  const X = (xr * 95.047) / 100;
  const Y = (yr * 100.0) / 100;
  const Z = (zr * 108.883) / 100;

  const linearR = X * 3.2404542 + Y * -1.5371385 + Z * -0.4985314;
  const linearG = X * -0.969266 + Y * 1.8760108 + Z * 0.041556;
  const linearB = X * 0.0556434 + Y * -0.2040259 + Z * 1.0572252;

  const gamma = (c: number): number =>
    c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;

  return rgbToHex(
    clampByte(gamma(linearR) * 255),
    clampByte(gamma(linearG) * 255),
    clampByte(gamma(linearB) * 255),
  );
}

/** Parse an Adobe ACB (Pantone Solid Coated) color library. */
export class ACBParser {
  private readonly view: DataView;
  private readonly buffer: ArrayBuffer;
  private pos = 154; // ACB palette header size
  private readonly utf16be = new TextDecoder('utf-16be');
  private readonly ascii = new TextDecoder('ascii');

  constructor(buffer: ArrayBuffer) {
    this.buffer = buffer;
    this.view = new DataView(buffer);
  }

  private readUint8(): number {
    const value = this.view.getUint8(this.pos);
    this.pos += 1;
    return value;
  }

  private readUint32BE(): number {
    const value = this.view.getUint32(this.pos, false);
    this.pos += 4;
    return value;
  }

  private readBytes(length: number): Uint8Array {
    if (length < 0 || this.pos + length > this.buffer.byteLength) {
      throw new Error('ACB 文件数据截断');
    }
    const bytes = new Uint8Array(this.buffer, this.pos, length);
    this.pos += length;
    return bytes;
  }

  private atEndMarker(): boolean {
    if (this.pos + END_MARKER.length >= this.buffer.byteLength) return true;
    return END_MARKER.every((byte, i) => this.view.getUint8(this.pos + i) === byte);
  }

  parse(): PantoneColor[] {
    const colors: PantoneColor[] = [];

    while (this.pos < this.buffer.byteLength) {
      if (this.atEndMarker()) break;

      const nameLength = this.readUint32BE();
      const name = this.utf16be.decode(this.readBytes(nameLength * 2));
      const id = this.ascii.decode(this.readBytes(6)).trim();
      const rawL = this.readUint8();
      const rawA = this.readUint8();
      const rawB = this.readUint8();

      const L = Math.round(rawL * (100 / 255) * 100) / 100;
      const a = rawA - 128;
      const b = rawB - 128;

      colors.push({id, name, L, a, b, hex: labToHex(L, a, b)});
    }

    return colors;
  }
}
