import React from 'react';
import { UploadedImage } from '../App';

interface Props {
  images: UploadedImage[];
  setImages: React.Dispatch<React.SetStateAction<UploadedImage[]>>;
}

const ImageUploader: React.FC<Props> = ({ images, setImages }) => {
  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newImages: UploadedImage[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const url = URL.createObjectURL(file);
      newImages.push({ file, url });
    }
    setImages(prev => [...prev, ...newImages]);
    // Reset the input value to allow re‑uploading the same file if desired
    e.target.value = '';
  };

  const removeImage = (url: string) => {
    setImages(prev => prev.filter(img => img.url !== url));
    // Revoke object URL to avoid memory leaks
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={handleFiles}
          className="block w-full text-sm text-gray-900 border border-gray-300 rounded cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
        />
      </div>
      {images.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {images.map(img => (
            <div key={img.url} className="relative group">
              <img src={img.url} alt="preview" className="object-cover w-full h-24 rounded" />
              <button
                type="button"
                onClick={() => removeImage(img.url)}
                className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 text-white"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
