import {
  useRef,
  useState,
} from "react";

import {
  abilityLabels,
  getAbilityModifier,
  getProficiencyBonus,
} from "../../../../compendium/core";

import {
  getSpellById,
  getSpellsForClass,
} from "../../../../compendium/spells";

import type {
  AbilityScores,
} from "../../../../compendium/core";

import type {
  CharacterSpellcasting,
  CharacterSpellSelection,
  SpellDefinition,
} from "../../../../compendium/spells";

import { SpellChoiceCard } from "../../../../components/spells/SpellChoiceCard";
import { GrimButton } from "../../../../components/ui/GrimButton";

import {
  getSpellSelectionRules, validateSpellSelection,
} from "../../utils/getSpellSelectionRules";

import { SpellBrowser,spellRoles } from "../../../../components/spells/SpellBrowser";
const spellSchoolLabels = {
  abjuration: "Bannmagie",
  conjuration: "Beschwörung",
  divination: "Erkenntnismagie",
  enchantment: "Verzauberung",
  evocation: "Hervorrufung",
  illusion: "Illusion",
  necromancy: "Nekromantie",
  transmutation: "Verwandlung",
} as const;


interface SpellsStepProps {
  classId: string;
  subclassId?: string;
  pathChoices?: import("../../../../compendium/classes").CharacterPathChoices;
  level: number;

  abilityScores: AbilityScores;

  value: CharacterSpellcasting;

  onChange: (
    spellcasting:
      CharacterSpellcasting,
  ) => void;
}

