import { expect, test } from "@playwright/test";

const routes = ["/", "/heritage", "/craft", "/collections", "/atelier", "/contact"];

test("all six pages render complete, readable layouts at desktop and mobile widths", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const width of [1920, 1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: width > 760 ? 1000 : 844 });
    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status(), route).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      // Native lazy-loaded images are checked by scrolling through the editorial.
      await page.evaluate(async () => {
        const images = Array.from(document.images);
        for (const image of images) { image.loading = "eager"; }
        await Promise.all(images.map(image => image.decode().catch(() => {})));
      });
      const broken = await page.evaluate(() => Array.from(document.images).filter(image => !image.complete || image.naturalWidth === 0).map(image => image.src));
      expect(broken, `${route} at ${width}px`).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `${route} at ${width}px overflows`).toBe(true);
      const links = await page.locator('main a[href^="/"]').evaluateAll(anchors => anchors.map(a => a.getAttribute("href")!.split(/[?#]/)[0]));
      expect(links.every(link => routes.includes(link)), `Unresolved links on ${route}`).toBe(true);
    }
  }
  expect(errors).toEqual([]);
});

test("mobile menu traps focus, supports Escape, and navigates", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const opener = page.getByRole("button", { name: "Open navigation" });
  await opener.click();
  const dialog = page.getByRole("dialog", { name: "Main navigation" });
  await expect(dialog).toBeVisible();
  await page.getByRole("button", { name: "Close navigation" }).focus();
  await page.keyboard.press("Shift+Tab");
  expect(await page.evaluate(() => Boolean(document.activeElement?.closest("dialog")))).toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(opener).toBeFocused();
  await opener.click();
  await dialog.getByRole("link", { name: "Our Heritage", exact: true }).click();
  await expect(page).toHaveURL(/\/heritage$/);
  await expect(dialog).not.toBeVisible();
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");
});

test("consultation validates fields and never simulates a sent enquiry", async ({ page }) => {
  await page.goto("/contact?service=signature");
  await expect(page.getByLabel("Your interest")).toHaveValue("signature");
  await page.getByRole("button", { name: "REVIEW DEMONSTRATION ENQUIRY" }).click();
  await expect(page.getByText("Please enter your full name (2–120 characters).")).toBeVisible();
  await expect(page.getByLabel("Full name")).toBeFocused();
  await page.getByLabel("Full name").fill("Test Visitor");
  await page.getByLabel("Email address").fill("visitor@example.com");
  await page.getByLabel("I agree to my details").check();
  const requests: string[] = [];
  page.on("request", request => { if (request.url().includes("/api/consultation")) requests.push(request.url()); });
  await page.getByRole("button", { name: "REVIEW DEMONSTRATION ENQUIRY" }).click();
  await expect(page.getByRole("form", { name: "Consultation enquiry" }).getByRole("alert")).toContainText("Your enquiry has not been sent or stored");
  expect(requests).toHaveLength(0);
  await expect(page.getByLabel("Full name")).toHaveValue("Test Visitor");
});

test("enquiry API rejects invalid input and reports missing delivery configuration", async ({ request }) => {
  const invalid = await request.post("/api/consultation", { data: { name: 42 } });
  expect(invalid.status()).toBe(400);
  const values = { name: "Test Visitor", email: "visitor@example.com", phone: "", date: "", service: "classic", message: "Test only", consent: true, website: "" };
  const invalidDate = await request.post("/api/consultation", { data: { ...values, date: "2027-02-30" } });
  expect(invalidDate.status()).toBe(422);
  const demo = await request.post("/api/consultation", { data: values });
  expect(demo.status()).toBe(503);
  expect((await demo.json()).message).toContain("not been sent or stored");
  const otherOrigin = await request.post("/api/consultation", { data: values, headers: { Origin: "https://unrelated.example" } });
  expect(otherOrigin.status()).toBe(403);
});

test("reduced motion leaves essential content visible and screenshots capture both compositions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    const images = Array.from(document.images);
    images.forEach(image => { image.loading = "eager"; });
    await Promise.all(images.map(image => image.decode().catch(() => {})));
  });
  await expect(page.locator("h1")).toBeVisible();
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
  await page.screenshot({ path: ".preview/home-desktop.png", fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(async () => { await Promise.all(Array.from(document.images).map(image => image.decode().catch(() => {}))); });
  await page.screenshot({ path: ".preview/home-mobile.png", fullPage: true });
  await page.goto("/contact");
  await page.screenshot({ path: ".preview/contact-mobile.png", fullPage: true });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width > 760 ? 1000 : 844 });
    for (const route of routes.slice(1)) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: `.preview/${route.slice(1)}-${width}.png` });
    }
  }
});

test("missing media retains an accessible designed fallback", async ({ page }) => {
  await page.route("**/_next/image?**", route => route.abort());
  await page.goto("/");
  await expect(page.locator(".home-hero .media-unavailable")).toBeVisible();
  await expect(page.locator("h1")).toBeVisible();
});
