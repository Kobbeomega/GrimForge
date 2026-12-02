import type { CharacterSubclass, ClassFeature, ClassFeatureKind } from "./classes";

type Feature = [id: string, level: number, name: string, kind: ClassFeatureKind, description: string, resource?: ClassFeature["resource"]];

function subclass(id: string, name: string, description: string, features: Feature[]): CharacterSubclass {
  return {
    id, name, description, source: "core",
    features: features.map(([key, level, title, kind, rules, resource]) => ({
      id: id + "-" + key, level, name: title, kind, description: rules, resource,
    })),
  };
}

function savant(school: string): Feature {
  return ["savant", 2, "Gelehrter der " + school, "passive", "Halbiere Zeit und Goldkosten, wenn du einen Zauber dieser Schule in dein Zauberbuch kopierst."];
}

// Player’s Handbook (2014), S. 59–65 und 116–119.
export const phbSubclassesByClassId: Record<string, CharacterSubclass[]> = {
  cleric: [
    subclass("knowledge-domain", "Domäne des Wissens", "Göttliche Einsicht, Sprachen und Erinnerungen.", [
      ["blessings", 1, "Segen des Wissens", "passive", "Lerne zwei Sprachen deiner Wahl. Wähle zwei aus Arkane Kunde, Geschichte, Naturkunde und Religion. Du bist darin geübt und verdoppelst bei entsprechenden Proben deinen Übungsbonus."],
      ["ages", 2, "Göttliche Macht fokussieren: Wissen der Zeitalter", "action", "Wähle als Aktion eine Fertigkeit oder ein Werkzeug. Du bist darin 10 Minuten lang geübt."],
      ["thoughts", 6, "Göttliche Macht fokussieren: Gedanken lesen", "action", "Eine sichtbare Kreatur in 18 m legt einen WE-Rettungswurf ab. Bei Erfolg ist sie bis zu deiner langen Rast vor diesem Merkmal geschützt. Bei Fehlschlag liest du 1 Minute lang ihre oberflächlichen Gedanken, solange sie in 18 m bleibt. Du kannst den Effekt als Aktion beenden und Einflüsterung ohne Zauberplatz auf sie wirken. Ihr Rettungswurf misslingt automatisch."],
      ["potent", 8, "Mächtiges Zauberwirken", "passive", "Addiere deinen WE-Modifikator zum Schaden deiner Kleriker-Zaubertricks."],
      ["visions", 17, "Visionen der Vergangenheit", "action", "Meditiere mit Konzentration mindestens 1 Minute und höchstens deinen WE-Wert in Minuten. Bei einem gehaltenen Gegenstand erfährst du nach 1 Minute, wie der letzte Besitzer ihn erlangte und verlor und was zuletzt Bedeutendes mit ihm geschah. Pro weiterer Minute erfährst du dasselbe über einen weiteren Besitzer aus den letzten WE-Wert Tagen. Alternativ erfährst du je Minute ein bedeutsames Ereignis aus demselben Zeitraum in einem Bereich bis zu 15 m Kantenlänge, zuletzt Geschehenes zuerst. Erneut nach kurzer oder langer Rast.", { id: "knowledge-visions", name: "Visionen der Vergangenheit", amount: 1, recharge: "short-rest" }],
    ]),
    subclass("nature-domain", "Domäne der Natur", "Göttlicher Schutz von Tieren, Pflanzen und Wildnis.", [
      ["acolyte", 1, "Akolyth der Natur", "passive", "Lerne einen Druiden-Zaubertrick deiner Wahl. Wähle eine Übung in Mit Tieren umgehen, Naturkunde oder Überlebenskunst. Du erhältst außerdem Übung mit schwerer Rüstung."],
      ["charm", 2, "Göttliche Macht fokussieren: Tiere und Pflanzen bezaubern", "action", "Jedes Tier und jede Pflanzenkreatur, die dich innerhalb von 9 m sehen kann, legt einen WE-Rettungswurf ab. Bei Fehlschlag ist sie bis zu 1 Minute oder bis zum nächsten erlittenen Schaden bezaubert und dir und den von dir benannten Kreaturen freundlich gesinnt."],
      ["dampen", 6, "Elemente dämpfen", "reaction", "Wenn du oder eine Kreatur in 9 m Säure-, Kälte-, Feuer-, Blitz- oder Schallschaden erleidet, kannst du ihr als Reaktion Resistenz gegen genau diesen Schaden geben."],
      ["strike", 8, "Göttlicher Schlag", "passive", "Einmal in deinem Zug kannst du bei einem Waffentreffer 1W8 Kälte-, Feuer- oder Blitzschaden zusätzlich verursachen. Ab Stufe 14 sind es 2W8."],
      ["master", 17, "Meister der Natur", "bonus-action", "Weise als Bonusaktion jedes durch dein Merkmal Tiere und Pflanzen bezaubern betroffenes Wesen mündlich an, was es in seinem nächsten Zug tun soll."],
    ]),
    subclass("tempest-domain", "Domäne des Sturms", "Die göttliche Macht von Blitz und Donner.", [
      ["proficiency", 1, "Zusätzliche Übungen", "passive", "Du bist im Umgang mit Kriegswaffen und schwerer Rüstung geübt."],
      ["wrath", 1, "Zorn des Sturms", "reaction", "Trifft dich eine sichtbare Kreatur innerhalb von 1,5 m, kannst du als Reaktion einen GE-Rettungswurf erzwingen. Bei Fehlschlag erleidet sie 2W8 Blitz- oder Schallschaden deiner Wahl, bei Erfolg die Hälfte.", { id: "tempest-wrath", name: "Zorn des Sturms", amount: "ability-modifier", abilityId: "wisdom", recharge: "long-rest" }],
      ["destructive-wrath", 2, "Göttliche Macht fokussieren: Zerstörerischer Zorn", "passive", "Wenn du Blitz- oder Schallschaden würfeln würdest, kannst du Göttliche Macht fokussieren ausgeben und stattdessen den Höchstwert verursachen."],
      ["thunderbolt", 6, "Blitzstoß", "passive", "Wenn du einer höchstens großen Kreatur Blitzschaden zufügst, kannst du sie bis zu 3 m von dir wegstoßen."],
      ["strike", 8, "Göttlicher Schlag", "passive", "Einmal in deinem Zug kannst du bei einem Waffentreffer 1W8 Schallschaden zusätzlich verursachen. Ab Stufe 14 sind es 2W8."],
      ["stormborn", 17, "Sturmgeboren", "passive", "Im Freien und oberhalb der Erde entspricht dein Flugtempo deinem aktuellen Gehtempo."],
    ]),
    subclass("trickery-domain", "Domäne der List", "Täuschung, Heimlichkeit und illusorische Doppelgänger.", [
      ["blessing", 1, "Segen des Tricksters", "action", "Berühre als Aktion eine andere willige Kreatur. Sie hat 1 Stunde lang oder bis zur nächsten Anwendung Vorteil auf GE-Proben für Heimlichkeit."],
      ["duplicity", 2, "Göttliche Macht fokussieren: Doppelgänger", "action", "Erschaffe als Aktion ein illusorisches Abbild an einem sichtbaren freien Ort in 9 m. Es bleibt höchstens 1 Minute und erfordert Konzentration. Bewege es als Bonusaktion bis zu 9 m an einen sichtbaren Ort innerhalb von 36 m um dich. Du kannst von seinem Ort aus mit deinen eigenen Sinnen zaubern. Steht ihr beide innerhalb von 1,5 m eines Ziels, das das Abbild sieht, hast du Vorteil auf Angriffe gegen das Ziel."],
      ["cloak", 6, "Göttliche Macht fokussieren: Schattenmantel", "action", "Werde als Aktion bis zum Ende deines nächsten Zugs unsichtbar. Ein Angriff oder Zauber beendet die Unsichtbarkeit vorzeitig."],
      ["strike", 8, "Göttlicher Schlag", "passive", "Einmal in deinem Zug kannst du bei einem Waffentreffer 1W8 Giftschaden zusätzlich verursachen. Ab Stufe 14 sind es 2W8."],
      ["improved-duplicity", 17, "Verbesserter Doppelgänger", "bonus-action", "Erschaffe mit Doppelgänger bis zu vier Abbilder und bewege als Bonusaktion beliebig viele davon bis zu 9 m, höchstens 36 m von dir entfernt."],
    ]),
  ],
  wizard: [
    subclass("school-of-conjuration", "Schule der Beschwörung", "Gegenstände erschaffen, Orte wechseln und Kreaturen herbeirufen.", [
      savant("Beschwörung"),
      ["minor", 2, "Kleine Beschwörung", "action", "Erschaffe einen unbelebten Gegenstand in deiner Hand oder auf sichtbarem freiem Boden in 3 m. Er ähnelt einem nichtmagischen Gegenstand, den du gesehen hast, misst höchstens 0,9 m pro Seite und wiegt höchstens 10 Pfund. Er leuchtet dämmrig in 1,5 m und verschwindet nach 1 Stunde, bei erneuter Anwendung oder bei Schaden."],
      ["transposition", 6, "Wohlwollender Platztausch", "action", "Teleportiere dich als Aktion bis zu 9 m zu einem sichtbaren freien Ort oder tausche mit einer willigen kleinen oder mittelgroßen Kreatur in Reichweite den Platz. Erneut nach langer Rast oder sobald du einen Beschwörungszauber ab Grad 1 wirkst."],
      ["focused", 10, "Fokussierte Beschwörung", "passive", "Schaden kann deine Konzentration auf Beschwörungszauber nicht unterbrechen."],
      ["durable", 14, "Robuste Beschwörungen", "passive", "Kreaturen, die du mit einem Beschwörungszauber erschaffst oder beschwörst, erhalten 30 temporäre TP."],
    ]),
    subclass("school-of-divination", "Schule der Erkenntnis", "Vorzeichen deuten und verborgene Ereignisse erkennen.", [
      savant("Erkenntnismagie"),
      ["portent", 2, "Vorzeichen", "resource", "Würfle nach einer langen Rast zwei W20 und notiere beide. Ersetze vor dem Wurf einen Angriff, Rettungswurf oder eine Attributsprobe von dir oder einer sichtbaren Kreatur durch eines der Ergebnisse. Höchstens einmal pro Zug, jedes Ergebnis nur einmal. Ungenutzte Ergebnisse verfallen bei der nächsten langen Rast. Ab Stufe 14 würfelst du drei W20.", { id: "wizard-portent", name: "Vorzeichen", amount: { kind: "level-table", values: { 2: 2, 14: 3 } }, recharge: "long-rest" }],
      ["expert", 6, "Meisterhafte Erkenntnismagie", "passive", "Wenn du einen Erkenntniszauber ab Grad 2 mit Zauberplatz wirkst, stelle einen verbrauchten Platz eines niedrigeren Grades wieder her, höchstens Grad 5."],
      ["third-eye", 10, "Das dritte Auge", "action", "Wähle als Aktion Dunkelsicht 18 m, Sicht in die Ätherebene 18 m, alle Sprachen lesen oder Unsichtbares in 3 m und Sichtlinie sehen. Hält bis zur Kampfunfähigkeit oder bis du rastest. Erneut nach kurzer oder langer Rast.", { id: "wizard-third-eye", name: "Das dritte Auge", amount: 1, recharge: "short-rest" }],
      ["greater-portent", 14, "Mächtige Vorzeichen", "passive", "Würfle für Vorzeichen drei statt zwei W20."],
    ]),
    subclass("school-of-enchantment", "Schule der Verzauberung", "Magische Beeinflussung und geteilte Verzauberungen.", [
      savant("Verzauberung"),
      ["gaze", 2, "Hypnotischer Blick", "action", "Wähle eine sichtbare Kreatur in 1,5 m, die dich sieht oder hört. Bei misslungenem WE-Rettungswurf gegen deinen Zauber-SG ist sie bis Ende deines nächsten Zugs bezaubert, kampfunfähig und ihr Tempo ist 0. Du kannst den Effekt in weiteren Zügen per Aktion verlängern. Er endet bei Schaden, größerem Abstand oder wenn sie dich weder sieht noch hört. Nach Ende oder erfolgreichem Rettungswurf kannst du dieselbe Kreatur erst nach einer langen Rast wieder wählen."],
      ["charm", 6, "Instinktive Bezauberung", "reaction", "Greift dich eine sichtbare Kreatur in 9 m an und ist ein anderes Ziel in Reichweite, kannst du vor Bekanntgabe des Trefferergebnisses als Reaktion einen WE-Rettungswurf gegen deinen Zauber-SG erzwingen. Bei Fehlschlag muss sie eine nächstgelegene andere Kreatur angreifen. Bei Erfolg ist sie bis zu deiner langen Rast immun. Wesen, die nicht bezaubert werden können, sind immun."],
      ["split", 10, "Geteilte Verzauberung", "passive", "Ein Verzauberungszauber ab Grad 1 mit nur einer Zielkreatur kann eine zweite Zielkreatur erfassen."],
      ["memory", 14, "Erinnerungen verändern", "action", "Wenn du mit einem Verzauberungszauber bezauberst, kannst du eine Zielkreatur ihre Bezauberung unbemerkt erleben lassen. Einmal vor Zauberende kannst du sie als Aktion zu einem IN-Rettungswurf gegen deinen Zauber-SG zwingen. Bei Fehlschlag vergisst sie bis zu 1 + CH-Modifikator Stunden (mindestens 1 Stunde) der Bezauberung, höchstens die Zauberdauer."],
    ]),
    subclass("school-of-transmutation", "Schule der Verwandlung", "Alchemie und magische Veränderung von Stoffen und Körpern.", [
      savant("Verwandlung"),
      ["alchemy", 2, "Kleine Alchemie", "action", "Verwandle je 10 Minuten Arbeit bis zu 0,028 m³ eines nichtmagischen Gegenstands zwischen Holz, Stein ohne Edelsteine, Eisen, Kupfer und Silber. Die Wirkung endet nach 1 Stunde oder bei Konzentrationsverlust."],
      ["stone", 6, "Stein der Verwandlung", "passive", "Fertige in 8 Stunden einen Stein an. Sein Träger erhält wahlweise Dunkelsicht 18 m, 3 m zusätzliches Tempo ohne Belastung, Übung in KO-Rettungswürfen oder Resistenz gegen Säure, Kälte, Feuer, Blitz oder Schall. Wähle beim Erschaffen und ändere den Effekt beim Wirken eines Verwandlungszaubers ab Grad 1, wenn du den Stein bei dir hast. Ein neuer Stein ersetzt den alten."],
      ["shapechanger", 10, "Gestaltwandler", "action", "Füge Verwandlung deinem Zauberbuch hinzu. Einmal pro kurzer oder langer Rast kannst du den Zauber ohne Platz auf dich selbst wirken, um die Gestalt eines Tiers bis HG 1 anzunehmen.", { id: "wizard-shapechanger", name: "Gestaltwandler", amount: 1, recharge: "short-rest" }],
      ["master", 14, "Meister der Verwandlung", "action", "Verbrauche den Stein für einen Effekt. Verwandle in 10 Minuten einen nichtmagischen Gegenstand bis 1,5 m Kantenlänge in einen ähnlich großen und schweren ohne Wertsteigerung. Oder berühre eine Kreatur und entferne Flüche, Krankheiten und Gifte und heile alle TP. Oder wirke Tote erwecken ohne Platz oder Zauberbucheintrag. Oder verjünge das Erscheinungsbild eines willigen Ziels um 3W10 Jahre, mindestens bis 13, ohne die Lebensdauer zu ändern. Neuer Stein erst nach langer Rast."],
    ]),
  ],
};
