import { grimHollowHighLevel } from "./grimHollowHighLevel";
import { grimHollowLevel6 } from "./grimHollowLevel6";
import { spellFact } from "./spellFact";
import type {
  SpellDefinition,
  SpellComponents,
} from "./types";

import { sourceSpellRulesLevel0To3 } from "../../content/phase1/spellRulesLevel0To3";
import { sourceSpellRulesLevel4To5 } from "../../content/srd/spellRulesLevel4To5";
import { grimHollowSpellRulesThroughLevel5 } from "../../content/grimHollow/spellRulesThroughLevel5";
import { abilityLabels } from "../core";
import { cleanSpellRule, readExplicitSpellMechanics, spellOverrides } from "./spellMechanics";

const verbalSomatic = {
  verbal: true,
  somatic: true,
  material: false,
} as const;

const verbalOnly = {
  verbal: true,
  somatic: false,
  material: false,
} as const;

const curatedSpells: SpellDefinition[] = [
  {
    id: "heal", name: "Heilung", level: 6, school: "evocation",
    castingTime: "1 Aktion", range: "18 m", duration: "Sofort",
    components: { verbal: true, somatic: true, material: false }, ritual: false, concentration: false,
    classIds: ["cleric", "druid"], sourceLabel: "D&D Player’s Handbook (2014)", sourcePage: 250,
    description: "Eine sichtbare Kreatur in Reichweite erhält 70 TP zurück. Blindheit, Taubheit und alle Krankheiten des Ziels enden. Der Zauber wirkt bei Konstrukten und Untoten nicht.",
    higherLevels: "Pro Zauberplatzgrad über 6 erhält das Ziel 10 zusätzliche TP zurück.",
  },
  {
    id: "mass-heal", name: "Massenheilung", level: 9, school: "conjuration",
    castingTime: "1 Aktion", range: "18 m", duration: "Sofort",
    components: { verbal: true, somatic: true, material: false }, ritual: false, concentration: false,
    classIds: ["cleric"], sourceLabel: "D&D Player’s Handbook (2014)", sourcePage: 258,
    description: "Verteile bis zu 700 TP Heilung beliebig auf sichtbare Kreaturen in Reichweite. Geheilte Wesen verlieren alle Krankheiten und alle Effekte, die sie blind oder taub machen. Konstrukte und Untote sind ausgenommen.",
  },
  {
    id: "true-resurrection", name: "Wahre Auferstehung", level: 9, school: "necromancy",
    castingTime: "1 Stunde", range: "Berührung", duration: "Sofort",
    components: { verbal: true, somatic: true, material: true, materialDescription: "Weihwasser und Diamanten im Wert von mindestens 25.000 GM, die der Zauber verbraucht" },
    ritual: false, concentration: false,
    classIds: ["cleric", "druid"], sourceLabel: "D&D Player’s Handbook (2014)", sourcePage: 284,
    description: "Belebe ein berührtes Wesen mit vollen TP wieder, wenn es höchstens 200 Jahre tot ist, nicht an Altersschwäche starb und seine Seele frei und willig ist. Der Zauber schließt Wunden, neutralisiert Gifte, heilt Krankheiten, hebt beim Tod wirkende Flüche auf und ersetzt fehlende oder beschädigte Körperteile. Ist der ursprüngliche Körper verschwunden, genügt der Name. Das Wesen erscheint dann an einem freien Ort deiner Wahl innerhalb von 3 m.",
  },

  {
    id: "grasping-vine", name: "Greifende Ranke", level: 4, school: "conjuration",
    castingTime: "1 Bonusaktion", range: "9 m", duration: "Bis zu 1 Minute",
    components: { verbal: true, somatic: true, material: false }, ritual: false, concentration: true,
    classIds: ["druid", "ranger"], sourceLabel: "D&D Player’s Handbook (2014)", sourcePage: 246,
    savingThrowAbility: "dexterity",
    description: "Eine Ranke wächst an einem sichtbaren freien Bodenpunkt in Reichweite. Beim Wirken und als Bonusaktion in weiteren Zügen kannst du sie nach einer sichtbaren Kreatur innerhalb von 9 m um die Ranke greifen lassen. Bei misslungenem GE-Rettungswurf wird die Kreatur 6 m direkt zur Ranke gezogen.",
  },
  {
    id: "destructive-wave", name: "Zerstörerische Welle", level: 5, school: "evocation",
    castingTime: "1 Aktion", range: "Selbst (9 m Radius)", duration: "Sofort",
    components: { verbal: true, somatic: false, material: false }, ritual: false, concentration: false,
    classIds: ["paladin"], sourceLabel: "D&D Player’s Handbook (2014)", sourcePage: 231,
    savingThrowAbility: "constitution",
    description: "Jede Kreatur deiner Wahl innerhalb von 9 m legt einen KO-Rettungswurf ab. Bei Fehlschlag erleidet sie 5W6 Schallschaden und zusätzlich 5W6 Strahlen- oder nekrotischen Schaden deiner Wahl und stürzt zu Boden. Bei Erfolg halbiert sich der Schaden und sie bleibt aufrecht.",
  },

  {
    id: "acid-splash",
    name: "Säurespritzer",
    level: 0,
    school: "conjuration",
    castingTime: "1 Aktion",
    range: "18 m",
    components: verbalSomatic,
    duration: "Sofort",
    concentration: false,
    ritual: false,
    description:
      "Du schleuderst eine Blase aus Säure auf ein Ziel. Das Ziel führt einen Geschicklichkeitsrettungswurf aus und erleidet bei einem Fehlschlag Säureschaden.",
    damage: {
      dice: {
        dice: 1,
        die: 6,
      },
      damageType: "acid",
      savingThrowAbility:
        "dexterity",
    },
    scaling: [
      {
        characterLevel: 5,
        dice: {
          dice: 2,
          die: 6,
        },
      },
      {
        characterLevel: 11,
        dice: {
          dice: 3,
          die: 6,
        },
      },
      {
        characterLevel: 17,
        dice: {
          dice: 4,
          die: 6,
        },
      },
    ],
    classIds: [
      "sorcerer",
      "wizard",
    ],
  },

  {
    id: "chill-touch",
    name: "Kalte Hand",
    level: 0,
    school: "necromancy",
    castingTime: "1 Aktion",
    range: "36 m",
    components: verbalSomatic,
    duration: "1 Runde",
    concentration: false,
    ritual: false,
    description:
      "Eine geisterhafte Hand greift ein Ziel an. Bei einem Treffer erleidet es nekrotischen Schaden und kann bis zum Beginn deines nächsten Zuges keine Trefferpunkte zurückerhalten.",
    damage: {
      dice: {
        dice: 1,
        die: 8,
      },
      damageType: "necrotic",
    },
    scaling: [
      {
        characterLevel: 5,
        dice: {
          dice: 2,
          die: 8,
        },
      },
      {
        characterLevel: 11,
        dice: {
          dice: 3,
          die: 8,
        },
      },
      {
        characterLevel: 17,
        dice: {
          dice: 4,
          die: 8,
        },
      },
    ],
    classIds: [
      "sorcerer",
      "warlock",
      "wizard",
    ],
  },

  {
    id: "eldritch-blast",
    name: "Schauriger Strahl",
    level: 0,
    school: "evocation",
    castingTime: "1 Aktion",
    range: "36 m",
    components: verbalSomatic,
    duration: "Sofort",
    concentration: false,
    ritual: false,
    description:
      "Ein Strahl knisternder Energie schießt auf eine Kreatur. Führe einen Fernkampf-Zauberangriff aus.",
    damage: {
      dice: {
        dice: 1,
        die: 10,
      },
      damageType: "force",
    },
    scaling: [
      {
        characterLevel: 5,
        dice: {
          dice: 2,
          die: 10,
        },
      },
      {
        characterLevel: 11,
        dice: {
          dice: 3,
          die: 10,
        },
      },
      {
        characterLevel: 17,
        dice: {
          dice: 4,
          die: 10,
        },
      },
    ],
    classIds: [
      "warlock",
    ],
  },

  {
    id: "fire-bolt",
    name: "Feuerpfeil",
    level: 0,
    school: "evocation",
    castingTime: "1 Aktion",
    range: "36 m",
    components: verbalSomatic,
    duration: "Sofort",
    concentration: false,
    ritual: false,
    description:
      "Du schleuderst einen Funken aus Feuer. Führe einen Fernkampf-Zauberangriff aus.",
    damage: {
      dice: {
        dice: 1,
        die: 10,
      },
      damageType: "fire",
    },
    scaling: [
      {
        characterLevel: 5,
        dice: {
          dice: 2,
          die: 10,
        },
      },
      {
        characterLevel: 11,
        dice: {
          dice: 3,
          die: 10,
        },
      },
      {
        characterLevel: 17,
        dice: {
          dice: 4,
          die: 10,
        },
      },
    ],
    classIds: [
      "sorcerer",
      "wizard",
    ],
  },

  {
    id: "guidance",
    name: "Führung",
    level: 0,
    school: "divination",
    castingTime: "1 Aktion",
    range: "Berührung",
    components: verbalSomatic,
    duration: "Konzentration, bis zu 1 Minute",
    concentration: true,
    ritual: false,
    description:
      "Das berührte Ziel kann einmal 1W4 auf eine Attributsprobe addieren.",
    classIds: [
      "cleric",
      "druid",
    ],
  },

  {
    id: "light",
    name: "Licht",
    level: 0,
    school: "evocation",
    castingTime: "1 Aktion",
    range: "Berührung",
    components: {
      verbal: true,
      somatic: false,
      material: true,
      materialDescription:
        "Ein Glühwürmchen oder phosphoreszierendes Moos",
    },
    duration: "1 Stunde",
    concentration: false,
    ritual: false,
    description:
      "Ein berührter Gegenstand spendet helles und dämmriges Licht.",
    classIds: [
      "bard",
      "cleric",
      "sorcerer",
      "wizard",
    ],
  },

  {
    id: "mage-hand",
    name: "Magierhand",
    level: 0,
    school: "conjuration",
    castingTime: "1 Aktion",
    range: "9 m",
    components: verbalSomatic,
    duration: "1 Minute",
    concentration: false,
    ritual: false,
    description:
      "Eine schwebende geisterhafte Hand erscheint und kann einfache Gegenstände bewegen oder bedienen.",
    classIds: [
      "bard",
      "sorcerer",
      "warlock",
      "wizard",
    ],
  },

  {
    id: "minor-illusion",
    name: "Einfache Illusion",
    level: 0,
    school: "illusion",
    castingTime: "1 Aktion",
    range: "9 m",
    components: {
      verbal: false,
      somatic: true,
      material: true,
      materialDescription:
        "Ein Stück Vlies",
    },
    duration: "1 Minute",
    concentration: false,
    ritual: false,
    description:
      "Du erschaffst ein Geräusch oder ein unbewegliches Bild eines Gegenstands.",
    classIds: [
      "bard",
      "sorcerer",
      "warlock",
      "wizard",
    ],
  },

  {
    id: "poison-spray",
    name: "Gift versprühen",
    level: 0,
    school: "conjuration",
    castingTime: "1 Aktion",
    range: "3 m",
    components: verbalSomatic,
    duration: "Sofort",
    concentration: false,
    ritual: false,
    description:
      "Du erzeugst eine Wolke aus giftigem Gas. Das Ziel führt einen Konstitutionsrettungswurf aus.",
    damage: {
      dice: {
        dice: 1,
        die: 12,
      },
      damageType: "poison",
      savingThrowAbility:
        "constitution",
    },
    scaling: [
      {
        characterLevel: 5,
        dice: {
          dice: 2,
          die: 12,
        },
      },
      {
        characterLevel: 11,
        dice: {
          dice: 3,
          die: 12,
        },
      },
      {
        characterLevel: 17,
        dice: {
          dice: 4,
          die: 12,
        },
      },
    ],
    classIds: [
      "druid",
      "sorcerer",
      "warlock",
      "wizard",
    ],
  },

  {
    id: "produce-flame",
    name: "Flammen erzeugen",
    level: 0,
    school: "conjuration",
    castingTime: "1 Aktion",
    range: "Selbst",
    components: verbalSomatic,
    duration: "10 Minuten",
    concentration: false,
    ritual: false,
    description:
      "Eine Flamme erscheint in deiner Hand. Du kannst sie als Lichtquelle verwenden oder auf ein Ziel schleudern.",
    damage: {
      dice: {
        dice: 1,
        die: 8,
      },
      damageType: "fire",
    },
    scaling: [
      {
        characterLevel: 5,
        dice: {
          dice: 2,
          die: 8,
        },
      },
      {
        characterLevel: 11,
        dice: {
          dice: 3,
          die: 8,
        },
      },
      {
        characterLevel: 17,
        dice: {
          dice: 4,
          die: 8,
        },
      },
    ],
    classIds: [
      "druid",
    ],
  },

  {
    id: "ray-of-frost",
    name: "Kältestrahl",
    level: 0,
    school: "evocation",
    castingTime: "1 Aktion",
    range: "18 m",
    components: verbalSomatic,
    duration: "Sofort",
    concentration: false,
    ritual: false,
    description:
      "Ein eisiger Strahl verursacht Kälteschaden und reduziert die Bewegung des Ziels bis zum Beginn deines nächsten Zuges.",
    damage: {
      dice: {
        dice: 1,
        die: 8,
      },
      damageType: "cold",
    },
    scaling: [
      {
        characterLevel: 5,
        dice: {
          dice: 2,
          die: 8,
        },
      },
      {
        characterLevel: 11,
        dice: {
          dice: 3,
          die: 8,
        },
      },
      {
        characterLevel: 17,
        dice: {
          dice: 4,
          die: 8,
        },
      },
    ],
    classIds: [
      "sorcerer",
      "wizard",
    ],
  },

  {
    id: "sacred-flame",
    name: "Heilige Flamme",
    level: 0,
    school: "evocation",
    castingTime: "1 Aktion",
    range: "18 m",
    components: verbalSomatic,
    duration: "Sofort",
    concentration: false,
    ritual: false,
    description:
      "Strahlendes Feuer fährt auf ein Ziel herab. Das Ziel führt einen Geschicklichkeitsrettungswurf aus.",
    damage: {
      dice: {
        dice: 1,
        die: 8,
      },
      damageType: "radiant",
      savingThrowAbility:
        "dexterity",
    },
    scaling: [
      {
        characterLevel: 5,
        dice: {
          dice: 2,
          die: 8,
        },
      },
      {
        characterLevel: 11,
        dice: {
          dice: 3,
          die: 8,
        },
      },
      {
        characterLevel: 17,
        dice: {
          dice: 4,
          die: 8,
        },
      },
    ],
    classIds: [
      "cleric",
    ],
  },

  {
    id: "shillelagh",
    name: "Shillelagh",
    level: 0,
    school: "transmutation",
    castingTime: "1 Bonusaktion",
    range: "Berührung",
    components: {
      verbal: true,
      somatic: true,
      material: true,
      materialDescription:
        "Mistelzweig, Kleeblatt und Kampfstab oder Knüppel",
    },
    duration: "1 Minute",
    concentration: false,
    ritual: false,
    description:
      "Ein Kampfstab oder Knüppel wird magisch. Du kannst Weisheit für Angriff und Schaden verwenden.",
    classIds: [
      "druid",
    ],
  },

  {
    id: "spare-the-dying",
    name: "Verschonung der Sterbenden",
    level: 0,
    school: "necromancy",
    castingTime: "1 Aktion",
    range: "Berührung",
    components: verbalSomatic,
    duration: "Sofort",
    concentration: false,
    ritual: false,
    description:
      "Du stabilisierst eine lebende Kreatur mit 0 Trefferpunkten.",
    classIds: [
      "cleric",
    ],
  },

  {
    id: "thaumaturgy",
    name: "Thaumaturgie",
    level: 0,
    school: "transmutation",
    castingTime: "1 Aktion",
    range: "9 m",
    components: verbalOnly,
    duration: "Bis zu 1 Minute",
    concentration: false,
    ritual: false,
    description:
      "Du erzeugst eine kleine übernatürliche Manifestation, beispielsweise eine verstärkte Stimme oder flackernde Flammen.",
    classIds: [
      "cleric",
    ],
  },

  {
    id: "vicious-mockery",
    name: "Bösartiger Spott",
    level: 0,
    school: "enchantment",
    castingTime: "1 Aktion",
    range: "18 m",
    components: verbalOnly,
    duration: "Sofort",
    concentration: false,
    ritual: false,
    description:
      "Du überschüttest ein Ziel mit magisch verstärktem Spott. Es führt einen Weisheitsrettungswurf aus.",
    damage: {
      dice: {
        dice: 1,
        die: 4,
      },
      damageType: "psychic",
      savingThrowAbility: "wisdom",
    },
    scaling: [
      {
        characterLevel: 5,
        dice: {
          dice: 2,
          die: 4,
        },
      },
      {
        characterLevel: 11,
        dice: {
          dice: 3,
          die: 4,
        },
      },
      {
        characterLevel: 17,
        dice: {
          dice: 4,
          die: 4,
        },
      },
    ],
    classIds: [
      "bard",
    ],
  },

  {
    id: "bane",
    name: "Verderben",
    level: 1,
    school: "enchantment",
    castingTime: "1 Aktion",
    range: "9 m",
    components: {
      verbal: true,
      somatic: true,
      material: true,
      materialDescription:
        "Ein Tropfen Blut",
    },
    duration:
      "Konzentration, bis zu 1 Minute",
    concentration: true,
    ritual: false,
    description:
      "Bis zu drei Kreaturen müssen Charismarettungswürfe bestehen. Betroffene Ziele ziehen 1W4 von Angriffs- und Rettungswürfen ab.",
    higherLevels:
      "Für jeden höheren Zauberplatz kann ein zusätzliches Ziel betroffen werden.",
    classIds: [
      "bard",
      "cleric",
    ],
  },

  {
    id: "bless",
    name: "Segnen",
    level: 1,
    school: "enchantment",
    castingTime: "1 Aktion",
    range: "9 m",
    components: {
      verbal: true,
      somatic: true,
      material: true,
      materialDescription:
        "Ein Spritzer Weihwasser",
    },
    duration:
      "Konzentration, bis zu 1 Minute",
    concentration: true,
    ritual: false,
    description:
      "Bis zu drei Kreaturen addieren 1W4 auf Angriffs- und Rettungswürfe.",
    higherLevels:
      "Für jeden höheren Zauberplatz kann ein zusätzliches Ziel betroffen werden.",
    classIds: [
      "cleric",
      "paladin",
    ],
  },

  {
    id: "burning-hands",
    name: "Brennende Hände",
    level: 1,
    school: "evocation",
    castingTime: "1 Aktion",
    range: "Selbst, Kegel von 4,5 m",
    components: verbalSomatic,
    duration: "Sofort",
    concentration: false,
    ritual: false,
    description:
      "Flammen schießen aus deinen Händen. Kreaturen im Bereich führen Geschicklichkeitsrettungswürfe aus.",
    damage: {
      dice: {
        dice: 3,
        die: 6,
      },
      damageType: "fire",
      savingThrowAbility:
        "dexterity",
      halfDamageOnSave: true,
    },
    higherLevels:
      "Der Schaden steigt für jeden höheren Zauberplatz um 1W6.",
    classIds: [
      "sorcerer",
      "wizard",
    ],
  },

  {
    id: "charm-person",
    name: "Person bezaubern",
    level: 1,
    school: "enchantment",
    castingTime: "1 Aktion",
    range: "9 m",
    components: verbalSomatic,
    duration: "1 Stunde",
    concentration: false,
    ritual: false,
    description:
      "Ein Humanoider führt einen Weisheitsrettungswurf aus. Bei einem Fehlschlag ist er von dir bezaubert.",
    higherLevels:
      "Für jeden höheren Zauberplatz kann ein zusätzliches Ziel betroffen werden.",
    classIds: [
      "bard",
      "druid",
      "sorcerer",
      "warlock",
      "wizard",
    ],
  },

  {
    id: "command",
    name: "Befehl",
    level: 1,
    school: "enchantment",
    castingTime: "1 Aktion",
    range: "18 m",
    components: verbalOnly,
    duration: "1 Runde",
    concentration: false,
    ritual: false,
    description:
      "Du sprichst einen einwortigen Befehl. Das Ziel führt einen Weisheitsrettungswurf aus.",
    higherLevels:
      "Für jeden höheren Zauberplatz kann ein zusätzliches Ziel betroffen werden.",
    classIds: [
      "cleric",
      "paladin",
    ],
  },

  {
    id: "cure-wounds",
    name: "Wunden heilen",
    level: 1,
    school: "evocation",
    castingTime: "1 Aktion",
    range: "Berührung",
    components: verbalSomatic,
    duration: "Sofort",
    concentration: false,
    ritual: false,
    description:
      "Eine berührte Kreatur erhält Trefferpunkte zurück.",
    healing: {
      dice: {
        dice: 1,
        die: 8,
      },
    },
    higherLevels:
      "Die Heilung steigt für jeden höheren Zauberplatz um 1W8.",
    classIds: [
      "bard",
      "cleric",
      "druid",
      "paladin",
      "ranger",
    ],
  },

  {
    id: "detect-magic",
    name: "Magie entdecken",
    level: 1,
    school: "divination",
    castingTime: "1 Aktion",
    range: "Selbst",
    components: verbalSomatic,
    duration:
      "Konzentration, bis zu 10 Minuten",
    concentration: true,
    ritual: true,
    description:
      "Du spürst Magie in einem Umkreis von 9 Metern und kannst ihre Schule erkennen.",
    classIds: [
      "bard",
      "cleric",
      "druid",
      "paladin",
      "ranger",
      "sorcerer",
      "wizard",
    ],
  },

  {
    id: "disguise-self",
    name: "Selbstverkleidung",
    level: 1,
    school: "illusion",
    castingTime: "1 Aktion",
    range: "Selbst",
    components: verbalSomatic,
    duration: "1 Stunde",
    concentration: false,
    ritual: false,
    description:
      "Du veränderst das Aussehen deiner Person und deiner getragenen Ausrüstung.",
    classIds: [
      "bard",
      "sorcerer",
      "wizard",
    ],
  },

  {
    id: "entangle",
    name: "Verstricken",
    level: 1,
    school: "conjuration",
    castingTime: "1 Aktion",
    range: "27 m",
    components: verbalSomatic,
    duration:
      "Konzentration, bis zu 1 Minute",
    concentration: true,
    ritual: false,
    description:
      "Ranken wachsen in einem Bereich. Kreaturen können durch einen Stärkerettungswurf festgesetzt werden.",
    classIds: [
      "druid",
    ],
  },

  {
    id: "faerie-fire",
    name: "Feenfeuer",
    level: 1,
    school: "evocation",
    castingTime: "1 Aktion",
    range: "18 m",
    components: verbalOnly,
    duration:
      "Konzentration, bis zu 1 Minute",
    concentration: true,
    ritual: false,
    description:
      "Kreaturen und Gegenstände in einem Würfel werden von Licht umgeben. Angriffe gegen betroffene Ziele können Vorteil erhalten.",
    classIds: [
      "bard",
      "druid",
    ],
  },

  {
    id: "false-life",
    name: "Falsches Leben",
    level: 1,
    school: "necromancy",
    castingTime: "1 Aktion",
    range: "Selbst",
    components: {
      verbal: true,
      somatic: true,
      material: true,
      materialDescription:
        "Eine kleine Menge Alkohol oder destillierter Geist",
    },
    duration: "1 Stunde",
    concentration: false,
    ritual: false,
    description:
      "Du erhältst 1W4 + 4 temporäre Trefferpunkte.",
    classIds: [
      "sorcerer",
      "wizard",
    ],
  },

  {
    id: "find-familiar",
    name: "Vertrauten finden",
    level: 1,
    school: "conjuration",
    castingTime: "1 Stunde",
    range: "3 m",
    components: {
      verbal: true,
      somatic: true,
      material: true,
      materialDescription:
        "Kohle, Weihrauch und Kräuter im Wert von 10 GM",
    },
    duration: "Sofort",
    concentration: false,
    ritual: true,
    description:
      "Du beschwörst einen tierischen Geist, der die Gestalt eines vertrauten Wesens annimmt.",
    classIds: [
      "wizard",
    ],
  },

  {
    id: "fog-cloud",
    name: "Nebelwolke",
    level: 1,
    school: "conjuration",
    castingTime: "1 Aktion",
    range: "36 m",
    components: verbalSomatic,
    duration:
      "Konzentration, bis zu 1 Stunde",
    concentration: true,
    ritual: false,
    description:
      "Eine stark verschleiernde Nebelwolke entsteht.",
    higherLevels:
      "Der Radius steigt für jeden höheren Zauberplatz.",
    classIds: [
      "druid",
      "ranger",
      "sorcerer",
      "wizard",
    ],
  },

  {
    id: "goodberry",
    name: "Gute Beeren",
    level: 1,
    school: "transmutation",
    castingTime: "1 Aktion",
    range: "Berührung",
    components: {
      verbal: true,
      somatic: true,
      material: true,
      materialDescription:
        "Ein Mistelzweig",
    },
    duration: "24 Stunden",
    concentration: false,
    ritual: false,
    description:
      "Bis zu zehn magische Beeren erscheinen. Jede Beere stellt 1 Trefferpunkt wieder her und nährt eine Kreatur.",
    classIds: [
      "druid",
      "ranger",
    ],
  },

  {
    id: "guiding-bolt",
    name: "Lenkendes Geschoss",
    level: 1,
    school: "evocation",
    castingTime: "1 Aktion",
    range: "36 m",
    components: verbalSomatic,
    duration: "1 Runde",
    concentration: false,
    ritual: false,
    description:
      "Ein Lichtblitz trifft ein Ziel. Führe einen Fernkampf-Zauberangriff aus.",
    damage: {
      dice: {
        dice: 4,
        die: 6,
      },
      damageType: "radiant",
    },
    higherLevels:
      "Der Schaden steigt für jeden höheren Zauberplatz um 1W6.",
    classIds: [
      "cleric",
    ],
  },

  {
    id: "healing-word",
    name: "Heilendes Wort",
    level: 1,
    school: "evocation",
    castingTime: "1 Bonusaktion",
    range: "18 m",
    components: verbalOnly,
    duration: "Sofort",
    concentration: false,
    ritual: false,
    description:
      "Eine Kreatur in Reichweite erhält Trefferpunkte zurück.",
    healing: {
      dice: {
        dice: 1,
        die: 4,
      },
    },
    higherLevels:
      "Die Heilung steigt für jeden höheren Zauberplatz um 1W4.",
    classIds: [
      "bard",
      "cleric",
      "druid",
    ],
  },

  {
    id: "hellish-rebuke",
    name: "Höllischer Tadel",
    level: 1,
    school: "evocation",
    castingTime: "1 Reaktion",
    range: "18 m",
    components: verbalSomatic,
    duration: "Sofort",
    concentration: false,
    ritual: false,
    description:
      "Als Reaktion auf erlittenen Schaden lässt du Flammen um den Angreifer auflodern.",
    damage: {
      dice: {
        dice: 2,
        die: 10,
      },
      damageType: "fire",
      savingThrowAbility:
        "dexterity",
      halfDamageOnSave: true,
    },
    higherLevels:
      "Der Schaden steigt für jeden höheren Zauberplatz um 1W10.",
    classIds: [
      "warlock",
    ],
  },

  {
    id: "heroism",
    name: "Heldenmut",
    level: 1,
    school: "enchantment",
    castingTime: "1 Aktion",
    range: "Berührung",
    components: verbalSomatic,
    duration:
      "Konzentration, bis zu 1 Minute",
    concentration: true,
    ritual: false,
    description:
      "Eine Kreatur wird immun gegen den Zustand Verängstigt und erhält in jedem Zug temporäre Trefferpunkte.",
    classIds: [
      "bard",
      "paladin",
    ],
  },

  {
    id: "hex",
    name: "Verhexen",
    level: 1,
    school: "enchantment",
    castingTime: "1 Bonusaktion",
    range: "27 m",
    components: {
      verbal: true,
      somatic: true,
      material: true,
      materialDescription:
        "Das versteinerte Auge eines Molchs",
    },
    duration:
      "Konzentration, bis zu 1 Stunde",
    concentration: true,
    ritual: false,
    description:
      "Du verfluchst ein Ziel. Deine Treffer verursachen zusätzlich 1W6 nekrotischen Schaden.",
    classIds: [
      "warlock",
    ],
  },

  {
    id: "hunter-s-mark",
    name: "Mal des Jägers",
    level: 1,
    school: "divination",
    castingTime: "1 Bonusaktion",
    range: "27 m",
    components: verbalOnly,
    duration:
      "Konzentration, bis zu 1 Stunde",
    concentration: true,
    ritual: false,
    description:
      "Du markierst ein Ziel. Deine Waffentreffer verursachen zusätzlich 1W6 Schaden.",
    classIds: [
      "ranger",
    ],
  },

  {
    id: "mage-armor",
    name: "Magierrüstung",
    level: 1,
    school: "abjuration",
    castingTime: "1 Aktion",
    range: "Berührung",
    components: {
      verbal: true,
      somatic: true,
      material: true,
      materialDescription:
        "Ein Stück gehärtetes Leder",
    },
    duration: "8 Stunden",
    concentration: false,
    ritual: false,
    description:
      "Die Rüstungsklasse eines ungerüsteten Ziels beträgt 13 plus Geschicklichkeitsmodifikator.",
    classIds: [
      "sorcerer",
      "wizard",
    ],
  },

  {
    id: "magic-missile",
    name: "Magisches Geschoss",
    level: 1,
    school: "evocation",
    castingTime: "1 Aktion",
    range: "36 m",
    components: verbalSomatic,
    duration: "Sofort",
    concentration: false,
    ritual: false,
    description:
      "Drei magische Geschosse treffen automatisch und verursachen jeweils 1W4 + 1 Energieschaden.",
    damage: {
      dice: {
        dice: 1,
        die: 4,
      },
      damageType: "force",
    },
    higherLevels:
      "Für jeden höheren Zauberplatz entsteht ein zusätzliches Geschoss.",
    classIds: [
      "sorcerer",
      "wizard",
    ],
  },

  {
    id: "protection-from-evil-and-good",
    name: "Schutz vor Gut und Böse",
    level: 1,
    school: "abjuration",
    castingTime: "1 Aktion",
    range: "Berührung",
    components: {
      verbal: true,
      somatic: true,
      material: true,
      materialDescription:
        "Weihwasser oder pulverisiertes Silber und Eisen",
    },
    duration:
      "Konzentration, bis zu 10 Minuten",
    concentration: true,
    ritual: false,
    description:
      "Das Ziel wird gegen bestimmte übernatürliche Kreaturentypen geschützt.",
    classIds: [
      "cleric",
      "paladin",
      "warlock",
      "wizard",
    ],
  },

  {
    id: "shield",
    name: "Schild",
    level: 1,
    school: "abjuration",
    castingTime: "1 Reaktion",
    range: "Selbst",
    components: verbalSomatic,
    duration: "1 Runde",
    concentration: false,
    ritual: false,
    description:
      "Eine unsichtbare Barriere gewährt bis zum Beginn deines nächsten Zuges +5 auf die Rüstungsklasse.",
    classIds: [
      "sorcerer",
      "wizard",
    ],
  },

  {
    id: "shield-of-faith",
    name: "Schild des Glaubens",
    level: 1,
    school: "abjuration",
    castingTime: "1 Bonusaktion",
    range: "18 m",
    components: {
      verbal: true,
      somatic: true,
      material: true,
      materialDescription:
        "Ein kleines Pergament mit heiligem Text",
    },
    duration:
      "Konzentration, bis zu 10 Minuten",
    concentration: true,
    ritual: false,
    description:
      "Ein Ziel erhält für die Dauer +2 auf die Rüstungsklasse.",
    classIds: [
      "cleric",
      "paladin",
    ],
  },

  {
    id: "sleep",
    name: "Schlaf",
    level: 1,
    school: "enchantment",
    castingTime: "1 Aktion",
    range: "27 m",
    components: {
      verbal: true,
      somatic: true,
      material: true,
      materialDescription:
        "Sand, Rosenblüten oder eine Grille",
    },
    duration: "1 Minute",
    concentration: false,
    ritual: false,
    description:
      "Kreaturen in einem Bereich fallen abhängig von ihren Trefferpunkten in magischen Schlaf.",
    classIds: [
      "bard",
      "sorcerer",
      "wizard",
    ],
  },

  {
    id: "speak-with-animals",
    name: "Mit Tieren sprechen",
    level: 1,
    school: "divination",
    castingTime: "1 Aktion",
    range: "Selbst",
    components: verbalSomatic,
    duration: "10 Minuten",
    concentration: false,
    ritual: true,
    description:
      "Du kannst Tiere verstehen und verbal mit ihnen kommunizieren.",
    classIds: [
      "bard",
      "druid",
      "ranger",
    ],
  },

  {
    id: "thunderwave",
    name: "Donnerwoge",
    level: 1,
    school: "evocation",
    castingTime: "1 Aktion",
    range: "Selbst, Würfel von 4,5 m",
    components: verbalSomatic,
    duration: "Sofort",
    concentration: false,
    ritual: false,
    description:
      "Eine Welle aus Donnerkraft trifft Kreaturen in einem Bereich.",
    damage: {
      dice: {
        dice: 2,
        die: 8,
      },
      damageType: "thunder",
      savingThrowAbility:
        "constitution",
      halfDamageOnSave: true,
    },
    higherLevels:
      "Der Schaden steigt für jeden höheren Zauberplatz um 1W8.",
    classIds: [
      "bard",
      "druid",
      "sorcerer",
      "wizard",
    ],
  },
];


