import { useState } from "react";
import type { Employee } from "./types";
import { EMPLOYEES } from "./data/employees";
import SearchInput from "./components/SearchInput";
import StatisticsPanel from "./components/StatisticsPanel";
import EmployeeList from "./components/EmployeeList";
import EmployeeDetails from "./components/EmployeeDetails";

function App() {
  // Typing here updates state on every keystroke, re-rendering the whole app.
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Employee | null>(null);

  // ---------------------------------------------------------------------------
  // Expensive work done directly in render (demo): filtering AND sorting run on
  // every single render, with no useMemo. Combined with the heavy per-card
  // score calculation, this makes typing feel sluggish.
  // ---------------------------------------------------------------------------
  const query = search.trim().toLowerCase();

  const filtered = EMPLOYEES.filter((employee) => {
    return (
      employee.name.toLowerCase().includes(query) ||
      employee.department.toLowerCase().includes(query) ||
      employee.role.toLowerCase().includes(query)
    );
  });

  // Sort by rating (desc), then tasks completed (desc). Recomputed every render.
  const sorted = [...filtered].sort((a, b) => {
    if (b.rating !== a.rating) {
      return b.rating - a.rating;
    }
    return b.tasksCompleted - a.tasksCompleted;
  });

  return (
    <div className="app">
      <header className="app__header">
        <h1>Employee Performance Dashboard</h1>
        <p className="app__subtitle">
          Showing {sorted.length} of {EMPLOYEES.length} employees
        </p>
      </header>

      <SearchInput value={search} onChange={setSearch} />

      <StatisticsPanel employees={sorted} />

      <div className="app__body">
        <EmployeeList
          employees={sorted}
          selectedId={selected?.id ?? null}
          // Inline callback again: a new function reference on every render.
          onSelect={(employee) => setSelected(employee)}
        />

        <EmployeeDetails employee={selected} />
      </div>
    </div>
  );
}

export default App;
