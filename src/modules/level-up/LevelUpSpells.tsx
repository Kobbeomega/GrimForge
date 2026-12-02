import { useEffect, useRef } from "react";
import { SpellBrowser } from "../../components/spells/SpellBrowser";
import { getSpellById, getSpellsForClass, type CharacterSpellcasting } from "../../compendium/spells";
import type { SpellSelectionRules } from "../creator/utils/getSpellSelectionRules";
import { GrimButton } from "../../components/ui/GrimButton";
import type { LevelUpSpellContext } from "./LevelUpSpellPreview";
import { SpellChoiceCard } from "../../components/spells/SpellChoiceCard";


interface SpellChoices {
  rules: SpellSelectionRules;
  value: CharacterSpellcasting;
  previous: CharacterSpellcasting;
  needsBlast: boolean;
}

interface Props extends SpellChoices {
  context: LevelUpSpellContext;
  onChange: (value: CharacterSpellcasting) => void;
}

export function getLevelUpSpellOptions({ rules, value, previous, needsBlast }: SpellChoices) {
  const selected = value.spellIds.filter(({ spellId }) => !rules.grantedSpellIds.includes(spellId));
  const selectedIds = new Set(selected.map(({ spellId }) => spellId));
  const catalog = new Map([
    ...getSpellsForClass(rules.sourceClassId ?? ""),
    ...rules.expandedSpellIds.flatMap((id) => getSpellById(id) ?? []),
  ].map((spell) => [spell.id, spell]));
  const eligible = (id: string) => {
    const spell = catalog.get(id);
    return spell && spell.level <= rules.maximumSpellLevel && !rules.grantedSpellIds.includes(id);
  };
  const original = new Set(previous.spellIds.filter(({ spellId }) => eligible(spellId)).map(({ spellId }) => spellId));
  const cantripCount = selected.filter(({ spellId }) => getSpellById(spellId)?.level === 0).length;
  const spellCount = selected.length - cantripCount;
  const preparedCount = selected.filter(({ spellId, prepared }) => prepared && (getSpellById(spellId)?.level ?? 0) > 0).length;
  const swapsUsed = [...original].filter((id) => (catalog.get(id)?.level ?? 0) > 0 && !selectedIds.has(id)).length;
  const cantripSwapUsed = [...original].some((id) => catalog.get(id)?.level === 0 && !selectedIds.has(id));
  const unrestrictedLimit = rules.levelledSpellsRequired - (rules.restrictedSpellCount ?? 0);
  const isUnrestricted = (id: string) => {
    const spell = getSpellById(id);
    return spell && spell.level > 0 && rules.restrictedSchools && !rules.restrictedSchools.includes(spell.school);
  };
  const unrestrictedUsed = selected.filter(({ spellId }) => isUnrestricted(spellId)).length;
  const available = [...catalog.values()]
    .filter((spell) => eligible(spell.id) && !selectedIds.has(spell.id))
    .filter((spell) => spell.level === 0
      ? cantripCount < rules.cantripsRequired && (!needsBlast || spell.id === "eldritch-blast" || cantripCount + 1 < rules.cantripsRequired)
      : spellCount < rules.levelledSpellsRequired && (!isUnrestricted(spell.id) || unrestrictedUsed < unrestrictedLimit))
    .sort((a, b) => a.level - b.level || a.name.localeCompare(b.name, "de"));

  function canRemove(id: string) {
    if (!original.has(id)) return true;
    if (catalog.get(id)?.level === 0) return rules.canReplaceCantrip === true && !cantripSwapUsed;
    if (rules.mode === "spellbook") return false;
    return rules.mode === "prepared" || swapsUsed === 0;
  }

  return { selected, available, canRemove, cantripCount, spellCount, preparedCount };
}

