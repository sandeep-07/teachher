import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { UserRole } from '../types/user.types'

interface AuthUser {
  id: number
  name: string
  email: string
  role: UserRole
}

interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (email, _password) => {
        await new Promise((r) => setTimeout(r, 400))
        set({
          user: {
            id: 1,
            name: email.split('@')[0] || 'User',
            email,
            role: 'admin',
          },
          isAuthenticated: true,
        })
      },
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: 'auth' },
  ),
)
