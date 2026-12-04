import type { CharacterSpellcasting } from "../compendium/spells";
import { getClassById, getSubclassSpellcastingProfile, getThirdCasterSlots } from "../compendium/classes";
import type { AbilityId, AbilityScores } from "../compendium/core";
import { getClassSpellcasting, getPactSpellSlotsForClassLevel, getSpellSlotsForClassLevel } from "../compendium/spells";

export interface ClassProgression {
  classId: string;
  subclassId?: string;
  level: number;
  spellIds?: CharacterSpellcasting["spellIds"];
}

export function getClassProgression(character: {
  classId?: string;
  subclassId?: string;
  level: number;
  classProgression?: readonly ClassProgression[];
}): readonly ClassProgression[] {
  const saved = character.classProgression;
  if (Array.isArray(saved) && saved.length > 1
    && saved.every((entry) => entry && typeof entry.classId === "string" && getClassById(entry.classId)
      && Number.isInteger(entry.level) && entry.level > 0
      && (!entry.subclassId || getClassById(entry.classId)?.subclasses.some(({ id }) => id === entry.subclassId)))
    && saved[0].classId === character.classId
    && new Set(saved.map(({ classId }) => classId)).size === saved.length
    && saved.reduce((sum, { level }) => sum + level, 0) === character.level) return saved;
  return character.classId ? [{ classId: character.classId, subclassId: character.subclassId, level: character.level }] : [];
}

// Each group is required. Within a group, one ability at 13 suffices.
const requirements: Record<string, readonly (readonly AbilityId[])[]> = {
  barbarian: [["strength"]], bard: [["charisma"]], cleric: [["wisdom"]], druid: [["wisdom"]],
  fighter: [["strength", "dexterity"]], monk: [["dexterity"], ["wisdom"]],
  paladin: [["strength"], ["charisma"]], ranger: [["dexterity"], ["wisdom"]],
  rogue: [["dexterity"]], sorcerer: [["charisma"]], warlock: [["charisma"]], wizard: [["intelligence"]],
  "monster-hunter": [["strength", "dexterity"], ["intelligence"]],
};

export function meetsMulticlassRequirements(classId: string, scores: AbilityScores): boolean {
  return requirements[classId]?.every((group) => group.some((id) => scores[id] >= 13)) ?? false;
}

export function canMulticlassInto(progression: readonly ClassProgression[], classId: string, scores: AbilityScores): boolean {
  return progression.length > 0 && [...progression.map((entry) => entry.classId), classId]
    .every((id) => meetsMulticlassRequirements(id, scores));
}

interface EntryProficiencies {
  armor?: string[];
  weapons?: string[];
  tools?: string[];
  skillChoices?: number;
  instrumentChoices?: number;
}

const entryProficiencies: Record<string, EntryProficiencies> = {
  barbarian: { armor: ["Schilde"], weapons: ["Einfache Waffen", "Kriegswaffen"] },
  bard: { armor: ["Leichte Rüstung"], skillChoices: 1, instrumentChoices: 1 },
  cleric: { armor: ["Leichte Rüstung", "Mittlere Rüstung", "Schilde"] },
  druid: { armor: ["Leichte Rüstung", "Mittlere Rüstung", "Schilde"] },
  fighter: { armor: ["Leichte Rüstung", "Mittlere Rüstung", "Schilde"], weapons: ["Einfache Waffen", "Kriegswaffen"] },
  monk: { weapons: ["Einfache Waffen", "Kurzschwert"] },
  paladin: { armor: ["Leichte Rüstung", "Mittlere Rüstung", "Schilde"], weapons: ["Einfache Waffen", "Kriegswaffen"] },
  ranger: { armor: ["Leichte Rüstung", "Mittlere Rüstung", "Schilde"], weapons: ["Einfache Waffen", "Kriegswaffen"], skillChoices: 1 },
  rogue: { armor: ["Leichte Rüstung"], tools: ["Diebeswerkzeug"], skillChoices: 1 },
  sorcerer: {},
  warlock: { armor: ["Leichte Rüstung"], weapons: ["Einfache Waffen"] },
  wizard: {},
  "monster-hunter": { armor: ["Leichte Rüstung", "Mittlere Rüstung", "Schilde"], weapons: ["Kriegswaffen"] },
};

export function getMulticlassEntryProficiencies(classId: string): EntryProficiencies | undefined {
  return entryProficiencies[classId];
}

export function formatMulticlassRequirement(classId: string, label: (id: AbilityId) => string): string {
  return (requirements[classId] ?? []).map((group) => group.map((id) => label(id)).join(" oder ") + " 13").join(" und ");
}

export function getMulticlassHitDice(progression: readonly ClassProgression[]): Partial<Record<number, number>> {
  const dice: Partial<Record<number, number>> = {};
  for (const { classId, level } of progression) {
    const die = getClassById(classId)?.hitDie;
    if (die) dice[die] = (dice[die] ?? 0) + level;
  }
  return dice;
}

export function getMulticlassSpellSlots(progression: readonly ClassProgression[]) {
  const ordinaryCasters = progression.flatMap((entry) => {
    const base = getClassSpellcasting(entry.classId);
    if (base?.progression === "full") return [{ entry, divisor: 1 }];
    if (base?.progression === "half" && entry.level >= 2) return [{ entry, divisor: 2 }];
    const profile = getSubclassSpellcastingProfile(entry.classId, entry.subclassId);
    if (profile && entry.level >= profile.startsAtLevel) return [{ entry, divisor: 3 }];
    return [];
  });
  const pact = progression.find(({ classId }) => classId === "warlock");
  const pactSlots = pact ? getPactSpellSlotsForClassLevel("warlock", pact.level) : null;
  const [sole] = ordinaryCasters;
  const spellSlots = !sole ? {} : ordinaryCasters.length === 1
    ? sole.divisor === 3 ? getThirdCasterSlots(sole.entry.level) : getSpellSlotsForClassLevel(sole.entry.classId, sole.entry.level)
    : getSpellSlotsForClassLevel("wizard", ordinaryCasters.reduce((sum, { entry, divisor }) => sum + Math.floor(entry.level / divisor), 0));
  return { spellSlots, pactSlots };
}
