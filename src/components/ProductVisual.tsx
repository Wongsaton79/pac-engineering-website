import { Wrench } from 'lucide-react';
import { ProductItem } from '../data/pacData';
import ResilientImage from './ResilientImage';

interface ProductVisualProps {
  product: ProductItem;
  className?: string;
  preferReal?: boolean;
}

export default function ProductVisual({
  product,
  className = '',
  preferReal = true,
}: ProductVisualProps) {
  const primarySrc = preferReal
    ? product.realImage || product.fallbackImage
    : product.fallbackImage || product.realImage;
  const secondarySrc = preferReal ? product.fallbackImage : product.realImage;

  if (primarySrc && !product.schematicType) {
    return (
      <ResilientImage
        src={primarySrc}
        fallbackSrc={secondarySrc}
        alt={`${product.name} — ${product.thaiName}`}
        fallbackLabel={product.name}
        className={`bg-slate-100 ${className}`}
        imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  if (product.schematicType === 'solar-vrf' && product.realImage && preferReal) {
    return (
      <ResilientImage
        src={product.realImage}
        fallbackSrc={product.fallbackImage}
        alt={`${product.name} — ${product.thaiName}`}
        fallbackLabel={product.name}
        className={`bg-slate-100 ${className}`}
        imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  if (product.schematicType === 'chiller') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#07162B] bg-tech-grid-dark p-6 ${className}`}
      >
        <svg
          viewBox="0 0 400 260"
          className="h-full w-full max-w-[340px]"
          role="img"
          aria-label="แผนผังระบบ Chiller และ Hot & Chilled Water"
        >
          <g transform="translate(28, 66)">
            <rect width="132" height="118" rx="8" fill="#0c2340" stroke="#38bdf8" strokeWidth="1.5" />
            <rect x="0" y="0" width="132" height="26" rx="7" fill="#0284c7" />
            <text x="66" y="17" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">
              CHILLER PLANT
            </text>
            <rect x="14" y="40" width="104" height="26" rx="6" fill="#07162b" stroke="#0ea5e9" strokeWidth="1.2" />
            <text x="66" y="57" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="600">
              CHILLED 7°C
            </text>
            <rect x="14" y="76" width="104" height="26" rx="6" fill="#07162b" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="66" y="93" textAnchor="middle" fill="#e0f2fe" fontSize="9.5" fontWeight="600">
              HEAT RECOVERY
            </text>
          </g>

          <path d="M 160 118 L 244 118" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
          <path d="M 244 118 L 244 74 L 266 74" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
          <path d="M 160 156 L 244 156 L 244 192 L 266 192" fill="none" stroke="#0ea5e9" strokeWidth="2.5" strokeDasharray="6 4" />

          <g transform="translate(266, 42)">
            <rect width="106" height="64" rx="8" fill="#0c2340" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="53" y="28" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">
              AHU / FCU
            </text>
            <text x="53" y="45" textAnchor="middle" fill="#7dd3fc" fontSize="9">
              Cooling Loop
            </text>
          </g>

          <g transform="translate(266, 152)">
            <rect width="106" height="68" rx="8" fill="#0c2340" stroke="#0ea5e9" strokeWidth="1.5" />
            <text x="53" y="30" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">
              HOT WATER
            </text>
            <text x="53" y="47" textAnchor="middle" fill="#bae6fd" fontSize="9">
              55°C – 65°C Supply
            </text>
          </g>

          <text x="200" y="242" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="500">
            Hot &amp; Chilled Water Engineering Architecture
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col items-center justify-center bg-gradient-to-br from-sky-50 to-slate-100 p-6 text-center ${className}`}
    >
      <Wrench className="h-9 w-9 text-sky-600" />
      <p className="mt-2 text-sm font-semibold text-slate-900">{product.name}</p>
      <p className="text-xs text-slate-500">{product.thaiName}</p>
    </div>
  );
}
