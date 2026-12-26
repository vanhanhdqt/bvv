import { useState } from 'react';
import { AI_TIERS, BENCHMARK_FLAWS, SHARP_QUESTIONS } from '../data/reportData';

export function NatureAndBenchmarksSection() {
  const [activeTierId, setActiveTierId] = useState<'narrow' | 'agi' | 'asi'>('narrow');
  const [activeQuestionId, setActiveQuestionId] = useState<string>(SHARP_QUESTIONS[0].id);

  const activeTier = AI_TIERS.find((t) => t.id === activeTierId) ?? AI_TIERS[0];
  const activeQuestion =
    SHARP_QUESTIONS.find((q) => q.id === activeQuestionId) ?? SHARP_QUESTIONS[0];

  return (
    <section id="ban-chat-ai" className="scroll-mt-20 py-16 md:py-24 bg-[#F6F6F4] border-b border-[#E3E5E7]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wide text-[#666D75] mb-3">
            Phần 02 · Bản chất năng lực & giới hạn đo lường
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#111315] leading-tight">
            Đừng nhầm AI chuyên biệt với AGI — và đừng tin điểm thi tuyệt đối
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4A4F55]">
            Báo cáo tách bạch rõ ba tầng khái niệm để tránh hoang mang hoặc kỳ vọng sai. Hiểu đúng ranh giới này giúp bạn nâng cấp kỹ năng trúng đích.
          </p>
        </div>

        {/* 3-Tier Interactive Explorer */}
        <div className="bg-white border border-[#E3E5E7] rounded-lg overflow-hidden mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 border-b border-[#E3E5E7]" role="tablist" aria-label="Ba cấp độ trí tuệ nhân tạo">
            {AI_TIERS.map((tier, index) => {
              const isSelected = tier.id === activeTierId;
              return (
                <button
                  key={tier.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTierId(tier.id)}
                  className={`text-left p-5 md:p-6 transition-colors duration-150 cursor-pointer ${
                    index < 2 ? 'border-b md:border-b-0 md:border-r border-[#E3E5E7]' : ''
                  } ${
                    isSelected
                      ? 'bg-[#111315] text-white'
                      : 'bg-white text-[#111315] hover:bg-[#F6F6F4]'
                  }`}
                >
                  <div
                    className={`text-xs font-mono tabular-nums mb-2 ${
                      isSelected ? 'text-white/70' : 'text-[#666D75]'
                    }`}
                  >
                    0{index + 1}. {tier.englishTerm}
                  </div>
                  <div className="text-lg font-serif font-semibold leading-snug">
                    {tier.label}
                  </div>
                  <div
                    className={`text-xs mt-2 ${
                      isSelected ? 'text-white/80' : 'text-[#666D75]'
                    }`}
                  >
                    {tier.currentStatus}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div>
                <p className="text-xs font-medium text-[#666D75] mb-1.5">Định nghĩa trong báo cáo</p>
                <p className="text-base leading-relaxed text-[#111315]">
                  {activeTier.definition}
                </p>
              </div>
              <div className="pt-4 border-t border-[#E3E5E7]">
                <p className="text-xs font-medium text-[#666D75] mb-1.5">Thực trạng kiểm chứng</p>
                <p className="text-sm leading-relaxed text-[#4A4F55]">
                  {activeTier.statusNote}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-medium text-[#666D75] mb-2">Sai lầm cần tránh</p>
                <p className="text-sm leading-relaxed text-[#4A4F55]">
                  {activeTier.mistakeToAvoid}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#1E3A8A] mb-2">Hướng nâng cấp cho bạn</p>
                <p className="text-sm leading-relaxed text-[#111315] font-medium">
                  {activeTier.humanAction}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 5 OECD Benchmark Flaws + Reframe Exercise */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <h3 className="font-serif text-2xl font-semibold text-[#111315] mb-2">
              5 lỗ hổng của bài kiểm tra (benchmark)
            </h3>
            <p className="text-sm text-[#4A4F55] mb-6 leading-relaxed">
              Tổng hợp từ OECD và các nghiên cứu đánh giá AI: thành tích cao trên bài thi không đồng nghĩa với độ tin cậy ngoài đời thực.
            </p>

            <div className="border-t border-[#111315]">
              {BENCHMARK_FLAWS.map((flaw) => (
                <div key={flaw.id} className="py-4 border-b border-[#E3E5E7]">
                  <h4 className="text-sm font-semibold text-[#111315]">{flaw.title}</h4>
                  <p className="text-sm text-[#4A4F55] mt-1 leading-relaxed">{flaw.problem}</p>
                  <p className="text-xs text-[#1E3A8A] mt-2 leading-relaxed">
                    Bài học tự nâng cấp: {flaw.realLifeLesson}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive 5 Sharp Questions Reframe Tool */}
          <div className="lg:col-span-6 bg-white border border-[#E3E5E7] rounded-lg p-6 md:p-8">
            <p className="text-xs font-medium text-[#1E3A8A] mb-2">
              Công cụ đổi cách đặt câu hỏi
            </p>
            <h3 className="font-serif text-2xl font-semibold text-[#111315] mb-3">
              Thay vì hỏi “AI có thông minh hơn người không?”
            </h3>
            <p className="text-sm text-[#4A4F55] leading-relaxed mb-6">
              Hãy chọn từng câu hỏi sắc bén hơn mà báo cáo đề xuất để áp dụng ngay vào công việc hoặc ngành nghề của bạn:
            </p>

            <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="5 câu hỏi cụ thể hơn">
              {SHARP_QUESTIONS.map((q, idx) => {
                const isSelected = q.id === activeQuestionId;
                return (
                  <button
                    key={q.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveQuestionId(q.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-[#F6F6F4] text-[#4A4F55] border-[#E3E5E7] hover:text-[#111315]'
                    }`}
                  >
                    <span className="font-mono tabular-nums mr-1.5">0{idx + 1}.</span>
                    {q.shortLabel}
                  </button>
                );
              })}
            </div>

            <div className="pt-5 border-t border-[#E3E5E7] space-y-5">
              <h4 className="font-serif text-xl font-medium text-[#111315] leading-snug">
                “{activeQuestion.question}”
              </h4>

              <div className="grid grid-cols-1 gap-4">
                <div className="pb-4 border-b border-[#E3E5E7]">
                  <p className="text-xs font-medium text-[#666D75] mb-1">
                    Cách hỏi mờ nhạt cần bỏ
                  </p>
                  <p className="text-sm text-[#4A4F55]">{activeQuestion.badHabit}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#14532D] mb-1">
                    Cách hỏi cụ thể để ra quyết định đúng
                  </p>
                  <p className="text-sm text-[#111315] leading-relaxed font-medium">
                    {activeQuestion.betterExample}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
