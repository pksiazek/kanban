import { test, expect } from "@playwright/test";

test.describe("Kanban board", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("loads with seeded columns and cards", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Project Board" })).toBeVisible();
    await expect(page.getByTestId("column-col-1")).toBeVisible();
    await expect(page.getByTestId("column-col-5")).toBeVisible();
    await expect(page.getByText("Research competitors")).toBeVisible();
    await expect(page.getByText("Ship MVP")).toBeVisible();
  });

  test("renames a column", async ({ page }) => {
    await page.getByTestId("column-title-col-1").click();
    const input = page.getByTestId("column-title-input-col-1");
    await input.fill("Ideas");
    await input.press("Enter");
    await expect(page.getByTestId("column-title-col-1")).toContainText("Ideas");
  });

  test("adds a card to a column", async ({ page }) => {
    const column = page.getByTestId("column-col-2");
    await column.getByTestId("add-card-btn-col-2").click();
    const form = column.getByTestId("add-card-form");
    await form.getByLabel("Card title").fill("E2E test card");
    await form.getByLabel("Card details").fill("Created by Playwright");
    await form.getByTestId("submit-add-card").click();
    await expect(column.getByText("E2E test card")).toBeVisible();
    await expect(column.getByText("Created by Playwright")).toBeVisible();
  });

  test("deletes a card", async ({ page }) => {
    await page.getByTestId("delete-card-card-1").click();
    await expect(page.getByText("Research competitors")).not.toBeVisible();
  });

  test("drags a card between columns", async ({ page }) => {
    const card = page.getByTestId("card-card-3");
    const targetColumn = page.getByTestId("column-col-5");

    const cardBox = await card.boundingBox();
    const colBox = await targetColumn.boundingBox();
    if (!cardBox || !colBox) throw new Error("Could not get bounding boxes");

    const startX = cardBox.x + cardBox.width / 2;
    const startY = cardBox.y + cardBox.height / 2;
    const endX = colBox.x + colBox.width / 2;
    const endY = colBox.y + 120;

    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(startX + 15, startY + 5, { steps: 3 });
    await page.mouse.move(endX, endY, { steps: 15 });
    await page.mouse.up();

    await expect(
      targetColumn.getByText("Set up project scaffold")
    ).toBeVisible({ timeout: 10000 });
    await expect(
      page.getByTestId("column-col-2").getByText("Set up project scaffold")
    ).not.toBeVisible();
  });
});
