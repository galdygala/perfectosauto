import { useState, useMemo } from 'react'

const CREDIT_RATES = [
  { label: 'Excelente', rate: 5.9 },
  { label: 'Bueno', rate: 7.9 },
  { label: 'Regular', rate: 10.9 },
  { label: 'Afectado', rate: 14.9 },
]

export function FinanceCalculator() {
  const [price, setPrice] = useState(30000)
  const [down, setDown] = useState(3000)
  const [creditIdx, setCreditIdx] = useState(1)
  const [term, setTerm] = useState(72)

  const result = useMemo(() => {
    const principal = Math.max(price - down, 0)
    const monthlyRate = CREDIT_RATES[creditIdx].rate / 100 / 12
    if (monthlyRate === 0 || principal === 0) {
      return { monthly: 0, total: principal, interest: 0, financed: principal }
    }
    const n = term
    const monthly = (principal * monthlyRate * Math.pow(1 + monthlyRate, n)) /
      (Math.pow(1 + monthlyRate, n) - 1)
    const total = monthly * n
    const interest = total - principal
    return { monthly, total, interest, financed: principal }
  }, [price, down, creditIdx, term])

  const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

  return (
    <div className="card-premium rounded-2xl p-8 md:p-10">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        <div className="space-y-6">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Precio del Vehículo</label>
              <span className="text-[var(--red-bright)] font-bold">{fmt(price)}</span>
            </div>
            <input
              type="range"
              min={10000}
              max={80000}
              step={1000}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full range-red appearance-none bg-transparent cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>$10,000</span>
              <span>$80,000</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Pronto</label>
              <span className="text-[var(--red-bright)] font-bold">{fmt(down)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={Math.min(30000, price)}
              step={500}
              value={down}
              onChange={(e) => setDown(Number(e.target.value))}
              className="w-full range-red appearance-none bg-transparent cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>$0</span>
              <span>{fmt(Math.min(30000, price))}</span>
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-300 uppercase tracking-wider block mb-3">Crédito Aproximado</label>
            <div className="grid grid-cols-2 gap-2">
              {CREDIT_RATES.map((c, i) => (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => setCreditIdx(i)}
                  className={`py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    i === creditIdx
                      ? 'bg-[var(--red)] text-white shadow-[0_0_15px_rgba(230,0,35,0.4)]'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {c.label}
                  <span className="block text-xs mt-0.5 opacity-70">{c.rate}% APR</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-300 uppercase tracking-wider block mb-3">Término (meses)</label>
            <div className="flex gap-2">
              {[36, 48, 60, 72, 84].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTerm(t)}
                  className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    t === term
                      ? 'bg-[var(--red)] text-white shadow-[0_0_15px_rgba(230,0,35,0.4)]'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center text-center">
          <p className="text-sm uppercase tracking-widest text-gray-400 mb-2">Pago Mensual Estimado</p>
          <div className="text-6xl md:text-7xl font-black text-gradient-red font-oswald mb-6">
            {fmt(result.monthly)}
          </div>
          <div className="w-full space-y-3">
            <div className="flex justify-between py-3 border-b border-white/10">
              <span className="text-gray-400">Total Financiado</span>
              <span className="font-bold">{fmt(result.financed)}</span>
            </div>
            <div className="flex justify-between py-3 border-b border-white/10">
              <span className="text-gray-400">Intereses Aprox.</span>
              <span className="font-bold">{fmt(result.interest)}</span>
            </div>
            <div className="flex justify-between py-3">
              <span className="text-gray-400">Total a Pagar</span>
              <span className="font-bold text-lg">{fmt(result.total)}</span>
            </div>
          </div>
          <a
            href="#prospectacion"
            className="btn-primary mt-6 w-full py-4 rounded-xl text-center text-lg font-bold inline-block"
          >
            SOLICITAR ESTE PAGO
          </a>
        </div>
      </div>
    </div>
  )
}
