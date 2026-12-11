import { test, expect } from "@playwright/test";

test("mobile menu contains focus, supports Escape, and restores its trigger", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/contact/");
  const trigger = page.getByRole("button", { name: "Open navigation menu" });
  const menu = page.getByRole("dialog", { name: "Navigation menu" });
  await trigger.click();
  await expect(menu).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Close navigation menu" }),
  ).toBeFocused();
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  await page.keyboard.press("Shift+Tab");
  await expect(
    menu.getByRole("link", { name: "Open resume in a new tab" }),
  ).toBeFocused();
  for (let i = 0; i < 12; i += 1) {
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(() =>
        Boolean(document.activeElement.closest("#mobile-navigation")),
      ),
    ).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(menu).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");

  await trigger.click();
  await menu.getByRole("link", { name: "About", exact: true }).click();
  await expect(menu).not.toBeVisible();
  await expect(page.locator("main h1")).toBeFocused();
  await expect(page).toHaveTitle("About | Zackary Brown");
});

test("skip link and lazy route changes hand focus to the new content", async ({
  page,
}) => {
  await page.goto("/contact/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to main content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  const nav = page.getByRole("navigation", { name: "Primary", exact: true });
  await nav.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page.locator("main h1")).toHaveText(
    "Frontend work built for real use, not just demos.",
  );
  await expect(page.locator("main h1")).toBeFocused();
  await nav.getByRole("link", { name: "About", exact: true }).click();
  await expect(page.locator("main h1")).toBeFocused();
  await page.goBack();
  await expect(page).toHaveTitle("Projects | Zackary Brown");
  await expect(page.locator("main h1")).toBeFocused();
});

test("hero selection pauses rotation, explicit play resumes, and pause persists", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/");
  const carousel = page.getByRole("region", {
    name: "Featured project previews",
  });
  const active = carousel.locator('a[data-position="active"]');
  await carousel
    .getByRole("button", { name: "Show The Futons preview" })
    .click();
  await expect(active).toHaveAttribute(
    "aria-label",
    "View The Futons case study",
  );
  await expect(
    carousel.getByRole("button", { name: "Show The Futons preview" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.clock.runFor(12000);
  await expect(active).toHaveAttribute(
    "aria-label",
    "View The Futons case study",
  );
  await carousel
    .getByRole("button", { name: "Play automatic project previews" })
    .click();
  await page.getByRole("link", { name: "View projects", exact: true }).focus();
  await page.mouse.move(0, 0);
  await page.clock.runFor(6500);
  await expect(active).toHaveAttribute(
    "aria-label",
    "View JustMalikBeats case study",
  );
  await carousel
    .getByRole("button", { name: "Pause automatic project previews" })
    .click();
  await page.getByRole("link", { name: "View projects", exact: true }).focus();
  await page.mouse.move(0, 0);
  await page.clock.runFor(13000);
  await expect(active).toHaveAttribute(
    "aria-label",
    "View JustMalikBeats case study",
  );
});

test("reduced motion starts paused and the headline retains real word spaces", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(
    page.getByRole("button", { name: "Play automatic project previews" }),
  ).toBeVisible();
  expect(await page.locator("h1").textContent()).toBe(
    "Clean frontend interfaces that ship fast.",
  );
  for (const word of await page.locator(".hero-title__word").all()) {
    await expect(word).toHaveCSS("opacity", "1");
  }
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 900 });
    await page.reload({ waitUntil: "networkidle" });
    const bounds = await page.evaluate(() => ({
      cardBottom: document
        .querySelector('[data-position="active"]')
        .getBoundingClientRect().bottom,
      controlsTop: document
        .querySelector(".hero-preview-controls")
        .getBoundingClientRect().top,
    }));
    expect(bounds.controlsTop).toBeGreaterThan(bounds.cardBottom + 8);
  }
});

test("contact introduction clears the fixed header at mobile and tablet widths", async ({
  page,
}) => {
  await page.goto("/contact/");
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 900 });
    await page.reload({ waitUntil: "networkidle" });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    const bounds = await page.evaluate(() => ({
      header: document.querySelector("header").getBoundingClientRect().bottom,
      kicker: document
        .querySelector(".contact-section .section-kicker")
        .getBoundingClientRect().top,
    }));
    expect(bounds.kicker).toBeGreaterThan(bounds.header + 15);
  }
});

test("a mounted detail view survives invalid IDs and malformed numeric IDs", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/project/1/");
  await expect(page.locator("main h1")).toHaveText("JustMalikBeats");
  await page.evaluate(() => {
    history.pushState(null, "", "/project/not-a-project");
    dispatchEvent(new PopStateEvent("popstate"));
  });
  await expect(page).toHaveURL(/\/project\/?$/);
  await expect(page.locator("main h1")).toContainText("Frontend work");
  await page.goto("/project/1abc");
  await expect(page).toHaveURL(/\/project\/?$/);
  await expect(page.locator("main h1")).toContainText("Frontend work");
  expect(errors).toEqual([]);
});

test("sharing metadata works in raw route HTML and after client navigation", async ({
  page,
  request,
}) => {
  const response = await request.get("/project/1/");
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toContain("<title>JustMalikBeats | Zackary Brown</title>");
  expect(html).toContain(
    'property="og:title" content="JustMalikBeats | Zackary Brown"',
  );
  expect(html).toContain('name="twitter:card" content="summary_large_image"');
  expect(html).toContain(
    'rel="canonical" href="https://zackarybrown.net/project/1/"',
  );
  expect(html.match(/<title>/g)).toHaveLength(1);
  expect(
    (await request.get("/social-preview.png")).headers()["content-type"],
  ).toContain("image/png");

  await page.goto("/project/1/");
  await page
    .getByRole("navigation", { name: "Primary", exact: true })
    .getByRole("link", { name: "Contact", exact: true })
    .click();
  await expect(page).toHaveTitle("Contact | Zackary Brown");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://zackarybrown.net/social-preview.png",
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://zackarybrown.net/contact/",
  );
});
