/**
 * SectionTitle Component
 * Reusable cute heading with category pill, title, subtitle and paw accent
 */
export default function SectionTitle({
  tag,
  title,
  subtitle,
  align = 'center',
  className = ''
}) {
  return (
    <div className={`section-header ${align === 'left' ? 'text-left' : ''} ${className}`}>
      {tag && (
        <div className="section-tag">
          <span>🐾</span>
          <span>{tag}</span>
        </div>
      )}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
