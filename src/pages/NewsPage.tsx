import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NEWS_ITEMS } from '../data/pacData';
import ResilientImage from '../components/ResilientImage';

interface NewsPageProps {
  newsId?: string;
  onNavigate: (path: string) => void;
}

export default function NewsPage({ newsId, onNavigate }: NewsPageProps) {
  const activeNews = newsId ? NEWS_ITEMS.find((n) => n.id === newsId) : undefined;

  if (activeNews) {
    const otherNews = NEWS_ITEMS.filter((n) => n.id !== activeNews.id);

    return (
      <div className="animate-page-enter bg-white">
        <div className="border-b border-slate-200 bg-slate-50/70">
          <div className="mx-auto max-w-4xl px-4 py-3.5 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => onNavigate('/news')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-sky-700"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>กลับสู่หน้ารวมข่าวสาร</span>
            </button>
          </div>
        </div>

        <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-semibold text-sky-700">
            ข่าวสาร · {activeNews.category} · {activeNews.date}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl leading-tight">
            {activeNews.title}
          </h1>

          <ResilientImage
            src={activeNews.realImage}
            fallbackSrc={activeNews.fallbackImage}
            alt={activeNews.title}
            className="mt-8 aspect-[16/9] w-full rounded-2xl border border-slate-200 bg-slate-100"
          />

          <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700">
            {activeNews.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Related News */}
          <div className="mt-14 border-t border-slate-200 pt-10">
            <h2 className="text-lg font-bold text-slate-950">ข่าวสารอื่นที่น่าสนใจ</h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {otherNews.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(`/news/${item.id}`)}
                  className="group rounded-xl border border-slate-200 bg-slate-50/60 p-5 text-left hover:border-sky-300 transition-colors"
                >
                  <p className="text-xs text-sky-700">{item.category}</p>
                  <p className="mt-1.5 text-base font-bold text-slate-950 group-hover:text-sky-700">
                    {item.title}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="animate-page-enter">
      {/* Header Banner */}
      <section className="bg-[#07162B] bg-tech-grid-dark py-14 sm:py-18 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-sky-400">คลังความรู้ PAC Engineering</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            ข่าวสารทั้งหมด
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 leading-relaxed">
            ติดตามข่าวสารความเคลื่อนไหวด้านพลังงาน เศรษฐกิจ และความร่วมมือที่เกี่ยวข้องจากเว็บไซต์หลัก PAC Engineering
          </p>

          {/* Sub-navigation within Knowledge Hub */}
          <div className="mt-8 inline-flex flex-wrap gap-1 rounded-xl bg-white/10 p-1">
            {[
              { path: '/news', label: 'ข่าวสาร', active: true },
              { path: '/articles', label: 'บทความ', active: false },
              { path: '/faq', label: 'คำถามที่พบบ่อย (FAQs)', active: false },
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

      {/* News Cards Grid */}
      <section className="bg-slate-50/70 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {NEWS_ITEMS.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white hover:border-sky-400 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onNavigate(`/news/${item.id}`)}
                  className="block w-full text-left"
                >
                  <ResilientImage
                    src={item.realImage}
                    fallbackSrc={item.fallbackImage}
                    alt={item.title}
                    className="aspect-[16/10] w-full bg-slate-100"
                    imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      <span className="text-sky-700">{item.category}</span> · {item.date}
                    </p>
                    <h2 className="mt-2 text-lg font-bold text-slate-950 leading-snug">
                      {item.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.excerpt}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(`/news/${item.id}`)}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900"
                  >
                    <span>อ่านข่าวนี้</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
