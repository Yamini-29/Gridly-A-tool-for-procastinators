import type { Task } from "../../types/task";
import { motion } from "framer-motion";

interface Props {
  task: Task;
  onClick: () => void;
  onDoubleClick: () => void;
}

const Cell = ({ task, onClick, onDoubleClick }: Props) => {
  return (
    <motion.div
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
      className="
        h-28 w-28
        rounded-2xl
        bg-neutral-800
        border border-neutral-600
        flex items-center justify-center
        text-white text-3xl font-bold
        cursor-pointer
        transition-all duration-200
        hover:bg-neutral-700
      "
    >
  <div className="text-center px-2 overflow-hidden">
  <p className="text-sm break-words line-clamp-3">
    {task.title
      ? task.title
      : task.status !== "empty"
      ? task.status
      : ""}
  </p>
</div>   </motion.div>
  );
};

export default Cell;