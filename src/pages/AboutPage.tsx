import { ArrowRight, Check } from 'lucide-react';
import { COMPANY_INFO, LOCAL_FALLBACK_IMAGES } from '../data/pacData';
import ResilientImage from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

const CORE_PILLARS = [
  {
    number: '01',
    title: 'เชี่ยวชาญเฉพาะทางด้านพลังงานความร้อนและปรับอากาศ',
    desc: 'มุ่งเน้นเทคโนโลยีประหยัดพลังงานที่พิสูจน์ผลลัพธ์ได้จริง ทั้ง Heat Recovery, Heat Pump, Pool Heat Pump, Hybrid VRF, Solar VRF และ Chiller',
  },
  {
    number: '02',
    title: 'คำนวณโหลดและจุดคุ้มทุนอย่างโปร่งใส',
    desc: 'วิเคราะห์ภาระการใช้ไฟฟ้าและน้ำร้อนจริงของแต่ละอาคารก่อนนำเสนอระบบ เพื่อให้ทุกการลงทุนให้ผลตอบแทนและคืนทุนอย่างเหมาะสม',
  },
  {
    number: '03',
    title: 'มาตรฐานงานติดตั้งระดับโรงแรม 5 ดาวและอุตสาหกรรม',
    desc: 'ได้รับความไว้วางใจจากโรงแรม รีสอร์ต และองค์กรชั้นนำทั่วประเทศกว่า 50 แห่ง รวมถึงโครงการในต่างประเทศ (มัลดีฟส์)',
  },
  {
    number: '04',
    title: 'ดูแลต่อเนื่องตลอดอายุการใช้งาน',
    desc: 'พร้อมให้บริการบำรุงรักษาเชิงป้องกัน (PM) อะไหล่แท้ และการสนับสนุนเชิงเทคนิคโดยทีมวิศวกรประจำสำนักงานใหญ่กรุงเทพมหานคร',
  },
];

export default function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="animate-page-enter">
      {/* Header Banner */}
      <section className="bg-[#07162B] bg-tech-grid-dark py-14 sm:py-18 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-sky-400">เกี่ยวกับเรา · About PAC Engineering</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {COMPANY_INFO.legalNameTh}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 leading-relaxed">
            &ldquo;{COMPANY_INFO.slogan}&rdquo; — ผู้เชี่ยวชาญด้านการออกแบบ ติดตั้ง
            และให้คำปรึกษาระบบปรับอากาศ ระบบน้ำร้อน และวิศวกรรมประหยัดพลังงานครบวงจร
          </p>
        </div>
      </section>

      {/* Main Story Split */}
      <section className="bg-white py-14 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-sky-700">{COMPANY_INFO.legalNameEn}</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                ยกระดับระบบวิศวกรรมอาคารไทยสู่มาตรฐานประหยัดพลังงานยุคใหม่
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  <strong>{COMPANY_INFO.legalNameTh}</strong> ดำเนินธุรกิจด้านการออกแบบ
                  ให้คำปรึกษา จัดจำหน่าย และติดตั้งงานระบบปรับอากาศ ระบบระบายอากาศ ระบบน้ำร้อน
                  ระบบน้ำเย็น Chiller และระบบประหยัดพลังงานสำหรับภาคธุรกิจ โรงแรม รีสอร์ต
                  โรงพยาบาล โรงงานอุตสาหกรรม และที่พักอาศัย
                </p>
                <p>
                  เราให้ความสำคัญกับการนำเทคโนโลยีวิศวกรรมความร้อนที่ทันสมัย เช่น{' '}
                  <strong className="text-slate-900">PAC Frenergy</strong>,{' '}
                  <strong className="text-slate-900">PAC Pooltemper</strong> และ{' '}
                  <strong className="text-slate-900">PAC Hybrid Plus</strong>{' '}
                  มาช่วยเปลี่ยนความสูญเสียพลังงานในอาคารให้กลายเป็นความคุ้มค่าที่จับต้องได้ในบิลค่าไฟฟ้าทุกเดือน
                </p>
              </div>

              <ul className="mt-6 space-y-2.5">
                {[
                  'ทีมวิศวกรและช่างเทคนิคเฉพาะทางด้าน HVAC และ Thermal Engineering',
                  'ครอบคลุมบริการครบทั้ง 8 ระบบหลัก ตั้งแต่สำรวจหน้างานจนถึงดูแลหลังการขาย',
                  'สำนักงานใหญ่ตั้งอยู่ที่ ซอยรามอินทรา 65 เขตบางเขน กรุงเทพมหานคร',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-800">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <ResilientImage
                src={COMPANY_INFO.aboutPhotoUrl}
                fallbackSrc={LOCAL_FALLBACK_IMAGES.hero}
                alt="ทีมวิศวกรรมและโครงการของ บริษัท แพค เอ็นจิเนียริ่ง เซอร์วิส จำกัด"
                className="aspect-[16/10] w-full rounded-2xl border border-slate-200 bg-slate-100"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="bg-slate-50/70 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-sky-700">หลักการทำงานของเรา</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              เหตุผลที่โรงแรม 5 ดาวและองค์กรชั้นนำเลือก PAC Engineering
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CORE_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
              >
                <span className="font-mono text-xl font-bold text-sky-600 tabular-nums">
                  {pillar.number}.
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-950">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/references')}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#07162B] px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
            >
              <span>ดูผลงานโครงการทั้งหมด</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-sky-600 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-700 transition-colors"
            >
              <span>ติดต่อทีมวิศวกร</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
