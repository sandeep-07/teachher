import { Link, useNavigate } from 'react-router-dom'
import { UserAvatar } from '../../shared/UserAvatar'
import { Button } from '../../ui/Button'
import { useAuthStore } from '../../../store/auth.store'
import { APP_NAME } from '../../../constants/app'
import { ROUTES } from '../../../constants/routes'

export function Navbar() {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    navigate(ROUTES.LOGIN, { replace: true })
  }

  return (
    <header className="flex items-center justify-between px-6 py-3 border-b bg-white">
      <Link to="/" className="font-semibold text-lg">
        {APP_NAME}
      </Link>
      <div className="flex items-center gap-4">
        {user && <UserAvatar name={user.name} email={user.email} online size="sm" />}
        <Button variant="ghost" size="sm" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </header>
  )
}
