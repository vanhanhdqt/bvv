import { useEffect, useState } from 'react';
import { RotateCcw, Plus, Check } from 'lucide-react';
import { ASSESSMENT_PILLARS } from '../data/reportData';

interface SelfAssessmentSectionProps {
  onAddAction: (title: string, category: string, source: string) => void;
  existingTitles: Set<string>;
}

const LEVELS = [
  { value: 1, label: 'Chưa làm' },
  { value: 2, label: 'Thỉnh thoảng' },
  { value: 3, label: 'Đều đặn' },
  { value: 4, label: 'Làm chủ' },
];

const STORAGE_KEY = 'khacbiet_self_assessment_v1';

export function SelfAssessmentSection({
  onAddAction,
  existingTitles,
}: SelfAssessmentSectionProps) {
  const [scores, setScores] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved) as Record<string, number>;
    } catch {
      // ignore storage errors
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
    } catch {
      // ignore storage errors
    }
  }, [scores]);

  const answeredCount = Object.keys(scores).length;
  const totalScore = Object.values(scores).reduce((sum, v) => sum + v, 0);
  const maxPossible = ASSESSMENT_PILLARS.length * 4;

  // Sort pillars by lowest score to surface top upgrade priorities
  const priorityPillars = ASSESSMENT_PILLARS.filter((p) => scores[p.id] !== undefined)
    .sort((a, b) => (scores[a.id] ?? 0) - (scores[b.id] ?? 0))
    .slice(0, 3);

  const handleSetScore = (id: string, value: number) => {
    setScores((prev) => ({ ...prev, [id]: value }));
  };

  const handleReset = () => {
    setScores({});
  };

  const handleAddTopPriorities = () => {
    priorityPillars.forEach((p) => {
      onAddAction(p.recommendedAction, p.categoryLabel, 'Tự đánh giá cá nhân');
    });
  };

  return (
    <section
      id="tu-danh-gia"
      className="scroll-mt-20 py-16 md:py-24 bg-[#F6F6F4] border-b border-[#E3E5E7]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#666D75] mb-3">
              Phần 04 · Tự đánh giá khoảng cách cá nhân
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#111315] leading-tight">
              Bạn đang đứng ở đâu so với các năng lực cốt lõi?
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4A4F55]">
              Đánh giá trung thực 6 thực hành được rút ra trực tiếp từ báo cáo. Kết quả được lưu trên trình duyệt của bạn và tự động đề xuất 3 ưu tiên nâng cấp rõ ràng nhất.
            </p>
          </div>

          {answeredCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#4A4F55] bg-white border border-[#E3E5E7] hover:text-[#111315] hover:border-[#C9CDD2] rounded-md transition-colors self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Đánh giá lại
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: 6 interactive questions */}
          <div className="lg:col-span-7 bg-white border border-[#E3E5E7] rounded-lg divide-y divide-[#E3E5E7]">
            {ASSESSMENT_PILLARS.map((pillar, idx) => {
              const current = scores[pillar.id];
              return (
                <div key={pillar.id} className="p-5 md:p-6">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="text-xs text-[#666D75]">
                      <span className="font-mono tabular-nums mr-1.5">0{idx + 1}.</span>
                      {pillar.categoryLabel}
                    </div>
                    {current !== undefined && (
                      <span className="text-xs font-medium text-[#1E3A8A] tabular-nums shrink-0">
                        {current}/4 · {LEVELS[current - 1].label}
                      </span>
                    )}
                  </div>
                  <h3 className="text-[15px] font-semibold text-[#111315] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#4A4F55] mt-1.5 leading-relaxed">
                    {pillar.question}
                  </p>
                  <p className="text-xs text-[#666D75] mt-2 leading-relaxed italic">
                    Vì sao tạo khác biệt: {pillar.differenceNote}
                  </p>

                  <div
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4"
                    role="group"
                    aria-label={`Mức độ thực hành cho ${pillar.title}`}
                  >
                    {LEVELS.map((lvl) => {
                      const active = current === lvl.value;
                      return (
                        <button
                          key={lvl.value}
                          type="button"
                          onClick={() => handleSetScore(pillar.id, lvl.value)}
                          aria-pressed={active}
                          className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                              : 'bg-[#F6F6F4] text-[#4A4F55] border-[#E3E5E7] hover:text-[#111315] hover:border-[#C9CDD2]'
                          }`}
                        >
                          {lvl.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Live Profile + Priority Recommendations */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="bg-white border border-[#E3E5E7] rounded-lg p-6">
              <div className="flex items-baseline justify-between gap-4 pb-4 mb-5 border-b border-[#E3E5E7]">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#111315]">
                    Biểu đồ thói quen của bạn
                  </h3>
                  <p className="text-xs text-[#666D75] mt-1">
                    Đã trả lời {answeredCount}/{ASSESSMENT_PILLARS.length} mục
                  </p>
                </div>
                {answeredCount > 0 && (
                  <div className="text-right shrink-0">
                    <span className="font-mono text-2xl font-medium text-[#111315] tabular-nums">
                      {totalScore}
                    </span>
                    <span className="font-mono text-xs text-[#666D75] tabular-nums">
                      /{maxPossible}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                {ASSESSMENT_PILLARS.map((pillar) => {
                  const val = scores[pillar.id] ?? 0;
                  const widthPct = (val / 4) * 100;
                  return (
                    <div key={pillar.id}>
                      <div className="flex items-center justify-between text-xs mb-1.5 gap-2">
                        <span className="text-[#111315] font-medium truncate">
                          {pillar.title}
                        </span>
                        <span className="font-mono text-[#666D75] tabular-nums shrink-0">
                          {val > 0 ? `${val}/4` : '—'}
                        </span>
                      </div>
                      <svg
                        viewBox="0 0 240 8"
                        className="w-full h-2"
                        role="img"
                        aria-label={`${pillar.title}: ${val} trên 4`}
                      >
                        <rect x="0" y="0" width="240" height="8" rx="4" fill="#EAECEF" />
                        {val > 0 && (
                          <rect
                            x="0"
                            y="0"
                            width={(widthPct / 100) * 240}
                            height="8"
                            rx="4"
                            fill={val <= 2 ? '#4A4F55' : '#1E3A8A'}
                          />
                        )}
                      </svg>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-[#E3E5E7] rounded-lg p-6">
              <h3 className="font-serif text-xl font-semibold text-[#111315] mb-2">
                Ưu tiên nâng cấp ngay
              </h3>

              {answeredCount === 0 ? (
                <p className="text-sm text-[#4A4F55] leading-relaxed">
                  Hãy chọn mức độ thực hành ở cột bên trái để hệ thống xác định 3 thói quen tạo ra khoảng cách lớn nhất cho bạn.
                </p>
              ) : (
                <>
                  <p className="text-xs text-[#666D75] mb-4 leading-relaxed">
                    Dựa trên các mục có điểm thấp nhất trong câu trả lời của bạn:
                  </p>
                  <div className="space-y-4">
                    {priorityPillars.map((p, idx) => {
                      const alreadyAdded = existingTitles.has(p.recommendedAction);
                      return (
                        <div
                          key={p.id}
                          className="pb-4 border-b border-[#E3E5E7] last:border-b-0 last:pb-0"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs text-[#666D75] mb-1">
                            <span>
                              Ưu tiên 0{idx + 1} · {p.title}
                            </span>
                            <span className="font-mono tabular-nums">{scores[p.id]}/4</span>
                          </div>
                          <p className="text-sm text-[#111315] leading-relaxed">
                            {p.recommendedAction}
                          </p>
                          <button
                            type="button"
                            disabled={alreadyAdded}
                            onClick={() =>
                              onAddAction(
                                p.recommendedAction,
                                p.categoryLabel,
                                'Tự đánh giá cá nhân'
                              )
                            }
                            className={`mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${
                              alreadyAdded
                                ? 'text-[#14532D] cursor-default'
                                : 'text-[#1E3A8A] hover:underline cursor-pointer'
                            }`}
                          >
                            {alreadyAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                Đã thêm vào lộ trình
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                Thêm vào lộ trình
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {priorityPillars.some((p) => !existingTitles.has(p.recommendedAction)) && (
                    <button
                      type="button"
                      onClick={handleAddTopPriorities}
                      className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-md transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      Lưu 3 ưu tiên vào lộ trình
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
