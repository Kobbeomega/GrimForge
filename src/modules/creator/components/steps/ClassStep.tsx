import { ArtworkThumbnail } from "../../../../components/artwork";
import "./compact-choices.css";
import {
  classes,
  getCharacterPathChoices,
  getSubclassUnlockLevel,
  type CharacterPathChoices,
} from "../../../../compendium/classes";
import { abilityLabels } from "../../../../compendium/core";
import { ArtworkHero } from "../../../../components/artwork";

interface ClassStepProps {
  selectedClassId: string;
  selectedSubclassId: string;
  level: number;
  existingLevel?: number;
  pathChoices: CharacterPathChoices;
  onSelectClass: (classId: string) => void;
  onChangeLevel: (level: number) => void;
  onSelectSubclass: (subclassId: string) => void;
  onChangePathChoice: (choiceId: string, optionId: string, multiple: boolean) => void;
}

const featureKindLabels = {
  passive: "Passiv",
  action: "Aktion",
  "bonus-action": "Bonusaktion",
  reaction: "Reaktion",
  resource: "Ressource",
} as const;

const rechargeLabels = {
  turn: "pro Zug",
  "short-rest": "kurze Rast",
  "long-rest": "lange Rast",
} as const;

export function ClassStep({
  selectedClassId,
  selectedSubclassId,
  level,
  existingLevel,
  pathChoices,
  onSelectClass,
  onChangeLevel,
  onSelectSubclass,
  onChangePathChoice,
}: ClassStepProps) {
  const selectedClass = classes.find((entry) => entry.id === selectedClassId);
  const selectedSubclass = selectedClass?.subclasses.find((entry) => entry.id === selectedSubclassId);
  const relevantPathChoices = selectedClass
    ? getCharacterPathChoices(selectedClass.id, selectedSubclass?.id, level, pathChoices)
    : [];

  return (
    <section className="creator-section creator-dossier-step">
      <header className="creator-section__header creator-dossier-step__header">
        <div>
          <p className="creator-section__chapter">Kapitel IV</p>
          <h2>Klasse</h2>
          <p>
            Deine Klasse beschreibt nicht nur deine Kampftechnik. Sie ist der
            Pfad, auf dem du Macht gewinnst, Verbündete schützt und den Schrecken
            der Welt begegnest.
          </p>
        </div>

        <div className="creator-dossier-step__counter">
          <strong>{classes.length}</strong>
          <span>Pfade</span>
        </div>
      </header>

      <section className="creator-path-choices" aria-label="Charakterstufe">
        <header className="creator-path-choices__header">
          <div>
            <span>Progression</span>
            <h3>{existingLevel ? "Aktuelle Stufe" : "Startstufe"}</h3>
          </div>
          <p>{existingLevel ? `Stufe ${existingLevel} bleibt beim Bearbeiten erhalten. Zum Aufsteigen öffne den Charakterbogen.` : "Erste Figur? Starte auf Stufe 1. Beginnt eure Runde auf Stufe 2 oder 3, wähle diese direkt. Weitere Aufstiege bis Stufe 10 machst du im Charakterbogen."}</p>
        </header>
        <div className="creator-path-choice__options">
          {(existingLevel ? [] : [1, 2, 3]).map((candidateLevel) => (
            <button
              key={candidateLevel}
              type="button"
              className={[
                "creator-path-choice__option",
                level === candidateLevel ? "creator-path-choice__option--selected" : "",
              ].filter(Boolean).join(" ")}
              aria-pressed={level === candidateLevel}
              onClick={() => onChangeLevel(candidateLevel)}
            >
              <strong>Stufe {candidateLevel}</strong>
              <span>{candidateLevel === 1 ? "Beginn der Laufbahn" : `Fortgeschrittener Start auf Stufe ${candidateLevel}`}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="creator-class-dossier-grid">
        {classes.map(entry => {
          const selected = entry.id === selectedClassId;
          const primaryAbilities = entry.primaryAbilities
            .map((abilityId) => abilityLabels[abilityId])
            .join(" · ");
          const savingThrows = entry.savingThrows
            .map((abilityId) => abilityLabels[abilityId])
            .join(" · ");
          const levelOneFeatures = (entry.features ?? []).filter(
            (feature) => feature.level === 1,
          );
          const startingFeatures = (entry.features ?? []).filter(
            (feature) => feature.level <= level,
          );

          return (
            <article className="gf-choice" key={entry.id} data-selected={selected}>
              <button type="button" className="gf-choice__pick" aria-pressed={selected} onClick={() => onSelectClass(entry.id)}>
                <span className="gf-choice__copy"><strong>{entry.name}</strong><small>{primaryAbilities} · W{entry.hitDie}{entry.spellcasting ? " · Zauberwirken" : ""}</small></span>
                <span className="gf-choice__state">{selected ? "✓ Gewählt" : "Wählen"}</span>
              </button>
              <ArtworkThumbnail category="class" entryId={entry.id} wide />
              <dl className="gf-choice__quickfacts" aria-label={`Wichtige Werte für ${entry.name}`}>
                <div>
                  <dt>Rettungswürfe</dt>
                  <dd>{savingThrows}</dd>
                </div>
                <div>
                  <dt>Rüstung</dt>
                  <dd>{entry.armorProficiencies.length > 0 ? entry.armorProficiencies.join(" · ") : "Keine"}</dd>
                </div>
                <div>
                  <dt>Waffen</dt>
                  <dd>{entry.weaponProficiencies.length > 0 ? entry.weaponProficiencies.join(" · ") : "Keine"}</dd>
                </div>
                <div>
                  <dt>Merkmale bis Stufe {level}</dt>
                  <dd>{startingFeatures.length > 0 ? startingFeatures.map((feature) => feature.name).join(" · ") : "Keine"}</dd>
                </div>
              </dl>
              <details className="gf-choice__details">
                <summary>Beschreibungen und vollständige Regeln</summary>
                <ArtworkHero category="class" entryId={entry.id} eyebrow="Klassenprofil" title={entry.name} description={entry.description} compact />
              <dl className="creator-class-dossier__facts">
                <div>
                  <dt>Primärattribute</dt>
                  <dd>{primaryAbilities}</dd>
                </div>
                <div>
                  <dt>Rettungswürfe</dt>
                  <dd>{savingThrows}</dd>
                </div>
                <div>
                  <dt>Rüstung</dt>
                  <dd>
                    {entry.armorProficiencies.length > 0
                      ? entry.armorProficiencies.join(" · ")
                      : "Keine"}
                  </dd>
                </div>
                <div>
                  <dt>Waffen</dt>
                  <dd>
                    {entry.weaponProficiencies.length > 0
                      ? entry.weaponProficiencies.join(" · ")
                      : "Keine"}
                  </dd>
                </div>
              </dl>

              <section className="creator-class-dossier__features">
                <span>Du erhältst auf Stufe 1</span>
                {levelOneFeatures.length > 0 ? (
                  <ul>
                    {levelOneFeatures.map((feature) => (
                      <li key={feature.id}>
                        <div>
                          <strong>{feature.name}</strong>
                          <small>
                            {featureKindLabels[feature.kind]}
                            {feature.resource
                              ? ` · ${formatResourceAmount(feature.resource.amount)} / ${rechargeLabels[feature.resource.recharge]}`
                              : ""}
                          </small>
                        </div>
                        <p>{feature.description}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>Die ersten Merkmale werden im Klassenkompendium ergänzt.</p>
                )}
              </section>

              <footer className="creator-class-dossier__footer">
                <span>{entry.subclasses.length} Unterklassen</span>
                <span>{entry.spellcasting ? "Zauberwirken" : "Ohne Zauberwirken"}</span>
              </footer>
              </details>
            </article>
          );
        })}
      </div>

      {selectedClass && (
        <section className="creator-subclass-dossier">
          <header className="creator-subclass-dossier__header">
            <div>
              <span>Vertiefung des Pfades</span>
              <h3>Unterklasse für {selectedClass.name}</h3>
            </div>
            <p>Wähle die besondere Ausprägung, die deinen Weg prägen wird.</p>
          </header>

          <div className="creator-subclass-dossier__grid">
            {selectedClass.subclasses.filter((subclass) => !subclass.legacy || subclass.id === selectedSubclassId).map((subclass) => {
              const selected = selectedSubclassId === subclass.id;
              const unlockLevel = getSubclassUnlockLevel(selectedClass.id, subclass.id) ?? 1;
              const locked = level < unlockLevel;

              return (
                <button
                  key={subclass.id}
                  type="button"
                  className={[
                    "creator-subclass-card",
                    selected ? "creator-subclass-card--selected" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  aria-pressed={selected}
                  disabled={locked}
                  onClick={() => onSelectSubclass(subclass.id)}
                >
                  <span>{locked ? `Ab Stufe ${unlockLevel}` : selected ? "Gewählt" : "Unterklasse"}</span>
                  <strong>{subclass.name}</strong>
                  <p>{subclass.description}</p>
                </button>
              );
            })}
          </div>

          {selectedClass && relevantPathChoices.length > 0 && (
            <section className="creator-path-choices">
              <header className="creator-path-choices__header">
                <div>
                  <span>Mechanische Vertiefung</span>
                  <h4>Entscheidungen für {selectedSubclass?.name ?? selectedClass.name}</h4>
                </div>
                <p>Diese Entscheidungen werden in der Charakterakte gespeichert und beim späteren Bearbeiten wiederhergestellt.</p>
              </header>

              <div className="creator-path-choices__list">
                {relevantPathChoices.map((choice) => {
                  const rawValue = pathChoices[choice.id];
                  const selectedValues = Array.isArray(rawValue)
                    ? rawValue
                    : rawValue
                      ? [rawValue]
                      : [];
                  const complete = selectedValues.length === choice.choose;

                  return (
                    <section key={choice.id} className="creator-path-choice">
                      <header>
                        <div>
                          <strong>{choice.name}</strong>
                          <span>ab Stufe {choice.level} · {choice.choose === 1 ? "1 Wahl" : `${choice.choose} Wahlen`}</span>
                        </div>
                        <small>{complete ? "Vollständig" : `${selectedValues.length}/${choice.choose}`}</small>
                      </header>
                      <p>{choice.description}</p>

                      <div className="creator-path-choice__options">
                        {choice.options.map((option) => {
                          const selected = selectedValues.includes(option.id);
                          const maxReached = choice.choose > 1 && !selected && selectedValues.length >= choice.choose;

                          return (
                            <button
                              key={option.id}
                              type="button"
                              className={[
                                "creator-path-choice__option",
                                selected ? "creator-path-choice__option--selected" : "",
                              ].filter(Boolean).join(" ")}
                              aria-pressed={selected}
                              disabled={maxReached}
                              onClick={() => onChangePathChoice(choice.id, option.id, choice.choose > 1)}
                            >
                              <strong>{option.name}</strong>
                              <span>{option.description}</span>
                            </button>
                          );
                        })}
                      </div>

                    </section>
                  );
                })}
              </div>
            </section>
          )}
        </section>
      )}
    </section>
  );
}

function formatResourceAmount(
  amount: import("../../../../compendium/classes").ClassResourceAmount,
): string {
  if (typeof amount === "number") {
    return `${amount} Nutzung${amount === 1 ? "" : "en"}`;
  }

  if (typeof amount === "object") {
    if (amount.kind === "class-level-multiplier") {
      return `${amount.multiplier} × Klassenstufe`;
    }
    return "stufenabhängig";
  }

  const labels: Record<string, string> = {
    "proficiency-bonus": "Übungsbonus",
    "class-level": "Klassenstufe",
    "ability-modifier": "Attributsmodifikator",
    "ability-modifier-plus-one": "Attributsmodifikator + 1",
  };

  return labels[amount] ?? amount;
}
