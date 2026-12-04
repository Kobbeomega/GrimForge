import { abilityIds, type AbilityId } from "../core";

export function getBackgroundAbilityIncreases(choices?: readonly AbilityId[]): Partial<Record<AbilityId, number>> {
  if (choices?.length !== 3 || !choices.every((id) => abilityIds.includes(id)) || new Set(choices).size < 2) return {};
  const bonuses: Partial<Record<AbilityId, number>> = {};
  for (const id of choices) bonuses[id] = (bonuses[id] ?? 0) + 1;
  return bonuses;
}
