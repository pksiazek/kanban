import type { BoardState } from "./types";

export const initialBoardState: BoardState = {
  columns: [
    { id: "col-1", title: "Backlog", cardIds: ["card-1", "card-2"] },
    { id: "col-2", title: "To Do", cardIds: ["card-3", "card-4"] },
    { id: "col-3", title: "In Progress", cardIds: ["card-5", "card-6"] },
    { id: "col-4", title: "Review", cardIds: ["card-7"] },
    { id: "col-5", title: "Done", cardIds: ["card-8", "card-9", "card-10"] },
  ],
  cards: {
    "card-1": {
      id: "card-1",
      title: "Research competitors",
      details: "Review top 5 Kanban tools and note UX patterns.",
    },
    "card-2": {
      id: "card-2",
      title: "Define color palette",
      details: "Finalize brand colors for headings, accents, and actions.",
    },
    "card-3": {
      id: "card-3",
      title: "Set up project scaffold",
      details: "Initialize Next.js app in frontend/ with Tailwind.",
    },
    "card-4": {
      id: "card-4",
      title: "Design board layout",
      details: "Wireframe five-column horizontal layout with card slots.",
    },
    "card-5": {
      id: "card-5",
      title: "Implement drag and drop",
      details: "Integrate dnd-kit for moving cards between columns.",
    },
    "card-6": {
      id: "card-6",
      title: "Add card form",
      details: "Inline form with title and details fields per column.",
    },
    "card-7": {
      id: "card-7",
      title: "Write unit tests",
      details: "Cover board actions and key component interactions.",
    },
    "card-8": {
      id: "card-8",
      title: "Polish typography",
      details: "Apply DM Sans and refine spacing across the board.",
    },
    "card-9": {
      id: "card-9",
      title: "Run Playwright E2E",
      details: "Verify add, delete, rename, and drag flows end to end.",
    },
    "card-10": {
      id: "card-10",
      title: "Ship MVP",
      details: "Confirm all acceptance criteria and start dev server.",
    },
  },
};
