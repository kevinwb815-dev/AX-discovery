import React, { useState, useEffect } from 'react';
import { Editable } from '../Editable';
import { EditableImage } from '../EditableImage';
import { useAdmin } from '../../contexts/AdminContext';
import { useContent } from '../../contexts/ContentContext';
import { Trash2, Plus } from 'lucide-react';

export function InstructorSection() {
  const { isAdmin } = useAdmin();
  const { blocks, updateBlock } = useContent();

  // Auto-delete empty leftover items based on user request ('너가 삭제까지 해줘')
  useEffect(() => {
    if (!isAdmin) return;
    
    // Slight delay to ensure blocks are loaded
    const timer = setTimeout(() => {
      Object.entries(blocks).forEach(([key, content]) => {
        if (key.startsWith('inst-') && content !== '__DELETED__') {
          const isEmpty = content.replace(/<[^>]*>?/gm, '').trim() === '';
          if (isEmpty) {
            updateBlock(key, '__DELETED__');
          }
        }
      });
    }, 2000);
    return () => clearTimeout(timer);
  }, [isAdmin, blocks, updateBlock]);

  const renderBulletList = (defaultItems: string[], prefix: string) => {
    // If we want infinite items, we can check how many items have been created.
    // For now, we support up to 20 items.
    const maxItems = 20;
    const itemsToRender = [];

    let hasEmpty = false;

    for (let idx = 0; idx < maxItems; idx++) {
      const id = `${prefix}-${idx}`;
      const defaultContent = defaultItems[idx] || '';
      
      const content = blocks[id] !== undefined ? blocks[id] : defaultContent;
      
      if (content === '__DELETED__') continue;

      const isEmpty = content.replace(/<[^>]*>?/gm, '').trim() === '';

      // If it's a default item that doesn't exist, and we have nothing, we stop adding empty ones unless admin
      if (!defaultItems[idx] && isEmpty && !isAdmin) continue;
      // If it's empty and not admin, hide it
      if (!isAdmin && isEmpty) continue;

      itemsToRender.push(
        <li key={idx} className={`flex gap-3 relative group transition-opacity ${isEmpty ? 'opacity-50' : 'opacity-100'}`}>
           <span className="text-[var(--color-cyan-glow)] mt-1 shrink-0">•</span>
           <Editable 
             id={id} 
             tagName="div" 
             className="flex-1 leading-relaxed" 
             initialHtml={defaultContent || '새로운 항목을 입력하세요'} 
             placeholder="텍스트를 입력하세요"
           />
           {isAdmin && (
             <button
               onClick={() => updateBlock(id, '__DELETED__')}
               className="absolute -left-8 top-1 opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-400 p-1 bg-black/50 rounded"
               title="기록 삭제"
             >
               <Trash2 size={16} />
             </button>
           )}
           {isAdmin && isEmpty && (
             <span className="absolute left-0 -top-5 text-[10px] text-gray-400 font-bold whitespace-nowrap bg-black/50 px-1 rounded pointer-events-none">
               빈 항목 (사용자에게는 보이지 않음)
             </span>
           )}
        </li>
      );
    }

    return (
      <>
        {itemsToRender}
        {isAdmin && (
          <button
            onClick={() => {
              // Find first empty slot or uncreated slot
              for (let i = 0; i < maxItems; i++) {
                const checkId = `${prefix}-${i}`;
                if (blocks[checkId] === '__DELETED__' || (blocks[checkId] === undefined && !defaultItems[i])) {
                  updateBlock(checkId, '새 항목을 수정해주세요');
                  break;
                }
              }
            }}
            className="flex items-center gap-2 text-sm text-[var(--color-cyan-glow)] hover:text-white mt-4 p-2 border border-[var(--color-cyan-glow)]/30 rounded-lg hover:bg-[var(--color-cyan-glow)]/10 transition-colors"
          >
            <Plus size={16} /> 항목 추가
          </button>
        )}
      </>
    );
  };

  return (
    <section className="relative z-10 py-24 px-6 border-y border-white/5 bg-black/40">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start gap-12">
        <div className="w-full md:w-1/3 flex flex-col items-center sticky top-24">
          <div className="w-48 h-48 md:w-full md:aspect-square rounded-3xl overflow-hidden relative border border-[var(--color-cyan-glow)]/30 shrink-0 bg-[#0a0f1d] shadow-[0_0_50px_rgba(0,240,255,0.1)] mb-6">
             <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1d] via-transparent to-transparent pointer-events-none z-10"></div>
             <EditableImage id="block-instructor-image" className="w-full h-full object-cover transition-all duration-300" />
          </div>
          <div className="text-center w-full">
             <Editable id="inst-name" tagName="h3" className="text-4xl font-black mb-2" initialHtml={`김홍태 <span class="text-2xl text-[var(--color-cyan-glow)] font-medium">강사</span>`} />
             <Editable id="inst-title" tagName="p" className="text-gray-400 font-medium" initialHtml="現) (주)더와이랩 대표이사" />
          </div>
        </div>

        <div className="w-full md:w-2/3 space-y-12">
          {/* 경력 */}
          <div>
            <div className="inline-block bg-[var(--color-neon-blue)]/20 px-6 py-2 rounded-full border border-[var(--color-neon-blue)]/30 mb-6">
              <Editable id="inst-exp-label" tagName="h4" className="text-lg font-bold text-[var(--color-neon-blue)]" initialHtml="경력" />
            </div>
            <ul className="space-y-3 text-gray-300">
              {renderBulletList([
                "現) (주)더와이랩 대표이사",
                "前) 삼성엔지니어링 인재개발팀",
                "前) 대우일렉트로닉스 신사업기획팀/인사기획팀",
                "前) 삼성전자 반도체총괄 설비구매팀",
                "學) 고려대학교 기술경영전문대학원 기술경영학 박사 수료",
                "學) 국민대학교 글로벌창업벤처대학원 창업학 석사",
                "學) 고려대학교 재료금속공학부 학사"
              ], 'inst-exp')}
            </ul>
          </div>

          {/* 저서/자격 */}
          <div>
            <div className="inline-block bg-[var(--color-neon-blue)]/20 px-6 py-2 rounded-full border border-[var(--color-neon-blue)]/30 mb-6">
              <Editable id="inst-cert-label" tagName="h4" className="text-lg font-bold text-[var(--color-neon-blue)]" initialHtml="저서/자격" />
            </div>
            <ul className="space-y-3 text-gray-300">
              {renderBulletList([
                "<strong class='text-[var(--color-cyan-glow)]'>AI전략기획 민간 자격증 개발기관 대표 (주무부처: 과학기술정보통신부, 2026-003156)</strong>",
                "Foster Innovation 과정 수료 (Columbia University)",
                "Introduction to Innovation 수료 (THE GEORGE WASHINGTON UNIVERSITY)",
                "The Experiential Classroom-Entrepreneurship Education 수료 (University of Florida)",
                "Planning the Entrepreneurial Venture 수료 (미국 KAFFMAN Foundation)"
              ], 'inst-cert')}
            </ul>
          </div>

          {/* 강의이력 */}
          <div>
            <div className="inline-block bg-[var(--color-neon-blue)]/20 px-6 py-2 rounded-full border border-[var(--color-neon-blue)]/30 mb-6">
              <Editable id="inst-lecture-label" tagName="h4" className="text-lg font-bold text-[var(--color-neon-blue)]" initialHtml="강의이력" />
            </div>
            <ul className="space-y-4 text-gray-300">
              {renderBulletList([
                "<strong>[삼성금융사(생명, 화재, 카드, 증권)]</strong> AI 전략과정 (4년 연속)",
                "<strong>[삼성 청년 SW·AI아카데미]</strong> AI 디자인씽킹 및 AI 아이디어해커톤 과정개발 / 사업 총괄 (6년 연속, 15기 운영, 누적 1만 명 참여)",
                "<strong>[CJ올리브네트웍스]</strong> AX Discovery (4차수) - AX전략 및 현업 AX과제 발굴 워크숍",
                "<strong>[한솔그룹]</strong> 핵심인재 대상 사내 MBA과정 중 AX경영 과목 교수",
                "<strong>[Microsoft]</strong> AI School 커리어 멘토링 사업 기획",
                "<strong>[멀티캠퍼스]</strong> AX워크숍 - AI도입에 따른 기존업무 프로세스 재정의 및 워킹 플로우 재설계 워크숍",
                "<strong>[원익그룹]</strong> 임원 후보자 대상 차세대 리더 액션러닝 (5개월) - AI 기술 확산에 따른 계열사 사업영역별 영향분석과 대응전략 수립 (부회장 보고)",
                "<strong>[IBK기업은행]</strong> DX기반 아이디어 발굴 워크숍",
                "<strong>[고려대학교], [스타일로프트글로벌]</strong> 등 AI 생산성 향상 교육 진행"
              ], 'inst-lecture')}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
