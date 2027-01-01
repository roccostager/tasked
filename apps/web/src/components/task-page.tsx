import { TaskContext } from "@/providers/task-context";
import { AddTask } from "@/components/add-task";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { instance } from "@/lib/axios-instance";
import type { Task } from "@tasked/schema/api/tasksSchema";

interface Props { scope: "inbox" };
function TaskPage({ scope }: Props) {

  const [isAdding, setIsAdding] = useState(false);

  const { error, isPending, data } = useQuery({
    queryKey: ["tasks", { scope }],
    queryFn: async () => {
      const response = await instance.get("/tasks/inbox");
      return response.data as Task[];
    },
  });

  if (isPending) return <p>Loading...</p>;
  if (error) return <p>{error.message}</p>;

  return <TaskContext value={{ isAdding, setIsAdding }}>
    <div>
      {data.map((task, i) => <div key={i}>
        {task.title}
      </div>)}
      <AddTask scope="inbox" />
    </div>
  </TaskContext>
}

export { TaskPage };