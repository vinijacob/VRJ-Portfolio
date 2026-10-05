import { readFileSync } from "node:fs";

const loadDictionary = (language) =>
  JSON.parse(
    readFileSync(
      new URL(`../src/i18n/${language}.json`, import.meta.url),
      "utf8",
    ),
  );

const flattenKeys = (node, prefix = "") =>
  Object.entries(node).flatMap(([key, value]) =>
    typeof value === "object" && value !== null
      ? flattenKeys(value, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );

const ptKeys = new Set(flattenKeys(loadDictionary("pt")));
const enKeys = new Set(flattenKeys(loadDictionary("en")));

const missingInEn = [...ptKeys].filter((key) => !enKeys.has(key));
const missingInPt = [...enKeys].filter((key) => !ptKeys.has(key));

if (missingInEn.length || missingInPt.length) {
  if (missingInEn.length) console.error("Missing in en.json:", missingInEn);
  if (missingInPt.length) console.error("Missing in pt.json:", missingInPt);
  process.exit(1);
}

console.log(`i18n OK: ${ptKeys.size} keys in sync.`);
