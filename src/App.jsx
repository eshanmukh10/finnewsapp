import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import NewsCard from './components/NewsCard.jsx'
import CategoryFilter from './components/CategoryFilter.jsx'
import SearchBar from './components/SearchBar.jsx'
import { isSupabaseConfigured, supabase } from './lib/supabaseClient.js'

const fallbackCategories = ['All', 'Markets', 'Stocks', 'Crypto', 'Economy', 'M&A']

export default function App() {
  const [articles, setArticles] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadArticles() {
      setLoading(true)
      setError('')

      if (!isSupabaseConfigured || !supabase) {
        if (!ignore) {
          setArticles([])
          setError('Supabase environment variables are missing. Add them in Cloudflare Pages to load articles.')
          setLoading(false)
        }
        return
      }

      const { data, error: fetchError } = await supabase
        .from('articles')
        .select('id,title,summary,source,url,published_at,category')
        .order('published_at', { ascending: false })

      if (ignore) return

      if (fetchError) {
        setError(fetchError.message)
        setArticles([])
      } else {
        setArticles(data || [])
      }

      setLoading(false)
    }

    loadArticles()

    return () => {
      ignore = true
    }
  }, [])

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(articles.map((article) => article.category).filter(Boolean)),
    )
    return ['All', ...uniqueCategories.filter((category) => category !== 'All')]
      .concat(fallbackCategories.filter((category) => category !== 'All' && !uniqueCategories.includes(category)))
  }, [articles])

  const filteredArticles = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    return articles.filter((article) => {
      const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory
      const searchableText = `${article.title || ''} ${article.summary || ''} ${article.source || ''}`.toLowerCase()
      const matchesSearch = !normalizedSearch || searchableText.includes(normalizedSearch)
      return matchesCategory && matchesSearch
    })
  }, [articles, searchTerm, selectedCategory])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">
                Today&apos;s market-moving briefing
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Scan the latest finance headlines, filter by market theme, and open the source article when you need the full context.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-950 px-5 py-4 text-white">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-300">Articles loaded</p>
              <p className="text-3xl font-bold">{articles.length}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_320px] lg:items-start">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onChange={setSelectedCategory}
            />
            <SearchBar value={searchTerm} onChange={setSearchTerm} />
          </div>
        </section>

        {loading && (
          <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white text-center">
            <div className="h-11 w-11 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
            <p className="mt-4 text-sm font-semibold text-slate-600">Loading your finance briefing...</p>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-900">
            <h3 className="text-lg font-bold">Unable to load articles</h3>
            <p className="mt-2 text-sm leading-6">{error}</p>
          </div>
        )}

        {!loading && !error && filteredArticles.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <h3 className="text-xl font-bold text-slate-950">No articles found</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
              Try clearing the search box or selecting a different category. Fresh market coverage should appear here when the Supabase `articles` table has matching rows.
            </p>
          </div>
        )}

        {!loading && !error && filteredArticles.length > 0 && (
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredArticles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </section>
        )}
      </main>
    </div>
  )
}
