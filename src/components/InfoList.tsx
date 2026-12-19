export interface InfoItem {
  label: string;
  value: string;
  meta?: string;
  level?: number;
  tags?: string[];
}

interface InfoListProps {
  items: InfoItem[];
  variant?: "cards" | "timeline";
}

export function InfoList({ items, variant = "cards" }: InfoListProps) {
  return (
    <ul className={`info-list info-list--${variant}`}>
      {items.map((item) => {
        const clampedLevel =
          typeof item.level === "number"
            ? Math.max(0, Math.min(100, item.level))
            : undefined;

        return (
          <li className="info-item" key={`${item.label}-${item.value}`}>
            <div className="info-item__top">
              <span className="info-label">{item.label}</span>
              {item.meta && <span className="info-meta">{item.meta}</span>}
            </div>
            <p className="info-value">{item.value}</p>

            {typeof clampedLevel === "number" && (
              <div className="progress-wrap" aria-label={`Tingkat ${item.label}`}>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${clampedLevel}%` }}
                  />
                </div>
                <span className="progress-num">{clampedLevel}%</span>
              </div>
            )}

            {item.tags && item.tags.length > 0 && (
              <div className="tag-row">
                {item.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}