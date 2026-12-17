export default function SectionHeading({ eyebrow, title, copy, dark = false }) {
  return (
    <div className="reveal mx-auto max-w-3xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">{eyebrow}</p>
      <h2
        className={`mt-4 font-display text-4xl font-bold leading-tight md:text-5xl ${
          dark ? 'text-cream' : 'text-charcoal'
        }`}
      >
        {title}
      </h2>
      <div className="mx-auto mt-6 h-px w-24 bg-gold" aria-hidden="true" />
      {copy ? (
        <p className={`mt-6 text-lg leading-relaxed ${dark ? 'text-cream/75' : 'text-charcoal/70'}`}>
          {copy}
        </p>
      ) : null}
    </div>
  );
}
