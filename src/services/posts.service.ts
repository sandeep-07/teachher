import { client } from './client'
import type { CreatePostDTO, Post } from '../types/post.types'

export const postsService = {
  list: () => client.get<Post[]>('/posts'),
  byUser: (userId: number) => client.get<Post[]>(`/posts?userId=${userId}`),
  getById: (id: number) => client.get<Post>(`/posts/${id}`),
  create: (dto: CreatePostDTO) => client.post<Post>('/posts', dto),
  remove: (id: number) => client.delete<void>(`/posts/${id}`),
}
