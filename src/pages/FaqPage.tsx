import { useState, useMemo } from 'react';
import { ChevronDown, Search, Phone, ArrowRight, Check } from 'lucide-react';
import { COMPANY_INFO, FAQ_ITEMS } from '../data/pacData';

interface FaqPageProps {
  onNavigate: (path: string) => void;
}

type FaqFilter = 'all' | 'frenergy' | 'pooltemper' | 'general';

export default function FaqPage({ onNavigate }: FaqPageProps) {
  const [filter, setFilter] = useState<FaqFilter>('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchCat = filter === 'all' || item.category === filter;
      const matchText =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        (item.bullets && item.bullets.some((b) => b.toLowerCase().includes(q)));
      return matchCat && matchText;
    });
  }, [filter, query]);

  return (
    <div className="animate-page-enter">
      {/* Header Banner */}
      <section className="bg-[#07162B] bg-tech-grid-dark py-14 sm:py-18 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-sky-400">คลังความรู้ PAC Engineering</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            คำถามที่พบบ่อย (FAQs)
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 leading-relaxed">
            รวมคำตอบจากทีมวิศวกรเกี่ยวกับการทำงานของเครื่องทำน้ำร้อนจากแอร์ PAC Frenergy,
            ฮีทปั๊มสระว่ายน้ำ PAC Pooltemper และการติดตั้งระบบประหยัดพลังงาน
          </p>

          {/* Knowledge Hub Sub-Nav */}
          <div className="mt-8 inline-flex flex-wrap gap-1 rounded-xl bg-white/10 p-1">
            {[
              { path: '/news', label: 'ข่าวสาร', active: false },
              { path: '/articles', label: 'บทความ', active: false },
              { path: '/faq', label: 'คำถามที่พบบ่อย (FAQs)', active: true },
            ].map((tab) => (
              <button
                key={tab.path}
                type="button"
                onClick={() => onNavigate(tab.path)}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                  tab.active
                    ? 'bg-white text-[#07162B]'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Search, Filter & Accordion */}
      <section className="bg-slate-50/70 py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all' as const, label: 'ทั้งหมด' },
                { id: 'frenergy' as const, label: 'PAC Frenergy' },
                { id: 'pooltemper' as const, label: 'PAC Pooltemper' },
                { id: 'general' as const, label: 'บริการและติดตั้ง' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                    filter === tab.id
                      ? 'bg-[#07162B] text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-sky-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ค้นหาคำถาม..."
                aria-label="ค้นหาคำถามที่พบบ่อย"
                className="block min-h-[42px] w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>
          </div>

          <div className="mt-8 space-y-3">
            {filteredFaqs.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                <p className="text-sm font-semibold text-slate-800">
                  ไม่พบคำถามที่ตรงกับ &ldquo;{query}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setFilter('all');
                  }}
                  className="mt-3 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700"
                >
                  แสดงคำถามทั้งหมด
                </button>
              </div>
            ) : (
              filteredFaqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`overflow-hidden rounded-xl border bg-white transition-colors ${
                      isOpen ? 'border-sky-400' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 p-5 sm:p-6 text-left"
                    >
                      <div>
                        <p className="text-xs font-medium text-sky-700">{faq.categoryLabel}</p>
                        <h2 className="mt-1 text-base font-bold text-slate-950 leading-snug">
                          {faq.question}
                        </h2>
                      </div>
                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-sky-600' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-100 bg-slate-50/50 px-5 pb-6 pt-4 sm:px-6">
                        <p className="text-sm leading-relaxed text-slate-700">{faq.answer}</p>
                        {faq.bullets && (
                          <ul className="mt-4 space-y-2">
                            {faq.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-start gap-2.5 text-sm text-slate-700"
                              >
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Direct Engineer Consultation CTA */}
          <div className="mt-12 rounded-2xl bg-[#07162B] p-6 sm:p-8 text-white flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold">ยังมีคำถามเชิงเทคนิคเพิ่มเติม?</h3>
              <p className="mt-1 text-sm text-slate-300">
                พูดคุยกับวิศวกร PAC Engineering โดยตรงเพื่อประเมินขนาดเครื่องให้เหมาะกับหน้างานของคุณ
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={`tel:${COMPANY_INFO.officePhoneRaw}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 tabular-nums"
              >
                <Phone className="h-4 w-4 text-sky-400" />
                <span>{COMPANY_INFO.officePhone}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-500 whitespace-nowrap"
              >
                <span>ส่งคำถามถึงวิศวกร</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
