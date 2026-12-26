import { useState } from 'react';
import { Check } from 'lucide-react';
import {
  ALTMAN_PRINCIPLES,
  CRITICAL_CHECKS,
  LEADER_PERSPECTIVES,
} from '../data/reportData';

type StanceFilter = 'all' | 'oversight' | 'open-market' | 'pragmatic';

const STANCE_TABS: { id: StanceFilter; label: string }[] = [
  { id: 'all', label: 'Tất cả (5)' },
  { id: 'oversight', label: 'Giám sát tiên phong' },
  { id: 'open-market', label: 'Mã nguồn mở & cạnh tranh' },
  { id: 'pragmatic', label: 'Thực tế & luật hiện hành' },
];

export function PerspectivesAndFilterSection() {
  const [stanceFilter, setStanceFilter] = useState<StanceFilter>('all');
  const [checkedIds, setCheckedIds] = useState<string[]>(['c1', 'c2']);

  const filteredLeaders =
    stanceFilter === 'all'
      ? LEADER_PERSPECTIVES
      : LEADER_PERSPECTIVES.filter((l) => l.stanceGroup === stanceFilter);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="tu-duy" className="scroll-mt-20 py-16 md:py-24 border-b border-[#E3E5E7]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        {/* Debate among industry leaders */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#666D75] mb-3">
              Phần 03 · Đa chiều tranh luận & tư duy phản biện
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#111315] leading-tight">
              Không chỉ có một giọng nói về tương lai và quản lý AI
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4A4F55]">
              Cuộc tranh luận không đơn giản là “ủng hộ an toàn” hay “chống an toàn”. Nó còn chạm tới mã nguồn mở, doanh nghiệp nhỏ, cạnh tranh quốc tế và quyền lực quản lý.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Lọc theo góc nhìn lãnh đạo"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F6F6F4] border border-[#E3E5E7] rounded-lg self-start lg:self-auto"
          >
            {STANCE_TABS.map((tab) => {
              const isActive = stanceFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setStanceFilter(tab.id)}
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

        {/* Leaders comparison list */}
        <div className="border-t border-[#111315] mb-16">
          {filteredLeaders.map((leader) => (
            <div
              key={leader.id}
              className="py-6 border-b border-[#E3E5E7] grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-3">
                <div className="font-serif text-lg font-semibold text-[#111315]">
                  {leader.name}
                </div>
                <div className="text-xs text-[#666D75] mt-1">
                  {leader.org} · {leader.stanceLabel}
                </div>
              </div>
              <div className="md:col-span-5">
                <p className="text-sm leading-relaxed text-[#4A4F55]">{leader.summary}</p>
              </div>
              <div className="md:col-span-4">
                <p className="text-xs font-medium text-[#1E3A8A] mb-1">
                  Góc nhìn nâng cấp tư duy
                </p>
                <p className="text-sm leading-relaxed text-[#111315]">{leader.takeawayForYou}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Lower Split: 5 Altman Principles vs Interactive 5-Point Critical Reading Filter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <h3 className="font-serif text-2xl font-semibold text-[#111315] mb-2">
              5 nguyên tắc quản lý Sam Altman đề xuất
            </h3>
            <p className="text-sm text-[#4A4F55] leading-relaxed mb-6">
              Lưu ý quan trọng: đây là <strong className="font-medium text-[#111315]">đề xuất chính sách</strong> của người đứng đầu OpenAI (ngày 23/12/2026), chưa phải luật hay giới hạn kỹ thuật đang có hiệu lực.
            </p>
            <ol className="border-t border-[#E3E5E7]">
              {ALTMAN_PRINCIPLES.map((p) => (
                <li
                  key={p.num}
                  className="py-4 border-b border-[#E3E5E7] flex items-start gap-4"
                >
                  <span className="font-mono text-xs text-[#666D75] pt-1 tabular-nums shrink-0">
                    {p.num}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-[#111315]">{p.title}</h4>
                    <p className="text-sm text-[#4A4F55] mt-1 leading-relaxed">{p.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6 bg-[#F6F6F4] border border-[#E3E5E7] rounded-lg p-6 md:p-8">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-medium text-[#1E3A8A] mb-1">
                  Bộ lọc đọc tin tỉnh táo
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#111315]">
                  5 điểm kiểm chứng trước khi tin một tiêu đề AI
                </h3>
              </div>
              <span className="font-mono text-sm font-medium text-[#111315] tabular-nums shrink-0 pt-1">
                {checkedIds.length}/5
              </span>
            </div>

            <div className="space-y-3">
              {CRITICAL_CHECKS.map((item) => {
                const checked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleCheck(item.id)}
                    aria-pressed={checked}
                    className={`w-full text-left p-4 rounded-md border transition-colors duration-150 flex items-start gap-3.5 cursor-pointer ${
                      checked
                        ? 'bg-white border-[#1E3A8A]/40'
                        : 'bg-white/70 border-[#E3E5E7] hover:bg-white'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 border transition-colors ${
                        checked
                          ? 'bg-[#1E3A8A] border-[#1E3A8A] text-white'
                          : 'bg-white border-[#C9CDD2]'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-[#111315] leading-snug">
                        {item.title}
                      </div>
                      <p className="text-xs text-[#4A4F55] mt-1 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-[#E3E5E7] flex items-center justify-between gap-4">
              <p className="text-xs text-[#4A4F55] leading-relaxed">
                {checkedIds.length === 5
                  ? 'Bạn đã kiểm tra đủ 5 lớp lọc — đủ cơ sở để phản ứng bình tĩnh trước tin công nghệ nóng.'
                  : `Đánh dấu thêm ${5 - checkedIds.length} tiêu chí khi bạn đọc bất kỳ phát biểu nào về năng lực AI.`}
              </p>
              <button
                type="button"
                onClick={() =>
                  setCheckedIds(
                    checkedIds.length === 5 ? [] : CRITICAL_CHECKS.map((c) => c.id)
                  )
                }
                className="text-xs font-medium text-[#1E3A8A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                {checkedIds.length === 5 ? 'Bỏ chọn' : 'Chọn tất cả'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
