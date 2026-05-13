import React, { useRef, useState } from 'react';
import { useAdmin } from '../contexts/AdminContext';
import { useContent } from '../contexts/ContentContext';
import { Image as ImageIcon, UploadCloud, Maximize, Minimize } from 'lucide-react';

export function EditableImage({ id, defaultSrc, className }: { id: string, defaultSrc?: string, className?: string }) {
  const { isAdmin } = useAdmin();
  const { blocks, updateBlock } = useContent();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const src = blocks[id] || defaultSrc;
  const imageScale = blocks[`${id}-scale`] || '100%';
  const objectFit = blocks[`${id}-fit`] || 'cover';

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('이미지 파일만 업로드 가능합니다.');
      return;
    }
    
    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (dataUrl.length > 1048000) {
        alert('이미지 크기가 1MB를 초과하여 저장할 수 없습니다. 용량을 줄이거나 외부 URL을 이용해주세요.');
        setIsUploading(false);
        return;
      }
      updateBlock(id, dataUrl);
      setIsUploading(false);
    };
    reader.onerror = () => {
      alert('이미지를 읽는 중 오류가 발생했습니다.');
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAdmin) setIsDragOver(true);
  };
  
  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    if (!isAdmin) return;
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChangeURL = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const newUrl = prompt('외부 이미지 URL을 사용할 경우 입력하세요:', src);
    if (newUrl !== null && newUrl.trim() !== '') {
      updateBlock(id, newUrl.trim());
    }
  };

  const toggleObjectFit = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    updateBlock(`${id}-fit`, objectFit === 'cover' ? 'contain' : 'cover');
  };

  const changeScale = (e: React.MouseEvent, delta: number) => {
    e.stopPropagation();
    e.preventDefault();
    const current = parseInt(imageScale) || 100;
    const next = Math.max(10, current + delta);
    updateBlock(`${id}-scale`, next + '%');
  };

  return (
    <div 
      className={`relative group/img overflow-hidden ${className} ${isDragOver ? 'ring-4 ring-[var(--color-neon-blue)] ring-inset shadow-[0_0_20px_rgba(0,240,255,0.5)]' : ''}`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <input 
        type="file" 
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
      />

      {src ? (
        <div className="w-full h-full flex items-center justify-center relative">
          <img 
            src={src} 
            alt="" 
            style={{ 
              objectFit: objectFit as any, 
              width: imageScale,
              height: imageScale,
              maxWidth: 'none',
              maxHeight: 'none'
            }} 
            className={`transition-all duration-300 ${isDragOver ? 'opacity-50 blur-sm scale-105' : ''}`} 
          />
        </div>
      ) : (
        <div className={`w-full h-full bg-gray-800/80 flex flex-col items-center justify-center text-gray-500 transition-all ${isDragOver ? 'bg-gray-800/90 text-white' : ''}`}>
           <ImageIcon size={48} className="mb-2 opacity-50" />
           {isAdmin && !isDragOver && <span className="text-xs font-medium text-white/50 px-4 text-center">클릭하거나 이미지를 드롭하세요</span>}
           {isAdmin && isDragOver && <span className="text-sm font-bold text-[var(--color-neon-blue)]">여기에 놓으세요!</span>}
        </div>
      )}
      
      {isAdmin && (
        <div
          className={`absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-white transition-all backdrop-blur-sm z-50 p-4 gap-2 ${!src ? (isDragOver ? 'opacity-0' : 'opacity-100') : 'opacity-0 group-hover/img:opacity-100'}`}
        >
          {isUploading ? (
            <div className="flex items-center gap-2 text-[var(--color-neon-blue)] font-bold">
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-b-transparent border-current"></div>
              업로드 중...
            </div>
          ) : (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  fileInputRef.current?.click();
                }}
                className="flex items-center gap-2 px-5 py-2.5 bg-[var(--color-neon-blue)] hover:bg-[var(--color-cyan-glow)] text-black rounded-lg font-bold transition-colors w-full justify-center max-w-[200px]"
              >
                 <UploadCloud size={18} /> {src ? '사진 변경' : '사진 업로드'}
              </button>
              
              <button
                onClick={handleChangeURL}
                className="text-xs text-gray-400 hover:text-white px-3 py-1.5 border border-white/10 hover:border-white/30 rounded transition-colors"
              >
                URL 직접 입력
              </button>

              {src && (
                 <div className="flex flex-col items-center mt-2 p-2 bg-black/50 rounded-xl border border-white/10 w-full max-w-[200px]">
                   <div className="text-[10px] text-gray-400 mb-2 uppercase tracking-widest font-bold">크기 조절 옵션</div>
                   <div className="flex gap-2 w-full">
                     <button onClick={toggleObjectFit} className="flex-1 px-2 py-1.5 bg-white/10 hover:bg-white/20 rounded text-xs transition-colors" title="채우기/여백">
                       {objectFit === 'cover' ? '여백 남기기' : '영역 채우기'}
                     </button>
                   </div>
                   <div className="flex gap-2 w-full mt-2 items-center justify-between">
                     <button onClick={(e) => changeScale(e, -10)} className="p-1.5 bg-white/10 hover:bg-white/20 rounded transition-colors"><Minimize size={14}/></button>
                     <span className="text-xs font-mono">{imageScale}</span>
                     <button onClick={(e) => changeScale(e, 10)} className="p-1.5 bg-white/10 hover:bg-white/20 rounded transition-colors"><Maximize size={14}/></button>
                   </div>
                 </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}