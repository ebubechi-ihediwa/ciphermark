export default function PageHero({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <section className="crypto-page-bg pt-20 pb-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="crypto-label mb-4">{eyebrow}</p>
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">{title}</h1>
        {body && <p className="text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto">{body}</p>}
      </div>
    </section>
  );
}
