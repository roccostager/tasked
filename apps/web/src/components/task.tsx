import { Checkbox } from "@tasked/ui/components/ui/checkbox";
import type { Task as TaskRecord } from "@tasked/db/types/public";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@tasked/ui/components/ui/dropdown-menu";
import { Button } from "@tasked/ui/components/ui/button";
import { Trash } from "lucide-react";
import { instance } from "@/lib/axios-instance";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/query-client";

interface Props { scope: "inbox", task: TaskRecord };
function Task({ scope, task }: Props) {

  const mutation = useMutation({
    mutationFn: () => {
      return instance.delete(`/tasks/${task.id}`);
    },
    onSuccess: () => {
      console.log("Invalidating query client");
      queryClient.invalidateQueries({ queryKey: ["tasks", { scope }] });
    },
  });

  const onDelete = () => {
    mutation.mutate();
  }

  return <div className="group flex items-center gap-1 p-1">
    <Checkbox className="rounded-full aspect-square size-5" />
    <span className="flex-1">{task.title}</span>
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" className="invisible group-hover:visible">...</Button>} />
      <DropdownMenuContent className="w-50">
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={onDelete}>
          <Trash /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </div>

}

export { Task };