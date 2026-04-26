import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function DetailPage() {
  const { slug } = useParams<{ slug: string }>()
  return (
    <section>
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-sm text-stone-600 hover:text-stone-900"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Wróć
      </Link>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight">Szczegóły piosenki</h1>
      <p className="mt-2 text-stone-600">
        Song detail — coming in Phase 3. Slug: <code className="rounded bg-stone-200 px-1 py-0.5 text-stone-800">{slug}</code>
      </p>
    </section>
  )
}
