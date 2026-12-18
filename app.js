{
// t: Bereich ("b" = Basics, "6" = 6. Kyu …), g: Abschnitt, a: Animation in EX, p: Anforderung laut DKenB-Prüfungsordnung (nur bei Kyu-Karten), pk: Kurzform von p für die Liste, z: Übung wird laut mitgezählt, r: was man ruft ({t,y,s}; own:1 = eigener Lautsprecher, weil die Animation etwas anderes ruft), cm: Liste von Kommandos [name, kana, lautschrift, bedeutung], kn: kurzer Name für Liste und Blätterleiste
const D=[
{t:"6",g:"Fußarbeit",a:"ayumi",pk:"1 Bahn",p:"1 Bahn vorwärts, im Kamae",k:"歩み足",y:"あゆみあし",n:"Ayumi-ashi",s:"a-ju-mi a-schi",l:"„gehender Schritt“",d:"Normales Gehen: Die Füße überholen sich abwechselnd. Sie gleiten dabei über den Boden (Suri-ashi), das Shinai bleibt in Chūdan-no-kamae."},
{t:"6",g:"Fußarbeit",a:"okuri",pk:"vor + zurück",p:"1 Bahn vorwärts und 1 Bahn rückwärts, im Kamae",k:"送り足",y:"おくりあし",n:"Okuri-ashi",s:"o-ku-ri a-schi",l:"„nachziehender Schritt“",d:"Die wichtigste Fußarbeit im Kendo. Rechter Fuß bleibt vorne: Vorwärts geht rechts zuerst und links zieht sofort nach, rückwärts geht links zuerst."},
{t:"6",g:"Suburi",a:"joge",pk:"10×",z:1,p:"10×",k:"上下振り",y:"じょうげぶり",n:"Joge-buri",s:"dschoo-ge bu-ri",l:"„Oben-unten-Schwung“",d:"Großer Bogen: Shinai weit über den Kopf nach hinten, dann gerade nach vorne unten bis etwa Kniehöhe."},
{t:"6",g:"Suburi",a:"shomen",pk:"10×",z:1,p:"10×",k:"正面素振り",y:"しょうめんすぶり",n:"Shomen-Suburi",s:"schoo-men su-bu-ri",l:"„Schwung auf die Kopfmitte“",d:"Gerader Schlag auf die Mitte des Kopfes, gestoppt auf Kopfhöhe des gedachten Gegners, mit Okuri-ashi vor und zurück."},
{t:"6",g:"Suburi",a:"naname",pk:"10×",z:1,p:"10×, mit Hiraki-ashi",k:"斜め振り",y:"ななめぶり",n:"Naname-buri",s:"na-na-me bu-ri",l:"„schräger Schwung“",d:"Wie Joge-buri, aber schräg: weit ausholen, dann im Winkel von etwa 45° bis Kniehöhe schneiden, abwechselnd nach links und nach rechts. Man bleibt auf der Stelle: Beim Schnitt nach links ist der rechte Fuß vorne, beim Schnitt nach rechts der linke. Die Füße wechseln bei jedem Schnitt, die Hüfte dreht dabei in Schnittrichtung mit."},
{t:"6",g:"Suburi",a:"sayu",pk:"10×",z:1,p:"10×",k:"左右面",y:"さゆうめん",n:"Sayu-Men",s:"sa-juu men",l:"„Links-rechts-Men“",d:"Schräge Schläge abwechselnd auf die linke und rechte Kopfseite, etwa im 45°-Winkel. Die Grundbewegung für Kirikaeshi."},
{t:"6",g:"Bokuto",a:"form1",pk:"beide Seiten",r:{t:"Men! – Kote! – Dō! – Tsuki! (als Kakarite)",y:"めん、こて、どう、つき",s:"men, ko-te, doo, tsu-ki"},p:"beide Seiten: als Kakarite und als Motodachi",k:"基本一 一本打ちの技",y:"きほんいち いっぽんうちのわざ",kn:"Kihon 1",n:"Kihon 1: Ippon-uchi no waza",s:"ki-hon i-tschi, ip-pon u-tschi no wa-sa",l:"„Techniken mit einem Schlag“",d:"Form 1 von Bokuto ni yoru Kendo Kihon-waza Keiko-ho: Men, Kote, Dō und Tsuki, jeweils als einzelne Technik nacheinander."},
{t:"6",g:"Bokuto",a:"form2",pk:"beide Seiten",r:{t:"Kote! – Men! (als Kakarite)",y:"こて、めん",s:"ko-te, men"},p:"beide Seiten: als Kakarite und als Motodachi",k:"基本二 二・三段の技",y:"きほんに にさんだんのわざ",kn:"Kihon 2",n:"Kihon 2: Ni-san-dan no waza",s:"ki-hon ni, ni-san-dan no wa-sa",l:"„Techniken in zwei oder drei Stufen“",d:"Form 2 von Bokuto ni yoru Kendo Kihon-waza Keiko-ho: die Kombination Kote–Men, zwei Schläge direkt hintereinander."},
{t:"6",g:"Bokuto",a:"formfull",pk:"Ablauf",p:"Kihon 1 und 2 nacheinander, mit Rei am Anfang und Ende, dann Rollen tauschen",r:{t:"Men! – Kote! – Dō! – Tsuki!, dann Kote! – Men! (als Kakarite)",y:"めん、こて、どう、つき、こて、めん",s:"men, ko-te, doo, tsu-ki, ko-te, men"},k:"礼法",y:"れいほう",kn:"Prüfungsablauf",n:"Prüfungsablauf mit Reihō",s:"rei-hoo",l:"„Etikette“",d:"So zeigst du Kihon 1 und 2 in der Prüfung. Der Rahmen ist bei allen Kihon gleich, wie bei Nihon Kendo Kata: Rei am Anfang, vor jeder Form drei Schritte vor auf Schlagdistanz, nach jeder Form fünf kleine Schritte zurück, am Ende Rei. Danach tauscht ihr die Rollen.",cm:[
["Rei","れい","rei","Neun Schritte Abstand, Bokuto in der rechten Hand (Sagetō), Verbeugung etwa 15°, Blick zum Partner."],
["Taitō","たいとう","tai-too","Bokuto in die linke Hand an die Hüfte, Daumen am Tsuba. Drei große Schritte vor, rechts beginnend."],
["Sonkyo","そんきょ","son-kjo","Beim dritten Schritt das Bokuto ziehen und in die Hocke, die Spitzen treffen sich. Aufstehen in Chūdan."],
["Kamae o toku","かまえをとく","ka-ma-e o to-ku","Spitze nach unten links senken, fünf kleine Schritte zurück (links beginnend), Chūdan, drei Schritte vor. So vor jeder Form."],
["Kihon ichi","きほんいち","ki-hon i-tschi","Men, Kote, Dō, Tsuki."],
["Kihon ni","きほんに","ki-hon ni","Kote, Men."],
["Osame-tō","おさめとう","o-sa-me-too","Sonkyo, Bokuto zurück an die linke Hüfte, aufstehen, fünf kleine Schritte zurück, Bokuto in die rechte Hand, Rei."]]},
{t:"5",g:"Shinai",pk:"ab 14 J.",p:"Shinai auseinander- und wieder zusammenbauen (ab 14 Jahren)",k:"竹刀",y:"しない",kn:"Shinai zerlegen",n:"Shinai zerlegen und zusammenbauen",s:"schi-nai",l:"„Bambusschwert“",d:"Ab 14 Jahren zeigst du, dass du dein Shinai pflegen kannst. Zerlegen: Tsuba und Tsuba-dome abnehmen, den Knoten der Tsuru am Griff lösen, Naka-yui lockern, Saki-gawa und Tsuka-gawa abziehen. Jetzt die vier Stäbe auf Splitter und Risse prüfen. Zusammenbauen in umgekehrter Reihenfolge: Stäbe mit Chigiri und Saki-gomu zusammensetzen, Tsuka-gawa und Saki-gawa aufstecken, die Tsuru straff spannen und am Griff verknoten, Naka-yui etwa ein Viertel der Länge von der Spitze festbinden. Die Tsuru liegt auf dem Rücken des Shinai, gegenüber ist die Schneide.",cm:[
 ["Take","たけ","ta-ke","die vier Bambusstäbe"],
 ["Tsuka-gawa","つかがわ","tsu-ka-ga-wa","Lederhülle über dem Griff"],
 ["Chigiri","ちぎり","tschi-gi-ri","Metallplättchen im Griffende, hält die Stäbe zusammen"],
 ["Saki-gawa","さきがわ","sa-ki-ga-wa","Lederkappe auf der Spitze"],
 ["Saki-gomu","さきごむ","sa-ki-go-mu","Gummistopfen in der Spitze"],
 ["Tsuru","つる","tsu-ru","Schnur von der Spitze zum Griff, zeigt den Rücken"],
 ["Naka-yui","なかゆい","na-ka-ju-i","Lederband etwa ein Viertel von der Spitze"],
 ["Tsuba","つば","tsu-ba","Stichblatt"],
 ["Tsuba-dome","つばどめ","tsu-ba-do-me","Gummiring, hält die Tsuba fest"]]},
{t:"5",g:"Suburi",a:"joge",pk:"20×",z:1,p:"20×",k:"上下振り",y:"じょうげぶり",n:"Joge-buri",s:"dschoo-ge bu-ri",l:"„Oben-unten-Schwung“",d:"Großer Bogen: Shinai weit über den Kopf nach hinten, dann gerade nach vorne unten bis etwa Kniehöhe."},
{t:"5",g:"Suburi",a:"shomen",pk:"20×",z:1,p:"20×",k:"正面素振り",y:"しょうめんすぶり",n:"Shomen-Suburi",s:"schoo-men su-bu-ri",l:"„Schwung auf die Kopfmitte“",d:"Gerader Schlag auf die Mitte des Kopfes, gestoppt auf Kopfhöhe des gedachten Gegners, mit Okuri-ashi vor und zurück."},
{t:"5",g:"Suburi",a:"naname",pk:"20×",z:1,p:"20×, mit Hiraki-ashi",k:"斜め振り",y:"ななめぶり",n:"Naname-buri",s:"na-na-me bu-ri",l:"„schräger Schwung“",d:"Wie Joge-buri, aber schräg: weit ausholen, dann im Winkel von etwa 45° bis Kniehöhe schneiden, abwechselnd nach links und nach rechts. Man bleibt auf der Stelle: Beim Schnitt nach links ist der rechte Fuß vorne, beim Schnitt nach rechts der linke. Die Füße wechseln bei jedem Schnitt, die Hüfte dreht dabei in Schnittrichtung mit."},
{t:"5",g:"Suburi",a:"choyaku",pk:"20×",z:1,p:"20×",k:"跳躍素振り",y:"ちょうやくすぶり",kn:"Choyaku-suburi",n:"Choyaku-suburi: Haya-suburi",s:"tschoo-ja-ku su-bu-ri",l:"„springendes Suburi“, „schnelles Suburi“",d:"Schnelles Shomen-Suburi. Auf „Yōi“ hebst du das Shinai über den Kopf. Dann Men mit einem Schritt vor, der linke Fuß zieht sofort nach. Beim Schritt zurück (links zuerst) gehen die Hände gleich wieder über den Kopf, nicht in Chūdan. Groß schlagen, auf Kopfhöhe stoppen. Trotz des Namens nicht hochhüpfen: Die Füße gleiten flach."},
{t:"5",g:"Bokuto",a:"form3",pk:"beide Seiten",r:{t:"Men! (als Kakarite)",y:"めん",s:"men"},p:"beide Seiten: als Kakarite und als Motodachi",k:"基本三 払い技",y:"きほんさん はらいわざ",kn:"Kihon 3",n:"Kihon 3: Harai-waza",s:"ki-hon san, ha-rai wa-sa",l:"„Technik mit Wegschlagen“",d:"Form 3 von Bokuto ni yoru Kendo Kihon-waza Keiko-ho: Harai-men. Kakarite schlägt mit einem Schritt das Bokuto des Partners von links (Omote, die linke Seite der eigenen Klinge) nach oben zur Seite und trifft Men. Danach ein kleiner Schritt zurück in Chūdan (Zanshin) und ein Schritt zurück auf den Ausgangsplatz."},
{t:"5",g:"Bokuto",a:"form4",pk:"beide Seiten",r:{t:"Men! – Dō! (als Kakarite)",y:"めん、どう",s:"men, doo"},p:"beide Seiten: als Kakarite und als Motodachi",k:"基本四 引き技",y:"きほんよん ひきわざ",kn:"Kihon 4",n:"Kihon 4: Hiki-waza",s:"ki-hon jon, hi-ki wa-sa",l:"„Technik im Zurückgehen“",d:"Form 4: Hiki-dō aus Tsubazeriai. Kakarite schlägt Men, Motodachi fängt ab (Arme etwa auf Schulterhöhe). Beide gehen einen halben Schritt vor in Tsubazeriai. Kakarite drückt die Hände des Partners nach unten, Motodachi hebt die Arme. Kakarite schlägt mit einem Schritt gerade zurück den rechten Dō, dann kleiner Schritt zurück (Zanshin). Beide gehen in Chūdan auf den Ausgangsplatz."},
{t:"5",g:"Bokuto",a:"form5",pk:"beide Seiten",r:{t:"Dō! (als Kakarite)",y:"どう",s:"doo"},p:"beide Seiten: als Kakarite und als Motodachi",k:"基本五 抜き技",y:"きほんご ぬきわざ",kn:"Kihon 5",n:"Kihon 5: Nuki-waza",s:"ki-hon go, nu-ki wa-sa",l:"„Technik mit Ausweichen“",d:"Form 5: Men-nuki-dō. Motodachi schlägt Men mit einem Schritt vor. Kakarite tritt vor und etwas nach rechts, lässt den Schlag ins Leere gehen und trifft den rechten Dō, der Blick bleibt beim Partner. Danach wendet sich Kakarite zum Partner, beide gehen einen Schritt zurück in Chūdan (Kakarite mit Zanshin) und kehren im Bogen auf die Ausgangsplätze zurück."},
{t:"5",g:"Bokuto",a:"formfull5",pk:"Ablauf",p:"Kihon 3, 4 und 5 nacheinander, mit Rei am Anfang und Ende, dann Rollen tauschen",r:{t:"Men!, dann Men! – Dō!, dann Dō! (als Kakarite)",y:"めん、めん、どう、どう",s:"men, men, doo, doo"},k:"礼法",y:"れいほう",kn:"Prüfungsablauf",tk:"Prüfungsablauf 5",n:"Prüfungsablauf mit Reihō",s:"rei-hoo",l:"„Etikette“",d:"So zeigst du Kihon 3, 4 und 5 in der Prüfung. Der Rahmen ist derselbe wie beim 6. Kyu, wie bei Nihon Kendo Kata: Rei am Anfang, vor jeder Form drei Schritte vor auf Schlagdistanz, nach jeder Form fünf kleine Schritte zurück, am Ende Rei. Danach tauscht ihr die Rollen.",cm:[
["Rei","れい","rei","Neun Schritte Abstand, Bokuto in der rechten Hand (Sagetō), Verbeugung etwa 15°, Blick zum Partner."],
["Taitō","たいとう","tai-too","Bokuto in die linke Hand an die Hüfte, Daumen am Tsuba. Drei große Schritte vor, rechts beginnend."],
["Sonkyo","そんきょ","son-kjo","Beim dritten Schritt das Bokuto ziehen und in die Hocke, die Spitzen treffen sich. Aufstehen in Chūdan."],
["Kamae o toku","かまえをとく","ka-ma-e o to-ku","Spitze nach unten links senken, fünf kleine Schritte zurück (links beginnend), Chūdan, drei Schritte vor. So vor jeder Form."],
["Kihon san","きほんさん","ki-hon san","Harai-men."],
["Kihon yon","きほんよん","ki-hon jon","Men, abgefangen, Tsubazeriai, Hiki-dō."],
["Kihon go","きほんご","ki-hon go","Men-nuki-dō."],
["Osame-tō","おさめとう","o-sa-me-too","Sonkyo, Bokuto zurück an die linke Hüfte, aufstehen, fünf kleine Schritte zurück, Bokuto in die rechte Hand, Rei."]]},
{t:"5",g:"Kirikaeshi",a:"kirikaeshi",pk:"ohne Partner",p:"Men-Kirikaeshi ohne Motodachi",r:{t:"Men! bei jedem Schlag",y:"めん",s:"men"},k:"切り返し",y:"きりかえし",n:"Men-Kirikaeshi",s:"men ki-ri-ka-e-schi",l:"„wiederholtes Schneiden“",d:"Shōmen mit großem Schritt (Fumikomi), dann Sayu-men abwechselnd auf die linke und rechte Kopfseite des gedachten Partners, beginnend mit seiner linken Seite (von dir aus rechts): viermal vorwärts, fünfmal rückwärts. Dann Abstand nehmen, alles noch einmal, zum Schluss Shōmen und durchgehen. Ohne Partner entfällt der Körperstoß (Tai-atari): Nach dem Shōmen läufst du zwei Schritte durch, dann beginnen die Sayu-men. Groß schlagen, auf Kopfhöhe, jede Folge in einem Atemzug."},
{t:"5",g:"Uchikomi",a:"uchikomi",pk:"ohne Partner",p:"2× Men, 2× Kote-Men, 2× Kote-Men-Dō, 1× Men, ohne Motodachi",r:{t:"das Ziel bei jedem Schlag: Men! – Kote! – Dō!",y:"めん、こて、どう",s:"men, ko-te, doo"},k:"打ち込み",y:"うちこみ",n:"Uchikomi",s:"u-tschi-ko-mi",l:"„Schlagübung“",d:"Schläge auf einen gedachten Partner, jeder mit eigenem Schritt und Aufstampfen (Fumikomi). Bei Kote-Men und Kote-Men-Dō folgen die Schläge direkt aufeinander, für jeden setzt du einen Schritt nach. Nach jedem Durchgang gehst du durch, drehst dich um und beginnst in die Gegenrichtung. Reihenfolge: zweimal Men, zweimal Kote-Men, zweimal Kote-Men-Dō, einmal Men."},
{t:"5",g:"Zählen",a:"choyaku",z:1,zw:1,pk:"1 bis 10",p:"auf Japanisch zählen, laut beim Suburi",k:"一から十",y:"いち、に、さん、し、ご、ろく、しち、はち、く、じゅう",n:"Japanisch zählen",s:"itsch, nii, san, schii, goo, rok, tschi, hatsch, kuu, dschuu",l:"„eins bis zehn“",d:"Im 5. Kyu wird das Zählen auf Japanisch geprüft: Beim Suburi zählst du jeden Schlag laut mit, bei 20 Wiederholungen zweimal bis zehn. Eins bis zehn heißt ichi, ni, san, shi, go, roku, shichi, hachi, ku, jū. Im Kendo sagt man „shi“ für vier und „ku“ für neun. Im Dojo klingt jede Zahl einsilbig („itsch“, „rok“)."},
{t:"b",g:"Haltung",a:"kamae",k:"中段の構え",y:"ちゅうだんのかまえ",n:"Chūdan-no-kamae",s:"tschuu-dan no ka-ma-e",l:"„Haltung der mittleren Stufe“",d:"Die Grundhaltung im Kendo. Rechter Fuß vorne, linke Ferse leicht angehoben. Die linke Faust etwa eine Faust breit vor dem Bauchnabel, die Spitze zeigt auf die Kehle des Partners. Fußarbeit wird in der Prüfung in dieser Haltung gezeigt."},
{t:"b",g:"Haltung",a:"rei",k:"礼",y:"れい",n:"Rei",s:"ree",l:"„Gruß, Verbeugung“",d:"Verbeugung als Zeichen von Respekt. Zum Partner etwa 15°, der Blick bleibt beim Partner. Zur Stirnseite des Dojo und zum Lehrer etwa 30°. Das Shinai hältst du dabei in der linken Hand, die Spitze schräg nach vorne unten (Sagetō). Jede Übung mit Partner beginnt und endet mit Rei."},
{t:"b",g:"Haltung",a:"sonkyo",k:"蹲踞",y:"そんきょ",n:"Sonkyo",s:"son-kjo",l:"„Hocke“",d:"Aufrechte Hocke auf den Fußballen: Fersen hoch, Knie geöffnet, Rücken gerade, Shinai in Chūdan. Zu Beginn und am Ende einer Übung mit Partner."},
{t:"b",g:"Fußarbeit",a:"suri",k:"すり足",y:"すりあし",n:"Suri-ashi",s:"su-ri a-schi",l:"„schleifender Fuß“",d:"Die Füße gleiten flach über den Boden, statt gehoben zu werden. Das Gewicht liegt auf den Ballen, die linke Ferse ist leicht angehoben. Grundlage für Ayumi-ashi und Okuri-ashi."},
{t:"b",g:"Fußarbeit",a:"hiraki",k:"開き足",y:"ひらきあし",n:"Hiraki-ashi",s:"hi-ra-ki a-schi",l:"„öffnender Schritt“",d:"Schräg zur Seite ausweichen, der andere Fuß zieht nach, sodass du wieder zum Partner zeigst. Nach rechts geht der rechte Fuß zuerst, nach links der linke, und er bleibt dann vorne. Gehört zum Naname-buri."},
{t:"b",g:"Schlag",a:"kiken",k:"気剣体一致",y:"きけんたいいっち",n:"Ki-ken-tai-itchi",s:"ki-ken-tai it-tschi",l:"„Geist, Schwert und Körper als Einheit“",d:"Ein gültiger Schlag entsteht nur, wenn drei Dinge im selben Moment passieren: der Ruf (Ki), der Treffer mit dem Shinai (Ken) und der Körper, der mit dem rechten Fuß aufsetzt (Tai). Beim Suburi übst du das schon: Fuß und Schlag kommen zusammen an."},
// Grundschläge: die vier Trefferflächen (Datotsu-bui) nach den Shiai-Regeln: Men (Shōmen, Sayū-men), Kote (rechts, links
// nur bei erhobenen Händen), Dō (rechts, links als Gyaku-dō), Tsuki (Kehle, Tsuki-dare)
{t:"b",g:"Grundschläge",a:"gmen",r:{t:"Men!",y:"めん",s:"men"},k:"面",y:"めん",n:"Men",s:"men",l:"„Kopf“",d:"Schlag auf den Kopf. Gültig ist die Mitte oben (Shōmen) und die linke und rechte Kopfseite oberhalb der Schläfen (Sayū-men). Du holst gerade über den Kopf aus und schlägst mit einem Schritt vor, beide Arme strecken sich. Getroffen wird mit dem vorderen Viertel des Shinai (Monouchi), nicht mit der Spitze."},
{t:"b",g:"Grundschläge",a:"gkote",r:{t:"Kote!",y:"こて",s:"ko-te"},k:"小手",y:"こて",n:"Kote",s:"ko-te",l:"„Unterarm“",d:"Schlag auf den rechten Unterarm kurz vor dem Handgelenk. Steht der Partner in Chūdan, gilt nur der rechte Kote, der linke erst, wenn er die Hände hebt (zum Beispiel im Jōdan). Du holst nur so weit aus, dass die Spitze über die Klinge des Partners kommt, und schlägst kurz und scharf mit einem Schritt vor."},
{t:"b",g:"Grundschläge",a:"gdo",r:{t:"Dō!",y:"どう",s:"doo"},k:"胴",y:"どう",n:"Dō",s:"doo",l:"„Rumpf“",d:"Schlag schräg von oben auf die Seite des Rumpfes, meist auf die rechte Seite des Partners. Die linke Seite (Gyaku-dō) gilt auch, ist aber seltener. Du holst über den Kopf aus, drehst die Hände und schlägst mit einem Schritt vor schräg nach unten auf die Flanke. In der Übung öffnet der Partner Dō, indem er die Arme hebt."},
{t:"b",g:"Grundschläge",a:"gtsuki",r:{t:"Tsuki!",y:"つき",s:"tsu-ki"},k:"突き",y:"つき",n:"Tsuki",s:"tsu-ki",l:"„Stoß“",d:"Stoß mit der Spitze auf die Kehle, die am Men durch den Kehlschutz (Tsuki-dare) geschützt ist. Ohne Ausholen: Aus Chūdan schiebst du die Spitze mit gestreckten Armen und einem Schritt vor gerade nach vorne. Tsuki ist gefährlich und wird nur mit Rüstung wirklich ausgeführt. Ohne Rüstung, wie im Bokuto Kihon, bleibt die Spitze vor der Kehle stehen."},
{t:"b",g:"Sprache",a:"kiai",r:{t:"zum Beispiel ein langes „Yaaa!“ (Anfänger), sonst frei",y:"やあああ",s:"jaaa"},k:"気合",y:"きあい",n:"Kiai",s:"ki-ai",l:"„gesammelte Kraft“",d:"Kiai ist der Kampfschrei, mit dem du Kampfgeist und Entschlossenheit zeigst. Wie er klingt, ist dir überlassen, kräftig muss er sein. Anfängern wird oft ein langes „Yaaa!“ empfohlen. Typisch ist er beim Aufstehen aus Sonkyo, bevor der erste Angriff kommt. Beim Schlag selbst rufst du das Ziel: „Men!“, „Kote!“, „Dō!“ oder „Tsuki!“. Ohne diesen Ruf gilt ein Treffer nicht, er gehört zu Ki-ken-tai-itchi. In den Bokuto-Formen ruft Kakarite, Motodachi bleibt still."},
{t:"b",g:"Sprache",a:"joge",z:1,k:"一から十",y:"いち、に、さん、し、ご、ろく、しち、はち、く、じゅう",n:"Zählen bis zehn",s:"itsch, nii, san, schii, goo, rok, tschi, hatsch, kuu, dschuu",l:"„eins bis zehn“",d:"Beim Suburi zählst du jeden Schlag laut mit. Bei 20 Wiederholungen zählst du zweimal bis zehn. Im Kendo sagt man „shi“ für vier und „ku“ für neun. Beim Zählen ist jede Zahl eine Silbe: Der letzte Vokal wird verschluckt („ichi“ klingt wie „itsch“, „roku“ wie „rok“), kurze Zahlen werden gedehnt („nii“, „goo“). Im 5. Kyu wird das Zählen geprüft."},
{t:"b",g:"Sprache",a:"rei",k:"お願いします",y:"おねがいします",n:"Onegaishimasu",s:"o-ne-gai-schi-mas",l:"„Bitte (übe mit mir)“",d:"Sagst du beim Rei vor einer Übung mit Partner, vor dem Training zum Lehrer und vor der Prüfung."},
{t:"b",g:"Sprache",a:"rei",k:"有難うございました",y:"ありがとうございました",n:"Arigatō gozaimashita",s:"a-ri-ga-too go-sai-ma-schi-ta",l:"„Vielen Dank“",d:"Sagst du beim Rei nach einer Übung mit Partner und am Ende des Trainings."},
{t:"b",g:"Sprache",k:"号令",y:"ごうれい",n:"Kommandos",s:"goo-ree",l:"„Gōrei – Kommandos im Dojo“",d:"Diese Kommandos hörst du im Training und in der Prüfung. Du musst sie verstehen, sagen musst du sie nicht.",cm:[
 ["Seiza","せいざ","see-sa","Hinknien, auf den Fersen sitzen"],
 ["Mokusō","もくそう","mo-ku-soo","Augen schließen, ruhig atmen, sammeln"],
 ["Mokusō yame","もくそう やめ","mo-ku-soo ja-me","Ende der Sammlung, Augen öffnen"],
 ["Shōmen ni rei","しょうめんにれい","schoo-men ni ree","Verbeugung zur Stirnseite des Dojo"],
 ["Sensei ni rei","せんせいにれい","sen-see ni ree","Verbeugung zum Lehrer"],
 ["Otagai ni rei","おたがいにれい","o-ta-gai ni ree","Verbeugung zueinander"],
 ["Hajime","はじめ","ha-dschi-me","Anfangen"],
 ["Yame","やめ","ja-me","Aufhören"]]},
{t:"b",g:"Begriffe",a:"shomen",k:"素振り",y:"すぶり",n:"Suburi",s:"su-bu-ri",l:"„leeres Schwingen“",d:"Schläge in die Luft, ohne Partner. Damit übst du Schwung, Griff und das Zusammenspiel von Armen und Füßen."},
{t:"b",g:"Begriffe",a:"form1",k:"木刀",y:"ぼくとう",n:"Bokuto",s:"bok-too",l:"„Holzschwert“",d:"Das Holzschwert, mit dem die Partnerformen geübt werden."},
{t:"b",g:"Begriffe",a:"form1",k:"木刀による剣道基本技稽古法",y:"ぼくとうによるけんどうきほんわざけいこほう",kn:"Bokuto ni yoru …",n:"Bokuto ni yoru Kendo Kihon-waza Keiko-ho",s:"bok-too ni jo-ru ken-doo ki-hon wa-sa kee-ko hoo",l:"„Übungsmethode der Kendo-Grundtechniken mit dem Holzschwert“",d:"Neun Partnerformen mit dem Bokuto. Jede Form wird auf beiden Seiten gezeigt, also einmal als Kakarite und einmal als Motodachi. Im 6. Kyu werden Form 1 und 2 geprüft, im 5. Kyu Form 3, 4 und 5."},
{t:"b",g:"Begriffe",a:"form1k",k:"掛かり手",y:"かかりて",n:"Kakarite",s:"ka-ka-ri-te",l:"„der Angreifende“",d:"Die Person, die die Technik ausführt und schlägt."},
{t:"b",g:"Begriffe",a:"form1m",k:"元立ち",y:"もとだち",n:"Motodachi",s:"mo-to-da-tschi",l:"„der Empfangende“",d:"Die Person, die die Öffnung zeigt und den Schlag annimmt."}
];
// Zählen: [Anzeige, Kana, Lautschrift Lehrbuch, Lautschrift Kurz].
// Aussprache beim Zählen (countVar, wählbar in den Einstellungen):
// "k" = Dojo: Aufnahmen audio/count-<n>-k.mp3 (Kokoro), Endvokal verschluckt (Standard), siehe tools/make-count-audio-kokoro.py
// "a" = Lehrbuch: Handy-Stimme. Sie spricht immer die Lehrbuchform, Schreibweisen wie „いちっ“ ändern daran nichts.
const COUNT=[["Ichi","いち","i-tschi","itsch"],["Ni","に","ni","nii"],["San","さん","san","san"],["Shi","し","schi","schii"],["Go","ご","go","goo"],
 ["Roku","ろく","ro-ku","rok"],["Shichi","しち","schi-tschi","tschi"],["Hachi","はち","ha-tschi","hatsch"],["Ku","く","ku","kuu"],["Jū","じゅう","dschuu","dschuu"]];
// [Kürzel, Name in der Auswahl, Name im Knopf]
const AUD={};const aud=(k,v)=>AUD[v+k]||(AUD[v+k]=new Audio(`audio/count-${k+1}-${v}.mp3`));
let seqTimer=null;
// Web Audio: Die Aufnahmen liegen dekodiert bereit und lassen sich auf die Millisekunde planen.
// HTML-Audio startet auf dem Handy 100–300 ms verspätet und ungleichmäßig, deshalb nur noch als Rückfall.
let AC=null,curSrc=null;const BUF={};
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return null}
  for(let k=0;k<10;k++)loadBuf(k,"k")}
 if(AC.state==="suspended")AC.resume().catch(()=>{});return AC}
