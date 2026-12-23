import heroFallbackImg from '../assets/images/hero_pac_engineering_1798020579993.jpg';
import frenergyFallbackImg from '../assets/images/product_pac_frenergy_1798020579936.jpg';
import pooltemperFallbackImg from '../assets/images/product_pac_pooltemper_1798020581032.jpg';
import hybridVrfFallbackImg from '../assets/images/product_pac_hybrid_vrf_1798020580941.jpg';
import heatpumpFallbackImg from '../assets/images/product_pac_heatpump_1798020582684.jpg';
import resortFallbackImg from '../assets/images/project_luxury_resort_1798020581787.jpg';

export type ProductCategory = 'all' | 'hot-water' | 'hvac-vrf' | 'pool-industrial';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  name: string;
  thaiName: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  series: string;
  featured?: boolean;
  /** Primary real image URL from pacengineering.co.th */
  realImage?: string;
  /** High-resolution local fallback image */
  fallbackImage?: string;
  /** Official product logo from pacengineering.co.th */
  productLogoUrl?: string;
  /** Secondary diagram / system image from pacengineering.co.th */
  diagramImage?: string;
  schematicType?: 'solar-vrf' | 'chiller';
  shortDescription: string;
  detailedDescription: string;
  extendedOverview: string;
  keyMetric: string;
  keyMetricLabel: string;
  highlights: string[];
  applications: string[];
  specs: ProductSpec[];
}

export interface EngineeringService {
  id: string;
  number: string;
  title: string;
  englishTitle: string;
  realImage: string;
  fallbackImage: string;
  summary: string;
  deliverables: string[];
}

export interface ReferenceRegion {
  id: string;
  label: string;
  englishLabel: string;
  projects: {
    name: string;
    highlight?: string;
  }[];
}

export interface FeaturedReferenceCase {
  id: string;
  name: string;
  region: string;
  sector: string;
  system: string;
  outcome: string;
  realImage: string;
  fallbackImage: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  realImage: string;
  fallbackImage: string;
  content: string[];
  sourceUrl: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  realImage: string;
  fallbackImage: string;
  content: string[];
  keyTakeaways: string[];
  sourceUrl: string;
}

export interface FaqItem {
  id: string;
  category: 'frenergy' | 'pooltemper' | 'general';
  categoryLabel: string;
  question: string;
  answer: string;
  bullets?: string[];
}

export const LOCAL_FALLBACK_IMAGES = {
  hero: heroFallbackImg,
  frenergy: frenergyFallbackImg,
  pooltemper: pooltemperFallbackImg,
  hybridVrf: hybridVrfFallbackImg,
  heatpump: heatpumpFallbackImg,
  resort: resortFallbackImg,
};

export const COMPANY_INFO = {
  brandName: 'PAC Engineering',
  legalNameTh: 'บริษัท แพค เอ็นจิเนียริ่ง เซอร์วิส จำกัด',
  legalNameEn: 'PAC Engineering Service Co., Ltd.',
  slogan: 'การที่ลูกค้าได้ลดต้นทุนด้านพลังงานคือหน้าที่ของเรา',
  logoUrl: 'https://www.pacengineering.co.th/wp-content/uploads/2015/09/logo.png',
  officeMapImageUrl:
    'https://www.pacengineering.co.th/wp-content/uploads/2019/06/%E0%B9%81%E0%B8%9C%E0%B8%99%E0%B8%97%E0%B8%B5%E0%B9%88-PAC-ENGINEERING-SERVICE1-300x200.png',
  aboutPhotoUrl: 'https://www.pacengineering.co.th/wp-content/uploads/2015/09/10006.jpg',
  addressTh: '262 ซอยรามอินทรา 65 ถนนรามอินทรา แขวงท่าแร้ง เขตบางเขน กรุงเทพมหานคร 10230',
  addressEn: '262 Soi Ramintra 65, Ramintra Road, Tha Raeng, Bang Khen, Bangkok 10230, Thailand',
  officePhone: '02-945-8364-5',
  officePhoneRaw: '029458364',
  fax: '02-945-8366',
  mobilePhones: [
    { label: 'ฝ่ายขายและวิศวกรโครงการ 1', display: '091-840-4999', raw: '0918404999' },
    { label: 'ฝ่ายขายและวิศวกรโครงการ 2', display: '089-499-8487', raw: '0894998487' },
  ],
  emails: [
    { label: 'ติดต่อสอบถามทั่วไป / ขอใบเสนอราคา', address: 'contact@pacengineering.co.th' },
    { label: 'ฝ่ายวิศวกรรมและโครงการ', address: 'nuthawuth@pacengineering.co.th' },
  ],
  website: 'https://www.pacengineering.co.th/',
  businessHours: 'จันทร์ – เสาร์ เวลา 08:30 – 17:30 น.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=262+Soi+Ramintra+65+Tha+Raeng+Bang+Khen+Bangkok+10230',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=262%20%E0%B8%8B%E0%B8%AD%E0%B8%A2%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%AD%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B8%B2%2065%20%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%99%E0%B8%84%E0%B8%A3&t=&z=15&ie=UTF8&iwloc=&output=embed',
};

export const HERO_SLIDES = [
  {
    id: 'hvac-hotwater',
    tabLabel: 'ออกแบบและติดตั้งระบบ',
    headline: 'ออกแบบ ติดตั้ง บริการงานระบบปรับอากาศและน้ำร้อน ด้วยทีมงานมืออาชีพ',
    subheadline:
      'PAC Engineering ให้บริการออกแบบ ติดตั้ง และปรับปรุงระบบปรับอากาศ ระบบน้ำร้อน Chiller, Heat Pump และ Heat Recovery ครบวงจรสำหรับอาคารธุรกิจ โรงแรม โรงพยาบาล และที่พักอาศัย',
    realImage:
      'https://www.pacengineering.co.th/wp-content/uploads/2015/11/showcase-header-1020x300.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.hero,
    statValue: '50+',
    statLabel: 'โรงแรมและโครงการชั้นนำทั่วประเทศไว้วางใจ',
  },
  {
    id: 'energy-saving',
    tabLabel: 'ลดต้นทุนพลังงาน',
    headline: 'ให้คำปรึกษาด้านการลดต้นทุนการใช้พลังงานอย่างเป็นระบบ',
    subheadline:
      'เปลี่ยนความร้อนเหลือทิ้งจากเครื่องปรับอากาศเป็นน้ำร้อนฟรีด้วย PAC Frenergy และยกระดับประสิทธิภาพด้วยเทคโนโลยี Heat Pump ที่ช่วยลดค่าไฟฟ้าสูงสุด 75%–80%',
    realImage:
      'https://www.pacengineering.co.th/wp-content/uploads/2015/11/electric_meters_smart_study.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.heatpump,
    statValue: '75%+',
    statLabel: 'ประหยัดค่าไฟฟ้าในระบบผลิตน้ำร้อน',
  },
  {
    id: 'our-mission',
    tabLabel: 'พันธกิจของ PAC',
    headline: 'การที่ลูกค้าได้ลดต้นทุนด้านพลังงาน คือหน้าที่ของเรา',
    subheadline:
      'คำนวณภาระโหลด ประเมินความคุ้มค่าและระยะเวลาคืนทุนอย่างตรงไปตรงมา พร้อมดูแลบำรุงรักษาระบบต่อเนื่องตลอดอายุการใช้งานโดยทีมวิศวกรผู้เชี่ยวชาญ',
    realImage: 'https://www.pacengineering.co.th/wp-content/uploads/2015/09/100033.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.resort,
    statValue: '4 – 5x',
    statLabel: 'ประสิทธิภาพพลังงานเหนือกว่าฮีตเตอร์ไฟฟ้า',
  },
];

