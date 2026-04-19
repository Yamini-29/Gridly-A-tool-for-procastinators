import { useState, useEffect } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (title: string) => void;
  initialValue: string;
}

const Modal = ({ isOpen, onClose, onSave, initialValue }: Props) => {
  const [value, setValue] = useState(initialValue);

useEffect(() => {
  setValue(initialValue);
}, [initialValue]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
      <div className="bg-neutral-900 p-6 rounded-xl w-80 flex flex-col gap-4">
        
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter task..."
          className="p-2 rounded bg-neutral-800 text-white outline-none"
        />

        <div className="flex justify-between">
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            Cancel
          </button>

          <button
            onClick={() => {
              onSave(value);
              onClose();
            }}
            className="bg-white text-black px-3 py-1 rounded"
          >
            Save
          </button>
        </div>

      </div>
    </div>
  );
};

export default Modal;