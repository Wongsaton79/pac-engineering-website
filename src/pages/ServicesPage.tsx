import { ArrowRight } from 'lucide-react';
import { ENGINEERING_SERVICES } from '../data/pacData';
import ResilientImage from '../components/ResilientImage';

interface ServicesPageProps {
  onInquire: (serviceLabel: string, message?: string) => void;
}

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'สำรวจหน้างานและวิเคราะห์พลังงาน',
    desc: 'เก็บข้อมูลการใช้ไฟฟ้า ปริมาณการใช้น้ำร้อน และโหลดความเย็นของอาคารอย่างละเอียด',
  },
  {
    step: '02',
    title: 'ออกแบบวิศวกรรมและคำนวณจุดคุ้มทุน',
    desc: 'เลือกขนาดอุปกรณ์และวางระบบท่อตามมาตรฐาน ASHRAE พร้อมแสดงประมาณการค่าไฟที่ลดลง',
  },
  {
    step: '03',
    title: 'ติดตั้งและทดสอบเดินเครื่อง (TAB)',
    desc: 'ควบคุมงานติดตั้งโดยทีมวิศวกร ทดสอบแรงดัน ระบบความปลอดภัย และประสิทธิภาพการทำงาน',
  },
  {
    step: '04',
    title: 'ดูแลบำรุงรักษาระยะยาว (PM)',
    desc: 'บริการตรวจเช็กตามรอบเวลาและดูแลหลังการขาย เพื่อให้ระบบประหยัดไฟได้อย่างสม่ำเสมอ',
  },
];

export default function ServicesPage({ onInquire }: ServicesPageProps) {
  return (
    <div className="animate-page-enter">
      {/* Header Banner */}
      <section className="bg-[#07162B] bg-tech-grid-dark py-14 sm:py-18 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-sky-400">บริการของเรา · PAC Engineering Service</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            บริการออกแบบและติดตั้งงานระบบครบทั้ง 8 ด้าน
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 leading-relaxed">
            ครอบคลุมทุกระบบปรับอากาศ ระบบน้ำเย็น Chiller ระบบน้ำร้อน Heat Pump และระบบพลังงานทดแทน
            สำหรับโรงแรม รีสอร์ต โรงพยาบาล อาคารสำนักงาน และโรงงานอุตสาหกรรม
          </p>
        </div>
      </section>

      {/* 8 Authentic Services Grid */}
      <section className="bg-slate-50/70 py-14 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {ENGINEERING_SERVICES.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white sm:flex-row hover:border-sky-400 transition-colors"
              >
                <div className="sm:w-48 sm:shrink-0">
                  <ResilientImage
                    src={service.realImage}
                    fallbackSrc={service.fallbackImage}
                    alt={service.title}
                    className="h-48 w-full sm:h-full bg-slate-100"
                    imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="font-mono font-bold text-sky-600 tabular-nums">
                        {service.number}.
                      </span>
                      <span>{service.englishTitle}</span>
                    </div>
                    <h2 className="mt-1.5 text-lg font-bold text-slate-950">{service.title}</h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.summary}
                    </p>
                    <p className="mt-3 text-xs font-medium text-sky-800">
                      {service.deliverables.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() =>
                        onInquire(
                          'นัดสำรวจหน้างานและให้คำปรึกษาระบบวิศวกรรม',
                          `สนใจปรึกษาและขอใบเสนอราคาบริการ: ${service.title}`
                        )
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900"
                    >
                      <span>ปรึกษาวิศวกรสำหรับระบบนี้</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Engineering Methodology */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-sky-700">มาตรฐานการดำเนินงาน</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              4 ขั้นตอนการทำงานของทีมวิศวกร PAC Engineering
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <span className="font-mono text-2xl font-bold text-sky-600 tabular-nums">
                  {item.step}.
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
