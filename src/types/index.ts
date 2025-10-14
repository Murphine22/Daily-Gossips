export type Post = {
  userId: number
  id: number
  title: string
  body: string
}

export type User = {
  id: number
  name: string
  username: string
  email: string
  website?: string
  company?: { name: string }
}

export type Album = {
  userId: number
  id: number
  title: string
}

export type Photo = {
  albumId: number
  id: number
  title: string
  url: string
  thumbnailUrl: string
}
