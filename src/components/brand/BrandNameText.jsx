export default function BrandNameText({ className = '' }) {
  return (
    <span className={`brand-name-text ${className}`.trim()}>
      <span className="brand-name-part">Sim</span>
      <span className="brand-name-part brand-name-part--pac">Pac</span>
      <span className="brand-name-part">Ticus</span>
    </span>
  )
}
