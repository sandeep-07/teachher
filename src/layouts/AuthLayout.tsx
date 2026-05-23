import { Outlet } from 'react-router-dom'
import { APP_NAME } from '../constants/app'

export function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
      <div className="mb-6 text-xl font-semibold">{APP_NAME}</div>
      <div className="w-full max-w-sm bg-white border rounded-lg shadow-sm p-6">
        <Outlet />
      </div>
    </div>
  )
}
