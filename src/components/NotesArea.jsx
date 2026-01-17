import { useState } from "react";

export default function NotesArea({ notes, onAdd, onBack, title }) {
  const [text, setText] = useState("");

  const submit = () => {
    if (!text.trim()) return;
    onAdd(text);
    setText("");
  };

  return (
    <div className="flex flex-col w-full bg-bg h-screen">
      {/* HEADER (MOBILE) */}
      <div className="bg-primary text-white p-4 flex items-center gap-3 sm:hidden">
        <button onClick={onBack}>←</button>
        <h2 className="font-semibold">{title}</h2>
      </div>

      {/* NOTES */}
      <div className="flex-1 p-4 overflow-y-auto">
        {notes.map((n, i) => (
          <div key={i} className="bg-white p-4 mb-4 rounded shadow">
            <p>{n.text}</p>
            <div className="text-right text-xs mt-2 text-gray-500">
              {n.time}
            </div>
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div className="p-4 bg-primary flex items-center gap-3 sticky bottom-0">
        <textarea
          className="flex-1 p-3 rounded resize-none"
          placeholder="Enter your text here..."
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === "Enter" && submit()}
        />
        <button
          onClick={submit}
          className={`text-2xl ${
            text ? "text-white" : "text-gray-400"
          }`}
        >
          ➤
        </button>
      </div>
    </div>
  );
}
