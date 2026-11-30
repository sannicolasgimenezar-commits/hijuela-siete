// Dibujo propio: la finca vista desde arriba, con la hijuela que la riega.
const hileras = Array.from({ length: 15 }, (_, i) => 20 + i * 40)
const cauce = 'M-20 330 C 130 300, 190 190, 320 210 S 500 150, 620 60'

export default function Finca() {
  return (
    <svg className="finca" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="600" height="400" className="finca-suelo" />
      {hileras.map((x) => (
        <line key={x} x1={x} y1="-10" x2={x} y2="410" className="finca-hilera" />
      ))}
      <path d={cauce} className="finca-borde" />
      <path d={cauce} className="finca-agua" />
      <path d={cauce} className="finca-corriente" />
    </svg>
  )
}
