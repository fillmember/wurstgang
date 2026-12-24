import { defineConfig } from "cf/config";

// old.yee.dog. Nothing deploys it automatically: run pnpm install && pnpm run deploy in this folder.
export default defineConfig({
  worker: {
    name: "wurstgang-old",
    compatibilityDate: "2026-12-01",
    domains: ["old.yee.dog"],
    workersDev: true,
    assets: { notFoundHandling: "none" },
  },
});
