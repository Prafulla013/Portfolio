const SPARKS: [number, number, number, number][] = [[-8, 10, 9, 1.2], [104, 6, 8, 1.5], [108, 86, 10, 1.8], [-6, 78, 7, 1.35]];

export default function Logo({ size = 54 }: { size?: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="lg relative block shrink-0" style={{ width: size * 0.78, height: size, marginRight: 4 }}>
        <span role="img" aria-label="Prafulla Shrestha logo" className="lg-mark absolute inset-0" />
        {SPARKS.map(([x, y, s, d], i) => (
          <span key={i} className="lg-star" style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, animationDelay: `${d}s` }} />
        ))}
      </span>
      <span className="hidden text-sm tracking-wide text-gold sm:block">Prafulla Shrestha</span>
    </div>
  );
}
