import { useState } from "react";

const colors = ["#B38BFA","#FF79F2","#43E6FC","#F19576","#0047FF","#6691FF"];

export default function CreateGroupModal({ onClose, onCreate, groups }) {
  const [name, setName] = useState("");
  const [color, setColor] = useState(colors[0]);

  const create = () => {
    if (!name.trim()) return;
    if (groups.some(g => g.name.toLowerCase() === name.toLowerCase())) return;
    onCreate({ name, color });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-white w-[400px] p-6 rounded-lg"
        onClick={e => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold mb-4">Create New group</h2>

        <input
          className="w-full border p-2 rounded mb-4"
          placeholder="Enter group name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <div className="flex gap-3 mb-4">
          {colors.map(c => (
            <div
              key={c}
              className={`w-7 h-7 rounded-full cursor-pointer ${
                c === color ? "ring-2 ring-black" : ""
              }`}
              style={{ background: c }}
              onClick={() => setColor(c)}
            />
          ))}
        </div>

        <button
          onClick={create}
          className="bg-primary text-white px-4 py-2 rounded ml-auto block"
        >
          Create
        </button>
      </div>
    </div>
  );
}
