import { motion } from "framer-motion";
import type { Task } from "../../types/task";

interface Props {
  task: Task;
  onOpen: () => void;
  onToggle: () => void;
  onEdit: () => void;
}

const Cell = ({ task, onOpen, onToggle, onEdit }: Props) => {
  const handleClick = () => {
    if (!task.title) {
      onOpen();   // create
    } else {
      onToggle(); // mark done
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      onClick={handleClick}
      onDoubleClick={(e) => {
        e.stopPropagation();
        onEdit();
      }}
      className={`
        relative
        h-28 w-28 rounded-2xl border
        flex items-center justify-center
        text-white cursor-pointer
        transition-all duration-200 p-2

        ${task.status === "done"
          ? "bg-green-900/40 border-green-500"
          : "bg-neutral-800 border-neutral-600"}
      `}
    >
      {/* Tick overlay */}
      {task.status === "done" && (
        <div className="absolute text-green-400 text-2xl">
          ✔
        </div>
      )}

      {/* Task text */}
      <div className="overflow-hidden px-2">
        <p className="text-xs break-words line-clamp-3 text-center">
          {task.title}
        </p>
      </div>
    </motion.div>
  );
};

export default Cell;