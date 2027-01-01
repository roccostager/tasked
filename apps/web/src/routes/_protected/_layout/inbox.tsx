import { instance } from '@/lib/axios-instance'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { TaskPage } from '@/components/task-page'

export const Route = createFileRoute('/_protected/_layout/inbox')({
  component: RouteComponent,
})

function RouteComponent() {

  const { isPending, error, data } = useQuery({
    queryKey: ["inboxTodos"],
    queryFn: async () => {
      const response = await instance.get(`${import.meta.env.VITE_API_URL}/tasks/inbox`);
      return response.data;
    },
  });

  if (isPending) return <div>Loading...</div>;
  if (error) return <div>Error...</div>;

  return <main className="flex flex-col items-center p-3">
    <div className="w-full max-w-200">
      <h1 className="text-xl">Inbox</h1>
      <TaskPage />
    </div>
  </main>
}
