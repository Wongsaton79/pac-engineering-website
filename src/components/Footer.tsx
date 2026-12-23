import { COMPANY_INFO, PRODUCTS } from '../data/pacData';
import PacLogo from './PacLogo';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#07162B] text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Legal Entity */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 rounded"
            >
              <PacLogo variant="dark" />
            </button>

            <p className="mt-4 text-sm font-semibold text-white">{COMPANY_INFO.legalNameTh}</p>
            <p className="text-xs text-slate-400">{COMPANY_INFO.legalNameEn}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              &ldquo;การที่ลูกค้าได้ลดต้นทุนด้านพลังงานคือหน้าที่ของเรา&rdquo; —
              ผู้นำด้านการออกแบบ ติดตั้ง และให้คำปรึกษาระบบปรับอากาศ ระบบน้ำร้อน Heat Pump,
              PAC Frenergy, Pooltemper และ Chiller ประหยัดพลังงานครบวงจร
            </p>
          </div>

          {/* Main Navigation Mirror */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold text-white">เมนูหลัก</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { path: '/', label: 'หน้าแรก' },
                { path: '/products', label: 'ผลิตภัณฑ์' },
                { path: '/services', label: 'บริการของเรา' },
                { path: '/references', label: 'ผลงานที่ผ่านมา' },
                { path: '/about', label: 'เกี่ยวกับเรา' },
                { path: '/contact', label: 'ติดต่อเรา' },
              ].map((link) => (
                <li key={link.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.path)}
                    className="text-slate-400 hover:text-sky-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Knowledge Hub & Products */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold text-white">คลังความรู้และสินค้าเด่น</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/news')}
                  className="text-slate-400 hover:text-sky-400 transition-colors"
                >
                  ข่าวสารพลังงานและองค์กร
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/articles')}
                  className="text-slate-400 hover:text-sky-400 transition-colors"
                >
                  บทความเทคโนโลยีพลังงาน
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/faq')}
                  className="text-slate-400 hover:text-sky-400 transition-colors"
                >
                  คำถามที่พบบ่อย (FAQs)
                </button>
              </li>
              {PRODUCTS.slice(0, 3).map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/products/${product.id}`)}
                    className="text-slate-400 hover:text-sky-400 transition-colors"
                  >
                    {product.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold text-white">สำนักงานใหญ่</h4>
            <address className="mt-4 not-italic space-y-2.5 text-sm text-slate-400">
              <p className="leading-relaxed">{COMPANY_INFO.addressTh}</p>
              <p className="tabular-nums">
                โทร:{' '}
                <a
                  href={`tel:${COMPANY_INFO.officePhoneRaw}`}
                  className="text-slate-200 hover:text-sky-400 transition-colors"
                >
                  {COMPANY_INFO.officePhone}
                </a>
              </p>
              <p className="tabular-nums">
                สายด่วน:{' '}
                <a
                  href={`tel:${COMPANY_INFO.mobilePhones[0].raw}`}
                  className="text-slate-200 hover:text-sky-400 transition-colors"
                >
                  {COMPANY_INFO.mobilePhones[0].display}
                </a>
                {', '}
                <a
                  href={`tel:${COMPANY_INFO.mobilePhones[1].raw}`}
                  className="text-slate-200 hover:text-sky-400 transition-colors"
                >
                  {COMPANY_INFO.mobilePhones[1].display}
                </a>
              </p>
              <p>
                อีเมล:{' '}
                <a
                  href={`mailto:${COMPANY_INFO.emails[0].address}`}
                  className="text-slate-200 hover:text-sky-400 transition-colors"
                >
                  {COMPANY_INFO.emails[0].address}
                </a>
              </p>
              <p className="text-xs text-slate-500">
                แฟกซ์: {COMPANY_INFO.fax} · {COMPANY_INFO.businessHours}
              </p>
            </address>
          </div>
        </div>

        {/* Quiet Copyright Line */}
        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800/90 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {COMPANY_INFO.legalNameTh} ({COMPANY_INFO.legalNameEn}). สงวนลิขสิทธิ์.
          </p>
          <p>www.pacengineering.co.th</p>
        </div>
      </div>
    </footer>
  );
}
