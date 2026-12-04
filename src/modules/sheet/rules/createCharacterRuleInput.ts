import { getClassProgression } from "../../../rules/multiclass";
import {
  defaultAbilityScores,
} from "../../../compendium/core";

import type {
  CharacterArchiveEntry,
} from "../../archives/types";

import type {
  CharacterRuleInput,
} from "../../../rules";
import { resolveInventoryItem } from "../../archives/utils/resolveInventoryItem";
import { getClassMovementBonus } from "../../../rules/movement";
import { ancestryHitPointsPerLevel, hulkingCurseHitPointBonus, originHitPointsPerLevel } from "../../../rules/hitPoints";

export function createCharacterRuleInput(
  character: CharacterArchiveEntry,
): CharacterRuleInput {
  let armor: "none" | "shield" | "armor" | "heavy" = "none";
  let armorRules: NonNullable<CharacterRuleInput["armorClass"]>["armor"];
  let shieldBonus = 0;
  let equipmentMovementPenalty = 0;
  const abilityScores = { ...defaultAbilityScores, ...character.abilityScores };
  for (const item of character.inventory?.items ?? []) {
    if (!item.equipped || item.quantity <= 0) continue;
    const definition = resolveInventoryItem(item);
    if (definition?.category === "shield") {
      if (abilityScores.strength < (definition.strengthRequirement ?? 0)) continue;
      if (definition.armorClass > shieldBonus) {
        shieldBonus = definition.armorClass;
        equipmentMovementPenalty = definition.movementPenalty ?? 0;
      }
      if (armor === "none") armor = "shield";
    } else if (definition?.category === "armor" && !armorRules) {
      armor = definition.dexterityModifier ? "armor" : "heavy";
      armorRules = {
        baseArmorClass: definition.armorClass,
        category: !definition.dexterityModifier ? "heavy" : definition.maximumDexterityBonus !== undefined ? "medium" : "light",
        maximumDexterityBonus: definition.maximumDexterityBonus,
      };
    }
  }
  const progression = getClassProgression(character);
  const defenseClass = progression.find(({ classId }) => classId === "barbarian" || classId === "monk");
  return {
    classId:
      character.classId ?? "",
    classProgression: character.classProgression,
    subclassId:
      character.subclassId,
    pathChoices: { ...(character.pathChoices ?? {}) },
    level:
      character.level,
    abilityScores,
    proficientSkillIds: [
      ...(
        character
          .skillProficiencies ??
        []
      ),
    ],
    expertiseSkillIds: [
      ...(
        character
          .skillExpertise ??
        []
      ),
    ],
    baseSpeed:
      character.vitals?.speed ??
      9,
    usesReducedSpeed:
      character
        .ancestryUsesReducedSpeed ??
      false,
    classMovementBonus: progression.reduce((sum, entry) => sum + getClassMovementBonus(entry.classId, entry.level, armor), 0),
    equipmentMovementPenalty,
    hitPointFlatBonus: hulkingCurseHitPointBonus(character),
    hitPointBonusPerLevel: ancestryHitPointsPerLevel(character) + originHitPointsPerLevel(character),
    armorClass: {
      armor: armorRules,
      shieldBonus,
      flatBonus: armorRules && progression.some(({ classId }) => character.pathChoices?.[`${classId}-fighting-style`] === "defense") ? 1 : 0,
      unarmoredDefenseClassId: defenseClass?.classId,
      useUnarmoredClassDefense: !armorRules && (defenseClass?.classId === "barbarian" || (defenseClass?.classId === "monk" && !shieldBonus)),
    },
    spentClassResources:
      character
        .spentClassResources ??
      {},
    featIds:
      character
        .featIds ??
      [],
    featChoices:
      character
        .featChoices,
  };
}
