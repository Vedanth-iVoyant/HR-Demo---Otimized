import type { Employee } from "../types";

interface StatisticsPanelProps {
  employees: Employee[];
}

function StatisticsPanel({ employees }: StatisticsPanelProps) {
  console.log("Statistics rendered");

  // These stats are recalculated on every render, directly in the body
  // (no useMemo). For a small list it's cheap, but it still runs every time
  // the parent re-renders — a good thing to show in the Profiler.
  const total = employees.length;

  const averageRating =
    total === 0
      ? 0
      : employees.reduce((sum, e) => sum + e.rating, 0) / total;

  const totalTasks = employees.reduce((sum, e) => sum + e.tasksCompleted, 0);

  const topDepartment =
    total === 0 ? "—" : findTopDepartment(employees);

  return (
    <div className="statistics-panel">
      <div className="stat">
        <span className="stat__value">{total}</span>
        <span className="stat__label">Employees</span>
      </div>
      <div className="stat">
        <span className="stat__value">{averageRating.toFixed(2)}</span>
        <span className="stat__label">Avg Rating</span>
      </div>
      <div className="stat">
        <span className="stat__value">{totalTasks.toLocaleString()}</span>
        <span className="stat__label">Total Tasks</span>
      </div>
      <div className="stat">
        <span className="stat__value">{topDepartment}</span>
        <span className="stat__label">Top Dept</span>
      </div>
    </div>
  );
}

// Helper: department with the most employees in the current list.
function findTopDepartment(employees: Employee[]): string {
  const counts: Record<string, number> = {};
  for (const e of employees) {
    counts[e.department] = (counts[e.department] ?? 0) + 1;
  }

  let top = "";
  let max = -1;
  for (const dept in counts) {
    if (counts[dept] > max) {
      max = counts[dept];
      top = dept;
    }
  }
  return top;
}

export default StatisticsPanel;
