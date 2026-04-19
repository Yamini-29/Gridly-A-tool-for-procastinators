import { useState } from "react";
import type { Task } from "../types/task";

const createInitialGrid = (): Task[] => {
  return Array.from({ length: 9 }, (_, i) => ({
    id: i,
    title: "",
    status: "pending",
  }));
};

export const useGrid = () => {
  const [tasks, setTasks] = useState<Task[]>(createInitialGrid());

  const toggleStatus = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === "done" ? "pending" : "done",
            }
          : task
      )
    );
  };

  const updateTaskTitle = (id: number, title: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, title } : task
      )
    );
  };

  const checkBingo = (tasks: Task[]) => {
    const grid = [
      tasks.slice(0, 3),
      tasks.slice(3, 6),
      tasks.slice(6, 9),
    ];

    let completedRows = 0;
    let completedCols = 0;

    grid.forEach((row) => {
      if (row.every((cell) => cell.status === "done")) {
        completedRows++;
      }
    });

    for (let col = 0; col < 3; col++) {
      if (
        grid[0][col].status === "done" &&
        grid[1][col].status === "done" &&
        grid[2][col].status === "done"
      ) {
        completedCols++;
      }
    }

    const fullBoard = tasks.every((t) => t.status === "done");

    return { completedRows, completedCols, fullBoard };
  };

  const bingoStats = checkBingo(tasks);

  return { tasks, toggleStatus, updateTaskTitle, bingoStats };
};