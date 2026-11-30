// Ilustraciones propias de cada plato, vistas desde arriba.
// Fondo más grande que el dibujo: rellena el marco sin recortar el plato.
const mantel = { x: -400, y: -400, width: 1200, height: 1200 }
const repetir = (cantidad) => Array.from({ length: cantidad }, (_, i) => i)

function Plato({ fondo, children }) {
  return (
    <svg className="plato" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect {...mantel} fill={fondo} />
      <circle cx="206" cy="212" r="150" fill="#000" opacity=".18" />
      <circle cx="200" cy="200" r="150" fill="#f4f1ea" />
      <circle cx="200" cy="200" r="122" fill="none" stroke="#d9d4c7" strokeWidth="2" />
      {children}
    </svg>
  )
}

function Empanada({ x, y, giro }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro})`}>
      <path d="M-62 18C-52-48 52-48 62 18Q0 34-62 18Z" fill="#d29a4c" />
      <path d="M-50 8C-38-28 30-34 46-4" fill="none" stroke="#e8bd72" strokeWidth="9" strokeLinecap="round" />
      <path d="M-62 18C-52-48 52-48 62 18" fill="none" stroke="#a96f2e" strokeWidth="7" strokeDasharray="3 8" strokeLinecap="round" />
      <circle cx="12" cy="2" r="5" fill="#8a5522" opacity=".6" />
    </g>
  )
}

const dibujos = {
  empanadas: (
    <Plato fondo="#7a5c43">
      <Empanada x={180} y={140} giro={-14} />
      <Empanada x={236} y={215} giro={68} />
      <Empanada x={156} y={250} giro={196} />
    </Plato>
  ),
  tabla: (
    <svg className="plato" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect {...mantel} fill="#58603f" />
      <rect x="52" y="78" width="308" height="260" rx="26" fill="#000" opacity=".2" />
      <rect x="44" y="68" width="308" height="260" rx="26" fill="#b88a5a" />
      <path d="M60 120H336M60 190H336M60 268H336" stroke="#a67748" strokeWidth="3" />
      {repetir(3).map((i) => <path key={i} d={`M${78 + i * 34} 98l62 34-60 24Z`} fill="#f3ecd8" stroke="#d8cba6" strokeWidth="3" />)}
      {repetir(3).map((i) => <path key={i} d={`M${220 + i * 12} ${112 + i * 30}q34-34 70-6t44-4q-8 40-52 28t-62-18Z`} fill={i === 1 ? '#b4535a' : '#9c3f48'} />)}
      {repetir(9).map((i) => <ellipse key={i} cx={92 + (i % 3) * 27} cy={214 + Math.floor(i / 3) * 26} rx="11" ry="14" fill={i % 2 ? '#3f4528' : '#74793a'} />)}
      {repetir(10).map((i) => <circle key={i} cx={206 + (i % 4) * 21 + Math.floor(i / 4) * 10} cy={236 + Math.floor(i / 4) * 22} r="13" fill="#5a2f4d" stroke="#7c4a6c" strokeWidth="3" />)}
      {repetir(4).map((i) => <circle key={i} cx={304 + (i % 2) * 22} cy={214 + i * 22} r="10" fill="#8b5e34" stroke="#6e4725" strokeWidth="3" strokeDasharray="5 4" />)}
    </svg>
  ),
  humita: (
    <Plato fondo="#2f2c25">
      {[-24, 38].map((giro, i) => (
        <g key={giro} transform={`translate(${170 + i * 66} ${176 + i * 52}) rotate(${giro})`}>
          <path d="M-96 0Q-48-62 0-46T96 0Q50 60 0 46T-96 0Z" fill="#c9c58a" />
          <path d="M-92 0Q0-26 92 0M-80 16Q0 4 80 16M-80-16Q0-48 80-16" fill="none" stroke="#a9a56b" strokeWidth="2" />
          <ellipse rx="48" ry="27" fill="#e7b43f" />
          {repetir(8).map((n) => <circle key={n} cx={-30 + n * 9} cy={n % 2 ? 7 : -7} r="4" fill="#f4d277" />)}
          <path d="M-8-30V30" stroke="#8d8a52" strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
      <path d="M262 126q28-30 48-4-20 24-48 4Z" fill="#4f6b34" />
      <path d="M264 126q22-6 38-6" stroke="#7d9a5c" strokeWidth="2" fill="none" />
    </Plato>
  ),
  vacio: (
    <Plato fondo="#4a4438">
      {repetir(4).map((i) => (
        <g key={i} transform={`translate(${112 + i * 36} ${150 + i * 8}) rotate(24)`}>
          <rect x="-15" y="-66" width="31" height="132" rx="14" fill="#6b3524" />
          <rect x="-8" y="-55" width="17" height="110" rx="8" fill="#b85f55" />
          <path d="M-14-30l28 14M-14 14l28 14" stroke="#3d1d14" strokeWidth="4" />
        </g>
      ))}
      {[[262, 152], [296, 190], [270, 224], [240, 266], [284, 258]].map(([x, y]) => (
        <g key={`${x}-${y}`}><circle cx={x} cy={y} r="23" fill="#d9a441" /><circle cx={x - 6} cy={y - 7} r="9" fill="#efca72" /></g>
      ))}
      <path d="M120 262q30-30 62 0M138 284q30-28 60 4" stroke="#b8402c" strokeWidth="14" fill="none" strokeLinecap="round" />
      <circle cx="236" cy="112" r="30" fill="#d9d4c7" />
      <circle cx="236" cy="112" r="23" fill="#66732f" />
      {repetir(9).map((i) => <circle key={i} cx={224 + (i % 3) * 12} cy={100 + Math.floor(i / 3) * 12} r="3" fill={i % 3 === 1 ? '#b8402c' : '#a9bb62'} />)}
    </Plato>
  ),
  peras: (
    <Plato fondo="#5b2e3d">
      <path d="M96 232q40 76 150 54t74-96q-30 60-96 50t-128-8Z" fill="#6b1f38" opacity=".85" />
      {[[168, 184, -22], [244, 206, 30]].map(([x, y, giro]) => (
        <g key={giro} transform={`translate(${x} ${y}) rotate(${giro})`}>
          <path d="M0-76C22-76 20-40 30-22C54 4 56 66 0 68C-56 66-54 4-30-22C-20-40-22-76 0-76Z" fill="#8f2f49" />
          <path d="M-30 14q-2 28 22 38" stroke="#bd5a72" strokeWidth="9" fill="none" strokeLinecap="round" />
          <path d="M0-76q2-20 16-24" stroke="#5c4228" strokeWidth="6" fill="none" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="112" cy="146" r="28" fill="#fffaf0" />
      <path d="M98 146q14-18 28 0t-14 12" fill="none" stroke="#e4dac2" strokeWidth="4" strokeLinecap="round" />
      <path d="M212 104l62-14" stroke="#8b5a2b" strokeWidth="12" strokeLinecap="round" />
    </Plato>
  ),
}

export default function Ilustracion({ id }) {
  return dibujos[id]
}
