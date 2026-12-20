import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuAction, SidebarMenuBadge } from '@tasked/ui/components/ui/sidebar';
import { Inbox, CalendarFold } from 'lucide-react';
import { Link } from '@tanstack/react-router';

function OverviewNav() {
    return <SidebarGroup>
        <SidebarGroupLabel>Overview</SidebarGroupLabel>
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton render={<Link to="/inbox" />}><Inbox /> Inbox</SidebarMenuButton>
                <SidebarMenuAction></SidebarMenuAction>
                <SidebarMenuBadge></SidebarMenuBadge>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton render={<Link to="/today" />}><CalendarFold /> Today</SidebarMenuButton>
                <SidebarMenuAction></SidebarMenuAction>
                <SidebarMenuBadge></SidebarMenuBadge>
            </SidebarMenuItem>
        </SidebarMenu>
    </SidebarGroup>
}

export { OverviewNav };