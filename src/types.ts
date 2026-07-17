// Shared types for the dashboard.

export interface Employee {
  id: number;
  name: string;
  department: string;
  role: string;
  // Raw metrics used to calculate the performance score.
  tasksCompleted: number;
  hoursWorked: number;
  rating: number; // 1 - 5
  yearsAtCompany: number;
}
