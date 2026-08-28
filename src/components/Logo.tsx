interface LogoProps {
  variant: 'compass' | 'shield' | 'monogram';
  height?: number;
  showTagline?: boolean;
}

export const Logo = ({ variant, height = 48, showTagline = false }: LogoProps) => {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.85rem', cursor: 'pointer' }}>
      {variant === 'compass' && (
        // Option A: The Guiding Compass & Pathway
        <svg height={height} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="30" cy="30" r="28" fill="url(#teal-grad)" />
          <path d="M12 42C18 34 26 38 34 26C38 20 46 16 48 16" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
          <circle cx="48" cy="16" r="4" fill="#F59E0B" />
          <polygon points="30,14 34,26 30,23 26,26" fill="#FFFFFF" />
          <polygon points="30,46 34,34 30,37 26,34" fill="rgba(255,255,255,0.6)" />
          <circle cx="30" cy="30" r="3" fill="#FFFFFF" />
          <defs>
            <linearGradient id="teal-grad" x1="0" y1="0" x2="60" y2="60" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0D5C75" />
              <stop offset="1" stopColor="#083E50" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {variant === 'shield' && (
        // Option B: The Shield & Caring Ribbon
        <svg height={height} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M30 6L50 14V28C50 41 39 51 30 55C21 51 10 41 10 28V14L30 6Z" fill="#0D5C75" />
          <path d="M20 25C20 20 26 18 30 22C34 18 40 20 40 25C40 33 30 39 30 39C30 39 20 33 20 25Z" fill="#10B981" />
          <path d="M16 35C24 35 28 41 44 41" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      )}

      {variant === 'monogram' && (
        // Option C: Monogram C-Path Monoline
        <svg height={height} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="60" height="60" rx="16" fill="#1E3A8A" />
          <path d="M42 22C38 17 28 17 22 22C16 27 16 37 22 42C28 47 38 47 44 40" stroke="#65A30D" strokeWidth="5" strokeLinecap="round" />
          <path d="M24 32H44" stroke="#F8F9FA" strokeWidth="5" strokeLinecap="round" />
          <circle cx="44" cy="32" r="3.5" fill="#F59E0B" />
        </svg>
      )}

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span style={{ 
          fontFamily: 'var(--font-heading)', 
          fontWeight: 700, 
          fontSize: height > 40 ? '1.4rem' : '1.15rem', 
          color: 'var(--navy-deep)', 
          lineHeight: 1.1,
          letterSpacing: '-0.02em'
        }}>
          The Clara Path
        </span>
        <span style={{ 
          fontSize: '0.72rem', 
          fontWeight: 600, 
          textTransform: 'uppercase', 
          letterSpacing: '0.08em', 
          color: 'var(--primary-teal)' 
        }}>
          Your Guide to Health &amp; Social Support
        </span>
        {showTagline && (
          <span style={{ fontSize: '0.75rem', color: 'var(--slate-medium)', marginTop: '2px' }}>
            Surrey Pilot Preview
          </span>
        )}
      </div>
    </div>
  );
};
