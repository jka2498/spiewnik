import { Link, Outlet } from 'react-router-dom'
import { Music2 } from 'lucide-react'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900">
      <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-3xl px-4 py-3 flex items-center gap-2">
          <Link
            to="/"
            className="flex items-center gap-2 font-semibold tracking-tight text-stone-900 hover:text-stone-700"
          >
            <Music2 className="h-5 w-5" aria-hidden />
            <span>Śpiewnik</span>
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}
