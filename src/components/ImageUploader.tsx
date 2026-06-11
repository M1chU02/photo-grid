import React from "react";
import { UploadedImage } from "../App";

interface Props {
  images: UploadedImage[];
  setImages: React.Dispatch<React.SetStateAction<UploadedImage[]>>;
}

const ImageUploader: React.FC<Props> = ({ images, setImages }) => {
  // Handle file selection and add new images
  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    // Build a list of new images from the selected files
    const newImages: UploadedImage[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const url = URL.createObjectURL(file);
      newImages.push({ file, url });
    }
    // Combine with existing images and auto‑order alphabetically by file name
    setImages((prev) => {
      const combined = [...prev, ...newImages];
      combined.sort((a, b) => a.file.name.localeCompare(b.file.name));
      return combined;
    });
    // Reset the input value to allow re‑uploading the same file if desired
    e.target.value = "";
  };

  // Remove an image and revoke its object URL
  const removeImage = (url: string) => {
    setImages((prev) => prev.filter((img) => img.url !== url));
    URL.revokeObjectURL(url);
  };

  // Duplicate an existing image (creates a new object URL for the same file)
  const duplicateImage = (index: number) => {
    setImages((prev) => {
      const orig = prev[index];
      if (!orig) return prev;
      const dupUrl = URL.createObjectURL(orig.file);
      const dup: UploadedImage = { file: orig.file, url: dupUrl };
      // Insert duplicate right after the original
      const next = [...prev];
      next.splice(index + 1, 0, dup);
      return next;
    });
  };

  // Move an image one position to the left (decrease index)
  const moveLeft = (index: number) => {
    if (index <= 0) return;
    setImages((prev) => {
      const next = [...prev];
      [next[index - 1], next[index]] = [next[index], next[index - 1]];
      return next;
    });
  };

  // Move an image one position to the right (increase index)
  const moveRight = (index: number) => {
    setImages((prev) => {
      if (index >= prev.length - 1) return prev;
      const next = [...prev];
      [next[index], next[index + 1]] = [next[index + 1], next[index]];
      return next;
    });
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
          {images.map((img, idx) => (
            <div key={`${img.url}-${idx}`} className="relative">
              <img
                src={img.url}
                alt="preview"
                className="object-cover w-full h-24 rounded"
              />
              {/* Controls for duplicate, reordering, and removal */}
              <div className="flex justify-center mt-1 space-x-1">
                <button
                  type="button"
                  onClick={() => duplicateImage(idx)}
                  className="text-xs bg-gray-200 hover:bg-gray-300 text-gray-800 px-1 py-0.5 rounded">
                  ⧉
                </button>
                <button
                  type="button"
                  onClick={() => moveLeft(idx)}
                  disabled={idx === 0}
                  className="text-xs bg-gray-200 hover:bg-gray-300 text-gray-800 px-1 py-0.5 rounded disabled:opacity-50">
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => moveRight(idx)}
                  disabled={idx === images.length - 1}
                  className="text-xs bg-gray-200 hover:bg-gray-300 text-gray-800 px-1 py-0.5 rounded disabled:opacity-50">
                  →
                </button>
                <button
                  type="button"
                  onClick={() => removeImage(img.url)}
                  className="text-xs bg-red-100 hover:bg-red-200 text-red-600 px-1 py-0.5 rounded">
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
