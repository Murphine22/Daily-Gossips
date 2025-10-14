export function postImageUrl(postId: number, width = 800, height = 500) {
  // Use Picsum with a seeded URL so image stays consistent per post id
  return `https://picsum.photos/seed/post-${postId}/${width}/${height}`
}
