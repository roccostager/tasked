import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuAction, SidebarMenuBadge } from '@tasked/ui/components/ui/sidebar';
import { Inbox, CalendarFold } from 'lucide-react';

function OverviewNav() {
    return <SidebarGroup>
        <SidebarGroupLabel>Overview</SidebarGroupLabel>
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton><Inbox /> Inbox</SidebarMenuButton>
                <SidebarMenuAction></SidebarMenuAction>
                <SidebarMenuBadge></SidebarMenuBadge>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton><CalendarFold /> Today</SidebarMenuButton>
                <SidebarMenuAction></SidebarMenuAction>
                <SidebarMenuBadge></SidebarMenuBadge>
            </SidebarMenuItem>
        </SidebarMenu>
    </SidebarGroup>
}

export { OverviewNav };