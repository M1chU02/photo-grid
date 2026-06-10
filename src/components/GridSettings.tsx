import React, { useState } from 'react';
import { GridConfig } from '../App';

interface Props {
  config: GridConfig;
  setConfig: React.Dispatch<React.SetStateAction<GridConfig>>;
}

const sizeOptions = [
  { label: '1000x1000', width: 1000, height: 1000 },
  { label: '1200x1200', width: 1200, height: 1200 },
  { label: '1080x1080', width: 1080, height: 1080 },
  { label: 'Custom', width: null, height: null },
];

const GridSettings: React.FC<Props> = ({ config, setConfig }) => {
  const [customSize, setCustomSize] = useState({ width: config.canvasWidth, height: config.canvasHeight });
  const [selectedSize, setSelectedSize] = useState(
    sizeOptions.find(opt => opt.width === config.canvasWidth && opt.height === config.canvasHeight) ?
      `${config.canvasWidth}x${config.canvasHeight}` :
      'Custom'
  );

  const handleNumberChange = (field: keyof GridConfig) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfig(prev => ({ ...prev, backgroundColor: e.target.value }));
  };

  const handleSizeSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedSize(value);
    if (value === 'Custom') {
      setConfig(prev => ({
        ...prev,
        canvasWidth: customSize.width,
        canvasHeight: customSize.height,
      }));
    } else {
      const [w, h] = value.split('x').map(Number);
      setConfig(prev => ({ ...prev, canvasWidth: w, canvasHeight: h }));
    }
  };

  const handleCustomSizeChange = (field: 'width' | 'height') => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setCustomSize(prev => ({ ...prev, [field]: value }));
    if (selectedSize === 'Custom') {
      setConfig(prev => ({ ...prev, canvasWidth: field === 'width' ? value : prev.canvasWidth, canvasHeight: field === 'height' ? value : prev.canvasHeight }));
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Grid Dimensions</h2>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-sm font-medium mb-1">Rows</label>
          <input
            type="number"
            min="1"
            value={config.rows}
            onChange={handleNumberChange('rows')}
            className="w-full border rounded px-2 py-1"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Columns</label>
          <input
            type="number"
            min="1"
            value={config.columns}
            onChange={handleNumberChange('columns')}
            className="w-full border rounded px-2 py-1"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Spacing (px)</label>
          <input
            type="number"
            min="0"
            value={config.spacing}
            onChange={handleNumberChange('spacing')}
            className="w-full border rounded px-2 py-1"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Padding (px)</label>
          <input
            type="number"
            min="0"
            value={config.padding}
            onChange={handleNumberChange('padding')}
            className="w-full border rounded px-2 py-1"
          />
        </div>
      </div>

      <h2 className="text-lg font-semibold mt-4">Canvas Settings</h2>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-sm font-medium mb-1">Background Color</label>
          <input
            type="color"
            value={config.backgroundColor}
            onChange={handleColorChange}
            className="w-full h-10 p-0 border rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Canvas Size</label>
          <select
            value={selectedSize}
            onChange={handleSizeSelect}
            className="w-full border rounded px-2 py-1"
          >
            {sizeOptions.map(opt => (
              <option key={opt.label} value={opt.label}>{opt.label}</option>
            ))}
          </select>
        </div>
        {selectedSize === 'Custom' && (
          <>
            <div>
              <label className="block text-sm font-medium mb-1">Width (px)</label>
              <input
                type="number"
                min="1"
                value={customSize.width}
                onChange={handleCustomSizeChange('width')}
                className="w-full border rounded px-2 py-1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Height (px)</label>
              <input
                type="number"
                min="1"
                value={customSize.height}
                onChange={handleCustomSizeChange('height')}
                className="w-full border rounded px-2 py-1"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default GridSettings;
