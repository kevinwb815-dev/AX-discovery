import React from 'react';
import { Editable } from '../Editable';
import { Building2, User } from 'lucide-react';

export function OutcomesSection() {
  return (
    <section className="relative z-10 py-24 px-6 border-y border-white/5 bg-[var(--color-navy)]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
           <Editable id="outcomes-title" tagName="h2" className="text-4xl md:text-5xl font-black mb-4" initialHtml="이 과정을 마치면.." />
           <Editable id="outcomes-desc" tagName="p" className="text-xl text-gray-400 font-medium" initialHtml="AX Discovery 이수 후, 조직과 개인이 얻는 실질적 역량" />
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 relative">
          <div className="hidden md:block absolute top-[10%] bottom-[10%] left-1/2 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
          
          {/* 조직 관점 */}
          <div className="space-y-8">
            <div className="flex flex-col items-center mb-10">
              <div className="w-16 h-16 rounded-2xl bg-[var(--color-neon-blue)]/10 text-[var(--color-neon-blue)] flex items-center justify-center mb-4 border border-[var(--color-neon-blue)]/20 shadow-[0_0_20px_rgba(33,150,243,0.2)]">
                 <Building2 size={32} strokeWidth={1.5} />
              </div>
              <Editable id="outcomes-org-label" tagName="h3" className="text-xl font-bold text-[var(--color-neon-blue)]" initialHtml="조직관점" />
              <Editable id="outcomes-org-title" tagName="p" className="text-2xl font-black italic mt-4 text-center" initialHtml={`"AX 과제를 주도할 수 있는 내부 인력 확보"`} />
            </div>

            <div className="space-y-6">
              {[
                { title: `현업 페인포인트를 AX 과제로 구조화`, desc: `페르소나 기반 문제 발굴부터 ROI 설계, 문제정의서 작성까지 독립 수행` },
                { title: `업무 프로세스의 AI 전환 설계`, desc: `HTA 업무 해체와 Impact-Effort 기반 우선순위 선정으로 전환 로드맵 수립` },
                { title: `인간-AI 협업 워크플로우 재설계`, desc: `HITL 기반으로 AI와 사람의 역할을 분리하여 실행 가능한 업무 구조 설계` },
                { title: `AI 에이전트 프로토타입 제작`, desc: `생성형 AI 기반 에이전트 설계부터 시뮬레이션 검증, 매뉴얼화까지 직접 수행` },
              ].map((item, idx) => (
                <div key={idx} className="border-b border-white/5 pb-6 last:border-0 last:pb-0">
                  <Editable id={`outcomes-org-item-${idx}-title`} tagName="h4" className="text-lg font-bold mb-2 text-white" initialHtml={item.title} />
                  <Editable id={`outcomes-org-item-${idx}-desc`} tagName="p" className="text-gray-400 text-sm leading-relaxed" initialHtml={item.desc} />
                </div>
              ))}
            </div>
          </div>

          {/* 개인 관점 */}
          <div className="space-y-8">
            <div className="flex flex-col items-center mb-10">
              <div className="w-16 h-16 rounded-2xl bg-white/5 text-white flex items-center justify-center mb-4 border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                 <User size={32} strokeWidth={1.5} />
              </div>
              <Editable id="outcomes-ind-label" tagName="h3" className="text-xl font-bold text-white" initialHtml="개인관점" />
              <Editable id="outcomes-ind-title" tagName="p" className="text-2xl font-black italic mt-4 text-center text-white/90" initialHtml={`"내 직무에 AI 전환을 직접 적용하는 역량"`} />
            </div>

            <div className="space-y-6">
              {[
                { title: `코딩 없이 AX 과제 설계·실행`, desc: `기획·마케팅·HR·영업 등 비개발 직무에서도 AI 전환을 주도적으로 추진` },
                { title: `사내 AX 추진 과제의 리더 역할`, desc: `부서 내 AX 과제를 발굴하고 유관부서와 협업해 실행까지 끌고가는 실무자` },
                { title: `AI 도입 실무 경험을 포트폴리오로`, desc: `문제정의서·워크플로우·에이전트 매뉴얼 등 실물 산출물 확보` },
                { title: `AX 전략기획 전문가 자격 취득 준비 완료`, desc: `2급 검정 기준을 포괄하는 커리큘럼 이수로 검정 응시 준비 완료` },
              ].map((item, idx) => (
                <div key={idx} className="border-b border-white/5 pb-6 last:border-0 last:pb-0">
                  <Editable id={`outcomes-ind-item-${idx}-title`} tagName="h4" className="text-lg font-bold mb-2 text-white" initialHtml={item.title} />
                  <Editable id={`outcomes-ind-item-${idx}-desc`} tagName="p" className="text-gray-400 text-sm leading-relaxed" initialHtml={item.desc} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
