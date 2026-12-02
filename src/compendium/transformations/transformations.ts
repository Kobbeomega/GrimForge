import type {
  CompendiumEntityBase,
  CompendiumFeature,
  CompendiumFeatureKind,
  CompendiumProgressionStage,
  CompendiumSource,
} from "../shared";

export type TransformationSource =
  Extract<CompendiumSource, "grim-hollow">;

export type TransformationFeatureKind =
  Extract<
    CompendiumFeatureKind,
    "benefit" | "drawback" | "passive" | "action" | "reaction"
  >;

export interface TransformationFeature
  extends Omit<CompendiumFeature, "source" | "kind"> {
  source: TransformationSource;
  kind: TransformationFeatureKind;
}

export interface TransformationFeatureSelection {
  boons: number;
  flaws: number;
}

export interface TransformationStage
  extends Omit<
    CompendiumProgressionStage<TransformationFeature>,
    "stage" | "features"
  > {
  stage: 1 | 2 | 3 | 4;
  automaticFeatures?: TransformationFeature[];
  boons?: TransformationFeature[];
  flaws?: TransformationFeature[];
  featureSelection?: TransformationFeatureSelection;
  features?: TransformationFeature[];
}

export interface TransformationDefinition
  extends Omit<CompendiumEntityBase, "source"> {
  source: TransformationSource;
  theme: string;
  origin: string;
  stages: TransformationStage[];
}

function feature(
  id: string,
  name: string,
  description: string,
  kind: TransformationFeatureKind,
  sourcePage?: number,
  prerequisites?: string[],
): TransformationFeature {
  return {
    id,
    name,
    description,
    source: "grim-hollow",
    sourcePage,
    kind,
    prerequisites,
  };
}

