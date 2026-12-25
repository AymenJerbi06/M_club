import { expect, test, type Page } from "@playwright/test";

const PAGES = ["", "/training", "/piscine", "/spa", "/classes", "/coaches", "/kids", "/sports", "/cantine", "/events", "/membership", "/about", "/contact"];
/** Opens a page and waits until it answers to touch. */
const open = async (page: Page, path: string) => { await page.goto(path); await page.waitForFunction(() => (window as unknown as { mclubStage?: boolean }).mclubStage); };
const phone = (page: Page) => (page.viewportSize()?.width ?? 0) < 760;

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("mclub_in", "1")); // the opening plays once a session
});

for (const lang of ["fr", "en", "ar"]) for (const path of PAGES) {
  test(`/${lang}${path} fits the screen`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
    expect((await page.goto(`/${lang}${path}`))?.status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);
    const found = await page.evaluate(async () => {
      const out: string[] = [], root = document.documentElement;
      for (let y = 0; y < root.scrollHeight; y += innerHeight * 0.8) { scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 20)); }
      const seen = (e: Element) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== "hidden" && !e.closest("[inert], .vh, dialog:not([open])"); };
      if (root.scrollWidth > innerWidth) out.push("sideways scroll");
      if (document.querySelectorAll("h1").length !== 1) out.push("needs one h1");
      for (const e of document.querySelectorAll("a, button, input, summary")) {
        const r = e.getBoundingClientRect();
        if (innerWidth < 760 && seen(e) && Math.min(r.width, r.height) < 44 && !e.closest("p, .ft-cols, .ft-end, .langs")) out.push(`small to press: ${e.textContent?.trim().slice(0, 30)} ${Math.round(r.width)}x${Math.round(r.height)}`);
      }
      for (const e of document.querySelectorAll("input, textarea")) if (seen(e) && parseFloat(getComputedStyle(e).fontSize) < 16) out.push("iPhone would zoom on a field");
      for (const e of document.querySelectorAll("img:not([alt])")) out.push(`no alt: ${(e as HTMLImageElement).src}`);
      return out;
    });
    expect(found).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("an address without a language goes to the visitor's own, and old addresses still work", async ({ browser, baseURL }) => {
  for (const [locale, from, to] of [["fr-FR", "/", "/fr"], ["ar-TN", "/", "/ar"], ["en-GB", "/membership", "/en/membership"], ["de-DE", "/", "/fr"], ["fr-FR", "/cantine/menu", "/fr/cantine"], ["fr-FR", "/facilities", "/fr/about"], ["fr-FR", "/location", "/fr/contact"]]) {
    const context = await browser.newContext({ locale, baseURL }), page = await context.newPage();
    await page.goto(from); expect(new URL(page.url()).pathname).toBe(to); await context.close();
  }
});

test("the menu opens, forgives a typo, and gives the focus back", async ({ page }) => {
  await open(page, "/fr/training");
  const button = page.locator(".hd-menu"); await button.click();
  await expect(page.locator("#menu")).toBeVisible(); await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.locator(".find input").fill("yaga"); await expect(page.locator(".found")).toContainText("Yoga");
  await page.keyboard.press("Escape"); await expect(button).toHaveAttribute("aria-expanded", "false"); await expect(button).toBeFocused();
  await expect(page.locator("#menu")).toHaveAttribute("inert", "");
});

test("the barbell finds the right membership", async ({ page }) => {
  await open(page, "/fr/membership"); const card = page.locator(".lb-out");
  await expect(card).toContainText("Accès Fitness", { ignoreCase: true });
  await page.locator(".lb-item[data-id=pool]").click(); await expect(card).toContainText("Accès Global", { ignoreCase: true });
  await page.locator(".lb-item[data-id=gym]").click(); await expect(card).toContainText("Accès Piscine", { ignoreCase: true });
  expect(decodeURIComponent((await card.locator("a[href*='wa.me']").getAttribute("href")) ?? "")).toContain("Piscine");
});

test("the trial ticket writes the message", async ({ page }) => {
  await open(page, "/fr"); const form = page.locator("#essai");
  await form.locator("input").fill("Sami"); await form.getByRole("button", { name: "La piscine" }).click();
  await expect(form.locator(".tk-name")).toHaveText("Sami");
  const text = decodeURIComponent((await form.locator("a[href*='wa.me']").getAttribute("href")) ?? ""); expect(text).toContain("Sami"); expect(text).toContain("La piscine");
});

test("the timetable changes day and opens a class", async ({ page }) => {
  await open(page, "/fr/classes"); const plan = page.locator("#plan");
  await plan.locator(".bd-days button").nth(1).click(); const first = plan.locator(".bk:visible").first(); await first.click();
  await expect(first).toHaveClass(/on/);
});

test("on phones the bar stays out of the first screen and comes back", async ({ page }) => {
  await open(page, "/fr"); test.skip(!phone(page)); const bar = page.locator(".bar");
  await expect(bar).toHaveClass(/away/); await page.mouse.wheel(0, 1600).catch(() => page.evaluate(() => scrollTo(0, 1600))); await page.evaluate(() => scrollTo(0, 1500)); await page.waitForTimeout(200); await page.evaluate(() => scrollTo(0, 1400)); await expect(bar).not.toHaveClass(/away/);
});
