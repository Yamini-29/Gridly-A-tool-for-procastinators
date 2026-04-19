export type TaskStatus = "empty" | "X" | "O";

export interface Task {
  id: number;
  title: string;
  status: TaskStatus;
}