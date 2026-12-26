import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { REPORT_SOURCES } from '../data/reportData';

export function SourcesSection() {
  const [showRawReport, setShowRawReport] = useState(false);
  const [rawText, setRawText] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleToggleReport = async () => {
    const next = !showRawReport;
    setShowRawReport(next);
    if (next && rawText === null && !loading) {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          '/assets/aistudio/nghien_cuu_sam_altman_ai_2026-12-25_7dd7455d.md'
        );
        if (!res.ok) throw new Error('Không thể tải tệp báo cáo gốc.');
        const text = await res.text();
        setRawText(text);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Đã xảy ra lỗi khi đọc tài liệu gốc.'
        );
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <section id="nguon" className="scroll-mt-20 py-16 md:py-24 bg-[#F6F6F4]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        {/* Closing pull quote from report §9 */}
        <blockquote className="py-10 md:py-14 border-y border-[#111315]/20 mb-16 max-w-4xl mx-auto text-center">
          <p className="font-serif italic text-2xl md:text-3xl text-[#111315] leading-relaxed">
            “Ai đặt ra tiêu chuẩn, ai kiểm chứng mức độ an toàn, ai chịu trách nhiệm khi xảy ra thiệt hại, và lợi ích của công nghệ được phân phối như thế nào?”
          </p>
          <footer className="mt-5 text-xs text-[#666D75] tracking-wide">
            Kết luận nghiên cứu · Báo cáo kiểm chứng phát biểu Sam Altman, 25/12/2026
          </footer>
        </blockquote>

        {/* Sources Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#666D75] mb-3">
              Phần 06 · Nguồn tham khảo & kiểm chứng
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#111315]">
              8 nguồn đối chiếu trong báo cáo gốc
            </h2>
          </div>

          <button
            type="button"
            onClick={handleToggleReport}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#111315] bg-white border border-[#C9CDD2] hover:bg-[#EAECEF]/50 rounded-md transition-colors self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            {showRawReport ? 'Thu gọn báo cáo gốc' : 'Đọc toàn văn báo cáo'}
            {showRawReport ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        </div>

        <ol className="bg-white border border-[#E3E5E7] rounded-lg divide-y divide-[#E3E5E7]">
          {REPORT_SOURCES.map((source) => (
            <li
              key={source.id}
              className="p-4 md:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-4 min-w-0">
                <span className="font-mono text-xs text-[#666D75] pt-0.5 tabular-nums shrink-0">
                  0{source.id}.
                </span>
                <div className="min-w-0">
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#111315] hover:text-[#1E3A8A] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{source.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#666D75]" />
                  </a>
                  <div className="text-xs text-[#666D75] mt-0.5">
                    {source.publisher} · {source.date}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-4 text-xs text-[#666D75] leading-relaxed max-w-3xl">
          Ghi chú phương pháp: Báo cáo phân biệt phát biểu trực tiếp, nội dung báo chí thuật lại, quan điểm của các cá nhân và nhận định phân tích. Các liên kết phản ánh nguồn được tìm thấy tại thời điểm lập báo cáo (25/12/2026).
        </p>

        {/* Expandable original report markdown reader */}
        {showRawReport && (
          <div className="mt-8 bg-white border border-[#E3E5E7] rounded-lg p-6 md:p-8">
            <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#E3E5E7]">
              <h3 className="font-serif text-lg font-semibold text-[#111315]">
                Tài liệu đính kèm nguyên bản
              </h3>
              <a
                href="/assets/aistudio/nghien_cuu_sam_altman_ai_2026-12-25_7dd7455d.md"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#1E3A8A] hover:underline whitespace-nowrap"
              >
                Mở tệp .md
              </a>
            </div>
            {loading && (
              <p className="text-sm text-[#666D75]">Đang tải nội dung báo cáo...</p>
            )}
            {error && <p className="text-sm text-[#991B1B]">{error}</p>}
            {rawText && (
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#4A4F55] max-w-3xl">
                {rawText}
              </pre>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
