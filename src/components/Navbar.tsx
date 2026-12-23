import { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/pacData';
import PacLogo from './PacLogo';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const KNOWLEDGE_LINKS = [
  { path: '/news', label: 'ข่าวสาร', desc: 'อัปเดตข่าวพลังงานและอุตสาหกรรม' },
  { path: '/articles', label: 'บทความ', desc: 'สาระความรู้พลังงานแสงอาทิตย์และประหยัดไฟ' },
  { path: '/faq', label: 'คำถามที่พบบ่อย', desc: 'ตอบข้อสงสัย PAC Frenergy และ Pooltemper' },
];

export default function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [knowledgeOpen, setKnowledgeOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setKnowledgeOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const isKnowledgeActive =
    currentPath.startsWith('/news') ||
    currentPath.startsWith('/articles') ||
    currentPath.startsWith('/faq');

  const isPathActive = (target: string) => {
    if (target === '/') return currentPath === '/';
    return currentPath === target || currentPath.startsWith(`${target}/`);
  };

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    setKnowledgeOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/90 shadow-xs'
          : 'bg-white/95 backdrop-blur-md border-b border-slate-200/70'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Real PAC Engineering Brand Logo */}
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          aria-label="กลับสู่หน้าแรก PAC Engineering"
          className="inline-flex items-center shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
        >
          <PacLogo variant="light" />
        </button>

        {/* Zone 2: Clean Single-Line Multi-Page Navigation */}
        <nav
          aria-label="เมนูนำทางหลัก"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('/products')}
            className={`py-1.5 border-b-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
              isPathActive('/products')
                ? 'border-sky-600 text-sky-700 font-semibold'
                : 'border-transparent hover:text-sky-700 hover:border-sky-300'
            }`}
          >
            ผลิตภัณฑ์
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/services')}
            className={`py-1.5 border-b-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
              isPathActive('/services')
                ? 'border-sky-600 text-sky-700 font-semibold'
                : 'border-transparent hover:text-sky-700 hover:border-sky-300'
            }`}
          >
            บริการของเรา
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/references')}
            className={`py-1.5 border-b-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
              isPathActive('/references')
                ? 'border-sky-600 text-sky-700 font-semibold'
                : 'border-transparent hover:text-sky-700 hover:border-sky-300'
            }`}
          >
            ผลงาน
          </button>

          {/* Knowledge Hub Dropdown (ข่าวสาร / บทความ / คำถามที่พบบ่อย) */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setKnowledgeOpen((prev) => !prev)}
              aria-expanded={knowledgeOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 py-1.5 border-b-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                isKnowledgeActive
                  ? 'border-sky-600 text-sky-700 font-semibold'
                  : 'border-transparent hover:text-sky-700 hover:border-sky-300'
              }`}
            >
              <span>คลังความรู้</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  knowledgeOpen ? 'rotate-180 text-sky-600' : ''
                }`}
              />
            </button>

            {knowledgeOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-2 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-xl"
              >
                {KNOWLEDGE_LINKS.map((item) => (
                  <button
                    key={item.path}
                    type="button"
                    role="menuitem"
                    onClick={() => handleLinkClick(item.path)}
                    className={`flex w-full flex-col rounded-lg px-3.5 py-2.5 text-left transition-colors ${
                      isPathActive(item.path)
                        ? 'bg-sky-50 text-sky-800'
                        : 'text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-sm font-semibold">{item.label}</span>
                    <span className="mt-0.5 text-xs text-slate-500">{item.desc}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('/about')}
            className={`py-1.5 border-b-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
              isPathActive('/about')
                ? 'border-sky-600 text-sky-700 font-semibold'
                : 'border-transparent hover:text-sky-700 hover:border-sky-300'
            }`}
          >
            เกี่ยวกับเรา
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/contact')}
            className={`hidden sm:inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
              isPathActive('/contact')
                ? 'bg-[#07162B] text-white'
                : 'bg-sky-600 text-white hover:bg-sky-700 active:bg-sky-800'
            }`}
          >
            ติดต่อเรา / ขอราคา
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Full Multi-Page Drawer */}
      {mobileOpen && (
        <div className="max-h-[82vh] overflow-y-auto border-t border-slate-200 bg-white lg:hidden">
          <nav aria-label="เมนูมือถือ" className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <div className="flex flex-col divide-y divide-slate-100">
              {[
                { path: '/', label: 'หน้าแรก' },
                { path: '/products', label: 'ผลิตภัณฑ์ทั้งหมด' },
                { path: '/services', label: 'บริการของเรา (8 ระบบ)' },
                { path: '/references', label: 'ผลงานที่ผ่านมา' },
                { path: '/news', label: 'ข่าวสาร' },
                { path: '/articles', label: 'บทความพลังงาน' },
                { path: '/faq', label: 'คำถามที่พบบ่อย (FAQ)' },
                { path: '/about', label: 'เกี่ยวกับเรา' },
                { path: '/contact', label: 'ติดต่อเรา / ขอใบเสนอราคา' },
              ].map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleLinkClick(item.path)}
                  className={`flex min-h-[46px] w-full items-center justify-between py-2.5 text-left text-base font-medium transition-colors ${
                    isPathActive(item.path)
                      ? 'text-sky-700 font-semibold'
                      : 'text-slate-800 hover:text-sky-700'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleLinkClick('/contact')}
                className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700 transition-colors"
              >
                ขอใบเสนอราคาฟรี
              </button>
              <a
                href={`tel:${COMPANY_INFO.officePhoneRaw}`}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-5 py-3 text-sm font-semibold text-sky-900 hover:bg-sky-100 transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0 text-sky-600" />
                <span>โทร {COMPANY_INFO.officePhone}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
