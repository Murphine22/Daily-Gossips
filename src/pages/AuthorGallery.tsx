import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getAlbumsByUserId, getPhotosByAlbumId, getUserById } from '@/api/posts'
import { Album, Photo, User } from '@/types'

export default function AuthorGallery() {
  const { id } = useParams()
  const userId = Number(id)
  const [user, setUser] = useState<User | null>(null)
  const [albums, setAlbums] = useState<Album[]>([])
  const [photos, setPhotos] = useState<Record<number, Photo[]>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    if (!userId) return
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const u = await getUserById(userId)
        if (cancelled) return
        setUser(u)
        const a = await getAlbumsByUserId(userId)
        if (cancelled) return
        setAlbums(a)
        const photoMap: Record<number, Photo[]> = {}
        for (const alb of a.slice(0, 6)) {
          const ph = await getPhotosByAlbumId(alb.id, 6)
          if (cancelled) return
          photoMap[alb.id] = ph
        }
        if (!cancelled) setPhotos(photoMap)
      } catch (e) {
        if (!cancelled) setError('Failed to load author gallery.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [userId])

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">{user ? `${user.name}'s Gallery` : 'Author Gallery'}</h1>
        <Link to="/" className="text-brand-700 hover:underline">← Back to Home</Link>
      </header>

      {error && <div className="text-red-600 bg-red-50 border border-red-200 p-3 rounded">{error}</div>}
      {loading && <div className="text-sm text-gray-600">Loading…</div>}

      {!loading && user && (
        <div className="text-sm text-gray-700">
          <span className="font-medium">{user.company?.name ?? 'Independent'}</span>
          {user.website && (
            <>
              {' • '}
              <a className="text-brand-700 hover:underline" href={`https://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a>
            </>
          )}
        </div>
      )}

      {!loading && albums.length > 0 && (
        <div className="space-y-6">
          {albums.slice(0, 6).map((alb) => (
            <section key={alb.id} className="space-y-3">
              <h2 className="text-lg font-semibold">{alb.title}</h2>
              <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                {(photos[alb.id] ?? []).map((p) => (
                  <li key={p.id} className="rounded overflow-hidden border bg-white">
                    <img src={p.thumbnailUrl} alt={p.title} className="w-full h-24 object-cover" loading="lazy" />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      {!loading && albums.length === 0 && !error && (
        <div className="text-sm text-gray-600">No albums available.</div>
      )}
    </div>
  )
}
