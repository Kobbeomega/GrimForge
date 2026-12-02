import type { SpellDefinition } from "../../../compendium/spells";
import { spellFact } from "../../../compendium/spells/spellFact";
import type { LevelUpSpellContext } from "../../level-up/LevelUpSpellPreview";
import { getSpellDisplayValues } from "../utils/getSpellDisplayValues";

export function SpellQuickFacts({ spell, context, compact = false }: {
  spell: SpellDefinition;
  context: LevelUpSpellContext;
  compact?: boolean;
}) {
  const values = getSpellDisplayValues({ ...context, spell });
  const attacks = values.attackCount ?? 1;
  const damage = values.damage
    ? `${attacks > 1 ? `${attacks} × je ` : ""}${values.damage.dice} ${values.damage.type}`
    : spell.damageText?.join(" · ");
  const healing = values.healing?.formatted ?? spell.healingText?.join(" · ");
  const save = values.savingThrow?.abilityLabel ?? spell.savingThrows?.join(", ");
  const effect = spell.mechanicsSummary || spell.description;
  const brief = compact && effect.length > 240 ? `${effect.slice(0, 237).trimEnd()}…` : effect;
  return <div className="gf-spell-quick" aria-label={`Kurzüberblick ${spell.name}`}>
    <dl className="gf-spell-quick__facts">
      <div className="gf-spell-quick__key"><dt>Reichweite</dt><dd>{spellFact(spell.range)}</dd></div>
      {damage && <div className="gf-spell-quick__key"><dt>Schaden</dt><dd>{damage}</dd></div>}
      {healing && <div className="gf-spell-quick__key"><dt>Heilung</dt><dd>{healing}</dd></div>}
      {save && <div className="gf-spell-quick__key"><dt>Rettungswurf</dt><dd>{save}</dd></div>}
      <div><dt>Wirkzeit</dt><dd>{spellFact(spell.castingTime)}</dd></div>
      <div><dt>Dauer</dt><dd>{spellFact(spell.duration)}</dd></div>
    </dl>
    <p className="gf-spell-quick__effect"><strong>Wirkung</strong> {brief}</p>
    <div className="gf-spell-quick__tags">
      {spell.concentration && <span>Konzentration</span>}
      {spell.ritual && <span>Ritual</span>}
      {values.usesSpellAttack && <span>Zauberangriff</span>}
    </div>
  </div>;
}
