import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  turbopack: {
    root: __dirname,
  },
  ...(process.env.DOCKER_BUILD === "1"
    ? { experimental: { cpus: 1, workerThreads: false } }
    : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