export const PRODUCT_CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'ผลิตภัณฑ์ทั้งหมด' },
  { id: 'hot-water', label: 'ระบบน้ำร้อนประหยัดพลังงาน' },
  { id: 'hvac-vrf', label: 'ระบบปรับอากาศ & VRF' },
  { id: 'pool-industrial', label: 'สระว่ายน้ำ & อุตสาหกรรม' },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'pac-frenergy',
    name: 'PAC Frenergy',
    thaiName: 'เครื่องทำน้ำร้อนจากเครื่องปรับอากาศ',
    category: 'hot-water',
    categoryLabel: 'ระบบน้ำร้อนจากแอร์',
    series: 'Heat Recovery Water Heater',
    featured: true,
    realImage:
      'https://www.pacengineering.co.th/wp-content/uploads/2015/11/PAC-TANK-2558-ALL-400x400.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.frenergy,
    productLogoUrl:
      'https://www.pacengineering.co.th/wp-content/uploads/2015/11/frenergy-logo.png',
    diagramImage: 'https://www.pacengineering.co.th/wp-content/uploads/2015/11/frenergy.jpg',
    shortDescription:
      'ผลิตน้ำอุ่นและน้ำร้อนด้วยพลังงานเหลือใช้จากการทำงานของเครื่องปรับอากาศ ประหยัดเงิน 2 ต่อ ได้น้ำร้อนฟรีพร้อมลดค่าไฟแอร์ลง 10–30%',
    detailedDescription:
      'PAC Frenergy ผลิตน้ำอุ่นและน้ำร้อนด้วยพลังงานเหลือใช้จากการทำงานของเครื่องปรับอากาศที่ท่านใช้งานอยู่ ซึ่งแตกต่างจากเครื่องทำน้ำร้อนทั่วไปที่ใช้ไฟฟ้าหรือแก๊ส นอกจากจะได้น้ำร้อนและน้ำอุ่นใช้ฟรีแล้ว ยังช่วยลดความร้อนจากการทำงานของเครื่องปรับอากาศ ทำให้ทำความเย็นได้ดีขึ้น ลดค่าไฟลง 10–30% และช่วยยืดอายุการใช้งานของคอมเพรสเซอร์ให้ยาวนานขึ้น',
    extendedOverview:
      'ตัวเครื่องออกแบบเป็นถังแรงดัน 2 ชั้น ความหนาต่ำสุด 2 มิลลิเมตร หุ้มฉนวนกันความร้อนพิเศษเก็บความร้อนได้ยาวนาน ป้องกันความร้อนถ่ายเทออกสู่ผิวนอกถัง มั่นใจในความปลอดภัยด้วยวาล์วลดอุณหภูมิและแรงดัน (TP Valve) ติดตั้งได้ทั้งแนวตั้งและแนวนอน แบบแขวนผนังหรือตั้งพื้น พร้อมช่องใส่ฮีทเตอร์ไฟฟ้าสำรองกรณีไม่ได้เปิดเครื่องปรับอากาศเป็นเวลานาน',
    keyMetric: 'ฟรีน้ำร้อน + ลดไฟแอร์ 10–30%',
    keyMetricLabel: 'ความคุ้มค่า 2 ต่อจากพลังงานความร้อนเหลือทิ้ง',
    highlights: [
      'ผลิตน้ำร้อนฟรีจากความร้อนเหลือทิ้งของแอร์ อุณหภูมิสูงสุด 55°C – 70°C',
      'ช่วยลดภาระคอมเพรสเซอร์แอร์ ทำให้แอร์เย็นเร็วขึ้นและลดค่าไฟลง 10–30%',
      'ปลอดภัยด้วยวาล์วลดอุณหภูมิและแรงดัน (TP Valve) ถังแรงดัน 2 ชั้นหนาต่ำสุด 2 มม.',
      'มีขนาดถังตั้งแต่ 50–200 ลิตร และรุ่น 100 ลิตรขึ้นไปมีแบบ 2 ไส้ ต่อแอร์ 2 ตัวพร้อมกันได้',
      'ติดตั้งได้ทั้งแนวตั้ง/แนวนอน แขวนผนังหรือตั้งพื้น พร้อมช่องฮีทเตอร์สำรอง',
    ],
    applications: ['โรงแรมและรีสอร์ต', 'โรงพยาบาลและสปา', 'ฟิตเนสและคลับเฮาส์', 'บ้านพักอาศัย'],
    specs: [
      { label: 'หลักการทำงาน', value: 'Air-Conditioning Heat Recovery (แลกเปลี่ยนความร้อนสารทำความเย็นกับน้ำ)' },
      { label: 'ขนาดถังมาตรฐาน', value: '50 / 100 / 150 / 200 ลิตร (รุ่น 100 ลิตร+ มีแบบ 2 ไส้)' },
      { label: 'โครงสร้างถัง', value: 'ถังแรงดัน 2 ชั้น ความหนาต่ำสุด 2 มม. หุ้มฉนวนพิเศษ' },
      { label: 'ระบบความปลอดภัย', value: 'วาล์วลดอุณหภูมิและแรงดัน (TP Valve)' },
      { label: 'การติดตั้ง', value: 'แนวตั้ง / แนวนอน · แขวนยึดผนัง / ตั้งพื้น' },
      { label: 'ออปชันสำรอง', value: 'รองรับช่องใส่ฮีทเตอร์ไฟฟ้าสำรอง' },
    ],
  },
  {
    id: 'pac-pooltemper',
    name: 'PAC Pooltemper',
    thaiName: 'เครื่องปรับอุณหภูมิสระว่ายน้ำประหยัดพลังงาน',
    category: 'pool-industrial',
    categoryLabel: 'สระว่ายน้ำ',
    series: 'Swimming Pool Heat Pump',
    featured: true,
    realImage:
      'https://www.pacengineering.co.th/wp-content/uploads/2015/09/pool-temper-product1-400x400.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.pooltemper,
    productLogoUrl:
      'https://www.pacengineering.co.th/wp-content/uploads/2015/09/pool-temper-logo1.jpg',
    diagramImage: 'https://www.pacengineering.co.th/wp-content/uploads/2015/09/10005.jpg',
    shortDescription:
      'ทำได้ทั้งน้ำอุ่นและน้ำเย็น ประหยัดไฟกว่าฮีตเตอร์ทั่วไป 5 เท่า (น้อยกว่าไฟฟ้า 500% น้อยกว่าแก๊ส 300%) คอยล์ไทเทเนียมอายุ 15 ปี คุมผ่านสมาร์ทโฟน',
    detailedDescription:
      'PAC Pooltemper มีหลักการทำงานคล้ายเครื่องปรับอากาศ โดยดึงพลังงานความร้อนจากอากาศภายนอกมาปรับอุณหภูมิน้ำในสระโดยไม่ใช้แก๊สและไม่ใช้ฮีตเตอร์ไฟฟ้า ประหยัดไฟฟ้ามากกว่าระบบปรับอุณหภูมิสระทั่วไปถึง 5 เท่า ใช้พลังงานน้อยกว่าระบบไฟฟ้า 500% และน้อยกว่าระบบแก๊ส 300%',
    extendedOverview:
      'อุปกรณ์แลกเปลี่ยนความร้อนผลิตจากไทเทเนียมแท้ (Titanium Heat Exchanger) ทนทานต่อการกัดกร่อนสูง รองรับทั้งสระระบบคลอรีนและระบบเกลือ ใช้งานยาวนานถึง 15 ปี สามารถติดตั้งได้แม้สร้างสระเสร็จแล้ว มาพร้อมโฟลสวิตซ์ป้องกันอันตรายขณะไม่มีน้ำไหลผ่าน หน้าจอ LED ระบบสัมผัส และระบบควบคุมทางไกลผ่านสมาร์ทโฟนทั้ง iOS และ Android',
    keyMetric: 'ประหยัดไฟ 5 เท่า',
    keyMetricLabel: 'ใช้พลังงานน้อยกว่าไฟฟ้า 500% · คอยล์ไทเทเนียม 15 ปี',
    highlights: [
      'รองรับทั้งโหมดทำน้ำอุ่นและโหมดทำน้ำเย็นในเครื่องเดียว',
      'ประหยัดพลังงานกว่าระบบไฟฟ้า 500% และน้อยกว่าระบบแก๊ส 300%',
      'อุปกรณ์แลกเปลี่ยนความร้อน Titanium แท้ ทนคลอรีนและสระน้ำเกลือ อายุการใช้งาน 15 ปี',
      'ควบคุมผ่านหน้าจอ LED ระบบสัมผัส และสั่งงานทางไกลผ่านสมาร์ทโฟน iOS / Android',
      'ปลอดภัยด้วย Flow Switch ตัดการทำงานเมื่อไม่มีน้ำไหลผ่าน พร้อมระบบ Auto Defrost',
    ],
    applications: ['สระว่ายน้ำโรงแรมและพูลวิลล่า', 'สระว่ายน้ำบ้านพักอาศัย', 'สระธาราบำบัด', 'สปอร์ตคลับ'],
    specs: [
      { label: 'โหมดการทำงาน', value: 'ทำน้ำอุ่น (Heating) และทำน้ำเย็น (Cooling)' },
      { label: 'ความประหยัดพลังงาน', value: 'ประหยัดกว่าฮีตเตอร์ 5 เท่า (น้อยกว่าไฟฟ้า 500% / แก๊ส 300%)' },
      { label: 'คอยล์แลกเปลี่ยนความร้อน', value: 'Titanium Heat Exchanger ทนกัดกร่อนสูงสุด (15 ปี)' },
      { label: 'ระบบสระที่รองรับ', value: 'สระระบบคลอรีน และสระระบบน้ำเกลือ' },
      { label: 'การควบคุมอัจฉริยะ', value: 'LED Touch Screen + แอปสมาร์ทโฟน iOS & Android' },
      { label: 'ความปลอดภัยและสารทำความเย็น', value: 'Flow Switch · Auto Defrost · สารทำความเย็น R410a' },
    ],
  },
  {
    id: 'pac-hybrid-plus',
    name: 'PAC Hybrid Plus',
    thaiName: 'ระบบปรับอากาศมัลติ VRF ผลิตน้ำร้อนร่วม',
    category: 'hvac-vrf',
    categoryLabel: 'ปรับอากาศ & VRF',
    series: 'DC Inverter Hybrid Multi-VRF',
    featured: true,
    realImage:
      'https://www.pacengineering.co.th/wp-content/uploads/2016/02/all-hybrid-plus-products1-400x400.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.hybridVrf,
    diagramImage:
      'https://www.pacengineering.co.th/wp-content/uploads/2016/02/hybrid-plus-cover.jpg',
    shortDescription:
      'ระบบ VRF ที่ใช้เทคโนโลยี DC Inverter ผสานการทำน้ำร้อนฟรีจากความร้อนเหลือทิ้ง ปรับอากาศได้ทั้งเย็นและอุ่น ตอบโจทย์อาคารใหญ่และโรงแรม',
    detailedDescription:
      'แพค ไฮบริด พลัส (PAC Hybrid Plus) เป็นระบบ VRF ที่ใช้เทคโนโลยี DC Inverter ทำให้ประหยัดพลังงานมากยิ่งขึ้น รองรับแฟนคอยล์ภายในได้หลายรูปแบบ ออกแบบมาเพื่อผลิตน้ำร้อนได้ฟรีหรือเสียค่าใช้จ่ายน้อยกว่าระบบทำน้ำร้อนทั่วไปโดยการนำความร้อนเหลือทิ้งกลับมาใช้ใหม่',
    extendedOverview:
      'ในอาคารสำนักงาน โรงแรม โรงพยาบาล และสถานศึกษา ระบบปรับอากาศมักมีสัดส่วนการใช้ไฟฟ้าสูงกว่า 50% ของพลังงานทั้งอาคาร PAC Hybrid Plus จึงรวมข้อดีของระบบ Inverter, ระบบ VRF และเทคโนโลยีทำน้ำร้อนฟรี PAC Frenergy ไว้ในระบบเดียว เพื่อบริหารพลังงานอย่างคุ้มค่าสูงสุดทั้งโหมดทำความเย็น ทำความอุ่น และผลิตน้ำร้อน',
    keyMetric: 'VRF + น้ำร้อนฟรี',
    keyMetricLabel: 'DC Inverter ประสิทธิภาพสูงสำหรับอาคารขนาดใหญ่',
    highlights: [
      'ผสานข้อดีของ DC Inverter + Multi-VRF + ระบบทำน้ำร้อนฟรี PAC Frenergy',
      'รองรับคอยล์เย็น (Fan Coil Unit) ภายในได้หลายรูปแบบตามสถาปัตยกรรมห้อง',
      'ปรับอุณหภูมิห้องได้ทั้งความเย็นและความอุ่น พร้อมผลิตน้ำร้อนไปพร้อมกัน',
      'ลดสัดส่วนค่าไฟฟ้าของระบบปรับอากาศซึ่งคิดเป็นกว่า 50% ของอาคารธุรกิจ',
    ],
    applications: ['โรงแรมและรีสอร์ตขนาดใหญ่', 'อาคารสำนักงาน', 'โรงพยาบาล', 'สถานศึกษาและคอนโดมิเนียม'],
    specs: [
      { label: 'เทคโนโลยีหลัก', value: 'DC Inverter Multi-VRF + Heat Recovery Hot Water' },
      { label: 'รูปแบบการใช้งาน', value: 'Cooling + Heating + Free Hot Water Simultaneous' },
      { label: 'ชุดคอยล์เย็นที่รองรับ', value: 'Wall / Cassette / Duct / Ceiling Concealed' },
      { label: 'ประสิทธิภาพพลังงานรวม', value: 'Combined COP สูงสุด 5.5 – 6.8' },
      { label: 'ระบบควบคุมอาคาร', value: 'Centralized Controller & BMS Integration Ready' },
    ],
  },
  {
    id: 'pac-heatpump',
    name: 'PAC Heat Pump',
    thaiName: 'เครื่องทำน้ำร้อนปั๊มความร้อนเชิงพาณิชย์และอุตสาหกรรม',
    category: 'hot-water',
    categoryLabel: 'ระบบน้ำร้อนอุตสาหกรรม',
    series: 'Commercial & Very High Temp (80°C)',
    realImage:
      'https://www.pacengineering.co.th/wp-content/uploads/2015/11/100037-100x100.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.heatpump,
    shortDescription:
      'เครื่องทำน้ำร้อนปั๊มความร้อนประหยัดไฟกว่าฮีตเตอร์ไฟฟ้า 4 เท่า รองรับรุ่นอุณหภูมิสูงพิเศษ 80°C สำหรับโรงแรม โรงพยาบาล และโรงงานอาหาร',
    detailedDescription:
      'ระบบเครื่องทำน้ำร้อนปั๊มความร้อน (Air-to-Water Heat Pump) เกรดพาณิชย์และอุตสาหกรรม ดึงพลังงานความร้อนจากอากาศมาผลิตน้ำร้อนได้อย่างต่อเนื่องตลอด 24 ชั่วโมง ประหยัดพลังงานไฟฟ้าสูงสุดถึง 75% เมื่อเทียบกับหม้อต้มไฟฟ้าหรือบอยเลอร์น้ำมัน/แก๊ส',
    extendedOverview:
      'ออกแบบให้ต่อขนานแบบโมดูลาร์ได้ตั้งแต่ขนาดเล็กสำหรับรีสอร์ต จนถึงพิกัดกำลังสูงระดับ 67 kW+ ต่อชุด (เช่นโครงการโรงแรมดุสิตธานี หัวหิน) รวมถึงรุ่น Very High Temp ที่ทำน้ำร้อนได้สูงถึง 80°C สำหรับงานซักรีด ครัวอุตสาหกรรม และกระบวนการฆ่าเชื้อ',
    keyMetric: 'สูงสุด 80°C',
    keyMetricLabel: 'ประหยัดพลังงานกว่าฮีตเตอร์ไฟฟ้า 4 เท่า',
    highlights: [
      'ประหยัดพลังงานไฟฟ้ามากถึง 75% (COP ~4.0) คืนทุนรวดเร็ว',
      'รองรับการต่อขนานแบบ Modular เพิ่มกำลังการผลิตน้ำร้อนได้ตามขนาดโครงการ',
      'รุ่นพิเศษ Very High Temp ทำน้ำร้อนได้สูงถึง 80°C สำหรับงานอุตสาหกรรม',
      'ลดการปล่อยความร้อนและก๊าซคาร์บอนไดออกไซด์ ไร้ควันและไอเสีย',
    ],
    applications: ['โรงแรมระดับ 4–5 ดาว', 'โรงพยาบาลและห้องซักรีด', 'โรงงานอาหารและเครื่องดื่ม', 'เซอร์วิสอพาร์ตเมนต์'],
    specs: [
      { label: 'อุณหภูมิน้ำร้อนขาออก', value: '55°C – 60°C (Standard) / สูงสุด 80°C (High Temp)' },
      { label: 'ประสิทธิภาพพลังงาน', value: 'ประหยัดกว่าฮีตเตอร์ไฟฟ้า 4 เท่า (COP ~4.0)' },
      { label: 'ขนาดกำลังความร้อน', value: '3.5 kW – 100+ kW (Modular Parallel)' },
      { label: 'ระบบไฟฟ้า', value: '220V / 1Ph และ 380V / 3Ph 50Hz' },
    ],
  },
  {
    id: 'pac-solar-vrf',
    name: 'PAC Solar VRF',
    thaiName: 'ระบบปรับอากาศ VRF พลังงานแสงอาทิตย์',
    category: 'hvac-vrf',
    categoryLabel: 'พลังงานแสงอาทิตย์ & VRF',
    series: 'Solar-Assisted HVAC System',
    realImage:
      'https://www.pacengineering.co.th/wp-content/uploads/2016/03/pac-solar-panel-300x200.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.hybridVrf,
    schematicType: 'solar-vrf',
    shortDescription:
      'ผสานพลังงานแสงอาทิตย์เข้ากับระบบปรับอากาศ VRF ลดภาระค่าไฟฟ้าช่วงพีคกลางวันสำหรับอาคารสำนักงาน โชว์รูม และสถานศึกษา',
    detailedDescription:
      'โซลูชันระบบปรับอากาศที่เชื่อมต่อแผงโซลาร์เซลล์เข้ากับชุดคอมเพรสเซอร์ DC Inverter VRF โดยตรง ช่วยลดการสูญเสียพลังงานจากการแปลงกระแสไฟฟ้า และนำพลังงานแสงอาทิตย์มาลดต้นทุนค่าไฟฟ้าในช่วงเวลากลางวันซึ่งเป็นช่วงที่มีอัตราค่าไฟสูงที่สุด',
    extendedOverview:
      'ระบบสามารถผสานพลังงานจากแผงโซลาร์เซลล์และไฟบ้าน/ไฟอาคารได้อย่างราบรื่นอัตโนมัติโดยไม่สะดุด เหมาะอย่างยิ่งสำหรับอาคารสำนักงาน โชว์รูม โรงเรียน และโรงงานที่เปิดเครื่องปรับอากาศตลอดช่วง 08:00–18:00 น.',
    keyMetric: 'Solar + Grid',
    keyMetricLabel: 'ลดค่าไฟฟ้าช่วง Peak กลางวันอย่างมีนัยสำคัญ',
    highlights: [
      'เชื่อมต่อพลังงานแสงอาทิตย์ร่วมกับระบบปรับอากาศ VRF โดยตรง',
      'ลดค่าไฟฟ้าช่วงกลางวัน (Peak Load) ของอาคารพาณิชย์และสำนักงาน',
      'สลับและผสานแหล่งจ่ายไฟอัตโนมัติ ทำงานต่อเนื่องแม้ในวันฟ้าครึ้ม',
      'สนับสนุนเป้าหมายองค์กรคาร์บอนต่ำและมาตรฐานอาคารสีเขียว',
    ],
    applications: ['อาคารสำนักงานและโชว์รูม', 'มหาวิทยาลัยและโรงเรียน', 'โรงพยาบาล', 'โรงงานอุตสาหกรรม'],
    specs: [
      { label: 'แหล่งพลังงาน', value: 'Solar PV DC + Grid Hybrid Power' },
      { label: 'เทคโนโลยีคอมเพรสเซอร์', value: 'Full DC Inverter VRF' },
      { label: 'ช่วงเวลาที่คุ้มค่าสูงสุด', value: 'อาคารที่ใช้งานกลางวัน 08:00 – 18:00 น.' },
      { label: 'การควบคุม', value: 'Auto Power-Mix & Energy Monitoring' },
    ],
  },
  {
    id: 'pac-chiller-watercooled',
    name: 'Chiller & Water Cooled System',
    thaiName: 'ระบบน้ำเย็น Chiller และ Water Cooled Split Type',
    category: 'pool-industrial',
    categoryLabel: 'อาคารใหญ่ & อุตสาหกรรม',
    series: 'Hot & Chilled Water Engineering',
    schematicType: 'chiller',
    shortDescription:
      'ออกแบบและติดตั้งระบบ Chiller, Hot & Chill Water System และ Water Cooled Split Type พร้อมโซลูชัน Heat Recovery สำหรับโครงการขนาดใหญ่',
    detailedDescription:
      'บริการด้านวิศวกรรมครบวงจรสำหรับระบบทำน้ำเย็น Chiller และระบบปรับอากาศระบายความร้อนด้วยน้ำ (Water Cooled Split Type) รวมถึงระบบน้ำร้อน-น้ำเย็นร่วมกัน (Hot & Chill Water System) ที่ออกแบบเฉพาะให้เหมาะกับภาระโหลดจริงของแต่ละอาคาร',
    extendedOverview:
      'รองรับทั้งงานติดตั้งใหม่และงานปรับปรุงระบบเดิม (Chiller Retrofit) เพื่อเพิ่มประสิทธิภาพและลดการใช้พลังงาน พร้อมทีมวิศวกรดูแลบำรุงรักษาเชิงป้องกัน (PM) ตลอดอายุการใช้งาน',
    keyMetric: '24/7 เสถียรสูง',
    keyMetricLabel: 'ออกแบบตามมาตรฐานวิศวกรรมอาคารและ ASHRAE',
    highlights: [
      'ออกแบบห้องเครื่อง Chiller ระบบท่อหุ้มฉนวน ปั๊มน้ำ และ Cooling Tower ครบวงจร',
      'รองรับชุดดึงความร้อนกลับมาใช้ผลิตน้ำร้อน (Chiller Heat Recovery)',
      'บริการปรับปรุงระบบ Chiller เดิม (Retrofit) เพื่อลดต้นทุนค่าไฟฟ้า',
      'ดูแลบำรุงรักษาตามรอบ (Annual PM) โดยทีมช่างและวิศวกรผู้เชี่ยวชาญ',
    ],
    applications: ['โรงงานอุตสาหกรรม', 'โรงแรมขนาดใหญ่', 'ศูนย์การค้าและอาคารสูง', 'โรงพยาบาล'],
    specs: [
      { label: 'ประเภทระบบ', value: 'Air-Cooled / Water-Cooled Chiller & Water Cooled Split Type' },
      { label: 'ระบบน้ำร่วม', value: 'Hot & Chill Water Integrated Engineering' },
      { label: 'มาตรฐานงานออกแบบ', value: 'ASHRAE และวิศวกรรมสถานแห่งประเทศไทย' },
      { label: 'บริการหลังการขาย', value: 'Energy Audit, Retrofit & Annual PM Contract' },
    ],
  },
];

