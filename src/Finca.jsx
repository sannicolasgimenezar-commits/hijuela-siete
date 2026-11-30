// Dibujo propio: las hileras vistas desde arriba y la hijuela que las cruza.
const hileras = Array.from({ length: 23 }, (_, i) => 14 + i * 26)
const cauce = 'M-20 300 C 130 280, 190 180, 320 205 S 500 150, 620 80'

export default function Finca() {
  return (
    <svg className="finca" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="600" height="400" className="finca-suelo" />
      {hileras.map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="400" className="finca-hilera" />
      ))}
      <path d={cauce} className="finca-borde" />
      <path d={cauce} className="finca-agua" />
    </svg>
  )
}
