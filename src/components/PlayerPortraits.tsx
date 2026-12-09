type PortraitProps = {
  id: string;
  number: number | null;
};

const sweater: Record<string, { main: string; trim: string; hair: string }> = {
  mcdavid: { main: '#c46a2a', trim: '#1d3557', hair: '#6b4226' },
  crosby: { main: '#1b2438', trim: '#e6c15a', hair: '#3a2a1c' },
  matthews: { main: '#1d4e89', trim: '#f4fbff', hair: '#2a241c' },
  mackinnon: { main: '#7a2430', trim: '#2f5f98', hair: '#1b2438' },
  makar: { main: '#8a3040', trim: '#f7f4ee', hair: '#c4a574' },
};

export const PlayerPortrait = ({ id, number }: PortraitProps) => {
  const colors = sweater[id] ?? sweater.mcdavid;
  if (!colors) return null;

  return (
    <svg className="player-portrait" viewBox="0 0 160 180" role="img" aria-label="Портрет">
      <rect x="18" y="78" width="124" height="88" rx="16" fill={colors.main} />
      <path d="M18 96h124" stroke={colors.trim} strokeWidth="10" />
      <circle cx="80" cy="58" r="28" fill="#f1c7a4" />
      <path d={`M52 50c4-28 52-28 56 2c-8-12-48-12-56-2z`} fill={colors.hair} />
      <circle cx="70" cy="58" r="2.4" fill="#1b2438" />
      <circle cx="90" cy="58" r="2.4" fill="#1b2438" />
      <path d="M74 68c4 4 8 4 12 0" stroke="#a8644a" strokeWidth="2" fill="none" />
      {number !== null && (
        <text x="80" y="142" textAnchor="middle" fontSize="28" fontWeight="800" fill={colors.trim}>
          {number}
        </text>
      )}
    </svg>
  );
};