/** All 8 authentic engineering services from https://www.pacengineering.co.th/service/ */
export const ENGINEERING_SERVICES: EngineeringService[] = [
  {
    id: 'chiller',
    number: '01',
    title: 'ออกแบบติดตั้งระบบ Chiller',
    englishTitle: 'Chiller System Engineering',
    realImage:
      'https://www.pacengineering.co.th/wp-content/uploads/2017/10/IMG_2885-300x200.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.hero,
    summary:
      'คำนวณ Cooling Load ออกแบบห้องเครื่อง ท่อน้ำเย็น ปั๊มหมุนเวียน และติดตั้งระบบ Air-Cooled / Water-Cooled Chiller สำหรับอาคารขนาดใหญ่ โรงแรม โรงพยาบาล และโรงงาน',
    deliverables: ['คำนวณโหลดและเขียนแบบวิศวกรรม', 'ติดตั้งระบบท่อหุ้มฉนวนและปั๊ม', 'ทดสอบเดินเครื่องและปรับสมดุลระบบ'],
  },
  {
    id: 'heat-pump',
    number: '02',
    title: 'ออกแบบติดตั้งระบบ Heat Pump',
    englishTitle: 'Commercial & Industrial Heat Pump',
    realImage:
      'https://www.pacengineering.co.th/wp-content/uploads/2017/10/IMG_3568-300x200.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.heatpump,
    summary:
      'ออกแบบและติดตั้งระบบทำน้ำร้อนปั๊มความร้อนประสิทธิภาพสูง ประหยัดไฟฟ้ากว่าฮีตเตอร์ถึง 4 เท่า พร้อมถังเก็บน้ำร้อนสเตนเลสและระบบควบคุมอุณหภูมิอัตโนมัติ',
    deliverables: ['ประเมินปริมาณการใช้น้ำร้อนรายวัน', 'ออกแบบถังเก็บและท่อน้ำร้อนหมุนเวียน', 'ติดตั้งระบบควบคุมอุณหภูมิอัจฉริยะ'],
  },
  {
    id: 'heat-recovery',
    number: '03',
    title: 'ออกแบบติดตั้งระบบ Heat Recovery',
    englishTitle: 'Waste Heat Recovery System',
    realImage: 'https://www.pacengineering.co.th/wp-content/uploads/2015/11/frenergy.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.frenergy,
    summary:
      'ติดตั้งระบบดึงความร้อนเหลือทิ้งจากเครื่องปรับอากาศและ Chiller กลับมาผลิตน้ำร้อนใช้งานฟรี (PAC Frenergy) ช่วยลดภาระคอมเพรสเซอร์และลดค่าไฟฟ้าสองต่อ',
    deliverables: ['สำรวจระบบปรับอากาศเดิม', 'ออกแบบจุดเชื่อมต่อ Heat Recovery', 'ทดสอบประสิทธิภาพการถ่ายเทความร้อน'],
  },
  {
    id: 'hybrid-heat-pump',
    number: '04',
    title: 'ออกแบบติดตั้งระบบ Hybrid Heat Pump',
    englishTitle: 'Hybrid VRF & Hot Water System',
    realImage:
      'https://www.pacengineering.co.th/wp-content/uploads/2016/02/hybrid-plus-cover.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.hybridVrf,
    summary:
      'วางระบบปรับอากาศแบบมัลติ VRF ผสานระบบผลิตน้ำร้อนร่วม (PAC Hybrid Plus) ลดพื้นที่ติดตั้งคอยล์ร้อนและลดการใช้พลังงานรวมของอาคารธุรกิจ',
    deliverables: ['ออกแบบเดินท่อสารทำความเย็น VRF', 'ผสานชุดผลิตน้ำร้อนในวงจรเดียว', 'เชื่อมต่อระบบควบคุมอาคาร BMS'],
  },
  {
    id: 'solar-vrf',
    number: '05',
    title: 'ออกแบบติดตั้งระบบ Solar VRF',
    englishTitle: 'Solar-Assisted VRF Air Conditioning',
    realImage:
      'https://www.pacengineering.co.th/wp-content/uploads/2016/03/pac-solar-panel-300x200.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.hybridVrf,
    summary:
      'ผสานพลังงานแสงอาทิตย์เข้ากับระบบปรับอากาศ DC Inverter VRF เพื่อลดค่าไฟฟ้าช่วงเวลากลางวัน (Peak Load) เหมาะสำหรับสำนักงาน โชว์รูม และสถานศึกษา',
    deliverables: ['วิเคราะห์พื้นที่ติดตั้งแผงโซลาร์', 'เชื่อมต่อระบบ DC VRF อัตโนมัติ', 'ประเมินระยะเวลาคืนทุนพลังงาน'],
  },
  {
    id: 'water-cooled-split',
    number: '06',
    title: 'ออกแบบติดตั้งระบบ Water Cooled Split Type',
    englishTitle: 'Water-Cooled Split Air Conditioning',
    realImage:
      'https://www.pacengineering.co.th/wp-content/uploads/2015/11/showcase-header-1020x300.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.hero,
    summary:
      'โซลูชันเครื่องปรับอากาศระบายความร้อนด้วยน้ำสำหรับอาคารสูง พื้นที่จำกัดในการวางคอยล์ร้อน หรือโครงการที่มีระบบน้ำหล่อเย็นกลางอยู่แล้ว',
    deliverables: ['ออกแบบวงจรน้ำหล่อเย็นและวาล์วควบคุม', 'ลดเสียงและลดความร้อนสะสมรอบอาคาร', 'บำรุงรักษาง่ายและเสถียรสูง'],
  },
  {
    id: 'pool-heat-pump',
    number: '07',
    title: 'ออกแบบติดตั้งระบบ Pool Heat Pump ปรับอุณหภูมิสระว่ายน้ำ',
    englishTitle: 'Swimming Pool Temperature Control',
    realImage: 'https://www.pacengineering.co.th/wp-content/uploads/2015/09/10005.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.pooltemper,
    summary:
      'ออกแบบและติดตั้งเครื่องปรับอุณหภูมิสระว่ายน้ำ PAC Pooltemper ทั้งโหมดน้ำอุ่นและน้ำเย็น ปลอดภัยไร้แก๊ส คอยล์ไทเทเนียมทนสระเกลือ/คลอรีน ควบคุมผ่านสมาร์ทโฟน',
    deliverables: ['คำนวณขนาดบีทียูตามปริมาตรและสภาพอากาศ', 'ติดตั้งชุดบายพาสและ Flow Switch', 'ตั้งค่าควบคุมผ่านแอป iOS/Android'],
  },
  {
    id: 'hot-chill-water',
    number: '08',
    title: 'ออกแบบติดตั้งระบบ Hot & Chill Water System น้ำร้อน-น้ำเย็น',
    englishTitle: 'Integrated Hot & Chilled Water System',
    realImage:
      'https://www.pacengineering.co.th/wp-content/uploads/2015/11/electric_meters_smart_study.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.heatpump,
    summary:
      'ระบบวิศวกรรมผลิตน้ำร้อนและน้ำเย็นพร้อมกันอย่างสมบูรณ์แบบสำหรับโรงแรม โรงพยาบาล และโรงงาน ช่วยใช้พลังงานไฟฟ้าทุกหน่วยให้เกิดประโยชน์สูงสุดทั้งสองด้าน',
    deliverables: ['ออกแบบสมดุลโหลดร้อน-เย็น', 'ระบบท่อแยกโซนพร้อมฉนวนมาตรฐาน', 'สัญญาบำรุงรักษาเชิงป้องกันรายปี'],
  },
];

