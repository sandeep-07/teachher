import { Badge } from '../ui/Badge'

export type Status = 'active' | 'pending' | 'failed' | 'inactive'

const variantMap = {
  active: 'success',
  pending: 'warning',
  failed: 'danger',
  inactive: 'neutral',
} as const

export function StatusBadge({ status }: { status: Status }) {
  return <Badge variant={variantMap[status]}>{status}</Badge>
}
