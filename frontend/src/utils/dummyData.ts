import { Column } from "@/types/kanban";

export const INITIAL_COLUMNS: Column[] = [
  {
    id: "backlog",
    name: "Backlog",
    cards: [
      {
        id: "card-1",
        title: "Research competitor APIs",
        details: "Compare features, pricing, and rate limits of major provider APIs."
      },
      {
        id: "card-2",
        title: "Draft brand guidelines",
        details: "Define tone of voice, visual identity, and logo variants."
      }
    ]
  },
  {
    id: "todo",
    name: "Todo",
    cards: [
      {
        id: "card-3",
        title: "Set up staging environment",
        details: "Configure CI/CD pipeline and link to staging domain."
      },
      {
        id: "card-4",
        title: "Design system setup",
        details: "Create design tokens, baseline grids, and typography presets."
      }
    ]
  },
  {
    id: "in-progress",
    name: "In Progress",
    cards: [
      {
        id: "card-5",
        title: "Implement authentication flows",
        details: "Build login, signup, password reset pages and hooks."
      },
      {
        id: "card-6",
        title: "Write unit tests for utils",
        details: "Cover date formatters, validators, and parser edge cases."
      }
    ]
  },
  {
    id: "review",
    name: "Review",
    cards: [
      {
        id: "card-7",
        title: "Refactor database schemas",
        details: "Optimize indexes for query patterns and migrate old columns."
      }
    ]
  },
  {
    id: "done",
    name: "Done",
    cards: [
      {
        id: "card-8",
        title: "Project kickoff",
        details: "Align on goals, milestones, and deliverable schedules with stakeholders."
      }
    ]
  }
];
