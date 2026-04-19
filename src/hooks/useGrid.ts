import { useState } from "react";
import type { Task, TaskStatus } from "../types/task";

const createInitialGrid = (): Task[] => {
  return Array.from({ length: 9 }, (_, i) => ({
    id: i,
    title: "",
    status: "empty" as TaskStatus,
  }));
};

export const useGrid = () => {
  const [tasks, setTasks] = useState<Task[]>(createInitialGrid());
  
    const updateTaskTitle = (id: number, title: string) => {
  setTasks((prev) =>
    prev.map((task) =>
      task.id === id ? { ...task, title } : task
    )
  );
};
  const toggleStatus = (id: number) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;

        let nextStatus: TaskStatus = "empty";

        if (task.status === "empty") nextStatus = "X";
        else if (task.status === "X") nextStatus = "O";
        else nextStatus = "empty";

        return { ...task, status: nextStatus };
      })
    );
  };

return { tasks, toggleStatus, updateTaskTitle };};