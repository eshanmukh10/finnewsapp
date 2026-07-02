export default function SearchBar({ value, onChange }) {
  return (
    <label className="block">
      <span className="sr-only">Search headlines and summaries</span>
      <input
        className="focus-ring w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-sm placeholder:text-slate-400"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search headlines, summaries, sources..."
      />
    </label>
  )
}
