type VoxelProps = {
  x: number;
  y: number;
  fill: string;
  top: string;
};

const Voxel = ({ x, y, fill, top }: VoxelProps) => (
  <g>
    <rect x={x} y={y} width="26" height="26" fill={fill} />
    <rect x={x} y={y} width="26" height="7" fill={top} />
    <rect x={x + 20} y={y} width="6" height="26" fill="#00000033" />
  </g>
);

export const BlockHouseArt = () => (
  <svg viewBox="0 0 220 180" aria-hidden="true">
    <Voxel x={28} y={48} fill="#7f93a6" top="#b7c6d4" />
    <Voxel x={56} y={48} fill="#6e8498" top="#a9bac8" />
    <Voxel x={84} y={48} fill="#8ea4b8" top="#d5e0ea" />
    <Voxel x={112} y={48} fill="#73889c" top="#aebfd0" />
    <Voxel x={28} y={76} fill="#c4843a" top="#e2b36a" />
    <Voxel x={56} y={76} fill="#8fd4e8" top="#dff6ff" />
    <Voxel x={84} y={76} fill="#8fd4e8" top="#dff6ff" />
    <Voxel x={112} y={76} fill="#c4843a" top="#e2b36a" />
    <Voxel x={28} y={104} fill="#66788a" top="#9aabba" />
    <Voxel x={56} y={104} fill="#5c4030" top="#8a6248" />
    <Voxel x={84} y={104} fill="#5c4030" top="#8a6248" />
    <Voxel x={112} y={104} fill="#66788a" top="#9aabba" />
    <rect className="glow-win" x="62" y="82" width="14" height="12" fill="#ffd78a" />
    <rect className="glow-win" x="90" y="82" width="14" height="12" fill="#ffd78a" />
    <rect x="148" y="78" width="8" height="18" fill="#3a2a1c" />
    <rect className="glow-win" x="144" y="70" width="16" height="10" rx="2" fill="#ffb347" />
    <rect x="166" y="118" width="36" height="28" fill="#e0b06a" />
    <rect x="166" y="118" width="36" height="8" fill="#f0d7a4" />
    <path d="M184 122v20M170 132h28" stroke="#8a5a32" strokeWidth="2" />
  </svg>
);

export const ArenaArt = () => (
  <svg viewBox="0 0 220 180" aria-hidden="true">
    <rect x="24" y="36" width="172" height="96" rx="28" fill="#1d4d74" />
    <rect x="36" y="48" width="148" height="72" rx="20" fill="#d7f3ff" />
    <path d="M110 52v64" stroke="#f4fbff" strokeWidth="3" />
    <circle cx="110" cy="84" r="16" fill="none" stroke="#9fd6ef" strokeWidth="3" />
    <rect x="44" y="62" width="16" height="40" fill="none" stroke="#f7fbff" strokeWidth="3" />
    <rect x="160" y="62" width="16" height="40" fill="none" stroke="#f7fbff" strokeWidth="3" />
    <path d="M48 40v-16" stroke="#d7e4f2" strokeWidth="3" />
    <path d="M172 40v-16" stroke="#d7e4f2" strokeWidth="3" />
    <path d="M48 24h18l-9 12z" fill="#d64545" />
    <path d="M172 24h18l-9 12z" fill="#e6c15a" />
    <rect x="70" y="132" width="80" height="14" rx="4" fill="#16324f" />
    <circle cx="92" cy="124" r="8" fill="#f4fbff" />
    <circle cx="128" cy="124" r="8" fill="#222" />
  </svg>
);

export const SchoolArt = () => (
  <svg viewBox="0 0 220 180" aria-hidden="true">
    <polygon points="110,18 196,68 24,68" fill="#9a3030" />
    <rect x="36" y="68" width="148" height="82" fill="#e7eef8" />
    <rect x="92" y="18" width="36" height="28" fill="#f4f7fb" />
    <polygon points="92,18 128,18 110,6" fill="#9a3030" />
    <circle cx="110" cy="16" r="4" fill="#e6c15a" />
    <rect className="glow-win" x="50" y="82" width="26" height="22" fill="#ffb347" />
    <rect className="glow-win" x="97" y="82" width="26" height="22" fill="#ffd78a" />
    <rect className="glow-win" x="144" y="82" width="26" height="22" fill="#ffb347" />
    <rect x="96" y="112" width="28" height="38" fill="#6b3a22" />
    <circle cx="110" cy="108" r="10" fill="#1e6b45" />
    <path d="M110 100c6 6 6 12 0 16" stroke="#d64545" strokeWidth="2" fill="none" />
    <path d="M46 74h128" stroke="#2f9a62" strokeWidth="4" />
    <circle cx="62" cy="74" r="4" fill="#ffd78a" />
    <circle cx="92" cy="74" r="4" fill="#d64545" />
    <circle cx="128" cy="74" r="4" fill="#ffd78a" />
    <circle cx="158" cy="74" r="4" fill="#7ee7ff" />
  </svg>
);

