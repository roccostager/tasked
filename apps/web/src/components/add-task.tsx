import { Button } from "@tasked/ui/components/ui/button";
import { useTaskContext } from "@/providers/task-context";
import { CirclePlus, X } from "lucide-react";
import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import type { Task } from "@tasked/schema/api/tasks-schema";
import { instance } from "@/lib/axios-instance";
import { queryClient } from "@/lib/query-client";

interface Props { scope: "inbox" };
function AddTask({ scope }: Props) {

  const { isAdding, setIsAdding } = useTaskContext();
  const [isFocused, setIsFocused] = useState(false);

  const mutation = useMutation({
    mutationFn: (newTask: Task) => {
      return instance.post("/tasks/new", newTask);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", { scope }] });
    },
  });

  const onClick = () => {
    setIsAdding(true);
    setIsFocused(true);
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (!(e.key === "Enter")) return;
    e.preventDefault();

    const value = e.currentTarget.value.trim();
    if (value === "") return;

    e.currentTarget.value = "";
    mutation.mutate({ title: value });
  }

  const onBlur = () => {
    setIsFocused(false);
  }

  if (!isAdding) return <Button
    variant="ghost" className="w-full text-base flex justify-start items-center"
    onClick={onClick}
  >
    <CirclePlus /> Add a task
  </Button>

  return <div
    onClick={onClick}
    className={`flex flex-col p-2 rounded-lg ${isAdding && "outline-1 outline-ring/50"} ${isFocused && "outline-ring/80"}`}
  >
    <textarea
      ref={node => {
        if (!isFocused) return;
        node?.focus();
      }}
      onKeyDown={onKeyDown} onBlur={onBlur}
      className="w-full resize-none field-sizing-content outline-0"
      rows={1}
      placeholder="Enter task here"
      autoComplete="off"
    />
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-1">
      </div>
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          onClick={(e) => {
            e.stopPropagation();
            setIsAdding(false);
            setIsFocused(false);
          }}
        ><X /></Button>
      </div>
    </div>
  </div>

}

export { AddTask };