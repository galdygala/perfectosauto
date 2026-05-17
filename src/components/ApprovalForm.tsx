import { useState } from 'react'

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

function buildWhatsAppMessage(fields: Record<string, string>) {
  const lines = [
    `*NUEVA SOLICITUD DE VEHÍCULO*`,
    ``,
    `*Nombre:* ${fields.nombre}`,
    `*Teléfono:* ${fields.telefono}`,
    `*Email:* ${fields.email}`,
    `*Pueblo:* ${fields.pueblo || 'No especificado'}`,
    `*Vehículo:* ${fields.vehiculo || 'No especificado'}`,
    `*Crédito:* ${fields.credito}`,
    `*Pronto:* ${fields.pronto}`,
    `*Pago Deseado:* ${fields.pagoDeseado}`,
  ]
  if (fields.comentarios) {
    lines.push(`*Comentarios:* ${fields.comentarios}`)
  }
  lines.push(``, `Enviado desde perfectosauto.netlify.app`)
  return lines.join('\n')
}

const PUEBLOS = [
  'Fajardo', 'Luquillo', 'Río Grande', 'Ceiba', 'Naguabo', 'Humacao',
  'Las Piedras', 'Juncos', 'Caguas', 'Carolina', 'San Juan', 'Bayamón',
  'Canóvanas', 'Loíza', 'Trujillo Alto', 'Guaynabo', 'Otro',
]

const VEHICLE_TYPES = [
  'Hyundai Tucson', 'Hyundai Santa Fe', 'Hyundai Palisade', 'Hyundai Venue',
  'Hyundai Kona', 'Hyundai Elantra N Line', 'Mitsubishi Outlander',
  'Mitsubishi Eclipse Cross', 'Mitsubishi Mirage', 'RAM 1500', 'RAM Rebel',
  'RAM Heavy Duty', 'SUV', 'Pickup', 'Deportivo', 'Auto Económico', 'Otro',
]

