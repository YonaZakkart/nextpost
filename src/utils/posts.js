export const PERSISTED_MAX_ID = 100

export function isLocalPost(post) {
  return post.id > PERSISTED_MAX_ID
}
