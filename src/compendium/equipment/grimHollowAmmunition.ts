import type { GearItem } from "./types";

type AmmunitionRow = [id: string, name: string, price: number, weight: number, description: string];

const changedDamage = (type: string) => `Verursacht ${type} anstelle des normalen Schadentyps. Die maximale Reichweite halbiert sich.`;
const ranging = "Die normale Reichweite steigt um 50 %.";
const whistling = "Verursacht Wuchtschaden und ist im Flug bis 90 m hörbar. Die maximale Reichweite halbiert sich.";
const alchemical = "Normale und maximale Reichweite halbieren sich. Bei einem Treffer kommt zum normalen Schaden der Effekt der gewählten Füllung hinzu. Säure, Alchemistenfeuer und Weihwasser wirken dabei ohne Rettungswurf. Die Munition geht auch bei einem Fehlschlag verloren.";
const specialized = "Wähle bei Erwerb eine Eigenschaft: rüstungsbrechend, gesegnet, brutal, entweiht oder Brandmunition. Nur eine Eigenschaft je Projektil. Rüstungsbrechend: +1 auf den Angriff gegen ein gerüstetes Ziel oder RK 18+. Brutal: Kritisch bei 19–20 (oder erweiterter Kritbereich um 1) und ein zusätzlicher Waffenschadenswürfel beim Krit. Gesegnet: Strahlenschaden statt normalem Schaden. Feenwesen, Unholde und Untote verlieren 3 m Bewegung bis Ende ihres nächsten Zugs und Reaktionen bis zu dessen Beginn. Entweiht: Dasselbe mit nekrotischem Schaden gegen Himmlische, Humanoide und Pflanzen. Brandmunition: +1W4 Feuerschaden bei Treffer.";

const rows: AmmunitionRow[] = [
  ["impact-arrow", "Wuchtpfeil", 0.05, 0.1, changedDamage("Wuchtschaden")],
  ["impact-bolt", "Wuchtbolzen", 0.05, 0.1, changedDamage("Wuchtschaden")],
  ["ranging-arrow", "Weitschusspfeil", 0.1, 0.025, ranging],
  ["ranging-bolt", "Weitschussbolzen", 0.1, 0.025, ranging],
  ["slashing-arrow", "Schneidpfeil", 0.1, 0.1, changedDamage("Hiebschaden")],
  ["slashing-bolt", "Schneidbolzen", 0.1, 0.1, changedDamage("Hiebschaden")],
  ["whistling-arrow", "Pfeifpfeil", 0.1, 0.05, whistling],
  ["whistling-bolt", "Pfeifbolzen", 0.1, 0.05, whistling],
  ["piercing-sling-bullet", "Stich-Schleuderkugel", 0.01, 0.1, changedDamage("Stichschaden")],
  ["ranging-sling-bullet", "Weitschuss-Schleuderkugel", 0.05, 0.05, ranging],
  ["whistling-sling-bullet", "Pfeifende Schleuderkugel", 0.05, 0.05, whistling],
  ["alchemical-arrow", "Alchemiepfeil", 75, 0.2, alchemical],
  ["alchemical-bolt", "Alchemiebolzen", 75, 0.2, alchemical],
  ["alchemical-sling-bullet", "Alchemie-Schleuderkugel", 55, 0.2, alchemical],
  ["specialized-arrows", "Spezialpfeile (5)", 100, 0.25, specialized],
  ["specialized-bolts", "Spezialbolzen (5)", 100, 0.5, specialized],
  ["specialized-paper-cartridges", "Spezial-Papierpatronen (10)", 250, 0.5, specialized],
  ["specialized-sling-bullets", "Spezial-Schleuderkugeln (5)", 100, 0.5, specialized],
  ["bellows-canister", "Balgbehälter (20 Schuss)", 5, 4, "Munition für den Flammenbalg."],
  ["dragon-shot", "Drachenschrot (20)", 5, 2, "Munition für Drachenpistole und Drachengewehr."],
  ["paper-cartridges", "Papierpatronen (20)", 3, 2, "Munition für Schwarzpulverwaffen mit Papierpatronen."],
];

export const grimHollowAmmunition: GearItem[] = rows.map(([id, name, price, weight, description], index) => ({
  id: `gh-${id}`, name, price, weight, category: "ammunition",
  description: (index < 18 ? "Erfordert Stufe 3 und Übung mit der Waffe. " : "") + description,
}));
