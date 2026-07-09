import './Seal.css'

// The recurring "seal" motif — echoes the wax-stamp / medal badges used across
// the client's posters ("100% पैसे परत हमी", MPSC crest). Reused on the hero,
// course cards and footer so the brand has one consistent signature element.
export default function Seal({ label = 'MPSC रणभूमी', sub = 'ACADEMY', size = 128 }) {
  const id = 'sealPath'
  return (
    <div className="seal" style={{ width: size, height: size }}>
      <svg viewBox="0 0 200 200" width={size} height={size}>
        <defs>
          <path id={id} d="M 100,100 m -74,0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="var(--navy-900)" />
        <g className="seal-ring">
          <circle cx="100" cy="100" r="88" fill="none" stroke="var(--gold-500)" strokeWidth="2" />
          <circle cx="100" cy="100" r="78" fill="none" stroke="var(--gold-500)" strokeWidth="1" opacity="0.6" />
          <text fill="var(--gold-400)" fontSize="13.5" fontWeight="700" letterSpacing="2.5">
            <textPath href={`#${id}`} startOffset="1%">
              {label} • {label} •
            </textPath>
          </text>
        </g>
        <text x="100" y="93" textAnchor="middle" fill="var(--gold-300)" fontSize="30" fontFamily="Tiro Devanagari Marathi, serif">
          र
        </text>
        <text x="100" y="118" textAnchor="middle" fill="rgba(251,246,233,0.75)" fontSize="10" letterSpacing="3">
          {sub}
        </text>
      </svg>
    </div>
  )
}
