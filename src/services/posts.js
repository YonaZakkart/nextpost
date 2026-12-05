import { api } from './api.js'

export async function getPosts({ userId, signal } = {}) {
  const { data } = await api.get('/posts', {
    signal,
    params: userId === undefined ? undefined : { userId },
  })
  return data
}

export async function createPost({ title, body, userId }, { signal } = {}) {
  const { data } = await api.post('/posts', { title, body, userId }, { signal })
  return data
}

export async function updatePost(postId, { title, body }, { signal } = {}) {
  const { data } = await api.put(`/posts/${postId}`, { title, body }, { signal })
  return data
}

export async function deletePost(postId, { signal } = {}) {
  await api.delete(`/posts/${postId}`, { signal })
}
