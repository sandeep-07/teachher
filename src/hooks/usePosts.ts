import { useQuery } from '@tanstack/react-query'
import { postsService } from '../services/posts.service'
import { QUERY_KEYS } from '../constants/queryKeys'

export function usePosts() {
  return useQuery({
    queryKey: QUERY_KEYS.POSTS,
    queryFn: postsService.list,
  })
}

export function usePostsByUser(userId: number) {
  return useQuery({
    queryKey: QUERY_KEYS.POSTS_BY_USER(userId),
    queryFn: () => postsService.byUser(userId),
    enabled: Number.isFinite(userId),
  })
}
