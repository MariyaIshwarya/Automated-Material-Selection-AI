import { createRootRoute, Outlet } from '@tanstack/react-router'

const RootComponent = () => (
  <div className="min-h-screen bg-background">
    <Outlet />
  </div>
)

const RootErrorComponent = ({ error }: { error: Error }) => {
  console.error('Root route error:', error)
  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50">
      <div className="text-center p-8">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Application Error</h1>
        <p className="text-red-700 mb-4">Something went wrong. Please refresh the page.</p>
        <button 
          onClick={() => window.location.reload()} 
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Refresh Page
        </button>
      </div>
    </div>
  )
}

export const Route = createRootRoute({
  component: RootComponent,
  errorComponent: RootErrorComponent,
  beforeLoad: () => {
    // Basic security check
    if (typeof window !== 'undefined' && window.location.protocol !== 'https:' && window.location.hostname !== 'localhost') {
      console.warn('Application should be served over HTTPS in production')
    }
  },
})