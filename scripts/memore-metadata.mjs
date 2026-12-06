import { readFile } from "node:fs/promises";

export const memoReMetadata = JSON.parse(
  await readFile(new URL("../src/data/memoreLaunch.json", import.meta.url), "utf8"),
);

export const memoReAlternates = Object.values(memoReMetadata)
  .map(({ path, language }) => `<link rel="alternate" hreflang="${language}" href="https://playxeld.com${path}" />`)
  .join("\n");
