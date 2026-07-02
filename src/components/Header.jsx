export default function Header() {
  return (
    <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-sm font-bold text-white shadow-soft">
              FN
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-950">FinNews</h1>
              <p className="text-sm font-medium text-slate-500">Your daily finance briefing</p>
            </div>
          </div>
        </div>
        <div className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-600">
          Markets, deals, policy, crypto
        </div>
      </div>
    </header>
  )
}