function loadBuf(k,v){const key=v+k;if(BUF[key])return;BUF[key]=1;
 fetch(`audio/count-${k+1}-${v}.mp3`).then(r=>r.arrayBuffer()).then(b=>AC.decodeAudioData(b)).then(d=>BUF[key]=d).catch(()=>delete BUF[key])}
// Spielt Zahl k in inMs Millisekunden. Die Ausgabeverzögerung des Geräts wird abgezogen. false, wenn noch nicht geladen.
function playBuf(k,v,inMs){const d=BUF[v+k];if(!AC||!(d instanceof AudioBuffer)||AC.state!=="running")return false;
 const s=AC.createBufferSource();s.buffer=d;s.connect(AC.destination);
 const lat=(AC.outputLatency||0)+(AC.baseLatency||0);s.start(Math.max(AC.currentTime,AC.currentTime+inMs/1000-lat));curSrc=s;return true}
function stopBuf(){if(curSrc){try{curSrc.stop()}catch(e){}curSrc=null}}
function countOne(k,v,btn){v=v||countVar;clearTimeout(seqTimer);
 if(v==="a")return say(COUNT[k][1],COUNT[k][2],1,btn);
 try{speechSynthesis.cancel()}catch(e){}
 if(!btn&&playBuf(k,v,0))return;
 const a=aud(k,v);a.currentTime=0;if(btn){btn.classList.add("on");a.onended=()=>btn.classList.remove("on")}a.play().catch(()=>btn&&btn.classList.remove("on"))}