export const FEATURED_REFERENCE_CASES: FeaturedReferenceCase[] = [
  {
    id: 'glacire-hotel',
    name: 'Glacire Hotel (โรงแรมกลาเซียร์)',
    region: 'ภาคตะวันออกเฉียงเหนือ · ขอนแก่น',
    sector: 'โรงแรม',
    system: 'ระบบ Heat Pump และระบบน้ำเย็น Chiller',
    outcome: 'ควบคุมอุณหภูมิน้ำร้อนและระบบปรับอากาศเสถียรตลอด 24 ชม. ลดค่าใช้จ่ายพลังงานรายเดือนอย่างชัดเจน',
    realImage: 'https://www.pacengineering.co.th/wp-content/uploads/2015/09/header-250x160.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.resort,
  },
  {
    id: 'tawandang',
    name: 'โรงเบียร์เยอรมันตะวันแดง',
    region: 'กรุงเทพมหานคร',
    sector: 'ธุรกิจอาหารและสถานบันเทิง',
    system: 'ระบบประหยัดพลังงานและระบบน้ำร้อน-น้ำเย็น',
    outcome: 'ยกระดับประสิทธิภาพระบบปรับอากาศและน้ำร้อนสำหรับห้องครัวขนาดใหญ่ ลดต้นทุนค่าไฟช่วงพีค',
    realImage: 'https://www.pacengineering.co.th/wp-content/uploads/2016/02/header-250x160.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.heatpump,
  },
  {
    id: 'the-paz-khaoyai',
    name: 'เดอะ ปาส เขาใหญ่ (The Paz Khao Yai)',
    region: 'นครราชสีมา · เขาใหญ่',
    sector: 'รีสอร์ตระดับพรีเมียม',
    system: 'ระบบน้ำร้อนประหยัดพลังงานและงานระบบวิศวกรรมอาคาร',
    outcome: 'จ่ายน้ำร้อนได้สม่ำเสมอแม้ในสภาพอากาศเย็นจัดบนเขาใหญ่ ทำงานเงียบสงบเหมาะกับรีสอร์ตพักผ่อน',
    realImage: 'https://www.pacengineering.co.th/wp-content/uploads/2016/03/header-250x160.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.hero,
  },
];

