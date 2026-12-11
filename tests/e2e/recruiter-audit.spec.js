import { test, expect } from "@playwright/test";
import { existsSync } from "node:fs";

const coreRoutes = ["/", "/about/", "/resume/", "/project/", "/contact/"];
const projectRoutes = Array.from(
  { length: 15 },
  (_, index) => `/project/${index + 1}/`,
);
const auditedRoutes = [...coreRoutes, ...projectRoutes, "/404/"];

for (const viewport of [
  { name: "desktop", width: 1440, height: 1000 },
  { name: "mobile", width: 390, height: 844 },
]) {
  test(`recruiter routes render cleanly at ${viewport.name} widths`, async ({
    page,
    request,
  }) => {
    const runtimeErrors = [];
    page.on("pageerror", (error) => runtimeErrors.push(error.message));
    await page.setViewportSize(viewport);

    for (const route of auditedRoutes) {
      const response = await request.get(route);
      expect(response.status(), `${route} should be served`).toBe(200);

      await page.goto(route, { waitUntil: "networkidle" });
      await expect(page.locator("main h1"), `${route} should have a heading`).toHaveCount(
        1,
      );

      const layout = await page.evaluate(() => ({
        bodyWidth: document.body.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
        brokenImages: [...document.images]
          .filter((image) => image.complete && image.naturalWidth === 0)
          .map((image) => image.src),
      }));

      expect(
        layout.bodyWidth,
        `${route} should not overflow horizontally`,
      ).toBeLessThanOrEqual(layout.viewportWidth + 1);
      expect(layout.brokenImages, `${route} should not have broken images`).toEqual(
        [],
      );
    }

    expect(runtimeErrors).toEqual([]);
  });
}

test("recruiter résumé actions use the supplied PDF", async ({
  page,
  request,
}) => {
  for (const route of ["/", "/resume/", "/project/"]) {
    await page.goto(route);
    await expect(
      page.getByRole("link", { name: /open resume in a new tab/i }).first(),
    ).toHaveAttribute("href", "/resume/Zackary-Brown-Resume.pdf");
  }

  const response = await request.get("/resume/Zackary-Brown-Resume.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
});

test("made-up routes stay out of the static build", async ({ page }) => {
  expect(existsSync("build/definitely-not-a-real-route/index.html")).toBe(false);

  await page.goto("/definitely-not-a-real-route/");
  await expect(page).toHaveURL(/\/404\/?$/);
  await expect(page.locator("main h1")).toHaveText("404");
  await expect(page.getByText("Sorry, This page isn't available")).toBeVisible();
});
