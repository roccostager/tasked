import { createFileRoute } from '@tanstack/react-router'
import { TaskPage } from '@/components/task-page'

export const Route = createFileRoute('/_protected/_layout/inbox')({
  component: RouteComponent,
})

function RouteComponent() {

  return <main className="flex flex-col items-center p-3">
    <div className="w-full max-w-200">
      <h1 className="text-xl">Inbox</h1>
      <TaskPage scope="inbox" />
    </div>
  </main>
}
