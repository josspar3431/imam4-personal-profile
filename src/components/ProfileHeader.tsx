import { GraduationCap, MapPin, Sparkles, CircleDot } from "lucide-react";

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