// Grim Hollow Player's Guide (2025), Kapitel 3–4. Die D&D-Ursprungstalente
// sind hier ebenfalls erfasst, weil die Hintergründe sie ausdrücklich gewähren.
export const grimHollowOriginFeatRules = {
  "Bluthund": "Wenn sich eine kleine oder größere Kreatur bis auf 3 m nähert und du bei Bewusstsein bist, bemerkst du ihre Anwesenheit sofort. Du hast Vorteil auf WE (Wahrnehmung), wenn die Probe auf Hören oder Geruch beruht.",
  "Überzeugender Inquisitor": "Bei der Beeinflussungsaktion entfällt der Nachteil gegen feindlich gesinnte Kreaturen, gegen gleichgültige hast du Vorteil. Für Einschüchtern oder Überzeugen kannst du dabei ein beliebiges Attribut verwenden. Entlarvst du mit einer Suchaktion und WE (Motiv erkennen) eine Lüge oder Ausflucht, hast du 1 Stunde lang Vorteil auf Initiative gegen diese Kreatur.",
  "Todesgebunden": "Bei zwei fehlgeschlagenen Todesrettungswürfen hast du Vorteil auf weitere Todesrettungswürfe, bis du wieder mehr als 0 TP hast. Gibst du bei kurzer Rast einen Trefferwürfel zur Heilung aus, darfst du ihn zweimal würfeln und das höhere Ergebnis verwenden.",
  "Gunst des Thaumaturgen": "Nach einer misslungenen W20-Probe darfst du einen Trefferwürfel ausgeben und sein Ergebnis addieren, einmal je Probe. Anwendungen in Höhe deines Übungsbonus pro langer Rast. Zeigt der Trefferwürfel seine höchste oder niedrigste Augenzahl, erhältst du den Würfel zurück. Die Anwendung bleibt verbraucht.",
  "Wille des Freischwert-Söldners": "Wenn dich eine Kreatur ohne deine eigene Bewegung verschiebt, darfst du als Reaktion die Verschiebung um bis zu deine Bewegungsrate verringern. Du hast Vorteil auf Rettungswürfe, die einen Zustand verhindern.",
  "Scharfsinniger Sammler": "Mit einer Studienaktion kannst du Eigenschaften und Benutzung eines magischen Gegenstands ohne Einstimmung oder Rast ermitteln. Flüche erkennst du dabei nicht. Pro Seltenheitsstufe über gewöhnlich steigt die Chance einer Fehleinschätzung um 5 Prozentpunkte. Du beginnst mit einem gewöhnlichen magischen Gegenstand nach Absprache mit der SL.",
  "Entschlossenheit des Syndikats": "Addiere in deinem ersten Zug nach dem Initiativewurf 1W4 zum ersten Schadenswurf. Ab Stufe 9 sind es 2W4, ab 16 sind es 4W4. Dein TP-Maximum steigt beim Erhalt um deine Charakterstufe und bei jedem weiteren Aufstieg um 1.",
  "Überlebender": "Du brauchst für deine Größe nur die halbe Tagesration und hast bei der Studienaktion Vorteil auf IN-Proben. Eine kurze Rast senkt deine Erschöpfung um 1, eine lange Rast um 2.",
  "Triage-Experte": "Wenn du TP wiederherstellst, darfst du einen zusätzlichen Heilwürfel werfen und den niedrigsten streichen. Als Nutzungsaktion kannst du eine Anwendung der Heilerausrüstung ausgeben. Eine Kreatur innerhalb von 1,5 m darf dann einen ihrer Trefferwürfel ausgeben und sich um dessen Ergebnis heilen. Der zusätzliche Heilwürfel gilt auch hier.",
  "Begabt": "Wähle insgesamt drei Fertigkeiten oder Werkzeuge, in denen du Übung erhältst. Das Talent ist wiederholbar.",
  "Wilder Angreifer": "Einmal pro Zug darfst du bei einem Waffentreffer die Schadenswürfel der Waffe zweimal werfen und eines der beiden Ergebnisse verwenden.",
  "Wachsam": "Addiere deinen Übungsbonus auf Initiative. Direkt nach dem Initiativewurf darfst du deine Initiative mit einem willigen Verbündeten im selben Kampf tauschen, sofern keiner von euch kampfunfähig ist.",
  "Magie-Eingeweihter (Druide)": magicInitiate("Druidenliste"),
  "Magie-Eingeweihter (Kleriker)": magicInitiate("Klerikerliste"),
  "Magie-Eingeweihter (Magier)": magicInitiate("Magierliste"),
} as const;

function magicInitiate(list: string): string {
  return `Wähle zwei Zaubertricks und einen Zauber des 1. Grades von der ${list}. Wähle IN, WE oder CH als Zauberattribut. Der Grad-1-Zauber ist stets vorbereitet. Du kannst ihn einmal pro langer Rast ohne Zauberplatz und zusätzlich mit passenden Zauberplätzen wirken. Bei jedem Aufstieg darfst du einen der gewählten Zauber durch einen anderen derselben Liste und desselben Grades ersetzen.`;
}
