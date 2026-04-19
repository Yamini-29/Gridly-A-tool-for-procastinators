import { useState } from "react";
import Cell from "./Cell";
import { useGrid } from "../../hooks/useGrid";
import Modal from "../UI/Modal";

const Grid = () => {
  const { tasks, toggleStatus, updateTaskTitle } = useGrid();

  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selectedTask = tasks.find((t) => t.id === selectedId);

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-10">

      <h1 className="text-white text-4xl font-bold">
        Today’s Board
      </h1>

      <div className="grid grid-cols-3 gap-6">
        {tasks.map((task) => (
          <Cell
            key={task.id}
            task={task}
            onClick={() => toggleStatus(task.id)}
            onDoubleClick={() => setSelectedId(task.id)}
          />
        ))}
      </div>

      <Modal
        isOpen={selectedId !== null}
        initialValue={selectedTask?.title || ""}
        onClose={() => setSelectedId(null)}
        onSave={(title) => {
          if (selectedId !== null) {
            updateTaskTitle(selectedId, title);
          }
        }}
      />

    </div>
  );
};

export default Grid;