import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Phone } from 'lucide-react';
import { COMPANY_INFO, FAQ_ITEMS, PRODUCTS } from '../data/pacData';
import ProductVisual from '../components/ProductVisual';
import ResilientImage from '../components/ResilientImage';

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (path: string) => void;
  onInquire: (productLabel: string, message?: string) => void;
}

export default function ProductDetailPage({
  productId,
  onNavigate,
  onInquire,
}: ProductDetailPageProps) {
  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];
  const [logoFailed, setLogoFailed] = useState(false);

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  const relatedFaqs = FAQ_ITEMS.filter((f) => {
    if (product.id === 'pac-frenergy') return f.category === 'frenergy';
    if (product.id === 'pac-pooltemper') return f.category === 'pooltemper';
    return f.category === 'general';
  });

  return (
    <div className="animate-page-enter bg-white">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/products')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-sky-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>กลับสู่หน้าผลิตภัณฑ์ทั้งหมด</span>
          </button>
          <p className="hidden sm:block text-xs text-slate-500">
            ผลิตภัณฑ์ / {product.categoryLabel} / {product.name}
          </p>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="py-12 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Media Column */}
            <div className="space-y-5 lg:col-span-5">
              <ProductVisual
                product={product}
                className="aspect-[4/3] w-full rounded-2xl border border-slate-200"
              />

              {product.diagramImage && (
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                  <ResilientImage
                    src={product.diagramImage}
                    fallbackSrc={product.fallbackImage}
                    alt={`ภาพระบบการทำงาน ${product.name}`}
                    className="aspect-[16/10] w-full"
                    imgClassName="h-full w-full object-cover"
                  />
                  <p className="px-4 py-2.5 text-xs text-slate-500 border-t border-slate-200">
                    ภาพประกอบและผังระบบการทำงานจริงของ {product.name}
                  </p>
                </div>
              )}
            </div>

            {/* Right Information Column */}
            <div className="lg:col-span-7">
              {product.productLogoUrl && !logoFailed && (
                <img
                  src={product.productLogoUrl}
                  alt={`โลโก้ ${product.name}`}
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="mb-4 h-10 w-auto object-contain"
                />
              )}

              <p className="text-xs font-semibold text-sky-700">
                {product.categoryLabel} · {product.series}
              </p>

              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-1 text-lg font-medium text-slate-700">{product.thaiName}</p>

              {/* Highlight Metric Panel */}
              <div className="mt-6 rounded-xl bg-[#07162B] p-5 text-white flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs text-sky-300">จุดเด่นด้านการประหยัดพลังงาน</p>
                  <p className="mt-0.5 font-mono text-xl font-bold text-white tabular-nums">
                    {product.keyMetric}
                  </p>
                </div>
                <p className="text-xs text-slate-300 sm:text-right max-w-xs">
                  {product.keyMetricLabel}
                </p>
              </div>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                <p>{product.detailedDescription}</p>
                <p>{product.extendedOverview}</p>
              </div>

              {/* Bullet Highlights */}
              <div className="mt-8">
                <h2 className="text-base font-bold text-slate-950">คุณสมบัติเด่นของระบบ</h2>
                <ul className="mt-3 space-y-2.5">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technical Specifications Table */}
              <div className="mt-8">
                <h2 className="text-base font-bold text-slate-950">ข้อมูลจำเพาะทางเทคนิค</h2>
                <div className="mt-3 overflow-hidden rounded-xl border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <tbody className="divide-y divide-slate-200">
                      {product.specs.map((spec) => (
                        <tr key={spec.label} className="odd:bg-slate-50/70">
                          <th
                            scope="row"
                            className="w-2/5 px-4 py-3 font-semibold text-slate-700 align-top"
                          >
                            {spec.label}
                          </th>
                          <td className="px-4 py-3 text-slate-900 tabular-nums">{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Target Applications */}
              <div className="mt-6">
                <p className="text-xs font-semibold text-slate-500">กลุ่มโครงการที่เหมาะสม</p>
                <p className="mt-1 text-sm font-medium text-slate-800">
                  {product.applications.join('  ·  ')}
                </p>
              </div>

              {/* Action CTA Row */}
              <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() =>
                    onInquire(
                      `${product.name} (${product.thaiName})`,
                      `สนใจขอใบเสนอราคาและคำแนะนำการติดตั้งสำหรับ ${product.name} (${product.thaiName})`
                    )
                  }
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-sky-600 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap"
                >
                  <span>ขอใบเสนอราคารุ่นนี้</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>

                <a
                  href={`tel:${COMPANY_INFO.mobilePhones[0].raw}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-sky-400 hover:text-sky-700 transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-sky-600 shrink-0" />
                  <span>โทรสอบถามวิศวกร {COMPANY_INFO.mobilePhones[0].display}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related FAQ Section */}
      {relatedFaqs.length > 0 && (
        <section className="bg-slate-50/70 py-12 sm:py-16 border-b border-slate-200">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-slate-950">
                คำถามที่พบบ่อยเกี่ยวกับ {product.name}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('/faq')}
                className="text-sm font-semibold text-sky-700 hover:text-sky-900 whitespace-nowrap"
              >
                ดูคำถามทั้งหมด
              </button>
            </div>
            <div className="mt-6 space-y-4">
              {relatedFaqs.map((faq) => (
                <div
                  key={faq.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <h3 className="text-base font-bold text-slate-950">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Products */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-slate-950">ผลิตภัณฑ์อื่นที่น่าสนใจ</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedProducts.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onNavigate(`/products/${rel.id}`)}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left hover:border-sky-400 transition-colors"
              >
                <ProductVisual product={rel} className="aspect-[16/10] w-full" />
                <div className="p-5">
                  <p className="text-xs font-medium text-sky-700">{rel.categoryLabel}</p>
                  <h3 className="mt-1 text-base font-bold text-slate-950 group-hover:text-sky-700">
                    {rel.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2">{rel.thaiName}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
