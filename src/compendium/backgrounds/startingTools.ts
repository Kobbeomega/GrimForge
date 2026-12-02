const instruments = [
  "Dudelsack", "Flöte", "Hackbrett", "Horn", "Laute", "Leier", "Panflöte", "Schalmei", "Trommel", "Viola",
];

const artisanTools = [
  "Alchemistenwerkzeug", "Brauerwerkzeug", "Glasbläserwerkzeug", "Holzschnitzerwerkzeug",
  "Juwelierwerkzeug", "Kalligraphenwerkzeug", "Kartographenwerkzeug", "Kochutensilien",
  "Ledererwerkzeug", "Malerwerkzeug", "Maurerwerkzeug", "Schmiedewerkzeug", "Schusterwerkzeug",
  "Töpferwerkzeug", "Tüftlerwerkzeug", "Weberwerkzeug", "Zimmermannswerkzeug",
];

const games = ["Drachenschach", "Spielkarten", "Würfelset", "Drei-Drachen-Ante"];

const choices: Record<string, { options: string[]; packageItem?: string; proficiency?: RegExp }> = {
  criminal: { options: games, proficiency: /Spielset/i },
  entertainer: { options: instruments, packageItem: "Musikinstrument", proficiency: /Instrument/i },
  "folk-hero": { options: artisanTools, packageItem: "Handwerkszeug", proficiency: /Handwerkszeug/i },
  "guild-artisan": { options: artisanTools, packageItem: "Handwerkszeug", proficiency: /Handwerkszeug/i },
  noble: { options: games, proficiency: /Spielset/i },
  outlander: { options: instruments, proficiency: /Instrument/i },
  soldier: { options: games, packageItem: "Spielset", proficiency: /Spielset/i },
  "knight-of-the-order": { options: instruments, packageItem: "Instrument" },
  "fey-blessed": { options: instruments, packageItem: "Instrument" },
  courtier: { options: [...instruments, ...artisanTools], packageItem: "Gewähltes Werkzeug oder Instrument" },
  "free-swords-mercenary": { options: games, packageItem: "Spielset" },
  "pit-fighter": { options: games, packageItem: "Spielset" },
  pioneer: { options: ["Zimmermannswerkzeug", "Maurerwerkzeug"], packageItem: "Gewähltes Werkzeug" },
  "released-serf": { options: artisanTools, packageItem: "Gewähltes Handwerkszeug" },
};

export function getBackgroundStartingToolChoice(backgroundId: string) {
  const baseId = backgroundId === "spy" ? "criminal" : backgroundId === "noble-knight" ? "noble" : backgroundId;
  return choices[baseId];
}
