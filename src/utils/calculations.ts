import type { Employee } from "../types";

// A deliberately CPU-heavy performance-score calculation.
//
// In a real app this would be a cheap formula, but here we run a pointless
// loop so that calling it many times (once per EmployeeCard, on every render)
// becomes clearly visible in the React DevTools Profiler.
export function calculatePerformanceScore(employee: Employee): number {
  let score = 0;

  // Busy-work loop: burns CPU without changing the result meaningfully.
  for (let i = 0; i < 200000; i++) {
    score += Math.sqrt(i) * Math.sin(i);
  }

  // The "real" score, mixed in at the end.
  const realScore =
    employee.tasksCompleted * 0.4 +
    employee.rating * 20 +
    employee.hoursWorked * 0.01 +
    employee.yearsAtCompany * 2;

  // Fold the busy-work in so the compiler can't optimise it away.
  return Math.round(realScore + (score % 1));
}
