import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ShieldCheck, Zap, Users, BrainCircuit, LineChart, FileTerminal, Target, Lock, Plus } from 'lucide-react';
import { Editable } from './components/Editable';
import { EditableImage } from './components/EditableImage';
import { Counter } from './components/Counter';
import { AccordionItem } from './components/Accordion';
import { useAdmin } from './contexts/AdminContext';
import { useContent } from './contexts/ContentContext';
import { DynamicSection } from './components/DynamicSection';
import { SectionBuilderModal } from './components/SectionBuilderModal';
import { CurriculumSection } from './components/sections/CurriculumSection';
import { FeaturesSection } from './components/sections/FeaturesSection';
import { OutcomesSection } from './components/sections/OutcomesSection';
import { InstructorSection } from './components/sections/InstructorSection';
import { DigitalBadgeSection } from './components/sections/DigitalBadgeSection';
import { SectionWrapper } from './components/SectionWrapper';

const DEFAULT_FAQS = [
  {
    q: "Q. 자격시험은 어떻게 진행되나요?",
    a: "A. 시험은 2일차 17시~18시(1H)에 진행됩니다. 수강생이 개별 지참한 노트북을 활용하여 온라인으로 실시되며, 총 60분 동안 객관식 50문항을 풀이하게 됩니다."
  },
  {
    q: "Q. 교육 및 시험 참석 시 준비물이 있나요?",
    a: "A. 원활한 실습 및 온라인 시험 응시를 위해 개인 노트북을 반드시 지참하셔야 합니다. 또한, 응시자 본인 확인을 위한 신분증도 꼭 챙겨주시기 바랍니다."
  },
  {
    q: "Q. 점심 식사 및 주차는 지원되나요?",
    a: "A. 점심 식사는 별도로 제공되지 않습니다. 주차의 경우 건물 내 유료 주차장(30분당 1,500원)을 이용하실 수 있으나, 주차 비용이 발생하고 공간이 협소할 수 있으므로 가급적 대중교통 이용을 적극 권장해 드립니다."
  },
  {
    q: "Q. 1급과 2급 자격증의 차이는 무엇인가요?",
    a: "A. 2급 (실무자 과정): 실무 단위의 워크플로우를 구조화하고, AI 도구를 활용해 실제 업무 효율화를 실행할 수 있는 능력을 검정합니다.\n\n1급 (최고 전문가 과정): 2급 취득 후 응시 가능합니다. 전사적 차원의 AX(AI 전환) 마스터플랜을 수립하고, AI 프로젝트를 총괄(PM)할 수 있는 최고 전문가 수준의 역량을 검정합니다."
  },
  {
    q: "Q. 시험 중 부정행위 적발 시 어떤 불이익이 있나요?",
    a: "A. 시험 중 부정행위가 적발될 경우, 해당 검정은 즉시 중지 및 무효 처리됩니다. 아울러 적발된 시점으로부터 향후 3년간 본 자격검정 시험에 대한 응시 자격이 엄격히 정지됩니다."
  },
  {
    q: "Q. 기타 문의 사항은 어디로 연락하면 되나요?",
    a: "A. 이메일(k0ng815@naver.com)로 문의 내용을 남겨주시면 담당자가 확인 후, 영업일 기준 1~2일 내로 상세히 답변해 드리겠습니다."
  }
];

