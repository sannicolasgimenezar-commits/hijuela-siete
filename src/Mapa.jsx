// Mapa ilustrativo dibujado a mano: no representa un lugar real.
export default function Mapa({ t }) {
  return (
    <svg className="mapa" viewBox="0 0 600 360" role="img" aria-label={t.mapa}>
      <rect width="600" height="360" className="mapa-suelo" />
      <path d="M0 0H150L105 55L160 110L90 175L150 245L100 300L135 360H0Z" className="mapa-cerros" />
      <path d="M520 70C440 110 450 210 350 205S250 190 205 215" className="mapa-camino" />
      <path d="M120 320C230 270 330 300 420 250S540 200 600 215" className="mapa-agua" />
      <circle cx="520" cy="70" r="7" className="mapa-punto" />
      <circle cx="205" cy="215" r="18" className="mapa-halo" />
      <circle cx="205" cy="215" r="8" className="mapa-punto" />
      <text x="520" y="48" textAnchor="middle">{t.ciudad}</text>
      <text x="205" y="180" textAnchor="middle" className="mapa-marca">Hijuela Siete</text>
      <text x="16" y="30" className="mapa-claro">{t.cordillera}</text>
    </svg>
  )
}
