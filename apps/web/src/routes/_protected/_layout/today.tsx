import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected/_layout/today')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_layout/today"!</div>
}
