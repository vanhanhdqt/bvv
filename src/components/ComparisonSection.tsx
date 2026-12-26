import { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Check } from 'lucide-react';
import {
  COMPARISON_ITEMS,
  type ComparisonCategory,
  type ComparisonItem,
} from '../data/reportData';

interface ComparisonSectionProps {
  onAddAction: (title: string, category: string, source: string) => void;
  existingTitles: Set<string>;
}

const CATEGORY_TABS: { id: ComparisonCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả (8)' },
  { id: 'rules', label: 'Nhiệm vụ rõ quy tắc' },
  { id: 'judgment', label: 'Phán đoán thực tế' },
  { id: 'accountability', label: 'Trách nhiệm & kiểm soát' },
];

export function ComparisonSection({ onAddAction, existingTitles }: ComparisonSectionProps) {
  const [category, setCategory] = useState<ComparisonCategory>('all');
  const [expandedId, setExpandedId] = useState<string>('data-synthesis');

  const filteredItems =
    category === 'all'
      ? COMPARISON_ITEMS
      : COMPARISON_ITEMS.filter((item) => item.category === category);

  const activeItem: ComparisonItem | undefined =
    filteredItems.find((i) => i.id === expandedId) ?? filteredItems[0];

  const handleSelectItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="so-sanh" className="scroll-mt-20 py-16 md:py-24 border-b border-[#E3E5E7]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#666D75] mb-3">
              Phần 01 · Bản đồ đối chiếu năng lực
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#111315] leading-tight">
              Sự khác biệt thực sự giữa AI hiện tại và con người
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4A4F55]">
              Báo cáo khẳng định AI chỉ vượt con người ở những tác vụ có mục tiêu và tiêu chí rõ ràng.
              Chọn từng nhóm để xem ranh giới cụ thể và bài tập nâng cấp bạn có thể làm ngay.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Lọc theo nhóm năng lực"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F6F6F4] border border-[#E3E5E7] rounded-lg self-start lg:self-auto"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setCategory(tab.id);
                    const nextItems =
                      tab.id === 'all'
                        ? COMPARISON_ITEMS
                        : COMPARISON_ITEMS.filter((i) => i.category === tab.id);
                    if (nextItems.length > 0 && !nextItems.some((i) => i.id === expandedId)) {
                      setExpandedId(nextItems[0].id);
                    }
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#111315] border border-[#E3E5E7]'
                      : 'text-[#4A4F55] hover:text-[#111315] border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Editorial Spectrum Diagram (SVG) — qualitative comparison derived from report */}
        <div className="mb-12 bg-[#F6F6F4] border border-[#E3E5E7] rounded-lg p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E3E5E7]">
            <div>
              <h3 className="text-sm font-semibold text-[#111315]">
                Sơ đồ phân vùng thế mạnh (minh họa định tính theo báo cáo)
              </h3>
              <p className="text-xs text-[#666D75] mt-1">
                Không phải điểm số benchmark tuyệt đối — dùng để nhìn nhanh nơi nên tận dụng AI và nơi cần nâng cấp con người.
              </p>
            </div>
            <div className="flex items-center gap-5 text-xs text-[#4A4F55] shrink-0">
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <rect x="2" y="2" width="8" height="8" rx="1" fill="#4A4F55" />
                </svg>
                Hiệu suất AI hiện tại
              </span>
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <circle cx="6" cy="6" r="4.5" fill="#1E3A8A" />
                </svg>
                Lợi thế con người cần giữ
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="hidden md:grid grid-cols-12 gap-4 text-xs text-[#666D75] pb-1">
              <div className="col-span-5">Khía cạnh năng lực</div>
              <div className="col-span-7 flex justify-between px-1">
                <span>Hạn chế / chưa ổn định</span>
                <span>Cần phối hợp</span>
                <span>Thế mạnh rõ rệt</span>
              </div>
            </div>

            {filteredItems.map((item) => {
              const isSelected = activeItem?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectItem(item.id)}
                  className={`w-full text-left grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center py-3 px-3 rounded-md transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-white border border-[#C9CDD2]'
                      : 'border border-transparent hover:bg-white/70'
                  }`}
                >
                  <div className="md:col-span-5 min-w-0">
                    <div className="text-sm font-medium text-[#111315] leading-snug">
                      {item.title}
                    </div>
                    <div className="text-xs text-[#666D75] mt-0.5">
                      {item.advantageLabel} · {item.reportRef}
                    </div>
                  </div>
                  <div className="md:col-span-7">
                    <svg
                      viewBox="0 0 400 28"
                      className="w-full h-7 overflow-visible"
                      role="img"
                      aria-label={`So sánh định tính cho ${item.title}: AI ở mức ${item.aiPosition} phần trăm trục minh họa, con người ở mức ${item.humanPosition} phần trăm`}
                    >
                      <line
                        x1="8"
                        y1="14"
                        x2="392"
                        y2="14"
                        stroke="#D5D8DC"
                        strokeWidth="1.5"
                      />
                      <line
                        x1="200"
                        y1="6"
                        x2="200"
                        y2="22"
                        stroke="#C9CDD2"
                        strokeWidth="1"
                        strokeDasharray="2 2"
                      />
                      {/* Connecting gap line */}
                      <line
                        x1={8 + (item.aiPosition / 100) * 384}
                        y1="14"
                        x2={8 + (item.humanPosition / 100) * 384}
                        y2="14"
                        stroke={item.advantage === 'human-leads' ? '#1E3A8A' : '#4A4F55'}
                        strokeWidth="2.5"
                        strokeOpacity="0.45"
                      />
                      {/* AI marker (square) */}
                      <rect
                        x={8 + (item.aiPosition / 100) * 384 - 5}
                        y="9"
                        width="10"
                        height="10"
                        rx="1.5"
                        fill="#4A4F55"
                      />
                      {/* Human marker (circle) */}
                      <circle
                        cx={8 + (item.humanPosition / 100) * 384}
                        cy="14"
                        r="6"
                        fill="#1E3A8A"
                      />
                    </svg>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Comparison Table (Hairline Rows) */}
        <div className="border-t border-[#111315]">
          <div className="hidden lg:grid grid-cols-12 gap-6 py-3.5 text-xs font-medium text-[#666D75] border-b border-[#E3E5E7]">
            <div className="col-span-3">Lĩnh vực & phân vùng</div>
            <div className="col-span-3">AI làm tốt</div>
            <div className="col-span-3">Giới hạn trong thực tế</div>
            <div className="col-span-3">Cách nâng cấp bản thân</div>
          </div>

          {filteredItems.map((item) => {
            const isExpanded = expandedId === item.id;
            const added = existingTitles.has(item.drillTitle);
            return (
              <div key={item.id} className="border-b border-[#E3E5E7]">
                <button
                  type="button"
                  onClick={() => handleSelectItem(item.id)}
                  aria-expanded={isExpanded}
                  className="w-full text-left py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start hover:bg-[#F6F6F4]/60 transition-colors duration-150 cursor-pointer px-2 -mx-2 rounded-md"
                >
                  <div className="lg:col-span-3">
                    <div className="text-xs text-[#666D75] mb-1">
                      {item.categoryLabel} · {item.reportRef}
                    </div>
                    <h3 className="text-[15px] font-semibold text-[#111315] leading-snug">
                      {item.title}
                    </h3>
                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A8A]">
                      <span>{isExpanded ? 'Ẩn bài tập' : 'Xem bài tập nâng cấp'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-3">
                    <span className="lg:hidden block text-xs font-medium text-[#666D75] mb-1">
                      AI làm tốt
                    </span>
                    <p className="text-sm leading-relaxed text-[#4A4F55]">{item.aiStrength}</p>
                  </div>

                  <div className="lg:col-span-3">
                    <span className="lg:hidden block text-xs font-medium text-[#666D75] mb-1">
                      Giới hạn thực tế
                    </span>
                    <p className="text-sm leading-relaxed text-[#4A4F55]">{item.realityLimit}</p>
                  </div>

                  <div className="lg:col-span-3">
                    <span className="lg:hidden block text-xs font-medium text-[#1E3A8A] mb-1">
                      Cách nâng cấp bản thân
                    </span>
                    <p className="text-sm leading-relaxed text-[#111315] font-medium">
                      {item.humanUpgrade}
                    </p>
                  </div>
                </button>

                {isExpanded && (
                  <div className="pb-6 pt-1 px-2 md:px-4">
                    <div className="bg-[#F6F6F4] border border-[#E3E5E7] rounded-lg p-5 md:p-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
                      <div className="max-w-2xl">
                        <p className="text-xs font-medium text-[#1E3A8A] mb-1">
                          Bài tập thực hành đề xuất · {item.advantageLabel}
                        </p>
                        <h4 className="text-base font-semibold text-[#111315] mb-3">
                          {item.drillTitle}
                        </h4>
                        <ol className="space-y-2 text-sm text-[#4A4F55]">
                          {item.drillSteps.map((step, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <span className="font-mono text-xs text-[#666D75] pt-0.5 tabular-nums shrink-0">
                                0{idx + 1}.
                              </span>
                              <span className="leading-relaxed">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="shrink-0">
                        <button
                          type="button"
                          disabled={added}
                          onClick={() =>
                            onAddAction(item.drillTitle, item.categoryLabel, item.reportRef)
                          }
                          className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap ${
                            added
                              ? 'bg-white text-[#14532D] border border-[#14532D]/30 cursor-default'
                              : 'bg-[#1E3A8A] text-white hover:bg-[#172E6E] cursor-pointer'
                          }`}
                        >
                          {added ? (
                            <>
                              <Check className="w-4 h-4" />
                              Đã có trong lộ trình
                            </>
                          ) : (
                            <>
                              <Plus className="w-4 h-4" />
                              Thêm vào lộ trình
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
