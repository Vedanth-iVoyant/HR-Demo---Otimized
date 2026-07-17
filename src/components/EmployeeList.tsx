import type { Employee } from "../types";
import EmployeeCard from "./EmployeeCard";

interface EmployeeListProps {
  employees: Employee[];
  selectedId: number | null;
  onSelect: (employee: Employee) => void;
}

function EmployeeList({ employees, selectedId, onSelect }: EmployeeListProps) {
  console.log("EmployeeList rendered");

  return (
    <div className="employee-list">
      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          employee={employee}
          isSelected={employee.id === selectedId}
          // Inline callback (demo): a brand-new function is created on every
          // render and passed to every card. This is one reason the cards
          // can't skip re-rendering.
          onSelect={(emp) => onSelect(emp)}
        />
      ))}
    </div>
  );
}

export default EmployeeList;
