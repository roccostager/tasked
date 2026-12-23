import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected/_layout')({
    component: RouteComponent,
})

import { SidebarProvider } from '@tasked/ui/components/ui/sidebar'
import { WebSidebar } from '@/components/web-sidebar'
import { WebTopbar } from '@/components/web-topbar'

function RouteComponent() {
    return <SidebarProvider>
        <WebSidebar />
        <div className="size-full min-h-svh">
            <WebTopbar />
            <Outlet />
        </div>
    </SidebarProvider>
}
