import React from 'react';
import { Editable } from '../Editable';

export function FeaturesSection() {
  return (
    <section className="relative z-10 py-24 px-6 border-y border-white/5 bg-[#0a0f1d]">
      <div className="max-w-6xl mx-auto">
        <div className="text-left mb-16">
           <Editable id="feat-title" tagName="h2" className="text-4xl md:text-5xl font-black mb-6" initialHtml="과정 특장점" />
           <Editable id="feat-desc" tagName="p" className="text-xl text-gray-400 font-medium leading-relaxed max-w-4xl" initialHtml="본 과정은 AX의 본질을 이해하는 것에서 시작하여, 현업의 진짜 문제를 발굴하고, 업무를 구조적으로 해체한 뒤, AI 전환 대상을 선정하고, 프로토타입을 제작하여 성과를 증명하기까지 하나의 끊임없는 흐름으로 진행되도록 설계되었습니다." />
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {[
            { num: 1, title: `"도구 교육이 아닌, 성과 중심 설계"`, desc: `AI 도구 사용법을 가르치는 과정이 아닙니다.<br/>실제 기업들이 AI를 도입하고도 왜 성과를 내지 못하는지, 어떤 기업은 어떻게 성과로 연결시키는지를 분석하며 AX의 본질을 이해합니다.` },
            { num: 2, title: `"현업의 진짜 문제에서 출발"`, desc: `기술이 아닌 현업 담당자의 페인포인트에서 시작합니다.<br/>페르소나 기반 문제 발굴 → 정량적 우선순위 평가 → KPI 연계 ROI 설계 → 문제정의서 작성까지 하나의 흐름으로 연결됩니다.` },
            { num: 3, title: `"분석에서 끝나지 않고 직접 만들어본다"`, desc: `업무를 HTA로 해체하고, Impact-Effort Matrix로 전환 대상을 선정한 뒤, 생성형 AI로 프로토타입을 제작합니다.<br/>3일차에 현업에 즉시 적용 가능한 AI 에이전트 매뉴얼을 가지고 돌아갑니다.` },
            { num: 4, title: `"민간자격 검정 기준에 부합하는 콘텐츠"`, desc: `본 과정의 커리큘럼은 AX 전략기획 전문가 자격의 2급 검정 기준을 포괄합니다.<br/>과정 이수 후 자격 검정에 응시할 수 있으며, 실습을 통해 실질적인 준비가 완료됩니다.` },
          ].map((item, idx) => (
            <div key={idx} className="relative glass-card p-10 rounded-3xl border border-white/5 hover:border-[var(--color-cyan-glow)]/30 transition-all group overflow-hidden">
              <div className="absolute top-[-20px] left-[-10px] text-[120px] font-black text-white/[0.03] group-hover:text-[var(--color-cyan-glow)]/[0.05] transition-colors pointer-events-none leading-none">
                {item.num}
              </div>
              <div className="relative z-10 text-center flex flex-col items-center h-full justify-center">
                <Editable id={`feat-item-${item.num}-title`} tagName="h3" className="text-xl font-bold mb-4 text-white" initialHtml={item.title} />
                <Editable id={`feat-item-${item.num}-desc`} tagName="p" className="text-gray-400 text-sm leading-relaxed" initialHtml={item.desc} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
