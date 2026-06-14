const ICON_LABELS = {
  trash: 'Komunalije',
  key: 'Održavanje',
  pipe: 'Plin',
  internet: 'Internet',
  shield: 'Osiguranje',
}

function svgProps({ className, size, label, icon }) {
  return {
    className,
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    role: 'img',
    'aria-label': label ?? ICON_LABELS[icon] ?? icon,
  }
}

function TrashIconGraphic(props) {
  return (
    <svg {...props}>
      <path d="M4 7h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 7l1 13a1 1 0 0 0 1 .9h8a1 1 0 0 0 1-.9L18 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M10 11v5M14 11v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function KeyIconGraphic(props) {
  return (
    <svg {...props}>
      <circle cx="15.5" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 8.5H7.5v2.5M7.5 13v2.5M7.5 17.5v2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PipeIconGraphic(props) {
  return (
    <svg {...props}>
      <path
        d="M8 4v8a4 4 0 0 0 4 4h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 16v4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="8" cy="4" r="2" stroke="currentColor" strokeWidth="2" />
      <circle cx="16" cy="20" r="2" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

function InternetIconGraphic(props) {
  return (
    <svg {...props}>
      <path
        d="M12 22v-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9 17h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect
        x="7"
        y="7"
        width="10"
        height="10"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M10 11h1M13 11h1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function ShieldIconGraphic(props) {
  return (
    <svg {...props}>
      <path
        d="M12 3l8 3v6c0 5.25-3.5 9.25-8 10.5C7.5 21.25 4 17.25 4 12V6l8-3z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const ICON_COMPONENTS = {
  trash: TrashIconGraphic,
  key: KeyIconGraphic,
  pipe: PipeIconGraphic,
  internet: InternetIconGraphic,
  shield: ShieldIconGraphic,
}

export default function FinanceCategoryIcon({ icon, className = '', size = 32, label }) {
  const IconGraphic = ICON_COMPONENTS[icon]
  if (!IconGraphic) return null

  return <IconGraphic {...svgProps({ className, size, label, icon })} />
}
