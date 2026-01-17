import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import NotesArea from "./components/NotesArea";
import CreateGroupModal from "./components/CreateGroupModal";
import { getData, saveData } from "./utils/storage";
import welcome from "./assets/welcome.png";

export default function App() {
  const [data, setData] = useState(getData());
  const [active, setActive] = useState(null);
  const [modal, setModal] = useState(false);

  useEffect(() => saveData(data), [data]);

  const addGroup = g =>
    setData(d => ({ ...d, groups: [...d.groups, g] }));

  const addNote = text =>
    setData(d => ({
      ...d,
      notes: {
        ...d.notes,
        [active]: [
          ...(d.notes[active] || []),
          { text, time: new Date().toLocaleString() }
        ]
      }
    }));

  return (
    <div className="flex h-screen">
      {/* SIDEBAR (hidden on mobile when group selected) */}
      <div className={`${active ? "hidden sm:block" : "block"}`}>
        <Sidebar
          groups={data.groups}
          active={active}
          onSelect={setActive}
          onAdd={() => setModal(true)}
        />
      </div>

      {/* MAIN */}
      {active ? (
        <NotesArea
          notes={data.notes[active] || []}
          onAdd={addNote}
          onBack={() => setActive(null)}
          title={active}
        />
      ) : (
        <div className="hidden sm:flex flex-1 bg-bg flex-col items-center justify-center text-center">
          <img src={welcome} alt="welcome" className="w-[400px] mb-6" />
          <h1 className="text-4xl font-bold mb-2">Pocket Notes</h1>
          <p className="mb-6">
            Send and receive messages without keeping your phone online.
          </p>
          <span className="text-sm">🔒 end-to-end encrypted</span>
        </div>
      )}

      {modal && (
        <CreateGroupModal
          groups={data.groups}
          onCreate={addGroup}
          onClose={() => setModal(false)}
        />
      )}
    </div>
  );
}
