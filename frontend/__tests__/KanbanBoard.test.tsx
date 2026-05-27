import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { KanbanBoard } from "@/components/KanbanBoard";

describe("KanbanBoard", () => {
  it("renders five columns with seed data", () => {
    render(<KanbanBoard />);
    expect(screen.getByTestId("kanban-board")).toBeInTheDocument();
    expect(screen.getByTestId("column-col-1")).toBeInTheDocument();
    expect(screen.getByTestId("column-col-5")).toBeInTheDocument();
    expect(screen.getByText("Research competitors")).toBeInTheDocument();
    expect(screen.getByText("Ship MVP")).toBeInTheDocument();
  });

  it("renames a column", async () => {
    const user = userEvent.setup();
    render(<KanbanBoard />);
    await user.click(screen.getByTestId("column-title-col-1"));
    const input = screen.getByTestId("column-title-input-col-1");
    await user.clear(input);
    await user.type(input, "Ideas");
    await user.keyboard("{Enter}");
    expect(screen.getByTestId("column-title-col-1")).toHaveTextContent("Ideas");
  });

  it("adds a card to a column", async () => {
    const user = userEvent.setup();
    render(<KanbanBoard />);
    await user.click(screen.getByTestId("add-card-btn-col-2"));
    await user.type(screen.getByLabelText("Card title"), "New feature");
    await user.type(screen.getByLabelText("Card details"), "Build it");
    await user.click(screen.getByRole("button", { name: "Add card" }));
    expect(screen.getByText("New feature")).toBeInTheDocument();
    expect(screen.getByText("Build it")).toBeInTheDocument();
  });

  it("deletes a card", async () => {
    const user = userEvent.setup();
    render(<KanbanBoard />);
    await user.click(screen.getByTestId("delete-card-card-1"));
    expect(screen.queryByText("Research competitors")).not.toBeInTheDocument();
  });
});
