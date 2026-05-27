import { test, expect } from "@playwright/test";

test.describe("Kanban Board E2E", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should render 5 default columns and initial dummy data", async ({ page }) => {
    // Assert board title
    await expect(page.locator("h1")).toHaveText("Kanban Board");

    // Assert 5 columns exist
    const columns = ["backlog", "todo", "in-progress", "review", "done"];
    for (const col of columns) {
      await expect(page.locator(`[data-testid="column-${col}"]`)).toBeVisible();
    }

    // Assert a pre-populated card exists
    await expect(page.locator('[data-testid="card-card-1"]')).toContainText("Research competitor APIs");
  });

  test("should allow renaming a column", async ({ page }) => {
    const titleLocator = page.locator('[data-testid="column-title-backlog"]');
    await titleLocator.click();

    const inputLocator = page.locator('[data-testid="column-rename-input-backlog"]');
    await expect(inputLocator).toBeVisible();

    await inputLocator.fill("New Backlog Name");
    await inputLocator.press("Enter");

    await expect(titleLocator).toHaveText("New Backlog Name");
  });

  test("should allow adding a new card", async ({ page }) => {
    // Click add card on 'todo'
    await page.locator('[data-testid="add-card-trigger-todo"]').click();

    // Form should be visible
    await expect(page.locator('[data-testid="add-card-form-todo"]')).toBeVisible();

    // Fill title and details
    await page.locator('[data-testid="add-card-title-input-todo"]').fill("My Playwright Card");
    await page.locator('[data-testid="add-card-details-input-todo"]').fill("Playwright Details");

    // Submit
    await page.locator('[data-testid="add-card-submit-todo"]').click();

    // New card should be visible in the todo list
    const newCard = page.locator('[data-testid="card-list-todo"] >> text=My Playwright Card');
    await expect(newCard).toBeVisible();
  });

  test("should allow deleting a card", async ({ page }) => {
    const card = page.locator('[data-testid="card-card-1"]');
    await expect(card).toBeVisible();

    // Hover to reveal delete button
    await card.hover();
    const deleteBtn = page.locator('[data-testid="delete-card-card-1"]');
    await deleteBtn.click();

    // Card should be deleted
    await expect(card).not.toBeVisible();
  });

  test("should support drag and drop moving of cards", async ({ page }) => {
    const card = page.locator('[data-testid="card-card-1"]');
    const sourceCol = page.locator('[data-testid="card-list-backlog"]');
    const targetCol = page.locator('[data-testid="card-list-todo"]');

    await expect(sourceCol.locator('[data-testid="card-card-1"]')).toBeVisible();
    await expect(targetCol.locator('[data-testid="card-card-1"]')).not.toBeVisible();

    // Perform drag and drop
    await card.dragTo(targetCol);

    // Verify move
    await expect(sourceCol.locator('[data-testid="card-card-1"]')).not.toBeVisible();
    await expect(targetCol.locator('[data-testid="card-card-1"]')).toBeVisible();
  });
});
