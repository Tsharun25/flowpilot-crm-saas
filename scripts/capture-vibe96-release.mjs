import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const baseUrl = process.env.DEMO_URL ?? "http://localhost:3000";
const directory = "marketplace-assets/vibe96-v1.6";
const viewport = { width: 1920, height: 1080 };
const captureStyle = `
  nextjs-portal { display: none !important; }
  [data-testid="client-card"] p[title*="@"], [data-testid="profile-email"] { display: none !important; }
  input[type="email"]::placeholder { color: transparent !important; }
`;

await mkdir(directory, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
});
const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
const page = await context.newPage();

async function open(target, pathname) {
  const response = await target.goto(new URL(pathname, baseUrl).href, { waitUntil: "networkidle" });
  if (!response?.ok() || new URL(target.url()).pathname !== pathname) {
    throw new Error(`Could not capture ${pathname}: ${response?.status()} ${target.url()}`);
  }
  await target.locator("h1").waitFor();
  await target.evaluate(() => document.fonts.ready);
}

async function capture(target, filename) {
  await target.screenshot({ path: `${directory}/${filename}.png`, animations: "disabled", style: captureStyle });
}

try {
  await open(page, "/login");
  await page.getByRole("button", { name: /owner demo/i }).click();
  await page.waitForURL("**/dashboard");
  if (!(await page.getByRole("status").filter({ hasText: "Read-only demo" }).count())) {
    throw new Error("Marketplace captures require the synthetic read-only demo workspace.");
  }

  const productScreens = [
    ["02-workspace-overview", "/dashboard", "workspace-overview"],
    ["03-client-pipeline", "/dashboard/clients", "client-pipeline"],
    ["04-project-delivery", "/dashboard/projects", "project-delivery"],
    ["05-task-board", "/dashboard/tasks", "task-board"],
    ["06-analytics", "/dashboard/analytics", "analytics"],
  ];
  for (const [filename, pathname] of productScreens) {
    await open(page, pathname);
    await capture(page, filename);
  }

  if (process.argv.includes("--refresh-product-previews")) {
    for (const [filename, , assetName] of productScreens) {
      await copyFile(`${directory}/${filename}.png`, `public/product/${assetName}-round4.png`);
    }
  }

  await context.clearCookies();
  await open(page, "/login");
  await capture(page, "07-role-demo-login");
  await page.getByRole("button", { name: /admin demo/i }).click();
  await page.waitForURL("**/dashboard");
  await open(page, "/dashboard/settings");
  await capture(page, "09-admin-settings");
  await context.clearCookies();

  const imageData = async (filename) =>
    `data:image/png;base64,${await readFile(`${directory}/${filename}.png`, "base64")}`;
  const overview = await imageData("02-workspace-overview");


  await page.setViewportSize({ width: 1280, height: 720 });
  await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><title>FlowPilot CRM cover</title><style>
    * { box-sizing: border-box }
    body { margin: 0; font-family: system-ui,sans-serif; color: #f9fff5; background: #103c32; }
    main { position: relative; height: 720px; overflow: hidden; padding: 54px 55px;
      background: radial-gradient(ellipse at 90% 20%,#387b60,transparent 58%); }
    h1 { font-size: 89px; letter-spacing: -7px; line-height: 1; margin: 31px 0 13px; }
    h1 span { font: italic 75px Georgia,serif; letter-spacing: -5px; color: #d3eeab; }
    header,footer { font-size: 17px; letter-spacing: .02em; }
    header { color: #d3eeab; }
    p { max-width: 450px; font: 40px/1.1 Georgia,serif; margin: 32px 0; }
    ul { list-style: none; padding: 0; margin-top: 40px; }
    li { width: 310px; padding: 12px 0; border-top: 1px solid #ffffff40; font-size: 20px; }
    footer { position: absolute; bottom: 37px; }
    img { position: absolute; width: 784px; top: 214px; right: 46px; border: 8px solid #cce7c8;
      border-radius: 18px; box-shadow: 0 28px 70px #062b22; }
  </style><main>
    <header>Self-hosted software for agencies</header><h1>FlowPilot <span>CRM</span></h1>
    <p>Manage the deal.<br>Deliver the project.</p>
    <ul><li>Client pipeline</li><li>Project delivery</li><li>Kanban task boards</li></ul>
    <footer>Next.js · TypeScript · MongoDB · Prisma</footer>
    <img src="${overview}" alt="FlowPilot workspace overview">
  </main></html>`);
  await capture(page, "01-cover");

  await page.setViewportSize({ width: 1080, height: 1080 });
  await open(page, "/");
  await capture(page, "08-landing-square");
  for (const filename of [...productScreens.map(([name]) => name), "07-role-demo-login", "09-admin-settings"]) {
    const reduced = await page.evaluate(async (src) => {
      const source = new Image();
      source.src = src;
      await source.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 1280;
      canvas.height = 720;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(source, 0, 0, 1280, 720);
      return canvas.toDataURL("image/png").split(",")[1];
    }, await imageData(filename));
    await writeFile(`${directory}/${filename}.png`, Buffer.from(reduced, "base64"));
  }

} finally {
  await browser.close();
}
