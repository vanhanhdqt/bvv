import { useEffect, useMemo, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { Header } from './components/Header';
import { ComparisonSection } from './components/ComparisonSection';
import { NatureAndBenchmarksSection } from './components/NatureAndBenchmarksSection';
import { PerspectivesAndFilterSection } from './components/PerspectivesAndFilterSection';
import { SelfAssessmentSection } from './components/SelfAssessmentSection';
import { RoadmapSection } from './components/RoadmapSection';
import { SourcesSection } from './components/SourcesSection';
import {
  DEFAULT_ROADMAP,
  KEY_DISTINCTION_STRIP,
  type ActionStatus,
  type RoadmapAction,
} from './data/reportData';

const ROADMAP_STORAGE_KEY = 'khacbiet_roadmap_actions_v1';

export default function App() {
  const [actions, setActions] = useState<RoadmapAction[]>(() => {
    try {
      const saved = localStorage.getItem(ROADMAP_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as RoadmapAction[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_ROADMAP;
  });

  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(ROADMAP_STORAGE_KEY, JSON.stringify(actions));
    } catch {
      // ignore storage errors
    }
  }, [actions]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 2600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const existingTitles = useMemo(
    () => new Set(actions.map((a) => a.title)),
    [actions]
  );

  const handleAddAction = (title: string, category: string, source: string) => {
    setActions((prev) => {
      if (prev.some((a) => a.title === title)) return prev;
      return [
        ...prev,
        {
          id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          title,
          category,
          source,
          status: 'todo',
        },
      ];
    });
    setNotice('Đã thêm vào lộ trình nâng cấp của bạn.');
  };

  const handleAddCustomAction = (title: string, category: string) => {
    setActions((prev) => [
      {
        id: `custom-${Date.now()}`,
        title,
        category,
        source: 'Tự thêm',
        status: 'todo',
        isCustom: true,
      },
      ...prev,
    ]);
    setNotice('Đã thêm hành động mới vào lộ trình.');
  };

  const handleCycleStatus = (id: string) => {
    const order: ActionStatus[] = ['todo', 'in_progress', 'done'];
    setActions((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const nextIdx = (order.indexOf(a.status) + 1) % order.length;
        return { ...a, status: order[nextIdx] };
      })
    );
  };

  const handleDeleteAction = (id: string) => {
    setActions((prev) => prev.filter((a) => a.id !== id));
  };

  const handleResetRoadmap = () => {
    setActions(DEFAULT_ROADMAP);
    setNotice('Đã khôi phục lộ trình mặc định.');
  };

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div id="dau-trang" className="min-h-screen bg-white text-[#111315] flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Editorial Hero */}
        <section className="pt-14 pb-12 md:pt-20 md:pb-16 border-b border-[#E3E5E7]">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-8 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium tracking-wide text-[#666D75] mb-5">
                    Báo cáo kiểm chứng 25/12/2026 · Sam Altman &amp; năng lực AI
                  </p>
                  <h1 className="font-serif text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold leading-[1.1] tracking-tight text-[#111315]">
                    Tìm đúng sự khác biệt giữa AI và con người để nâng cấp bản thân
                  </h1>
                  <p className="mt-6 text-base md:text-lg leading-relaxed text-[#4A4F55] max-w-2xl">
                    Ngày 23/12/2026, Sam Altman nói AI đã “thông minh hơn con người ở một số khía cạnh quan trọng” — không phải mọi mặt, và chưa phải AGI. Bản đồ này giúp bạn nhìn rõ vùng AI vượt trội, lỗ hổng của các bài kiểm tra, và những năng lực chỉ con người mới gánh vác được.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => scrollTo('#tu-danh-gia')}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] transition-colors duration-150 rounded-md whitespace-nowrap cursor-pointer"
                  >
                    Bắt đầu tự đánh giá
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('#so-sanh')}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#111315] hover:text-[#1E3A8A] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <span>Xem bản đồ so sánh</span>
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right: Editorial Key Framing Card (minimal typographic composition) */}
              <div className="lg:col-span-4 bg-[#F6F6F4] border border-[#E3E5E7] rounded-lg p-6 md:p-7 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#666D75] mb-3">
                    Trọng tâm đọc hiểu
                  </p>
                  <p className="font-serif text-xl font-medium text-[#111315] leading-snug">
                    Giữ nguyên giới hạn “ở một số khía cạnh”
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4F55]">
                    Không suy rộng thành AI giỏi hơn con người ở mọi việc. Sức mạnh nâng cấp nằm ở việc chuyển câu hỏi mơ hồ thành tiêu chí kiểm chứng cụ thể.
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E3E5E7] space-y-2.5 text-xs text-[#4A4F55]">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[#666D75]">Phát biểu gốc</span>
                    <span className="font-medium text-[#111315] text-right">Sam Altman (X, 23/12/2026)</span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[#666D75]">Xác nhận độc lập</span>
                    <span className="font-medium text-[#111315] text-right">TechCrunch, AP / Guardian</span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[#666D75]">Mục tiêu trang</span>
                    <span className="font-medium text-[#1E3A8A] text-right">Đối chiếu &amp; hành động</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width 4-column Key Distinction Strip */}
            <div className="mt-12 pt-8 border-t border-[#111315] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {KEY_DISTINCTION_STRIP.map((item) => (
                <div key={item.label}>
                  <div className="font-serif text-2xl md:text-3xl font-semibold text-[#111315] tabular-nums">
                    {item.value}
                  </div>
                  <div className="text-sm font-medium text-[#111315] mt-1">
                    {item.label}
                  </div>
                  <p className="text-xs text-[#666D75] mt-1.5 leading-relaxed">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ComparisonSection
          onAddAction={handleAddAction}
          existingTitles={existingTitles}
        />

        <NatureAndBenchmarksSection />

        <PerspectivesAndFilterSection />

        <SelfAssessmentSection
          onAddAction={handleAddAction}
          existingTitles={existingTitles}
        />

        <RoadmapSection
          actions={actions}
          onCycleStatus={handleCycleStatus}
          onAddCustom={handleAddCustomAction}
          onDelete={handleDeleteAction}
          onReset={handleResetRoadmap}
        />

        <SourcesSection />
      </main>

      <footer className="bg-white border-t border-[#E3E5E7] py-8">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#666D75]">
          <div className="font-serif text-sm font-semibold text-[#111315]">
            Khác biệt
          </div>
          <div>
            Dựa trên báo cáo nghiên cứu &amp; kiểm chứng ngày 25/12/2026 · Dữ liệu tự đánh giá lưu cục bộ trên trình duyệt.
          </div>
        </div>
      </footer>

      {/* Quiet toast feedback when adding actions */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 text-sm font-medium text-white bg-[#111315] rounded-md shadow-sm whitespace-nowrap"
        >
          {notice}
        </div>
      )}
    </div>
  );
}
