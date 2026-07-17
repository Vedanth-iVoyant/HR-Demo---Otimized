import type { Employee } from "../types";

// Simple fake-data generator. No external libraries needed.

const FIRST_NAMES = [
  "James", "Mary", "John", "Patricia", "Robert", "Jennifer", "Michael",
  "Linda", "David", "Elizabeth", "William", "Barbara", "Richard", "Susan",
  "Joseph", "Jessica", "Thomas", "Sarah", "Charles", "Karen", "Daniel",
  "Nancy", "Matthew", "Lisa", "Anthony", "Betty", "Mark", "Sandra",
  "Donald", "Ashley", "Steven", "Kimberly", "Andrew", "Emily", "Paul",
  "Donna", "Joshua", "Michelle", "Kenneth", "Carol",
];

const LAST_NAMES = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller",
  "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez",
  "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin",
  "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark",
  "Ramirez", "Lewis", "Robinson",
];

const DEPARTMENTS = [
  "Engineering", "Sales", "Marketing", "Human Resources",
  "Finance", "Support", "Design", "Operations",
];

const ROLES = [
  "Junior", "Associate", "Senior", "Lead", "Manager", "Director",
];

// Deterministic pseudo-random generator so the list is the same on every reload.
// (Keeps the demo stable between refreshes.)
function seededRandom(seed: number): () => number {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

function generateEmployees(count: number): Employee[] {
  const random = seededRandom(42);
  const employees: Employee[] = [];

  for (let i = 0; i < count; i++) {
    const firstName = FIRST_NAMES[Math.floor(random() * FIRST_NAMES.length)];
    const lastName = LAST_NAMES[Math.floor(random() * LAST_NAMES.length)];

    employees.push({
      id: i + 1,
      name: `${firstName} ${lastName}`,
      department: DEPARTMENTS[Math.floor(random() * DEPARTMENTS.length)],
      role: ROLES[Math.floor(random() * ROLES.length)],
      tasksCompleted: Math.floor(random() * 500),
      hoursWorked: Math.floor(random() * 2000) + 500,
      rating: Math.floor(random() * 5) + 1,
      yearsAtCompany: Math.floor(random() * 15) + 1,
    });
  }

  return employees;
}

// 500 fake employees, generated once at module load.
export const EMPLOYEES: Employee[] = generateEmployees(500);
