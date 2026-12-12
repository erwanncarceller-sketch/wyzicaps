import { readFile } from "node:fs/promises";
import { placeholderPatterns } from "./secret-rules.mjs";
const requiredFiles = ["content/site.ts", "content/legal.ts"];
const findings = [];
for (const file of requiredFiles) {
  const content = await readFile(file, "utf8");
  for (const pattern of placeholderPatterns) {
    if (pattern.test(content)) findings.push(`${file} contient encore une valeur provisoire (${pattern.source}).`);
  }
}
// Propriété intellectuelle de Riot Games : la politique « Legal Jibber Jabber » interdit tout projet commercial
// (et l'usage des noms de champions comme marque) sans licence écrite. Une boutique ne peut donc pas être publiée ainsi.
const fanArt = JSON.parse(await readFile("content/fan-art.json", "utf8"));
const products = await readFile("content/products.ts", "utf8");
if (fanArt.enabled === true) {
  findings.push("content/fan-art.json active les illustrations League of Legends (© Riot Games) : usage commercial interdit sans licence écrite de Riot Games.");
}
if (/champion:\s*"/.test(products)) {
  findings.push("content/products.ts associe des produits à des champions de League of Legends : marques de Riot Games, à retirer ou à couvrir par une licence avant publication.");
}
if (findings.length > 0) {
  for (const finding of findings) console.error(`- ${finding}`);
  console.error("Publication bloquée : complétez et vérifiez les informations éditoriales, légales et de propriété intellectuelle.");
  process.exitCode = 1;
} else {
  console.log("Contrôle de publication réussi : aucun marqueur provisoire détecté.");
}