function parseSourceComponents(value: string): SpellComponents {
  const normalized = value.toUpperCase();
  const materialMatch = value.match(/M\s*\((.+)\)/i);
  return {
    verbal: /(^|[,\s])V([,\s]|$)/.test(normalized),
    somatic: /(^|[,\s])S([,\s]|$)/.test(normalized),
    material: /(^|[,\s])M([,\s(]|$)/.test(normalized),
    materialDescription: materialMatch?.[1],
  };
}

const sourceSpellRules = [
  ...sourceSpellRulesLevel0To3,
  ...sourceSpellRulesLevel4To5,
  ...grimHollowSpellRulesThroughLevel5,
];
type SourceSpellRule = (typeof sourceSpellRules)[number];
const sourceRuleById = new Map<string, SourceSpellRule>(sourceSpellRules.map((spell) => [spell.id, spell]));

const curatedSpellIds = new Set(curatedSpells.map((spell) => spell.id));

const importedSpells: SpellDefinition[] = sourceSpellRules
  .filter((spell) => !curatedSpellIds.has(spell.id))
  .map((spell) => ({
    id: spell.id,
    name: spell.name,
    level: spell.level as SpellDefinition["level"],
    school: spell.school as SpellDefinition["school"],
    castingTime: spell.castingTime,
    range: spell.range,
    components: parseSourceComponents(spell.components),
    duration: spell.duration,
    concentration: spell.concentration,
    ritual: spell.ritual,
    description: cleanSpellRule(spell.rulesTextEnglish) || "Für diesen Zauber liegt kein verlässlicher Kurztext vor.",
    classIds: [...spell.classIds],
  }));

function applySpellMechanics(spell: SpellDefinition): SpellDefinition {
  const source = sourceRuleById.get(spell.id);
  const rulesText = cleanSpellRule(source?.rulesTextEnglish ?? "");
  const higherLevels = cleanSpellRule(source?.scalingTextEnglish ?? "");
  const mechanics = readExplicitSpellMechanics(rulesText || spell.description, higherLevels, spell.level);
  const override = spellOverrides[spell.id];
  const resolved: SpellDefinition = {
    ...spell,
    ...mechanics,
    damage: spell.damage ?? mechanics.damage,
    healing: spell.healing ?? mechanics.healing,
    scaling: spell.scaling ?? mechanics.scaling,
    ...(source ? { castingTime:spellFact(source.castingTime), range:spellFact(source.range), duration:spellFact(source.duration), components: parseSourceComponents(source.components) } : {}),
    sourceLabel: source?.source ?? spell.sourceLabel,
    sourcePage: source && "sourcePage" in source ? source.sourcePage ?? spell.sourcePage : spell.sourcePage,
    mechanicsReview: override ? "checked" : "source-excerpt",
    ...(rulesText && rulesText !== spell.description ? { rulesText } : {}),
    higherLevels: spell.higherLevels || higherLevels || undefined,
    ...override,
  };
  if (/[…]|\.\.\.$/.test(resolved.description.trim())) {
    resolved.description = resolved.description.replace(/[^.!?]*?(?:\.\.\.|…)\s*$/, "").trim() +
      " [Der vorliegende Quellauszug ist unvollständig; Einzelheiten bitte im Regelbuch prüfen.]";
  }
  const save = resolved.savingThrowAbility ?? resolved.damage?.savingThrowAbility;
  return {
    ...resolved,
    savingThrows: save ? [abilityLabels[save]] : undefined,
    damageText: resolved.damage?.dice ? [
      `${resolved.damage.dice.dice}W${resolved.damage.dice.die}${resolved.damage.flatModifier ? ` + ${resolved.damage.flatModifier}` : ""}${resolved.damage.addsCastingModifier ? " + Zauberattributsmodifikator" : ""}${resolved.damageNote ? ` · ${resolved.damageNote}` : ""}`,
    ] : undefined,
    healingText: resolved.healing ? [
      `${resolved.healing.dice.dice}W${resolved.healing.dice.die}${resolved.healing.addsCastingModifier !== false ? " + Zauberattributsmodifikator" : ""}`,
    ] : undefined,
  };
}

/** Zentrale, deduplizierte Zauber-Registry für Creator, Sheet und Compendium. */
export const spells: SpellDefinition[] = [...curatedSpells, ...importedSpells].map(applySpellMechanics).concat(grimHollowLevel6, grimHollowHighLevel)
  .sort((a, b) => a.level - b.level || a.name.localeCompare(b.name, "de"));

export const spellRegistry = new Map(spells.map((spell) => [spell.id, spell]));

export function getSpellById(
  spellId: string,
): SpellDefinition | undefined {
  return spellRegistry.get(spellId === "hunters-mark" ? "hunter-s-mark" : spellId);
}

export function getSpellsForClass(
  classId: string,
): SpellDefinition[] {
  return spells.filter(
    (spell) =>
      spell.classIds.includes(classId),
  );
}

export function getSpellsForClassAndLevel(
  classId: string,
  spellLevel: number,
): SpellDefinition[] {
  return spells.filter(
    (spell) =>
      spell.level === spellLevel &&
      spell.classIds.includes(classId),
  );
}