export const SecretHouseArt = () => (
  <svg viewBox="0 0 220 180" aria-hidden="true">
    <polygon points="110,22 200,92 20,92" fill="#f7fbff" />
    <polygon points="110,34 184,92 36,92" fill="#c47b4a" />
    <rect x="48" y="92" width="124" height="62" fill="#a8683c" />
    <rect x="150" y="48" width="16" height="36" fill="#6b4226" />
    <circle className="glow-win" cx="78" cy="112" r="14" fill="#ffd78a" />
    <rect className="glow-win" x="118" y="100" width="28" height="24" fill="#ffb347" />
    <rect x="96" y="116" width="26" height="38" fill="#4d2e1e" />
    <circle cx="116" cy="136" r="2" fill="#e6c15a" />
    <path d="M168 44c8-16 4-18-2-8" stroke="#d5e4f8" strokeWidth="3" fill="none" />
  </svg>
);

export const TreeArt = () => (
  <svg viewBox="0 0 180 220" aria-hidden="true">
    <polygon points="90,8 150,78 30,78" fill="#1e6b45" />
    <polygon points="90,48 160,120 20,120" fill="#2f9a62" />
    <polygon points="90,90 170,168 10,168" fill="#187247" />
    <rect x="76" y="168" width="28" height="36" fill="#6b4226" />
    <polygon points="90,2 96,16 84,16" fill="#e6c15a" />
    <circle cx="70" cy="70" r="6" fill="#d64545" />
    <circle cx="112" cy="96" r="6" fill="#e6c15a" />
    <circle cx="78" cy="130" r="6" fill="#f4fbff" />
    <circle cx="120" cy="146" r="6" fill="#d64545" />
  </svg>
);

export const SnowmanArt = () => (
  <svg viewBox="0 0 100 140" aria-hidden="true">
    <circle cx="50" cy="108" r="26" fill="#f7fbff" />
    <circle cx="50" cy="70" r="20" fill="#f7fbff" />
    <circle cx="50" cy="40" r="16" fill="#f7fbff" />
    <circle cx="44" cy="38" r="2" fill="#1b2438" />
    <circle cx="56" cy="38" r="2" fill="#1b2438" />
    <polygon points="50,42 68,46 50,48" fill="#e07a2f" />
    <rect x="34" y="18" width="32" height="8" fill="#1b2438" />
    <rect x="40" y="6" width="20" height="14" fill="#1b2438" />
    <path d="M30 74h40" stroke="#d64545" strokeWidth="5" />
    <path d="M22 78l-14 10M78 78l14 8" stroke="#6b4226" strokeWidth="3" />
    <circle cx="50" cy="66" r="2" fill="#1b2438" />
    <circle cx="50" cy="78" r="2" fill="#1b2438" />
  </svg>
);

export const SledArt = () => (
  <svg viewBox="0 0 150 80" aria-hidden="true">
    <path d="M18 58c20 10 90 10 114-6" stroke="#e6c15a" strokeWidth="4" fill="none" />
    <path d="M28 50h96l-10 14H38z" fill="#d64545" />
    <rect x="48" y="28" width="22" height="18" fill="#2f9a62" />
    <rect x="74" y="24" width="26" height="22" fill="#e6c15a" />
    <path d="M61 24v22M87 24v22" stroke="#f7fbff" strokeWidth="3" />
  </svg>
);

export const GiftsArt = () => (
  <svg viewBox="0 0 140 90" aria-hidden="true">
    <rect x="8" y="36" width="40" height="36" fill="#d64545" />
    <rect x="24" y="36" width="8" height="36" fill="#f4e2a8" />
    <rect x="8" y="48" width="40" height="8" fill="#f4e2a8" />
    <rect x="52" y="24" width="46" height="48" fill="#1e6b45" />
    <rect x="70" y="24" width="8" height="48" fill="#e6c15a" />
    <rect x="52" y="42" width="46" height="8" fill="#e6c15a" />
    <rect x="102" y="44" width="28" height="28" fill="#e6c15a" />
    <rect x="112" y="44" width="6" height="28" fill="#d64545" />
  </svg>
);

export const LampArt = () => (
  <svg viewBox="0 0 50 120" aria-hidden="true">
    <rect x="22" y="36" width="6" height="70" fill="#2a241c" />
    <polygon points="8,36 42,36 34,8 16,8" fill="#2c3f66" />
    <ellipse className="glow-win" cx="25" cy="40" rx="16" ry="8" fill="#ffd78a" opacity="0.9" />
    <circle cx="25" cy="112" r="8" fill="#1b2438" />
  </svg>
);
