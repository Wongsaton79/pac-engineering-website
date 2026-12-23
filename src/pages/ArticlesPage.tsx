import { useState, useMemo } from 'react';
import { ArrowLeft, ArrowRight, Check, Search } from 'lucide-react';
import { ARTICLE_ITEMS } from '../data/pacData';
import ResilientImage from '../components/ResilientImage';

interface ArticlesPageProps {
  articleId?: string;
  onNavigate: (path: string) => void;
}

export default function ArticlesPage({ articleId, onNavigate }: ArticlesPageProps) {
  const [query, setQuery] = useState('');
  const activeArticle = articleId
    ? ARTICLE_ITEMS.find((a) => a.id === articleId)
    : undefined;

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ARTICLE_ITEMS;
    return ARTICLE_ITEMS.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }, [query]);

  if (activeArticle) {
    const otherArticles = ARTICLE_ITEMS.filter((a) => a.id !== activeArticle.id);

    return (
      <div className="animate-page-enter bg-white">
        <div className="border-b border-slate-200 bg-slate-50/70">
          <div className="mx-auto max-w-4xl px-4 py-3.5 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => onNavigate('/articles')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-sky-700"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>กลับสู่หน้ารวมบทความ</span>
            </button>
          </div>
        </div>

        <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-semibold text-sky-700">
            บทความ · {activeArticle.category} · {activeArticle.readTime}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl leading-tight">
            {activeArticle.title}
          </h1>

          <ResilientImage
            src={activeArticle.realImage}
            fallbackSrc={activeArticle.fallbackImage}
            alt={activeArticle.title}
            className="mt-8 aspect-[16/9] w-full rounded-2xl border border-slate-200 bg-slate-100"
          />

          <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700">
            {activeArticle.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Key Engineering Takeaways */}
          <div className="mt-10 rounded-2xl border border-sky-200 bg-sky-50/70 p-6 sm:p-7">
            <h2 className="text-base font-bold text-slate-950">สรุปสาระสำคัญ</h2>
            <ul className="mt-3 space-y-2.5">
              {activeArticle.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-800">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA to Consult */}
          <div className="mt-10 rounded-2xl bg-[#07162B] p-6 sm:p-8 text-white flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold">สนใจนำเทคโนโลยีประหยัดพลังงานไปใช้กับอาคารของคุณ?</h3>
              <p className="mt-1 text-sm text-slate-300">
                ปรึกษาทีมวิศวกร PAC Engineering เพื่อออกแบบระบบ Solar VRF, Heat Pump และ PAC Frenergy
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-500 whitespace-nowrap shrink-0"
            >
              <span>ปรึกษาวิศวกร</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Related Articles */}
          <div className="mt-14 border-t border-slate-200 pt-10">
            <h2 className="text-lg font-bold text-slate-950">บทความอื่นในคลังความรู้</h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {otherArticles.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(`/articles/${item.id}`)}
                  className="group rounded-xl border border-slate-200 bg-slate-50/60 p-5 text-left hover:border-sky-300 transition-colors"
                >
                  <p className="text-xs text-sky-700">{item.category}</p>
                  <p className="mt-1.5 text-sm font-bold text-slate-950 group-hover:text-sky-700 leading-snug">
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
            บทความพลังงานแสงอาทิตย์และพลังงานทดแทน
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 leading-relaxed">
            รวบรวมบทความให้ความรู้จาก pacengineering.co.th เกี่ยวกับเทคโนโลยีพลังงานแสงอาทิตย์
            Solar Thermal และแนวทางการลดต้นทุนพลังงานในประเทศไทย
          </p>

          {/* Sub-navigation within Knowledge Hub */}
          <div className="mt-8 inline-flex flex-wrap gap-1 rounded-xl bg-white/10 p-1">
            {[
              { path: '/news', label: 'ข่าวสาร', active: false },
              { path: '/articles', label: 'บทความ', active: true },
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

      {/* Articles Listing */}
      <section className="bg-slate-50/70 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-medium text-slate-600">
              แสดง {filteredArticles.length} บทความวิชาการ
            </p>
            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ค้นหาบทความ..."
                aria-label="ค้นหาบทความ"
                className="block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white hover:border-sky-400 transition-colors"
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
                    className="aspect-[16/9] w-full bg-slate-100"
                    imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      <span className="text-sky-700">{article.category}</span> · {article.readTime}
                    </p>
                    <h2 className="mt-2 text-xl font-bold text-slate-950 leading-snug">
                      {article.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(`/articles/${article.id}`)}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900"
                  >
                    <span>อ่านบทความนี้</span>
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
