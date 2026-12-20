import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_layout')({
    component: RouteComponent,
})

import { SidebarProvider, SidebarTrigger } from '@tasked/ui/components/ui/sidebar'
import { WebSidebar } from '@/components/web-sidebar'

function RouteComponent() {
    return <SidebarProvider>
        <WebSidebar />
        <SidebarTrigger />
        <div>
            <Outlet />
        </div>
    </SidebarProvider>
}
