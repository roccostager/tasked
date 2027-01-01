import React, { createContext, useContext } from "react";

interface TaskContextValue {
    isAdding: boolean,
    setIsAdding: React.Dispatch<React.SetStateAction<boolean>>
};

const TaskContext = createContext<TaskContextValue | null>(null);
function useTaskContext() {
    const context = useContext(TaskContext);
    if (!context) throw new Error("useTaskContext must be used within a TaskContext provider")
    return context;
}

export { TaskContext, useTaskContext };