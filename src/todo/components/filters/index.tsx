import { FILTERS } from "../../constants";
import type { FiltersProps } from "./types";

export default function Filters({ filter, setFilter }: FiltersProps) {
  return (
    <div className="flex justify-center space-x-2 mb-4">
      {Object.entries(FILTERS).map(([key, name]) => (
        <button
          key={key}
          onClick={() => setFilter(name)}
          className={`btn ${filter === name ? "btn-primary" : "btn-secondary"}`}
        >
          {name.charAt(0).toUpperCase() + name.slice(1)}
        </button>
      ))}
    </div>
  );
}
