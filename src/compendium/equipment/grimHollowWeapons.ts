import type { DamageType, WeaponItem, WeaponProperty } from "./types";

type WeaponRow = [
  id: string, name: string, dice: number, die: number, type: DamageType,
  weight: number, price: number, properties: WeaponProperty[], techniques: string, mastery: string,
  range?: [number, number?], versatileDie?: number,
];

// Grim Hollow Player's Guide (2025), Kapitel 5, S. 122–129.
const rows: WeaponRow[] = [
  ["catchpole", "Fangstange", 1, 6, "piercing", 5, 500, ["reach", "two-handed"], "Schaftangriff", "Verstricken"],
  ["cavalry-flail", "Reiterflegel", 1, 8, "bludgeoning", 3, 500, [], "Schwung 1W12", "Schnell"],
  ["cavalry-hammer", "Reiterhammer", 1, 8, "bludgeoning", 3, 500, [], "Rüstungsbrechend, Schwung 1W12", "Verlangsamen"],
  ["cavalry-pick", "Reiterpicke", 1, 8, "piercing", 3, 500, [], "Rüstungsbrechend, Schwung 1W12", "Schwächen"],
  ["chakram", "Chakram", 1, 6, "slashing", 1, 500, ["finesse", "light", "thrown"], "", "Rückkehr", [30, 120]],
  ["claymore", "Claymore", 2, 6, "slashing", 7, 500, ["heavy", "two-handed"], "", "Brutal"],
  ["double-blade", "Doppelklinge", 1, 6, "slashing", 5, 500, ["two-handed"], "Doppelwaffe, Schwung 1W10", "Abfangen"],
  ["double-spear", "Doppelspeer", 1, 6, "piercing", 4, 500, ["two-handed"], "Doppelwaffe, Schwung 1W10", "Abfangen"],
  ["elite-rapier", "Meisterrapier", 1, 8, "piercing", 2, 500, ["finesse"], "", "Schnell"],
  ["fighting-chain", "Kampfkette", 1, 4, "bludgeoning", 3, 500, ["finesse", "reach", "two-handed"], "Doppelwaffe", "Entwaffnen"],
  ["brutal-chain", "Brutale Kampfkette", 1, 6, "slashing", 6, 750, ["finesse", "reach", "two-handed"], "Doppelwaffe", "Brutal"],
  ["hook-chain", "Hakenkette", 1, 4, "bludgeoning", 3, 500, ["finesse", "reach", "two-handed"], "Alternativ Stichschaden, Doppelwaffe", "Verstricken"],
  ["sickle-chain", "Sichelkette", 1, 4, "bludgeoning", 3, 500, ["finesse", "reach", "two-handed"], "Alternativ Hiebschaden, Doppelwaffe", "Verstricken"],
  ["gladiator-net", "Gladiatorennetz", 1, 6, "bludgeoning", 5, 350, ["thrown"], "", "Verstricken", [10, 30]],
  ["guardian-poleaxe", "Wächter-Streitaxt", 1, 10, "slashing", 9, 750, ["heavy", "reach", "two-handed"], "Alternativ Stichschaden, Schaftangriff", "Abfangen"],
  ["knightly-lance", "Ritterlanze", 2, 6, "piercing", 6, 500, ["reach", "two-handed"], "Beritten einhändig, Schwung 2W10", "Abfangen"],
  ["knightly-sword", "Ritterschwert", 1, 8, "slashing", 3, 750, ["versatile"], "", "Verteidigen", undefined, 10],
  ["military-fork", "Kriegsgabel", 2, 6, "piercing", 8, 500, ["heavy", "reach", "two-handed"], "Schaftangriff", "Entwaffnen"],
  ["parrying-dagger", "Parierdolch", 1, 4, "piercing", 1, 350, ["finesse", "light", "thrown"], "", "Entwaffnen", [20, 60]],
  ["polearm", "Kriegsstangenwaffe", 1, 12, "piercing", 12, 500, ["heavy", "reach", "two-handed"], "Schaftangriff", "Abfangen"],
  ["punching-dagger", "Faustdolch", 1, 4, "piercing", 1, 300, ["finesse", "light"], "Rüstungsbrechend", "Verteidigen"],
  ["returning-club", "Rückkehrkeule", 1, 4, "bludgeoning", 2, 300, ["light", "thrown"], "", "Rückkehr", [20, 60]],
  ["sabre", "Säbel", 1, 8, "slashing", 2, 500, ["finesse"], "", "Schnell"],
  ["sheathed-staff", "Umhüllter Stab", 1, 6, "bludgeoning", 6, 500, ["versatile"], "Doppelwaffe, Mönchswaffe", "Umwerfen", undefined, 8],
  ["side-handle-baton", "Seitengriff-Schlagstock", 1, 4, "bludgeoning", 2, 500, ["finesse", "light"], "", "Schnell"],
  ["wrath-axe", "Zornesaxt", 2, 6, "slashing", 12, 750, ["heavy", "two-handed"], "Schaftangriff, Schwung 2W8", "Brutal"],
  ["wrath-maul", "Zorneshammer", 2, 6, "bludgeoning", 15, 750, ["heavy", "two-handed"], "Schaftangriff, Schwung 2W8", "Brutal"],
  ["arbalest", "Arbaleste", 2, 6, "piercing", 20, 750, ["ammunition", "heavy", "loading", "two-handed"], "Bolzen", "Starker Zug", [80, 300]],
  ["blackpowder-pistol", "Schwarzpulverpistole", 2, 4, "piercing", 4, 200, ["ammunition", "light", "loading"], "Schwarzpulver, Papierpatrone", "Bedrängen", [20, 80]],
  ["blackpowder-rifle", "Schwarzpulvergewehr", 2, 6, "piercing", 10, 500, ["ammunition", "loading", "two-handed"], "Schwarzpulver, Papierpatrone", "Verlangsamen", [80, 300]],
  ["blunderbuss", "Donnerbüchse", 2, 6, "piercing", 10, 750, ["ammunition", "loading", "two-handed"], "Schwarzpulver, Unhandlich, Papierpatrone", "Streuung 3 m", [30, 90]],
  ["hand-blunderbuss", "Handdonnerbüchse", 2, 4, "piercing", 4, 500, ["ammunition", "loading"], "Schwarzpulver, Papierpatrone", "Streuung 1,5 m", [15, 60]],
  ["composite-longbow", "Kompositlangbogen", 1, 8, "piercing", 2, 750, ["ammunition", "heavy", "two-handed"], "Pfeil", "Starker Zug", [200, 600]],
  ["composite-shortbow", "Kompositkurzbogen", 1, 6, "piercing", 2, 400, ["ammunition", "two-handed"], "Pfeil", "Starker Zug", [100, 400]],
  ["dragon-pistol", "Drachenpistole", 2, 4, "piercing", 4, 350, ["ammunition", "loading"], "Schwarzpulver, Drachenschrot", "Streuung 1,5 m", [20]],
  ["dragon-rifle", "Drachengewehr", 2, 6, "piercing", 4, 750, ["ammunition", "loading"], "Schwarzpulver, Drachenschrot", "Streuung 3 m", [30]],
  ["flame-bellows", "Flammenbalg", 2, 6, "fire", 11, 750, ["ammunition", "loading", "two-handed"], "Unhandlich, Balgbehälter, Magazin (20)", "Streuung 3 m", [15]],
  ["repeater-crossbow", "Repetierarmbrust", 1, 8, "piercing", 7, 750, ["ammunition", "two-handed"], "Bolzen, Magazin (6), Repetierer", "Verlangsamen", [80, 300]],
  ["hand-repeater-crossbow", "Handrepetierarmbrust", 1, 6, "piercing", 3, 500, ["ammunition", "light"], "Bolzen, Magazin (3), Repetierer", "Bedrängen", [30, 120]],
  ["heavy-repeater-crossbow", "Schwere Repetierarmbrust", 1, 10, "piercing", 20, 1000, ["ammunition", "heavy", "two-handed"], "Bolzen, Magazin (9), Repetierer", "Stoßen", [100, 400]],
  ["repeater-needler", "Repetiernadelwerfer", 1, 1, "piercing", 3, 500, ["ammunition", "light"], "Blasrohrnadel, Magazin (6), Repetierer", "Bedrängen", [30, 120]],
  ["repeater-slinger", "Repetierschleuder", 1, 8, "bludgeoning", 9, 750, ["ammunition", "two-handed"], "Schleuderkugel, Magazin (9), Repetierer", "Verlangsamen", [80, 300]],
];

