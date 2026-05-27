import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { KanbanBoard } from "../KanbanBoard";

describe("KanbanBoard", () => {
  it("renders the 5 fixed columns with their default names", () => {
    render(<KanbanBoard />);
    expect(screen.getByTestId("column-backlog")).toBeInTheDocument();
    expect(screen.getByTestId("column-todo")).toBeInTheDocument();
    expect(screen.getByTestId("column-in-progress")).toBeInTheDocument();
    expect(screen.getByTestId("column-review")).toBeInTheDocument();
    expect(screen.getByTestId("column-done")).toBeInTheDocument();

    expect(screen.getByTestId("column-title-backlog")).toHaveTextContent("Backlog");
    expect(screen.getByTestId("column-title-todo")).toHaveTextContent("Todo");
    expect(screen.getByTestId("column-title-in-progress")).toHaveTextContent("In Progress");
    expect(screen.getByTestId("column-title-review")).toHaveTextContent("Review");
    expect(screen.getByTestId("column-title-done")).toHaveTextContent("Done");
  });

  it("allows renaming a column", () => {
    render(<KanbanBoard />);
    const titleElement = screen.getByTestId("column-title-backlog");

    // Click title to edit
    fireEvent.click(titleElement);

    const inputElement = screen.getByTestId("column-rename-input-backlog");
    expect(inputElement).toBeInTheDocument();

    // Change value and blur to save
    fireEvent.change(inputElement, { target: { value: "New Backlog Title" } });
    fireEvent.blur(inputElement);

    // Check that title has changed
    expect(screen.getByTestId("column-title-backlog")).toHaveTextContent("New Backlog Title");
  });

  it("allows adding a new card to a column", () => {
    render(<KanbanBoard />);

    // Open add card form
    const addTrigger = screen.getByTestId("add-card-trigger-todo");
    fireEvent.click(addTrigger);

    const titleInput = screen.getByTestId("add-card-title-input-todo");
    const detailsInput = screen.getByTestId("add-card-details-input-todo");
    const submitBtn = screen.getByTestId("add-card-submit-todo");

    fireEvent.change(titleInput, { target: { value: "Test Title" } });
    fireEvent.change(detailsInput, { target: { value: "Test Details" } });
    fireEvent.click(submitBtn);

    // Check that card was added
    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.getByText("Test Details")).toBeInTheDocument();
  });

  it("allows deleting an existing card", () => {
    render(<KanbanBoard />);

    // Check pre-populated card exists
    expect(screen.getByText("Research competitor APIs")).toBeInTheDocument();

    // Delete it
    const deleteBtn = screen.getByTestId("delete-card-card-1");
    fireEvent.click(deleteBtn);

    // Verify it is removed
    expect(screen.queryByText("Research competitor APIs")).not.toBeInTheDocument();
  });
});
