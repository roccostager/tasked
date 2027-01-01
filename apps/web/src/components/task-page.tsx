import { TaskContext } from "@/providers/task-context";
import { AddTask } from "@/components/add-task";
import { useState } from "react";

function TaskPage() {

  const [isAdding, setIsAdding] = useState(false);

  return <TaskContext value={{ isAdding, setIsAdding }}>
    <div>
      {/* Enumerate the tasks */}
      <AddTask />
    </div>
  </TaskContext>
}

export { TaskPage };