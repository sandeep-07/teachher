import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="text-center py-12">
      <h1 className="text-3xl font-semibold mb-2">404</h1>
      <p className="text-gray-600 mb-4">Page not found.</p>
      <Link to="/" className="text-blue-600 hover:underline">
        Go home
      </Link>
    </div>
  )
}
