export const QUERY_KEYS = {
  USERS: ['users'] as const,
  USER: (id: number) => ['users', id] as const,
  POSTS: ['posts'] as const,
  POST: (id: number) => ['posts', id] as const,
  POSTS_BY_USER: (userId: number) => ['posts', 'user', userId] as const,
}
