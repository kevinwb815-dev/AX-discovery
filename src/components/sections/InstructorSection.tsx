import React from 'react';
import { Editable } from '../Editable';
import { EditableImage } from '../EditableImage';

export function InstructorSection() {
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
              {[
                "現) (주)더와이랩 대표이사",
                "前) 삼성엔지니어링 인재개발팀",
                "前) 대우일렉트로닉스 신사업기획팀/인사기획팀",
                "前) 삼성전자 반도체총괄 설비구매팀",
                "學) 고려대학교 기술경영전문대학원 기술경영학 박사 수료",
                "學) 국민대학교 글로벌창업벤처대학원 창업학 석사",
                "學) 고려대학교 재료금속공학부 학사"
              ].map((item, idx) => (
                <li key={idx} className="flex gap-3">
                   <span className="text-[var(--color-cyan-glow)]">•</span>
                   <Editable id={`inst-exp-${idx}`} tagName="span" initialHtml={item} />
                </li>
              ))}
            </ul>
          </div>

          {/* 저서/자격 */}
          <div>
            <div className="inline-block bg-[var(--color-neon-blue)]/20 px-6 py-2 rounded-full border border-[var(--color-neon-blue)]/30 mb-6">
              <Editable id="inst-cert-label" tagName="h4" className="text-lg font-bold text-[var(--color-neon-blue)]" initialHtml="저서/자격" />
            </div>
            <ul className="space-y-3 text-gray-300">
              {[
                "<strong class='text-[var(--color-cyan-glow)]'>AI전략기획 민간 자격증 개발기관 대표 (주무부처: 과학기술정보통신부, 2026-003156)</strong>",
                "Foster Innovation 과정 수료 (Columbia University)",
                "Introduction to Innovation 수료 (THE GEORGE WASHINGTON UNIVERSITY)",
                "The Experiential Classroom-Entrepreneurship Education 수료 (University of Florida)",
                "Planning the Entrepreneurial Venture 수료 (미국 KAFFMAN Foundation)"
              ].map((item, idx) => (
                <li key={idx} className="flex gap-3">
                   <span className="text-[var(--color-cyan-glow)]">•</span>
                   <Editable id={`inst-cert-${idx}`} tagName="span" initialHtml={item} />
                </li>
              ))}
            </ul>
          </div>

          {/* 강의이력 */}
          <div>
            <div className="inline-block bg-[var(--color-neon-blue)]/20 px-6 py-2 rounded-full border border-[var(--color-neon-blue)]/30 mb-6">
              <Editable id="inst-lecture-label" tagName="h4" className="text-lg font-bold text-[var(--color-neon-blue)]" initialHtml="강의이력" />
            </div>
            <ul className="space-y-4 text-gray-300">
              {[
                "<strong>[삼성금융사(생명, 화재, 카드, 증권)]</strong> AI 전략과정 (4년 연속)",
                "<strong>[삼성 청년 SW·AI아카데미]</strong> AI 디자인씽킹 및 AI 아이디어해커톤 과정개발 / 사업 총괄 (6년 연속, 15기 운영, 누적 1만 명 참여)",
                "<strong>[CJ올리브네트웍스]</strong> AX Discovery (4차수) - AX전략 및 현업 AX과제 발굴 워크숍",
                "<strong>[한솔그룹]</strong> 핵심인재 대상 사내 MBA과정 중 AX경영 과목 교수",
                "<strong>[Microsoft]</strong> AI School 커리어 멘토링 사업 기획",
                "<strong>[멀티캠퍼스]</strong> AX워크숍 - AI도입에 따른 기존업무 프로세스 재정의 및 워킹 플로우 재설계 워크숍",
                "<strong>[원익그룹]</strong> 임원 후보자 대상 차세대 리더 액션러닝 (5개월) - AI 기술 확산에 따른 계열사 사업영역별 영향분석과 대응전략 수립 (부회장 보고)",
                "<strong>[IBK기업은행]</strong> DX기반 아이디어 발굴 워크숍",
                "<strong>[고려대학교], [스타일로프트글로벌]</strong> 등 AI 생산성 향상 교육 진행"
              ].map((item, idx) => (
                <li key={idx} className="flex gap-3">
                   <span className="text-[var(--color-cyan-glow)] mt-1">•</span>
                   <Editable id={`inst-lecture-${idx}`} tagName="div" className="flex-1 leading-relaxed" initialHtml={item} />
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
