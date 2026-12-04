export type ArtworkCategory =
  | "ancestry"
  | "class"
  | "transformation"
  | "equipment"
  | "spell"
  | "background";

export interface ArtworkDefinition {
  category: ArtworkCategory;
  id: string;
  title: string;
  subtitle?: string;
  symbol: string;
  tone: "violet" | "crimson" | "gold" | "verdant" | "ashen" | "azure";
  image?: string;
  focalPosition?: string;
}

const ancestryArtwork: Record<string, Partial<ArtworkDefinition>> = {
  dragonborn: { symbol: "✦", tone: "crimson" },
  dwarf: { symbol: "◆", tone: "gold" },
  elf: { symbol: "☾", tone: "azure" },
  gnome: { symbol: "✧", tone: "verdant" },
  halfling: { symbol: "❦", tone: "gold" },
  human: { symbol: "◇", tone: "ashen" },
  halfelf: { symbol: "◐", tone: "azure" },
  halforc: { symbol: "⚔", tone: "verdant" },
  tiefling: { symbol: "♜", tone: "crimson" },
  cursed: { symbol: "☠", tone: "violet" },
  awakened: { symbol: "✺", tone: "gold" },
  dhampir: { symbol: "♢", tone: "crimson" },
  disembodied: { symbol: "◌", tone: "ashen" },
  changeling: { symbol: "◈", tone: "violet" },
  wulven: { symbol: "♠", tone: "verdant" },
};

const classArtwork: Record<string, Partial<ArtworkDefinition>> = {
  barbarian: { symbol: "⚒", tone: "crimson" },
  bard: { symbol: "♫", tone: "violet" },
  cleric: { symbol: "✚", tone: "gold" },
  druid: { symbol: "❧", tone: "verdant" },
  fighter: { symbol: "⚔", tone: "ashen" },
  monk: { symbol: "◉", tone: "gold" },
  "monster-hunter": { symbol: "⌖", tone: "crimson" },
  paladin: { symbol: "✦", tone: "gold" },
  ranger: { symbol: "➶", tone: "verdant" },
  rogue: { symbol: "◆", tone: "ashen" },
  sorcerer: { symbol: "✺", tone: "crimson" },
  warlock: { symbol: "☿", tone: "violet" },
  wizard: { symbol: "✧", tone: "azure" },
};

const transformationArtwork: Record<string, Partial<ArtworkDefinition>> = {
  "aberrant-horror": { symbol: "✦", tone: "violet" },
  fey: { symbol: "❧", tone: "verdant" },
  fiend: { symbol: "♠", tone: "crimson" },
  lich: { symbol: "☠", tone: "ashen" },
  lycanthrope: { symbol: "☾", tone: "azure" },
  seraph: { symbol: "✧", tone: "gold" },
  vampire: { symbol: "◆", tone: "crimson" },
};

const categoryDefaults: Record<ArtworkCategory, Pick<ArtworkDefinition, "symbol" | "tone">> = {
  ancestry: { symbol: "◇", tone: "violet" },
  class: { symbol: "⚔", tone: "gold" },
  transformation: { symbol: "☾", tone: "crimson" },
  equipment: { symbol: "◆", tone: "ashen" },
  background: { symbol: "◇", tone: "crimson" },
  spell: { symbol: "✧", tone: "azure" },
};

export const artworkRegistries: Partial<Record<ArtworkCategory, Record<string, Partial<ArtworkDefinition>>>> = {
  ancestry: ancestryArtwork,
  class: classArtwork,
  transformation: transformationArtwork,
};

const ancestryPaintings = new Set([
  "dragonborn", "dwarf", "elf", "gnome", "halfling", "human", "halfelf", "halforc", "tiefling",
  "dreamer", "grudgel", "laneshi", "ogresh", "cursed", "awakened", "dhampir", "disembodied", "fallen", "changeling", "wulven",
]);
const transformationPaintings = new Set([
  "aberrant-horror", "fey", "fiend", "hag", "lich", "lycanthrope", "ooze", "primordial", "seraph", "shadowsteel-ghoul", "specter", "vampire",
]);

const backgroundThemes = ["travel", "city", "ritual", "court", "craft", "guard"];
const spellThemes = ["abjuration", "conjuration", "divination", "enchantment", "evocation", "illusion", "necromancy", "transmutation"];

export function getBackgroundArtworkTheme(skills: readonly string[], tools: readonly string[]): string {
  if (skills.includes("athletics") && (skills.includes("intimidation") || tools.includes("Landfahrzeuge"))) return "guard";
  if (skills.some((id) => id === "survival" || id === "animal-handling")) return "travel";
  if (skills.some((id) => id === "medicine" || id === "arcana" || id === "religion")) return "ritual";
  if (tools.some((tool) => /handwerk|schmied|zimmermann|töpfer/i.test(tool))) return "craft";
  if (skills.includes("persuasion")) return "court";
  return "city";
}

function resolveArtworkImage(
  category: ArtworkCategory,
  id: string,
  explicitImage?: string,
): string {
  if (explicitImage) {
    return explicitImage;
  }

  if (category === "class" && artworkRegistries.class?.[id]) return `/artwork/paintings/classes/${id}.webp`;

  if (category === "ancestry") return ancestryPaintings.has(id) ? `/artwork/paintings/ancestries/${id}.webp` : "/artwork/paintings/ancestries.webp";
  if (category === "transformation") return transformationPaintings.has(id) ? `/artwork/paintings/transformations/${id}.webp` : "/artwork/paintings/transformation.webp";

  if (category === "background") {
    const theme = backgroundThemes.includes(id) ? id : "city";
    return `/artwork/paintings/backgrounds/${theme}.webp`;
  }

  if (category === "spell") return spellThemes.includes(id) ? `/artwork/paintings/spells/${id}.webp` : "/artwork/categories/spells-stilllife.webp";
  if (category === "equipment") {
    if (id === "compendium") return "/artwork/paintings/backgrounds/city.webp";
    if (id === "weapon") return "/artwork/paintings/equipment/weapons.webp";
    if (id === "armor" || id === "shield") return "/artwork/paintings/equipment/armor.webp";
    return "/artwork/paintings/equipment/gear.webp";
  }

  return `/artwork/categories/${category}.svg`;
}

export function getArtworkDefinition({
  category,
  id,
  title,
  subtitle,
}: {
  category: ArtworkCategory;
  id: string;
  title: string;
  subtitle?: string;
}): ArtworkDefinition {
  const fallback = categoryDefaults[category];
  const specific = artworkRegistries[category]?.[id] ?? {};

  return {
    category,
    id,
    title,
    subtitle,
    symbol: specific.symbol ?? fallback.symbol,
    tone: specific.tone ?? fallback.tone,
    image: resolveArtworkImage(category, id, specific.image),
    focalPosition: specific.focalPosition ?? "center",
  };
}

export function hasDedicatedArtwork(
  category: ArtworkCategory,
  id: string,
): boolean {
  if (category === "ancestry") return ancestryPaintings.has(id);
  if (category === "transformation") return transformationPaintings.has(id);
  return category === "class" && Boolean(artworkRegistries.class?.[id]);
}
