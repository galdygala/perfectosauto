import { createFileRoute } from '@tanstack/react-router'
import { ApprovalForm } from '@/components/ApprovalForm'
import { FinanceCalculator } from '@/components/FinanceCalculator'
import { MusicPlayer } from '@/components/MusicPlayer'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const BRANDS = [
  {
    name: 'Hyundai',
    models: ['Tucson', 'Santa Fe', 'Palisade', 'Venue', 'Kona', 'Elantra N Line'],
    color: '#00287a',
  },
  {
    name: 'Mitsubishi',
    models: ['Outlander', 'Eclipse Cross', 'Mirage'],
    color: '#cc0000',
  },
  {
    name: 'RAM',
    models: ['RAM 1500', 'RAM Rebel', 'RAM Heavy Duty'],
    color: '#8b6914',
  },
  {
    name: 'Más Opciones',
    models: ['SUVs', 'Pickups', 'Deportivos', 'Autos Económicos'],
    color: '#444',
  },
]

const IMPACT_MESSAGES = [
  { icon: BoltIcon, title: 'Aprobaciones Rápidas', desc: 'Respuesta en horas, no en días. Te orientamos paso a paso.' },
  { icon: ShieldIcon, title: 'Todas las Situaciones', desc: 'Crédito nuevo, afectado o excelente — trabajamos con todos.' },
  { icon: CarIcon, title: 'Inventario Extenso', desc: 'Hyundai, Mitsubishi, RAM, SUVs, pickups y deportivos.' },
  { icon: HandshakeIcon, title: 'Servicio Personal', desc: 'Más que una venta, servicio. Orientación de verdad.' },
]

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[100vh] flex flex-col items-center justify-center text-center px-5 py-20 bg-noise overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--black)] via-[var(--charcoal)] to-[var(--black)]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[var(--red)] rounded-full opacity-[0.04] blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[var(--red)] rounded-full opacity-[0.03] blur-[100px]" />

        <div className="relative z-10 max-w-4xl mx-auto animate-[fadeInUp_0.8s_ease]">
          <div className="flex justify-center mb-8">
            <img
              src="/logo.png"
              alt="Perfecto's AutoSales"
              className="w-44 md:w-56 animate-[floatLogo_4s_ease-in-out_infinite] drop-shadow-[0_0_30px_rgba(230,0,35,0.4)]"
            />
          </div>

          <h1 className="font-oswald text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight mb-6 text-gradient-silver leading-[0.95]">
            Tu Próximo Auto<br />
            <span className="text-gradient-red">Comienza Aquí</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
            Aprobaciones rápidas, orientación personalizada y las mejores opciones en Puerto Rico.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#prospectacion" className="btn-primary py-4 px-10 rounded-xl text-lg font-oswald uppercase tracking-wider">
              Solicitar Información
            </a>
            <a href="#calculadora" className="btn-outline py-4 px-10 rounded-xl text-lg font-oswald uppercase tracking-wider">
              Calcular Pago
            </a>
            <a
              href="https://wa.me/17875569393?text=Hola%20Edgardo%2C%20vi%20tu%20p%C3%A1gina%20y%20deseo%20orientaci%C3%B3n%20para%20comprar%20un%20auto."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25d366] text-white font-bold py-4 px-10 rounded-xl text-lg hover:brightness-110 transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-[float_2s_ease-in-out_infinite]">
          <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Impact Messages */}
      <section className="py-20 px-5 bg-[var(--charcoal)]">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {IMPACT_MESSAGES.map((msg, i) => (
            <div
              key={msg.title}
              className="card-premium rounded-2xl p-7 text-center"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-[var(--red)]/10 flex items-center justify-center mx-auto mb-4">
                <msg.icon className="w-7 h-7 text-[var(--red-bright)]" />
              </div>
              <h3 className="font-oswald text-lg font-bold uppercase tracking-wide mb-2">{msg.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{msg.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="divider-glow" />

      {/* Brands */}
      <section className="py-20 px-5 bg-[var(--black)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--red-bright)] font-semibold mb-3">Nuestras Marcas</p>
            <h2 className="font-oswald text-4xl md:text-5xl font-black uppercase text-gradient-silver">
              Las Mejores Opciones
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRANDS.map((brand) => (
              <div key={brand.name} className="card-premium rounded-2xl p-7 group">
                <div
                  className="w-12 h-1 rounded-full mb-5 transition-all duration-300 group-hover:w-20"
                  style={{ background: brand.color }}
                />
                <h3 className="font-oswald text-2xl font-bold uppercase mb-4">{brand.name}</h3>
                <ul className="space-y-2">
                  {brand.models.map((model) => (
                    <li key={model} className="text-gray-400 text-sm flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[var(--red)]" />
                      {model}
                    </li>
                  ))}
                </ul>
                <a
                  href="#prospectacion"
                  className="inline-block mt-5 text-sm text-[var(--red-bright)] font-semibold hover:text-white transition-colors"
                >
                  Preguntar por {brand.name} &rarr;
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider-glow" />

      {/* Quote banner */}
      <section className="py-16 px-5 bg-[var(--charcoal)] text-center bg-noise">
        <div className="relative z-10">
          <p className="font-oswald text-3xl md:text-4xl font-bold text-gradient-red max-w-3xl mx-auto leading-snug">
            "Tu aprobación puede estar más cerca de lo que imaginas."
          </p>
          <p className="text-gray-500 mt-4 text-sm uppercase tracking-widest">— Perfecto's AutoSales</p>
        </div>
      </section>

      <div className="divider-glow" />

      {/* Finance Calculator */}
      <section id="calculadora" className="py-20 px-5 bg-[var(--black)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--red-bright)] font-semibold mb-3">Herramienta</p>
            <h2 className="font-oswald text-4xl md:text-5xl font-black uppercase text-gradient-silver">
              Calculadora Financiera
            </h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto">
              Estima tu pago mensual. Ajusta las opciones y encuentra el plan perfecto para ti.
            </p>
          </div>
          <FinanceCalculator />
        </div>
      </section>

      <div className="divider-glow" />

      {/* Prospecting Form */}
      <section id="prospectacion" className="py-20 px-5 bg-[var(--charcoal)]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--red-bright)] font-semibold mb-3">Comienza Ahora</p>
            <h2 className="font-oswald text-4xl md:text-5xl font-black uppercase text-gradient-silver">
              Solicitud de Vehículo
            </h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto">
              Llena tus datos y un asesor se comunicará contigo. Sin compromiso.
            </p>
          </div>
          <ApprovalForm />
        </div>
      </section>

      <div className="divider-glow" />

      {/* Social / Referral */}
      <section className="py-20 px-5 bg-[var(--black)] text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--red-bright)] font-semibold mb-3">Comparte</p>
          <h2 className="font-oswald text-4xl md:text-5xl font-black uppercase text-gradient-silver mb-4">
            Ayuda a Otros
          </h2>
          <p className="text-gray-400 mb-10 text-lg">
            Comparte esta página y ayuda a familiares y amistades a conseguir el auto que necesitan.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <ShareButton
              href="https://wa.me/?text=Mira%20esta%20p%C3%A1gina%20para%20comprar%20auto%20en%20PR%20%F0%9F%9A%97%20https%3A%2F%2Fperfectosauto.netlify.app"
              bg="#25d366"
              label="WhatsApp"
            />
            <ShareButton
              href="https://www.facebook.com/sharer/sharer.php?u=https://perfectosauto.netlify.app"
              bg="#1877f2"
              label="Facebook"
            />
            <ShareButton
              href="https://www.facebook.com/dialog/send?link=https://perfectosauto.netlify.app&app_id=&redirect_uri=https://perfectosauto.netlify.app"
              bg="#0084ff"
              label="Messenger"
            />
          </div>
        </div>
      </section>

      <div className="divider-glow" />

      {/* Footer */}
      <footer className="py-16 px-5 bg-[var(--charcoal)] bg-noise">
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-10 md:gap-16 mb-12">
            <div>
              <img src="/logo.png" alt="Perfecto's AutoSales" className="w-28 mb-4 opacity-80" />
              <p className="text-gray-500 text-sm leading-relaxed">
                Más que una venta, servicio. Orientación personalizada para conseguir el auto que necesitas en Puerto Rico.
              </p>
            </div>
            <div>
              <h4 className="font-oswald text-sm font-bold uppercase tracking-widest text-gray-300 mb-4">Contacto</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-[var(--red-bright)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Expreso Barbosa PR-3, Fajardo
                </li>
                <li>
                  <a href="tel:7875569393" className="flex items-center gap-2 hover:text-[var(--red-bright)] transition-colors">
                    <svg className="w-4 h-4 text-[var(--red-bright)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    787-556-9393
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/17875569393?text=Hola%20Edgardo%2C%20vi%20tu%20p%C3%A1gina%20y%20deseo%20orientaci%C3%B3n%20para%20comprar%20un%20auto."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#25d366] transition-colors"
                  >
                    <svg className="w-4 h-4 text-[#25d366]" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    WhatsApp Directo
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-oswald text-sm font-bold uppercase tracking-widest text-gray-300 mb-4">Enlaces</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><a href="#calculadora" className="hover:text-[var(--red-bright)] transition-colors">Calculadora</a></li>
                <li><a href="#prospectacion" className="hover:text-[var(--red-bright)] transition-colors">Solicitar Información</a></li>
                <li>
                  <a
                    href="https://wa.me/17875569393?text=Hola%20Edgardo%2C%20vi%20tu%20p%C3%A1gina%20y%20deseo%20orientaci%C3%B3n%20para%20comprar%20un%20auto."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--red-bright)] transition-colors"
                  >
                    Contactar por WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-600 text-xs">
            <p>&copy; {new Date().getFullYear()} Perfecto's AutoSales — Edgardo García Perfecto</p>
            <p>Fajardo, Puerto Rico</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/17875569393?text=Hola%20Edgardo%2C%20vi%20tu%20p%C3%A1gina%20y%20deseo%20orientaci%C3%B3n%20para%20comprar%20un%20auto."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25d366] text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg animate-[whatsappPulse_2s_ease-in-out_infinite] hover:scale-110 transition-transform"
        aria-label="WhatsApp"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>

      {/* Music Player */}
      <MusicPlayer />
    </>
  )
}

function ShareButton({ href, bg, label }: { href: string; bg: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-white font-bold py-3 px-8 rounded-xl text-sm hover:brightness-110 hover:scale-105 transition-all"
      style={{ background: bg }}
    >
      {label}
    </a>
  )
}

function BoltIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  )
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  )
}

function CarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 17h.01M16 17h.01M5 11l1.5-4.5A2 2 0 018.4 5h7.2a2 2 0 011.9 1.5L19 11M5 11h14M5 11a2 2 0 00-2 2v3a1 1 0 001 1h1m14-4a2 2 0 012 2v3a1 1 0 01-1 1h-1" />
    </svg>
  )
}

function HandshakeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 11l4-4 4 4m-8 4l4-4 4 4" />
    </svg>
  )
}
