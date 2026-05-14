import React from 'react';
import { motion } from 'framer-motion';
import { Editable } from '../Editable';
import { EditableImage } from '../EditableImage';
import { Award, Linkedin, ShieldCheck, CheckCircle, QrCode } from 'lucide-react';

export function DigitalBadgeSection() {
  return (
    <section className="relative z-10 py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          
          {/* Left: Copy */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
                <Award size={16} />
                <Editable id="db-badge-label" tagName="span" initialHtml="Open Badge 3.0 국제표준 인증" />
              </div>

              <Editable 
                id="db-headline" 
                tagName="h2" 
                className="text-4xl md:text-5xl font-black mb-6 leading-tight text-white" 
                initialHtml="15시간의 혁신 여정,<br/>글로벌 표준 <span class='text-[var(--color-cyan-glow)]'>디지털 배지</span>로 증명하십시오." 
              />
              <Editable 
                id="db-desc" 
                tagName="p" 
                className="text-lg md:text-xl text-gray-400 leading-relaxed mb-8" 
                initialHtml="서랍 속에 잠드는 종이 수료증의 시대는 지났습니다. 모든 과정을 완주한 분들께 국내외 리딩 기업들이 선택한 트렌디한 역량 인증 방식, '디지털 크레덴셜(Digital Credential)'을 수여합니다." 
              />
            </motion.div>
          </div>

          {/* Right: Mockup */}
          <div className="flex-1 w-full max-w-md mx-auto lg:max-w-none relative flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-sm"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[var(--color-neon-blue)]/20 blur-[100px] rounded-full pointer-events-none"></div>
              
              <EditableImage 
                id="db-main-badge" 
                className="relative z-10 w-full h-auto object-contain drop-shadow-[0_0_40px_rgba(0,112,243,0.3)] hover:scale-105 transition-transform duration-500" 
                fallbackSrc="https://cdn-icons-png.flaticon.com/512/5968/5968269.png" 
              />
            </motion.div>
          </div>
        </div>

        {/* 3 Key Points */}
        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {[
            {
              id: 1,
              icon: <Award className="text-blue-400" size={32} />,
              title: "리딩 기업들의 선택,<br/>글로벌 스탠다드",
              desc: "국내 주요 대기업과 글로벌 혁신 기업들이 도입 중인 최신 역량 인증 시스템입니다. 국제표준(Open Badge 3.0)을 완벽히 충족하여 전 세계 어디서든 당신의 성취가 인정받습니다."
            },
            {
              id: 2,
              icon: <Linkedin className="text-[#0a66c2]" size={32} />,
              title: "링크드인 및 이력서<br/>원클릭 연동",
              desc: "발급받은 배지는 링크드인 프로필, 개인 이력서에 단 한 번의 클릭으로 삽입됩니다. 텍스트 한 줄로 남던 수료 이력을 시각적이고 전문적인 배지로 세련되게 연동해 보세요."
            },
            {
              id: 3,
              icon: <ShieldCheck className="text-emerald-400" size={32} />,
              title: "1초 만에 확인되는<br/>투명한 검증",
              desc: "채용 담당자나 비즈니스 파트너가 배지의 고유 링크를 클릭하기만 하면, 발급 기관과 15시간의 이수 내역이 실시간으로 투명하게 검증됩니다."
            }
          ].map((feature, idx) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-8 rounded-2xl flex flex-col items-start border border-white/5 hover:border-white/10 transition-colors"
            >
              <div className="mb-6 p-3 rounded-xl bg-white/5 border border-white/5">
                {feature.icon}
              </div>
              <Editable id={`db-feature-title-${feature.id}`} tagName="h3" className="text-xl font-bold mb-4 text-white leading-tight" initialHtml={feature.title} />
              <Editable id={`db-feature-desc-${feature.id}`} tagName="p" className="text-sm text-gray-400 leading-relaxed" initialHtml={feature.desc} />
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 via-cyan-900/30 to-blue-900/40 opacity-80"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          
          <div className="relative z-10 px-8 py-10 md:py-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left border border-blue-500/20 rounded-2xl">
            <div className="flex-1">
              <Editable 
                id="db-banner-text" 
                tagName="p" 
                className="text-lg md:text-xl font-semibold text-blue-50 block leading-relaxed" 
                initialHtml="&quot;복잡한 가입 절차는 필요 없습니다.<br/>15시간 과정 수료 즉시, 당신의 전문성을 빛내줄 디지털 배지가 이메일로 발급됩니다.&quot;" 
              />
            </div>
            <div className="shrink-0">
              <div className="inline-flex items-center justify-center p-3 rounded-full bg-blue-500/20 text-blue-300">
                <CheckCircle size={24} />
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
