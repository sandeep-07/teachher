import { cn } from '../../utils/cn'

interface AvatarProps {
  name: string
  src?: string | null
  size?: 'sm' | 'md' | 'lg'
}

function initials(name: string) {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function Avatar({ name, src, size = 'md' }: AvatarProps) {
  const sizeClasses = cn(
    'inline-flex items-center justify-center rounded-full bg-gray-300 text-gray-700 font-medium overflow-hidden',
    size === 'sm' && 'w-8 h-8 text-xs',
    size === 'md' && 'w-10 h-10 text-sm',
    size === 'lg' && 'w-14 h-14 text-base',
  )

  if (src) {
    return <img src={src} alt={name} className={sizeClasses} />
  }
  return <span className={sizeClasses}>{initials(name)}</span>
}
