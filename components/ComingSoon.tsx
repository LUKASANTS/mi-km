import Link from "next/link";

export default function ComingSoon({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-kerigma-skyDark bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-kerigma-blueDark">
        <span className="h-1.5 w-1.5 rounded-full bg-kerigma-red" />
        {eyebrow}
      </span>
      <h1 className="mt-5 text-4xl md:text-5xl font-semibold text-kerigma-ink">
        {title}
      </h1>
      <p className="mt-4 text-lg text-kerigma-muted">{description}</p>
      <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-kerigma-sky px-5 py-2 text-sm font-semibold text-kerigma-blueDark">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        Em breve
      </p>
      <div className="mt-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-kerigma-blueDark hover:text-kerigma-blue"
        >
          ← Voltar para o início
        </Link>
      </div>
    </section>
  );
}
