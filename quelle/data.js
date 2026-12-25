// Format: Frage|richtig|falsch|falsch|falsch   k = Kinder, e = Erwachsene
const CATS=[
{n:'Welt & Länder',c:'#0b6fb8',k:`Welche Stadt ist die Hauptstadt von Deutschland?|Berlin|München|Hamburg|Köln
In welchem Land steht der Eiffelturm?|Frankreich|Italien|Spanien|England
Welche Form hat Italien auf der Landkarte?|Ein Stiefel|Ein Herz|Ein Stern|Ein Fisch
Auf welchem Kontinent liegt Ägypten?|Afrika|Europa|Südamerika|Australien
Wie viele Kontinente gibt es, wenn man Nord- und Südamerika getrennt zählt?|7|5|9|12
Welches Tier siehst du oft auf Bildern aus Australien?|Känguru|Eisbär|Elefant|Tiger
In welchem Land stehen die berühmten Pyramiden von Gizeh?|Ägypten|China|Norwegen|Kanada
Welches Meer liegt nördlich von Deutschland?|Die Ostsee|Das Mittelmeer|Das Schwarze Meer|Das Rote Meer
Welche Farben hat die deutsche Flagge?|Schwarz, Rot, Gold|Blau, Weiß, Rot|Grün, Weiß, Rot|Schwarz, Weiß, Blau
In welcher Stadt steht der Big Ben?|London|Paris|Rom|Wien
Welches Land ist für Pizza und Pasta bekannt?|Italien|Schweden|Polen|Island
Wie heißt der höchste Berg der Welt?|Mount Everest|Zugspitze|Matterhorn|Brocken
Wo leben Pinguine in der freien Natur?|Am Südpol|Am Nordpol|In Deutschland|In der Sahara
In welchem Bundesland liegt München?|Bayern|Hessen|Sachsen|Berlin`,e:`Wie heißt die Hauptstadt von Australien?|Canberra|Sydney|Melbourne|Perth
Welches Land hat die größte Fläche der Erde?|Russland|Kanada|China|USA
Welcher Fluss fließt durch Wien?|Donau|Rhein|Elbe|Moldau
Wie heißt die Hauptstadt von Kanada?|Ottawa|Toronto|Montreal|Vancouver
Wie viele Bundesländer hat Österreich?|9|7|12|16
Welches ist das flächenmäßig kleinste deutsche Bundesland?|Bremen|Saarland|Hamburg|Berlin
In welchem Land liegt Machu Picchu?|Peru|Mexiko|Bolivien|Chile
Welche Meerenge trennt Europa und Afrika?|Straße von Gibraltar|Bosporus|Ärmelkanal|Beringstraße
Wie heißt die Hauptstadt der Türkei?|Ankara|Istanbul|Izmir|Antalya
Zu welchem Land gehört Grönland?|Dänemark|Norwegen|Island|Kanada
Welches dieser Länder grenzt nicht an Deutschland?|Slowakei|Dänemark|Luxemburg|Belgien
Welcher See ist der flächenmäßig größte der Erde?|Kaspisches Meer|Oberer See|Victoriasee|Baikalsee
Wie heißt die Hauptstadt von Neuseeland?|Wellington|Auckland|Christchurch|Hamilton
In welcher Stadt steht die Sagrada Família?|Barcelona|Madrid|Lissabon|Sevilla
Welches ist der kleinste Staat der Welt?|Vatikanstadt|Monaco|San Marino|Liechtenstein
Welcher Fluss fließt durch Nürnberg?|Pegnitz|Aisch|Main|Isar
Wie heißt die Hauptstadt von Brasilien?|Brasília|Rio de Janeiro|São Paulo|Salvador
Welches Land hat eine Flagge, die nicht rechteckig ist?|Nepal|Bhutan|Laos|Mongolei
An welchem Fluss liegt Dresden?|Elbe|Oder|Spree|Saale
Wie heißt die größte Insel des Mittelmeers?|Sizilien|Sardinien|Kreta|Zypern`},
{n:'Tiere & Natur',c:'#1b7d3f',k:`Wie viele Beine hat eine Spinne?|8|6|10|4
Was macht die Biene aus Nektar?|Honig|Milch|Marmelade|Käse
Welches Tier ist das größte der Welt?|Blauwal|Elefant|Giraffe|Hai
Wie heißt das Junge vom Pferd?|Fohlen|Kalb|Welpe|Küken
Was fressen Pandas am liebsten?|Bambus|Fisch|Nüsse|Honig
Was wird aus einer Raupe?|Ein Schmetterling|Ein Käfer|Eine Spinne|Ein Wurm
Welches Tier trägt sein Haus auf dem Rücken?|Schnecke|Maus|Igel|Frosch
Welches Landtier hat den längsten Hals?|Giraffe|Kamel|Pferd|Strauß
Welcher Baum trägt Eicheln?|Eiche|Tanne|Birke|Kastanie
Wie heißt das männliche Huhn?|Hahn|Erpel|Ganter|Eber
Was macht der Igel im Winter?|Winterschlaf|Er fliegt nach Süden|Er baut ein Iglu|Er schwimmt weg
Womit atmen Fische?|Kiemen|Lunge|Flossen|Schuppen
Welcher Vogel kann nicht fliegen?|Pinguin|Amsel|Adler|Storch
Welche Farbe haben Flamingos?|Rosa|Blau|Grün|Schwarz`,e:`Wie viele Herzen hat ein Oktopus?|3|1|2|8
Welches ist das schnellste Landtier?|Gepard|Löwe|Gabelbock|Windhund
Welches Säugetier legt Eier?|Schnabeltier|Fledermaus|Gürteltier|Faultier
Wie nennt man das weibliche Wildschwein?|Bache|Ricke|Fähe|Keiler
Welcher Nadelbaum wirft im Herbst seine Nadeln ab?|Lärche|Kiefer|Fichte|Tanne
Wie heißt der Bau des Bibers?|Burg|Horst|Kobel|Schanze
Welches Gas nehmen Pflanzen bei der Photosynthese auf?|Kohlendioxid|Sauerstoff|Stickstoff|Wasserstoff
Welcher Vogel legt seine Eier in fremde Nester?|Kuckuck|Elster|Specht|Eichelhäher
Welcher Pilz ist giftig?|Knollenblätterpilz|Steinpilz|Pfifferling|Champignon
Wie viele Beine hat ein Hummer, die Scheren mitgezählt?|10|6|8|12
Welches ist das größte Organ des Menschen?|Haut|Leber|Lunge|Darm
Welches Tier hat Fingerabdrücke, die menschlichen stark ähneln?|Koala|Waschbär|Känguru|Otter
Wie nennt man den Bau eines Eichhörnchens?|Kobel|Burg|Horst|Kessel
Wozu gehört die Blindschleiche?|Echsen|Schlangen|Würmer|Lurche
Welches Mineral ist auf der Mohsskala am härtesten?|Diamant|Quarz|Topas|Korund
Wie nennt man ein männliches Reh?|Bock|Hirsch|Keiler|Rüde
Was ist botanisch gesehen eine Beere?|Banane|Erdbeere|Himbeere|Brombeere
Welcher Hai ist der größte Fisch der Welt?|Walhai|Weißer Hai|Tigerhai|Hammerhai
Woraus besteht das Horn eines Nashorns?|Keratin|Knochen|Elfenbein|Kalk
Wie viele Zähne hat ein vollständiges Erwachsenengebiss mit Weisheitszähnen?|32|28|30|36`},
{n:'Film & Musik',c:'#7b2fa8',k:`Wie heißt der Schneemann in „Die Eiskönigin“?|Olaf|Sven|Kristoff|Hans
Welche Farbe hat ein Schlumpf?|Blau|Grün|Rot|Gelb
Wo wohnt SpongeBob?|In einer Ananas|In einem Schuh|In einem Baum|In einer Burg
Welches Tier ist Nemo?|Clownfisch|Hai|Delfin|Krake
Wie viele Saiten hat eine normale Gitarre?|6|4|8|10
Wie heißt der beste Freund der Biene Maja?|Willi|Flip|Wickie|Paulchen
Wer wohnt in der Villa Kunterbunt?|Pippi Langstrumpf|Heidi|Bibi Blocksberg|Conni
Wie heißt der Cowboy in „Toy Story“?|Woody|Buzz|Rex|Andy
Auf welchem Instrument gibt es schwarze und weiße Tasten?|Klavier|Geige|Trommel|Flöte
Auf welche Schule geht Harry Potter?|Hogwarts|Narnia|Mittelerde|Schloss Einstein
Was für ein Tier ist Benjamin Blümchen?|Elefant|Nilpferd|Bär|Löwe
Wie heißt der König der Löwen am Ende des Films?|Simba|Scar|Pumbaa|Timon
Welche Farbe haben die Minions?|Gelb|Rot|Lila|Grün
Welche Farbe hat der Oger Shrek?|Grün|Blau|Orange|Braun`,e:`Wer spielte Jack in „Titanic“?|Leonardo DiCaprio|Brad Pitt|Matt Damon|Johnny Depp
Aus welchem Land stammt ABBA?|Schweden|Norwegen|Dänemark|Finnland
Wie heißt Aschenbrödels Pferd in „Drei Haselnüsse für Aschenbrödel“?|Nikolaus|Rosalie|Kasperle|Fury
Wer komponierte „Die Zauberflöte“?|Mozart|Beethoven|Bach|Haydn
Wer führte bei „Jurassic Park“ Regie?|Steven Spielberg|George Lucas|James Cameron|Ridley Scott
Wie hieß der Sänger von Queen?|Freddie Mercury|Brian May|David Bowie|Roger Daltrey
In welcher Stadt spielt „Kevin – Allein zu Haus“ überwiegend?|Im Raum Chicago|New York|Boston|Los Angeles
Mit welchem Lied gewann Nicole 1982 den Grand Prix?|Ein bisschen Frieden|99 Luftballons|Satellite|Wunder gibt es immer wieder
Wer sang „Atemlos durch die Nacht“?|Helene Fischer|Andrea Berg|Beatrice Egli|Vanessa Mai
Wer sang „99 Luftballons“?|Nena|Falco|Ideal|Nicole
Wie heißt der Butler von Batman?|Alfred|James|Jarvis|Edward
Welcher Film gewann 1998 elf Oscars?|Titanic|Braveheart|Gladiator|Forrest Gump
Wie heißt Forrest Gumps Jugendliebe?|Jenny|Mary|Sally|Kate
Wer sang „Thriller“?|Michael Jackson|Prince|Stevie Wonder|Lionel Richie
In welcher Stadt starteten die Beatles ihre Karriere?|Liverpool|London|Manchester|Birmingham
Wie viele Sinfonien vollendete Beethoven?|9|5|7|41
Wer spielte als Erster James Bond im Kino?|Sean Connery|Roger Moore|George Lazenby|Timothy Dalton
Welcher Komponist schrieb „Der Nussknacker“?|Tschaikowsky|Strauss|Verdi|Chopin
In welcher Serie ist „Winter is coming“ ein Leitspruch?|Game of Thrones|Vikings|The Witcher|Outlander
Wie heißt der Kapitän der „Black Pearl“?|Jack Sparrow|Hook|Ahab|Nemo`},
{n:'Sport & Spiele',c:'#c94a00',k:`Wie viele Spieler einer Fußballmannschaft stehen auf dem Feld?|11|9|7|15
Welche Farbe hat die Karte beim Platzverweis?|Rot|Gelb|Blau|Grün
Womit schlägt man beim Tennis den Ball?|Schläger|Stock|Hand|Fuß
Wie viele Augen kann ein normaler Würfel höchstens zeigen?|6|5|8|10
Welche Figur ist beim Schach die wichtigste?|König|Turm|Bauer|Springer
Bei welchem Sport rutscht man auf zwei Brettern den Berg hinunter?|Skifahren|Rodeln|Eislaufen|Klettern
Wer darf beim Fußball im Strafraum den Ball in die Hand nehmen?|Torwart|Stürmer|Kapitän|Trainer
Wie viele Ringe hat das Olympia-Zeichen?|5|3|4|7
Welche Medaille bekommt der Zweite?|Silber|Gold|Bronze|Holz
Was sagt man bei UNO, wenn man nur noch eine Karte hat?|UNO|Stopp|Mau|Fertig
Bei welchem Sport wirft man den Ball in einen Korb?|Basketball|Handball|Volleyball|Hockey
Wie viele Figuren hat jeder bei „Mensch ärgere Dich nicht“?|4|2|6|8
Wie heißt der rote Klempner mit Schnurrbart bei Nintendo?|Mario|Luigi|Sonic|Link
Wie lange dauert ein Fußballspiel der Profis ohne Nachspielzeit?|90 Minuten|60 Minuten|45 Minuten|120 Minuten`,e:`Wer schoss 2014 das Siegtor im WM-Finale für Deutschland?|Mario Götze|Thomas Müller|André Schürrle|Miroslav Klose
Wie viele Punkte bringt ein Touchdown ohne Zusatzversuch?|6|7|3|5
Wie lang ist ein Marathon?|42,195 km|40 km|41,5 km|45 km
In welchem Jahr gab es das „Wunder von Bern“?|1954|1950|1958|1966
Wie viele Felder hat ein Schachbrett?|64|48|81|100
Wie viele Spieler hat eine Handballmannschaft auf dem Feld, mit Torwart?|7|6|8|9
Wie viele Formel-1-Titel gewann Michael Schumacher?|7|5|6|8
Wo fanden 1972 die Olympischen Sommerspiele statt?|München|Berlin|Montreal|Rom
Wie viele Karten hat ein Skatblatt?|32|36|52|24
Welche Straße ist beim klassischen deutschen Monopoly die teuerste?|Schlossallee|Parkstraße|Goethestraße|Hauptstraße
Welches Grand-Slam-Turnier wird auf Rasen gespielt?|Wimbledon|US Open|French Open|Australian Open
Wie viele Löcher hat eine volle Golfrunde?|18|9|12|21
Aus welchen Disziplinen besteht Biathlon?|Langlauf und Schießen|Springen und Langlauf|Abfahrt und Slalom|Rodeln und Schießen
Was ist beim Bowling ein Strike?|Alle Pins im ersten Wurf|Alle Pins in zwei Würfen|Kein Pin|Ball in der Rinne
Wie hoch hängt der Basketballkorb?|3,05 m|2,75 m|3,50 m|2,43 m
Wie viele Spieler einer Eishockeymannschaft sind normal auf dem Eis, mit Torwart?|6|5|7|8
Bei welchem Radrennen wird das Gelbe Trikot getragen?|Tour de France|Giro d’Italia|Vuelta|Paris–Roubaix
Wie jung war Boris Becker bei seinem ersten Wimbledonsieg?|17|16|19|21
Welche Startzahl hat man beim Darts normalerweise pro Leg?|501|180|301|1001
Wo steht der Betzenberg, ein bekannter Fußballstandort?|Kaiserslautern|Mainz|Freiburg|Saarbrücken`},
{n:'Allgemeinwissen',c:'#47525e',k:`Wie viele Minuten hat eine Stunde?|60|100|30|24
Welcher Planet ist unser Zuhause?|Erde|Mars|Venus|Jupiter
Welche Farbe entsteht aus Blau und Gelb?|Grün|Lila|Orange|Braun
Was ist gefrorenes Wasser?|Eis|Dampf|Nebel|Sand
Wie viele Tage hat ein normales Jahr?|365|360|300|400
Wie viele Buchstaben hat das Alphabet ohne Umlaute und ß?|26|24|28|30
Wie viel ist 7 mal 8?|56|54|48|63
Womit misst man die Temperatur?|Thermometer|Lineal|Waage|Kompass
Wohin zeigt die Kompassnadel?|Nach Norden|Nach oben|Zur Sonne|Zum Mond
Wie viele Ecken hat ein Dreieck?|3|4|5|6
Was dreht sich um die Erde?|Der Mond|Die Sonne|Der Mars|Der Saturn
Wie nennt man jemanden, der ins Weltall fliegt?|Astronaut|Kapitän|Taucher|Lokführer
Welches Organ pumpt das Blut durch den Körper?|Herz|Magen|Lunge|Gehirn
Wie viele Räder hat ein Dreirad?|3|2|4|5`,e:`Welches chemische Zeichen hat Gold?|Au|Ag|Go|Gd
In welchem Jahr fiel die Berliner Mauer?|1989|1987|1990|1991
Wer war 1969 der erste Mensch auf dem Mond?|Neil Armstrong|Buzz Aldrin|Juri Gagarin|Michael Collins
Welcher Planet ist der größte im Sonnensystem?|Jupiter|Saturn|Neptun|Uranus
Was bedeutet das E in E = mc²?|Energie|Elektron|Erde|Einstein
Wer malte die Mona Lisa?|Leonardo da Vinci|Michelangelo|Raffael|Rembrandt
In welcher Einheit misst man elektrischen Widerstand?|Ohm|Volt|Ampere|Watt
Wer war der erste Bundeskanzler der Bundesrepublik?|Konrad Adenauer|Ludwig Erhard|Willy Brandt|Theodor Heuss
Wie viele Bits hat ein Byte?|8|4|10|16
Welche Zahl ist die römische XC?|90|110|60|40
Wer schrieb „Faust“?|Goethe|Schiller|Lessing|Heine
In welchem Jahr erreichte Kolumbus erstmals Amerika?|1492|1429|1519|1592
Wer entdeckte 1895 die nach ihm benannten Strahlen in Würzburg?|Röntgen|Hertz|Planck|Bunsen
Woraus besteht Bronze hauptsächlich?|Kupfer und Zinn|Kupfer und Zink|Eisen und Zinn|Blei und Silber
Wofür steht „www“?|World Wide Web|World Web Window|Wide World Wire|Web World Wide
Seit wann gibt es Euro-Bargeld in Deutschland?|2002|1999|2000|2004
Wer entwickelte 1886 den Patent-Motorwagen?|Carl Benz|Rudolf Diesel|Henry Ford|Ferdinand Porsche
Welches Metall ist bei Raumtemperatur flüssig?|Quecksilber|Blei|Aluminium|Zinn
Welche ist die kleinste Primzahl?|2|0|1|3
Wer entdeckte 1928 das Penicillin?|Alexander Fleming|Robert Koch|Louis Pasteur|Marie Curie`},
{n:'Weihnacht & Essen',c:'#b3286f',k:`Welche Farbe hat die Nase von Rentier Rudolph?|Rot|Grün|Schwarz|Blau
Wie viele Kerzen hat ein klassischer Adventskranz?|4|3|5|12
Wie viele Türchen hat ein üblicher Adventskalender?|24|12|30|10
Womit fährt der Weihnachtsmann?|Schlitten|Fahrrad|Traktor|U-Boot
Woraus macht man Pommes?|Kartoffeln|Karotten|Äpfel|Mais
Wann stellen Kinder die Stiefel für den Nikolaus raus?|5. Dezember abends|24. Dezember abends|1. Dezember abends|31. Dezember abends
Was bekommt der Schneemann oft als Nase?|Karotte|Banane|Gurke|Apfel
In welchem Ort wurde Jesus nach der Bibel geboren?|Bethlehem|Rom|Paris|Athen
Welches Haus knabbern Hänsel und Gretel an?|Lebkuchenhaus|Eishaus|Käsehaus|Strohhaus
Wer bringt an Heiligabend in Bayern oft die Geschenke?|Das Christkind|Der Osterhase|Die Zahnfee|Der Sandmann
Woraus wird Käse gemacht?|Milch|Mehl|Eiern|Honig
Welche Frucht ist gelb und krumm?|Banane|Kirsche|Traube|Pflaume
Was steckt man oben auf den Weihnachtsbaum?|Einen Stern|Einen Schuh|Einen Ball|Einen Löffel
Wie viele Heilige Könige kennt man?|3|2|4|7`,e:`Für welches Gebäck ist Dresden berühmt?|Christstollen|Lebkuchen|Spekulatius|Printen
Für welches Weihnachtsgebäck ist Nürnberg bekannt?|Lebkuchen|Stollen|Printen|Spritzgebäck
Was brachten die Heiligen Drei Könige neben Gold und Weihrauch?|Myrrhe|Zimt|Safran|Silber
In welchem Land wurde „Stille Nacht“ zum ersten Mal gesungen?|Österreich|Deutschland|Schweiz|Italien
Woraus wird Marzipan hauptsächlich gemacht?|Mandeln und Zucker|Haselnüssen und Honig|Kokos und Zucker|Walnüssen und Milch
Welches Land schenkt London jedes Jahr den Baum am Trafalgar Square?|Norwegen|Schweden|Kanada|Finnland
Welches Gewürz ist das teuerste der Welt?|Safran|Vanille|Kardamom|Zimt
Aus welcher Pflanze gewinnt man Tequila?|Agave|Kaktusfeige|Zuckerrohr|Mais
Was ist die Hauptzutat von Guacamole?|Avocado|Gurke|Erbsen|Paprika
Wer schrieb „Eine Weihnachtsgeschichte“ mit Ebenezer Scrooge?|Charles Dickens|Oscar Wilde|Mark Twain|Jane Austen
Woraus wird Tofu hergestellt?|Sojabohnen|Reis|Kichererbsen|Weizen
Was heißt „Frohe Weihnachten“ auf Spanisch?|Feliz Navidad|Buon Natale|Joyeux Noël|God Jul
Wann feiert man die Heiligen Drei Könige?|6. Januar|2. Januar|10. Januar|26. Dezember
Welcher Käse gehört traditionell in griechischen Bauernsalat?|Feta|Mozzarella|Gouda|Brie
Aus welchem Fleisch ist ein original Wiener Schnitzel?|Kalb|Schwein|Pute|Lamm
Welches Gebäck kommt traditionell aus Aachen?|Printen|Stollen|Magenbrot|Vanillekipferl
Welcher Alkohol gehört klassisch in die Feuerzangenbowle?|Rum|Wodka|Gin|Tequila
Wie heißen die Tage zwischen Weihnachten und Dreikönig im Volksmund?|Raunächte|Hundstage|Eisheilige|Schafskälte
Welche Nudelform heißt übersetzt „Schmetterlinge“?|Farfalle|Penne|Fusilli|Orecchiette
Was gibt Pesto alla genovese seine grüne Farbe?|Basilikum|Petersilie|Spinat|Rucola`}];
const EST=`Wie viele Knochen hat ein erwachsener Mensch?|206|Knochen
Wie hoch ist der Eiffelturm mit Antennen?|330|Meter
Wie viele Stufen hat der Turm des Ulmer Münsters?|768|Stufen
Wie hoch ist die Zugspitze?|2962|Meter
Wie viele Minuten hat ein ganzer Tag?|1440|Minuten
In welchem Jahr sank die Titanic?|1912|
Wie viele Tasten hat ein normales Klavier?|88|Tasten
Wie lang ist der Rhein ungefähr?|1230|Kilometer
Wie viele Landkreise gibt es in Bayern?|71|Landkreise
Wie hoch ist der Mount Everest?|8849|Meter
Wie viele Tage braucht der Mars für eine Runde um die Sonne?|687|Tage
In welchem Jahr wurde die Glühbirne von Edison patentiert?|1880|
Wie viele Punkte sind zusammen auf allen Seiten eines Würfels?|21|Punkte
Wie lang ist die Chinesische Mauer nach amtlicher Messung aller Teile?|21196|Kilometer
Wie weit ist der Mond im Schnitt von der Erde entfernt?|384400|Kilometer
Wie viele Sekunden hat eine Stunde?|3600|Sekunden
Wie viele Steine hat ein klassisches Domino (Doppel-Sechs)?|28|Steine
Wie hoch ist der Berliner Fernsehturm?|368|Meter
Wie viele Tage ist eine Elefantenkuh ungefähr trächtig?|660|Tage
In welchem Jahr kam das erste iPhone auf den Markt?|2007|`.split('\n').map(l=>l.split('|'));
