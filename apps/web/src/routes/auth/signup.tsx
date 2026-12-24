import { SignupForm } from '@/components/signup-form'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/auth/signup')({
  component: RouteComponent,
})

function RouteComponent() {
  return <main className="w-full max-w-sm flex flex-col gap-6">
    <SignupForm />
  </main>
}
