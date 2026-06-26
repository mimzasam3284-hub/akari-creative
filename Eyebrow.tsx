export default function Eyebrow({
  jp,
  en,
  light = false,
}: {
  jp: string;
  en: string;
  light?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`font-display text-sm tracking-widest2 ${
          light ? "text-ember-deep" : "text-ember-light"
        }`}
      >
        {en}
      </span>
      <span className={`h-px w-12 ${light ? "bg-ember-deep/40" : "bg-ember-glow/40"}`} />
      <span className={`font-body text-xs tracking-widest ${light ? "text-ink/60" : "text-cream/60"}`}>
        {jp}
      </span>
    </div>
  );
}
