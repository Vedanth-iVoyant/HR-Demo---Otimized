import type { Employee } from "../types";
import { calculatePerformanceScore } from "../utils/calculations";

interface EmployeeCardProps {
  employee: Employee;
  isSelected: boolean;
  onSelect: (employee: Employee) => void;
}

// NOTE (demo): This component is intentionally NOT wrapped in React.memo.
// Because of that, it re-renders every time the parent re-renders — even when
// this employee's data has not changed.
function EmployeeCard({ employee, isSelected, onSelect }: EmployeeCardProps) {
  // A heavy calculation runs on EVERY render of EVERY card. With 500 cards
  // this is what makes the app feel slow. The fix (later in the talk) is to
  // avoid the unnecessary renders and/or memoise this value.
  const score = calculatePerformanceScore(employee);

  console.log("EmployeeCard rendered", employee.id);

  return (
    <div
      className={`employee-card ${isSelected ? "employee-card--selected" : ""}`}
      onClick={() => onSelect(employee)}
    >
      <div className="employee-card__header">
        <span className="employee-card__name">{employee.name}</span>
        <span className="employee-card__score">{score}</span>
      </div>
      <div className="employee-card__meta">
        <span>{employee.department}</span>
        <span>·</span>
        <span>{employee.role}</span>
      </div>
      <div className="employee-card__stats">
        <span>⭐ {employee.rating}/5</span>
        <span>✅ {employee.tasksCompleted} tasks</span>
      </div>
    </div>
  );
}

export default EmployeeCard;
