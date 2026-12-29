export default function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="reveal text-center">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
        {label}
      </p>
      <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-neutral-300">
        {description}
      </p>
    </div>
  );
}