function countAll(v,btn){v=v||countVar;clearTimeout(seqTimer);
 if(v==="a")return say(COUNT.map(c=>c[1]).join("、"),COUNT.map(c=>c[2]).join(", "),0,btn);
 if(btn)btn.classList.add("on");let k=0;const next=()=>{if(k>=10){if(btn)btn.classList.remove("on");return}countOne(k++,v);seqTimer=setTimeout(next,slowSpeak?900:650)};next()}
const KIAI={"Yaaa!":["やあああ","jaaa"],"Men!":["めん","men"],"Kote!":["こて","ko-te"],"Dō!":["どう","doo"],"Tsuki!":["つき","tsu-ki"]};
// Kyu-Auswahl. Ein Kyu ist wählbar, sobald es Karten mit diesem t gibt.
const KYU=[["6","6. Kyu"],["5","5. Kyu"],["4","4. Kyu"],["3","3. Kyu"],["2","2. Kyu"],["1","1. Kyu"]];
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k){try{return localStorage.getItem(k)||""}catch(e){return""}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const $=id=>document.getElementById(id);
const avail=k=>D.some(x=>x.t===k);
let area=store.get("area")==="b"?"b":"kyu",kyu=avail(store.get("kyu"))?store.get("kyu"):"6";
let slowSpeak=store.get("slowSpeak")!=="0",slowAnim=store.get("slowAnim")!=="0",callAnim=store.get("callAnim")==="1",countVar=store.get("countVar")==="a"?"a":"k";
let voice=null,deVoice=null,voicesKnown=false,cur=-1;
const key=()=>area==="b"?"b":kyu;
const items=()=>D.map((x,i)=>({x,i})).filter(o=>o.x.t===key());
const ICON={
 spk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
 chev:'<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
 pause:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
 cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/></svg>'};

// ---------- Liste ----------
// Vorschaubild je Übung: Schlüsselpose [Bild, Kamera] aus der echten Animation
// Vorschaubilder: pro Karte ein eigenes Bild (keines doppelt), gewählt als der Moment, an dem man die Übung erkennt.
// a: andere Animation als die Karte, t: Zeitpunkt in ms, ci: Kamera der Übung oder cam: eigene Kamera,
// hl: nur diese Figur kräftig, die andere blass (solo: ganz weglassen), p: Posenänderung nur fürs Vorschaubild (Rei: Verbeugung deutlicher), body: Ausschnitt nur nach dem Körper (Schwertspitze darf hinausragen), f: Trefferblitz zeigen, kw: Wort über dem Kopf, icon: Zeichnung statt Szene.
// Ohne Eintrag: Lautsprecher-Symbol (Karten ohne Animation).
const TSIDE=C(v3(3,1.3,.6),v3(0,.9,.6),330),TPAIR=C(v3(3.4,1.35,1.3),v3(0,.95,1.3),330),TFRONT=C(v3(-.5,1.5,3.4),v3(0,1.1,.3),330);
const THUMB={
 "Ayumi-ashi":{icon:"ayumi"},"Okuri-ashi":{icon:"okuri"},"Suri-ashi":{icon:"suri"},"Hiraki-ashi":{icon:"hiraki"},
 "Joge-buri":{t:1424,ci:0},"Shomen-Suburi":{t:1300,cam:TSIDE},"Naname-buri":{t:1150,cam:TFRONT},"Sayu-Men":{t:1400,ci:0},
 "Kihon 1":{t:1485,ci:1,f:1},"Kihon 2":{t:1435,ci:1,f:1},"Prüfungsablauf":{t:9000,ci:0},"Prüfungsablauf 5":{t:47500,ci:0},
 "Chūdan-no-kamae":{t:0,cam:TSIDE},"Rei":{t:2000,cam:TSIDE,hl:"k",solo:1,p:{bend:.5}},"Sonkyo":{t:2400,ci:0},
 "Ki-ken-tai-itchi":{t:1100,ci:1,f:1},"Men":{t:1790,ci:0,f:1},"Kote":{t:1790,ci:0,f:1},"Dō":{t:1790,ci:0,f:1},"Tsuki":{t:1620,ci:0},"Kiai":{t:2700,ci:0,kw:"Yaaa!",hl:"k",solo:1},"Zählen bis zehn":{t:600,ci:1,kw:"1, 2, 3"},
 "Onegaishimasu":{t:2000,cam:TPAIR},"Arigatō gozaimashita":{t:2000,ci:1},
 "Suburi":{a:"joge",t:633,ci:1},"Bokuto":{icon:"bokuto"},"Bokuto ni yoru …":{t:0,ci:1},
 "Kakarite":{t:1485,ci:1,hl:"k"},"Motodachi":{t:1000,ci:1,hl:"m"},
 "Shinai zerlegen":{icon:"shinai"},"Choyaku-suburi":{t:1640,cam:TSIDE},"Kihon 3":{t:1060,ci:1},"Kihon 4":{t:2000,ci:1},"Kihon 5":{t:1875,ci:0,f:1},
 "Men-Kirikaeshi":{t:1790,ci:0},"Uchikomi":{t:15480,ci:1},"Japanisch zählen":{icon:"count"}};
// Fußarbeit als Fußabdrücke von oben (Sohle SOLE aus anim3d.js):
// rechts und links an der Form (Ballen und großer Zeh innen), vorne ist oben, blass = früher
const FT=(x,y,side,o=1,r=0,sc=1)=>{const m=side==="R"?1:-1,c="#7d6234";
 // Sohle etwas kürzer, davor die Zehen (großer Zeh innen), damit man den Abdruck sofort als Fuß erkennt
 return`<g fill="${c}" opacity="${o}" transform="translate(${x} ${y}) rotate(${r}) scale(${sc})"><path d="M${SOLE.map(([a,b])=>(m*a*48).toFixed(1)+" "+(-(b*.86-.005)*48).toFixed(1)).join("L")}Z" stroke="${c}" stroke-width="1" stroke-linejoin="round"/>`+
  [[-.9,-6.9,1.25],[.8,-7.2,.8],[1.95,-6.8,.7],[2.85,-6.1,.6]].map(([a,b,r0])=>`<circle cx="${(m*a).toFixed(2)}" cy="${b}" r="${r0}"/>`).join("")+`</g>`};
const FR="R",FL="L",ARR=(d)=>`<path d="${d}" stroke="#8a8f9c" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
 SLIDE=(x,y0,y1,o=.15)=>`<path d="M${x} ${y0}V${y1}" stroke="#7d6234" stroke-width="5" stroke-linecap="round" opacity="${o}"/>`,
 // Bewegungslinien wie im Comic: drei Striche hinter dem Fuß, Länge = Weg, den er gerade gegangen ist
 SPD=(x,y,len)=>[-2.6,0,2.6].map((dx,k)=>`<path d="M${x+dx} ${y}v${len*(k===1?1:.7)}" stroke="#8a8f9c" stroke-width="1.3" stroke-linecap="round"/>`).join(""),
 // dieselben Linien schräg (Winkel a im Uhrzeigersinn, 0 = nach hinten)
 SPR=(x,y,len,a)=>`<g transform="rotate(${a} ${x} ${y})">${SPD(x,y,len)}</g>`,
 // Schleifspur: Fuß bleibt am Boden (Suri-ashi)
 SLB=(x,y0,y1)=>`<path d="M${x} ${y0}V${y1}" stroke="#7d6234" stroke-width="6" stroke-linecap="round" opacity=".22"/>`;
const TICON={
 bokuto:'<path d="M7 41 Q24 26 43 6" stroke="#b07a3c" stroke-width="4.2" fill="none" stroke-linecap="round"/><path d="M7 41 L15 33.4" stroke="#5a3a1c" stroke-width="5" stroke-linecap="round"/><ellipse cx="16.4" cy="32.2" rx="1.6" ry="4.6" transform="rotate(43 16.4 32.2)" fill="#2b2b2b"/>',
 // Fußarbeit als ein großer Moment mit Bewegungslinien (v93, Variante G, vom Nutzer gewählt; vorher bewegte Vorschaubilder)
 // Gehen (wechselnder Schritt): der linke Fuß ist gerade am rechten vorbei, lange Linien zeigen den Weg von ganz hinten
 ayumi:FT(17,19,FL,1,0,1.25)+SPD(17,27,14)+FT(32,32,FR,1,0,1.25),
 // Nachziehschritt: rechts vorne, links hinten, beide mit kurzen Linien – sie rücken gemeinsam vor, die Reihenfolge bleibt
 okuri:FT(31,17,FR,1,0,1.25)+SPD(31,25,6)+FT(17,33,FL,1,0,1.25)+SPD(17,41,6),
 // Gleitschritt (v94 im Stil von Ayumi/Okuri): große Abdrücke, die Füße bleiben am Boden, deshalb statt Bewegungslinien eine Schleifspur
 suri:SLB(31,24,44)+FT(31,15,FR,1,0,1.25)+SLB(17,40,48)+FT(17,31,FL,1,0,1.25),
 // Zählen: Ziffern 1, 2, 3 in Rot (Lautschrift ist in der Liste nicht erwünscht)
 count:'<text x="24" y="32" text-anchor="middle" font-size="19" font-weight="800" font-style="italic" fill="#b8361f">1·2·3</text>',
 // Shinai zerlegt: Griff mit Tsuka-gawa und Tsuba, die vier Stäbe gespreizt, Saki-gawa abgenommen
 shinai:'<path d="M9 40 L17 32" stroke="#efe6d2" stroke-width="6" stroke-linecap="round"/><ellipse cx="18.2" cy="30.8" rx="1.7" ry="5" transform="rotate(45 18.2 30.8)" fill="#2b2b2b"/>'+
  '<g stroke="#d4a85a" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M20 29 L36 9"/><path d="M20 29 L39 12"/><path d="M20 29 L33 7"/><path d="M20 29 L41 15"/></g>'+
  '<path d="M37 5.5 l5 5" stroke="#efe6d2" stroke-width="4.5" stroke-linecap="round"/>',
 // Seitlicher Ausweichschritt: beide Füße schräg zur Seite versetzt und zum Partner gedreht, Bewegungslinien schräg dahinter
 hiraki:SPR(33,25,8,58)+FT(31,19,FR,1,-25,1.25)+SPR(22,35,8,58)+FT(20,29,FL,1,-25,1.25)};
const TCACHE={};
function thumb(x){const nm=x.tk||x.kn||x.n,sp=THUMB[nm];
 if(!sp||!EX[sp.a||x.a]&&!sp.icon)return`<span class="th">${ICON.spk.replace('<svg','<svg class="ic"')}</span>`;
 if(sp.icon)return`<span class="th"><svg class="ti" viewBox="0 0 48 48" aria-hidden="true">${TICON[sp.icon]}</svg></span>`;
 const key=nm;if(!TCACHE[key]){const ex0=EX[sp.a||x.a],ex=sp.cam?{...ex0,cams:[["",sp.cam]]}:ex0,ci=sp.cam?0:sp.ci||0;
  const r=poseAt(ex.fr,sp.t||0),Q={};for(const k in r.p)Q[k]={...r.p[k],f:sp.f?r.p[k].f:0,kv:sp.kw?1:0,...(sp.p||{})};
  const part=keys=>{const s=scene({...ex,figs:ex.figs.filter(o=>keys.includes(o.key))},ci,Q,sp.kw||"",1);return[s,lastBox()]};
  let sv,b;if(sp.hl){const [s1,b1]=part([sp.hl]);b=b1;sv=s1;
   if(!sp.solo){const [s2,b2]=part(ex.figs.map(o=>o.key).filter(k=>k!==sp.hl));sv=`<g opacity=".3">${s2}</g>`+s1;b=[Math.min(b[0],b2[0]),Math.min(b[1],b2[1]),Math.max(b[2],b2[2]),Math.max(b[3],b2[3])]}}
  else{sv=scene(ex,ci,Q,sp.kw||"",1);b=lastBox();if(sp.body){scene({...ex,figs:ex.figs.map(o=>({...o,weapon:null}))},ci,Q,"",1);b=lastBox()}}
  let [x0,y0,x1,y1]=b;if(sp.kw)y0-=62;const c=[(x0+x1)/2,(y0+y1)/2],w=Math.max(x1-x0,y1-y0)*1.06+4;
  TCACHE[key]=`<svg viewBox="${(c[0]-w/2).toFixed(1)} ${(c[1]-w/2).toFixed(1)} ${w.toFixed(1)} ${w.toFixed(1)}" aria-hidden="true">${sv}</svg>`}
 return `<span class="th">${TCACHE[key]}</span>`}
function renderList(){
 $("title").innerHTML=`Kendo <span class="area">· ${area==="b"?"Basics":esc((KYU.find(([k])=>k===kyu)||[,""])[1])}</span>`;
 document.querySelectorAll("nav [data-area]").forEach(b=>b.setAttribute("aria-current",b.dataset.area===area&&(area==="b"||b.dataset.k===kyu)?"page":"false"));
 const its=items(),gs=[...new Set(its.map(o=>o.x.g))];
 $("list").innerHTML=gs.map(g=>`<h2>${esc(g)}</h2><div class="grp">`+its.filter(o=>o.x.g===g).map(({x,i})=>
  `<button class="row" data-open="${i}">${thumb(x)}<span class="t"><span class="n">${esc(x.kn||x.n)}</span></span>${x.pk?`<span class="badge">${esc(x.pk)}</span>`:""}${ICON.chev}</button>`).join("")+"</div>").join("");
}

// ---------- Übung ----------
// Kasten „In der Prüfung“ (Kyu-Karten) bzw. „Rufen“ (Basics mit Ruf): Umfang und Ruf zusammen
function exam(x){const rows=[];
 if(x.p)rows.push(["Umfang",esc(x.p)]);
 if(x.z&&x.t!=="b")rows.push(["Rufen",`bei jedem Schlag laut mitzählen, ichi bis jū${/20/.test(x.p||"")?", bei 20× zweimal bis zehn":""}`]);
 if(x.r)rows.push(["Rufen",esc(x.r.t)+(x.r.own?` <button class="spk sm" data-say="r" aria-label="Ruf anhören">${ICON.spk}</button>`:"")]);
 if(!rows.length)return"";
 return `<div class="exam"><h3>${x.p?"In der Prüfung":"Rufen"}</h3>${rows.map(([k,v])=>x.p?`<div class="er"><b>${k}</b><span>${v}</span></div>`:`<div class="er"><span>${v}</span></div>`).join("")}</div>`}
function open(i,mode){
 clearTimeout(seqTimer);cur=i;const x=D[i],its=items(),pos=its.findIndex(o=>o.i===i),sec=its.filter(o=>o.x.g===x.g),sp=sec.findIndex(o=>o.i===i);
 const prev=its[pos-1],next=its[pos+1];
 $("dtitle").innerHTML=`${esc(x.g)} <small>${sp+1} von ${sec.length}</small>`;
 const sub=[x.kn&&x.n.startsWith(x.kn+": ")?x.n.slice(x.kn.length+2):x.kn?x.n:"",x.s].filter(Boolean).join(" · ");
 $("dbody").innerHTML=`<div class="hd"><div><h2 class="dn">${esc(x.kn||x.n)}</h2><div class="s">${esc(sub)}</div></div>
  <button class="spk" id="spk" aria-label="${esc(x.n)} anhören">${ICON.spk}</button></div>
  <div class="lit">${esc(x.l)}</div><p class="desc">${esc(x.d)}</p>
  ${exam(x)}
  ${x.cm?`<ul class="cmds">${x.cm.map((c,k)=>`<li><span><b>${esc(c[0])}</b> <span class="s">${esc(c[2])}</span><small>${esc(c[3])}</small></span><button class="spk sm" data-say="c${k}" aria-label="${esc(c[0])} anhören">${ICON.spk}</button></li>`).join("")}</ul>`:""}`;
 document.body.classList.toggle("noanim",!EX[x.a]);
 $("prev").innerHTML=prev?`${ICON.chev}<span><small>zurück</small>${esc(prev.x.kn||prev.x.n)}</span>`:"";
 $("next").innerHTML=next?`<span><small>weiter</small>${esc(next.x.kn||next.x.n)}</span>${ICON.chev}`:"";
 $("prev").disabled=!prev;$("next").disabled=!next;
 $("prev").dataset.go=prev?prev.i:"";$("next").dataset.go=next?next.i:"";
 document.body.classList.add("detail");
 $("dmain").scrollTop=0;
 if(mode==="push")history.pushState({d:i},"");else if(mode==="replace")history.replaceState({d:i},"");
 play(i);
}
function close(){stop();clearTimeout(seqTimer);cur=-1;document.body.classList.remove("detail")}
function go(dir){const its=items(),pos=its.findIndex(o=>o.i===cur),t=its[pos+dir];if(t)open(t.i,"replace")}

// ---------- Animation ----------
let act=null;
function play(i){stop();const ex=EX[D[i].a];if(!ex)return;
 const svg=$("stage").querySelector("svg");svg.setAttribute("aria-label","Animation: "+D[i].n);
 const ends=[];ex.fr.reduce((s,f)=>(ends.push(s+f.d),s+f.d),0);
 // Ansicht „Von der Seite“ ist beim Aufruf Standard, wenn es sie gibt (auf Wunsch), sonst die erste
 const ci0=Math.max(0,ex.cams.findIndex(c=>/Seite/.test(c[0])));
 act={ex,ci:ci0,svg,t:0,last:performance.now(),paused:false,z:!!D[i].z,showCount:!!D[i].z&&(D[i].t==="b"||!!D[i].zw),n:0,word:"",ends,tot:ends[ends.length-1],fired:-1};
 const hasHit=ex.fr.some(f=>f.ki);$("call").hidden=!hasHit;updCall();
 $("camname").textContent=ex.cams[ci0][0];$("pause").innerHTML=ICON.pause;$("pause").setAttribute("aria-label","Pause");
 fitStage();act.raf=requestAnimationFrame(tick)}
// Bühne an den Platz anpassen: Würde der Text darunter nicht ganz passen, wird die Bühne niedriger.
// Zuerst fällt leere Wand oben und leerer Boden unten weg. Der Ausschnitt deckt dabei alle Posen der Animation ab
// (über lastBox), mit Platz für den Ausruf. Reicht das nicht, werden die Figuren kleiner (höchstens auf 75 %),
// und der Ausschnitt wird seitlich breiter, damit die Bühne die volle Breite füllt.
const FCACHE={};
// figSpan: Bildbereich aller Posen der Animation (alle 40 ms), auch über den Rand des 380×330-Bilds hinaus (Shinai beim Ausholen)
function figSpan(ex,a,ci){const k=a+"/"+ci;if(FCACHE[k])return FCACHE[k];
 const tot=ex.fr.reduce((s,f)=>s+f.d,0);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 for(let t=0;t<tot;t+=40){const r=poseAt(ex.fr,t);scene(ex,ci,r.p,"",0,t);const b=lastBox();if(b){x0=Math.min(x0,b[0]);x1=Math.max(x1,b[2]);y0=Math.min(y0,b[1]);y1=Math.max(y1,b[3])}}
 const ki=ex.fr.some(f=>f.ki&&f.ki!=="#");return FCACHE[k]=[y0-(ki?48:14),y1+12,x0-8,x1+8]}
// Grundausschnitt: das 380×330-Bild, so weit vergrößert (Figuren kleiner), dass alle Posen hineinpassen
function baseView(sp){const [y0,y1,x0,x1]=sp;let vy=Math.min(0,y0),vh=Math.max(330,y1-vy),vw=vh*380/330;
 if(x1-x0>vw){vw=x1-x0;vh=vw*330/380}
 const vx=Math.max(Math.min(190-vw/2,x0),x1-vw);if(vh>y1-vy&&y0<0)vy=Math.max(y1-vh,Math.min(vy,0));return{vx,vy,vw,vh}}
function fitStage(){if(!act)return;const sv=act.svg,m=$("dmain");
 const sp=figSpan(act.ex,D[cur].a,act.ci),[y0,y1]=sp,B=baseView(sp);
 sv.setAttribute("viewBox",`${B.vx.toFixed(1)} ${B.vy.toFixed(1)} ${B.vw.toFixed(1)} ${B.vh.toFixed(1)}`);sv.style.height="";
 const over=m.scrollHeight-m.clientHeight;if(over<=0)return;
 const R=sv.getBoundingClientRect(),W=R.width,Hn=R.height,s=Math.min(W/B.vw,Hn/B.vh);if(!s)return;
 const span=y1-y0,T=Math.max(Hn-over,span*s*.75),s2=Math.min(s,T/span),vh=Math.min(B.vh,T/s2),vw=W/s2;
 const ys=Math.max(B.vy,Math.min(B.vy+B.vh-vh,(y0+y1)/2-vh/2));
 sv.setAttribute("viewBox",`${(B.vx+B.vw/2-vw/2).toFixed(1)} ${ys.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`);sv.style.height=T.toFixed(1)+"px"}
addEventListener("resize",()=>{if(act)fitStage()});
function tick(now){if(!act)return;
 if(!act.paused)act.t+=(now-act.last)*(slowAnim?.45:.8);act.last=now;
 try{const r=poseAt(act.ex.fr,act.t);
  // Treffer: Der Abschnitt mit „ausruf“ endet im Moment des Treffers (der Schlag beschleunigt bis dorthin).
  // Aufnahmen werden schon beim Eintritt in den Abschnitt auf den Treffer geplant (Web Audio, Ausgabeverzögerung
  // abgezogen), Beginn 50 ms vorher, damit der hörbare Einsatz des Worts auf den Treffer fällt.
  // Die Handy-Stimme lässt sich nicht planen: Sie startet 350 ms vor dem Treffer als Ausgleich ihrer Anlaufzeit.
  const tm=act.t%act.tot,sp=slowAnim?.45:.8;let i=act.ends.findIndex(e=>tm<e);if(i<0)i=act.ends.length-1;
  const ki=act.ex.fr[i].ki,key=Math.floor(act.t/act.tot)*1000+i,rest=(act.ends[i]-tm)/sp;
  const tts=!(act.z&&countVar==="k");
  if(ki&&act.fired!==key&&!act.paused&&(!tts||rest<=350)){act.fired=key;hit(ki,rest)}
  if(act.showAt&&now>=act.showAt){act.word=act.pend;act.showAt=0}
  // Zahlwörter nur auf der Karte „Zählen bis zehn“ anzeigen, bei gezählten Übungen sonst gar kein Wort im Bild
  act.svg.innerHTML=scene(act.ex,act.ci,r.p,act.z?(act.showCount?act.word:""):r.kw,0,tm)}catch(e){console.error(e);stop();return}
 act.raf=requestAnimationFrame(tick)}
function stop(){if(act){cancelAnimationFrame(act.raf);act=null}stopBuf()}
// Knopf in der Animation: Zählen (bei Übungen mit z) bzw. Ruf beim Schlag („Men!“ …) mitsprechen, standardmäßig aus, gilt für alle Übungen
function updCall(){const b=$("call");if(!act)return;
 b.innerHTML=ICON.spk+(act.z?"Zählen":"Rufen");b.setAttribute("aria-pressed",callAnim);
 b.setAttribute("aria-label",(act.z?"Mitzählen":"Ruf beim Schlag mitsprechen")+(callAnim?" ausschalten":" einschalten"))}
// Beim Schlag: Zahl (bei Übungen mit z) oder Kiai mitsprechen und anzeigen
function hit(ki,rest){if(act.z){act.n=act.n%10+1;act.pend=COUNT[act.n-1][0]+"!";act.showAt=performance.now()+rest;
  if(callAnim&&!(countVar==="k"&&playBuf(act.n-1,"k",rest-50))){if(countVar==="k")setTimeout(()=>act&&countOne(act.n-1),Math.max(0,rest-80));else countOne(act.n-1)}}
 else if(KIAI[ki]&&callAnim)say(KIAI[ki][0],KIAI[ki][1],1.1)}

// ---------- Sprache ----------
// Japanisch ist immer Standard. Nur wenn das Gerät keine japanische Stimme hat, wird die deutsche Lautschrift gelesen.
function pickVoice(){const vs=speechSynthesis.getVoices();if(!vs.length)return;voicesKnown=true;
 voice=vs.find(v=>/^ja/i.test(v.lang))||null;deVoice=vs.find(v=>/^de/i.test(v.lang))||null}
// jp: Kana für die japanische Stimme, de: Lautschrift als Ersatz, rate: Tempo (sonst nach „Langsam sprechen“)
function say(jp,de,rate,btn){
 if(!("speechSynthesis" in window))return;
 try{speechSynthesis.cancel();
  const useDe=voicesKnown&&!voice,u=new SpeechSynthesisUtterance(useDe?de.replace(/-/g,""):jp);
  if(useDe){u.lang="de-DE";if(deVoice)u.voice=deVoice}else{u.lang="ja-JP";if(voice)u.voice=voice}
  u.rate=rate||(slowSpeak?(useDe?.7:.6):.95);
  if(btn){btn.classList.add("on");u.onend=u.onerror=()=>btn.classList.remove("on")}
  speechSynthesis.speak(u)}catch(e){if(btn)btn.classList.remove("on")}}
function speak(i,btn){if(D[i].z&&D[i].t==="b")return countAll(0,btn);say(D[i].y,D[i].s,0,btn)}
function sayPart(w,btn){const x=D[cur];
 if(w==="z")countAll(0,btn);
 else if(w[0]==="t"){const v=w[1];if(w.length===2)countAll(v,btn);else countOne(+w.slice(2),v,btn)}
 else if(w==="r")say(x.r.y,x.r.s,0,btn);
 else{const c=x.cm[+w.slice(1)];say(c[1],c[2],0,btn)}}

// ---------- Fenster von unten ----------
function sheet(html){$("sheet").innerHTML='<div class="grab"></div>'+html;document.body.classList.add("sheet-on");$("sheet").focus()}
function unsheet(){document.body.classList.remove("sheet-on")}
const sw=(id,on,t,sub)=>`<button class="opt" role="switch" aria-checked="${on}" data-sw="${id}"><span class="t">${t}<small>${sub}</small></span><span class="sw" aria-hidden="true"></span></button>`;
function settings(){
 const vt=!("speechSynthesis" in window)?"Dieses Gerät hat keine Sprachausgabe."
  :!voicesKnown?"<b>Japanisch</b>":voice?'<b class="ok">Japanisch</b> – auf diesem Gerät vorhanden.'
  :"<b>Deutsch (Lautschrift)</b> – auf diesem Gerät fehlt die japanische Stimme. Du kannst sie in den Android-Einstellungen unter „Text-in-Sprache“ als Sprachdaten nachinstallieren.";
 sheet(`<h3 id="sh">Einstellungen</h3>
  ${sw("slowSpeak",slowSpeak,"Langsam sprechen","Silben deutlicher, zum Nachsprechen")}
  ${sw("slowAnim",slowAnim,"Animation langsam","Gilt für alle Übungen")}
  <div class="opt static"><span class="t">Stimme<small>${vt}</small></span></div>
  <div class="opt static col"><span class="t">Zählen<small>Dojo: einsilbig wie im Training („itsch, nii, san …“), aus einer Aufnahme. Lehrbuch: vollständige Wörter („i-chi, ni, san …“), mit der Stimme des Handys.</small></span>
   <span class="seg"><button class="pill" data-cv="k" aria-pressed="${countVar==="k"}">Dojo</button><button class="pill" data-cv="a" aria-pressed="${countVar==="a"}">Lehrbuch</button></span></div>
  <p class="src">Inhalte nach der <a href="https://dkenb.de/wp-content/uploads/2024/01/2023.Kyu-Pruefungsordnung.pdf">Kyu-Prüfungsordnung des DKenB (2023)</a>. Zähl-Aufnahmen erzeugt mit <a href="https://huggingface.co/hexgrad/Kokoro-82M">Kokoro-82M</a> (Apache 2.0).</p>`)}
// Reiter unten: Basics und jeder Kyu, der schon Karten hat (Reihenfolge 6. bis 1. Kyu)
// Reiter als runde Plaketten (Variante C, vom Nutzer gewählt): Basics mit Buch-Symbol, Kyu mit Ziffer, darunter der Name
function buildNav(){document.querySelector("nav").innerHTML=`<button data-area="b"><span class="ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6v14"/></svg></span>Basics</button>`+KYU.filter(([k])=>avail(k)).map(([k,name])=>
 `<button data-area="kyu" data-k="${k}"><span class="ring" aria-hidden="true">${k}</span>${esc(name)}</button>`).join("")}
buildNav();

// ---------- Ereignisse ----------
document.addEventListener("click",e=>{
 const q=s=>e.target.closest(s);let b;ac();
 if(b=q("[data-open]"))return open(+b.dataset.open,"push");
 if(b=q("[data-area]")){area=b.dataset.area;store.set("area",area);if(b.dataset.k){kyu=b.dataset.k;store.set("kyu",kyu)}if(cur>=0)history.back();renderList();$("list").scrollTop=0;return}
 if(q("#gear")||q("#gear2"))return settings();
 if(b=q("[data-sw]")){const k=b.dataset.sw,v=b.getAttribute("aria-checked")!=="true";b.setAttribute("aria-checked",v);store.set(k,v?"1":"0");
  if(k==="slowSpeak")slowSpeak=v;else slowAnim=v;return}
 if(q("#scrim"))return unsheet();
 if(q("#back"))return history.back();
 if(b=q("#prev,#next")){if(b.dataset.go!=="")open(+b.dataset.go,"replace");return}
 if(b=q("#spk"))return speak(cur,b);
 if(b=q("[data-say]"))return sayPart(b.dataset.say,b);
 if(b=q("[data-cv]")){clearTimeout(seqTimer);document.querySelectorAll(".spk.on").forEach(x=>x.classList.remove("on"));countVar=b.dataset.cv;store.set("countVar",countVar);document.querySelectorAll("[data-cv]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.cv===countVar));return}
 if(!act)return;
 if(b=q("#pause")){act.paused=!act.paused;b.innerHTML=act.paused?ICON.play:ICON.pause;b.setAttribute("aria-label",act.paused?"Weiter":"Pause");return}
 // Von vorne: Animation auf den Anfang, Zählen beginnt wieder bei eins, läuft auch nach einer Pause sofort weiter
 if(q("#restart")){stopBuf();try{speechSynthesis.cancel()}catch(e){}Object.assign(act,{t:0,n:0,word:"",pend:"",showAt:0,fired:-1,paused:false,last:performance.now()});
  const pb=$("pause");pb.innerHTML=ICON.pause;pb.setAttribute("aria-label","Pause");return}
 if(q("#call")){callAnim=!callAnim;store.set("callAnim",callAnim?"1":"0");updCall();if(!callAnim){stopBuf();try{speechSynthesis.cancel()}catch(e){}}return}
 if(q("#cam")){act.ci=(act.ci+1)%act.ex.cams.length;$("camname").textContent=act.ex.cams[act.ci][0];fitStage();return}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(document.body.classList.contains("sheet-on"))unsheet();else if(cur>=0)history.back()}
 if(cur>=0&&!document.body.classList.contains("sheet-on")){if(e.key==="ArrowRight")go(1);if(e.key==="ArrowLeft")go(-1)}});
// Android-Zurück: schließt erst das Fenster, dann die Übung
addEventListener("popstate",e=>{unsheet();const d=e.state&&e.state.d;if(d!=null&&D[d])open(d);else close()});
// Wischen links/rechts in der Übung
let tx=null,ty=0;
$("detail").addEventListener("touchstart",e=>{const t=e.touches[0];tx=t.clientX;ty=t.clientY},{passive:true});
$("detail").addEventListener("touchend",e=>{if(tx==null)return;const t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty;tx=null;
 if(Math.abs(dx)>60&&Math.abs(dx)>1.5*Math.abs(dy))go(dx<0?1:-1)});
if("speechSynthesis" in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
// Nach einem Neuladen (z. B. durch ein Update) die offene Übung wiederherstellen
const st=history.state;
renderList();
// Hinweis, wenn sich die App gerade wegen eines Updates neu geladen hat (gesetzt in index.html)
try{if(sessionStorage.getItem("updated")){sessionStorage.removeItem("updated");const t=$("toast");t.textContent="Neue Version geladen";t.classList.add("on");setTimeout(()=>t.classList.remove("on"),3500)}}catch(e){}
if(st&&st.d!=null&&D[st.d]&&D[st.d].t===key())open(st.d);else if(!st)history.replaceState({},"");
}
