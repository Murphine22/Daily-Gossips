import { api } from './client'
import { Post, User, Album, Photo } from '@/types'

export async function getPosts(): Promise<Post[]> {
  const { data } = await api.get<Post[]>('/posts')
  return data
}

export async function getPostsPage(page = 1, limit = 12): Promise<Post[]> {
  const { data } = await api.get<Post[]>(`/posts`, {
    params: { _page: page, _limit: limit },
  })
  return data
}

export async function getPostById(id: number): Promise<Post> {
  const { data } = await api.get<Post>(`/posts/${id}`)
  return data
}

export async function getUserById(id: number): Promise<User> {
  const { data } = await api.get<User>(`/users/${id}`)
  return data
}

export async function getCommentsByPostId(postId: number): Promise<Array<{ id: number; name: string; email: string; body: string }>> {
  const { data } = await api.get(`/comments`, { params: { postId } })
  return data
}

export async function getPostsByUserId(userId: number): Promise<Post[]> {
  const { data } = await api.get<Post[]>(`/posts`, { params: { userId } })
  return data
}

export async function getAlbumsByUserId(userId: number): Promise<Album[]> {
  const { data } = await api.get<Album[]>(`/albums`, { params: { userId } })
  return data
}

export async function getPhotosByAlbumId(albumId: number, limit = 12): Promise<Photo[]> {
  const { data } = await api.get<Photo[]>(`/photos`, { params: { albumId, _limit: limit } })
  return data
}
