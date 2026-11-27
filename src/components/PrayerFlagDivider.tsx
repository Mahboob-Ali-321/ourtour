export function PrayerFlagDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`grid grid-cols-5 h-1 w-full ${className}`} aria-hidden="true">
      <div className="bg-prayer-blue" />
      <div className="bg-prayer-white" />
      <div className="bg-prayer-red" />
      <div className="bg-prayer-green" />
      <div className="bg-prayer-gold" />
    </div>
  );
}