export default function App() {
  const { faqs, addFaq, deleteFAQ, sections, blocks, updateBlock, layoutOrder } = useContent();
  const { isAdmin, login, logout } = useAdmin();
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);

  const displayFaqs = faqs.length > 0 ? faqs : DEFAULT_FAQS.map((f, i) => ({ id: `default-${i}`, ...f }));

  const RENDERERS: Record<string, React.ReactNode> = {
    'hero': (
      <SectionWrapper id="hero" key="hero" label="메인 배너">
        <section className="relative z-10 pt-32 pb-24 md:pt-48 md:pb-32 px-6 overflow-hidden flex flex-col items-center text-center">
        {/* Glow orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-neon-blue)] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-[var(--color-cyan-glow)]/30 text-[var(--color-cyan-glow)] text-sm font-semibold tracking-wide mb-8 box-glow">
            <Zap size={16} className="text-[var(--color-cyan-glow)]" />
            <Editable id="block-1" initialHtml="단 12명 소수정예. 대한민국 최초 실무 직결형 AX 전략기획 1기." />
          </div>

          <Editable id="block-2" 
            tagName="h1"
            initialHtml="AI 도구만 배우다 끝날 것인가, <br/>비즈니스를 혁신할 것인가?"
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.2] md:leading-[1.1] mb-8 text-glow-blue"
          />

          <Editable id="block-3" 
            tagName="p"
            initialHtml="지금 당장 당신의 업무를 10배 빠르게 만들지 못한다면, <br class='hidden md:block'/> 그 AI 교육은 실패한 것입니다."
            className="text-lg sm:text-xl md:text-2xl text-gray-400 font-medium tracking-tight mb-12 max-w-2xl mx-auto px-4"
          />

          <div className="mt-4 flex flex-col md:flex-row gap-4 items-center justify-center relative w-full max-w-4xl mx-auto">
            {isAdmin && (
              <button 
                onClick={(e) => {
                  const url = prompt("버튼 클릭 시 이동할 외부 URL을 입력하세요.", blocks['global-cta-link'] || '#register');
                  if (url !== null) updateBlock('global-cta-link', url);
                }}
                className="absolute -top-12 right-0 md:right-1/2 md:translate-x-1/2 z-50 text-xs px-3 py-1.5 bg-black border border-[var(--color-cyan-glow)] text-[var(--color-cyan-glow)] rounded-full shadow-[0_0_10px_rgba(0,240,255,0.3)] hover:bg-[var(--color-cyan-glow)] hover:text-black transition-all"
              >
                🔗 1기 & 2기 접속 링크 설정 (공통)
              </button>
            )}
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative inline-block w-full md:w-auto"
            >
              <a href={blocks['global-cta-link'] || '#register'} onClick={(e) => isAdmin && e.preventDefault()} className="inline-flex flex-col items-center justify-center p-[2px] rounded-xl bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-cyan-glow)] group w-full md:w-auto shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                <span className="flex flex-col items-center justify-center px-8 py-4 bg-[var(--color-navy)] rounded-[10px] group-hover:bg-opacity-0 transition-all duration-300 w-full">
                  <span className="text-xl font-bold text-white mb-1 group-hover:text-black transition-colors flex items-center gap-2">
                    <Editable id="block-cta-hero-btn" tagName="span" initialHtml="AX 전략기획 전문가 2급 자격증 과정 1기" /> <ChevronRight size={20} />
                  </span>
                  <Editable id="block-cta-hero-desc" tagName="span" className="text-xs text-gray-400 group-hover:text-gray-800 transition-colors" initialHtml="모집 마감: 6/12(금) | 교육 일정: 6/20(토) - 6/21(일)" />
                </span>
              </a>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative inline-block w-full md:w-auto"
            >
              <a href={blocks['global-cta-link'] || '#register'} onClick={(e) => isAdmin && e.preventDefault()} className="inline-flex flex-col items-center justify-center p-[2px] rounded-xl bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-cyan-glow)] group w-full md:w-auto shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                <span className="flex flex-col items-center justify-center px-8 py-4 bg-[var(--color-navy)] rounded-[10px] group-hover:bg-opacity-0 transition-all duration-300 w-full">
                  <span className="text-xl font-bold text-white mb-1 group-hover:text-black transition-colors flex items-center gap-2">
                    <Editable id="block-cta-hero-btn-2" tagName="span" initialHtml="AX 전략기획 전문가 2급 자격증 과정 2기" /> <ChevronRight size={20} />
                  </span>
                  <Editable id="block-cta-hero-desc-2" tagName="span" className="text-xs text-gray-400 group-hover:text-gray-800 transition-colors" initialHtml="모집 마감 : 7/10(금) | 교육 일정 : 7/18(토)- 7/19(일)" />
                </span>
              </a>
            </motion.div>
          </div>
        </motion.div>
      </section>
      </SectionWrapper>
    ),
    'reality': (
      <SectionWrapper id="reality" key="reality" label="현실 점검">
        <section className="relative z-10 py-24 px-6 bg-[var(--color-deep-gray)]/50 backdrop-blur-xl border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Editable id="block-4" 
              tagName="h2"
              initialHtml='"기존의 뻔한 자격증, 실무에서 한 번이라도 써본 적 있습니까?"'
              className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight mb-6"
            />
            <Editable id="block-5" 
              tagName="p"
              initialHtml="단순한 프롬프트 작성법이나 툴 사용법을 가르치는 학원식 교육이 아닙니다.<br/>우리는 기술이 아닌, 현업 담당자의 <strong>진짜 페인포인트(Pain-point)</strong>에서 출발합니다."
              className="text-base sm:text-lg text-gray-400"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-2xl relative overflow-hidden group border-white/5"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500/50"></div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-red-500/10 rounded-lg text-red-400"><FileTerminal size={24} /></div>
                <h3 className="text-2xl font-bold text-gray-300">Before</h3>
              </div>
              <Editable id="block-6" tagName="p" className="text-lg text-gray-400 leading-relaxed" initialHtml="막연한 AI 도입,<br/>늘어나는 도구 구독료,<br/>변하지 않는 업무 프로세스." />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-2xl relative overflow-hidden group border-[var(--color-cyan-glow)]/30 box-glow"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-[var(--color-cyan-glow)]"></div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-[var(--color-cyan-glow)]/10 rounded-lg text-[var(--color-cyan-glow)]"><BrainCircuit size={24} /></div>
                <h3 className="text-2xl font-bold text-white text-glow">After <span className="text-[var(--color-cyan-glow)] text-sm ml-2">AX Discovery</span></h3>
              </div>
              <Editable id="block-7" tagName="p" className="text-lg font-medium leading-relaxed" initialHtml="업무 구조 해체,<br/>AI 전환 가능성 진단,<br/>인간-AI 협업 워크플로우 완벽 재설계." />
            </motion.div>
          </div>
        </div>
      </section>
      </SectionWrapper>
    ),
    'impact': (
      <SectionWrapper id="impact" key="impact" label="수강 후기">
        <section className="relative z-10 py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <Editable id="block-8" tagName="h2" className="text-4xl md:text-5xl font-black mb-6 text-glow" initialHtml="주요 대기업 및 공공기관<br/>현업 구성원이 이미 검증했습니다." />
            <Editable id="block-9" tagName="p" className="text-xl text-gray-400" initialHtml="실제 참여자들이 본인의 업무에서 도출한 정량적 기대효과입니다." />
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-16">
            {[
              { title: "현황 조사·진단 보고 자동화", hours: 7680, money: 5.76 },
              { title: "견적·예산 산출 자동화", hours: 8000, money: 4.6 },
              { title: "운영관리·리스크 모니터링", hours: 9800, money: 4.9 }
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card p-8 rounded-2xl relative"
              >
                <Editable id={`block-10-${idx}`} tagName="h4" className="text-gray-400 font-medium mb-8 min-h-[3rem]" initialHtml={stat.title} />
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">연간 절감 시간</div>
                    <div className="text-3xl font-bold font-mono text-white flex items-baseline gap-1">
                      <Counter from={0} to={stat.hours} format={(v) => Math.round(v).toLocaleString()} />
                      <span className="text-lg text-[var(--color-cyan-glow)]">시간</span>
                    </div>
                  </div>
                  <div className="w-full h-[1px] bg-white/10"></div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">비용 절감</div>
                    <div className="text-3xl font-bold font-mono text-white flex items-baseline gap-1">
                      <Counter from={0} to={stat.money} duration={3} format={(v) => v.toFixed(2)} />
                      <span className="text-lg text-[var(--color-cyan-glow)]">억 원</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "워킹 플로우와 일하는 방식 자체를 다시 정의했습니다. 작은 Task부터 시작해 업무 효율화를 이어갈 수 있는 가능성을 확인했습니다.",
              "막연했던 AI 활용을 실행 가능한 AX로 구체화했습니다.",
              "생산성을 높이고 원가를 절감할 수 있었습니다."
            ].map((quote, idx) => (
              <div key={idx} className="glass-panel p-6 rounded-xl border-l-4 border-[var(--color-neon-blue)]">
                <Editable id={`block-11-${idx}`} tagName="p" className="text-gray-300 italic" initialHtml={`"${quote}"`} />
              </div>
            ))}
          </div>
        </div>
      </section>
      </SectionWrapper>
    ),
    'features': <SectionWrapper id="features" key="features" label="특장점"><FeaturesSection /></SectionWrapper>,
    'outcomes': <SectionWrapper id="outcomes" key="outcomes" label="과정 기대효과"><OutcomesSection /></SectionWrapper>,
    'curriculum': <SectionWrapper id="curriculum" key="curriculum" label="커리큘럼"><CurriculumSection /></SectionWrapper>,
    'digital-badge': <SectionWrapper id="digital-badge" key="digital-badge" label="디지털 배지"><DigitalBadgeSection /></SectionWrapper>,
    'certification': (
      <SectionWrapper id="certification" key="certification" label="자격증 안내">
        <section className="relative z-10 py-32 px-6">
        <div className="max-w-6xl mx-auto bg-gradient-to-br from-[var(--color-deep-gray)] to-[#070b14] rounded-3xl p-10 md:p-16 border border-white/10 shadow-2xl relative overflow-hidden flex flex-col">
          {/* Subtle bg glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-neon-blue)] rounded-full blur-[120px] opacity-20 pointer-events-none"></div>

          <div className="w-full">
            <Editable id="block-15" tagName="h2" className="text-3xl md:text-5xl font-black mb-4 leading-tight text-glow" initialHtml="국내 유일, 비즈니스 성과 창출을 위한<br/>AX 전략기획 전문가 2급" />
            <Editable id="block-16" tagName="p" className="text-gray-400 mb-8" initialHtml="과학기술정보통신부 정식 등록 민간자격 (등록번호: 2026-003156)" />
            
            <div className="space-y-6">
              <div className="glass-panel p-5 rounded-xl border-l-[3px] border-green-500/50">
                <Editable id="block-17" tagName="h4" className="font-bold text-green-400 mb-2" initialHtml="[수강생 편의 극대화]" />
                <Editable id="block-18" tagName="p" className="text-sm text-gray-300" initialHtml="종이 시험지 없이, 2일차 교육 종료 후 개인 노트북을 활용한 '온라인 자격시험'으로 즉시 진행됩니다. (60분 / 50문항)" />
              </div>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 glass-card p-4 rounded-xl">
                  <div className="text-xs text-gray-500 mb-1">합격 기준</div>
                  <Editable id="block-19" tagName="div" className="font-semibold" initialHtml="100점 만점 기준 60점 이상" />
                </div>
                <div className="flex-1 glass-card p-4 rounded-xl">
                  <div className="text-xs text-gray-500 mb-1">자격 증명</div>
                  <Editable id="block-20" tagName="div" className="font-semibold" initialHtml="수강률 80% 이상 달성 시 수료증 별도 발급" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </SectionWrapper>
    ),
    'instructor': <SectionWrapper id="instructor" key="instructor" label="강사 소개"><InstructorSection /></SectionWrapper>,
    'logistics': (
      <SectionWrapper id="logistics" key="logistics" label="결제/신청 배너">
        <section id="register" className="relative z-10 py-16 md:py-20 px-6 scroll-mt-24 md:scroll-mt-32">
        <div className="max-w-4xl mx-auto flex flex-col gap-6 md:gap-8">
          <div className="bg-gradient-to-b from-[#111827] to-[#050b14] p-1 rounded-3xl shadow-[0_0_80px_rgba(0,112,243,0.15)] relative overflow-hidden">
            <div className="bg-[#0a0f1d] rounded-[22px] p-6 md:p-10 border border-white/5 relative z-10 h-full flex flex-col">
            {/* Urgency glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-neon-blue)] opacity-10 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="flex flex-col md:flex-row gap-12 flex-1">
              <div className="flex-1 flex flex-col">
                <Editable id="block-25" tagName="h3" className="text-2xl font-bold mb-6 text-glow" initialHtml="1기 (선착순 마감)" />
                <div className="glass-card bg-[var(--color-neon-blue)]/5 border-[var(--color-neon-blue)]/20 p-5 md:p-6 rounded-2xl mb-6 md:mb-8 flex-1">
                  <Editable id="block-26-v2" tagName="div" className="text-gray-400 line-through mb-1" initialHtml="정가: 1,600,000원<br/><span class='text-xs md:text-sm'>(수강료 150만 원 + 응시료 10만 원)</span>" />
                  <style>{`#block-27-v4, #block-27-v4 * { color: white !important; }`}</style>
                  <Editable id="block-27-v4" tagName="div" className="text-2xl md:text-3xl font-black !text-white" initialHtml="1기 특별 할인가:<br/>1,000,000원 (vat 포함)" />
                </div>
                
                <div className="relative mt-auto">
                  {isAdmin && (
                    <button 
                      onClick={(e) => {
                        const url = prompt("버튼 클릭 시 이동할 외부 URL을 입력하세요.", blocks['global-cta-link-1'] || '#register');
                        if (url !== null) updateBlock('global-cta-link-1', url);
                      }}
                      className="absolute -top-10 right-0 z-50 text-xs px-3 py-1.5 bg-black border border-[var(--color-cyan-glow)] text-[var(--color-cyan-glow)] rounded-full shadow-[0_0_10px_rgba(0,240,255,0.3)] hover:bg-[var(--color-cyan-glow)] hover:text-black transition-all"
                    >
                      🔗 1기 접속 링크 설정
                    </button>
                  )}
                  <a href={blocks['global-cta-link-1'] || '#register'} onClick={(e) => isAdmin && e.preventDefault()} className="block text-center w-full py-5 rounded-xl bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-cyan-glow)] text-black font-black text-xl hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all transform hover:-translate-y-1">
                    <Editable id="block-cta-footer-btn-1" tagName="span" initialHtml="1기 수강 신청" />
                  </a>
                </div>
              </div>

              <div className="flex-1 space-y-4 text-gray-300 self-center">
                <div className="flex gap-4 border-b border-white/10 pb-4">
                  <div className="w-24 text-gray-500 font-medium shrink-0">모집 인원</div>
                  <Editable id="block-28" tagName="div" className="flex-1 font-semibold text-white" initialHtml="선착순 마감" />
                </div>
                <div className="flex gap-4 border-b border-white/10 pb-4">
                  <div className="w-24 text-gray-500 font-medium shrink-0">모집 기한</div>
                  <Editable id="block-29" tagName="div" className="flex-1" initialHtml="5/13(수) ~ 6/12(금)" />
                </div>
                <div className="flex gap-4 border-b border-white/10 pb-4">
                  <div className="w-24 text-gray-500 font-medium shrink-0">교육 일정</div>
                  <Editable id="block-30" tagName="div" className="flex-1" initialHtml="6/20(토) ~ 6/21(일) 10:00~18:00<br/><span class='text-sm text-gray-400'>(13H 교육 + 1H 온라인 자격시험)</span>" />
                </div>
                <div className="flex gap-4 border-b border-white/10 pb-4">
                  <div className="w-24 text-gray-500 font-medium shrink-0">교육 장소</div>
                  <Editable id="block-31" tagName="div" className="flex-1" initialHtml="더와이랩 1004호 (100% 오프라인)" />
                </div>
                <div className="flex gap-4 rounded-xl">
                  <div className="w-24 text-gray-500 font-medium shrink-0">결과 발표</div>
                  <Editable id="block-32" tagName="div" className="flex-1" initialHtml="7/6(월) ~ 7/10(금)<br/>더와이랩 홈페이지 확인 가능" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-b from-[#111827] to-[#050b14] p-1 rounded-3xl shadow-[0_0_80px_rgba(0,112,243,0.15)] relative overflow-hidden">
            <div className="bg-[#0a0f1d] rounded-[22px] p-6 md:p-10 border border-white/5 relative z-10 h-full flex flex-col">
              {/* Urgency glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-neon-blue)] opacity-10 blur-[100px] rounded-full pointer-events-none"></div>

              <div className="flex flex-col md:flex-row gap-12 flex-1">
                <div className="flex-1 flex flex-col">
                  <Editable id="block-25-2" tagName="h3" className="text-2xl font-bold mb-6 text-glow" initialHtml="2기 한정 혜택" />
                  <div className="glass-card bg-[var(--color-neon-blue)]/5 border-[var(--color-neon-blue)]/20 p-5 md:p-6 rounded-2xl mb-6 md:mb-8 flex-1">
                    <Editable id="block-26-2-v2" tagName="div" className="text-gray-400 line-through mb-1" initialHtml="정가: 1,600,000원<br/><span class='text-xs md:text-sm'>(수강료 150만 원 + 응시료 10만 원)</span>" />
                    <style>{`#block-27-2-v4, #block-27-2-v4 * { color: white !important; }`}</style>
                    <Editable id="block-27-2-v4" tagName="div" className="text-2xl md:text-3xl font-black !text-white" initialHtml="2기 특별 할인가:<br/>1,000,000원 (vat 포함)" />
                  </div>
                  
                  <div className="relative mt-auto">
                    {isAdmin && (
                      <button 
                        onClick={(e) => {
                          const url = prompt("버튼 클릭 시 이동할 외부 URL을 입력하세요.", blocks['global-cta-link-2'] || '#register');
                          if (url !== null) updateBlock('global-cta-link-2', url);
                        }}
                        className="absolute -top-10 right-0 z-50 text-xs px-3 py-1.5 bg-black border border-[var(--color-cyan-glow)] text-[var(--color-cyan-glow)] rounded-full shadow-[0_0_10px_rgba(0,240,255,0.3)] hover:bg-[var(--color-cyan-glow)] hover:text-black transition-all"
                      >
                        🔗 2기 접속 링크 설정
                      </button>
                    )}
                    <a href={blocks['global-cta-link-2'] || '#register'} onClick={(e) => isAdmin && e.preventDefault()} className="block text-center w-full py-5 rounded-xl bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-cyan-glow)] text-black font-black text-xl hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all transform hover:-translate-y-1">
                      <Editable id="block-cta-footer-btn-2" tagName="span" initialHtml="2기 수강 신청" />
                    </a>
                  </div>
                </div>

                <div className="flex-1 space-y-4 text-gray-300 self-center">
                  <div className="flex gap-4 border-b border-white/10 pb-4">
                    <div className="w-24 text-gray-500 font-medium shrink-0">모집 인원</div>
                    <Editable id="block-28-2" tagName="div" className="flex-1 font-semibold text-white" initialHtml="선착순 마감" />
                  </div>
                  <div className="flex gap-4 border-b border-white/10 pb-4">
                    <div className="w-24 text-gray-500 font-medium shrink-0">모집 기한</div>
                    <Editable id="block-29-2" tagName="div" className="flex-1" initialHtml="~ 7/10(금)" />
                  </div>
                  <div className="flex gap-4 border-b border-white/10 pb-4">
                    <div className="w-24 text-gray-500 font-medium shrink-0">교육 일정</div>
                    <Editable id="block-30-2" tagName="div" className="flex-1" initialHtml="7/18(토) ~ 7/19(일) 10:00~18:00<br/><span class='text-sm text-gray-400'>(13H 교육 + 1H 온라인 자격시험)</span>" />
                  </div>
                  <div className="flex gap-4 border-b border-white/10 pb-4">
                    <div className="w-24 text-gray-500 font-medium shrink-0">교육 장소</div>
                    <Editable id="block-31-2" tagName="div" className="flex-1" initialHtml="더와이랩 1004호 (100% 오프라인)" />
                  </div>
                  <div className="flex gap-4 rounded-xl">
                    <div className="w-24 text-gray-500 font-medium shrink-0">결과 발표</div>
                    <Editable id="block-32-2" tagName="div" className="flex-1" initialHtml="7/27(월) ~ 7/31(금)<br/>더와이랩 홈페이지 확인 가능" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>
      </SectionWrapper>
    ),
    'faq': (
      <SectionWrapper id="faq" key="faq" label="FAQ (자주 묻는 질문)">
        <section className="relative z-10 py-24 px-6 bg-[var(--color-navy-light)]">
        <div className="max-w-3xl mx-auto">
          <Editable id="block-33" tagName="h2" className="text-3xl md:text-4xl font-black mb-12 text-center" initialHtml="Frequently Asked Questions" />
          
          <div>
            {displayFaqs.map((faq, index) => (
              <AccordionItem key={faq.id} id={faq.id} initialQuestion={faq.q} initialAnswer={faq.a} />
            ))}
          </div>

          {isAdmin && (
            <div className="text-center mt-8 flex justify-center gap-4">
              <button 
                onClick={addFaq}
                className="text-sm px-4 py-2 rounded border border-white/20 text-gray-400 hover:text-white hover:border-white/50 transition-colors"
              >
                + 관리자: FAQ 추가하기
              </button>
              <button 
                onClick={async () => {
                  if (!confirm('기존 FAQ가 모두 삭제되고 기본 세팅으로 덮어씁니다. 계속하시겠습니까?')) return;
                  const { collection, getDocs, deleteDoc, doc, addDoc, getFirestore } = await import('firebase/firestore');
                  const db = getFirestore();
                  const snap = await getDocs(collection(db, 'faqs'));
                  for (const d of snap.docs) {
                    await deleteDoc(doc(db, 'faqs', d.id));
                  }
                  let order = 0;
                  for (const f of DEFAULT_FAQS) {
                    await addDoc(collection(db, 'faqs'), {
                      ...f, order: order++, isDeleted: false, updatedAt: new Date().toISOString()
                    });
                  }
                  alert('복원되었습니다. 페이지를 새로고침 해주세요.');
                }}
                className="text-sm px-4 py-2 rounded border border-blue-500/50 bg-blue-500/10 text-blue-400 hover:text-blue-300 hover:bg-blue-500/20 transition-colors"
              >
                기본 FAQ 복원
              </button>
            </div>
          )}
        </div>
      </section>
      </SectionWrapper>
    )
  };

  const DEFAULT_LAYOUT = ['hero', 'features', 'reality', 'outcomes', 'curriculum', 'digital-badge', 'certification', 'instructor', 'impact', 'logistics', 'faq'];

  let activeOrder = layoutOrder.length > 0 ? [...layoutOrder] : [...DEFAULT_LAYOUT];
  
  // Force insert digital-badge if it's missing from a saved layoutOrder
  if (layoutOrder.length > 0 && !activeOrder.includes('digital-badge')) {
      const idx = activeOrder.indexOf('curriculum');
      if (idx !== -1) activeOrder.splice(idx + 1, 0, 'digital-badge');
      else activeOrder.push('digital-badge');
  }

  const allIds = new Set(activeOrder);
  // Ensure new static sections added later (like 'faq') aren't hidden forever if layoutOrder was saved previously
  DEFAULT_LAYOUT.forEach(id => allIds.add(id));
  sections.forEach(sec => allIds.add(sec.id));

  return (
    <div className="min-h-screen bg-[var(--color-navy)] text-white font-sans selection:bg-cyan-900/50 flex flex-col">
      <div className="fixed inset-0 z-0 pointer-events-none bg-grid opacity-30"></div>
      <div className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-b from-[var(--color-navy)] via-transparent to-[var(--color-navy)] opacity-90"></div>

      <div className="flex-1 flex flex-col relative z-10">
        {Array.from(allIds).map(id => {
          if (RENDERERS[id]) return RENDERERS[id];
          const dynamicSec = sections.find(s => s.id === id);
          if (dynamicSec) {
            return (
              <SectionWrapper id={id} key={id} label={`${dynamicSec.type} (동적)`} isDynamic={true}>
                <DynamicSection section={dynamicSec} />
              </SectionWrapper>
            );
          }
          return null;
        })}
      </div>
      
      {/* --- Admin Section Add Button --- */}
      {isAdmin && (
        <div className="relative z-10 py-12 px-6 flex justify-center bg-black/20 border-y border-[var(--color-cyan-glow)]/10">
          <button 
            onClick={() => setIsBuilderOpen(true)}
            className="flex flex-col items-center gap-3 p-8 border-2 border-dashed border-[var(--color-cyan-glow)]/30 rounded-2xl text-gray-400 hover:text-[var(--color-cyan-glow)] hover:border-[var(--color-cyan-glow)] hover:bg-[var(--color-cyan-glow)]/5 transition-all group w-full max-w-4xl"
          >
            <div className="w-12 h-12 rounded-full bg-white/5 border border-inherit flex items-center justify-center group-hover:bg-[var(--color-cyan-glow)]/10 group-hover:scale-110 transition-transform">
              <Plus size={24} />
            </div>
            <span className="font-bold">새로운 섹션 추가하기 (템플릿 기반 디자인)</span>
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className="relative z-10 py-8 text-center text-gray-600 text-sm border-t border-white/5">
        <Editable id="block-34" tagName="p" initialHtml="© 2026 더와이랩. All rights reserved." />
      </footer>

      {/* Admin Floating Controls */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-2 z-[100]">
        {isAdmin ? (
          <div className="bg-black/80 backdrop-blur-md p-4 rounded-2xl border border-[var(--color-cyan-glow)]/30 shadow-[0_0_30px_rgba(0,240,255,0.2)] flex flex-col gap-3">
            <div className="text-xs text-[var(--color-cyan-glow)] font-bold uppercase tracking-widest flex items-center gap-2">
              <Lock size={16} /> Admin Mode (편집 활성화됨)
            </div>
            <p className="text-xs text-gray-300 max-w-[250px]">
              텍스트를 <strong>더블클릭</strong>하여 수정하고 우상단 버튼으로 위치를 변경하거나 숨길 수 있습니다.<br/>
              하단의 <strong>섹션 추가하기</strong> 버튼으로 새로운 디자인 블록을 붙여넣으세요.
            </p>
            <div className="flex gap-2">
              <button 
                onClick={logout} 
                className="w-full py-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-lg text-sm font-bold transition-colors"
                >
                관리자 모드 종료
              </button>
            </div>
          </div>
        ) : (
          <button 
            onClick={login} 
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-gray-400 hover:text-white transition-all shadow-xl"
            title="관리자 로그인"
          >
            <Lock size={20} />
          </button>
        )}
      </div>

      <SectionBuilderModal isOpen={isBuilderOpen} onClose={() => setIsBuilderOpen(false)} />

    </div>
  );
}
