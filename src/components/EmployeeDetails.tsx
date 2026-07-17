import type { Employee } from "../types";
import { calculatePerformanceScore } from "../utils/calculations";

interface EmployeeDetailsProps {
  employee: Employee | null;
}

function EmployeeDetails({ employee }: EmployeeDetailsProps) {
  if (!employee) {
    return (
      <div className="employee-details employee-details--empty">
        <p>Select an employee to see their details.</p>
      </div>
    );
  }

  const score = calculatePerformanceScore(employee);

  return (
    <div className="employee-details">
      <h2 className="employee-details__name">{employee.name}</h2>
      <p className="employee-details__subtitle">
        {employee.role} · {employee.department}
      </p>

      <div className="employee-details__score">
        <span className="employee-details__score-value">{score}</span>
        <span className="employee-details__score-label">Performance Score</span>
      </div>

      <ul className="employee-details__list">
        <li>
          <span>Rating</span>
          <span>{employee.rating} / 5</span>
        </li>
        <li>
          <span>Tasks Completed</span>
          <span>{employee.tasksCompleted}</span>
        </li>
        <li>
          <span>Hours Worked</span>
          <span>{employee.hoursWorked.toLocaleString()}</span>
        </li>
        <li>
          <span>Years at Company</span>
          <span>{employee.yearsAtCompany}</span>
        </li>
      </ul>
    </div>
  );
}

export default EmployeeDetails;