const aberrantHorror: TransformationDefinition = {
  id: "aberrant-horror",
  name: "Aberranter Schrecken",
  description: "Eine fremdartige Wandlung, bei der Körper und Geist durch unnatürliche Mutationen, Tentakel und instabile Existenz verändert werden.",
  source: "grim-hollow",
  sourcePage: 134,
  tags: [
    "aberration",
    "mutation",
    "tentacles",
  ],
  theme: "Mutation, Fremdartigkeit und körperliche Instabilität",
  origin: "Kontakt mit einer aberranten Macht, einem fremdartigen Parasiten oder einer entstellenden magischen Kraft.",
  stages: [
    {
      stage: 1,
      title: "Aberrantes Erwachen",
      description: "Die Figur wird zu einer teilweise aberranten Kreatur und entwickelt ihre erste körperliche Mutation.",
      automaticFeatures: [
        feature(
                    "aberrant-horror-aberrant-form",
                    "Aberrante Gestalt",
                    "Du erhältst Aberration als zusätzlichen Kreaturentyp. Wirst du nach einer kurzen oder langen Rast erstmals blutig (höchstens halbe maximale TP), erhältst du temporäre TP in Höhe deines Übungsbonus plus Wandlungsstufe.",
                    "passive",
                    134,
                  ),
        feature(
                    "aberrant-horror-aberrant-mutation",
                    "Aberrante Mutation",
                    "Als Bonusaktion eine Mutation für 1 Minute annehmen. Anwendungen: Übungsbonus plus Wandlungsstufe pro kurzer oder langer Rast. Eine Bonusaktion beendet die Mutation oder wechselt sie für eine weitere Anwendung. Chitinpanzer: +2 RK ohne schwere Rüstung, −3 m Bewegung. Fremdartige Gliedmaßen: geübter Nahkampfangriff mit ST oder GE, 1W8 Hieb, Stich oder Wucht, bei Aktivierung festgelegt. Ersetzt Angriffe der Angriffsaktion und ist zusätzlich als Bonusangriff möglich. Die Gliedmaßen halten keine Gegenstände und zählen weder als Waffen noch als waffenlose Angriffe. Schleimgestalt: Vorteil zum Entkommen aus einem Griff, Spurt als Bonusaktion und Resistenz gegen Säure, Feuer und Kälte.",
                    "benefit",
                    134,
                  ),
      ],
      flaws: [
        feature(
                    "aberrant-horror-unstable-form",
                    "Instabile Gestalt",
                    "Nach einer langen Rast nach einem Abenteuertag mit erlittenem Schaden würfelst du W100 auf der Tabelle „Instabile Gestalt“ (S. 137). Verwende die Spalte deiner Wandlungsstufe. Der Effekt hält bis zur nächsten langen Rast.",
                    "drawback",
                    135,
                  ),
      ],
      featureSelection: {
        boons: 0,
        flaws: 1,
      },
    },
    {
      stage: 2,
      title: "Tödliche Anpassung",
      description: "Die Mutation entwickelt sich zu einer effizienteren und kontrollierenden Kampfgestalt.",
      boons: [
        feature(
                    "aberrant-horror-efficient-killer",
                    "Effizienter Killer",
                    "Deine fremdartigen Gliedmaßen erhalten je nach Schadensart einen Zusatz. Stich: Du kannst den Nahkampfangriff durch einen geübten Stachelwurf mit Finesse und 6/18 m Reichweite ersetzen. Treffer: 2W6 Stichschaden. Wucht: zusätzlich 1W8 Wuchtschaden und Meisterschaft Verlangsamen. Hieb: zusätzlich 1W8 Hiebschaden und Meisterschaft Streifen.",
                    "passive",
                    135,
                  ),
        feature(
                    "aberrant-horror-writhing-tentacles",
                    "Sich windende Tentakel",
                    "Als Bonusaktion Tentakel für 1 Minute hervorbringen oder einziehen. Übungsbonus Anwendungen je kurzer oder langer Rast. Als Bonusaktion kannst du dich lösen. Kommt eine Kreatur bis auf 1,5 m heran, kannst du sie als Reaktion bei misslungenem ST-Rettungswurf 1,5 m wegstoßen und ihre Bewegung bis zu deinem nächsten Zug auf 0 setzen. SG = 8 + Übungsbonus + Wandlungsstufe. Wenn dich eine Kreatur im Nahkampf als Ziel wählt, kannst du ihr als Reaktion Nachteil auf alle Nahkampfangriffe dieses Zugs geben.",
                    "action",
                    135,
                  ),
      ],
      flaws: [
        feature(
                    "aberrant-horror-hideous-appearance",
                    "Abscheuliches Aussehen",
                    "Du kannst dein früheres Aussehen annehmen. Bei Stress kann die SL einen KO-Rettungswurf verlangen, etwa wenn du blutig oder bewusstlos wirst, dich konzentrierst oder geweihten Boden betrittst. SG 13 auf Stufe 2, 16 auf Stufe 3, 20 auf Stufe 4. Bei Fehlschlag wird deine wahre Gestalt sichtbar. Nicht böse Zeugen werden feindlich, sofern die SL nichts anderes entscheidet.",
                    "drawback",
                    135,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 3,
      title: "Instabile Existenz",
      description: "Die Figur ist kaum noch vollständig an ihre ursprüngliche Form oder die materielle Wirklichkeit gebunden.",
      boons: [
        feature(
                    "aberrant-horror-terrifying-visage",
                    "Furchterregendes Antlitz",
                    "Wenn du eine Aberrante Mutation oder Sich windende Tentakel aktivierst, wähle eine Kreatur in 9 m, die dich sehen kann. Bei misslungenem WE-Rettungswurf ist sie 1 Minute verängstigt. SG = 8 + Übungsbonus + Wandlungsstufe. Bei Erfolg ist sie 24 Stunden immun gegen diesen Effekt.",
                    "action",
                    136,
                  ),
        feature(
                    "aberrant-horror-constricting-tentacles",
                    "Einengende Tentakel",
                    "Solange Sich windende Tentakel aktiv ist, kannst du als Bonusaktion eine Kreatur in 1,5 m festsetzen, sofern ihr ST- oder GE-Rettungswurf scheitert. SG = 8 + Übungsbonus + Wandlungsstufe. Sie kann sich mit einer Aktion und ST (Athletik) gegen denselben SG befreien. Der Effekt endet auch, wenn du kampfunfähig wirst, dich bewegst, die Tentakel einziehst oder anders einsetzt.",
                    "action",
                    136,
                    ["aberrant-horror-writhing-tentacles"],
                  ),
      ],
      flaws: [
        feature(
                    "aberrant-horror-unstable-existence",
                    "Instabile Existenz",
                    "Bei einer natürlichen 1 oder 2 auf einem Rettungswurf gegen einen Zauber enthüllst du deine wahre Gestalt und würfelst erneut auf der Tabelle „Instabile Gestalt“. Ein niedrigeres Ergebnis ersetzt den aktuellen Effekt.",
                    "drawback",
                    136,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 4,
      title: "Entropische Abscheulichkeit",
      description: "Die Wandlung erreicht eine mächtige, endgültige und kaum kontrollierbare aberrante Form.",
      boons: [
        feature(
                    "aberrant-horror-uncanny-aberration",
                    "Unheimliche Aberration",
                    "Voraussetzung: Zauberplätze. Einmal pro Zug kannst du nach einem Treffer mit deinen fremdartigen Gliedmaßen einen Platz für +1W6 Schaden pro Grad ausgeben. Wähle Säure, Kälte, Feuer, Kraft, Blitz oder Schall. Zeigt ein Zusatzwürfel eine 6, stürzt das Ziel zu Boden.",
                    "passive",
                    137,
                  ),
        feature(
                    "aberrant-horror-venomous-tentacles",
                    "Giftige Tentakel",
                    "Du hast Resistenz gegen Giftschaden und Immunität gegen Vergiftet. Beginnt eine von dir gewählte Kreatur ihren Zug innerhalb von 1,5 m um deine aktiven Tentakel, erleidet sie bei misslungenem KO-Rettungswurf 3W6 Giftschaden. SG = 8 + Übungsbonus + Wandlungsstufe.",
                    "passive",
                    137,
                    ["aberrant-horror-writhing-tentacles"],
                  ),
      ],
      flaws: [
        feature(
                    "aberrant-horror-entropic-abomination",
                    "Entropische Abscheulichkeit",
                    "Ersetzt Instabile Existenz. Nach jedem misslungenen Rettungswurf oder wenn du nach einer langen Rast erstmals blutig wirst, würfelst du auf „Instabile Gestalt“. Ein niedrigeres Ergebnis ersetzt den aktuellen Effekt.",
                    "drawback",
                    137,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
  ],
};

const fey: TransformationDefinition = {
  id: "fey",
  name: "Feenwesen",
  description: "Eine Wandlung durch die Macht der Feenwelt, geprägt von Verzauberung, Illusion und der Bindung an einen der vier Höfe.",
  source: "grim-hollow",
  sourcePage: 138,
  tags: [
    "fey",
    "illusion",
    "enchantment",
  ],
  theme: "Feenmagie, Jahreszeiten und fremdartige Schönheit",
  origin: "Ein Feenpakt, ein Aufenthalt in der Feenwelt oder die Gunst beziehungsweise Forderung einer mächtigen Feenherrscherin.",
  stages: [
    {
      stage: 1,
      title: "Diener eines Feenhofes",
      description: "Die Figur erhält eine Feengestalt und bindet sich an den Frühlings-, Sommer-, Herbst- oder Winterhof.",
      automaticFeatures: [
        feature(
                    "fey-fey-form",
                    "Feengestalt",
                    "Die Figur erhält Feenwesen als zusätzlichen Kreaturentyp und entwickelt erkennbare übernatürliche Merkmale.",
                    "passive",
                    138,
                  ),
      ],
      boons: [
        feature(
                    "fey-spring-court-servant",
                    "Diener des Frühlingshofes",
                    "Die Wandlung wird durch Wachstum, Erneuerung und frühlingshafte Magie geprägt.",
                    "benefit",
                    138,
                  ),
        feature(
                    "fey-summer-court-servant",
                    "Diener des Sommerhofes",
                    "Die Wandlung wird durch Hitze, Leidenschaft und sommerliche Macht geprägt.",
                    "benefit",
                    138,
                  ),
        feature(
                    "fey-autumn-court-servant",
                    "Diener des Herbsthofes",
                    "Die Wandlung wird durch Wandel, Verfall und herbstliche Magie geprägt.",
                    "benefit",
                    138,
                  ),
        feature(
                    "fey-winter-court-servant",
                    "Diener des Winterhofes",
                    "Die Wandlung wird durch Kälte, Stille und winterliche Magie geprägt.",
                    "benefit",
                    138,
                  ),
      ],
      flaws: [
        feature(
                    "fey-planar-binding",
                    "Ebenenbindung",
                    "Die Figur ist an die Feenwelt gebunden; Bannung, Ebenenwechsel und bestimmte magische Orte können besondere Folgen haben.",
                    "drawback",
                    139,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 2,
      title: "Feenhafte Täuschung",
      description: "Die Verbindung zur Feenwelt stärkt Gestaltwandel, Täuschung und spontane Magie.",
      boons: [
        feature(
                    "fey-two-faced",
                    "Doppelgesichtig",
                    "Die Figur kann zwischen sterblichem und feenhaftem Auftreten wechseln und andere leichter über ihre wahre Natur täuschen.",
                    "passive",
                    139,
                  ),
        feature(
                    "fey-magical-tricks",
                    "Magische Tricks",
                    "Die Figur erhält zusätzliche feenhafte Zauber und magische Kunststücke.",
                    "action",
                    139,
                  ),
      ],
      flaws: [
        feature(
                    "fey-command-of-the-queen",
                    "Befehl der Königin",
                    "Die Herrscherin des gewählten Hofes kann Dienste, Aufgaben und Gehorsam verlangen.",
                    "drawback",
                    139,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 3,
      title: "Kind der Anderswelt",
      description: "Illusion, Traum und natürliche Wildheit prägen die weiterentwickelte Feengestalt.",
      boons: [
        feature(
                    "fey-cloak-of-illusion",
                    "Illusionsmantel",
                    "Eine starke Illusions- und Tarnwirkung verschleiert Gestalt und Position.",
                    "action",
                    140,
                  ),
        feature(
                    "fey-tooth-and-claw",
                    "Zahn und Klaue",
                    "Die feenhafte Gestalt entwickelt gefährlichere offensive Eigenschaften.",
                    "passive",
                    140,
                  ),
        feature(
                    "fey-dreams-and-nightmares",
                    "Träume und Albträume",
                    "Die Figur kann Schlaf, Träume und Furcht anderer Wesen beeinflussen.",
                    "action",
                    140,
                  ),
      ],
      flaws: [
        feature(
                    "fey-weakened-constitution",
                    "Geschwächte Konstitution",
                    "Die Feennatur macht den Körper gegenüber bestimmten sterblichen Belastungen und Einflüssen anfälliger.",
                    "drawback",
                    140,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 4,
      title: "Vollendetes Feenwesen",
      description: "Die Figur wird zu einer mächtigen Verkörperung ihres Hofes und der Feenwelt.",
      boons: [
        feature(
                    "fey-greater-magical-tricks",
                    "Größere magische Tricks",
                    "Die feenhafte Magie wird mächtiger und eröffnet stärkere übernatürliche Effekte.",
                    "action",
                    141,
                    ["fey-magical-tricks"],
                  ),
        feature(
                    "fey-twilight-enchantment",
                    "Zwielicht-Verzauberung",
                    "Die Figur erhält mächtige Glamour-, Schutz- und Täuschungsmagie.",
                    "action",
                    141,
                  ),
      ],
      flaws: [
        feature(
                    "fey-seasonally-influenced",
                    "Saisonal beeinflusst",
                    "Stimmung, Verhalten und Kräfte werden zunehmend vom gewählten Hof und seiner Jahreszeit bestimmt.",
                    "drawback",
                    141,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
  ],
};

const fiend: TransformationDefinition = {
  id: "fiend",
  name: "Unhold",
  description: "Eine infernalische oder abyssale Wandlung, die Macht durch Verderbnis, Brandzeichen und bindende Verträge verleiht.",
  source: "grim-hollow",
  sourcePage: 142,
  tags: [
    "fiend",
    "infernal",
    "contracts",
  ],
  theme: "Verderbnis, Verträge und höllische Macht",
  origin: "Ein Pakt, eine verfluchte Blutlinie oder die direkte Bindung an eine infernalische beziehungsweise abyssale Macht.",
  stages: [
    {
      stage: 1,
      title: "Unholdseele",
      description: "Die Seele wird mit unheiligen Kräften verbunden und entwickelt ihre erste infernalische Spezialisierung.",
      automaticFeatures: [
        feature(
                    "fiend-fiendish-soul",
                    "Unholdseele",
                    "Die Figur erhält übernatürliche, unheilige Widerstandskraft.",
                    "passive",
                    142,
                  ),
      ],
      boons: [
        feature(
                    "fiend-infernal-strike",
                    "Infernalischer Schlag",
                    "Angriffe können durch infernalische oder abyssale Energie zusätzlichen Schaden verursachen.",
                    "action",
                    142,
                  ),
        feature(
                    "fiend-devilish-contract-partner",
                    "Teuflischer Vertragspartner",
                    "Die Figur kann bindende übernatürliche Verträge schließen.",
                    "action",
                    142,
                  ),
      ],
      flaws: [
        feature(
                    "fiend-bound-to-the-fiend",
                    "An den Unhold gebunden",
                    "Seele und Macht bleiben an eine infernalische Quelle, einen Meister oder eine Verpflichtung gekettet.",
                    "drawback",
                    143,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 2,
      title: "Zeichen der Verdammnis",
      description: "Brandzeichen und Verträge erhalten größere Macht und hinterlassen deutlichere körperliche Spuren.",
      boons: [
        feature(
                    "fiend-demonic-brand",
                    "Dämonisches Brandzeichen",
                    "Ein Ziel kann mit einem unheiligen Brandzeichen belegt werden, das zusätzliche Effekte ermöglicht.",
                    "action",
                    143,
                  ),
        feature(
                    "fiend-improved-contract",
                    "Verbesserter Vertrag",
                    "Übernatürliche Verträge werden mächtiger und schwerer zu umgehen.",
                    "passive",
                    143,
                    ["fiend-devilish-contract-partner"],
                  ),
      ],
      flaws: [
        feature(
                    "fiend-fiendish-form",
                    "Unholdgestalt",
                    "Offensichtliche körperliche Zeichen der Verderbnis erschweren den Umgang mit Sterblichen.",
                    "drawback",
                    143,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 3,
      title: "Sog der Unterwelt",
      description: "Die Figur verteilt infernalische Macht oder überwältigt gebrandmarkte Ziele.",
      boons: [
        feature(
                    "fiend-devilish-subcontractor",
                    "Teuflischer Untervertragspartner",
                    "Die Figur kann Macht über weitere Abmachungen verteilen oder für sich nutzen.",
                    "action",
                    144,
                    ["fiend-improved-contract"],
                  ),
        feature(
                    "fiend-overwhelming-brand",
                    "Überwältigendes Brandzeichen",
                    "Das Brandzeichen erhält stärkere Schadens- oder Kontrolleffekte.",
                    "passive",
                    144,
                    ["fiend-demonic-brand"],
                  ),
      ],
      flaws: [
        feature(
                    "fiend-pull-of-the-underworld",
                    "Sog der Unterwelt",
                    "Die Unterwelt fordert die Figur immer stärker und beeinflusst Verhalten, Ziele oder Schicksal.",
                    "drawback",
                    144,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 4,
      title: "Vollendeter Unhold",
      description: "Die Figur erreicht eine nahezu vollständige infernalische oder abyssale Gestalt.",
      boons: [
        feature(
                    "fiend-abyssal-resistance",
                    "Abyssische Resistenz",
                    "Die Figur erhält mächtige Widerstandskraft gegen zerstörerische Einflüsse.",
                    "passive",
                    145,
                  ),
        feature(
                    "fiend-infernal-summoning",
                    "Infernalische Beschwörung",
                    "Die Figur kann infernalische oder abyssale Wesen beziehungsweise Kräfte herbeirufen.",
                    "action",
                    145,
                  ),
        feature(
                    "fiend-ultimate-brand",
                    "Ultimatives Brandzeichen",
                    "Das unheilige Brandzeichen erreicht seine mächtigste Form.",
                    "action",
                    145,
                    ["fiend-overwhelming-brand"],
                  ),
      ],
      flaws: [
        feature(
                    "fiend-true-name",
                    "Wahrer Name",
                    "Wer den wahren Namen der Figur kennt, erhält gefährlichen Einfluss auf sie.",
                    "drawback",
                    145,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
  ],
};

const hag: TransformationDefinition = {
  id: "hag",
  name: "Vettel",
  description: "Eine hexenhafte Wandlung, die Flüche, groteske Gestalt und die Magie einer Schwesternschaft verbindet.",
  source: "grim-hollow",
  sourcePage: 146,
  tags: [
    "hag",
    "curse",
    "witchcraft",
  ],
  theme: "Flüche, Schwesternschaften und grausame Hexenmagie",
  origin: "Ein Hexenfluch, ein Pakt mit einem Zirkel oder die schrittweise Übernahme durch eine uralte Vettel.",
  stages: [
    {
      stage: 1,
      title: "Schwesternschaft",
      description: "Die Figur entwickelt eine Vettelgestalt und bindet sich an eine grüne, rote oder maritime Schwesternschaft.",
      automaticFeatures: [
        feature(
                    "hag-hag-form",
                    "Vettelgestalt",
                    "Die Figur entwickelt eine groteske, übernatürlich hexenhafte Gestalt.",
                    "passive",
                    146,
                  ),
      ],
      boons: [
        feature(
                    "hag-green-sisterhood",
                    "Grüne Schwesternschaft",
                    "Die Wandlung konzentriert sich auf Gift, Natur und verderbte Wildnis.",
                    "benefit",
                    146,
                  ),
        feature(
                    "hag-red-sisterhood",
                    "Rote Schwesternschaft",
                    "Die Wandlung konzentriert sich auf Blut, Schmerz und Gewalt.",
                    "benefit",
                    146,
                  ),
        feature(
                    "hag-sea-sisterhood",
                    "Meerschwesternschaft",
                    "Die Wandlung konzentriert sich auf Wasser, Sturm und die Tiefe.",
                    "benefit",
                    146,
                  ),
      ],
      flaws: [
        feature(
                    "hag-hideous-appearance",
                    "Abscheuliches Aussehen",
                    "Die groteske körperliche Veränderung ist gesellschaftlich belastend und schwer zu verbergen.",
                    "drawback",
                    147,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 2,
      title: "Adeptin der Schwesternschaft",
      description: "Die gewählte Schwesternschaft verleiht eine fortgeschrittene Spezialisierung.",
      boons: [
        feature(
                    "hag-green-sisterhood-adept",
                    "Adeptin der grünen Schwesternschaft",
                    "Gift- und Naturkräfte der grünen Linie werden verstärkt.",
                    "benefit",
                    147,
                    [
                      "hag-green-sisterhood",
                    ],
                  ),
        feature(
                    "hag-red-sisterhood-adept",
                    "Adeptin der roten Schwesternschaft",
                    "Blut- und Gewaltkräfte der roten Linie werden verstärkt.",
                    "benefit",
                    147,
                    [
                      "hag-red-sisterhood",
                    ],
                  ),
        feature(
                    "hag-sea-sisterhood-adept",
                    "Adeptin der Meerschwesternschaft",
                    "Wasser- und Sturmkräfte der maritimen Linie werden verstärkt.",
                    "benefit",
                    147,
                    [
                      "hag-sea-sisterhood",
                    ],
                  ),
      ],
      flaws: [
        feature(
                    "hag-iron-sensitivity",
                    "Eisenempfindlichkeit",
                    "Eisen- und Stahlwaffen verursachen besondere Schmerzen oder zusätzliche Einschränkungen.",
                    "drawback",
                    147,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 3,
      title: "Meisterin der Schwesternschaft",
      description: "Die Figur erreicht die höchste Spezialisierung ihrer gewählten Schwesternschaft.",
      boons: [
        feature(
                    "hag-green-sisterhood-master",
                    "Meisterin der grünen Schwesternschaft",
                    "Die grüne Linie erreicht ihre höchste Spezialisierung.",
                    "benefit",
                    148,
                    [
                      "hag-green-sisterhood-adept",
                    ],
                  ),
        feature(
                    "hag-red-sisterhood-master",
                    "Meisterin der roten Schwesternschaft",
                    "Die rote Linie erreicht ihre höchste Spezialisierung.",
                    "benefit",
                    148,
                    [
                      "hag-red-sisterhood-adept",
                    ],
                  ),
        feature(
                    "hag-sea-sisterhood-master",
                    "Meisterin der Meerschwesternschaft",
                    "Die maritime Linie erreicht ihre höchste Spezialisierung.",
                    "benefit",
                    148,
                    [
                      "hag-sea-sisterhood-adept",
                    ],
                  ),
      ],
      flaws: [
        feature(
                    "hag-pain-of-purity",
                    "Schmerz der Reinheit",
                    "Aufrichtig gute, geweihte oder reinigende Einflüsse verursachen Schmerz und Einschränkungen.",
                    "drawback",
                    148,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 4,
      title: "Erzvettel",
      description: "Die Figur erhält mächtige Blick- und Großmutterflüche, muss jedoch einen grausamen Hunger stillen.",
      boons: [
        feature(
                    "hag-evil-eye",
                    "Böser Blick",
                    "Ein mächtiger Blickfluch schwächt oder kontrolliert ein Ziel.",
                    "action",
                    149,
                  ),
        feature(
                    "hag-grandmother-curse",
                    "Fluch der Großmutter",
                    "Die Figur kann einen weitreichenden und schwer zu brechenden Fluch wirken.",
                    "action",
                    149,
                  ),
      ],
      flaws: [
        feature(
                    "hag-archhag-hunger",
                    "Hunger der Erzvettel",
                    "Die wachsende Vettel verlangt nach bestimmten grausamen Handlungen, Opfern oder Nahrung.",
                    "drawback",
                    149,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
  ],
};

const lich: TransformationDefinition = {
  id: "lich",
  name: "Lich",
  description: "Eine Wandlung in Richtung Untod, Seelenbindung und arkaner Unsterblichkeit.",
  source: "grim-hollow",
  sourcePage: 150,
  tags: [
    "undead",
    "necromancy",
    "soul-vessel",
  ],
  theme: "Untod, Seelenmagie und arkane Unsterblichkeit",
  origin: "Ein verbotenes Ritual, ein Seelengefäß oder die bewusste Abkehr vom natürlichen Tod.",
  stages: [
    {
      stage: 1,
      title: "Gebundene Seele",
      description: "Die Figur bindet ihre Existenz an ein Seelengefäß und wählt ihre Form des Lichdoms.",
      automaticFeatures: [
        feature(
                    "lich-undead-form",
                    "Untote Gestalt",
                    "Die Figur erhält untote Eigenschaften und entfernt sich zunehmend von einer sterblichen Existenz.",
                    "passive",
                    150,
                  ),
      ],
      boons: [
        feature(
                    "lich-memori-lichdom",
                    "Memori-Lichdom",
                    "Die Wandlung konzentriert sich auf Erinnerung, Wissen und geistige Bewahrung.",
                    "benefit",
                    150,
                  ),
        feature(
                    "lich-lich-magica",
                    "Lich Magica",
                    "Die Wandlung konzentriert sich auf Zaubermacht und arkane Vollendung.",
                    "benefit",
                    150,
                  ),
      ],
      flaws: [
        feature(
                    "lich-soul-vessel",
                    "Seelengefäß",
                    "Existenz und Wiederkehr sind an ein Gefäß gebunden; Verlust, Zerstörung oder Entladung haben gravierende Folgen.",
                    "drawback",
                    151,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 2,
      title: "Nekromantische Herrschaft",
      description: "Die Figur vertieft ihre Kontrolle über Untote, Flüche oder verderbende Magie.",
      boons: [
        feature(
                    "lich-acolyte-of-the-undead",
                    "Akolyth der Untoten",
                    "Die Verbindung zu Untoten und die Kontrolle über sie werden stärker.",
                    "passive",
                    151,
                  ),
        feature(
                    "lich-binding-curse",
                    "Bindender Fluch",
                    "Die Figur kann einen einschränkenden und schwer zu lösenden Fluch auferlegen.",
                    "action",
                    151,
                  ),
        feature(
                    "lich-corrupting-magic",
                    "Verderbende Magie",
                    "Zauber erhalten nekrotische oder korrumpierende Wirkung.",
                    "passive",
                    151,
                  ),
      ],
      flaws: [
        feature(
                    "lich-hideous-appearance",
                    "Abscheuliches Aussehen",
                    "Die leichenhafte Erscheinung wird zunehmend offensichtlich und schwer zu verbergen.",
                    "drawback",
                    151,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 3,
      title: "Meister des Untods",
      description: "Konzentration, Heilung durch unheilige Kraft und Kontrolle über Untote erreichen ein neues Niveau.",
      boons: [
        feature(
                    "lich-uncanny-concentration",
                    "Unheimliche Konzentration",
                    "Die Konzentration auf Zauber wird erheblich zuverlässiger.",
                    "passive",
                    152,
                  ),
        feature(
                    "lich-master-of-the-undead",
                    "Meister der Untoten",
                    "Die Figur kontrolliert und stärkt Untote mit größerer Macht.",
                    "passive",
                    152,
                    ["lich-acolyte-of-the-undead"],
                  ),
        feature(
                    "lich-unholy-healing",
                    "Unheilige Heilung",
                    "Nekrotische oder unheilige Kraft kann zur eigenen Heilung genutzt werden.",
                    "action",
                    152,
                  ),
      ],
      flaws: [
        feature(
                    "lich-necromantic-dystrophy",
                    "Nekromantische Dystrophie",
                    "Der Körper zerfällt ohne regelmäßige Seelenenergie oder andere unnatürliche Nahrung.",
                    "drawback",
                    152,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 4,
      title: "Vollendeter Lich",
      description: "Die Figur überwindet ihre sterbliche Existenz und erreicht eine mächtige Form arkanen Untods.",
      boons: [
        feature(
                    "lich-soul-shattering-attack",
                    "Seelenerschütternder Angriff",
                    "Ein mächtiger Angriff erschüttert Körper und Seele des Ziels.",
                    "action",
                    153,
                  ),
        feature(
                    "lich-uncanny-omniscience",
                    "Unheimliche Allwissenheit",
                    "Die Figur erhält außergewöhnlichen Zugriff auf Wissen und Erinnerungen.",
                    "passive",
                    153,
                  ),
        feature(
                    "lich-lord-of-the-undead",
                    "Herr der Untoten",
                    "Die Figur erreicht die höchste Form der Herrschaft über Untote.",
                    "passive",
                    153,
                    ["lich-master-of-the-undead"],
                  ),
      ],
      flaws: [
        feature(
                    "lich-weight-of-the-ages",
                    "Gewicht der Zeitalter",
                    "Das hohe Alter zersetzt die Form und verstärkt die Abhängigkeit vom Seelengefäß.",
                    "drawback",
                    153,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
  ],
};

const lycanthrope: TransformationDefinition = {
  id: "lycanthrope",
  name: "Lykanthrop",
  description: "Eine tierische Wandlung, die Instinkt, Jagd und den Kampf mit der inneren Bestie verbindet.",
  source: "grim-hollow",
  sourcePage: 154,
  tags: [
    "shapechanger",
    "beast",
    "hunt",
  ],
  theme: "Bestie, Jagd und Kontrollverlust",
  origin: "Ein Fluch, eine Verletzung oder eine geerbte Verbindung zu einer lykanthropischen Blutlinie.",
  stages: [
    {
      stage: 1,
      title: "Bestialisches Erwachen",
      description: "Die Figur entwickelt eine Hybridgestalt und bindet sich an die Natur einer Ratte, eines Wolfes oder eines Bären.",
      boons: [
        feature(
                    "lycanthrope-rat-hybrid",
                    "Hybridgestalt: Ratte",
                    "Du zählst zusätzlich als Monstrosität und verwandelst dich mit einer Magieaktion. GE beträgt mindestens 18. Heimlichkeit erhält Übung und doppelten Übungsbonus. Verstecken und Rückzug sind Bonusaktionen. Krallen und Biss verursachen je 1W6 + ST- oder GE-Modifikator Hiebschaden. Du greifst damit mit Vorteil an, wenn ein Feind des Ziels höchstens 1,5 m vom Ziel entfernt ist. Mit Krallen oder Biss kannst du einen Waffenangriff ersetzen. Du bist geübt und wählst ST oder GE für Angriff und Schaden. Nach der Angriffsaktion ist ein weiterer solcher Angriff als Bonusaktion möglich. Die Form dauert 1 Stunde je Wandlungsstufe. Bei freiwilliger Wandlung kannst du sie mit einer Magieaktion beenden. Waffen und Ausrüstung sind nutzbar. Du kannst weder zaubern noch dich auf Zauber konzentrieren und sprichst nur in kurzen Lauten.",
                    "benefit",
                    155,
                  ),
        feature(
                    "lycanthrope-wolf-hybrid",
                    "Hybridgestalt: Wolf",
                    "Du zählst zusätzlich als Monstrosität und verwandelst dich mit einer Magieaktion. ST beträgt mindestens 18. Dein Bewegungstempo steigt um 3 m und Sprinten ist eine Bonusaktion. Krallen und Biss verursachen je 1W8 + ST- oder GE-Modifikator Hiebschaden. Mit Krallen oder Biss kannst du einen Waffenangriff ersetzen. Du bist geübt und wählst ST oder GE für Angriff und Schaden. Nach der Angriffsaktion ist ein weiterer solcher Angriff als Bonusaktion möglich. Die Form dauert 1 Stunde je Wandlungsstufe. Bei freiwilliger Wandlung kannst du sie mit einer Magieaktion beenden. Waffen und Ausrüstung sind nutzbar. Du kannst weder zaubern noch dich auf Zauber konzentrieren und sprichst nur in kurzen Lauten.",
                    "benefit",
                    155,
                  ),
        feature(
                    "lycanthrope-bear-hybrid",
                    "Hybridgestalt: Bär",
                    "Du zählst zusätzlich als Monstrosität und verwandelst dich mit einer Magieaktion. ST beträgt mindestens 20. Dein Klettertempo entspricht deinem Bewegungstempo. Krallen ersetzen einen Waffenangriff und verursachen 1W8 + ST- oder GE-Modifikator Hiebschaden. Du bist geübt und wählst ST oder GE für Angriff und Schaden. Nach einem Treffer kannst du als Bonusaktion das Ziel packen, wenn es höchstens eine Größenkategorie größer ist. Befreiungs-SG = 8 + ST-Modifikator + Übungsbonus. Die Form dauert 1 Stunde je Wandlungsstufe. Bei freiwilliger Wandlung kannst du sie mit einer Magieaktion beenden. Waffen und Ausrüstung sind nutzbar. Du kannst weder zaubern noch dich auf Zauber konzentrieren und sprichst nur in kurzen Lauten.",
                    "benefit",
                    155,
                  ),
      ],
      flaws: [
        feature(
                    "lycanthrope-lust-for-the-hunt",
                    "Lust auf die Jagd",
                    "Wenn deine TP nach einer kurzen oder langen Rast erstmals auf die Hälfte oder weniger fallen, würfle einen WE-Rettungswurf SG 10. Im Licht des Vollmonds scheiterst du automatisch. Bei Fehlschlag wechselst du sofort in die wilde Hybridgestalt und verlierst den Zugriff auf Ausrüstung und Klassenmerkmale. Nähere dich der nächsten wahrnehmbaren Kreatur und bevorzuge Ziele bei halben TP oder darunter. Sprinte, falls nach der Bewegung kein Ziel innerhalb von 1,5 m ist. Greife sonst mit Krallen an und bleibe nach einem Treffer beim gleichen Ziel, solange es über 0 TP liegt. Die Form endet nach 1 Stunde, durch Fluch brechen oder zu Beginn deines Zugs bei vollen TP mit einem WE-Rettungswurf SG 10.",
                    "drawback",
                    156,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 2,
      title: "Jägergestalt",
      description: "Verfolgung, natürliche Verteidigung oder zusätzliche Gestalten verbessern die Jagdfähigkeit.",
      boons: [
        feature(
                    "lycanthrope-hunters-focus",
                    "Jägerfokus",
                    "Markiere in Hybridgestalt als Bonusaktion eine Kreatur innerhalb von 18 m. Die Markierung hält 1 Stunde oder bis zum Tod des Ziels und gilt nur für ein Ziel gleichzeitig. Deine Nahkampftreffer verursachen an ihm zusätzlich 1W6 Schaden desselben Typs. WE-Proben auf Wahrnehmung oder Überlebenskunst zum Auffinden des Ziels haben Vorteil.",
                    "passive",
                    156,
                  ),
        feature(
                    "lycanthrope-iron-hide",
                    "Eisenfell",
                    "In Hybridgestalt erhältst du Resistenz gegen Wucht-, Stich- und Hiebschaden. Magische und versilberte Waffen umgehen diese Resistenz.",
                    "passive",
                    156,
                  ),
        feature(
                    "lycanthrope-kindred-form",
                    "Verwandte Gestalt",
                    "Nimm nach den Regeln von Verwandlung die Gestalt eines Schwarzbären, einer Riesenratte oder eines Wolfs an, passend zu deiner Hybridgestalt. Du verstehst deine bekannten Sprachen und kannst mit Tieren deiner Form kommunizieren. Deine Ausrüstung fällt ab und du kannst nicht sprechen.",
                    "action",
                    156,
                  ),
      ],
      flaws: [
        feature(
                    "lycanthrope-silver-sensitivity",
                    "Silberempfindlichkeit",
                    "In jeder Gestalt bist du anfällig für Wucht-, Stich- und Hiebschaden versilberter Waffen. Gegen Schaden solcher Waffen kannst du keine Resistenz haben.",
                    "drawback",
                    156,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 3,
      title: "Herrschaft der Bestie",
      description: "Die Hybridgestalt entwickelt stärkere Lebenskraft und gefährlichere natürliche Angriffe.",
      boons: [
        feature(
                    "lycanthrope-bestial-vitality",
                    "Bestialische Lebenskraft",
                    "Dein TP-Maximum steigt um deine Charakterstufe und bei jedem weiteren Stufenaufstieg um 1. In Hybridgestalt erhältst du zu Beginn jedes deiner Züge 5 temporäre TP.",
                    "passive",
                    157,
                  ),
        feature(
                    "lycanthrope-shapeshifters-ferocity",
                    "Wildheit des Gestaltwandlers",
                    "In Hybridgestalt verursachen Krallen- und Bissangriffe zusätzlich 1W8 Hiebschaden. Du bist immun gegen Bezaubert und Verängstigt.",
                    "passive",
                    157,
                  ),
      ],
      flaws: [
        feature(
                    "lycanthrope-frayed-thoughts",
                    "Ausgefranste Gedanken",
                    "Du hast Nachteil auf Intelligenzproben und Intelligenzrettungswürfe.",
                    "drawback",
                    157,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 4,
      title: "Ultimativer Räuber",
      description: "Die Bestie erreicht ihre höchste Form und wird nahezu dauerhaft beherrschbar – bis der Räuber übernimmt.",
      boons: [
        feature(
                    "lycanthrope-hybrid-form-affinity",
                    "Affinität zur Hybridgestalt",
                    "In freiwilliger Hybridgestalt kannst du normal sprechen und zaubern. Verbale, somatische und Materialkomponenten ohne angegebenen Goldwert entfallen. Verbündete innerhalb von 6 m haben Vorteil auf Weisheitsproben und Weisheitsrettungswürfe.",
                    "passive",
                    157,
                  ),
        feature(
                    "lycanthrope-wild-instincts",
                    "Wilde Instinkte",
                    "In Hybridgestalt verursachst du bei einem Krallen- oder Bisstreffer gegen ein Ziel mit höchstens der Hälfte seiner TP zusätzlich 1W8 Hiebschaden.",
                    "passive",
                    157,
                  ),
      ],
      flaws: [
        feature(
                    "lycanthrope-ultimate-predator",
                    "Ultimativer Räuber",
                    "Du hast Nachteil auf WE-Rettungswürfe, wenn du eine Kreatur mit höchstens der Hälfte ihrer TP sehen, hören oder riechen kannst. Nimmst du zu Beginn deines Zugs auf diese Weise eine bewusstlose Kreatur wahr, würfle einen WE-Rettungswurf SG 15. Bei Fehlschlag wechselst du in Hybridgestalt oder wirst in bestehender Hybridgestalt wild wie bei Lust auf die Jagd. Ein Erfolg schützt bis zur nächsten langen Rast. Tötest du eine Kreatur in Hybridgestalt, kannst du dich erst am nächsten Morgen bei Tagesanbruch zurückverwandeln.",
                    "drawback",
                    157,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
  ],
};

const ooze: TransformationDefinition = {
  id: "ooze",
  name: "Schleimwesen",
  description: "Eine formlose Wandlung, die den Körper verflüssigt und ungewöhnliche Anpassung, Reichweite und Widerstandskraft ermöglicht.",
  source: "grim-hollow",
  sourcePage: 158,
  tags: [
    "ooze",
    "acid",
    "shapeshifting",
  ],
  theme: "Formlosigkeit, Anpassung und körperlicher Verfall",
  origin: "Kontakt mit einem alchemistischen Experiment, einem lebenden Schleim oder einer körperauflösenden Magie.",
  stages: [
    {
      stage: 1,
      title: "Instabile Gestalt",
      description: "Die Figur entwickelt eine formlose Schleimgestalt und erste funktionale Anpassungen.",
      automaticFeatures: [
        feature(
                    "ooze-ooze-form",
                    "Schleimgestalt",
                    "Die Figur erhält Schleimwesen als zusätzlichen Kreaturentyp und entwickelt formlose Eigenschaften.",
                    "passive",
                    158,
                  ),
      ],
      boons: [
        feature(
                    "ooze-slimy-presence",
                    "Schleimiges Auftreten",
                    "Die formlose Gestalt erleichtert Entkommen, Rutschen und defensive Bewegung.",
                    "passive",
                    158,
                  ),
        feature(
                    "ooze-mutable-body",
                    "Veränderlicher Körper",
                    "Die Figur kann ihre Körperform für unterschiedliche Funktionen anpassen.",
                    "action",
                    158,
                  ),
      ],
      flaws: [
        feature(
                    "ooze-sluggish",
                    "Träge",
                    "Die zähflüssige Form beeinträchtigt Bewegung oder Reaktionsgeschwindigkeit.",
                    "drawback",
                    159,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 2,
      title: "Formbare Masse",
      description: "Die Figur streckt Gliedmaßen und absorbiert Schaden durch eine zähflüssige Körperstruktur.",
      boons: [
        feature(
                    "ooze-elastic-limbs",
                    "Elastische Gliedmaßen",
                    "Gliedmaßen erhalten größere Reichweite und flexible Interaktionsmöglichkeiten.",
                    "passive",
                    159,
                  ),
        feature(
                    "ooze-viscous-durability",
                    "Zähflüssige Haltbarkeit",
                    "Der formlose Körper kann Schaden besser aufnehmen.",
                    "passive",
                    159,
                  ),
      ],
      flaws: [
        feature(
                    "ooze-molten-appearance",
                    "Geschmolzenes Aussehen",
                    "Humanoide Tarnung und soziale Akzeptanz verschlechtern sich deutlich.",
                    "drawback",
                    159,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 3,
      title: "Lebender Schleim",
      description: "Säure und Verschlingen machen den formbaren Körper zu einer gefährlichen Waffe.",
      boons: [
        feature(
                    "ooze-corrosive-membrane",
                    "Ätzende Membran",
                    "Berührung und Nahkampf können Säureschaden verursachen.",
                    "passive",
                    160,
                  ),
        feature(
                    "ooze-engulf",
                    "Verschlingen",
                    "Die Figur kann ein Ziel in ihren Körper aufnehmen und festsetzen.",
                    "action",
                    160,
                  ),
      ],
      flaws: [
        feature(
                    "ooze-physical-decay",
                    "Körperlicher Verfall",
                    "Ausrüstung und Körperstruktur leiden unter der schleimigen Form.",
                    "drawback",
                    160,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 4,
      title: "Vollendetes Schleimwesen",
      description: "Die Figur kann sich aufspalten oder Gegenstände durch formlose Anpassung imitieren.",
      boons: [
        feature(
                    "ooze-ooze-legion",
                    "Schleimlegion",
                    "Die Figur kann Abspaltungen oder mehrere verbundene Schleimkörper erzeugen.",
                    "action",
                    161,
                  ),
        feature(
                    "ooze-object-mimicry",
                    "Gegenstand imitieren",
                    "Form und Erscheinung eines Objekts können angenommen werden.",
                    "action",
                    161,
                  ),
      ],
      flaws: [
        feature(
                    "ooze-slippery-self",
                    "Schlüpfriges Ich",
                    "Erinnerungen, Identität und Persönlichkeit lösen sich zunehmend auf.",
                    "drawback",
                    161,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
  ],
};

const primordial: TransformationDefinition = {
  id: "primordial",
  name: "Urelementar",
  description: "Eine elementare Wandlung, bei der sich die Figur zunehmend mit einer chaotischen Urgewalt verbindet.",
  source: "grim-hollow",
  sourcePage: 162,
  tags: [
    "elemental",
    "aura",
    "primordial",
  ],
  theme: "Elementarkraft, Widerstand und chaotische Urgewalten",
  origin: "Die Verschmelzung mit elementarer Energie, ein uraltes Ritual oder die Berührung einer elementaren Machtquelle.",
  stages: [
    {
      stage: 1,
      title: "Elementares Erwachen",
      description: "Die Figur entwickelt eine urelementare Gestalt und bindet sich an eine elementare Affinität.",
      automaticFeatures: [
        feature(
                    "primordial-primordial-form",
                    "Urelementare Gestalt",
                    "Du erhältst Elementar als zusätzlichen Kreaturentyp. Deine KO steigt um 1, höchstens auf 20.",
                    "passive",
                    162,
                  ),
        feature(
                    "primordial-elemental-affinity",
                    "Elementare Affinität",
                    "Wähle ein Element. Luft: Blitzresistenz und einmal je eigenem Zug Vorteil auf einen Fernkampfwaffen- oder Fernkampfzauberangriff, sofern Luft vorhanden ist. Erde: Wuchtresistenz und zusätzliche temporäre TP in Höhe deines Übungsbonus, wenn du temporäre TP erhältst. Feuer: Feuerresistenz und addiere deinen KO-Modifikator, wenn du Feuerschaden verursachst. Wasser: Kälteresistenz. Wenn eine Kreatur in 9 m TP zurückerhält, kannst du ihr als Reaktion zusätzlich 1W6 TP geben.",
                    "benefit",
                    162,
                  ),
      ],
      flaws: [
        feature(
                    "primordial-planar-binding",
                    "Ebenenbindung",
                    "Die zugehörige Elementarebene zieht die Figur an sich und beeinflusst Ebenenmagie.",
                    "drawback",
                    163,
                  ),
      ],
      featureSelection: {
        boons: 0,
        flaws: 1,
      },
    },
    {
      stage: 2,
      title: "Doppelnatur",
      description: "Ein zweites Element oder ein aktiver Elementarausbruch erweitert die Urkraft.",
      boons: [
        feature(
                    "primordial-dual-nature",
                    "Doppelnatur",
                    "Die Figur erhält Zugang zu einem zweiten Element oder einer elementaren Kombination.",
                    "benefit",
                    163,
                  ),
        feature(
                    "primordial-elemental-burst",
                    "Elementarer Ausbruch",
                    "Ein aktiver Elementarangriff oder unterstützender Impuls setzt gespeicherte Urkraft frei.",
                    "action",
                    163,
                  ),
      ],
      flaws: [
        feature(
                    "primordial-surging-elements",
                    "Wallende Elemente",
                    "Elementare Kräfte brechen ungewollt hervor und beeinflussen Umgebung oder Verbündete.",
                    "drawback",
                    163,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 3,
      title: "Urzeitlicher Körper",
      description: "Die Figur wird zu einem widerstandsfähigen Kanal verschiedener Elementarkräfte.",
      boons: [
        feature(
                    "primordial-ancient-body",
                    "Urzeitlicher Körper",
                    "Der Körper erhält starke elementare Widerstandskraft.",
                    "passive",
                    164,
                  ),
        feature(
                    "primordial-master-of-many-elements",
                    "Meister vieler Elemente",
                    "Die Auswahl und Beherrschung elementarer Kräfte wird erweitert.",
                    "passive",
                    164,
                    ["primordial-dual-nature"],
                  ),
        feature(
                    "primordial-aura-of-awakening",
                    "Aura des Erwachens",
                    "Die Umgebung wird mit elementarer Kraft erfüllt.",
                    "passive",
                    164,
                  ),
      ],
      flaws: [
        feature(
                    "primordial-elemental-imbalance",
                    "Elementares Ungleichgewicht",
                    "Gegensätzliche Elemente oder körperliche Bedürfnisse geraten in Konflikt.",
                    "drawback",
                    164,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 4,
      title: "Urelementares Chaos",
      description: "Die Figur wird zu einer dauerhaften Verkörperung elementarer Urgewalt.",
      boons: [
        feature(
                    "primordial-primordial-aura",
                    "Urelementare Aura",
                    "Eine dauerhafte und mächtige elementare Aura umgibt die Figur.",
                    "passive",
                    165,
                    ["primordial-aura-of-awakening"],
                  ),
        feature(
                    "primordial-elemental-mastery",
                    "Elementarbeherrschung",
                    "Affinitätskräfte werden stärker und können häufiger genutzt werden.",
                    "passive",
                    165,
                    ["primordial-master-of-many-elements"],
                  ),
      ],
      flaws: [
        feature(
                    "primordial-primordial-chaos",
                    "Urelementares Chaos",
                    "Rohe Elementarkraft kann unkontrolliert und zerstörerisch hervorbrechen.",
                    "drawback",
                    165,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
  ],
};

const seraph: TransformationDefinition = {
  id: "seraph",
  name: "Seraph",
  description: "Eine himmlische Wandlung, die Licht, Flug, Schutz und göttliche Vergeltung verkörpert.",
  source: "grim-hollow",
  sourcePage: 166,
  tags: [
    "celestial",
    "radiant",
    "wings",
  ],
  theme: "Licht, Glaube und göttliche Macht",
  origin: "Eine göttliche Berufung, ein himmlischer Segen oder die Berührung einer höheren Macht.",
  stages: [
    {
      stage: 1,
      title: "Himmlisches Erwachen",
      description: "Die Figur erhält eine himmlische Gestalt, Engelsflügel und heilige Angriffe.",
      automaticFeatures: [
        feature(
                    "seraph-celestial-form",
                    "Himmlische Gestalt",
                    "Du erhältst Himmlischer als zusätzlichen Kreaturentyp und Resistenz gegen Strahlenschaden.",
                    "passive",
                    166,
                  ),
      ],
      boons: [
        feature(
                    "seraph-angelic-wings",
                    "Engelsflügel",
                    "Als Bonusaktion erscheinen Flügel für 1 Stunde. Ohne schwere Rüstung entspricht deine Flugbewegung deiner Bewegung. Anwendungen in Höhe deiner Wandlungsstufe je kurzer oder langer Rast.",
                    "passive",
                    166,
                  ),
        feature(
                    "seraph-holy-strikes",
                    "Heilige Schläge",
                    "Bei einem Waffen- oder waffenlosen Treffer oder wenn ein Zaubertrick einer Kreatur Schaden zufügt, kannst du je Wandlungsstufe 1W6 Strahlenschaden hinzufügen. Anwendungen in Höhe von Übungsbonus plus Wandlungsstufe je kurzer oder langer Rast.",
                    "passive",
                    166,
                  ),
      ],
      flaws: [
        feature(
                    "seraph-planar-binding",
                    "Ebenenbindung",
                    "Du hast Nachteil auf Todesrettungswürfe.",
                    "drawback",
                    167,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 2,
      title: "Göttliche Milde",
      description: "Die Figur schützt oder heilt Verbündete und bestraft feindliche Angriffe.",
      boons: [
        feature(
                    "seraph-divine-mercy",
                    "Göttliche Milde",
                    "Die Figur kann Verbündeten Schutz oder Heilung gewähren.",
                    "action",
                    167,
                  ),
        feature(
                    "seraph-holy-retribution",
                    "Heilige Vergeltung",
                    "Angriffe gegen die Figur oder ihre Verbündeten können durch heilige Macht bestraft werden.",
                    "reaction",
                    167,
                  ),
      ],
      flaws: [
        feature(
                    "seraph-blinding-radiance",
                    "Blendendes Strahlen",
                    "Die wahre Gestalt ist schwer zu verbergen und kann andere Wesen beeinträchtigen.",
                    "drawback",
                    167,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 3,
      title: "Himmlischer Vollstrecker",
      description: "Reinigung, Schutz und himmlische Bewaffnung erweitern die göttliche Macht.",
      boons: [
        feature(
                    "seraph-purify-suffering",
                    "Leiden reinigen",
                    "Die Figur kann Zustände, Leiden oder schädliche Einflüsse entfernen.",
                    "action",
                    168,
                    ["seraph-divine-mercy"],
                  ),
        feature(
                    "seraph-protective-wings",
                    "Schützende Flügel",
                    "Flügel können als defensive Reaktion oder schützende Aura eingesetzt werden.",
                    "reaction",
                    168,
                    ["seraph-angelic-wings"],
                  ),
        feature(
                    "seraph-bow-of-celestial-judgment",
                    "Bogen des himmlischen Gerichts",
                    "Die Figur erschafft eine himmlische Fernkampfwaffe.",
                    "action",
                    168,
                  ),
      ],
      flaws: [
        feature(
                    "seraph-beacon-for-darkness",
                    "Leuchtfeuer für die Dunkelheit",
                    "Böse und übernatürliche Mächte können die Figur leichter wahrnehmen und verfolgen.",
                    "drawback",
                    168,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 4,
      title: "Vollendeter Seraph",
      description: "Die Figur erhält eine mächtige heilige Aura oder die vollendete Form ihrer himmlischen Waffe.",
      boons: [
        feature(
                    "seraph-aura-of-holy-purification",
                    "Aura der heiligen Läuterung",
                    "Eine mächtige Aura reinigt und schwächt verderbte Einflüsse.",
                    "passive",
                    169,
                  ),
        feature(
                    "seraph-aura-of-righteous-grace",
                    "Aura rechtschaffener Gnade",
                    "Eine heilige Aura schützt und stärkt Verbündete.",
                    "passive",
                    169,
                  ),
        feature(
                    "seraph-bow-of-celestial-dominion",
                    "Bogen himmlischer Herrschaft",
                    "Die himmlische Fernkampfwaffe erreicht ihre vollendete Form.",
                    "action",
                    169,
                    ["seraph-bow-of-celestial-judgment"],
                  ),
      ],
      flaws: [
        feature(
                    "seraph-seraphic-corruption",
                    "Seraphische Verderbnis",
                    "Handlungen gegen das himmlische Ideal erzeugen Verderbnis, Schmerz oder Machtverlust.",
                    "drawback",
                    169,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
  ],
};

const shadowsteelGhoul: TransformationDefinition = {
  id: "shadowsteel-ghoul",
  name: "Schattenstahl-Ghul",
  description: "Eine ghulartige Wandlung durch Schattenstahl, die untote Zähigkeit, Flüche und körperlichen Verfall verbindet.",
  source: "grim-hollow",
  sourcePage: 170,
  tags: [
    "undead",
    "shadowsteel",
    "curse",
  ],
  theme: "Untod, Schattenstahl und zehrende Verderbnis",
  origin: "Vergiftung oder Verwundung durch Schattenstahl, ein untotes Ritual oder der Fluch eines ghulartigen Wesens.",
  stages: [
    {
      stage: 1,
      title: "Erwachender Schattenstahl",
      description: "Die Figur bindet eine Waffe an ihre Verderbnis und lernt, Schattenstahlflüche zu verstärken.",
      boons: [
        feature(
                    "shadowsteel-ghoul-shadowsteel-weapon",
                    "Schattenstahlwaffe",
                    "Eine Waffe wird an die Verderbnis der Figur gebunden.",
                    "benefit",
                    170,
                  ),
        feature(
                    "shadowsteel-ghoul-shadowsteel-curser",
                    "Schattenstahl-Verflucher",
                    "Die Figur verstärkt Schattenstahlflüche und ihre Auswirkungen.",
                    "passive",
                    170,
                  ),
      ],
      flaws: [
        feature(
                    "shadowsteel-ghoul-debilitating-magic",
                    "Schwächende Magie",
                    "Die Nutzung von Schattenstahl entzieht Körper und Seele Kraft.",
                    "drawback",
                    171,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 2,
      title: "Schattenstahlspezialisierung",
      description: "Die Figur spezialisiert sich auf Magieresistenz, Absorption, Zauberei oder Waffenmeisterschaft.",
      boons: [
        feature(
                    "shadowsteel-ghoul-magic-resistance",
                    "Magieresistenz",
                    "Du hast Vorteil auf Rettungswürfe gegen Zauber.",
                    "passive",
                    171,
                  ),
        feature(
                    "shadowsteel-ghoul-shadowsteel-absorption",
                    "Schattenstahlabsorption",
                    "Ohne getragene Rüstung steigt deine RK um 1.",
                    "reaction",
                    171,
                  ),
        feature(
                    "shadowsteel-ghoul-shadowsteel-caster",
                    "Schattenstahlwirker",
                    "Die Figur nutzt Schattenstahl als Quelle oder Verstärker magischer Effekte.",
                    "passive",
                    171,
                    ["shadowsteel-ghoul-shadowsteel-curser"],
                  ),
        feature(
                    "shadowsteel-ghoul-shadowsteel-weapon-master",
                    "Schattenstahl-Waffenmeister",
                    "Mit deiner Schattenstahlwaffe erhältst du +4 auf Schadenswürfe.",
                    "passive",
                    171,
                    ["shadowsteel-ghoul-shadowsteel-weapon"],
                  ),
      ],
      flaws: [
        feature(
                    "shadowsteel-ghoul-friendless",
                    "Freundlos",
                    "Humanoide und Tiere können dich nicht als Verbündeten betrachten. Lebende Kreaturen können dir gegenüber nicht freundlich sein. Du hast Nachteil auf alle CH-Proben.",
                    "drawback",
                    171,
                  ),
      ],
      featureSelection: {
        boons: 2,
        flaws: 1,
      },
    },
    {
      stage: 3,
      title: "Verfluchte Klaue",
      description: "Die Verderbnis formt einen mächtigen natürlichen Schattenstahlangriff.",
      automaticFeatures: [
        feature(
                    "shadowsteel-ghoul-cursed-claw",
                    "Verfluchte Klaue",
                    "Die Figur erhält einen mächtigen natürlichen Schattenstahlangriff.",
                    "action",
                    172,
                  ),
      ],
      flaws: [
        feature(
                    "shadowsteel-ghoul-healing-resistance",
                    "Heilungsresistenz",
                    "Du erhältst nur die Hälfte normaler oder magischer Heilung. Eine lange Rast stellt weiterhin alle TP wieder her.",
                    "drawback",
                    172,
                  ),
      ],
      featureSelection: {
        boons: 0,
        flaws: 1,
      },
    },
    {
      stage: 4,
      title: "Schattenstahlzorn",
      description: "Die Figur speichert arkane Energie oder entfesselt einen mächtigen offensiven Endzustand.",
      boons: [
        feature(
                    "shadowsteel-ghoul-arcane-shadowsteel-vessel",
                    "Arkanes Schattenstahlgefäß",
                    "Die Figur kann arkane Energie im Schattenstahl speichern.",
                    "passive",
                    173,
                    ["shadowsteel-ghoul-shadowsteel-caster"],
                  ),
        feature(
                    "shadowsteel-ghoul-shadowsteel-wrath",
                    "Schattenstahlzorn",
                    "Die Verderbnis wird als mächtiger offensiver Endzustand entfesselt.",
                    "action",
                    173,
                  ),
      ],
      flaws: [
        feature(
                    "shadowsteel-ghoul-shadowsteel-explosion",
                    "Schattenstahlexplosion",
                    "Angesammelte Verderbnis kann katastrophal und unkontrolliert freigesetzt werden.",
                    "drawback",
                    173,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
  ],
};

const specter: TransformationDefinition = {
  id: "specter",
  name: "Gespenst",
  description: "Eine geisterhafte Wandlung zwischen Leben, Tod und körperloser Existenz.",
  source: "grim-hollow",
  sourcePage: 174,
  tags: [
    "spirit",
    "ethereal",
    "possession",
  ],
  theme: "Tod, Körperlosigkeit und ätherische Existenz",
  origin: "Ein unvollendeter Tod, eine Bindung an einen Ort oder eine starke Verbindung zur Geisterwelt.",
  stages: [
    {
      stage: 1,
      title: "Geisterhafte Spur",
      description: "Die Figur erhält eine spektrale Gestalt, körperlose Bewegung und eine grauenhafte Berührung.",
      automaticFeatures: [
        feature(
                    "specter-spectral-form",
                    "Spektrale Gestalt",
                    "Du erhältst Untoter als zusätzlichen Kreaturentyp und kannst von Untote vertreiben nicht ausgeschlossen werden. Du hast Resistenz gegen nekrotischen Schaden. Hast du diese bereits, wirst du stattdessen immun. Du alterst nicht, bist gegen Alterungseffekte immun und stirbst nicht an Altersschwäche.",
                    "passive",
                    174,
                  ),
      ],
      boons: [
        feature(
                    "specter-incorporeal-movement",
                    "Körperlose Bewegung",
                    "Als Magieaktion bis zum Beginn deines nächsten Zugs körperlos werden. Du bewegst dich mit voller Bewegung durch feste Gegenstände, bist leicht verschleiert und hast Resistenz gegen alle Schadensarten außer Kraft. Endet dein Zug in einem Gegenstand, erleidest du 1W10 Kraftschaden und wirst auf das nächste freie Feld versetzt. Übungsbonus Anwendungen pro langer Rast.",
                    "passive",
                    174,
                  ),
        feature(
                    "specter-horrifying-touch",
                    "Grauenhafte Berührung",
                    "Einmal pro Zug bei einem Nahkampftreffer gegen ein Ziel in 1,5 m kannst du 1W6 nekrotischen Schaden hinzufügen. Anwendungen in Höhe von Übungsbonus plus Wandlungsstufe je kurzer oder langer Rast.",
                    "action",
                    174,
                  ),
      ],
      flaws: [
        feature(
                    "specter-drawn-to-darkness",
                    "Von der Dunkelheit angezogen",
                    "Du hast Nachteil auf Todesrettungswürfe.",
                    "drawback",
                    175,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 2,
      title: "Ätherische Gestalt",
      description: "Die Figur kann zwischen Ebenen wechseln oder ihre Beute fliegend heimsuchen.",
      boons: [
        feature(
                    "specter-ethereal-phasing",
                    "Ätherisches Phasenwandeln",
                    "Wirke Flimmern ohne Zauberplatz. Du hast pro langer Rast so viele Anwendungen wie deine Wandlungsstufe. Solange dieser Zauber wirkt, erhältst du zu Beginn jedes deiner Züge temporäre TP in Höhe deines Übungsbonus plus Wandlungsstufe.",
                    "action",
                    175,
                  ),
        feature(
                    "specter-haunting-flight",
                    "Heimsuchender Flug",
                    "Dein Flugtempo entspricht deinem Bewegungstempo. Im Flug kannst du als Bonusaktion eine sichtbare Kreatur in 9 m zu einem WE-Rettungswurf zwingen. Bei Fehlschlag ist sie 1 Minute verängstigt. SG = 8 + Übungsbonus + Wandlungsstufe. Erneut nach kurzer oder langer Rast.",
                    "passive",
                    175,
                  ),
      ],
      flaws: [
        feature(
                    "specter-detached-from-life",
                    "Vom Leben gelöst",
                    "Wann immer du TP zurückerhältst, halbiere die erhaltenen TP und runde ab.",
                    "drawback",
                    175,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 3,
      title: "Zwischen den Welten",
      description: "Die Figur entzieht Lebenskraft beim Durchqueren und kann Ziele mit ihrer Berührung lähmen.",
      boons: [
        feature(
                    "specter-draining-flight",
                    "Entziehender Flug",
                    "Du kannst Körperlose Bewegung als Bonusaktion aktivieren. Dein Flugtempo durch Heimsuchenden Flug entspricht dem Doppelten deines Bewegungstempos. Während Körperloser Bewegung löst deine Bewegung keine Gelegenheitsangriffe aus. Einmal pro Zug kannst du beim Betreten des Bereichs einer Kreatur einen KO-Rettungswurf erzwingen. SG = 8 + Übungsbonus + Wandlungsstufe. Bei Fehlschlag erleidet das Ziel 6W6 psychischen Schaden und ist bis zum Ende deines nächsten Zugs verängstigt. Bei Erfolg erleidet es nur halben Schaden. Danach steht dieser Effekt erst nach kurzer oder langer Rast erneut zur Verfügung.",
                    "passive",
                    176,
                    ["specter-incorporeal-movement", "specter-haunting-flight"],
                  ),
        feature(
                    "specter-paralyzing-touch",
                    "Lähmende Berührung",
                    "Grauenhafte Berührung verursacht nun 2W6 nekrotischen Schaden. Ein dadurch geschädigtes Ziel kannst du zusätzlich zu einem KO-Rettungswurf zwingen. SG = 8 + Übungsbonus + Wandlungsstufe. Bei Fehlschlag ist es bis zum Beginn deines nächsten Zugs gelähmt, bei Erfolg liegt es am Boden. Anwendungen in Höhe deiner Wandlungsstufe pro kurzer oder langer Rast.",
                    "action",
                    176,
                    ["specter-horrifying-touch"],
                  ),
      ],
      flaws: [
        feature(
                    "specter-fraying-reality",
                    "Ausfransende Realität",
                    "Wenn deine TP nach einer kurzen oder langen Rast erstmals auf die Hälfte oder weniger fallen, mache einen CH-Rettungswurf SG 15. Bei Fehlschlag verhältst du dich 1 Minute lang wie unter dem Zauber Verwirrung.",
                    "drawback",
                    176,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 4,
      title: "Sog des Vergessens",
      description: "Die Figur kann Auslöschung herbeirufen oder einen fremden Körper besetzen.",
      boons: [
        feature(
                    "specter-call-of-annihilation",
                    "Ruf der Auslöschung",
                    "Erzeuge als Bonusaktion einen klagenden Laut. Gewählte Kreaturen innerhalb von 9 m legen einen KO-Rettungswurf ab. SG = 8 + Übungsbonus + Wandlungsstufe. Wer dich nicht hören kann, würfelt mit Vorteil. Konstrukte und Untote sind ausgenommen. Bei Fehlschlag ist das Ziel 1 Minute gezeichnet und erleidet bei jedem Schadensereignis 1W6 zusätzlichen nekrotischen Schaden. Erneut nach langer Rast.",
                    "action",
                    177,
                  ),
        feature(
                    "specter-possession",
                    "Besessenheit",
                    "Betritt als Magieaktion den Bereich eines Humanoiden oder Tiers. Bei misslungenem CH-Rettungswurf SG 15 verschwindest du und steuerst seinen Körper. Das Ziel bleibt bei Bewusstsein, ist aber kampfunfähig. Du kannst nicht als Ziel gewählt werden. Du behältst Gesinnung, IN, WE, CH und deine Immunitäten gegen Bezaubert und Verängstigt. Ansonsten verwendest du die Werte des Ziels ohne Zugriff auf Wissen, Zauber, Magieaktionen, Klassenmerkmale oder Übungen. Der Effekt endet nach 1 Stunde, bei 0 TP des Ziels, durch deine Bonusaktion oder durch einen Effekt gegen Besessenheit. Du erscheinst dann an einem freien Ort in 1,5 m um das Ziel. Erneut nach kurzer oder langer Rast.",
                    "action",
                    177,
                  ),
      ],
      flaws: [
        feature(
                    "specter-pull-of-oblivion",
                    "Sog des Vergessens",
                    "Bei einer natürlichen 1 auf einen W20-Test erleidest du 4W6 Energieschaden, der nicht gemindert werden kann. Sinkst du dadurch auf 0 TP, stirbst du. Nach deinem Tod kann dich nur Magie auf dem Niveau eines Zaubers ab Grad 7 ins Leben zurückholen.",
                    "drawback",
                    177,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
  ],
};

const vampire: TransformationDefinition = {
  id: "vampire",
  name: "Vampir",
  description: "Eine blutgebundene Wandlung, die Hunger, natürliche Waffen und die Macht einer vampirischen Blutlinie vereint.",
  source: "grim-hollow",
  sourcePage: 178,
  tags: [
    "undead",
    "blood",
    "vampire",
  ],
  theme: "Blutdurst, Nacht und unnatürliche Unsterblichkeit",
  origin: "Der Biss eines Vampirs, ein Blutritual oder eine verfluchte Blutlinie.",
  stages: [
    {
      stage: 1,
      title: "Blutdurst",
      description: "Die Figur erhält einen Fangbiss und wählt eine vampirische Blutlinie.",
      automaticFeatures: [
        feature(
                    "vampire-fanged-bite",
                    "Fangbiss",
                    "Angriffsaktion: geübter Biss mit ST oder GE für 1W6 Stichschaden plus Attributsmodifikator. Er zählt weder als Waffe noch als waffenloser Angriff. Hat das getroffene Ziel Blut, erleidet es bei misslungenem KO-Rettungswurf zusätzlich 1W6 nekrotischen Schaden. Du heilst dich um den verursachten nekrotischen Schaden. SG = 8 + Übungsbonus + Wandlungsstufe.",
                    "action",
                    178,
                  ),
      ],
      boons: [
        feature(
                    "vampire-strigoi-bloodline",
                    "Strigoi-Blutlinie",
                    "Die Blutlinie konzentriert sich auf körperliche Jagd, Stärke und bestialische Fähigkeiten.",
                    "benefit",
                    178,
                  ),
        feature(
                    "vampire-soman-bloodline",
                    "Soman-Blutlinie",
                    "Die Blutlinie konzentriert sich auf Magie, Beweglichkeit und übernatürliche Eleganz.",
                    "benefit",
                    178,
                  ),
        feature(
                    "vampire-fzeg-bloodline",
                    "Fzeg-Blutlinie",
                    "Die Blutlinie konzentriert sich auf Beherrschung, Täuschung und Heimlichkeit.",
                    "benefit",
                    178,
                  ),
      ],
      flaws: [
        feature(
                    "vampire-sanguine-curse",
                    "Sanguinischer Fluch",
                    "Blutdurst, Sonnenlicht und weitere klassische vampirische Einschränkungen belasten die Figur.",
                    "drawback",
                    179,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
    {
      stage: 2,
      title: "Nächtlicher Jäger",
      description: "Die Figur spezialisiert sich auf Nachtsehen, untote Seele, Reflexe oder Widerstandskraft.",
      boons: [
        feature(
                    "vampire-eyes-of-the-night",
                    "Augen der Nacht",
                    "Du erhältst Dunkelsicht auf 18 m. Bestehende Dunkelsicht erhöht sich um 18 m.",
                    "passive",
                    179,
                  ),
        feature(
                    "vampire-grave-touched-soul",
                    "Grabberührte Seele",
                    "Du erhältst Resistenz gegen nekrotischen Schaden. Hast du diese bereits, wirst du stattdessen immun.",
                    "passive",
                    179,
                  ),
        feature(
                    "vampire-inhuman-reflexes",
                    "Unmenschliche Reflexe",
                    "Du hast Vorteil auf GE-Rettungswürfe.",
                    "reaction",
                    179,
                  ),
        feature(
                    "vampire-undead-resilience",
                    "Untote Widerstandskraft",
                    "Wenn dich Schaden außer Strahlenschaden auf 0 TP bringt, kannst du stattdessen auf 1 TP fallen. Einmal pro langer Rast.",
                    "passive",
                    179,
                  ),
      ],
      flaws: [
        feature(
                    "vampire-greater-sanguine-curse",
                    "Größerer sanguinischer Fluch",
                    "Im Sonnenlicht hast du Nachteil auf alle W20-Tests. Du musst mindestens alle vier Tage Blut trinken.",
                    "drawback",
                    179,
                  ),
      ],
      featureSelection: {
        boons: 2,
        flaws: 1,
      },
    },
    {
      stage: 3,
      title: "Untoter Adel",
      description: "Der Fangbiss, die Nebelgestalt, Sangromantie oder vampirische Verführung erreichen größere Macht.",
      boons: [
        feature(
                    "vampire-improved-fanged-bite",
                    "Verbesserter Fangbiss",
                    "Du kannst mit der Angriffsaktion zweimal zubeißen. Hast du deinen Fangbiss in dieser Aktion nicht eingesetzt, steht er in diesem Zug als Bonusaktion zur Verfügung.",
                    "passive",
                    180,
                  ),
        feature(
                    "vampire-mist-form",
                    "Nebelgestalt",
                    "Du kannst Gasförmige Gestalt als Aktion oder als Reaktion unmittelbar vor erlittenem Hieb-, Stich- oder Wuchtschaden wirken. Du brauchst weder Komponenten noch Zauberplatz. Anwendungen in Höhe deiner Wandlungsstufe pro langer Rast.",
                    "action",
                    180,
                  ),
        feature(
                    "vampire-sangromancy-specialist",
                    "Sangromantie-Spezialist",
                    "Voraussetzung: Du kannst Zaubertricks wirken. Du erhältst pro Wandlungsstufe einen W12-Sangromantiewürfel für Sangromantie. Lange Rast erneuert alle, Heilung durch Fangbiss stellt einen verbrauchten Würfel wieder her. Nach bekanntem Treffer oder Rettungswurf eines nekrotischen Zaubertricks kannst du bis zu zwei Treffer- oder Sangromantiewürfel für zusätzlichen nekrotischen Schaden ausgeben.",
                    "passive",
                    180,
                  ),
        feature(
                    "vampire-seducers-charm",
                    "Charme des Verführers",
                    "Die vampirische Präsenz kann andere Wesen übernatürlich beeinflussen.",
                    "action",
                    180,
                  ),
      ],
      flaws: [
        feature(
                    "vampire-superior-sanguine-curse",
                    "Überlegener sanguinischer Fluch",
                    "Weitere Tabus sowie stärkere Hunger- und Sonnennachteile treten auf.",
                    "drawback",
                    180,
                  ),
      ],
      featureSelection: {
        boons: 2,
        flaws: 1,
      },
    },
    {
      stage: 4,
      title: "Vollendeter Vampir",
      description: "Die Blutlinie erreicht ihre vollendete Gestalt oder entwickelt mächtige Regeneration.",
      automaticFeatures: [
        feature(
                    "vampire-regeneration",
                    "Regeneration",
                    "Zu Beginn deines Zugs erhältst du 15 TP, wenn du mindestens 1 und weniger als 60 TP hast. Dies entfällt im Sonnenlicht oder wenn du seit dem Ende deines letzten Zugs Strahlenschaden erlitten hast.",
                    "passive",
                    181,
                  ),
      ],
      boons: [
        feature(
                    "vampire-perfected-strigoi-bloodline",
                    "Vollendete Strigoi-Blutlinie",
                    "Die körperlichen und jagdbezogenen Kräfte der Strigoi erreichen ihre höchste Form.",
                    "benefit",
                    181,
                    [
                      "vampire-strigoi-bloodline",
                    ],
                  ),
        feature(
                    "vampire-perfected-soman-bloodline",
                    "Vollendete Soman-Blutlinie",
                    "Die magischen und beweglichen Kräfte der Soman erreichen ihre höchste Form.",
                    "benefit",
                    181,
                    [
                      "vampire-soman-bloodline",
                    ],
                  ),
        feature(
                    "vampire-perfected-fzeg-bloodline",
                    "Vollendete Fzeg-Blutlinie",
                    "Die Kräfte der Beherrschung und Heimlichkeit der Fzeg erreichen ihre höchste Form.",
                    "benefit",
                    181,
                    [
                      "vampire-fzeg-bloodline",
                    ],
                  ),
      ],
      flaws: [
        feature(
                    "vampire-ultimate-sanguine-curse",
                    "Ultimativer sanguinischer Fluch",
                    "Die Figur ist vollständig an Blutdurst und die endgültigen Schwächen ihrer Art gebunden.",
                    "drawback",
                    181,
                  ),
      ],
      featureSelection: {
        boons: 1,
        flaws: 1,
      },
    },
  ],
};

export const transformations: TransformationDefinition[] = [
  aberrantHorror,
  fey,
  fiend,
  hag,
  lich,
  lycanthrope,
  ooze,
  primordial,
  seraph,
  shadowsteelGhoul,
  specter,
  vampire,
];


export function getTransformationStageAutomaticFeatures(
  stage: TransformationStage,
): TransformationFeature[] {
  return [...(stage.automaticFeatures ?? [])];
}

export function getTransformationStageBoons(
  stage: TransformationStage,
): TransformationFeature[] {
  return [
    ...(stage.boons ?? []),
    ...(stage.features ?? []).filter(
      (entry) => entry.kind !== "drawback",
    ),
  ];
}

export function getTransformationStageFlaws(
  stage: TransformationStage,
): TransformationFeature[] {
  return [
    ...(stage.flaws ?? []),
    ...(stage.features ?? []).filter(
      (entry) => entry.kind === "drawback",
    ),
  ];
}

export function getTransformationStageFeatures(
  stage: TransformationStage,
): TransformationFeature[] {
  return [
    ...getTransformationStageAutomaticFeatures(stage),
    ...getTransformationStageBoons(stage),
    ...getTransformationStageFlaws(stage),
  ];
}

export function getTransformationById(
  transformationId: string,
): TransformationDefinition | undefined {
  return transformations.find(
    (entry) => entry.id === transformationId,
  );
}

export function getTransformationStage(
  transformationId: string,
  stage: number,
): TransformationStage | undefined {
  return getTransformationById(
    transformationId,
  )?.stages.find(
    (entry) => entry.stage === stage,
  );
}

export function getActiveTransformationStages(
  transformationId: string,
  currentStage: number,
): TransformationStage[] {
  const transformation =
    getTransformationById(transformationId);

  if (!transformation) {
    return [];
  }

  const safeStage =
    Math.max(0, Math.min(4, currentStage));

  return transformation.stages.filter(
    (entry) => entry.stage <= safeStage,
  );
}

export function getActiveTransformationFeatures(
  transformationId: string,
  currentStage: number,
): TransformationFeature[] {
  return getActiveTransformationStages(
    transformationId,
    currentStage,
  ).flatMap(getTransformationStageFeatures);
}
