import { useEffect, useState } from 'react';
import { Check, Copy, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  PRACTICAL_WORKFLOW_STEPS,
  type ActionStatus,
  type RoadmapAction,
} from '../data/reportData';

interface RoadmapSectionProps {
  actions: RoadmapAction[];
  onCycleStatus: (id: string) => void;
  onAddCustom: (title: string, category: string) => void;
  onDelete: (id: string) => void;
  onReset: () => void;
}

type StatusFilter = 'all' | ActionStatus;

const STATUS_META: Record<ActionStatus, { label: string; nextHint: string }> = {
  todo: { label: 'Chưa bắt đầu', nextHint: 'Nhấn để chuyển sang Đang rèn' },
  in_progress: { label: 'Đang rèn', nextHint: 'Nhấn để đánh dấu Hoàn thành' },
  done: { label: 'Hoàn thành', nextHint: 'Nhấn để quay lại Chưa bắt đầu' },
};

const CUSTOM_CATEGORIES = [
  'Tư duy đánh giá',
  'Thiết kế công việc',
  'Đảm bảo chất lượng',
  'Trách nhiệm & kiểm soát',
  'Kiểm chứng độc lập',
];

const NOTES_STORAGE_KEY = 'khacbiet_reflection_notes_v1';

export function RoadmapSection({
  actions,
  onCycleStatus,
  onAddCustom,
  onDelete,
  onReset,
}: RoadmapSectionProps) {
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState(CUSTOM_CATEGORIES[1]);
  const [copied, setCopied] = useState(false);
  const [notes, setNotes] = useState<string>(() => {
    try {
      return localStorage.getItem(NOTES_STORAGE_KEY) ?? '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, notes);
    } catch {
      // ignore storage errors
    }
  }, [notes]);

  const doneCount = actions.filter((a) => a.status === 'done').length;
  const inProgressCount = actions.filter((a) => a.status === 'in_progress').length;

  const filteredActions =
    filter === 'all' ? actions : actions.filter((a) => a.status === filter);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    onAddCustom(trimmed, newCategory);
    setNewTitle('');
  };

  const handleCopyMarkdown = async () => {
    const lines = [
      '# Lộ trình nâng cấp bản thân kỷ nguyên AI',
      `Tiến độ: ${doneCount}/${actions.length} hành động hoàn thành`,
      '',
      ...actions.map((a) => {
        const mark = a.status === 'done' ? 'x' : a.status === 'in_progress' ? '/' : ' ';
        return `- [${mark}] ${a.title} (${a.category} · ${STATUS_META[a.status].label})`;
      }),
    ];
    if (notes.trim()) {
      lines.push('', '## Ghi chú áp dụng cá nhân', notes.trim());
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in some contexts
    }
  };

  return (
    <section id="lo-trinh" className="scroll-mt-20 py-16 md:py-24 border-b border-[#E3E5E7]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#666D75] mb-3">
              Phần 05 · Lộ trình nâng cấp thực tế
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#111315] leading-tight">
              Chuyển nhận thức thành hành động hằng tuần
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4A4F55]">
              “AI có thể thay đổi mạnh cách con người làm việc ngay cả khi AGI chưa xuất hiện.” Bắt đầu từ quy trình cụ thể của chính bạn, tự động lưu trên trình duyệt.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#111315] bg-white border border-[#C9CDD2] hover:bg-[#F6F6F4] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#14532D]" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Đã sao chép Markdown' : 'Sao chép kế hoạch'}
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#4A4F55] hover:text-[#111315] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Mặc định
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Checklist */}
          <div className="lg:col-span-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#111315]">
              <div className="text-xs text-[#4A4F55] tabular-nums">
                <span className="font-semibold text-[#111315]">{doneCount}/{actions.length}</span> hoàn thành ·{' '}
                <span>{inProgressCount}</span> đang rèn
              </div>

              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F6F6F4] border border-[#E3E5E7] rounded-md">
                {(
                  [
                    { id: 'all', label: 'Tất cả' },
                    { id: 'todo', label: 'Chưa bắt đầu' },
                    { id: 'in_progress', label: 'Đang rèn' },
                    { id: 'done', label: 'Hoàn thành' },
                  ] as { id: StatusFilter; label: string }[]
                ).map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFilter(tab.id)}
                      className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                        active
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

            {filteredActions.length === 0 ? (
              <div className="py-10 text-center text-sm text-[#666D75] border-b border-[#E3E5E7]">
                Chưa có hành động nào trong mục này.
              </div>
            ) : (
              <ul className="divide-y divide-[#E3E5E7] border-b border-[#E3E5E7]">
                {filteredActions.map((action) => {
                  const meta = STATUS_META[action.status];
                  return (
                    <li
                      key={action.id}
                      className="py-4 flex items-start justify-between gap-4"
                    >
                      <button
                        type="button"
                        onClick={() => onCycleStatus(action.id)}
                        title={meta.nextHint}
                        className="flex items-start gap-3.5 text-left flex-1 min-w-0 cursor-pointer group"
                      >
                        <span
                          className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 border transition-colors ${
                            action.status === 'done'
                              ? 'bg-[#14532D] border-[#14532D] text-white'
                              : action.status === 'in_progress'
                              ? 'bg-[#1E3A8A]/10 border-[#1E3A8A] text-[#1E3A8A]'
                              : 'bg-white border-[#C9CDD2] group-hover:border-[#111315]'
                          }`}
                        >
                          {action.status === 'done' && <Check className="w-3.5 h-3.5" />}
                          {action.status === 'in_progress' && (
                            <span className="w-2 h-2 rounded-sm bg-[#1E3A8A]" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`text-sm font-medium leading-relaxed ${
                              action.status === 'done'
                                ? 'line-through text-[#666D75]'
                                : 'text-[#111315]'
                            }`}
                          >
                            {action.title}
                          </div>
                          <div className="text-xs text-[#666D75] mt-1">
                            {action.category} · {action.source} · {meta.label}
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(action.id)}
                        aria-label={`Xóa ${action.title}`}
                        className="p-1.5 text-[#666D75] hover:text-[#111315] rounded transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            {/* Add custom action form */}
            <form onSubmit={handleCreate} className="mt-6 bg-[#F6F6F4] border border-[#E3E5E7] rounded-lg p-5">
              <label
                htmlFor="new-roadmap-title"
                className="block text-xs font-medium text-[#111315] mb-2"
              >
                Thêm hành động nâng cấp riêng của bạn
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="new-roadmap-title"
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ví dụ: Viết lại quy trình duyệt báo cáo tuần..."
                  className="flex-1 min-w-0 px-3.5 py-2 text-sm bg-white border border-[#C9CDD2] rounded-md text-[#111315] placeholder:text-[#666D75]/75 focus:outline-none focus:border-[#1E3A8A]"
                />
                <select
                  aria-label="Chọn nhóm năng lực"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="px-3 py-2 text-sm bg-white border border-[#C9CDD2] rounded-md text-[#111315] focus:outline-none focus:border-[#1E3A8A]"
                >
                  {CUSTOM_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Thêm
                </button>
              </div>
            </form>
          </div>

          {/* Right: 5-step workplace framework + reflection notes */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#111315] mb-2">
                Quy trình 5 bước áp dụng AI an toàn (Mục 8)
              </h3>
              <ol className="border-t border-[#E3E5E7] mt-4">
                {PRACTICAL_WORKFLOW_STEPS.map((step) => (
                  <li
                    key={step.num}
                    className="py-3.5 border-b border-[#E3E5E7] flex items-start gap-3.5"
                  >
                    <span className="font-mono text-xs text-[#666D75] pt-0.5 tabular-nums shrink-0">
                      {step.num}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-[#111315]">
                        {step.title}
                      </div>
                      <p className="text-xs text-[#4A4F55] mt-1 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <label
                htmlFor="reflection-notes"
                className="block font-serif text-xl font-semibold text-[#111315] mb-2"
              >
                Ghi chú áp dụng vào công việc của tôi
              </label>
              <p className="text-xs text-[#666D75] mb-3 leading-relaxed">
                Ghi lại 1 việc bạn sẽ giao AI hỗ trợ tuần này và 1 việc bạn tuyệt đối giữ quyền tự quyết.
              </p>
              <textarea
                id="reflection-notes"
                rows={5}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tuần này mình sẽ thử dùng AI để..., nhưng mình tự kiểm chứng và chịu trách nhiệm ở bước..."
                className="w-full p-3.5 text-sm leading-relaxed bg-[#F6F6F4] border border-[#E3E5E7] rounded-lg text-[#111315] placeholder:text-[#666D75]/75 focus:outline-none focus:bg-white focus:border-[#1E3A8A] resize-y"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
