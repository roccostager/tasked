import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/auth')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div className="size-full min-h-svh flex flex-col items-center justify-center gap-4">
    <Outlet />
  </div>
}
