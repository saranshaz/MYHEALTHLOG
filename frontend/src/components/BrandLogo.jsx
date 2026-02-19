export default function BrandLogo({ size = 48, horizontal = false }) {
  return (
    <div className={`d-flex align-items-center ${horizontal ? 'gap-3 text-start' : 'flex-column text-center'}`}>
      <div
        className="d-flex align-items-center justify-content-center shadow-lg position-relative"
        style={{
          width: size,
          height: size,
          borderRadius: size * 0.3,
          background: "var(--brand-gradient)",
          color: "white",
          marginBottom: horizontal ? 0 : '0.5rem'
        }}
      >
        {/* Yoga / Meditation Icon SVG */}
        <svg
          width={size * 0.6}
          height={size * 0.6}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Head */}
          <circle cx="12" cy="7" r="3.5" />
          {/* Body/Arms */}
          <path d="M 12 11 c -3 0 -5.5 2 -5.5 5 c 0 1.5 1 2.5 2 3 l 3.5 1 l 3.5 -1 c 1 -0.5 2 -1.5 2 -3 c 0 -3 -2.5 -5 -5.5 -5" />
          {/* Legs/Base - stylized */}
          <path d="M 6.5 19 c -2 0 -3.5 -1 -3.5 -2.5 c 0 -1 0.5 -2 2 -2" />
          <path d="M 17.5 19 c 2 0 3.5 -1 3.5 -2.5 c 0 -1 -0.5 -2 -2 -2" />
        </svg>
      </div>

      <div
        className="fw-bold text-gradient"
        style={{
          background: 'var(--brand-gradient)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: horizontal ? size * 0.5 : size * 0.4,
          lineHeight: 1.2
        }}
      >
        MyHealthLog
      </div>
    </div>
  );
}
