import { getInitials } from "../utils/getInitials";

export default function Sidebar({ groups, active, onSelect, onAdd }) {
  return (
    <div className="w-full sm:w-[300px] bg-white h-screen relative overflow-y-auto">
      <h1 className="text-xl font-bold p-5 sticky top-0 bg-white z-10">
        Pocket Notes
      </h1>

      {groups.map(g => (
        <div
          key={g.name}
          onClick={() => onSelect(g.name)}
          className={`flex items-center gap-3 px-5 py-3 cursor-pointer ${
            active === g.name ? "bg-gray-200" : ""
          }`}
        >
          <div
            className="w-10 h-10 rounded-full text-white flex items-center justify-center font-bold"
            style={{ background: g.color }}
          >
            {getInitials(g.name)}
          </div>
          {g.name}
        </div>
      ))}

      {/* PLUS BUTTON */}
      <button
        onClick={onAdd}
        className="
          fixed sm:absolute
          bottom-6 right-6
          bg-primary text-white
          w-14 h-14 rounded-full
          text-3xl z-20
        "
      >
        +
      </button>
    </div>
  );
}