const techniquesRules: Record<string, string> = {
  "Rüstungsbrechend": "+1 auf den Angriff gegen ein Ziel mit Rüstung oder RK 18+.",
  "Schwung": "Nach mindestens 6 m geradliniger Bewegung in diesem Zug gelten bei einem Treffer die angegebenen Schwungwürfel.",
  "Doppelwaffe": "Zählt für den Kampf mit zwei Waffen als zwei leichte Waffen. Hat die Waffe zugleich die Eigenschaft Reichweite, darfst du pro Zug nur eine der beiden Eigenschaften nutzen.",
  "Schaftangriff": "Nach einem Angriff mit dieser Waffe als Teil der Angriffsaktion darfst du als Bonusaktion mit dem Schaft angreifen. Treffer: 1W6 Wuchtschaden plus Attributsmodifikator.",
  "Magazin": "Die Zahl gibt die Kapazität an. Magazinwechsel als Bonusaktion. Ein leeres Magazin zu füllen dauert 1 Minute. Zwei leere Magazine sind enthalten, weitere kosten je 25 GM.",
  "Repetierer": "Zusätzliche Angriffe derselben Angriffsaktion sind möglich. Danach ist ein weiterer Schuss als Bonusaktion möglich. Dessen Angriffswurf erhält den Attributsmodifikator nur, wenn er negativ ist.",
  "Schwarzpulver": "Der Schuss ist bis 90 m hörbar. Eine durchnässte Waffe kann bis nach 1 Stunde Trocknen nicht schießen.",
  "Unhandlich": "Verwendet Stärke für Angriff und Schaden.",
};

