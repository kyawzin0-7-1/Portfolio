export const navigation = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  {
    label: "Certifications",
    href: "#certifications",
  },
  { label: "Contact", href: "#contact" },
] as const;

export const stackGroups = [
  {
    label: "Frontend",
    description: "Interfaces that stay clear on every screen.",
    items: [
      "HTML & CSS",
      "JavaScript",
      "ES6",
      "TypeScript",
      "DOM",
      "OOP",
      "React",
      "Next.js App Router",
      "React Router",
      "React Query",
      "React Hook Form",
      "Tailwind CSS",
      "shadcn/ui",
      "MUI",
      "Bootstrap",
    ],
  },
  {
    label: "Backend & data",
    description: "A dependable path from interface to database.",
    items: [
      "Node.js",
      "Express",
      "Prisma ORM",
      "PostgreSQL",
      "SQLite",
      "REST APIs",
      "JWT authentication",
      "Authorization",
      "Server Actions",
      "Route Handlers",
    ],
  },
  {
    label: "Mobile & tooling",
    description: "The right tools for the product in front of me.",
    items: [
      "React Native",
      "Expo",
      "Expo Router",
      "Vite",
      "npm",
      "Git",
      "Agentic coding",
    ],
  },
] as const;
