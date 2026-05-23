import { useUsers } from '../hooks/useUsers'
import { usePosts } from '../hooks/usePosts'
import { PageHeader } from '../components/shared/PageHeader'
import { Spinner } from '../components/ui/Spinner'
import { useAuthStore } from '../store/auth.store'

function StatCard({ label, value, loading }: { label: string; value: number; loading: boolean }) {
  return (
    <div className="border rounded-lg p-4 bg-white">
      <div className="text-xs text-gray-500 uppercase tracking-wider">{label}</div>
      <div className="text-2xl font-semibold mt-1">{loading ? <Spinner size="sm" /> : value}</div>
    </div>
  )
}

export function DashboardPage() {
  const user = useAuthStore((s) => s.user)
  const { data: users, isLoading: lu } = useUsers()
  const { data: posts, isLoading: lp } = usePosts()

  return (
    <div>
      <PageHeader
        title={`Welcome, ${user?.name ?? 'Guest'}`}
        description="Overview of your application"
      />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Users" value={users?.length ?? 0} loading={lu} />
        <StatCard label="Posts" value={posts?.length ?? 0} loading={lp} />
        <StatCard label="Your role" value={user?.role === 'admin' ? 1 : 0} loading={false} />
      </div>
    </div>
  )
}
