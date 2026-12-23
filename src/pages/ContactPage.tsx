import { useState, useEffect, FormEvent } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Copy,
  Check,
  Send,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { COMPANY_INFO, LOCAL_FALLBACK_IMAGES, PRODUCTS } from '../data/pacData';
import ResilientImage from '../components/ResilientImage';

interface ContactPageProps {
  prefilledProduct: string;
  prefilledMessage: string;
}

interface FormState {
  fullName: string;
  company: string;
  phone: string;
  email: string;
  buildingType: string;
  productInterest: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
}

const BUILDING_TYPES = [
  'โรงแรม / รีสอร์ต / พูลวิลล่า',
  'โรงพยาบาล / คลินิก / สปา',
  'โรงงานอุตสาหกรรม / คลังสินค้า',
  'อาคารสำนักงาน / คอนโดมิเนียม',
  'ร้านอาหาร / สถานบันเทิง',
  'บ้านพักอาศัย',
  'อื่น ๆ',
];

const PRODUCT_OPTIONS = [
  ...PRODUCTS.map((p) => `${p.name} (${p.thaiName})`),
  'นัดสำรวจหน้างานและให้คำปรึกษาระบบวิศวกรรม',
  'บริการบำรุงรักษาระบบ (Preventive Maintenance)',
  'ปรึกษาระบบประหยัดพลังงานอื่น ๆ',
];

