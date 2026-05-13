import React from 'react';
import { Editable } from '../Editable';

export function CurriculumSection() {
  return (
    <section className="relative z-10 py-24 px-6 border-y border-white/5 bg-[var(--color-navy)]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
           <Editable id="block-curriculum-label" tagName="span" className="text-[var(--color-cyan-glow)] font-bold tracking-wider uppercase text-sm mb-4 block" initialHtml="Curriculum" />
           <Editable id="block-curriculum-title" tagName="h2" className="text-4xl md:text-5xl font-black mb-6" initialHtml="커리큘럼 상세" />
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-white/5 border-b border-[var(--color-cyan-glow)]/30">
                <th className="p-4 font-bold text-[var(--color-neon-blue)] w-24">모듈</th>
                <th className="p-4 font-bold text-[var(--color-neon-blue)] w-40">모듈명</th>
                <th className="p-4 font-bold text-[var(--color-neon-blue)]">내용</th>
                <th className="p-4 font-bold text-[var(--color-neon-blue)] w-48">핵심 산출물</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {/* Module 1 */}
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-4 font-black text-2xl text-center align-top border-r border-white/5" rowSpan={4}>1</td>
                <td className="p-4 font-bold bg-white/5"><Editable id="curr-mod1-t1" tagName="span" initialHtml="AX 인사이트" /></td>
                <td className="p-4 text-gray-300 text-sm"><Editable id="curr-mod1-d1" tagName="div" initialHtml="[강의] AX 개념 정의, 성공/실패 사례 분석, 개인·조직 관점의 AX 베네핏<br/>[실습] Quick Win 과제 선정" /></td>
                <td className="p-4 font-bold text-[var(--color-cyan-glow)] text-center align-middle border-l border-white/5" rowSpan={4}>
                   <Editable id="curr-mod1-out" tagName="span" initialHtml="문제정의서" />
                </td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-4 font-bold bg-white/5"><Editable id="curr-mod1-t2" tagName="span" initialHtml="리스크와 보안" /></td>
                <td className="p-4 text-gray-300 text-sm"><Editable id="curr-mod1-d2" tagName="div" initialHtml="[강의/실습] AX 도입 저항요인 진단, 보안 가이드라인 수립<br/>[실습] 도입 전 5대 걸림돌 점검" /></td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-4 font-bold bg-white/5"><Editable id="curr-mod1-t3" tagName="span" initialHtml="AX 목표수립" /></td>
                <td className="p-4 text-gray-300 text-sm"><Editable id="curr-mod1-d3" tagName="div" initialHtml="[강의/실습] 현업 문제점 분석 및 핵심 과제 선정<br/>[실습] 우선순위 평가 및 실행 과제 도출" /></td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-4 font-bold bg-white/5"><Editable id="curr-mod1-t4" tagName="span" initialHtml="성과 정량화" /></td>
                <td className="p-4 text-gray-300 text-sm"><Editable id="curr-mod1-d4" tagName="div" initialHtml="[강의] 시간/비용 절감 환산, KPI 연계 전략<br/>[실습] ROI 목표 설정 및 문제정의서 작성" /></td>
              </tr>

              {/* Module 2 */}
              <tr className="hover:bg-white/5 transition-colors border-t-2 border-[var(--color-cyan-glow)]/20">
                <td className="p-4 font-black text-2xl text-center align-top border-r border-white/5" rowSpan={4}>2</td>
                <td className="p-4 font-bold bg-white/5"><Editable id="curr-mod2-t1" tagName="span" initialHtml="업무 분해" /></td>
                <td className="p-4 text-gray-300 text-sm"><Editable id="curr-mod2-d1" tagName="div" initialHtml="[강의/실습] 전체 업무 범위 정의 및 핵심 프로세스 분석<br/>[실습] 업무 단계별 구조화" /></td>
                <td className="p-4 font-bold text-[var(--color-cyan-glow)] text-center align-middle border-l border-white/5" rowSpan={4}>
                   <Editable id="curr-mod2-out" tagName="span" initialHtml="TO-BE 워크플로우" />
                </td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-4 font-bold bg-white/5"><Editable id="curr-mod2-t2" tagName="span" initialHtml="데이터 전략" /></td>
                <td className="p-4 text-gray-300 text-sm"><Editable id="curr-mod2-d2" tagName="div" initialHtml="[강의/실습] AI 활용을 위한 데이터 준비 수준 진단, 비정형 데이터 자산화<br/>[실습] 데이터 활용 가능성 검토" /></td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-4 font-bold bg-white/5"><Editable id="curr-mod2-t3" tagName="span" initialHtml="AI전환가능성 진단" /></td>
                <td className="p-4 text-gray-300 text-sm"><Editable id="curr-mod2-d3" tagName="div" initialHtml="[강의/실습] 업무별 AI 전환 기준 설정<br/>[실습] AI전환 우선순위 결정 매트릭스 작성" /></td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-4 font-bold bg-white/5"><Editable id="curr-mod2-t4" tagName="span" initialHtml="AI 전환 Task 결정" /></td>
                <td className="p-4 text-gray-300 text-sm"><Editable id="curr-mod2-d4" tagName="div" initialHtml="[강의/실습] 실행 과제 분류 및 추진 전략 수립<br/>[실습] TO-BE 워크플로우 재설계" /></td>
              </tr>

              {/* Module 3 */}
              <tr className="hover:bg-white/5 transition-colors border-t-2 border-[var(--color-cyan-glow)]/20">
                <td className="p-4 font-black text-2xl text-center align-top border-r border-white/5" rowSpan={2}>3</td>
                <td className="p-4 font-bold bg-white/5"><Editable id="curr-mod3-t1" tagName="span" initialHtml="프로토타입 만들기" /></td>
                <td className="p-4 text-gray-300 text-sm"><Editable id="curr-mod3-d1" tagName="div" initialHtml="[실습] 에이전트 후보 선정 → 컨셉 설계 → HITL 수정보완 → 파일럿 테스트 → 매뉴얼 문서화" /></td>
                <td className="p-4 font-bold text-[var(--color-cyan-glow)] text-center align-middle border-l border-white/5" rowSpan={2}>
                   <Editable id="curr-mod3-out" tagName="span" initialHtml="AI 에이전트 매뉴얼" />
                </td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-4 font-bold bg-white/5"><Editable id="curr-mod3-t2" tagName="span" initialHtml="해커톤 발표" /></td>
                <td className="p-4 text-gray-300 text-sm"><Editable id="curr-mod3-d2" tagName="div" initialHtml="[발표] 조별 AX 구현 시뮬레이션 발표 및 상호 심사" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
