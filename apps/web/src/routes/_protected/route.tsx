import { authClient } from '@/lib/auth'
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

export const Route = createFileRoute('/_protected')({
  component: RouteComponent,
  beforeLoad: async ({ location }) => {
    const { data: session, error } = await authClient.getSession();
    if (error) throw error;  // Server error (not necessarily logged out)

    if (!session) {
      throw redirect({ to: "/auth/login", search: { redirect: location.href } });
    }

    return { session };  // Add session to route context
  }
})

const queryClient = new QueryClient();

function RouteComponent() {
  return <QueryClientProvider client={queryClient}>
    <Outlet />
  </QueryClientProvider>
}
