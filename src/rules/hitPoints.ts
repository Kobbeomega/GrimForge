import { getBackgroundById } from "../compendium/backgrounds";
import {
  getClassById,
} from "../compendium/classes";

import {
  calculateAbilityModifier,
} from "./abilities";

import {
  normalizeCharacterLevel,
} from "./proficiency";

export type HitPointProgressionMode =
  | "average"
  | "maximum";

export function ancestryHitPointsPerLevel(character: { ancestryId?: string; ancestryVariantId?: string }): number {
  return character.ancestryId === "dwarf" && character.ancestryVariantId === "hill-dwarf" ? 1 : 0;
}

export function hulkingCurseHitPointBonus(character: {
  classId?: string; subclassId?: string; level: number; pathChoices?: Record<string, string | string[]>;
}): number {
  return character.classId === "sorcerer" && character.subclassId === "wretched-bloodline" &&
    character.pathChoices?.["wretched-curse"] === "hulking" ? Math.max(0, character.level - 2) : 0;
}

export function originHitPointsPerLevel(character: { backgroundId?: string }): number {
  return getBackgroundById(character.backgroundId ?? "")?.originFeat === "Entschlossenheit des Syndikats" ? 1 : 0;
}

export function buildHitPointsPerLevel(character: {
  classId?: string; subclassId?: string; ancestryId?: string; ancestryVariantId?: string; backgroundId?: string;
}): number {
  return ancestryHitPointsPerLevel(character) + originHitPointsPerLevel(character) +
    (character.classId === "sorcerer" && character.subclassId === "draconic-bloodline" ? 1 : 0);
}

export function calculateFirstLevelHitPoints({
  hitDie,
  constitution,
}: {
  hitDie: number;
  constitution: number;
}): number {
  return Math.max(
    1,
    hitDie +
      calculateAbilityModifier(
        constitution,
      ),
  );
}

export function calculateHitPointsPerAdditionalLevel({
  hitDie,
  constitution,
  mode = "average",
}: {
  hitDie: number;
  constitution: number;
  mode?: HitPointProgressionMode;
}): number {
  const dieContribution =
    mode === "maximum"
      ? hitDie
      : Math.floor(
          hitDie / 2,
        ) + 1;

  return Math.max(
    1,
    dieContribution +
      calculateAbilityModifier(
        constitution,
      ),
  );
}

export function calculateMaximumHitPoints({
  classId,
  level,
  constitution,
  mode = "average",
  flatBonus = 0,
  bonusPerLevel = 0,
}: {
  classId: string;
  level: number;
  constitution: number;
  mode?: HitPointProgressionMode;
  flatBonus?: number;
  bonusPerLevel?: number;
}): number {
  const classDefinition =
    getClassById(
      classId,
    );

  if (!classDefinition) {
    return 0;
  }

  const safeLevel =
    normalizeCharacterLevel(
      level,
    );

  const firstLevel =
    calculateFirstLevelHitPoints({
      hitDie:
        classDefinition.hitDie,

      constitution,
    });

  const laterLevels =
    Math.max(
      0,
      safeLevel - 1,
    ) *
    calculateHitPointsPerAdditionalLevel({
      hitDie:
        classDefinition.hitDie,

      constitution,
      mode,
    });

  return Math.max(
    1,

    firstLevel +
      laterLevels +
      flatBonus +
      bonusPerLevel *
        safeLevel,
  );
}
