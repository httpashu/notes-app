#!/usr/bin/env node
/**
 * Starts Expo with a reachable dev-server URL for physical devices.
 * Expo sometimes picks 192.0.0.x (virtual/VPN) — we prefer real Wi‑Fi LAN IPs.
 */
const { execSync, spawn } = require("child_process");
const os = require("os");

function isValidDeviceIp(ip) {
  if (!ip || ip === "127.0.0.1") return false;
  if (/^192\.0\.0\./.test(ip)) return false;
  if (ip.startsWith("169.254.")) return false;
  return /^(192\.168\.|10\.|172\.(1[6-9]|2[0-9]|3[01])\.)/.test(ip);
}

function getMacWifiIp() {
  for (const iface of ["en0", "en1"]) {
    try {
      const ip = execSync(`ipconfig getifaddr ${iface}`, {
        encoding: "utf8",
      }).trim();
      if (isValidDeviceIp(ip)) return ip;
    } catch {
      /* interface unavailable */
    }
  }
  return null;
}

function getLanIpFromOs() {
  for (const assignments of Object.values(os.networkInterfaces())) {
    for (const a of assignments || []) {
      if (a.family !== "IPv4" || a.internal) continue;
      if (isValidDeviceIp(a.address)) return a.address;
    }
  }
  return null;
}

const expoArgs = process.argv.slice(2);
const useTunnel =
  expoArgs.includes("--tunnel") || process.env.EXPO_USE_TUNNEL === "1";
const filteredArgs = expoArgs.filter((a) => a !== "--tunnel");

const manualIp = process.env.EXPO_DEV_LAN_IP?.trim();
const lanHost =
  manualIp && isValidDeviceIp(manualIp)
    ? manualIp
    : getMacWifiIp() || getLanIpFromOs();

function runExpo(extraEnv, args) {
  const child = spawn("npx", ["expo", "start", ...args], {
    stdio: "inherit",
    env: { ...process.env, ...extraEnv },
    shell: true,
  });
  child.on("exit", (code) => process.exit(code ?? 0));
}

if (useTunnel) {
  console.log("Starting with tunnel (works across networks, slower)…");
  console.log("Tip: stop other Metro instances so port 8081 is free.");
  runExpo({}, ["--tunnel", "--port", "8081", ...filteredArgs]);
} else if (lanHost) {
  console.log(`Using LAN IP ${lanHost} — phone must be on the same Wi‑Fi.`);
  console.log("Override: EXPO_DEV_LAN_IP=192.168.x.x npm start");
  console.log("VPN / different network: npm run start:tunnel");
  runExpo(
    { REACT_NATIVE_PACKAGER_HOSTNAME: lanHost },
    ["--lan", "--port", "8081", ...filteredArgs]
  );
} else {
  console.warn(
    "No usable Wi‑Fi IP (only virtual addresses like 192.0.0.2). Using tunnel…"
  );
  runExpo({}, ["--tunnel", "--port", "8081", ...filteredArgs]);
}
