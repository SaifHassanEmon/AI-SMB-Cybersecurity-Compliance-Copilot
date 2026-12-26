import { spawn } from "node:child_process";

const PORT = Number(process.env.VERIFY_PORT || 3456);
const BASE_URL = process.env.BASE_URL || `http://127.0.0.1:${PORT}`;
const SKIP_SPAWN = Boolean(process.env.BASE_URL);

const ROUTES = [
  "/",
  "/features",
  "/demo-user",
  "/demo-admin",
  "/prompt",
  "/documentation",
  "/docs",
  "/presentation",
  "/pitchdeck",
  "/architecture",
  "/data",
  "/security",
  "/admin",
  "/audit",
];

async function waitForServer(timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE_URL}/`);
      if (res.status >= 200 && res.status < 500) return true;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  return false;
}

async function run() {
  let proc = null;
  try {
    if (!SKIP_SPAWN) {
      proc = spawn("npx.cmd", ["next", "start", "-p", String(PORT), "-H", "127.0.0.1"], {
        stdio: "pipe",
        shell: true,
      });
      const ready = await waitForServer(25000);
      if (!ready) {
        throw new Error(`Local server failed to start on ${BASE_URL}`);
      }
    }

    let failed = 0;
    console.log(`\nChecking ${ROUTES.length} routes against ${BASE_URL} ...\n`);
    for (const route of ROUTES) {
      const res = await fetch(`${BASE_URL}${route}`, { redirect: "manual" });
      const html = await res.text();
      const ok = res.status === 200 && html.includes("ComplianceShield");
      console.log(
        `${ok ? "PASS" : "FAIL"}  ${res.status}  ${route.padEnd(16)} (${html.length} bytes)`
      );
      if (!ok) failed++;
    }

    if (failed > 0) {
      process.exitCode = 1;
      console.error(`\n${failed} route check(s) failed.`);
    } else {
      console.log(`\nALL ${ROUTES.length} ROUTES PASSED HTTP 200!\n`);
    }
  } finally {
    if (proc && proc.pid) {
      try {
        if (process.platform === "win32") {
          spawn("taskkill", ["/pid", String(proc.pid), "/T", "/F"], { stdio: "ignore" });
        } else {
          proc.kill("SIGTERM");
        }
      } catch {
        // ignore cleanup error
      }
    }
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
