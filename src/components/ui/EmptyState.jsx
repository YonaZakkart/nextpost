export default function EmptyState({ title, description, action }) {
  return (
    <div className="mt-8 grid place-items-center rounded-2xl border border-dashed border-line bg-surface/40 px-6 py-14 text-center">
      <span
        aria-hidden="true"
        className="grid size-12 place-items-center rounded-full border border-line bg-surface-2 text-muted"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className="size-5"
        >
          <circle cx="11" cy="11" r="6" />
          <path d="m20 20-3.2-3.2" />
        </svg>
      </span>
      <h2 className="mt-4 font-display text-xl tracking-tight">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
