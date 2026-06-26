export default function FlameDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`} aria-hidden="true">
      <span className="h-px w-10 bg-ember-glow/40" />
      <span className="mx-3 h-1.5 w-1.5 rotate-45 animate-flicker bg-ember-light shadow-[0_0_12px_3px_rgba(255,176,102,0.6)]" />
      <span className="h-px w-10 bg-ember-glow/40" />
    </div>
  );
}
