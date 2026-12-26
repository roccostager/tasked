import { SidebarTrigger } from "@tasked/ui/components/ui/sidebar"
import { Breadcrumb, BreadcrumbList, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@tasked/ui/components/ui/breadcrumb"
import { ProfileMenu } from "@/components/profile-menu"
import { useRouteContext } from "@tanstack/react-router"

function WebTopbar() {

    const { session } = useRouteContext({ from: "/_protected" });

    return <div className="w-full p-1 flex items-start justify-between gap-1">
        <div className="flex items-center gap-1">
            <SidebarTrigger />
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbLink>Seshly</BreadcrumbLink>
                    <BreadcrumbSeparator />
                    <BreadcrumbPage>MVP</BreadcrumbPage>
                </BreadcrumbList>
            </Breadcrumb>
        </div>
        <ProfileMenu session={session} />
    </div>
}

export { WebTopbar }