/** Authentic client list categorized directly from https://www.pacengineering.co.th/reference/ */
export const REFERENCE_REGIONS: ReferenceRegion[] = [
  {
    id: 'abroad',
    label: 'ต่างประเทศ',
    englishLabel: 'Abroad (Maldives)',
    projects: [{ name: 'Gangehi Island Resort, Maldives', highlight: 'Luxury Island Resort' }],
  },
  {
    id: 'northern',
    label: 'ภาคเหนือ',
    englishLabel: 'Northern Thailand',
    projects: [
      { name: 'Four Seasons Resort Chiangmai', highlight: '5-Star Luxury Resort' },
      { name: 'Anantara Golden Triangle Resort & Spa', highlight: '5-Star Resort' },
      { name: 'Tamarind Village Chiangmai' },
      { name: 'Doi Hom Fha Resort Chiangrai' },
      { name: 'Yantarasiri Boutique Hotel Chiangmai' },
    ],
  },
  {
    id: 'bangkok',
    label: 'กรุงเทพมหานคร',
    englishLabel: 'Bangkok',
    projects: [
      { name: 'โรงเบียร์เยอรมันตะวันแดง', highlight: 'โครงการเด่น' },
      { name: 'Bright Sukhumvit 24 Condominium' },
      { name: 'Column Residence Sukhumvit 16' },
      { name: 'Oakwood Residence Sukhumvit 24' },
      { name: 'Oakwood Trilliant Sukhumvit 18' },
      { name: 'FuramaXclusive Asoke-Sukhumvit' },
      { name: 'FuramaXclusive Sathorn-Silom' },
      { name: 'Bangkok City Suite Hotel' },
      { name: 'Legacy Suite & Legacy Express' },
      { name: 'Unico Express & Tower Inn' },
      { name: 'The Bedrooms Boutique & 24@Home Hotel' },
      { name: 'Narumol Residence & Thanatthicha Tower House' },
      { name: 'Best Ocean Village & หมู่บ้านกานดา พระราม 2' },
    ],
  },
  {
    id: 'huahin-chaam',
    label: 'ชะอำ – หัวหิน',
    englishLabel: 'Cha-Am & Hua Hin',
    projects: [
      { name: 'InterContinental Hua Hin', highlight: '5-Star Beachfront Resort' },
      { name: 'โรงแรมดุสิตธานี หัวหิน', highlight: 'PAC Heat Pump 67 kW × 3 ชุด' },
      { name: 'Thanatthicha Lake Resort & Spa' },
      { name: 'Unico Sandara @ Cha Am' },
      { name: 'Hua Hin Avenue' },
    ],
  },
  {
    id: 'samui-krabi',
    label: 'สมุย – พังงา – กระบี่',
    englishLabel: 'Samui, Phang Nga & Krabi',
    projects: [
      { name: 'Six Senses Samui', highlight: 'Ultra-Luxury Eco Resort' },
      { name: 'The Tongsai Bay Ko Samui', highlight: '5-Star Eco Resort' },
      { name: 'Coral Bay Resort & Spa Ko Samui' },
      { name: 'Ark Bar Beach Resort Ko Samui' },
      { name: 'Cocohut Village Ko Phangan' },
      { name: 'Laem Din Hotel & Chaweng Resort' },
      { name: 'คอเขา ไอส์แลนด์ บีช รีสอร์ท แอนด์ สปา' },
      { name: 'Phi Phi Hotel & Phi Phi Banyan Villa' },
      { name: 'Twin Lotus Resort Koh Lanta' },
      { name: 'Lanta Sea House & Lanta Buri Resort' },
      { name: 'PP Casita' },
    ],
  },
  {
    id: 'phuket',
    label: 'ภูเก็ต',
    englishLabel: 'Phuket',
    projects: [
      { name: 'Twinpalms Phuket Resort', highlight: '5-Star Luxury Resort' },
      { name: 'Mövenpick Resort & Spa Karon Beach', highlight: 'PAC Frenergy System' },
      { name: 'Evason Phuket & Bon Island' },
      { name: 'Metadee Resort Phuket' },
      { name: 'Patong Paragon Resort & Spa' },
      { name: 'Amapuri Resort and Spa' },
      { name: 'I Pavilion & Dara Hotel' },
      { name: 'C&N Resort & Spa & Poppa Palace' },
      { name: 'Baan Yuree Resort & Spa' },
      { name: 'Phuket Country Club Condominium' },
    ],
  },
  {
    id: 'eastern-northeast',
    label: 'ภาคตะวันออก & อีสาน',
    englishLabel: 'Eastern & Northeast',
    projects: [
      { name: 'Glacire Hotel (โรงแรมกลาเซียร์ ขอนแก่น)', highlight: 'Heat Pump & Chiller' },
      { name: 'เดอะ ปาส เขาใหญ่ (The Paz Khao Yai)', highlight: 'โครงการเด่น' },
      { name: 'Koh Chang Paradise Resort & Spa', highlight: 'PAC Frenergy' },
      { name: 'Amari Emerald Cove Koh Chang' },
    ],
  },
  {
    id: 'fitness-spa',
    label: 'ฟิตเนส & สปา',
    englishLabel: 'Fitness & Wellness Spa',
    projects: [
      { name: 'Health Land (Srinakarin, Sathon)', highlight: 'Wellness Spa' },
      { name: 'GMM Fitness Club' },
      { name: 'Crystal Day Spa & Sport City' },
      { name: 'Raintree Spa & Fitness (Thailand) Chiangmai' },
      { name: 'Cheaim Spa Village Phuket & Tamarind Spa Chiangmai' },
      { name: 'ศูนย์สุขภาพ อาศรมชีวกโกมารภัทร บางกะปิ' },
    ],
  },
];

