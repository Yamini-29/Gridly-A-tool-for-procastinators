import { useState } from "react";
import Cell from "./Cell";
import Modal from "../UI/Modal";
import { useGrid } from "../../hooks/useGrid";

const Grid = () => {
  const { tasks, toggleStatus, updateTaskTitle, bingoStats } = useGrid();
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
            onOpen={() => setSelectedId(task.id)}
            onEdit={() => setSelectedId(task.id)}
            onToggle={() => toggleStatus(task.id)}
          />
        ))}
      </div>

      <div className="text-gray-400 text-sm">
        Rows: {bingoStats.completedRows} | Columns: {bingoStats.completedCols}
      </div>

      {bingoStats.fullBoard && (
        <div className="text-green-400 font-semibold">
          🎉 Perfect Day!
        </div>
      )}

      <Modal
        key={selectedId}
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