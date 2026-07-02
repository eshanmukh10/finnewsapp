const dateFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

function formatPublishedAt(value) {
  if (!value) return 'Recently'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Recently'
  return dateFormatter.format(date)
}

export default function NewsCard({ article }) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-soft">
      <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
          {article.category || 'Markets'}
        </span>
        <span className="text-slate-400">•</span>
        <span className="text-slate-500">{article.source || 'Finance Desk'}</span>
        <span className="text-slate-400">•</span>
        <time className="text-slate-500" dateTime={article.published_at || undefined}>
          {formatPublishedAt(article.published_at)}
        </time>
      </div>

      <h2 className="text-xl font-bold leading-snug text-slate-950">
        {article.title}
      </h2>
      <p className="mt-3 line-clamp-4 text-sm leading-6 text-slate-600">
        {article.summary || 'No summary is available yet. Open the source article for the full update.'}
      </p>

      {article.url && (
        <a
          className="focus-ring mt-5 inline-flex rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          href={article.url}
          target="_blank"
          rel="noreferrer"
        >
          Read article
        </a>
      )}
    </article>
  )
}
