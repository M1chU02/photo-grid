import React, { useEffect } from 'react';
import { UploadedImage, GridConfig } from '../App';

interface Props {
  images: UploadedImage[];
  config: GridConfig;
  canvasRef: React.RefObject<HTMLCanvasElement>;
}

const CanvasPreview: React.FC<Props> = ({ images, config, canvasRef }) => {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const {
      canvasWidth,
      canvasHeight,
      rows,
      columns,
      spacing,
      padding,
      backgroundColor,
    } = config;

    // Set canvas size
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    // Fill background
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Compute cell dimensions
    const cellWidth = (canvasWidth - 2 * padding - (columns - 1) * spacing) / columns;
    const cellHeight = (canvasHeight - 2 * padding - (rows - 1) * spacing) / rows;

    // Load all images
    const loadImages = async () => {
      const promises = images.map(({ url }) => {
        return new Promise<HTMLImageElement>((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = url;
        });
      });

      const loaded = await Promise.all(promises);
      loaded.forEach((img, idx) => {
        const row = Math.floor(idx / columns);
        const col = idx % columns;
        if (row >= rows) return; // outside defined grid
        const scale = Math.min(cellWidth / img.width, cellHeight / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        const x = padding + col * (cellWidth + spacing) + (cellWidth - w) / 2;
        const y = padding + row * (cellHeight + spacing) + (cellHeight - h) / 2;
        ctx.drawImage(img, x, y, w, h);
      });
    };

    loadImages().catch(console.error);
  }, [images, config, canvasRef]);

  return (
    <canvas
      ref={canvasRef}
      className="border rounded shadow"
      style={{ maxWidth: '100%', maxHeight: '100%' }}
    />
  );
};

export default CanvasPreview;
