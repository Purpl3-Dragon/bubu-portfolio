export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
}) {
  const wrapper = align === "center" ? "mb-12 text-center" : "mb-12";

  const desc =
    align === "center"
      ? "mx-auto mt-4 max-w-3xl text-base leading-8 text-slate-600 md:text-lg"
      : "mt-4 max-w-3xl text-base leading-8 text-slate-600 md:text-lg";

  return (
    <div className={wrapper}>
      {eyebrow && (
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-pink-500">
          {eyebrow}
        </p>
      )}

      <h2 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
        {title}
      </h2>

      {description && <p className={desc}>{description}</p>}
    </div>
  );
}
