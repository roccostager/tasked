import { SidebarTrigger } from "@tasked/ui/components/ui/sidebar"
import { Breadcrumb, BreadcrumbList, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@tasked/ui/components/ui/breadcrumb"

function WebTopbar() {
    return <div className="w-full h-10 p-1 flex items-center gap-1">
        <SidebarTrigger />
        <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbLink>Seshly</BreadcrumbLink>
                <BreadcrumbSeparator />
                <BreadcrumbPage>MVP</BreadcrumbPage>
            </BreadcrumbList>
        </Breadcrumb>
    </div>
}

export { WebTopbar }