const masteryRules: Record<string, string> = {
  "Abfangen": "Betritt ein Ziel deine Reichweite, darfst du als Reaktion mit dieser Waffe einen Nahkampfangriff dagegen ausführen.",
  "Brutal": "Kritisch bei 19–20. Ist der Kritbereich bereits erweitert, sinkt seine Untergrenze zusätzlich um 1. Ein kritischer Treffer verursacht einen weiteren Schadenswürfel der Waffe.",
  "Verteidigen": "Bei einem Nahkampftreffer gegen dich kannst du als Reaktion 1W4 auf deine RK addieren, auch gegen den auslösenden Angriff.",
  "Entwaffnen": "Nach einem Treffer mit der Angriffsaktion kannst du im selben Zug als Bonusaktion einen vergleichenden Angriffswurf ohne Vor- oder Nachteil machen. Bei höherem Ergebnis lässt das Ziel seine Waffe fallen, sofern es sie fallen lassen kann. Bei kritischem Ergebnis kannst du sie bis 4,5 m vom Ziel entfernt fallen lassen oder mit freier Hand fangen.",
  "Verstricken": "Nach einem Treffer mit der Angriffsaktion kannst du das Ziel im selben Zug als Bonusaktion festsetzen. GE-Rettungswurf gegen SG 10 + Übungsbonus. Riesige und größere Ziele bestehen automatisch. Zum Entkommen ist eine Aktion für ST (Athletik) oder GE (Akrobatik) gegen denselben SG nötig. Solange das Ziel festgesetzt ist, kannst du mit der Waffe kein anderes Ziel angreifen. Loslassen beendet den Griff.",
  "Rückkehr": "Nach einem Fernkampfangriff kehrt die Waffe sofort zurück. Mit freier Hand kannst du sie auffangen.",
  "Schnell": "Nach einem Fehlschlag erhält dein erster Angriff mit dieser Waffe gegen dasselbe Ziel bis zum Ende deines nächsten Zugs Vorteil. Bei Treffer zusätzlich 1W4 Schaden des Waffentyps.",
  "Starker Zug": "Bei ST unter 13 hast du Nachteil. Addiere Stärke- und Geschicklichkeitsmodifikator zum Schaden.",
  "Streuung": "Nach einem Treffer mit der Angriffsaktion erleiden andere Kreaturen im angegebenen Radius um das Zielfeld 1 + GE-Modifikator Schaden (mindestens 2) vom Typ des Treffers. Belegt das Ziel mehrere Felder, wähle eines davon.",
  "Bedrängen": "Wenn du triffst und Schaden verursachst, hast du Vorteil auf deinen nächsten Angriff gegen dieses Ziel bis zum Ende deines nächsten Zugs.",
  "Schwächen": "Nach einem Treffer hat das Ziel Nachteil auf seinen nächsten Angriffswurf vor Beginn deines nächsten Zugs.",
  "Verlangsamen": "Wenn du triffst und Schaden verursachst, sinkt das Tempo des Ziels bis zum Beginn deines nächsten Zugs um 3 m. Weitere Treffer mit dieser Meisterschaft erhöhen den Abzug nicht.",
  "Stoßen": "Nach einem Treffer kannst du ein großes oder kleineres Ziel bis 3 m gerade von dir wegstoßen.",
  "Umwerfen": "Nach einem Treffer muss das Ziel einen KO-Rettungswurf gegen SG 8 + Übungsbonus + Angriffsattributsmodifikator bestehen oder es stürzt zu Boden.",
};

function getRuleNotes(techniques: string, mastery: string): string {
  const effects = Object.entries(techniquesRules)
    .filter(([name]) => techniques.includes(name))
    .map(([name, rule]) => `${name}: ${rule}`);
  const masteryRule = masteryRules[mastery] ?? masteryRules[mastery.split(" ")[0]];
  return [...effects, `${mastery}: ${masteryRule}`].join(" ");
}

export const grimHollowWeapons: WeaponItem[] = rows.map(
  ([id, name, dice, die, type, weight, price, properties, techniques, mastery, range, versatileDie]) => ({
    id: `gh-${id}`, name, weight, price, properties,
    category: "weapon",
    weaponCategory: "martial",
    advanced: true,
    advancedMastery: mastery,
    magazineCapacity: Number(techniques.match(/Magazin \((\d+)\)/)?.[1]) || undefined,
    usesStrengthAtRange: techniques.includes("Unhandlich"),
    damage: { dice, die, type },
    range: range && { normal: range[0], long: range[1] },
    versatile: versatileDie ? { dice, die: versatileDie, type } : undefined,
    description: [
      "Fortgeschrittene Waffe. Angriffe ohne Übung mit dieser Waffe haben Nachteil.",
      techniques && `Besonderheiten: ${techniques}.`,
      `Waffenmeisterschaft: ${mastery}. Erfordert Übung mit fortgeschrittenen Waffen.`,
      getRuleNotes(techniques, mastery),
    ].filter(Boolean).join(" "),
  }),
);
