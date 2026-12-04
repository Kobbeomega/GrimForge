import { ArtworkThumbnail } from "../artwork";
import type { ReactNode } from "react";
import type { SpellDefinition } from "../../compendium/spells";
import { LevelUpSpellPreview, type LevelUpSpellContext } from "../../modules/level-up/LevelUpSpellPreview";
import { SpellQuickFacts } from "../../modules/sheet/components/SpellQuickFacts";
import "./spell-browser.css";

export function SpellChoiceCard({ spell, context, children }: {
  spell: SpellDefinition;
  context: LevelUpSpellContext;
  children?: ReactNode;
}) {
  return (
    <article className="gf-spell-choice">
      <header>
        <ArtworkThumbnail category="spell" entryId={spell.school} />
        <h4>{spell.name}</h4>
        <span>{spell.level ? `Grad ${spell.level}` : "Zaubertrick"}</span>
      </header>
      <SpellQuickFacts spell={spell} context={context} compact />
      <details>
        <summary>Vollständige Wirkung und Regeln</summary>
        <LevelUpSpellPreview spell={spell} context={context} />
      </details>
      {children && <div className="gf-spell-choice__actions">{children}</div>}
    </article>
  );
}
