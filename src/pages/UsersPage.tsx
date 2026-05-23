import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDeleteUser, useUsers } from '../hooks/useUsers'
import { PageHeader } from '../components/shared/PageHeader'
import { SearchInput } from '../components/shared/SearchInput'
import { DataTable, type Column } from '../components/shared/DataTable'
import { UserAvatar } from '../components/shared/UserAvatar'
import { EmptyState } from '../components/shared/EmptyState'
import { ConfirmDialog } from '../components/shared/ConfirmDialog'
import { Spinner } from '../components/ui/Spinner'
import { Button } from '../components/ui/Button'
import { ROUTES } from '../constants/routes'
import { parseError } from '../utils/parseError'
import type { User } from '../types/user.types'

export function UsersPage() {
  const navigate = useNavigate()
  const { data, isLoading, error } = useUsers()
  const deleteUser = useDeleteUser()
  const [search, setSearch] = useState('')
  const [pendingDelete, setPendingDelete] = useState<User | null>(null)

  const filtered = useMemo(() => {
    if (!data) return []
    const q = search.toLowerCase()
    return data.filter(
      (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q),
    )
  }, [data, search])

  const columns: Column<User>[] = [
    {
      key: 'user',
      header: 'User',
      render: (u) => <UserAvatar name={u.name} email={u.email} online={u.id % 2 === 0} />,
    },
    { key: 'company', header: 'Company', render: (u) => u.company.name },
    { key: 'city', header: 'City', render: (u) => u.address.city },
    {
      key: 'actions',
      header: '',
      className: 'text-right',
      render: (u) => (
        <Button
          variant="destructive"
          size="sm"
          onClick={() => setPendingDelete(u)}
        >
          Delete
        </Button>
      ),
    },
  ]

  return (
    <div>
      <PageHeader
        title="Users"
        description="Manage application users"
        actions={<Button>Invite user</Button>}
      />

      <div className="mb-4 max-w-sm">
        <SearchInput placeholder="Search users..." onChange={setSearch} />
      </div>

      {isLoading && <Spinner />}
      {error && <p className="text-red-600">{parseError(error)}</p>}

      {data && filtered.length === 0 ? (
        <EmptyState title="No users found" description="Try a different search term." />
      ) : (
        data && (
          <DataTable
            data={filtered}
            columns={columns}
            rowKey={(u) => u.id}
            onRowClick={(u) => navigate(ROUTES.USER_DETAIL(u.id))}
          />
        )
      )}

      <ConfirmDialog
        open={pendingDelete !== null}
        title="Delete user?"
        message={`Are you sure you want to delete ${pendingDelete?.name}? This cannot be undone.`}
        destructive
        confirmLabel="Delete"
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) deleteUser.mutate(pendingDelete.id)
          setPendingDelete(null)
        }}
      />
    </div>
  )
}
