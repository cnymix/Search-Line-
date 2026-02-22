import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';
import { cn } from '../utils';

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  onClear: () => void;
}

export const FileUploader: React.FC<FileUploaderProps> = ({ onFileSelect, selectedFile, onClear }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        onFileSelect(file);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  if (selectedFile) {
    return (
      <div className="relative w-full max-w-xl mx-auto group">
        <div className="overflow-hidden rounded-2xl border border-black/5 shadow-md bg-white">
          <img
            src={URL.createObjectURL(selectedFile)}
            alt="Preview"
            className="w-full h-64 object-cover"
          />
          <div className="p-4 flex items-center justify-between bg-white">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                <ImageIcon size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-zinc-900 truncate max-w-[200px]">
                  {selectedFile.name}
                </span>
                <span className="text-xs text-zinc-500">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </span>
              </div>
            </div>
            <button
              onClick={onClear}
              className="p-2 hover:bg-zinc-100 rounded-full transition-colors text-zinc-400 hover:text-zinc-600"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={triggerFileInput}
      className={cn(
        "w-full max-w-xl mx-auto h-64 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-4 cursor-pointer transition-all duration-200",
        isDragging
          ? "border-emerald-500 bg-emerald-50/50"
          : "border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50/50"
      )}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      <div className={cn(
        "p-4 rounded-full transition-colors",
        isDragging ? "bg-emerald-100 text-emerald-600" : "bg-zinc-100 text-zinc-400"
      )}>
        <Upload size={32} />
      </div>
      <div className="text-center">
        <p className="text-zinc-900 font-medium">Clique ou arraste uma imagem</p>
        <p className="text-zinc-500 text-sm mt-1">PNG, JPG ou WEBP até 10MB</p>
      </div>
    </div>
  );
};
