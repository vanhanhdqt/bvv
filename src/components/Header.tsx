import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#so-sanh', label: 'So sánh' },
  { href: '#ban-chat-ai', label: 'Bản chất AI' },
  { href: '#tu-duy', label: 'Tư duy' },
  { href: '#lo-trinh', label: 'Lộ trình' },
  { href: '#nguon', label: 'Nguồn' },
];

export function Header() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E3E5E7]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#dau-trang"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileOpen(false);
          }}
          className="font-serif text-xl font-bold tracking-tight text-[#111315] whitespace-nowrap shrink-0"
        >
          Khác biệt
        </a>

        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A4F55]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
              className="hover:text-[#111315] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#111315]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#tu-danh-gia"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#tu-danh-gia');
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0"
          >
            Tự đánh giá
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#111315] rounded-md border border-[#E3E5E7] hover:bg-[#F6F6F4] transition-colors"
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle reading progress hairline */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-[#1E3A8A] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      {/* Mobile menu panel */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E3E5E7] bg-white px-5 py-4">
          <nav className="flex flex-col gap-1" aria-label="Điều hướng di động">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="py-2.5 text-sm font-medium text-[#111315] border-b border-[#E3E5E7]/70 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#tu-danh-gia"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#tu-danh-gia');
              }}
              className="mt-3 inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-md"
            >
              Tự đánh giá bản thân
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
