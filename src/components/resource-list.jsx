export default function ResourceList({ items }) {
  if (!items?.length) {
    return null;
  }

  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-2">
      {items.map((item) => {
        const {
          title,
          description,
          note,
          url = "#",
          external = true,
        } = item;

        const isPlaceholder = url === "#";
        const target = external && !isPlaceholder ? "_blank" : undefined;
        const rel = external && !isPlaceholder ? "noreferrer" : undefined;

        return (
          <li key={title}>
            <a
              href={url}
              target={target}
              rel={rel}
              className={`group block rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-emerald-200 hover:bg-emerald-50 ${
                isPlaceholder ? "opacity-80" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-base font-semibold text-slate-800">
                  {title}
                </p>
                <span className="text-sm font-semibold text-slate-400 transition-transform group-hover:translate-x-1">
                  {"->"}
                </span>
              </div>
              {description ? (
                <p className="mt-2 text-sm text-slate-600">{description}</p>
              ) : null}
              {note ? (
                <p className="mt-3 text-xs uppercase tracking-wide text-slate-400">
                  {note}
                </p>
              ) : null}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
