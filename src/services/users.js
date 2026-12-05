import { api } from './api.js'

export async function getUsers({ signal } = {}) {
  const { data } = await api.get('/users', { signal })
  return data
}

export async function getUser(userId, { signal } = {}) {
  const { data } = await api.get(`/users/${userId}`, { signal })
  return data
}
