type PageHeroProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  variant?: "light" | "dark";
};

export default function PageHero({
  eyebrow,
  title,
  description,
  variant = "light",
}: PageHeroProps) {
  if (variant === "dark") {
    return (
      <section className="relative overflow-hidden bg-kerigma-blueDark text-white">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-kerigma-blue/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-kerigma-red/30 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-12 pb-12 md:pt-20 md:pb-16 text-center">
          {eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]">
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-kerigma-red opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-kerigma-red" />
              </span>
              {eyebrow}
            </span>
          )}
          <h1 className="mt-4 text-3xl md:text-5xl font-semibold leading-[1.1]">
            {title}
          </h1>
          {description && (
            <p className="mt-3 text-lg text-white/80 max-w-2xl mx-auto">
              {description}
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-hero-gradient">
      <div className="absolute inset-0 kerigma-bg-grid opacity-50" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-12 pb-12 md:pt-20 md:pb-16 text-center">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 rounded-full border border-kerigma-skyDark bg-white/70 px-3 py-1 text-[11px] font-semibold text-kerigma-blueDark uppercase tracking-[0.18em]">
            <span className="h-1.5 w-1.5 rounded-full bg-kerigma-red" />
            {eyebrow}
          </span>
        )}
        <h1 className="mt-4 text-3xl md:text-5xl font-semibold leading-[1.1] text-kerigma-ink">
          {title}
        </h1>
        {description && (
          <p className="mt-3 text-lg text-kerigma-muted max-w-2xl mx-auto">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