export function ApprovalForm() {
  const [fields, setFields] = useState({
    nombre: '',
    telefono: '',
    email: '',
    pueblo: '',
    vehiculo: '',
    credito: 'Bueno',
    pronto: '$0',
    pagoDeseado: '$300 o menos',
    comentarios: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setFields({ ...fields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'prospectacion', ...fields }),
      })

      const waMsg = buildWhatsAppMessage(fields)
      const waUrl = `https://wa.me/17875569393?text=${encodeURIComponent(waMsg)}`
      window.open(waUrl, '_blank')

      setSubmitted(true)
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    const summaryMsg = buildWhatsAppMessage(fields)
    const waUrl = `https://wa.me/17875569393?text=${encodeURIComponent(summaryMsg)}`

    return (
      <div className="card-premium rounded-2xl p-10 text-center animate-[scaleIn_0.5s_ease]">
        <div className="w-20 h-20 rounded-full bg-[var(--red)]/20 flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-[var(--red-bright)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-3xl font-bold text-gradient-red mb-3 font-oswald">
          Solicitud Recibida
        </h3>
        <p className="text-gray-400 text-lg mb-4 max-w-md mx-auto">
          Gracias por tu interés. Edgardo se comunicará contigo pronto para orientarte.
        </p>

        <div className="card-premium rounded-xl p-5 mb-6 text-left text-sm max-w-md mx-auto">
          <p className="text-xs uppercase tracking-widest text-gray-500 mb-3 font-semibold">Tu Solicitud</p>
          <ul className="space-y-1.5 text-gray-300">
            <li><span className="text-gray-500">Nombre:</span> {fields.nombre}</li>
            <li><span className="text-gray-500">Teléfono:</span> {fields.telefono}</li>
            <li><span className="text-gray-500">Email:</span> {fields.email}</li>
            {fields.pueblo && <li><span className="text-gray-500">Pueblo:</span> {fields.pueblo}</li>}
            {fields.vehiculo && <li><span className="text-gray-500">Vehículo:</span> {fields.vehiculo}</li>}
            <li><span className="text-gray-500">Crédito:</span> {fields.credito}</li>
            <li><span className="text-gray-500">Pronto:</span> {fields.pronto}</li>
            <li><span className="text-gray-500">Pago Deseado:</span> {fields.pagoDeseado}</li>
            {fields.comentarios && <li><span className="text-gray-500">Comentarios:</span> {fields.comentarios}</li>}
          </ul>
        </div>

        <p className="text-gray-500 text-sm mb-4">
          Si la ventana de WhatsApp no se abrió, toca el botón:
        </p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#25d366] text-white font-bold py-3 px-8 rounded-xl hover:brightness-110 transition-all"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Enviar por WhatsApp
        </a>
      </div>
    )
  }

  return (
    <div className="card-premium rounded-2xl p-8 md:p-10">
      <form onSubmit={handleSubmit}>
        <input type="hidden" name="form-name" value="prospectacion" />

        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-300 uppercase tracking-wider">Nombre</label>
            <input
              type="text"
              name="nombre"
              value={fields.nombre}
              onChange={handleChange}
              required
              placeholder="Tu nombre completo"
              className="w-full p-4 rounded-xl input-dark text-base"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-300 uppercase tracking-wider">Teléfono</label>
            <input
              type="tel"
              name="telefono"
              value={fields.telefono}
              onChange={handleChange}
              required
              placeholder="787-000-0000"
              className="w-full p-4 rounded-xl input-dark text-base"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-300 uppercase tracking-wider">Email</label>
            <input
              type="email"
              name="email"
              value={fields.email}
              onChange={handleChange}
              required
              placeholder="tu@email.com"
              className="w-full p-4 rounded-xl input-dark text-base"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-300 uppercase tracking-wider">Pueblo</label>
            <select
              name="pueblo"
              value={fields.pueblo}
              onChange={handleChange}
              className="w-full p-4 rounded-xl input-dark text-base"
            >
              <option value="">Seleccionar...</option>
              {PUEBLOS.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-300 uppercase tracking-wider">Tipo de Vehículo</label>
            <select
              name="vehiculo"
              value={fields.vehiculo}
              onChange={handleChange}
              className="w-full p-4 rounded-xl input-dark text-base"
            >
              <option value="">Seleccionar...</option>
              {VEHICLE_TYPES.map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-300 uppercase tracking-wider">Crédito Aproximado</label>
            <select
              name="credito"
              value={fields.credito}
              onChange={handleChange}
              className="w-full p-4 rounded-xl input-dark text-base"
            >
              <option value="Excelente">Excelente (750+)</option>
              <option value="Bueno">Bueno (680-749)</option>
              <option value="Regular">Regular (600-679)</option>
              <option value="Afectado">Afectado (&lt;600)</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-300 uppercase tracking-wider">Pronto Disponible</label>
            <select
              name="pronto"
              value={fields.pronto}
              onChange={handleChange}
              className="w-full p-4 rounded-xl input-dark text-base"
            >
              <option>$0</option>
              <option>$500 - $1,000</option>
              <option>$1,000 - $2,000</option>
              <option>$2,000 - $5,000</option>
              <option>$5,000+</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-300 uppercase tracking-wider">Pago Mensual Deseado</label>
            <select
              name="pagoDeseado"
              value={fields.pagoDeseado}
              onChange={handleChange}
              className="w-full p-4 rounded-xl input-dark text-base"
            >
              <option>$300 o menos</option>
              <option>$300 - $500</option>
              <option>$500 - $700</option>
              <option>$700+</option>
            </select>
          </div>
        </div>

        <div className="mt-5">
          <label className="block mb-2 text-sm font-semibold text-gray-300 uppercase tracking-wider">Comentarios</label>
          <textarea
            name="comentarios"
            value={fields.comentarios}
            onChange={handleChange}
            placeholder="Cuéntanos más sobre lo que buscas..."
            rows={3}
            className="w-full p-4 rounded-xl input-dark text-base resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full mt-6 py-5 rounded-xl text-xl font-oswald uppercase tracking-wider disabled:opacity-60"
        >
          {submitting ? (
            <span className="flex items-center justify-center gap-3">
              <svg className="w-5 h-5 animate-[spin_1s_linear_infinite]" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Enviando...
            </span>
          ) : (
            'QUIERO MI AUTO'
          )}
        </button>
      </form>
    </div>
  )
}
