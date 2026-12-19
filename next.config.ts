import type { NextConfig } from "next";
import os from "node:os";

// Automatically detect the active local network IPv4 address assigned to this machine
function getLocalNetworkIp(): string | undefined {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name] || []) {
      if (iface.family === "IPv4" && !iface.internal) {
        return iface.address;
      }
    }
  }
  return undefined;
}

const networkIp = getLocalNetworkIp();

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: {
    agentUpgrade: "security",
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Automatically assign the single active network IP for mobile dev access
  allowedDevOrigins: networkIp ? [networkIp] : [],
};

export default nextConfig;

