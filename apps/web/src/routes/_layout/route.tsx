import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_layout')({
    component: RouteComponent,
})

function RouteComponent() {
    return <div>
        <p>Hello "/_layout"!</p>
        <Outlet />
    </div>
}
