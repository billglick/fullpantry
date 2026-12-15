import { defineConfig, devices } from "@playwright/test";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/* The app is fully static — serve the repo root and drive it like a phone:
   mobile viewport, no service worker (SW behavior is covered by the static
   gates; blocking it keeps these specs hermetic), and every spec blocks
   requests that leave 127.0.0.1 so CI never depends on coveredcart.com being
   up — the app's in-repo data/ fallback path is what gets exercised. */
export default defineConfig({
  testDir: ".",
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  timeout: 60000,
  use: {
    baseURL: "http://127.0.0.1:8123",
    serviceWorkers: "block",
    viewport: { width: 390, height: 844 },
    trace: "retain-on-failure",
  },
  webServer: {
    command: "python3 -m http.server 8123 --bind 127.0.0.1",
    cwd: ROOT,
    url: "http://127.0.0.1:8123/index.html",
    reuseExistingServer: !process.env.CI,
    timeout: 30000,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], viewport: { width: 390, height: 844 } },
    },
  ],
});
