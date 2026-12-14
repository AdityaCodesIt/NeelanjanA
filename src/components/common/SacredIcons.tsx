import React from 'react';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  className?: string;
  strokeWidth?: number;
}

export const YantraLogo: React.FC<IconProps> = ({ size = 32, className = '', strokeWidth = 1.25, ...props }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth={strokeWidth} 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className} 
    {...props}
  >
    {/* Outer Sacred Square / Bhupura gates */}
    <rect x="6" y="6" width="88" height="88" strokeWidth={strokeWidth} />
    <path d="M50 6 V2 M50 94 V98 M6 50 H2 M94 50 H98" />
    
    {/* Concentric Circles */}
    <circle cx="50" cy="50" r="38" />
    <circle cx="50" cy="50" r="32" strokeDasharray="3 3" />
    <circle cx="50" cy="50" r="26" />
    
    {/* Intersecting Triangles (Yantra Core) */}
    <polygon points="50,16 78,65 22,65" />
    <polygon points="50,84 22,35 78,35" />
    <polygon points="50,25 71,61 29,61" />
    <polygon points="50,75 29,39 71,39" />
    
    {/* Central Bindu */}
    <circle cx="50" cy="50" r="2.5" fill="currentColor" />
  </svg>
);

export const DiamondKundliIcon: React.FC<IconProps> = ({ size = 24, className = '', strokeWidth = 1.25, ...props }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 40 40" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth={strokeWidth} 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
    {...props}
  >
    {/* Outer square */}
    <rect x="2" y="2" width="36" height="36" />
    {/* Diagonals */}
    <line x1="2" y1="2" x2="38" y2="38" />
    <line x1="38" y1="2" x2="2" y2="38" />
    {/* Inner Diamond */}
    <polygon points="20,2 38,20 20,38 2,20" />
  </svg>
);

export const MuhuratSunIcon: React.FC<IconProps> = ({ size = 24, className = '', strokeWidth = 1.25, ...props }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth={strokeWidth} 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
    {...props}
  >
    <path d="M3 17h18" />
    <path d="M5 17a7 7 0 0 1 14 0" />
    <line x1="12" y1="4" x2="12" y2="7" />
    <line x1="6.34" y1="6.34" x2="8.46" y2="8.46" />
    <line x1="17.66" y1="6.34" x2="15.54" y2="8.46" />
    <line x1="2" y1="21" x2="22" y2="21" strokeDasharray="2 2" />
  </svg>
);

export const ConsultationIcon: React.FC<IconProps> = ({ size = 24, className = '', strokeWidth = 1.25, ...props }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth={strokeWidth} 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
    {...props}
  >
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" strokeDasharray="2 2" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    <path d="M12 3v2 M12 19v2 M3 12h2 M19 12h2" />
  </svg>
);

export const GrahaGlyph: React.FC<{ name: string; size?: number; className?: string }> = ({ name, size = 18, className = '' }) => {
  const glyphMap: Record<string, string> = {
    Sun: '☉',
    Moon: '☽',
    Mars: '♂',
    Mercury: '☿',
    Jupiter: '♃',
    Venus: '♀',
    Saturn: '♄',
    Rahu: '☊',
    Ketu: '☋'
  };

  return (
    <span 
      className={`inline-flex items-center justify-center font-serif text-[#ab8140] select-none ${className}`}
      style={{ fontSize: `${size}px`, lineHeight: 1 }}
      aria-label={name}
      title={name}
    >
      {glyphMap[name] || '✦'}
    </span>
  );
};

export const CustomWhatsAppIcon: React.FC<IconProps> = ({ size = 20, className = '', strokeWidth = 1.25, ...props }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth={strokeWidth} 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
    {...props}
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    <path d="M9.5 9.5c.2-.5.5-.5.8-.5h.6c.2 0 .4.1.5.4l.7 1.7c.1.3 0 .6-.2.8l-.4.5c-.2.2-.4.4-.2.7.4.7 1.1 1.4 1.8 1.8.3.2.5 0 .7-.2l.5-.4c.2-.2.5-.3.8-.2l1.7.7c.3.1.4.3.4.5v.6c0 .3 0 .6-.5.8-.8.3-2.1.2-3.8-.8-1.9-1.1-3.1-2.9-3.5-3.6-.5-.9-.8-2.1-.2-2.9z" strokeWidth={1} />
  </svg>
);

export const DiamondLoader: React.FC<{ size?: number; className?: string }> = ({ size = 32, className = '' }) => (
  <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 40 40" 
      fill="none" 
      stroke="#ab8140" 
      strokeWidth="1.25"
      className="animate-spin duration-3000"
    >
      <polygon points="20,2 38,20 20,38 2,20" />
      <line x1="2" y1="2" x2="38" y2="38" strokeDasharray="3 3" />
      <line x1="38" y1="2" x2="2" y2="38" strokeDasharray="3 3" />
    </svg>
    <div className="absolute w-1.5 h-1.5 rounded-full bg-[#3f68c9] animate-ping" />
  </div>
);
