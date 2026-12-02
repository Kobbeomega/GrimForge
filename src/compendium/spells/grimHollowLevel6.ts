import type { SpellDefinition } from "./types";

type Level6Spell = Omit<SpellDefinition, "level" | "sourceLabel" | "ritual">;

const entries: Level6Spell[] = [
  {
    id: "blood-tide", name: "Blutflut", school: "conjuration",
    castingTime: "1 Aktion", range: "Selbst (30 m lange und 3 m breite Linie)", duration: "Sofort",
    components: { verbal: true, somatic: true, material: true, materialDescription: "eine Muschelschale" },
    concentration: false, classIds: ["druid", "sorcerer", "wizard"], sourcePage: 186,
    savingThrowAbility: "dexterity",
    description: "Gib beim Wirken 6 Trefferwürfel aus, sonst scheitert der Zauber. Jede Kreatur in der Linie legt einen GE-Rettungswurf ab. Bei Fehlschlag wird sie entlang der Linie 30 m von dir weggestoßen, stürzt zu Boden und erleidet Wuchtschaden in Höhe der gewürfelten Trefferwürfel plus Zauberattributsmodifikator. Bei Erfolg erleidet sie nur die Hälfte des Schadens.",
    higherLevels: "Pro Zauberplatzgrad über 6 kannst du einen zusätzlichen Trefferwürfel ausgeben.",
  },
  {
    id: "chains-of-beleth", name: "Beleths Ketten", school: "conjuration",
    castingTime: "1 Aktion", range: "30 m", duration: "Bis zu 1 Minute",
    components: { verbal: true, somatic: true, material: true, materialDescription: "ein Kettenglied" },
    concentration: true, classIds: ["cleric", "sorcerer", "warlock", "wizard"], sourcePage: 188,
    damage: { dice: { dice: 8, die: 6 }, damageType: "piercing", savingThrowAbility: "dexterity" },
    description: "Wähle einen sichtbaren Punkt in Reichweite. Hakenketten brechen in einer Kugel mit 6 m Radius um den Punkt aus dem Boden. Jede Kreatur darin legt einen GE-Rettungswurf ab. Bei Fehlschlag erleidet sie 8W6 Stichschaden und ist bis zum Ende des Zaubers festgesetzt. Wer den Bereich erstmals in einem Zug betritt oder seinen Zug dort beginnt, muss einen GE-Rettungswurf bestehen oder ist im Bereich bis zur Befreiung festgesetzt. Festgesetzte Kreaturen können sich mit einer Aktion und erfolgreicher ST-Probe (Athletik) gegen deinen Zauber-SG befreien. Wer seinen Zug festgesetzt beendet, erleidet 3W6 Wuchtschaden.",
    higherLevels: "Beide Schadenswürfe steigen um je 1W6 pro Zauberplatzgrad über 6.",
  },
  {
    id: "crown-of-radiance", name: "Krone des Strahlenglanzes", school: "evocation",
    castingTime: "1 Aktion", range: "Selbst", duration: "10 Minuten",
    components: { verbal: true, somatic: true, material: false },
    concentration: false, classIds: ["bard", "cleric", "druid"], sourcePage: 190,
    damage: { dice: { dice: 2, die: 8 }, damageType: "radiant" },
    description: "Eine leuchtende Krone spendet helles Licht im Radius von 9 m und dämmriges Licht für weitere 9 m. Feenwesen, Unholde und Untote erleiden 2W8 Strahlenschaden, wenn sie sich auf 9 m an dich heranbewegen oder ihren Zug in diesem Umkreis beginnen.",
  },
  {
    id: "earth-worm", name: "Erdwurm", school: "transmutation",
    castingTime: "1 Aktion", range: "18 m", duration: "Bis zu 1 Minute",
    components: { verbal: true, somatic: true, material: false },
    concentration: true, classIds: ["druid", "wizard"], sourcePage: 190,
    attackRoll: true,
    damage: { dice: { dice: 3, die: 8 }, damageType: "piercing", addsCastingModifier: true },
    description: "An einem freien Punkt am Boden entsteht ein Erdschlund. Als Bonusaktion kannst du ihn bis 9 m bewegen oder einen Nahkampf-Zauberangriff gegen eine Kreatur in 1,5 m um ihn ausführen. Treffer: 3W8 Stichschaden plus Zauberattributsmodifikator. Ein höchstens großes Ziel muss einen GE-Rettungswurf bestehen oder wird verschluckt. Verschluckte Ziele sind blind, festgesetzt und haben vollständige Deckung gegen äußere Effekte. Zu Beginn deiner Züge erleiden sie 6W6 Wuchtschaden. Mit einer Aktion und erfolgreicher ST-Probe (Athletik) gegen deinen Zauber-SG befreien sie sich und liegen in einem freien Bereich innerhalb von 3 m um den Schlund am Boden.",
  },
  {
    id: "heartseeker", name: "Herzsucher", school: "evocation",
    castingTime: "1 Aktion", range: "90 m", duration: "Bis zu 1 Minute",
    components: { verbal: true, somatic: true, material: true, materialDescription: "ein Rubin im Wert von mindestens 100 GM" },
    concentration: true, classIds: ["sorcerer", "wizard"], sourcePage: 194,
    attackRoll: true,
    description: "Gib beim Wirken 6 Trefferwürfel aus, sonst scheitert der Zauber. Führe einen Fernkampf-Zauberangriff aus. Bei Treffer erleidet das Ziel Stichschaden in Höhe der gewürfelten Trefferwürfel. Nach dem Zug des Ziels wird in jeder Runde der erste erfolgreiche Angriff gegen es automatisch kritisch. Am Ende jedes eigenen Zugs legt das Ziel einen KO-Rettungswurf ab. Bei Erfolg erleidet es 3W8 nekrotischen Schaden und der Zauber endet. Bei Fehlschlag hält der Effekt an.",
  },
  {
    id: "melting-curse", name: "Schmelzfluch", school: "transmutation",
    castingTime: "1 Aktion", range: "30 m", duration: "1 Minute",
    components: { verbal: true, somatic: true, material: true, materialDescription: "eine Phiole Quecksilber" },
    concentration: false, classIds: ["cleric", "druid", "sorcerer", "warlock", "wizard"], sourcePage: 196,
    damage: { dice: { dice: 5, die: 8 }, damageType: "fire", savingThrowAbility: "dexterity" },
    description: "Wähle eine sichtbare Kreatur in Reichweite und einen Metallgegenstand, den sie hält oder trägt. Sie legt einen GE-Rettungswurf ab und hat bei einem magischen Gegenstand Vorteil. Bei Fehlschlag erleidet sie 5W8 Feuerschaden. Der Gegenstand schmilzt, fällt zu Boden und nimmt dort seine normale Form und Temperatur an. Versucht die Kreatur ihn während der Dauer zu berühren oder aufzunehmen, schmilzt er erneut und sie erleidet 5W8 Feuerschaden. Der Gegenstand normalisiert sich, sobald sie ihn loslässt oder der Zauber endet.",
    higherLevels: "Der Schaden steigt um 1W8 pro Zauberplatzgrad über 6.",
  },
  {
    id: "weave-numen", name: "Magiefäden weben", school: "divination",
    castingTime: "1 Aktion", range: "Selbst", duration: "Bis zu 10 Minuten",
    components: { verbal: true, somatic: true, material: true, materialDescription: "eine Mithralnadel im Wert von mindestens 300 GM, die verbraucht wird" },
    concentration: true, classIds: ["bard", "sorcerer", "warlock", "wizard"], sourcePage: 206,
    description: "Spüre Magie innerhalb von 36 m. Sichtbare magische Wesen und Dinge zeigen eine Aura und gegebenenfalls ihre Magieschule. Du erhältst 13 Fäden. Beim Zaubern kannst du 1 Faden ausgeben, um den Zauber wie mit einem um 1 Grad höheren Platz zu wirken und temporäre TP in Höhe von 1 + Zaubergrad zu erhalten. Als Reaktion kannst du für 1 Faden den Zauber einer sichtbaren Kreatur in 36 m unterbrechen. Bis Grad 3 gelingt das automatisch, ab Grad 4 brauchst du eine Probe mit deinem Zauberattribut gegen SG 10 + Zaubergrad. Bei einem Zauber mit Schaden oder Heilung kannst du bis zu 6 Fäden ausgeben, um dessen Wirkung für ein Ziel um 4 je Faden zu erhöhen. Der Zauber endet, sobald alle Fäden ausgegeben sind. Restliche Fäden verfallen mit dem Ende des Zaubers.",
    higherLevels: "Pro Zauberplatzgrad über 6 erhältst du zwei zusätzliche Fäden.",
  },
];

export const grimHollowLevel6: SpellDefinition[] = entries.map((entry) => ({
  ...entry,
  level: 6,
  ritual: false,
  sourceLabel: "Grim Hollow Player’s Guide (2025)",
}));
