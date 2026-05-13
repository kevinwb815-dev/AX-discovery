import React from 'react';
import { Editable } from './Editable';
import { PageSection } from '../contexts/ContentContext';
import { Target, Zap, LayoutTemplate, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';
import { useContent } from '../contexts/ContentContext';
import { motion } from 'motion/react';

export function DynamicSection({ section }: { section: PageSection }) {
  const { isAdmin } = useAdmin();
  const { deleteSection, moveSectionUp, moveSectionDown } = useContent();

  const renderSection = () => {
    switch (section.type) {
      case 'FeatureGrid':
        return (
          <section className="relative z-10 py-24 px-6 border-t border-white/5 bg-[var(--color-navy)]">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <Editable id={`sec-${section.id}-title`} tagName="h2" initialHtml="새로운 핵심 기능" className="text-3xl md:text-5xl font-black mb-4" />
                <Editable id={`sec-${section.id}-desc`} tagName="p" initialHtml="이 섹션의 설명을 수정해주세요." className="text-gray-400 text-lg" />
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {[1, 2, 3].map((num) => (
                  <div key={num} className="glass-card p-8 rounded-2xl border border-white/5 text-center flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-[var(--color-navy)] border border-[var(--color-cyan-glow)] flex items-center justify-center text-[var(--color-cyan-glow)] shadow-[0_0_15px_rgba(0,240,255,0.2)] mb-6">
                      <LayoutTemplate size={20} />
                    </div>
                    <Editable id={`sec-${section.id}-feat-${num}-title`} tagName="h3" initialHtml={`특징 ${num}`} className="text-xl font-bold mb-3" />
                    <Editable id={`sec-${section.id}-feat-${num}-desc`} tagName="p" initialHtml={`여기에 새로운 기능을 설명하는 글을 적어보세요. 이 텍스트는 자유롭게 수정 가능합니다.`} className="text-gray-400" />
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'ContentSplit':
        return (
          <section className="relative z-10 py-24 px-6 border-t border-white/5 bg-[var(--color-navy-light)]">
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 items-center">
              <div className="w-full md:w-1/2">
                <div className="aspect-video bg-black/50 rounded-2xl border border-white/10 flex items-center justify-center text-gray-600">
                  <span className="text-sm">이미지 또는 영상 자리</span>
                </div>
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                <Editable id={`sec-${section.id}-split-title`} tagName="h2" initialHtml="콘텐츠 제목을 입력하세요" className="text-3xl md:text-4xl font-black" />
                <Editable id={`sec-${section.id}-split-desc`} tagName="p" initialHtml="상세한 설명을 입력하세요. 관리자 모드에서는 해당 텍스트를 더블클릭하여 편집할 수 있습니다." className="text-gray-400 text-lg leading-relaxed" />
              </div>
            </div>
          </section>
        );

      case 'BigCTA':
        return (
          <section className="relative z-10 py-24 px-6 border-t border-white/5 bg-gradient-to-b from-[var(--color-navy)] to-[#050b14]">
             <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#111827] to-[#0a0f1d] p-12 rounded-3xl border border-[var(--color-cyan-glow)]/30 text-center relative overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.1)]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[var(--color-neon-blue)] rounded-full blur-[80px] opacity-20 pointer-events-none"></div>
                <Editable id={`sec-${section.id}-cta-title`} tagName="h2" initialHtml="지금 바로 시작하시겠습니까?" className="text-4xl font-black mb-6 relative z-10 text-glow" />
                <Editable id={`sec-${section.id}-cta-desc`} tagName="p" initialHtml="간단한 클릭 한 번으로 여러분만의 섹션을 추가했습니다." className="text-xl text-gray-300 mb-8 relative z-10" />
                <button className="relative z-10 px-8 py-4 rounded-xl bg-white text-black font-bold text-lg hover:bg-gray-200 transition-colors">
                  <Editable id={`sec-${section.id}-cta-btn`} tagName="span" initialHtml="행동 유도 버튼" />
                </button>
             </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="relative group/section">
      {isAdmin && (
        <div className="absolute top-4 right-4 z-50 opacity-0 group-hover/section:opacity-100 transition-opacity flex gap-2">
           <div className="px-3 py-1.5 bg-black/80 rounded-lg text-xs text-[var(--color-cyan-glow)] border border-[var(--color-cyan-glow)]/30 font-medium whitespace-nowrap shadow-xl">
             {section.type} 영역
           </div>
           <button onClick={() => moveSectionUp(section.id)} className="p-1.5 bg-black/80 hover:bg-black text-white rounded-lg shadow-xl" title="위로 이동">
             <ArrowUp size={16} />
           </button>
           <button onClick={() => moveSectionDown(section.id)} className="p-1.5 bg-black/80 hover:bg-black text-white rounded-lg shadow-xl" title="아래로 이동">
             <ArrowDown size={16} />
           </button>
           <button
            onClick={() => {
              if (window.confirm('이 섹션을 삭제하시겠습니까?')) {
                deleteSection(section.id);
              }
            }}
            className="p-1.5 bg-red-600/90 hover:bg-red-500 text-white rounded-lg shadow-xl ml-2"
            title="섹션 전체 삭제"
          >
            <Trash2 size={16} />
          </button>
        </div>
      )}
      {renderSection()}
    </div>
  );
}