export function SpellsStep({
  classId,
  subclassId,
  pathChoices,
  level,
  abilityScores,
  value,
  onChange,
}: SpellsStepProps) {
  const [suggest, showSuggestion] = useState(false);
  const selectionHeading = useRef<HTMLHeadingElement>(null);
  const rules =
    getSpellSelectionRules({
      classId,
      subclassId,
      pathChoices,
      level,
      abilityScores,
    });

  if (!rules.enabled || !rules.abilityId || !rules.sourceClassId) {
    return (
      <section className="creator-section">
        <header className="creator-section__header">
          <p className="creator-section__chapter">
            Kapitel VIII
          </p>

          <h2>Zauber</h2>

          <p>
            Diese Klasse besitzt keine
            Zauberausbildung.
          </p>
        </header>

        <div className="compact-empty-state">
          <strong>
            Keine Zauberauswahl
            notwendig
          </strong>

          <span>
            Fahre mit dem nächsten
            Kapitel fort.
          </span>
        </div>
      </section>
    );
  }

  const spellcastingAbilityModifier =
    getAbilityModifier(abilityScores[rules.abilityId]);

  const expandedSpells = rules.expandedSpellIds
    .map((spellId) => getSpellById(spellId))
    .filter((spell): spell is SpellDefinition => Boolean(spell));

  const grantedSpells = rules.grantedSpellIds
    .map((spellId) => getSpellById(spellId))
    .filter((spell): spell is SpellDefinition => Boolean(spell));

  const grantedIds = new Set(grantedSpells.map((spell) => spell.id));
  const availableSpells = [
    ...getSpellsForClass(rules.sourceClassId),
    ...expandedSpells,
  ]
    .filter((spell, index, list) => list.findIndex((entry) => entry.id === spell.id) === index)
    .filter((spell) => !grantedIds.has(spell.id))
    .filter((spell) => spell.level === 0 || spell.level <= rules.maximumSpellLevel);

  const selectedCantrips =
    countSelectedSpells(
      value,
      availableSpells,
      (spell) =>
        spell.level === 0,
    );

  const selectedLevelledSpells =
    countSelectedSpells(
      value,
      availableSpells,
      (spell) =>
        spell.level > 0,
    );

  const preparedSpells =
    value.spellIds.filter(
      (selection) => {
        const spell =
          availableSpells.find(
            (entry) =>
              entry.id ===
              selection.spellId,
          );

        return (
          Boolean(spell) &&
          spell!.level > 0 &&
          selection.prepared
        );
      },
    ).length;

  const early = selectedCantrips < rules.cantripsRequired;
  const pending = early || selectedLevelledSpells < rules.levelledSpellsRequired;
  const restricted = rules.restrictedSchools;
  const unrestrictedCount = availableSpells.filter(s=>isSelected(s.id) && s.level>0 && restricted && !restricted.includes(s.school)).length;
  const rawInvocations=pathChoices?.["warlock-invocations"];
  const invocations=Array.isArray(rawInvocations)?rawInvocations:rawInvocations?[rawInvocations]:[];
  const needsBlast=classId==="warlock" && invocations.some(id=>["agonizing-blast","eldritch-spear","repelling-blast"].includes(id)) && !isSelected("eldritch-blast");
  const candidates=availableSpells.filter(s=>!isSelected(s.id) && (s.level===0)===early && (!early || !needsBlast || rules.cantripsRequired-selectedCantrips>1 || s.id==="eldritch-blast") && (early || !restricted || restricted.includes(s.school) || unrestrictedCount<rules.levelledSpellsRequired-(rules.restrictedSpellCount??0)));
  function proposal() {
    const entries=[...value.spellIds];
    const used=new Set(entries.map(x=>x.spellId));
    const featured=["eldritch-blast","fire-bolt","sacred-flame","vicious-mockery","guidance","light","mage-hand","minor-illusion","cure-wounds","healing-word","shield","magic-missile","faerie-fire","detect-magic"];
    for(const trick of [true,false]) {
      let needed=trick?rules.cantripsRequired-selectedCantrips:rules.levelledSpellsRequired-selectedLevelledSpells;
      const pool=availableSpells.filter(s=>!used.has(s.id) && (s.level===0)===trick);
      const rank=(s:SpellDefinition)=>{const i=featured.indexOf(s.id);return (restricted && !trick && !restricted.includes(s.school)?1000:0)+(i<0?100:i)};
      for(const s of pool.sort((a,b)=>rank(a)-rank(b)||a.name.localeCompare(b.name,"de"))){
        if(needed--<=0)break;
        entries.push({spellId:s.id,prepared:trick || rules.mode!=="spellbook" || entries.filter(x=>x.prepared && (getSpellById(x.spellId)?.level??0)>0).length<rules.preparedSpellsRequired});
      }
    }
    const draft={...value,spellIds:entries};
    if(needsBlast && !entries.some(x=>x.spellId==="eldritch-blast"))return null;
    return validateSpellSelection({classId,subclassId,level,abilityScores,pathChoices,spellcasting:draft}).valid?draft:null;
  }
  const proposed=suggest?proposal():null;
  function isSelected(
    spellId: string,
  ): boolean {
    return value.spellIds.some(
      (selection) =>
        selection.spellId ===
        spellId,
    );
  }

  function isPrepared(
    spellId: string,
  ): boolean {
    return value.spellIds.some(
      (selection) =>
        selection.spellId ===
          spellId &&
        selection.prepared,
    );
  }

  function toggleSpell(
    spell: SpellDefinition,
  ) {
    if (isSelected(spell.id)) {
      onChange({
        ...value,

        spellIds:
          value.spellIds.filter(
            (selection) =>
              selection.spellId !==
              spell.id,
          ),
      });

      return;
    }

    if (
      spell.level === 0 &&
      selectedCantrips >=
        rules.cantripsRequired
    ) {
      return;
    }

    if (
      spell.level > 0 &&
      selectedLevelledSpells >=
        rules.levelledSpellsRequired
    ) {
      return;
    }

    const selection:
      CharacterSpellSelection = {
        spellId: spell.id,

        prepared:
          spell.level === 0 || rules.mode !==
            "spellbook" ||
          preparedSpells <
            rules.preparedSpellsRequired,
      };

    onChange({
      ...value,

      spellIds: [
        ...value.spellIds,
        selection,
      ],
    });
  }

  function togglePrepared(
    spellId: string,
  ) {
    if (
      rules.mode !==
      "spellbook"
    ) {
      return;
    }

    const currentlyPrepared =
      isPrepared(spellId);

    if (
      !currentlyPrepared &&
      preparedSpells >=
        rules.preparedSpellsRequired
    ) {
      return;
    }

    onChange({
      ...value,

      spellIds:
        value.spellIds.map(
          (selection) =>
            selection.spellId ===
            spellId
              ? {
                  ...selection,

                  prepared:
                    !selection.prepared,
                }
              : selection,
        ),
    });
  }

  const spellAttackBonus = spellcastingAbilityModifier + getProficiencyBonus(level);
  const spellContext = {
    characterLevel: level,
    spellcastingAbilityModifier,
    spellAttackBonus,
    spellSaveDifficultyClass: 8 + spellAttackBonus,
    lifeDomainHealing: classId === "cleric" && subclassId === "life-domain",
    invocations,
  };
  const needsPreparation = rules.mode === "spellbook" && preparedSpells < rules.preparedSpellsRequired;
  const levelledLabel = rules.mode === "spellbook" ? "Zauberbuch" : rules.mode === "prepared" ? "Vorbereitete Zauber" : "Bekannte Zauber";
  const levelledAction = rules.mode === "spellbook" ? "Zauber ins Buch eintragen" : rules.mode === "prepared" ? "Zauber vorbereiten" : "Zauber lernen";

  return (
    <section className="creator-section">
      <header className="creator-section__header">
        <p className="creator-section__chapter">
          Kapitel VIII
        </p>

        <h2>Zauber</h2>

        <p>
          Wähle die magischen
          Fähigkeiten, mit denen dein
          Charakter seine Laufbahn
          beginnt.
        </p>
      </header>

      {rules.restrictedSchools?.length && rules.restrictedSpellCount ? (
        <div className="compact-empty-state">
          <strong>Unterklassenregel</strong>
          <span>Mindestens {rules.restrictedSpellCount} deiner gewählten Zauber müssen aus {rules.restrictedSchools.map((school) => spellSchoolLabels[school]).join(" oder ")} stammen.</span>
        </div>
      ) : null}

      <section className="gf-spell-selection">
        <h3 ref={selectionHeading} tabIndex={-1} aria-live="polite">
          {early ? "Zaubertricks wählen" : pending ? levelledAction : needsPreparation ? "Zauber vorbereiten" : "Zauberauswahl vollständig"}
        </h3>
        <dl className="gf-spell-counts">
          <div><dt>Zauberattribut</dt><dd>{abilityLabels[rules.abilityId]}</dd></div>
          <div><dt>Zaubertricks</dt><dd>{selectedCantrips} / {rules.cantripsRequired}</dd></div>
          <div><dt>{levelledLabel}</dt><dd>{selectedLevelledSpells} / {rules.levelledSpellsRequired}</dd></div>
          {rules.mode === "spellbook" && <div><dt>Vorbereitet</dt><dd>{preparedSpells} / {rules.preparedSpellsRequired}</dd></div>}
        </dl>
        {pending && <>
          <GrimButton type="button" aria-expanded={suggest} onClick={() => showSuggestion(!suggest)}>
            Startvorschlag {suggest ? "schließen" : "ansehen"}
          </GrimButton>
          {suggest && <aside className="compact-empty-state">
            <strong>Vorschlag für die offenen Plätze</strong>
            {proposed ? <>
              <ul>{proposed.spellIds.filter(({ spellId }) => !isSelected(spellId)).map(({ spellId }) => {
                const spell = getSpellById(spellId);
                return spell && <li key={spellId}>{spell.name} · {spellRoles(spell).join(" / ") || spellSchoolLabels[spell.school]}</li>;
              })}</ul>
              <GrimButton type="button" onClick={() => {
                selectionHeading.current?.focus();
                onChange(proposed);
                showSuggestion(false);
              }}>Vorschlag übernehmen</GrimButton>
            </> : <p>Für diese Kombination ist kein vollständiger Vorschlag verfügbar. Deine Auswahl bleibt erhalten.</p>}
          </aside>}
          <SpellBrowser key={early ? "tricks" : "zauber"} candidates={candidates} context={spellContext} onAdd={(id) => {
            const spell = candidates.find((candidate) => candidate.id === id);
            if (!spell) return;
            selectionHeading.current?.focus();
            toggleSpell(spell);
          }} />
        </>}
        {value.spellIds.length > 0 && <details className="gf-spell-selection__list" key={pending ? "choosing" : "review"} open={!pending}>
          <summary>Meine Auswahl bearbeiten · {value.spellIds.length}</summary>
          <div className="gf-spell-choice-grid">
            {availableSpells.filter((spell) => isSelected(spell.id)).map((spell) => <SpellChoiceCard key={spell.id} spell={spell} context={spellContext}>
              {rules.mode === "spellbook" && spell.level > 0 && <label>
                <input type="checkbox" checked={isPrepared(spell.id)}
                  disabled={!isPrepared(spell.id) && preparedSpells >= rules.preparedSpellsRequired}
                  onChange={() => togglePrepared(spell.id)} />
                <span>Vorbereiten<span className="visually-hidden">: {spell.name}</span></span>
              </label>}
              <GrimButton type="button" aria-label={`${spell.name} entfernen`} onClick={() => {
                selectionHeading.current?.focus();
                toggleSpell(spell);
              }}>Entfernen</GrimButton>
            </SpellChoiceCard>)}
          </div>
        </details>}
        {grantedSpells.length > 0 && <details className="gf-spell-selection__list">
          <summary>Automatisch erhaltene Zauber · {grantedSpells.length}</summary>
          <p>Diese Zauber zählen nicht gegen deine normale Zauberauswahl.</p>
          <div className="gf-spell-choice-grid">
            {grantedSpells.map((spell) => <SpellChoiceCard key={spell.id} spell={spell} context={spellContext} />)}
          </div>
        </details>}
      </section>
      {rules.maximumSpellLevel ===
        0 && (
        <div className="compact-empty-state">
          <strong>
            Noch keine Zauberplätze
          </strong>

          <span>
            Diese Klasse erhält ihre
            ersten Zauber auf einer
            späteren Stufe.
          </span>
        </div>
      )}
    </section>
  );
}

function countSelectedSpells(
  value: CharacterSpellcasting,
  spells: SpellDefinition[],
  predicate: (
    spell: SpellDefinition,
  ) => boolean,
): number {
  return value.spellIds.filter(
    (selection) => {
      const spell =
        spells.find(
          (entry) =>
            entry.id ===
            selection.spellId,
        );

      return (
        Boolean(spell) &&
        predicate(spell!)
      );
    },
  ).length;
}
