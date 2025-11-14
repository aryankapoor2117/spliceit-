import { useCallback, useState } from 'react';

interface UploadStepProps {
  onImageSelected: (file: File) => void;
}

export function UploadStep({ onImageSelected }: UploadStepProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      onImageSelected(file);
    }
  }, [onImageSelected]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImageSelected(file);
    }
  }, [onImageSelected]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-light text-slate-900 mb-3">SpliceIt</h1>
        <p className="text-lg text-slate-600 font-light">Split bills, not friendships</p>
      </div>

      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`
          relative w-full max-w-lg rounded-3xl border-2 border-dashed
          transition-all duration-300 ease-out
          ${isDragging
            ? 'border-blue-500 bg-blue-50 scale-105'
            : 'border-slate-300 bg-white hover:border-slate-400'
          }
          p-16 cursor-pointer
        `}
      >
        <input
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />

        <div className="flex flex-col items-center text-center">
          <div className="mb-6">
            <svg
              className="w-20 h-20 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>

          <p className="text-xl text-slate-700 mb-2 font-light">
            Drop your receipt here
          </p>
          <p className="text-sm text-slate-500 font-light">
            or tap to browse
          </p>
        </div>
      </div>

      <p className="text-xs text-slate-400 mt-8 font-light max-w-md text-center">
        Your receipt is processed locally on your device. Nothing is uploaded to any server.
      </p>
    </div>
  );
}
