import { useState, useMemo } from 'react';
import { ArrowRight, Calculator } from 'lucide-react';

type CalculatorMode = 'frenergy' | 'heatpump' | 'pooltemper';

interface EnergySavingsCalculatorProps {
  onSendEstimateToContact: (summary: string, productInterest: string) => void;
}

const ELECTRICITY_RATE_THB = 4.5; // Average commercial Thai electricity rate (THB/kWh)

export default function EnergySavingsCalculator({
  onSendEstimateToContact,
}: EnergySavingsCalculatorProps) {
  const [mode, setMode] = useState<CalculatorMode>('frenergy');
  const [rooms, setRooms] = useState<number>(60);
  const [occupancyRate, setOccupancyRate] = useState<number>(75);
  const [poolVolumeM3, setPoolVolumeM3] = useState<number>(120);

  const result = useMemo(() => {
    if (mode === 'pooltemper') {
      // Rough pool thermal heating/cooling demand: ~1.8 kWh per m3 per day thermal average
      const dailyThermalKwh = poolVolumeM3 * 1.65;
      const annualHeaterCost = dailyThermalKwh * 365 * ELECTRICITY_RATE_THB;
      // Pooltemper COP ~5.0 vs electric heater COP ~0.95 -> ~80% savings
      const annualPacCost = annualHeaterCost / 5.0;
      const annualSavings = Math.round(annualHeaterCost - annualPacCost);
      const savingsPercent = 80;
      return {
        productLabel: 'PAC Pooltemper (เครื่องปรับอุณหภูมิสระว่ายน้ำ)',
        annualHeaterCost: Math.round(annualHeaterCost),
        annualPacCost: Math.round(annualPacCost),
        annualSavings,
        monthlySavings: Math.round(annualSavings / 12),
        savingsPercent,
        co2ReducedTons: ((annualSavings / ELECTRICITY_RATE_THB) * 0.0005).toFixed(1),
        summaryText: `ประเมินเบื้องต้น PAC Pooltemper สำหรับสระว่ายน้ำขนาด ${poolVolumeM3} ลบ.ม. (คาดการณ์ประหยัดค่าไฟประมาณ ${annualSavings.toLocaleString('th-TH')} บาท/ปี)`,
      };
    }

    // Hot water demand: ~65 liters per occupied room/day, deltaT = 30°C (25°C -> 55°C)
    const occupiedRooms = rooms * (occupancyRate / 100);
    const dailyHotWaterLiters = occupiedRooms * 65;
    // Thermal energy kWh = (Liters * 4.186 * 30) / 3600
    const dailyThermalKwh = (dailyHotWaterLiters * 4.186 * 30) / 3600;
    const annualHeaterCost = (dailyThermalKwh / 0.92) * 365 * ELECTRICITY_RATE_THB;

    if (mode === 'frenergy') {
      // PAC Frenergy recovers waste heat from AC (~80% reduction in water heating electricity)
      const annualPacCost = annualHeaterCost * 0.18;
      const annualSavings = Math.round(annualHeaterCost - annualPacCost);
      return {
        productLabel: 'PAC Frenergy (เครื่องทำน้ำร้อนจากเครื่องปรับอากาศ)',
        annualHeaterCost: Math.round(annualHeaterCost),
        annualPacCost: Math.round(annualPacCost),
        annualSavings,
        monthlySavings: Math.round(annualSavings / 12),
        savingsPercent: 82,
        co2ReducedTons: ((annualSavings / ELECTRICITY_RATE_THB) * 0.0005).toFixed(1),
        summaryText: `ประเมินเบื้องต้น PAC Frenergy สำหรับอาคาร ${rooms} ห้องพัก (อัตราเข้าพัก ${occupancyRate}%) คาดการณ์ประหยัดค่าไฟประมาณ ${annualSavings.toLocaleString('th-TH')} บาท/ปี`,
      };
    }

    // Commercial Heat Pump (COP ~4.0 -> ~75% reduction vs electric boiler)
    const annualPacCost = annualHeaterCost * 0.25;
    const annualSavings = Math.round(annualHeaterCost - annualPacCost);
    return {
      productLabel: 'PAC Heat Pump (เครื่องทำน้ำร้อนปั๊มความร้อน)',
      annualHeaterCost: Math.round(annualHeaterCost),
      annualPacCost: Math.round(annualPacCost),
      annualSavings,
      monthlySavings: Math.round(annualSavings / 12),
      savingsPercent: 75,
      co2ReducedTons: ((annualSavings / ELECTRICITY_RATE_THB) * 0.0005).toFixed(1),
      summaryText: `ประเมินเบื้องต้น PAC Heat Pump สำหรับอาคาร ${rooms} ห้องพัก (อัตราเข้าพัก ${occupancyRate}%) คาดการณ์ประหยัดค่าไฟประมาณ ${annualSavings.toLocaleString('th-TH')} บาท/ปี`,
    };
  }, [mode, rooms, occupancyRate, poolVolumeM3]);

  return (
    <section id="calculator" className="bg-white py-16 sm:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Controls */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-sky-700">ประเมินความคุ้มค่าเบื้องต้น</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              คำนวณค่าไฟฟ้าที่ประหยัดได้ต่อปี
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              ลองปรับขนาดโครงการของคุณเพื่อดูค่าไฟฟ้าที่ลดลงเมื่อเปลี่ยนจากฮีตเตอร์ไฟฟ้าแบบเดิมมาใช้เทคโนโลยีประหยัดพลังงานของ PAC Engineering
            </p>

            {/* System Selector Tabs */}
            <div className="mt-7">
              <span className="block text-xs font-semibold text-slate-500">
                เลือกเทคโนโลยีที่ต้องการประเมิน
              </span>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {[
                  { id: 'frenergy' as const, title: 'PAC Frenergy', sub: 'น้ำร้อนจากแอร์' },
                  { id: 'heatpump' as const, title: 'PAC Heat Pump', sub: 'ปั๊มความร้อน' },
                  { id: 'pooltemper' as const, title: 'PAC Pooltemper', sub: 'สระว่ายน้ำ' },
                ].map((item) => {
                  const selected = mode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMode(item.id)}
                      className={`rounded-xl border px-4 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                        selected
                          ? 'border-sky-600 bg-sky-50/80 text-sky-950'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span className="block text-sm font-bold">{item.title}</span>
                      <span className="block text-xs text-slate-500">{item.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sliders */}
            <div className="mt-7 space-y-6 rounded-xl border border-slate-200 bg-slate-50/70 p-6">
              {mode !== 'pooltemper' ? (
                <>
                  <div>
                    <div className="flex items-center justify-between text-sm">
                      <label htmlFor="calc-rooms" className="font-semibold text-slate-800">
                        จำนวนห้องพัก / จุดใช้น้ำร้อน
                      </label>
                      <span className="font-mono text-base font-bold text-sky-700 tabular-nums">
                        {rooms} ห้อง
                      </span>
                    </div>
                    <input
                      id="calc-rooms"
                      type="range"
                      min={10}
                      max={300}
                      step={5}
                      value={rooms}
                      onChange={(e) => setRooms(Number(e.target.value))}
                      className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-sky-200 accent-sky-600"
                    />
                    <div className="mt-1.5 flex justify-between text-xs text-slate-500 tabular-nums">
                      <span>10 ห้อง</span>
                      <span>150 ห้อง</span>
                      <span>300 ห้อง</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-sm">
                      <label htmlFor="calc-occupancy" className="font-semibold text-slate-800">
                        อัตราการใช้งานเฉลี่ยต่อปี
                      </label>
                      <span className="font-mono text-base font-bold text-sky-700 tabular-nums">
                        {occupancyRate}%
                      </span>
                    </div>
                    <input
                      id="calc-occupancy"
                      type="range"
                      min={30}
                      max={100}
                      step={5}
                      value={occupancyRate}
                      onChange={(e) => setOccupancyRate(Number(e.target.value))}
                      className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-sky-200 accent-sky-600"
                    />
                    <div className="mt-1.5 flex justify-between text-xs text-slate-500 tabular-nums">
                      <span>30%</span>
                      <span>65%</span>
                      <span>100%</span>
                    </div>
                  </div>
                </>
              ) : (
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="calc-pool" className="font-semibold text-slate-800">
                      ปริมาตรน้ำในสระว่ายน้ำ
                    </label>
                    <span className="font-mono text-base font-bold text-sky-700 tabular-nums">
                      {poolVolumeM3} ลบ.ม.
                    </span>
                  </div>
                  <input
                    id="calc-pool"
                    type="range"
                    min={20}
                    max={500}
                    step={10}
                    value={poolVolumeM3}
                    onChange={(e) => setPoolVolumeM3(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-sky-200 accent-sky-600"
                  />
                  <div className="mt-1.5 flex justify-between text-xs text-slate-500 tabular-nums">
                    <span>20 ลบ.ม. (พูลวิลล่า)</span>
                    <span>250 ลบ.ม.</span>
                    <span>500 ลบ.ม. (สระโรงแรม)</span>
                  </div>
                </div>
              )}

              <p className="text-xs text-slate-500">
                *คำนวณเปรียบเทียบกับฮีตเตอร์ไฟฟ้าที่อัตราค่าไฟฟ้าเฉลี่ย {ELECTRICITY_RATE_THB} บาท/หน่วย เพื่อการประเมินเบื้องต้น
              </p>
            </div>
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-sky-950 p-6 sm:p-8 text-white">
              <div className="flex items-center gap-2 text-sky-300 text-sm font-medium">
                <Calculator className="h-4 w-4 shrink-0" />
                <span>ผลการประเมินประหยัดพลังงาน · {result.productLabel.split(' ')[0]} {result.productLabel.split(' ')[1]}</span>
              </div>

              <div className="mt-6">
                <p className="text-sm text-sky-200">ประมาณการประหยัดค่าไฟฟ้าต่อปี</p>
                <p className="mt-1 font-mono text-4xl font-bold tracking-tight text-white sm:text-5xl tabular-nums">
                  ฿{result.annualSavings.toLocaleString('th-TH')}
                </p>
                <p className="mt-2 text-sm text-sky-200 tabular-nums">
                  เฉลี่ยเดือนละ ฿{result.monthlySavings.toLocaleString('th-TH')} · ประหยัดพลังงานลงประมาณ {result.savingsPercent}%
                </p>
              </div>

              {/* Comparison Bars */}
              <div className="mt-8 space-y-4 border-t border-sky-800/80 pt-6">
                <div>
                  <div className="flex justify-between text-xs text-sky-200 tabular-nums">
                    <span>ค่าไฟระบบฮีตเตอร์ไฟฟ้าเดิม / ปี</span>
                    <span>฿{result.annualHeaterCost.toLocaleString('th-TH')}</span>
                  </div>
                  <div className="mt-2 h-2.5 w-full rounded-full bg-sky-900">
                    <div className="h-2.5 w-full rounded-full bg-slate-400" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-sky-200 tabular-nums">
                    <span>ค่าไฟเมื่อใช้ระบบ PAC / ปี</span>
                    <span className="font-semibold text-sky-300">
                      ฿{result.annualPacCost.toLocaleString('th-TH')}
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full rounded-full bg-sky-900">
                    <div
                      className="h-2.5 rounded-full bg-sky-400 transition-all duration-200"
                      style={{ width: `${100 - result.savingsPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Secondary KPIs */}
              <div className="mt-7 grid grid-cols-2 gap-4 border-t border-sky-800/80 pt-6">
                <div>
                  <p className="text-xs text-sky-300">ลดการปล่อย CO₂ โดยประมาณ</p>
                  <p className="mt-1 font-mono text-xl font-bold text-white tabular-nums">
                    {result.co2ReducedTons} ตัน/ปี
                  </p>
                </div>
                <div>
                  <p className="text-xs text-sky-300">บริการออกแบบโดยวิศวกร</p>
                  <p className="mt-1 text-base font-semibold text-white">
                    สำรวจหน้างานฟรี
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onSendEstimateToContact(result.summaryText, result.productLabel)
                }
                className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-sky-950 hover:bg-sky-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>ส่งผลประเมินนี้ให้วิศวกรคำนวณรุ่นที่เหมาะสม</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
