import { Subject } from "@/types/index.ts";

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: 1,
    code: "CS101",
    name: "Introduction to Computer Science",
    department: "CS",
    description: "Fundamental concepts of computing, algorithms, and introductory programming.",
    createdAt: "2026-01-15T09:00:00.000Z",
  },
  {
    id: 2,
    code: "MATH201",
    name: "Calculus II",
    department: "Maths",
    description: "Integration techniques, sequences and series, and applications of calculus.",
    createdAt: "2026-01-16T09:00:00.000Z",
  },
  {
    id: 3,
    code: "ENG150",
    name: "Academic Writing",
    department: "English",
    description: "Develops research, critical reading, and evidence-based academic writing skills.",
    createdAt: "2026-01-17T09:00:00.000Z",
  },
];