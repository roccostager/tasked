import { TaskContext } from "@/providers/task-context";
import { AddTask } from "@/components/add-task";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { instance } from "@/lib/axios-instance";
import { Task } from "@/components/task";
import type { Task as TaskRecord } from "@tasked/db/types/public";

interface Props { scope: "inbox" };
function TaskPage({ scope }: Props) {

  const [isAdding, setIsAdding] = useState(false);

  const { error, isPending, data } = useQuery({
    queryKey: ["tasks", { scope }],
    queryFn: async () => {
      const response = await instance.get("/tasks/inbox");
      return response.data as TaskRecord[];
    },
  });

  if (isPending) return <p>Loading...</p>;
  if (error) return <p>{error.message}</p>;

  return <TaskContext value={{ isAdding, setIsAdding }}>
    <div className="flex flex-col gap-1">
      {data.map((task) => <Task
        scope={scope}
        task={task}
        key={task.id}
      />)}
      <AddTask scope={scope} />
    </div>
  </TaskContext>
}

export { TaskPage };