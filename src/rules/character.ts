import { getClassProgression, type ClassProgression } from "./multiclass";
import {
  getClassById,
  getSubclassSkillProficiencies,
} from "../compendium/classes";
import {
  getFeatAbilityChoices,
  getFeatById,
  type CharacterFeatChoices,
} from "../compendium/feats";

import type {
  AbilityId,
  AbilityScores,
} from "../compendium/core";

import type {
  SkillId,
} from "../compendium/skills";

import type { CharacterPathChoices } from "../compendium/classes";

import {
  calculateAbilityModifiers,
  calculateInitiativeModifier,
  calculateSavingThrowBonus,
} from "./abilities";

import {
  calculateArmorClass,
} from "./armorClass";

import type {
  ArmorClassInput,
  ArmorClassResult,
} from "./armorClass";

import {
  resolveCharacterClassFeatures,
} from "./classFeatures";

import type {
  ResolvedClassFeature,
} from "./classFeatures";

import {
  resolveCharacterClassResources,
} from "./classResources";

import type {
  CharacterClassResource,
  CharacterClassResourceUsage,
} from "./classResources";

import {
  calculateMaximumHitPoints,
} from "./hitPoints";

import {
  calculateMovementSpeed,
} from "./movement";

import {
  calculateProficiencyBonus,
  normalizeCharacterLevel,
} from "./proficiency";

import {
  calculatePassivePerception,
  calculateSkillBonuses,
} from "./skills";

import type {
  SkillBonusEntry,
} from "./skills";

import {
  calculateClassSpellcasting,
} from "./spellcasting";

import type {
  SpellcastingRuleResult,
} from "./spellcasting";

export interface CharacterRuleInput {
  classId: string;
  classProgression?: readonly ClassProgression[];
  subclassId?: string;
  pathChoices?: CharacterPathChoices;
  level: number;
  abilityScores: AbilityScores;
  proficientSkillIds?: readonly SkillId[];
  expertiseSkillIds?: readonly SkillId[];
  baseSpeed: number;
  classMovementBonus?: number;
  equipmentMovementPenalty?: number;
  usesReducedSpeed?: boolean;
  armorClass?: { unarmoredDefenseClassId?: string } & Omit<
    ArmorClassInput,
    | "dexterity"
    | "constitution"
    | "wisdom"
    | "classId"
  >;
  hitPointFlatBonus?: number;
  hitPointBonusPerLevel?: number;
  spentClassResources?: CharacterClassResourceUsage;
  featIds?: readonly string[];
  featChoices?: CharacterFeatChoices;
}

export interface CalculatedCharacterRules {
  level: number;
  proficiencyBonus: number;
  abilityModifiers: Record<AbilityId, number>;
  savingThrows: Record<AbilityId, number>;
  skillBonuses: SkillBonusEntry[];
  passivePerception: number;
  initiativeModifier: number;
  maximumHitPoints: number;
  armorClass: ArmorClassResult;
  speed: number;
  spellcasting?: SpellcastingRuleResult;
  classFeatures: ResolvedClassFeature[];
  classResources: CharacterClassResource[];
}

