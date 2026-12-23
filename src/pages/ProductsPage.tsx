import { useState } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES, ProductCategory } from '../data/pacData';
import ProductVisual from '../components/ProductVisual';

interface ProductsPageProps {
  onNavigate: (path: string) => void;
  onInquire: (productLabel: string) => void;
}

export default function ProductsPage({ onNavigate, onInquire }: ProductsPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div className="animate-page-enter">
      {/* Page Hero Banner */}
      <section className="bg-[#07162B] bg-tech-grid-dark py-14 sm:py-18 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-sky-400">ผลิตภัณฑ์ของ PAC Engineering</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            นวัตกรรมระบบน้ำร้อนและปรับอากาศประหยัดพลังงาน
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 leading-relaxed">
            คัดสรรเทคโนโลยีระดับวิศวกรรมที่ช่วยลดต้นทุนค่าไฟฟ้าได้อย่างเป็นรูปธรรม
            คลิกที่แต่ละรุ่นเพื่อศึกษาข้อมูลจำเพาะทางเทคนิค หลักการทำงาน และขอใบเสนอราคา
          </p>
        </div>
      </section>

      {/* Catalog Section */}
      <section className="bg-slate-50/70 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Interactive Category Filter */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="หมวดหมู่ผลิตภัณฑ์"
              className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/80 p-1"
            >
              {PRODUCT_CATEGORIES.map((category) => {
                const active = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category.id)}
                    className={`min-h-[40px] rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white text-sky-800 shadow-xs font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-slate-500">
              แสดง {filteredProducts.length} รุ่นผลิตภัณฑ์
            </p>
          </div>

          {/* Product Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors duration-200 hover:border-sky-400"
              >
                <button
                  type="button"
                  onClick={() => onNavigate(`/products/${product.id}`)}
                  className="block w-full text-left"
                >
                  <ProductVisual product={product} className="aspect-[4/3] w-full" />
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      <span className="text-sky-700">{product.categoryLabel}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{product.series}</span>
                    </p>
                    <h2 className="mt-2 text-xl font-bold text-slate-950">{product.name}</h2>
                    <p className="mt-0.5 text-sm font-medium text-slate-700">{product.thaiName}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <p className="font-mono text-base font-bold text-sky-700 tabular-nums">
                      {product.keyMetric}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{product.keyMetricLabel}</p>

                    <div className="mt-5 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/products/${product.id}`)}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:border-sky-400 hover:text-sky-700 transition-colors whitespace-nowrap"
                      >
                        <span>ดูสเปคเต็ม</span>
                        <ArrowRight className="h-4 w-4 shrink-0" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onInquire(`${product.name} (${product.thaiName})`)}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap"
                      >
                        <span>ขอราคา</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