/** Authentic News items from https://www.pacengineering.co.th/news/ */
export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'energy-watch-power-plant',
    title: 'กลุ่มจับตาพลังงานหวังได้คำอธิบายมากกว่านี้',
    category: 'สถานการณ์พลังงาน',
    date: 'ข่าวสารพลังงาน · PAC Engineering',
    excerpt:
      'กลุ่มจับตาพลังงานมองรัฐบาลผลักดันโรงไฟฟ้าเพราะมีความจำเป็น หวังได้คำอธิบายและความโปร่งใสในแผนพลังงานมากขึ้น พร้อมข้อเสนอแนะจากภาคประชาสังคมด้านพลังงานสะอาด',
    realImage: 'https://www.pacengineering.co.th/wp-content/uploads/2015/09/10007-300x200.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.hero,
    sourceUrl: 'https://www.pacengineering.co.th/news/',
    content: [
      'กลุ่มจับตาพลังงานได้แสดงความคิดเห็นต่อทิศทางการผลักดันโครงการโรงไฟฟ้าของภาครัฐ โดยมองว่าแม้จะมีความจำเป็นด้านความมั่นคงทางไฟฟ้า แต่ภาคประชาชนและผู้ประกอบการยังคงต้องการคำอธิบายที่ชัดเจนเกี่ยวกับโครงสร้างต้นทุนพลังงานและสัดส่วนการส่งเสริมพลังงานทดแทนในระยะยาว',
      'ขณะเดียวกัน องค์กรด้านสิ่งแวดล้อมได้เสนอให้ทบทวนแนวทางการรับฟังความคิดเห็นและเร่งส่งเสริมมาตรการอนุรักษ์พลังงานในภาคอาคารธุรกิจและอุตสาหกรรม ซึ่งสามารถลดความต้องการใช้ไฟฟ้าสูงสุด (Peak Demand) ได้อย่างมีประสิทธิภาพควบคู่กับการพัฒนาพลังงานสะอาด',
      'ในมุมมองด้านวิศวกรรมอาคาร การปรับปรุงระบบปรับอากาศและระบบผลิตน้ำร้อนให้มีประสิทธิภาพสูง เช่น การนำความร้อนเหลือทิ้งกลับมาใช้ใหม่ (Heat Recovery) และการใช้เทคโนโลยี Heat Pump จึงเป็นทางออกสำคัญที่ช่วยลดภาระค่าไฟฟ้าของภาคธุรกิจได้ทันทีโดยไม่ต้องรอโครงสร้างพื้นฐานใหม่',
    ],
  },
  {
    id: 'thai-mongolia-cooperation',
    title: 'ไทย–มองโกเลียยันสานความร่วมมือแน่นแฟ้นยิ่งขึ้น',
    category: 'เศรษฐกิจและความร่วมมือ',
    date: 'ข่าวสารทั่วไป · PAC Engineering',
    excerpt:
      'รองโฆษกประจำสำนักนายกรัฐมนตรีเปิดเผยผลการหารือร่วมกับเอกอัครราชทูตมองโกเลียประจำประเทศไทย ยืนยันสานต่อความร่วมมือด้านเศรษฐกิจ การค้า และพลังงานระหว่างสองประเทศ',
    realImage: 'https://www.pacengineering.co.th/wp-content/uploads/2015/10/10008-300x200.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.resort,
    sourceUrl: 'https://www.pacengineering.co.th/news/',
    content: [
      'พล.ต.วีรชน สุคนธปฏิภาค รองโฆษกประจำสำนักนายกรัฐมนตรี เปิดเผยภายหลังการเข้าเยี่ยมคารวะของนายทุกสบิลกูน ทูมูร์คูเลก (H.E. Mr. Tugsbilguun Tumurkhuleg) เอกอัครราชทูตมองโกเลียประจำประเทศไทย ว่าทั้งสองฝ่ายได้หารือแนวทางการขยายความร่วมมือทางเศรษฐกิจ การลงทุน การท่องเที่ยว และการแลกเปลี่ยนองค์ความรู้ด้านทรัพยากรและพลังงาน',
      'ทั้งสองประเทศเห็นพ้องในการผลักดันกลไกความร่วมมือระดับทวิภาคีให้เกิดผลเป็นรูปธรรม รวมถึงการสนับสนุนภาคเอกชนไทยในการขยายโอกาสทางธุรกิจและการส่งออกเทคโนโลยีวิศวกรรมและบริการสู่ตลาดภูมิภาคเอเชียมากยิ่งขึ้น',
    ],
  },
  {
    id: 'german-cpi-ecb',
    title: 'ดัชนีผู้บริโภคเยอรมันไม่เพิ่ม กดดัน ECB หามาตรการแก้',
    category: 'เศรษฐกิจโลก',
    date: 'ข่าวเศรษฐกิจ · PAC Engineering',
    excerpt:
      'ตัวเลขเงินเฟ้อและดัชนีผู้บริโภคเยอรมันที่ชะลอตัว ส่งผลให้ธนาคารกลางยุโรป (ECB) เร่งประเมินมาตรการกระตุ้นเศรษฐกิจและรับมือความผันผวนของราคาพลังงานในภูมิภาค',
    realImage: 'https://www.pacengineering.co.th/wp-content/uploads/2015/10/10009-300x200.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.heatpump,
    sourceUrl: 'https://www.pacengineering.co.th/news/',
    content: [
      'ตัวเลขดัชนีราคาผู้บริโภคและอัตราเงินเฟ้อของประเทศเยอรมนีซึ่งเป็นเศรษฐกิจขนาดใหญ่ที่สุดในกลุ่มยูโรโซนทรงตัวและไม่ปรับเพิ่มขึ้นตามคาดการณ์ ส่งผลให้เกิดแรงกดดันต่อธนาคารกลางยุโรป (ECB) ในการพิจารณามาตรการทางการเงินเพิ่มเติมเพื่อป้องกันภาวะเงินฝืดไม่ให้ลุกลามไปทั่วภูมิภาค',
      'ปัจจัยสำคัญส่วนหนึ่งมาจากความผันผวนของราคาพลังงานและต้นทุนเชื้อเพลิงในตลาดโลก ซึ่งสะท้อนให้เห็นว่าผู้ประกอบการในทุกภูมิภาค รวมถึงภาคโรงแรมและอุตสาหกรรมในประเทศไทย จำเป็นต้องบริหารจัดการต้นทุนพลังงานอย่างมีประสิทธิภาพเพื่อรับมือกับความไม่แน่นอนทางเศรษฐกิจในระยะยาว',
    ],
  },
];

