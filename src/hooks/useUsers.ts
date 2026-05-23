import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { usersService } from '../services/users.service'
import { QUERY_KEYS } from '../constants/queryKeys'
import type { CreateUserDTO } from '../types/user.types'

export function useUsers() {
  return useQuery({
    queryKey: QUERY_KEYS.USERS,
    queryFn: usersService.list,
  })
}

export function useUser(id: number) {
  return useQuery({
    queryKey: QUERY_KEYS.USER(id),
    queryFn: () => usersService.getById(id),
    enabled: Number.isFinite(id),
  })
}

export function useCreateUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (dto: CreateUserDTO) => usersService.create(dto),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.USERS }),
  })
}

export function useDeleteUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => usersService.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.USERS }),
  })
}
