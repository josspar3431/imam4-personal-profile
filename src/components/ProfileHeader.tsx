import type { ReactNode } from "react";

interface IconProps {
  size?: number;
  "aria-hidden"?: "true" | "false";
}

function IconBase({
  size = 14,
  children,
  ...props
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

function GraduationCap(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m3 10 9-5 9 5-9 5-9-5Z" />
      <path d="M7 12v5c2.5 2 7.5 2 10 0v-5" />
    </IconBase>
  );
}

function MapPin(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </IconBase>
  );
}

function Sparkles(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m12 3-1.2 3.8A5 5 0 0 1 7.8 10L4 11l3.8 1.2a5 5 0 0 1 3 3L12 19l1.2-3.8a5 5 0 0 1 3-3L20 11l-3.8-1.2a5 5 0 0 1-3-3L12 3Z" />
    </IconBase>
  );
}

function CircleDot(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

interface StatItem {
  value: string;
  label: string;
}

interface ProfileHeaderProps {
  name: string;
  role: string;
  location: string;
  status: string;
  summary: string;
  highlights: string[];
  stats: StatItem[];
}

export function ProfileHeader({
  name,
  role,
  location,
  status,
  summary,
  highlights,
  stats,
}: ProfileHeaderProps) {
  return (
    <header className="hero-card">
      <div className="hero-top">
        <div className="hero-badges">
          <span className="pill">
            <Sparkles size={14} aria-hidden="true" />
            {role}
          </span>
          <span className="status-pill">
            <CircleDot size={13} aria-hidden="true" />
            {status}
          </span>
        </div>
        <span className="location">
          <MapPin size={15} aria-hidden="true" />
          {location}
        </span>
      </div>

      <div className="hero-main">
        <div className="avatar" aria-hidden="true">
          MI
        </div>
        <div>
          <h1>{name}</h1>
          <p className="summary">{summary}</p>
        </div>
      </div>

      <div className="chips" aria-label="Sorotan">
        {highlights.map((item) => (
          <span className="chip" key={item}>
            <GraduationCap size={14} aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>

      <div className="stats-grid" aria-label="Ringkasan angka">
        {stats.map((stat) => (
          <div className="stat-box" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </header>
  );
}