/** Authentic Articles from https://www.pacengineering.co.th/article/ */
export const ARTICLE_ITEMS: ArticleItem[] = [
  {
    id: 'solar-thermal-electricity',
    title: 'การผลิตไฟฟ้าด้วยความร้อนจากแสงอาทิตย์ (Solar Thermal)',
    category: 'เทคโนโลยีพลังงานแสงอาทิตย์',
    readTime: 'อ่าน 4 นาที',
    date: 'บทความวิชาการ · PAC Engineering',
    excerpt:
      'การนำพลังงานแสงอาทิตย์มาผลิตกระแสไฟฟ้า นอกจากนิยมนำมาใช้ในรูปแบบเซลล์แสงอาทิตย์เป็นส่วนใหญ่แล้ว ยังมีการคิดค้นเทคโนโลยีนำความร้อนจากแสงอาทิตย์ (Thermal Process) มาผลิตพลังงานอย่างมีประสิทธิภาพ',
    realImage: 'https://www.pacengineering.co.th/wp-content/uploads/2015/10/10014-300x200.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.hybridVrf,
    sourceUrl: 'https://www.pacengineering.co.th/article/',
    content: [
      'การนำพลังงานแสงอาทิตย์มาผลิตกระแสไฟฟ้า นอกจากจะนิยมนำมาใช้ในรูปแบบแผงเซลล์แสงอาทิตย์ (Photovoltaic หรือ Solar Cell) เป็นส่วนใหญ่แล้ว นักวิทยาศาสตร์และวิศวกรทั่วโลกยังได้พัฒนาเทคโนโลยีการนำความร้อนจากแสงอาทิตย์โดยตรง หรือ Solar Thermal Process เพื่อเปลี่ยนพลังงานความร้อนเป็นพลังงานไฟฟ้าและพลังงานความร้อนใช้งานในอาคาร',
      'หลักการทำงานของระบบ Solar Thermal คือการใช้ตัวรับรังสีอาทิตย์หรือกระจกรวมแสง (Solar Concentrator) เพื่อสะสมความร้อนอุณหภูมิสูงให้แก่ของเหลวตัวกลาง จากนั้นนำความร้อนดังกล่าวไปต้มน้ำให้กลายเป็นไอน้ำแรงดันสูงเพื่อขับเคลื่อนกังหันไอน้ำผลิตกระแสไฟฟ้า หรือนำไปกักเก็บไว้ในถังสะสมความร้อน (Thermal Storage) เพื่อใช้งานต่อเนื่องแม้ในช่วงเวลาที่ไม่มีแสงแดด',
      'ในระดับอาคารธุรกิจและโรงแรม แนวคิดการบริหารจัดการพลังงานความร้อน (Thermal Engineering) เช่น การใช้ระบบ Heat Pump และการดึงความร้อนเหลือทิ้งจากเครื่องปรับอากาศด้วย PAC Frenergy ถือเป็นการประยุกต์ใช้หลักการถ่ายเทความร้อนอย่างชาญฉลาดที่ช่วยลดการใช้ไฟฟ้าได้จริงและคืนทุนรวดเร็วในสภาพอากาศเขตร้อนของประเทศไทย',
    ],
    keyTakeaways: [
      'พลังงานแสงอาทิตย์สามารถใช้ประโยชน์ได้ทั้งรูปแบบเซลล์แสงอาทิตย์ (PV) และรูปแบบความร้อน (Solar Thermal)',
      'ระบบกักเก็บพลังงานความร้อนช่วยให้จ่ายพลังงานต่อเนื่องได้แม้ไม่มีแสงแดด',
      'การบริหารพลังงานความร้อนในอาคารร่วมกับ Heat Pump และ Heat Recovery ช่วยลดค่าไฟฟ้าได้อย่างคุ้มค่า',
    ],
  },
  {
    id: 'solar-cell-technology-today',
    title: 'เทคโนโลยีเซลล์แสงอาทิตย์ในปัจจุบัน',
    category: 'เซลล์แสงอาทิตย์',
    readTime: 'อ่าน 5 นาที',
    date: 'บทความวิชาการ · PAC Engineering',
    excerpt:
      'พลังงานแสงอาทิตย์เป็นพลังงานจากธรรมชาติที่สะอาดปราศจากมลพิษและมีศักยภาพสูง สามารถนำมาผลิตไฟฟ้าผ่านสารกึ่งตัวนำซิลิคอนเพื่อเสริมความมั่นคงทางพลังงานและลดภาวะโลกร้อน',
    realImage: 'https://www.pacengineering.co.th/wp-content/uploads/2015/10/10013-300x200.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.hero,
    sourceUrl: 'https://www.pacengineering.co.th/article/',
    content: [
      'พลังงานแสงอาทิตย์เป็นพลังงานจากธรรมชาติที่มีความสะอาด ปราศจากมลพิษ ซึ่งเวลานี้ถูกนำมาใช้อย่างแพร่หลายทั่วโลก เป็นพลังงานทดแทนที่มีศักยภาพสูงและสามารถนำมาใช้ได้อย่างไม่หมดสิ้น โดยเฉพาะการนำพลังงานแสงอาทิตย์มาผลิตไฟฟ้า ซึ่งช่วยเสริมความมั่นคงให้ระบบไฟฟ้าของประเทศไทยและลดปัญหาภาวะโลกร้อนได้อีกทางหนึ่ง',
      'ปัจจุบันการนำพลังงานแสงอาทิตย์มาใช้ประโยชน์จำแนกได้เป็น 2 ประเภทหลัก ได้แก่ การผลิตไฟฟ้าด้วยเซลล์แสงอาทิตย์ (Solar Cell) และการผลิตไฟฟ้าด้วยความร้อนจากแสงอาทิตย์ โดยเทคโนโลยีที่เหมาะสมและแพร่หลายมากที่สุดสำหรับอาคารในประเทศไทยคือการใช้เซลล์แสงอาทิตย์ ซึ่งผลิตจากสารกึ่งตัวนำ เช่น ซิลิคอน ผ่านกระบวนการผลิตให้เป็นแผ่นบางบริสุทธิ์',
      'เมื่อแสงอาทิตย์ตกกระทบบนแผ่นเซลล์ จะเกิดการดูดกลืนพลังงานและเปลี่ยนเป็นพาหะนำไฟฟ้า เกิดเป็นกระแสไฟฟ้าตรง (DC) ซึ่งสามารถนำไปแปลงผ่านอินเวอร์เตอร์ใช้งานในอาคาร หรือเชื่อมต่อเข้ากับระบบปรับอากาศสมัยใหม่อย่าง PAC Solar VRF เพื่อลดค่าไฟฟ้าในช่วงเวลากลางวันได้อย่างตรงจุด',
    ],
    keyTakeaways: [
      'เซลล์แสงอาทิตย์เปลี่ยนพลังงานแสงเป็นไฟฟ้ากระแสตรงผ่านสารกึ่งตัวนำซิลิคอนโดยปราศจากมลพิษ',
      'เหมาะอย่างยิ่งกับอาคารที่ใช้งานช่วงกลางวัน เช่น สำนักงาน โชว์รูม โรงงาน และโรงพยาบาล',
      'สามารถผสานการทำงานเข้ากับระบบปรับอากาศ DC Inverter Solar VRF เพื่อลดการสูญเสียพลังงาน',
    ],
  },
  {
    id: 'solar-energy-thailand-driver',
    title: 'พลังงานแสงอาทิตย์ อีกหนึ่งพลังขับเคลื่อนพลังงานทดแทนไทย',
    category: 'พลังงานทดแทนไทย',
    readTime: 'อ่าน 5 นาที',
    date: 'บทความวิชาการ · PAC Engineering',
    excerpt:
      'ด้วยกระแสการตื่นตัวต่อภาวะโลกร้อนและความต้องการลดการพึ่งพาการนำเข้าเชื้อเพลิงฟอสซิล กระทรวงพลังงานจึงวางแผนพัฒนาพลังงานทดแทนและพลังงานทางเลือกของประเทศไทยอย่างต่อเนื่อง',
    realImage: 'https://www.pacengineering.co.th/wp-content/uploads/2015/10/10012.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.resort,
    sourceUrl: 'https://www.pacengineering.co.th/article/',
    content: [
      'ด้วยกระแสการตื่นตัวกับสภาวะโลกร้อนที่ต้องการลดปริมาณการปล่อยก๊าซเรือนกระจก ประกอบกับประเทศไทยต้องการลดการพึ่งพาการนำเข้าพลังงานจากต่างประเทศ รัฐบาลจึงมอบหมายให้กระทรวงพลังงานจัดทำแผนพัฒนาพลังงานทดแทนและพลังงานทางเลือก เพื่อทดแทนการใช้เชื้อเพลิงฟอสซิลให้ได้อย่างน้อย 25% และกระจายความเสี่ยงในการจัดหาเชื้อเพลิงเพื่อการผลิตไฟฟ้า',
      'เนื่องจากประเทศไทยตั้งอยู่ในเขตใกล้เส้นศูนย์สูตร ทำให้ได้รับความเข้มรังสีแสงอาทิตย์ในระดับสูงเกือบตลอดทั้งปี ส่งผลให้การผลิตไฟฟ้าจากพลังงานแสงอาทิตย์และการลงทุนด้านเทคโนโลยีประหยัดพลังงานในภาคธุรกิจมีศักยภาพสูงและให้ผลตอบแทนที่คุ้มค่า',
      'การผสมผสานระหว่างการใช้พลังงานสะอาดและการลดความสูญเสียพลังงานในระบบปรับอากาศและน้ำร้อนของอาคาร จะช่วยให้ภาคธุรกิจไทยลดต้นทุนการดำเนินงานได้อย่างยั่งยืน พร้อมมีส่วนร่วมในการลดการปล่อยคาร์บอนของประเทศ',
    ],
    keyTakeaways: [
      'ทำเลที่ตั้งใกล้เส้นศูนย์สูตรทำให้ไทยมีศักยภาพด้านพลังงานแสงอาทิตย์สูงตลอดปี',
      'นโยบายพลังงานทดแทนมุ่งลดการพึ่งพาเชื้อเพลิงฟอสซิลและเพิ่มความมั่นคงทางพลังงาน',
      'ภาคอาคารและโรงแรมสามารถเริ่มต้นลดคาร์บอนและค่าไฟได้ทันทีด้วยระบบปรับอากาศและน้ำร้อนประสิทธิภาพสูง',
    ],
  },
  {
    id: 'energy-literacy-community',
    title:
      'โครงการศึกษาและสนับสนุนการเผยแพร่ความรู้ด้านพลังงาน ผ่านกลุ่มสังคมเศรษฐกิจสัมพันธ์และกลุ่มสตรีแม่บ้าน',
    category: 'ความรู้และชุมชนพลังงาน',
    readTime: 'อ่าน 4 นาที',
    date: 'บทความวิชาการ · PAC Engineering',
    excerpt:
      'โครงการเผยแพร่ความรู้ของกระทรวงพลังงานเพื่อสร้างความเข้าใจเกี่ยวกับการใช้พลังงานอย่างมีประสิทธิภาพ พลังงานทางเลือก และความมั่นคงทางพลังงานแก่ชุมชนในหลายจังหวัดทั่วประเทศ',
    realImage: 'https://www.pacengineering.co.th/wp-content/uploads/2015/09/10011.jpg',
    fallbackImage: LOCAL_FALLBACK_IMAGES.heatpump,
    sourceUrl: 'https://www.pacengineering.co.th/article/',
    content: [
      'โครงการศึกษาและสนับสนุนการเผยแพร่ความรู้ด้านพลังงานผ่านกลุ่มสังคมเศรษฐกิจสัมพันธ์และกลุ่มสตรีแม่บ้าน เป็นหนึ่งในโครงการที่กระทรวงพลังงานดำเนินการเพื่อสร้างความเข้าใจให้ประชาชนเห็นความสำคัญของการใช้พลังงานอย่างมีประสิทธิภาพ พลังงานทางเลือก และพลังงานสะอาด',
      'กิจกรรมดังกล่าวได้ลงพื้นที่ให้ความรู้ในหลายจังหวัด เช่น อุบลราชธานี ขอนแก่น สุราษฎร์ธานี และนครราชสีมา มีผู้เข้าร่วมกว่า 600 คนจากหลากหลายกลุ่มอาชีพชุมชน เพื่อให้เกิดความตระหนักรู้ถึงความจำเป็นในการจัดหาพลังงานอย่างสมดุลเพื่อสร้างความมั่นคงด้านพลังงานของประเทศ',
      'องค์ความรู้ด้านการอนุรักษ์พลังงานไม่ได้จำกัดอยู่เพียงระดับโรงไฟฟ้า แต่เริ่มต้นได้ตั้งแต่ระดับครัวเรือนและสถานประกอบการ ผ่านการเลือกใช้อุปกรณ์ไฟฟ้าและระบบทำความร้อน-ความเย็นที่ประหยัดพลังงานและเป็นมิตรต่อสิ่งแวดล้อม',
    ],
    keyTakeaways: [
      'ความมั่นคงทางพลังงานต้องอาศัยความเข้าใจและการมีส่วนร่วมของทั้งภาคประชาชนและภาคธุรกิจ',
      'การใช้พลังงานอย่างมีประสิทธิภาพเริ่มต้นได้ตั้งแต่ระดับครัวเรือนจนถึงอาคารขนาดใหญ่',
    ],
  },
];

