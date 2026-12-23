import { useState, useMemo } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { FEATURED_REFERENCE_CASES, REFERENCE_REGIONS } from '../data/pacData';
import ResilientImage from '../components/ResilientImage';

interface ReferencesPageProps {
  onNavigate: (path: string) => void;
}

export default function ReferencesPage({ onNavigate }: ReferencesPageProps) {
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [query, setQuery] = useState<string>('');

  const filteredRegions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REFERENCE_REGIONS.filter((region) =>
      selectedRegion === 'all' ? true : region.id === selectedRegion
    )
      .map((region) => ({
        ...region,
        projects: q
          ? region.projects.filter(
              (p) =>
                p.name.toLowerCase().includes(q) ||
                (p.highlight && p.highlight.toLowerCase().includes(q)) ||
                region.label.toLowerCase().includes(q)
            )
          : region.projects,
      }))
      .filter((region) => region.projects.length > 0);
  }, [selectedRegion, query]);

  const totalShown = filteredRegions.reduce((sum, r) => sum + r.projects.length, 0);

  return (
    <div className="animate-page-enter">
      {/* Banner */}
      <section className="bg-[#07162B] bg-tech-grid-dark py-14 sm:py-18 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-sky-400">ตัวอย่างผลงานที่ผ่านมา · References</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            ผลงานการติดตั้งจริงทั่วประเทศไทยและต่างประเทศ
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 leading-relaxed">
            ได้รับความไว้วางใจจากโรงแรมระดับ 5 ดาว รีสอร์ต คอนโดมิเนียม สปา ฟิตเนส
            และสถานประกอบการชั้นนำกว่า 50 โครงการ
          </p>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="bg-white py-14 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">โครงการเด่นแนะนำ</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURED_REFERENCE_CASES.map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <ResilientImage
                  src={item.realImage}
                  fallbackSrc={item.fallbackImage}
                  alt={item.name}
                  className="aspect-[16/10] w-full bg-slate-100"
                />
                <div className="p-6">
                  <p className="text-xs font-medium text-sky-700">
                    {item.sector} · {item.region}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-slate-950">{item.name}</h3>
                  <p className="mt-2 text-sm font-semibold text-slate-800">{item.system}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.outcome}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full Regional Client Directory */}
      <section className="bg-slate-50/70 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">
                รายชื่อโครงการและลูกค้าแยกตามภูมิภาค
              </h2>
              <p className="mt-1 text-sm text-slate-600 tabular-nums">
                แสดง {totalShown} โครงการจากรายชื่ออ้างอิงจริงของ PAC Engineering
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ค้นหาชื่อโรงแรม รีสอร์ต หรือจังหวัด..."
                aria-label="ค้นหาผลงาน"
                className="block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>
          </div>

          {/* Region Filter Tabs */}
          <div className="mt-6 flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedRegion('all')}
              className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                selectedRegion === 'all'
                  ? 'bg-[#07162B] text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-sky-300'
              }`}
            >
              ทุกภูมิภาค
            </button>
            {REFERENCE_REGIONS.map((region) => (
              <button
                key={region.id}
                type="button"
                onClick={() => setSelectedRegion(region.id)}
                className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                  selectedRegion === region.id
                    ? 'bg-[#07162B] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-sky-300'
                }`}
              >
                {region.label}
              </button>
            ))}
          </div>

          {/* Filtered Results */}
          {filteredRegions.length === 0 ? (
            <div className="mt-10 rounded-xl border border-slate-200 bg-white p-10 text-center">
              <p className="text-base font-semibold text-slate-900">
                ไม่พบชื่อโครงการที่ตรงกับ &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedRegion('all');
                }}
                className="mt-4 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
              >
                แสดงผลงานทั้งหมด
              </button>
            </div>
          ) : (
            <div className="mt-8 space-y-6">
              {filteredRegions.map((region) => (
                <div
                  key={region.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-950">{region.label}</h3>
                      <p className="text-xs text-slate-500">{region.englishLabel}</p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-sky-700 tabular-nums">
                      {region.projects.length} โครงการ
                    </span>
                  </div>

                  <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                    {region.projects.map((project) => (
                      <li
                        key={project.name}
                        className="flex flex-col border-b border-slate-100 pb-2.5 last:border-b-0 sm:border-b-0 sm:pb-0"
                      >
                        <span className="text-sm font-semibold text-slate-900">
                          {project.name}
                        </span>
                        {project.highlight && (
                          <span className="text-xs text-sky-700">{project.highlight}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Bottom CTA */}
          <div className="mt-12 rounded-2xl bg-[#07162B] p-8 text-white flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-bold">ต้องการให้โครงการของคุณประหยัดพลังงานได้จริง?</h3>
              <p className="mt-1 text-sm text-slate-300">
                ติดต่อทีมวิศวกร PAC Engineering เพื่อสำรวจหน้างานและรับคำปรึกษาฟรี
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-sky-600 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-500 transition-colors whitespace-nowrap shrink-0"
            >
              <span>ติดต่อขอคำปรึกษา</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
