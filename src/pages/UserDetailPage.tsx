import { useParams, Link } from 'react-router-dom'
import { useUser } from '../hooks/useUsers'
import { usePostsByUser } from '../hooks/usePosts'
import { PageHeader } from '../components/shared/PageHeader'
import { UserAvatar } from '../components/shared/UserAvatar'
import { EmptyState } from '../components/shared/EmptyState'
import { Spinner } from '../components/ui/Spinner'
import { Button } from '../components/ui/Button'
import { ROUTES } from '../constants/routes'
import { parseError } from '../utils/parseError'

export function UserDetailPage() {
  const { id } = useParams<{ id: string }>()
  const userId = Number(id)
  const { data: user, isLoading, error } = useUser(userId)
  const { data: posts } = usePostsByUser(userId)

  if (isLoading) return <Spinner />
  if (error) return <p className="text-red-600">{parseError(error)}</p>
  if (!user) return <EmptyState title="User not found" />

  return (
    <div>
      <PageHeader
        title={user.name}
        description={`@${user.username}`}
        actions={
          <Link to={ROUTES.USERS}>
            <Button variant="ghost">Back</Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="border rounded-lg p-4">
          <h2 className="font-semibold mb-3">Profile</h2>
          <UserAvatar name={user.name} email={user.email} size="lg" online />
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-gray-500">Phone</dt><dd>{user.phone}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-500">Website</dt><dd>{user.website}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-500">Company</dt><dd>{user.company.name}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-500">City</dt><dd>{user.address.city}</dd></div>
          </dl>
        </section>

        <section className="border rounded-lg p-4">
          <h2 className="font-semibold mb-3">Posts ({posts?.length ?? 0})</h2>
          {!posts ? (
            <Spinner size="sm" />
          ) : posts.length === 0 ? (
            <EmptyState title="No posts" />
          ) : (
            <ul className="space-y-2 max-h-96 overflow-y-auto">
              {posts.map((p) => (
                <li key={p.id} className="border-b pb-2">
                  <div className="font-medium text-sm">{p.title}</div>
                  <p className="text-xs text-gray-500 line-clamp-2">{p.body}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
