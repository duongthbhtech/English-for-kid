/**
 * Biến ảnh bố mẹ nạp vào thành tranh nét để tô, và tìm mảng để nét bút không lem.
 * Chạy hết trong trình duyệt, ảnh không gửi đi đâu.
 */

export const SHEET = 900;

/** Làm mờ hộp theo từng hàng; gọi hai lần (có xoay) là mờ cả hai chiều. */
function blurRows(src: Float32Array, size: number, r: number): Float32Array {
  const out = new Float32Array(src.length);
  for (let y = 0; y < size; y++) {
    const row = y * size;
    let sum = 0;
    for (let i = -r; i <= r; i++) sum += src[row + Math.min(size - 1, Math.max(0, i))];
    for (let x = 0; x < size; x++) {
      out[x * size + y] = sum / (2 * r + 1);
      sum += src[row + Math.min(size - 1, x + r + 1)] - src[row + Math.max(0, x - r)];
    }
  }
  return out;
}

/** Điểm ảnh RGBA -> độ sáng của tranh nét (0 đen, 255 trắng). */
export function toLines(rgba: Uint8ClampedArray, size: number): Uint8ClampedArray {
  const n = size * size;
  const gray = new Float32Array(n);
  let colourful = 0;
  let bright = 0;
  for (let i = 0; i < n; i++) {
    const [r, g, b] = [rgba[i * 4], rgba[i * 4 + 1], rgba[i * 4 + 2]];
    gray[i] = 0.3 * r + 0.59 * g + 0.11 * b;
    if (Math.max(r, g, b) - Math.min(r, g, b) > 40) colourful++;
    if (gray[i] > 215) bright++;
  }
  const out = new Uint8ClampedArray(n);
  // Vốn đã là tranh tô màu (gần như toàn trắng, không màu) thì chỉ làm nét đậm lên.
  if (colourful < n * 0.03 && bright > n * 0.6) {
    for (let i = 0; i < n; i++) out[i] = ((gray[i] - 90) / 110) * 255;
    return out;
  }
  // Ảnh màu: chỗ nào tối hơn hẳn xung quanh thì là nét, mảng phẳng (kể cả tóc đen) thành trắng.
  // Bán kính phải lớn hơn bề dày nét, không thì nét dày bị rỗng ruột thành hai viền.
  const r = Math.round(size / 60);
  const near = blurRows(blurRows(gray, size, r), size, r);
  for (let i = 0; i < n; i++) {
    const k = (gray[i] + 12) / (near[i] + 12);
    out[i] = ((k - 0.74) / 0.16) * 255;
  }
  return out;
}

export async function makeLineArt(file: Blob): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = SHEET;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, SHEET, SHEET);
    const k = SHEET / Math.max(img.naturalWidth, img.naturalHeight);
    const [w, h] = [img.naturalWidth * k, img.naturalHeight * k];
    ctx.drawImage(img, (SHEET - w) / 2, (SHEET - h) / 2, w, h);
    const data = ctx.getImageData(0, 0, SHEET, SHEET);
    toLines(data.data, SHEET).forEach((v, i) => {
      data.data[i * 4] = data.data[i * 4 + 1] = data.data[i * 4 + 2] = v;
      data.data[i * 4 + 3] = 255;
    });
    ctx.putImageData(data, 0, 0);
    return await new Promise((ok, fail) => canvas.toBlob((b) => (b ? ok(b) : fail(new Error('no image'))), 'image/png'));
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Mảng trắng liền nhau quanh điểm (x, y). `paper[i]` = 1 là giấy, 0 là nét. null nếu quanh đó toàn nét. */
export function fillRegion(paper: Uint8Array, size: number, x: number, y: number): Uint8Array | null {
  let seed = -1;
  // Bé hay chạm trúng nét: tìm chỗ giấy gần nhất.
  for (let r = 0; r <= 8 && seed < 0; r++) {
    for (let dy = -r; dy <= r && seed < 0; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        const [px, py] = [x + dx, y + dy];
        if (px >= 0 && py >= 0 && px < size && py < size && paper[py * size + px]) {
          seed = py * size + px;
          break;
        }
      }
    }
  }
  if (seed < 0) return null;
  const mask = new Uint8Array(size * size);
  const stack = [seed];
  mask[seed] = 1;
  while (stack.length) {
    const i = stack.pop()!;
    const px = i % size;
    for (const j of [px > 0 ? i - 1 : -1, px < size - 1 ? i + 1 : -1, i - size, i + size]) {
      if (j >= 0 && j < mask.length && paper[j] && !mask[j]) {
        mask[j] = 1;
        stack.push(j);
      }
    }
  }
  return mask;
}