export default function ContactPage({
  prefilledProduct,
  prefilledMessage,
}: ContactPageProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    company: '',
    phone: '',
    email: '',
    buildingType: BUILDING_TYPES[0],
    productInterest: PRODUCT_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [mapMode, setMapMode] = useState<'google' | 'graphic'>('google');

  useEffect(() => {
    if (prefilledProduct) {
      const matchedOption =
        PRODUCT_OPTIONS.find((opt) => opt === prefilledProduct) ??
        PRODUCT_OPTIONS.find((opt) =>
          opt.toLowerCase().startsWith(prefilledProduct.split(' (')[0].toLowerCase())
        );

      setForm((prev) => ({
        ...prev,
        productInterest: matchedOption ?? prev.productInterest,
      }));
      setSubmittedRef(null);
    }
  }, [prefilledProduct]);

  useEffect(() => {
    if (prefilledMessage) {
      setForm((prev) => ({ ...prev, message: prefilledMessage }));
      setSubmittedRef(null);
    }
  }, [prefilledMessage]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Clipboard API fallback ignored gracefully
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'กรุณาระบุชื่อ-นามสกุลผู้ติดต่อ';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (!form.phone.trim()) {
      nextErrors.phone = 'กรุณาระบุหมายเลขโทรศัพท์สำหรับติดต่อกลับ';
    } else if (digitsOnly.length < 9 || digitsOnly.length > 10) {
      nextErrors.phone = 'กรุณาระบุเบอร์โทรศัพท์ไทยให้ถูกต้อง (9–10 หลัก)';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'รูปแบบอีเมลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง';
    }
    if (!form.message.trim()) {
      nextErrors.message = 'กรุณาระบุรายละเอียดเบื้องต้นหรือความต้องการของโครงการ';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmittedRef(`PAC-${String(Date.now()).slice(-6)}`);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[ขอใบเสนอราคา ${submittedRef ?? ''}] ${form.productInterest}`
    );
    const body = encodeURIComponent(
      [
        `ชื่อผู้ติดต่อ: ${form.fullName}`,
        `บริษัท/โครงการ: ${form.company || '-'}`,
        `เบอร์โทรศัพท์: ${form.phone}`,
        `อีเมล: ${form.email || '-'}`,
        `ประเภทอาคาร: ${form.buildingType}`,
        `ผลิตภัณฑ์/บริการที่สนใจ: ${form.productInterest}`,
        `รายละเอียดเพิ่มเติม:`,
        form.message,
      ].join('\n')
    );
    return `mailto:${COMPANY_INFO.emails[0].address}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="animate-page-enter">
      {/* Header Banner */}
      <section className="bg-[#07162B] bg-tech-grid-dark py-14 sm:py-18 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-sky-400">ติดต่อฝ่ายขายและวิศวกรโครงการ</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            ติดต่อเรา และขอใบเสนอราคา
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 leading-relaxed">
            โทรสอบถามได้ทันที หรือกรอกรายละเอียดโครงการเพื่อให้ทีมวิศวกร PAC Engineering
            ช่วยคำนวณขนาดระบบและจัดทำใบเสนอราคาให้ฟรี
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-slate-50/70 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Direct Quick Contact + Map */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="text-base font-bold text-slate-950">ช่องทางติดต่อด่วน</h2>
                <p className="mt-1 text-sm text-slate-600">
                  กดโทรออกได้ทันทีบนมือถือ หรือคัดลอกเบอร์และอีเมล
                </p>

                <div className="mt-5 space-y-3">
                  {/* Office Phone */}
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
                    <a
                      href={`tel:${COMPANY_INFO.officePhoneRaw}`}
                      className="flex min-h-[40px] flex-1 items-center gap-3 text-slate-900 hover:text-sky-700 transition-colors"
                    >
                      <Phone className="h-4 w-4 text-sky-600 shrink-0" />
                      <div>
                        <span className="block text-xs text-slate-500">โทรศัพท์สำนักงาน</span>
                        <span className="font-mono text-sm font-bold tabular-nums">
                          {COMPANY_INFO.officePhone}
                        </span>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(COMPANY_INFO.officePhone, 'office')}
                      className="inline-flex h-9 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-600 hover:text-sky-700"
                    >
                      {copiedKey === 'office' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-sky-600" />
                          <span>คัดลอกแล้ว</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>คัดลอก</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Mobile Hotlines */}
                  {COMPANY_INFO.mobilePhones.map((phone, idx) => (
                    <div
                      key={phone.raw}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3"
                    >
                      <a
                        href={`tel:${phone.raw}`}
                        className="flex min-h-[40px] flex-1 items-center gap-3 text-slate-900 hover:text-sky-700 transition-colors"
                      >
                        <Phone className="h-4 w-4 text-sky-600 shrink-0" />
                        <div>
                          <span className="block text-xs text-slate-500">{phone.label}</span>
                          <span className="font-mono text-sm font-bold tabular-nums">
                            {phone.display}
                          </span>
                        </div>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(phone.display, `mobile-${idx}`)}
                        className="inline-flex h-9 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-600 hover:text-sky-700"
                      >
                        {copiedKey === `mobile-${idx}` ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-sky-600" />
                            <span>คัดลอกแล้ว</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>คัดลอก</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}

                  {/* Emails */}
                  {COMPANY_INFO.emails.map((emailItem, idx) => (
                    <div
                      key={emailItem.address}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3"
                    >
                      <a
                        href={`mailto:${emailItem.address}`}
                        className="flex min-h-[40px] min-w-0 flex-1 items-center gap-3 text-slate-900 hover:text-sky-700 transition-colors"
                      >
                        <Mail className="h-4 w-4 text-sky-600 shrink-0" />
                        <div className="min-w-0">
                          <span className="block text-xs text-slate-500">{emailItem.label}</span>
                          <span className="block truncate text-sm font-semibold">
                            {emailItem.address}
                          </span>
                        </div>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(emailItem.address, `email-${idx}`)}
                        className="inline-flex h-9 shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-600 hover:text-sky-700"
                      >
                        {copiedKey === `email-${idx}` ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-sky-600" />
                            <span>คัดลอกแล้ว</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>คัดลอก</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Address & Switchable Map Card */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="p-6">
                  <h2 className="text-base font-bold text-slate-950">ที่ตั้งสำนักงานใหญ่</h2>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {COMPANY_INFO.legalNameTh}
                  </p>
                  <div className="mt-4 space-y-2.5 text-sm text-slate-600">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                      <span>{COMPANY_INFO.addressTh}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 shrink-0 text-sky-600" />
                      <span>{COMPANY_INFO.businessHours}</span>
                    </div>
                    <p className="pl-6 text-xs text-slate-500 tabular-nums">
                      แฟกซ์: {COMPANY_INFO.fax}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <a
                      href={COMPANY_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-sky-50 border border-sky-200 px-3.5 py-2 text-xs font-semibold text-sky-800 hover:bg-sky-100"
                    >
                      <span>เปิด Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() =>
                        setMapMode((prev) => (prev === 'google' ? 'graphic' : 'google'))
                      }
                      className="inline-flex min-h-[38px] items-center rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      {mapMode === 'google' ? 'ดูแผนที่ภาพของบริษัท' : 'สลับกลับ Google Maps'}
                    </button>
                  </div>
                </div>

                <div className="h-56 w-full border-t border-slate-200 bg-slate-100">
                  {mapMode === 'google' ? (
                    <iframe
                      title="แผนที่สำนักงาน บริษัท แพค เอ็นจิเนียริ่ง เซอร์วิส จำกัด"
                      src={COMPANY_INFO.mapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <ResilientImage
                      src={COMPANY_INFO.officeMapImageUrl}
                      fallbackSrc={LOCAL_FALLBACK_IMAGES.hero}
                      alt="แผนที่เดินทาง บริษัท แพค เอ็นจิเนียริ่ง เซอร์วิส จำกัด"
                      className="h-full w-full bg-white"
                      imgClassName="h-full w-full object-contain p-2"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Validated Quotation Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                {submittedRef ? (
                  <div className="py-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-sky-600" />
                      <div>
                        <p className="font-mono text-xs font-semibold text-sky-700">
                          เลขอ้างอิงคำขอ: {submittedRef}
                        </p>
                        <h2 className="mt-1 text-xl font-bold text-slate-950">
                          ได้รับข้อมูลคำขอใบเสนอราคาเรียบร้อยแล้ว
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          ขอบคุณคุณ <strong className="text-slate-900">{form.fullName}</strong>{' '}
                          ทีมวิศวกรและฝ่ายขายจะติดต่อกลับที่หมายเลข{' '}
                          <span className="font-mono font-semibold text-slate-900 tabular-nums">
                            {form.phone}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm space-y-2">
                      <p>
                        <span className="text-slate-500">ผลิตภัณฑ์/บริการ:</span>{' '}
                        <span className="font-semibold text-slate-900">
                          {form.productInterest}
                        </span>
                      </p>
                      <p>
                        <span className="text-slate-500">ประเภทอาคาร:</span>{' '}
                        <span className="font-semibold text-slate-900">{form.buildingType}</span>
                      </p>
                      {form.company && (
                        <p>
                          <span className="text-slate-500">บริษัท/โครงการ:</span>{' '}
                          <span className="font-semibold text-slate-900">{form.company}</span>
                        </p>
                      )}
                      <p>
                        <span className="text-slate-500">รายละเอียด:</span>{' '}
                        <span className="text-slate-800">{form.message}</span>
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
                      >
                        <Mail className="h-4 w-4 shrink-0" />
                        <span>ส่งคำขอนี้ผ่านอีเมลทันที</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedRef(null);
                          setForm((prev) => ({ ...prev, message: '' }));
                        }}
                        className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        ส่งคำขอใหม่
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <h2 className="text-xl font-bold text-slate-950">
                      แบบฟอร์มขอใบเสนอราคา / นัดสำรวจหน้างาน
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      ไม่มีค่าใช้จ่ายในการขอคำปรึกษาและประเมินขนาดระบบเบื้องต้น
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-slate-800"
                        >
                          ชื่อ – นามสกุล <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => {
                            setForm({ ...form, fullName: e.target.value });
                            if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                          }}
                          placeholder="เช่น คุณสมชาย ใจดี"
                          aria-invalid={Boolean(errors.fullName)}
                          className={`mt-1.5 block w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 ${
                            errors.fullName
                              ? 'border-rose-500 focus:border-rose-500'
                              : 'border-slate-300 focus:border-sky-600'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block text-sm font-semibold text-slate-800"
                        >
                          ชื่อบริษัท / โรงแรม / โครงการ
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          placeholder="เช่น โรงแรม... หรือบ้านพักอาศัย"
                          className="mt-1.5 block w-full min-h-[44px] rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-semibold text-slate-800"
                        >
                          เบอร์โทรศัพท์ <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => {
                            setForm({ ...form, phone: e.target.value });
                            if (errors.phone) setErrors({ ...errors, phone: undefined });
                          }}
                          placeholder="08X-XXX-XXXX"
                          aria-invalid={Boolean(errors.phone)}
                          className={`mt-1.5 block w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-sky-500/30 ${
                            errors.phone
                              ? 'border-rose-500 focus:border-rose-500'
                              : 'border-slate-300 focus:border-sky-600'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-slate-800"
                        >
                          อีเมล (สำหรับส่งใบเสนอราคา)
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="name@company.co.th"
                          aria-invalid={Boolean(errors.email)}
                          className={`mt-1.5 block w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 ${
                            errors.email
                              ? 'border-rose-500 focus:border-rose-500'
                              : 'border-slate-300 focus:border-sky-600'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-building"
                          className="block text-sm font-semibold text-slate-800"
                        >
                          ประเภทอาคาร / ธุรกิจ
                        </label>
                        <select
                          id="contact-building"
                          value={form.buildingType}
                          onChange={(e) => setForm({ ...form, buildingType: e.target.value })}
                          className="mt-1.5 block w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
                        >
                          {BUILDING_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-product"
                          className="block text-sm font-semibold text-slate-800"
                        >
                          ผลิตภัณฑ์หรือบริการที่สนใจ
                        </label>
                        <select
                          id="contact-product"
                          value={form.productInterest}
                          onChange={(e) => setForm({ ...form, productInterest: e.target.value })}
                          className="mt-1.5 block w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
                        >
                          {PRODUCT_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-semibold text-slate-800"
                        >
                          รายละเอียดโครงการ / ขนาดพื้นที่ / จำนวนห้องพัก{' '}
                          <span className="text-rose-600">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={form.message}
                          onChange={(e) => {
                            setForm({ ...form, message: e.target.value });
                            if (errors.message) setErrors({ ...errors, message: undefined });
                          }}
                          placeholder="เช่น โรงแรมขนาด 80 ห้องพัก ต้องการติดตั้ง PAC Frenergy หรือขนาดสระว่ายน้ำที่ต้องการปรับอุณหภูมิ..."
                          aria-invalid={Boolean(errors.message)}
                          className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 ${
                            errors.message
                              ? 'border-rose-500 focus:border-rose-500'
                              : 'border-slate-300 focus:border-sky-600'
                          }`}
                        />
                        {errors.message && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.message}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-6 flex justify-end">
                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-sky-600 px-8 py-3 text-sm font-semibold text-white hover:bg-sky-700 active:bg-sky-800 transition-colors"
                      >
                        <Send className="h-4 w-4 shrink-0" />
                        <span>ส่งคำขอใบเสนอราคา</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
