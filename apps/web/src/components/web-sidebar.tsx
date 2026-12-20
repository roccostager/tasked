import { Sidebar, SidebarHeader, SidebarContent } from "@tasked/ui/components/ui/sidebar";
import { OrgSelector } from "@/components/org-selector";
import { OverviewNav } from "@/components/overview-nav";
import { ProjectsNav } from "@/components/projects-nav";

function WebSidebar() {
    return <Sidebar>
        <SidebarHeader>
            <OrgSelector />
        </SidebarHeader>

        <SidebarContent>
            <OverviewNav />
            <ProjectsNav />
        </SidebarContent>
    </Sidebar>
}

export { WebSidebar };