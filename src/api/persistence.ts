// Optional backend persistence. If VITE_BACKEND_URL is missing, no-ops are used.
import axios from 'axios'

const base = import.meta.env.VITE_BACKEND_URL as string | undefined

export async function persistLike(postId: number, count: number) {
  if (!base) return
  try {
    await axios.post(`${base}/likes`, { postId, count })
  } catch {
    // ignore network errors
  }
}

export type PersistedComment = {
  postId: number
  author: string
  body: string
  createdAt: number
}

export async function persistComment(comment: PersistedComment) {
  if (!base) return
  try {
    await axios.post(`${base}/comments`, comment)
  } catch {
    // ignore
  }
}
