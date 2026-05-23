import { Avatar } from '../ui/Avatar'

interface UserAvatarProps {
  name: string
  email?: string
  online?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function UserAvatar({ name, email, online, size = 'md' }: UserAvatarProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <Avatar name={name} size={size} />
        {online !== undefined && (
          <span
            className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-white ${
              online ? 'bg-green-500' : 'bg-gray-400'
            }`}
          />
        )}
      </div>
      <div className="leading-tight">
        <div className="font-medium text-sm text-gray-900">{name}</div>
        {email && <div className="text-xs text-gray-500">{email}</div>}
      </div>
    </div>
  )
}
