type BrandLogoProps = {
  compact?: boolean;
  inverted?: boolean;
};

const BrandLogo = ({ compact = false, inverted = false }: BrandLogoProps) => {
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative size-9 rounded-xl bg-ink shadow-lg shadow-primary/30 ring-1 ring-white/10">
        <svg viewBox="0 0 36 36" className="size-9" aria-hidden="true">
          <defs>
            <linearGradient id="stellar-mark" x1="6" x2="30" y1="4" y2="32">
              <stop stopColor="#8B7CFF" />
              <stop offset="0.55" stopColor="#6C5CE7" />
              <stop offset="1" stopColor="#14B8A6" />
            </linearGradient>
          </defs>
          <path
            d="M18 6.3c4.9 0 8.9 2.8 8.9 6.2s-4 6.2-8.9 6.2-8.9-2.8-8.9-6.2 4-6.2 8.9-6.2Z"
            fill="none"
            stroke="url(#stellar-mark)"
            strokeWidth="2.4"
            transform="rotate(-28 18 18)"
          />
          <path
            d="M18 9.4l2 5.1 5.4.4-4.2 3.5 1.3 5.3-4.5-2.9-4.6 2.9 1.4-5.3-4.2-3.5 5.4-.4 2-5.1Z"
            fill="url(#stellar-mark)"
          />
          <circle cx="27.5" cy="11.3" r="2.4" fill="#14B8A6" />
        </svg>
      </div>

      {!compact && (
        <div>
          <p className={`text-lg font-extrabold leading-none ${inverted ? "text-white" : "text-ink dark:text-white"}`}>
            StellarOps
          </p>
          <p className={`text-[10px] font-bold uppercase ${inverted ? "text-white/60" : "text-ink/45 dark:text-white/45"}`}>
            Mission control
          </p>
        </div>
      )}
    </div>
  );
};

export default BrandLogo;
