const { execSync, spawn } = require("child_process");
const http = require("http");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..");
const homeUrl = "http://localhost:3000/home";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function killPort3000() {
  try {
    const output = execSync("netstat -ano | findstr :3000", {
      cwd: projectRoot,
      stdio: ["ignore", "pipe", "ignore"],
      encoding: "utf8",
      shell: "cmd.exe",
    });

    const pids = new Set();
    for (const line of output.split(/\r?\n/)) {
      if (!line.includes("LISTENING")) continue;
      const parts = line.trim().split(/\s+/);
      const pid = parts[parts.length - 1];
      if (/^\d+$/.test(pid)) pids.add(pid);
    }

    for (const pid of pids) {
      try {
        execSync(`taskkill /F /PID ${pid}`, {
          cwd: projectRoot,
          stdio: "ignore",
          shell: "cmd.exe",
        });
      } catch {
        // Ignore failures for already-exited processes.
      }
    }
  } catch {
    // Nothing listening on 3000.
  }
}

function isHomeUp() {
  return new Promise((resolve) => {
    const req = http.get(homeUrl, (res) => {
      res.resume();
      resolve(Boolean(res.statusCode && res.statusCode < 500));
    });

    req.on("error", () => resolve(false));
    req.setTimeout(1500, () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function waitUntilUp(maxAttempts = 90) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    if (await isHomeUp()) return true;
    process.stdout.write(".");
    await sleep(1000);
  }
  return false;
}

function openBrowser() {
  spawn("cmd.exe", ["/c", "start", "", homeUrl], {
    cwd: projectRoot,
    detached: true,
    stdio: "ignore",
  }).unref();
}

function startDetachedServer() {
  // Start in a separate persistent cmd window that stays open
  const child = spawn("cmd.exe", ["/k", "npm start"], {
    cwd: projectRoot,
    detached: true,
    stdio: "ignore",
    windowsHide: false,
  });
  child.unref();
}

async function main() {
  console.log("🔄 Restarting dev server on port 3000...");
  killPort3000();
  await sleep(1000);
  startDetachedServer();

  console.log("⏳ Waiting for server to start");
  const ready = await waitUntilUp();
  if (!ready) {
    console.error(
      "\n❌ Server did not become ready on http://localhost:3000/home",
    );
    process.exit(1);
  }

  openBrowser();
  console.log("\n✅ Server is up at http://localhost:3000/home");
  console.log(
    "💡 Tip: Keep the cmd window (labeled 'npm start') open for the server to stay running.",
  );
}

main();
