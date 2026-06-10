import React, { useState, useRef } from 'react';
import ImageUploader from './components/ImageUploader';
import GridSettings from './components/GridSettings';
import CanvasPreview from './components/CanvasPreview';

export interface UploadedImage {
  file: File;
  url: string;
}

export interface GridConfig {
  rows: number;
  columns: number;
  spacing: number;
  padding: number;
  backgroundColor: string;
  canvasWidth: number;
  canvasHeight: number;
}

const defaultConfig: GridConfig = {
  rows: 2,
  columns: 2,
  spacing: 10,
  padding: 10,
  backgroundColor: '#ffffff',
  canvasWidth: 1000,
  canvasHeight: 1000,
};

const App: React.FC = () => {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [config, setConfig] = useState<GridConfig>(defaultConfig);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const exportCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = 'photo-grid.png';
    a.click();
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Top Bar */}
      <header className="flex items-center justify-between bg-white p-4 shadow-md">
        <h1 className="text-xl font-bold">Simple Photo Grid Maker</h1>
        <button
          onClick={exportCanvas}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Export PNG
        </button>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Image Uploader */}
        <aside className="w-1/3 min-w-[250px] p-2 overflow-auto border-r">
          <ImageUploader images={images} setImages={setImages} />
        </aside>

        {/* Center: Canvas Preview */}
        <main className="flex-1 flex items-center justify-center p-2 overflow-auto">
          <CanvasPreview
            images={images}
            config={config}
            canvasRef={canvasRef}
          />
        </main>

        {/* Right: Grid Settings */}
        <aside className="w-1/3 min-w-[300px] p-2 overflow-auto border-l">
          <GridSettings config={config} setConfig={setConfig} />
        </aside>
      </div>
    </div>
  );
};

export default App;
