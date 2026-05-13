import React from 'react';
import { useContent } from '../contexts/ContentContext';
import { useAdmin } from '../contexts/AdminContext';
import { ArrowUp, ArrowDown, Eye, EyeOff, Trash2 } from 'lucide-react';

interface Props {
  id: string;
  children: React.ReactNode;
  label?: string;
  isDynamic?: boolean;
}

export function SectionWrapper({ id, children, label, isDynamic = false }: Props) {
  const { moveSectionUp, moveSectionDown, hiddenSections, toggleSectionVisibility, deleteSection } = useContent();
  const { isAdmin } = useAdmin();
  const isHidden = hiddenSections.includes(id);

  if (isHidden && !isAdmin) return null;

  return (
    <div className={`relative group/sec ${isHidden ? 'opacity-50 grayscale' : ''}`}>
      {isAdmin && (
        <div className="absolute top-4 right-4 z-[90] opacity-0 group-hover/sec:opacity-100 transition-opacity flex gap-2">
           <div className="px-3 py-1.5 bg-black/80 rounded-lg text-xs text-[var(--color-cyan-glow)] border border-[var(--color-cyan-glow)]/30 font-medium whitespace-nowrap shadow-xl">
             {label || id}
           </div>
           <button onClick={() => moveSectionUp(id)} className="p-1.5 bg-black/80 hover:bg-black text-white rounded-lg shadow-xl outline-none" title="위로 이동">
             <ArrowUp size={16} />
           </button>
           <button onClick={() => moveSectionDown(id)} className="p-1.5 bg-black/80 hover:bg-black text-white rounded-lg shadow-xl outline-none" title="아래로 이동">
             <ArrowDown size={16} />
           </button>
           <button onClick={() => toggleSectionVisibility(id)} className={`p-1.5 ${isHidden ? 'bg-green-600/90 hover:bg-green-500' : 'bg-gray-800/90 hover:bg-gray-700'} text-white rounded-lg shadow-xl outline-none`} title={isHidden ? '보이기' : '숨기기'}>
             {isHidden ? <Eye size={16} /> : <EyeOff size={16} />}
           </button>
           {isDynamic && (
             <button onClick={() => { if(window.confirm('이 섹션을 완전히 삭제하시겠습니까? (복구 불가)')) deleteSection(id); }} className="p-1.5 bg-red-900/90 hover:bg-red-700 text-white rounded-lg shadow-xl outline-none" title="섹션 삭제">
               <Trash2 size={16} />
             </button>
           )}
        </div>
      )}
      {children}
    </div>
  );
}
