import { LoginForm } from '@/components/login-form'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/auth/login')({
  component: RouteComponent,
})

function RouteComponent() {
  return <main className="w-full max-w-sm flex flex-col gap-6">
    <LoginForm />
  </main>
}
