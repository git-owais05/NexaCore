type Props = {
  className?: string;
};

const TechEcosystemBackground = ({ className }: Props) => {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid meet"
      width="100%"
      height="auto"
      style={{ display: "block" }}
      role="img"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Base */}
      <rect width="1200" height="600" fill="transparent" />

      {/* Network lines & nodes */}
      <g
        stroke="rgba(29, 175, 161, 1)"
        strokeOpacity="0.18"
        fill="none"
        strokeWidth="1"
      >
        <line x1="100" y1="120" x2="400" y2="200" />
        <line x1="400" y1="200" x2="700" y2="140" />
        <line x1="700" y1="140" x2="1000" y2="260" />
        <line x1="300" y1="380" x2="600" y2="300" />
        <line x1="600" y1="300" x2="900" y2="420" />

        <circle cx="100" cy="120" r="22" />
        <circle cx="400" cy="200" r="26" />
        <circle cx="700" cy="140" r="20" />
        <circle cx="1000" cy="260" r="24" />
        <circle cx="300" cy="380" r="22" />
        <circle cx="600" cy="300" r="28" />
        <circle cx="900" cy="420" r="24" />
      </g>

      {/* Tech ecosystem icons */}
      <g fill="rgba(29, 175, 161, 1)" fillOpacity="0.12">
        {/* Database */}
        <ellipse cx="180" cy="480" rx="36" ry="12" />
        <rect x="144" y="480" width="72" height="36" />
        <ellipse cx="180" cy="516" rx="36" ry="12" />

        {/* Cloud */}
        <path d="M520 100c-24 0-44 18-48 40-18 2-32 18-32 38 0 22 18 40 40 40h104c22 0 40-18 40-40 0-20-14-36-34-38-6-22-26-40-50-40z" />

        {/* Hexagon */}
        <polygon points="900,90 940,110 940,150 900,170 860,150 860,110" />

        {/* Server */}
        <rect x="1040" y="420" width="80" height="16" rx="4" />
        <rect x="1040" y="444" width="80" height="16" rx="4" />
        <rect x="1040" y="468" width="80" height="16" rx="4" />
      </g>
    </svg>
  );
};

export default TechEcosystemBackground;
