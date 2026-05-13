import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutTemplate, AlignVerticalSpaceAround, Crosshair, X } from 'lucide-react';
import { useContent, PageSection } from '../contexts/ContentContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const TEMPLATES: { type: PageSection['type']; title: string; desc: string; icon: React.ReactNode }[] = [
  {
    type: 'FeatureGrid',
    title: '특징 그리드 (3단)',
    desc: '3개의 주요 특징이나 장점을 나열하는 일반적인 설명 영역입니다.',
    icon: <LayoutTemplate size={32} />
  },
  {
    type: 'ContentSplit',
    title: '좌우 텍스트/이미지',
    desc: '좌측에는 이미지 뼈대, 우측에는 텍스트를 배치하여 상세 내용을 설명합니다.',
    icon: <AlignVerticalSpaceAround size={32} className="rotate-90" />
  },
  {
    type: 'BigCTA',
    title: '전환 유도 (CTA)',
    desc: '화면 중앙에 집중되는 강렬한 배너 형태로 클릭을 유도합니다.',
    icon: <Crosshair size={32} />
  }
];

export function SectionBuilderModal({ isOpen, onClose }: Props) {
  const { addSection } = useContent();

  const handleSelect = async (type: PageSection['type']) => {
    await addSection(type);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      >
        <motion.div 
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          className="bg-[var(--color-navy)] w-full max-w-4xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          <div className="p-6 border-b border-white/10 flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">디자인 템플릿 추가</h2>
              <p className="text-sm text-gray-400">코딩 없이 세련된 레이아웃의 섹션을 손쉽게 추가하세요.</p>
            </div>
            <button onClick={onClose} className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white">
              <X size={20} />
            </button>
          </div>

          <div className="p-8 overflow-y-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TEMPLATES.map((tmpl) => (
                <button
                  key={tmpl.type}
                  onClick={() => handleSelect(tmpl.type)}
                  className="text-left glass-card p-6 rounded-2xl hover:border-[var(--color-cyan-glow)] transition-all group flex flex-col h-full"
                >
                  <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-[var(--color-cyan-glow)]/10 group-hover:text-[var(--color-cyan-glow)] group-hover:border-[var(--color-cyan-glow)]/30 transition-all text-gray-400">
                    {tmpl.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{tmpl.title}</h3>
                  <p className="text-sm text-gray-400 mb-6 flex-1">{tmpl.desc}</p>
                  <div className="text-sm font-semibold text-[var(--color-cyan-glow)] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 mt-auto">
                    + 추가하기
                  </div>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