export function LevelUpSpells({ rules, value, previous, needsBlast, context, onChange }: Props) {
  const selectionHeading = useRef<HTMLHeadingElement>(null);
  const preparationList = useRef<HTMLDetailsElement>(null);
  const options = getLevelUpSpellOptions({ rules, value, previous, needsBlast });

  function addSpell(id: string) {
    const spell = options.available.find((entry) => entry.id === id);
    if (!spell) return;
    const prepared = spell.level === 0 || rules.mode !== "spellbook" || options.preparedCount < rules.preparedSpellsRequired;
    selectionHeading.current?.focus();
    onChange({ ...value, spellIds: [...options.selected, { spellId: id, prepared }] });
  }

  const needsCantrips = options.cantripCount < rules.cantripsRequired;
  const needsSpells = options.spellCount < rules.levelledSpellsRequired;
  const needsPreparation = rules.mode === "spellbook" && options.preparedCount < rules.preparedSpellsRequired;
  useEffect(() => {
    if (!needsSpells && needsPreparation && preparationList.current) {
      preparationList.current.open = true;
    }
  }, [needsSpells, needsPreparation]);

  const levelledLabel = rules.mode === "spellbook" ? "Zauberbuch" : rules.mode === "prepared" ? "Vorbereitete Zauber" : "Bekannte Zauber";
  const levelledAction = rules.mode === "spellbook" ? "Zauber ins Buch eintragen" : rules.mode === "prepared" ? "Zauber vorbereiten" : "Zauber lernen";

  return <div className="gf-spell-selection">
    <h4 ref={selectionHeading} tabIndex={-1} aria-live="polite">
      {needsCantrips ? "Zaubertricks wählen" : needsSpells ? levelledAction : needsPreparation ? "Zauber vorbereiten" : "Zauberauswahl vollständig"}
    </h4>
    {needsBlast && <p>Wähle Schauriger Strahl für deine Anrufung.</p>}
    {([
      { title: "Zaubertricks", cantrips: true, count: options.cantripCount, limit: rules.cantripsRequired },
      { title: levelledLabel, cantrips: false, count: options.spellCount, limit: rules.levelledSpellsRequired },
    ]).filter((group) => group.count > 0 || group.limit > 0).map((group) => {
      const candidates = options.available.filter((spell) => (spell.level === 0) === group.cantrips);
      const selected = options.selected.filter(({ spellId }) => ((getSpellById(spellId)?.level ?? -1) === 0) === group.cantrips);
      return <fieldset key={group.title} className="level-up__card gf-spell-selection">
        <legend>{group.title} · {group.count} / {group.limit}</legend>
        {group.cantrips && rules.canReplaceCantrip && <p>Du kannst einen bisher bekannten Zaubertrick austauschen.</p>}
        {!group.cantrips && rules.mode === "spellbook" && <dl className="gf-spell-counts">
          <div><dt>Vorbereitet</dt><dd>{options.preparedCount} / {rules.preparedSpellsRequired}</dd></div>
        </dl>}
        {!group.cantrips && (rules.mode === "known" || rules.mode === "pact") && <p>Du kannst höchstens einen bisher bekannten Zauber austauschen.</p>}
        {group.count < group.limit && (group.cantrips || !needsCantrips) &&
          <SpellBrowser candidates={candidates} context={context} onAdd={addSpell} />}
        {selected.length > 0 && <details className="gf-spell-selection__list"
          ref={group.cantrips ? undefined : preparationList}>
          <summary>{group.cantrips ? "Meine Zaubertricks" : "Meine Zauber"} ansehen und bearbeiten</summary>
          <div className="gf-spell-choice-grid">
            {selected.map((entry) => {
              const spell = getSpellById(entry.spellId);
              if (!spell) return <p key={entry.spellId}>{entry.spellId} · Kein Katalogeintrag</p>;
              return <SpellChoiceCard key={entry.spellId} spell={spell} context={context}>
                {!group.cantrips && rules.mode === "spellbook" && <label>
                  <input type="checkbox" checked={entry.prepared}
                    disabled={!entry.prepared && options.preparedCount >= rules.preparedSpellsRequired}
                    onChange={() => onChange({
                      ...value,
                      spellIds: options.selected.map((other) => other.spellId === entry.spellId ? { ...other, prepared: !other.prepared } : other),
                    })} />
                  <span>Vorbereiten<span className="visually-hidden">: {spell.name}</span></span>
                </label>}
                {options.canRemove(entry.spellId) && <GrimButton type="button" aria-label={`${spell.name} entfernen`} onClick={() => {
                  selectionHeading.current?.focus();
                  onChange({ ...value, spellIds: options.selected.filter((other) => other.spellId !== entry.spellId) });
                }}>Entfernen</GrimButton>}
              </SpellChoiceCard>;
            })}
          </div>
        </details>}
      </fieldset>;
    })}
    {rules.grantedSpellIds.length > 0 && <details className="gf-spell-selection__list">
      <summary>Automatisch erhaltene Zauber · {rules.grantedSpellIds.length}</summary>
      <div className="gf-spell-choice-grid">
        {rules.grantedSpellIds.map((id) => {
          const spell = getSpellById(id);
          return spell ? <SpellChoiceCard key={id} spell={spell} context={context} /> : <p key={id}>{id} · Kein Katalogeintrag</p>;
        })}
      </div>
    </details>}
  </div>;
}
