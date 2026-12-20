import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@tasked/ui/components/ui/sidebar';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuGroup, DropdownMenuContent } from '@tasked/ui/components/ui/dropdown-menu';
import { Button } from '@tasked/ui/components/ui/button';
import { ChevronsUpDown, SquarePlus } from 'lucide-react';

function OrgSelector() {
    return <SidebarMenu>
        <SidebarMenuItem>
            <DropdownMenu>
                <DropdownMenuTrigger render={
                    <SidebarMenuButton className="h-12">
                        <div className="aspect-square h-full bg-amber-700 rounded-sm flex justify-center items-center">
                            <p className="text-2xl font-bold">S</p>
                        </div>
                        <p className="text-md font-bold">Seshly</p>
                        <ChevronsUpDown className="ml-auto" />
                    </SidebarMenuButton>
                } />
                <DropdownMenuGroup>
                    <DropdownMenuContent className="flex flex-col">
                        <Button variant="ghost" className="flex justify-start text-muted-foreground"><SquarePlus /><span>Create New Organisation</span></Button>
                    </DropdownMenuContent>
                </DropdownMenuGroup>
            </DropdownMenu>
        </SidebarMenuItem>
    </SidebarMenu>
}

export { OrgSelector };