export function calculateCharacterRules(
  input: CharacterRuleInput,
): CalculatedCharacterRules {
  const level =
    normalizeCharacterLevel(
      input.level,
    );

  const proficiencyBonus =
    calculateProficiencyBonus(
      level,
    );

  const abilityModifiers =
    calculateAbilityModifiers(
      input.abilityScores,
    );

  const classDefinition =
    getClassById(
      input.classId,
    );

  const savingThrowProficiencies =
    new Set<AbilityId>(
      classDefinition
        ?.savingThrows ??
        [],
    );

  for (const featId of input.featIds ?? []) {
    const feat = getFeatById(featId);
    if (feat?.grantsSavingThrowProficiency === "chosen-ability") {
      for (const abilityId of getFeatAbilityChoices(feat, input.featChoices)) {
        savingThrowProficiencies.add(abilityId);
      }
    }
  }

  const featBonuses = (input.featIds ?? [])
    .map((featId) => getFeatById(featId)?.bonuses)
    .filter(Boolean);
  const featInitiativeBonus = featBonuses.reduce((sum, bonus) => sum + (bonus?.initiative ?? 0), 0);
  const featPassivePerceptionBonus = featBonuses.reduce((sum, bonus) => sum + (bonus?.passivePerception ?? 0), 0);
  const featSpeedBonus = featBonuses.reduce((sum, bonus) => sum + (bonus?.speed ?? 0), 0);
  const featHitPointBonusPerLevel = featBonuses.reduce((sum, bonus) => sum + (bonus?.hitPointsPerLevel ?? 0), 0);

  const savingThrows =
    (
      Object.keys(
        input.abilityScores,
      ) as AbilityId[]
    ).reduce(
      (
        result,
        abilityId,
      ) => {
        result[abilityId] =
          calculateSavingThrowBonus({
            abilityScore:
              input
                .abilityScores[
                abilityId
              ],
            proficiencyBonus,
            proficient:
              savingThrowProficiencies
                .has(
                  abilityId,
                ),
          });

        return result;
      },
      {} as Record<
        AbilityId,
        number
      >,
    );

  const subclassSkillIds = getSubclassSkillProficiencies(input.classId, input.subclassId, level, input.pathChoices);

  const resolvedProficientSkillIds = [...new Set([
    ...(input.proficientSkillIds ?? []),
    ...subclassSkillIds,
  ])];

  const skillBonuses =
    calculateSkillBonuses({
      abilityScores:
        input.abilityScores,
      proficiencyBonus,
      proficientSkillIds:
        resolvedProficientSkillIds,
      expertiseSkillIds:
        input.expertiseSkillIds,
    });

  const progression = getClassProgression(input);
  let armorClass =
    calculateArmorClass({
      dexterity:
        input.abilityScores
          .dexterity,
      constitution:
        input.abilityScores
          .constitution,
      wisdom:
        input.abilityScores
          .wisdom,
      classId:
        input.armorClass?.unarmoredDefenseClassId ?? input.classId,
      ...input.armorClass,
    });

  if (progression.some(({ classId, subclassId }) => classId === "sorcerer" && subclassId === "draconic-bloodline") && !input.armorClass?.armor) {
    const draconicArmorClass = 13 + abilityModifiers.dexterity + (input.armorClass?.shieldBonus ?? 0) + (input.armorClass?.flatBonus ?? 0);
    if (draconicArmorClass > armorClass.armorClass) {
      armorClass = {
        armorClass: draconicArmorClass,
        baseArmorClass: 13,
        dexterityContribution: abilityModifiers.dexterity,
        shieldContribution: input.armorClass?.shieldBonus ?? 0,
        flatContribution: input.armorClass?.flatBonus ?? 0,
        formula: "13 + GE (Drachenzähigkeit)",
      };
    }
  }


  const classFeatures = progression.flatMap((entry) => resolveCharacterClassFeatures({
    ...entry,
    pathChoices: input.pathChoices,
  }));

  const classResources = progression.flatMap((entry) => resolveCharacterClassResources({
    ...entry,
    characterLevel: level,
    abilityScores: input.abilityScores,
    spentByResourceId: input.spentClassResources ?? {},
  }));

  return {
    level,
    proficiencyBonus,
    abilityModifiers,
    savingThrows,
    skillBonuses,
    passivePerception:
      calculatePassivePerception({
        abilityScores:
          input.abilityScores,
        proficiencyBonus,
        proficientSkillIds:
          resolvedProficientSkillIds,
        expertiseSkillIds:
          input.expertiseSkillIds,
      }) + featPassivePerceptionBonus,
    initiativeModifier:
      calculateInitiativeModifier(input.abilityScores.dexterity) +
      featInitiativeBonus +
      (progression.some(({ classId, subclassId, level }) => classId === "ranger" && subclassId === "gloom-stalker" && level >= 3)
        ? abilityModifiers.wisdom
        : 0) +
      (progression.some(({ classId, subclassId, level }) => classId === "monster-hunter" && subclassId === "monster-hunter-trapper-guild" && level >= 7)
        ? abilityModifiers.intelligence
        : 0),
    maximumHitPoints:
      calculateMaximumHitPoints({
        classId:
          input.classId,
        level,
        constitution:
          input.abilityScores
            .constitution,
        flatBonus:
          input
            .hitPointFlatBonus ??
          0,
        bonusPerLevel:
          (input.hitPointBonusPerLevel ?? 0) +
          featHitPointBonusPerLevel +
          (progression.some(({ classId, subclassId }) => classId === "sorcerer" && subclassId === "draconic-bloodline") ? 1 : 0),
      }),
    armorClass,
    speed:
      calculateMovementSpeed({
        baseSpeed:
          input.baseSpeed,
        usesReducedSpeed:
          input
            .usesReducedSpeed ??
          false,
        flatBonus:
          featSpeedBonus + (input.classMovementBonus ?? 0) - (input.equipmentMovementPenalty ?? 0),
      }),
    spellcasting:
      calculateClassSpellcasting({
        classId:
          input.classId,
        subclassId:
          input.subclassId,
        level,
        abilityScores:
          input.abilityScores,
        proficiencyBonus,
      }),
    classFeatures,
    classResources,
  };
}