/** Authentic FAQs directly from https://www.pacengineering.co.th/faqs/ + helpful service Q&As */
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-frenergy-1',
    category: 'frenergy',
    categoryLabel: 'PAC Frenergy : เครื่องทำน้ำร้อนจากแอร์',
    question:
      'กระบวนการทำงานของเครื่องทำน้ำร้อนที่สามารถผลิตน้ำร้อนจากความร้อนจากเครื่องปรับอากาศ ทำไมไม่ต้องใช้พลังงานไฟฟ้า?',
    answer:
      'มีการตัดต่อวงจรของระบบปรับอากาศเพื่อให้มีการแลกเปลี่ยนความร้อนระหว่างสารทำความเย็นกับน้ำโดยตรง จึงดึงพลังงานความร้อนเหลือทิ้งจากเครื่องปรับอากาศมาผลิตน้ำร้อนได้ฟรีโดยไม่ต้องใช้ฮีตเตอร์ไฟฟ้า ทั้งยังส่งผลให้เครื่องปรับอากาศระบายความร้อนได้ดีขึ้น ทำงานน้อยลง และประหยัดค่าไฟได้อีกด้วย',
  },
  {
    id: 'faq-frenergy-2',
    category: 'frenergy',
    categoryLabel: 'PAC Frenergy : เครื่องทำน้ำร้อนจากแอร์',
    question: 'การที่เราต่อเครื่องทำน้ำร้อนจากแอร์ จะทำให้แอร์ทำงานหนักมากขึ้นหรือไม่?',
    answer:
      'ไม่ใช่ครับ ผลลัพธ์ตรงกันข้าม คือคอมเพรสเซอร์ของเครื่องปรับอากาศจะทำงานได้ดีมากยิ่งขึ้น เนื่องจากความร้อนส่วนหนึ่งถูกถ่ายเทไปผลิตน้ำร้อนแล้ว ทำให้กินกระแสไฟฟ้าลดลง (ประหยัดไฟแอร์ 10–30%) ทำความเย็นได้ดีขึ้น และช่วยยืดอายุการใช้งานของเครื่องปรับอากาศให้ยาวนานยิ่งขึ้น',
  },
  {
    id: 'faq-frenergy-3',
    category: 'frenergy',
    categoryLabel: 'PAC Frenergy : เครื่องทำน้ำร้อนจากแอร์',
    question: 'การที่เราต่อเครื่องทำน้ำร้อนจากแอร์ ต้องต่อทุกจุดกับเครื่องปรับอากาศหรือไม่?',
    answer:
      'ไม่จำเป็นต้องต่อทุกจุดครับ ทั้งนี้ขึ้นอยู่กับขนาดของถัง ปริมาณการใช้น้ำร้อน และจำนวนเครื่องปรับอากาศภายในบ้านหรืออาคาร โดยตัวถังของ PAC Frenergy มีขนาดให้เลือกตั้งแต่ 50 – 200 ลิตร และตั้งแต่ขนาด 100 ลิตรขึ้นไปมีรุ่นแบบ 2 ไส้ ที่สามารถเชื่อมต่อเข้ากับเครื่องปรับอากาศ 2 ตัวพร้อมกันได้',
  },
  {
    id: 'faq-pooltemper-1',
    category: 'pooltemper',
    categoryLabel: 'PAC Pooltemper : เครื่องทำน้ำอุ่นสระว่ายน้ำ',
    question: 'ถ้าต้องการติดตั้งเครื่องทำความร้อนในสระว่ายน้ำ การทำงานจะเป็นอย่างไร?',
    answer:
      'หลักการทำงานคือการดึงพลังงานความร้อนจากอากาศภายนอกนำมาถ่ายเทให้กับน้ำในสระ (หรือเคลื่อนย้ายพลังงานจากน้ำในสระออกสู่บรรยากาศภายนอกในโหมดทำน้ำเย็น) โดยคอมเพรสเซอร์จะอัดสารทำความเย็นในสถานะไอที่มีอุณหภูมิและแรงดันสูง ผ่านเข้าสู่เครื่องควบแน่น (คอนเดนเซอร์) เพื่อถ่ายเทพลังงานความร้อนให้แก่น้ำในสระจนได้อุณหภูมิที่ต้องการ จากนั้นสารทำความเย็นจะลดอุณหภูมิและแรงดันผ่านวาล์วลดแรงดันและเครื่องระเหย (Evaporator) วนเป็นวัฏจักรอย่างต่อเนื่องโดยไม่ใช้แก๊สและไม่ใช้ขดลวดฮีตเตอร์ไฟฟ้า',
  },
  {
    id: 'faq-pooltemper-2',
    category: 'pooltemper',
    categoryLabel: 'PAC Pooltemper : เครื่องทำน้ำอุ่นสระว่ายน้ำ',
    question: 'คุณสมบัติของฮีทปั๊มสระว่ายน้ำแบบโมเดิร์น สำหรับบ้านพักอาศัย มีอะไรบ้าง?',
    answer:
      'PAC Pooltemper รุ่นสำหรับบ้านพักอาศัยและพูลวิลล่าได้รับการออกแบบมาให้ทนทาน ปลอดภัย และใช้งานสะดวก โดยมีคุณสมบัติสำคัญดังนี้:',
    bullets: [
      'ฐานและโครงสร้างภายนอกผลิตจากเหล็ก Galvanize พ่นเคลือบ กะทัดรัด ง่ายต่อการถอดและเคลื่อนย้าย',
      'อุปกรณ์แลกเปลี่ยนความร้อนแบบคอยล์ไทเทเนียม (Titanium) ทนการกัดกร่อนได้ดีที่สุด รองรับทั้งสระคลอรีนและสระเกลือ เพื่อการใช้งานยาวนาน 15 ปี',
      'คอมเพรสเซอร์ประสิทธิภาพสูง ใช้น้ำยา R410a พร้อมฟินแลกเปลี่ยนความร้อนแบบพ่นเคลือบ',
      'ติดตั้งโฟลสวิตซ์ (Flow Switch) เพื่อป้องกันอันตรายในขณะไม่มีน้ำไหลผ่านระบบ',
      'ระบบควบคุมที่ชาญฉลาด แสดงผลผ่านหน้าจอ LCD / LED ระบบสัมผัส และรองรับการสั่งงานผ่านสมาร์ทโฟน iOS & Android',
      'มีระบบละลายน้ำแข็งอัตโนมัติ (Auto Defrost) และผ่านการทดสอบคุณภาพทุกเครื่องจากโรงงาน',
    ],
  },
  {
    id: 'faq-general-1',
    category: 'general',
    categoryLabel: 'การออกแบบ สำรวจหน้างาน และบริการหลังการขาย',
    question: 'หากต้องการปรับปรุงระบบน้ำร้อนเดิมของโรงแรมหรืออาคาร PAC Engineering มีบริการสำรวจหน้างานหรือไม่?',
    answer:
      'มีบริการครับ ทีมวิศวกรของ บริษัท แพค เอ็นจิเนียริ่ง เซอร์วิส จำกัด พร้อมเข้าสำรวจหน้างาน วิเคราะห์รูปแบบการใช้พลังงานและปริมาณการใช้น้ำร้อนจริง เพื่อจัดทำข้อเสนอระบบที่เหมาะสมพร้อมประมาณการค่าไฟฟ้าที่ประหยัดได้และระยะเวลาคืนทุนก่อนตัดสินใจ',
  },
  {
    id: 'faq-general-2',
    category: 'general',
    categoryLabel: 'การออกแบบ สำรวจหน้างาน และบริการหลังการขาย',
    question: 'หากสระว่ายน้ำสร้างเสร็จเรียบร้อยแล้ว สามารถติดตั้ง PAC Pooltemper เพิ่มเติมได้หรือไม่?',
    answer:
      'สามารถติดตั้งเพิ่มเติมได้ทันทีครับ แม้สระว่ายน้ำจะก่อสร้างเสร็จและเปิดใช้งานแล้ว ทีมช่างวิศวกรรมสามารถต่อท่อบายพาส (Bypass) เข้ากับระบบกรองน้ำเดิมของสระได้อย่างเรียบร้อยโดยไม่กระทบโครงสร้างสระ',
  },
];
