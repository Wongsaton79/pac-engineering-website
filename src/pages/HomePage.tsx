import { useState, useEffect } from 'react';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import {
  HERO_SLIDES,
  PRODUCTS,
  ENGINEERING_SERVICES,
  ARTICLE_ITEMS,
  NEWS_ITEMS,
  COMPANY_INFO,
} from '../data/pacData';
import ResilientImage from '../components/ResilientImage';
import ProductVisual from '../components/ProductVisual';
import EnergySavingsCalculator from '../components/EnergySavingsCalculator';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onInquire: (productLabel: string, message?: string) => void;
}

const PRESTIGE_CLIENTS = [
  'Four Seasons Resort Chiangmai',
  'InterContinental Hua Hin',
  'Six Senses Samui',
  'Anantara Golden Triangle',
  'Gangehi Island Resort, Maldives',
  'The Tongsai Bay Ko Samui',
  'Glacire Hotel Khon Kaen',
  'โรงเบียร์เยอรมันตะวันแดง',
  'เดอะ ปาส เขาใหญ่',
  'Health Land Spa',
];

export default function HomePage({ onNavigate, onInquire }: HomePageProps) {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeSlideIdx];
  const flagshipProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="animate-page-enter">
      {/* 1. Modern Clean-Tech Architectural Hero */}
      <section className="relative overflow-hidden bg-white bg-tech-grid border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 lg:px-8 lg:pt-18 lg:pb-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            {/* Left Narrative & Interactive Slide Switcher */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-sm font-semibold text-sky-700">
                  {COMPANY_INFO.legalNameTh}
                  <span aria-hidden="true" className="mx-2 text-slate-300">
                    /
                  </span>
                  <span className="text-slate-500">Clean-Tech HVAC &amp; Thermal Engineering</span>
                </p>

                <h1
                  className="mt-4 font-bold tracking-tight text-slate-950 leading-[1.12]"
                  style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)' }}
                >
                  {currentSlide.headline}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  {currentSlide.subheadline}
                </p>

                {/* Primary & Secondary Actions */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-sky-600 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-700 active:bg-sky-800 transition-colors whitespace-nowrap"
                  >
                    <span>ปรึกษาวิศวกรและขอใบเสนอราคา</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('/products')}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-sky-400 hover:text-sky-700 transition-colors whitespace-nowrap"
                  >
                    <span>สำรวจผลิตภัณฑ์</span>
                  </button>
                </div>
              </div>

              {/* Interactive Slide Selector (Clean Segmented Control) */}
              <div className="mt-10 pt-6 border-t border-slate-200/90">
                <div
                  role="tablist"
                  aria-label="หัวข้อหลัก PAC Engineering"
                  className="grid grid-cols-1 gap-2 sm:grid-cols-3"
                >
                  {HERO_SLIDES.map((slide, idx) => {
                    const active = idx === activeSlideIdx;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveSlideIdx(idx)}
                        className={`rounded-lg px-3.5 py-2.5 text-left transition-colors duration-150 ${
                          active
                            ? 'bg-[#07162B] text-white'
                            : 'bg-slate-100/90 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                        }`}
                      >
                        <span
                          className={`block font-mono text-[11px] tabular-nums ${
                            active ? 'text-sky-400' : 'text-slate-400'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="mt-0.5 block text-xs font-semibold truncate">
                          {slide.tabLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Obsidian-Navy Architectural Focal Frame */}
            <div className="lg:col-span-6">
              <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-[#07162B] border border-slate-800 shadow-xl">
                <div className="relative h-64 sm:h-80 lg:flex-1 lg:min-h-[340px] w-full">
                  <ResilientImage
                    src={currentSlide.fallbackImage}
                    fallbackSrc={currentSlide.realImage}
                    alt={currentSlide.headline}
                    loading="eager"
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07162B] via-[#07162B]/25 to-transparent" />
                </div>

                <div className="grid grid-cols-1 gap-4 px-6 pb-6 pt-3 sm:grid-cols-2 sm:items-end">
                  <div>
                    <p className="font-mono text-3xl font-bold tracking-tight text-sky-400 tabular-nums">
                      {currentSlide.statValue}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {currentSlide.statLabel}
                    </p>
                  </div>
                  <div className="flex flex-col sm:items-end justify-end">
                    <a
                      href={`tel:${COMPANY_INFO.officePhoneRaw}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-sky-300 transition-colors tabular-nums"
                    >
                      <Phone className="h-4 w-4 text-sky-400 shrink-0" />
                      <span>โทร {COMPANY_INFO.officePhone}</span>
                    </a>
                    <p className="mt-0.5 text-xs text-slate-400 tabular-nums">
                      สายด่วน {COMPANY_INFO.mobilePhones[0].display}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Quantitative Engineering Proof Strip */}
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                val: '500%',
                title: 'ประหยัดไฟกว่าฮีตเตอร์ไฟฟ้า',
                sub: 'สำหรับระบบปรับอุณหภูมิสระว่ายน้ำ PAC Pooltemper',
              },
              {
                val: '10–30%',
                title: 'ลดค่าไฟฟ้าเครื่องปรับอากาศเพิ่ม',
                sub: 'เมื่อติดตั้ง PAC Frenergy ควบคู่ระบบแอร์',
              },
              {
                val: '8 ระบบ',
                title: 'บริการวิศวกรรมครบวงจร',
                sub: 'Chiller · Heat Pump · Solar VRF · Heat Recovery',
              },
              {
                val: '15 ปี',
                title: 'อายุการใช้งานคอยล์ไทเทเนียม',
                sub: 'ทนกัดกร่อนทั้งสระระบบคลอรีนและระบบเกลือ',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white p-6">
                <p className="font-mono text-2xl font-bold text-sky-600 tabular-nums">
                  {item.val}
                </p>
                <p className="mt-1.5 text-sm font-bold text-slate-900">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Flagship Products Asymmetric Bento Section */}
      <section className="bg-slate-50/70 py-16 sm:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-sky-700">ผลิตภัณฑ์เรือธงของ PAC Engineering</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                เทคโนโลยีประหยัดพลังงานที่ออกแบบมาเพื่อลดค่าไฟจริง
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900 transition-colors whitespace-nowrap shrink-0"
            >
              <span>ดูผลิตภัณฑ์ทั้งหมด ({PRODUCTS.length} รุ่น)</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {flagshipProducts.map((product, index) => (
              <article
                key={product.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors duration-200 hover:border-sky-400 ${
                  index === 0 ? 'lg:col-span-6' : 'lg:col-span-3'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onNavigate(`/products/${product.id}`)}
                  className="block w-full text-left"
                >
                  <ProductVisual
                    product={product}
                    className={index === 0 ? 'aspect-[16/10] w-full' : 'aspect-[4/3] w-full'}
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-medium text-sky-700">
                        {product.categoryLabel} · {product.series}
                      </p>
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-slate-950">{product.name}</h3>
                    <p className="mt-0.5 text-sm font-medium text-slate-600">
                      {product.thaiName}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/products/${product.id}`)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-sky-700 hover:text-sky-900"
                    >
                      <span>รายละเอียดและสเปค</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onInquire(`${product.name} (${product.thaiName})`)}
                      className="rounded-lg bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-sky-600 hover:text-white transition-colors"
                    >
                      ขอราคา
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services Compact Teaser + Interactive Energy Calculator */}
      <section className="bg-white py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-sky-700">บริการวิศวกรรมครบทั้ง 8 ระบบ</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                ออกแบบ ติดตั้ง และปรับปรุงระบบประหยัดพลังงานสำหรับทุกอาคาร
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900 whitespace-nowrap"
            >
              <span>ดูบริการทั้งหมด 8 ระบบ</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {ENGINEERING_SERVICES.map((srv) => (
              <button
                key={srv.id}
                type="button"
                onClick={() => onNavigate('/services')}
                className="group bg-white p-5 text-left transition-colors hover:bg-sky-50/60"
              >
                <span className="font-mono text-xs font-bold text-sky-600 tabular-nums">
                  {srv.number}.
                </span>
                <h3 className="mt-2 text-sm font-bold text-slate-950 group-hover:text-sky-800">
                  {srv.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{srv.englishTitle}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Energy Savings Calculator */}
      <EnergySavingsCalculator
        onSendEstimateToContact={(summary, productInterest) =>
          onInquire(productInterest, summary)
        }
      />

      {/* 5. Deep Obsidian-Navy Prestige Client Band */}
      <section className="bg-[#07162B] bg-tech-grid-dark py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-sky-400">ความไว้วางใจระดับประเทศและต่างประเทศ</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                ติดตั้งจริงในโรงแรม 5 ดาว รีสอร์ต และองค์กรชั้นนำกว่า 50 แห่ง
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/references')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-500 transition-colors whitespace-nowrap shrink-0"
            >
              <span>ดูรายชื่อผลงานทั้งหมดแยกภูมิภาค</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {PRESTIGE_CLIENTS.map((client) => (
              <div
                key={client}
                className="flex items-center justify-center rounded-xl border border-slate-800 bg-[#0C2340]/80 px-4 py-4 text-center text-xs sm:text-sm font-medium text-slate-200"
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Knowledge Hub Preview (Articles, News & FAQ) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-sky-700">คลังความรู้ ข่าวสาร และคำถามที่พบบ่อย</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                อัปเดตองค์ความรู้ด้านพลังงานสะอาดจาก PAC Engineering
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
              <button
                type="button"
                onClick={() => onNavigate('/articles')}
                className="text-sky-700 hover:text-sky-900"
              >
                บทความทั้งหมด
              </button>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <button
                type="button"
                onClick={() => onNavigate('/news')}
                className="text-sky-700 hover:text-sky-900"
              >
                ข่าวสารทั้งหมด
              </button>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <button
                type="button"
                onClick={() => onNavigate('/faq')}
                className="text-sky-700 hover:text-sky-900"
              >
                คำถามที่พบบ่อย
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ARTICLE_ITEMS.slice(0, 2).map((article) => (
              <article
                key={article.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white hover:border-sky-300 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onNavigate(`/articles/${article.id}`)}
                  className="block w-full text-left"
                >
                  <ResilientImage
                    src={article.realImage}
                    fallbackSrc={article.fallbackImage}
                    alt={article.title}
                    className="aspect-[16/10] w-full bg-slate-100"
                    imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      <span className="text-sky-700">บทความ</span> · {article.category} ·{' '}
                      {article.readTime}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-slate-950 leading-snug">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 line-clamp-3">{article.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/articles/${article.id}`)}
                    className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-sky-700 hover:text-sky-900"
                  >
                    <span>อ่านบทความฉบับเต็ม</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}

            {/* Right Column: Latest News List + FAQ Shortcut */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-6">
              <div>
                <p className="text-xs font-semibold text-sky-700">ข่าวสารล่าสุด</p>
                <ul className="mt-4 divide-y divide-slate-200">
                  {NEWS_ITEMS.map((news) => (
                    <li key={news.id} className="py-3.5 first:pt-0">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/news/${news.id}`)}
                        className="group text-left"
                      >
                        <p className="text-xs text-slate-500">{news.category}</p>
                        <p className="mt-1 text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors leading-snug">
                          {news.title}
                        </p>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <p className="text-sm font-bold text-slate-900">มีข้อสงสัยเรื่องการติดตั้ง?</p>
                <p className="mt-1 text-xs text-slate-600">
                  ดูคำตอบจากทีมวิศวกรเรื่อง PAC Frenergy และ PAC Pooltemper
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/faq')}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900"
                >
                  <span>เปิดหน้าคำถามที่พบบ่อย (FAQs)</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
