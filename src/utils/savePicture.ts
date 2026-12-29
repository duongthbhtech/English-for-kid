/** Đổi tranh SVG (và nét bút màu, nếu có) thành ảnh PNG rồi tải về máy. */
export async function savePicture(art: SVGSVGElement | HTMLImageElement, fileName: string, paint?: HTMLCanvasElement, size = 1200): Promise<void> {
  let img = art;
  if (img instanceof SVGSVGElement) {
    const copy = img.cloneNode(true) as SVGSVGElement;
    copy.setAttribute('width', String(size));
    copy.setAttribute('height', String(size));
    img = new Image();
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
    await img.decode();
  }
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(img, 0, 0, size, size);
  if (paint) {
    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(paint, 0, 0, size, size);
  }
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/png'));
  if (!blob) throw new Error('no image');
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
