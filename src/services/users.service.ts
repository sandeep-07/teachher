import { client } from './client'
import type { CreateUserDTO, User } from '../types/user.types'

export const usersService = {
  list: () => client.get<User[]>('/users'),
  getById: (id: number) => client.get<User>(`/users/${id}`),
  create: (dto: CreateUserDTO) => client.post<User>('/users', dto),
  update: (id: number, dto: Partial<User>) => client.patch<User>(`/users/${id}`, dto),
  remove: (id: number) => client.delete<void>(`/users/${id}`),
}
