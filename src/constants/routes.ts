export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  USERS: '/users',
  USER_DETAIL: (id: number | string) => `/users/${id}`,
  POSTS: '/posts',
  SETTINGS: '/settings',
  LOGIN: '/login',
} as const
