{const N=(n,k,e)=>{const i=CATS.findIndex(c=>c.n==n);if(i<0)throw Error('Kategorie '+n);const all=new Set(CATS.flatMap(c=>(c.k+'\n'+c.e).split('\n').map(q=>q.split('|')[0]))),neu=t=>t.split('\n').filter(l=>l&&!all.has(l.split('|')[0])).join('\n');ADD(i,neu(k),neu(e))};
N('Welt & Länder',`
In welchem Land steht die Chinesische Mauer?|China|Japan|Indien|Mexiko ~ В какой стране стоит Великая Китайская стена?|Китай|Япония|Индия|Мексика
Welche Stadt ist für ihre Gondeln berühmt?|Venedig|Berlin|Oslo|Madrid ~ Какой город славится гондолами?|Венеция|Берлин|Осло|Мадрид
In welchem dieser Länder leben Eisbären?|Kanada|Spanien|Ägypten|Brasilien ~ В какой из этих стран живут белые медведи?|Канада|Испания|Египет|Бразилия`,`
Wie heißt die Hauptstadt von Kanada?|Ottawa|Toronto|Montreal|Vancouver ~ Как называется столица Канады?|Оттава|Торонто|Монреаль|Ванкувер
Durch welche Stadt fließt die Themse?|London|Paris|Dublin|Brüssel ~ Через какой город течёт Темза?|Лондон|Париж|Дублин|Брюссель
Welches Land hat die meisten Einwohner in Afrika?|Nigeria|Ägypten|Südafrika|Kenia ~ В какой стране Африки больше всего жителей?|Нигерия|Египет|ЮАР|Кения
Wie heißt die Hauptstadt von Portugal?|Lissabon|Porto|Faro|Sevilla ~ Как называется столица Португалии?|Лиссабон|Порту|Фару|Севилья
Welcher See ist der tiefste der Welt?|Baikalsee|Bodensee|Victoriasee|Gardasee ~ Какое озеро самое глубокое в мире?|Байкал|Боденское|Виктория|Гарда`);
N('Tiere & Natur',`
Wie heißt das Baby vom Schaf?|Lamm|Kalb|Fohlen|Küken ~ Как называется детёныш овцы?|Ягнёнок|Телёнок|Жеребёнок|Цыплёнок
Welches Tier hat einen langen Rüssel?|Elefant|Giraffe|Zebra|Löwe ~ У кого длинный хобот?|У слона|У жирафа|У зебры|У льва
Welcher Vogel kann nicht fliegen?|Pinguin|Amsel|Adler|Taube ~ Какая птица не умеет летать?|Пингвин|Дрозд|Орёл|Голубь
Was machen Bienen?|Honig|Milch|Käse|Seide ~ Что делают пчёлы?|Мёд|Молоко|Сыр|Шёлк`,`
Welches Landtier ist am schnellsten?|Gepard|Löwe|Pferd|Windhund ~ Какое наземное животное самое быстрое?|Гепард|Лев|Лошадь|Борзая
Wie nennt man eine Gruppe von Wölfen?|Rudel|Herde|Schwarm|Schar ~ Как называется группа волков?|Стая|Стадо|Рой|Табун
Welcher Baum verliert im Herbst seine Nadeln?|Lärche|Fichte|Tanne|Kiefer ~ Какое хвойное дерево сбрасывает иголки осенью?|Лиственница|Ель|Пихта|Сосна
Welches Säugetier legt Eier?|Schnabeltier|Fledermaus|Delfin|Igel ~ Какое млекопитающее откладывает яйца?|Утконос|Летучая мышь|Дельфин|Ёж
Wie lange ist eine Elefantenkuh ungefähr trächtig?|22 Monate|9 Monate|12 Monate|6 Monate ~ Сколько длится беременность слонихи?|22 месяца|9 месяцев|12 месяцев|6 месяцев`);
N('Film & Musik',`
Welches Tier ist Paulchen Panther?|Panther|Löwe|Fuchs|Bär ~ Какое животное розовое в известном мультфильме?|Пантера|Лев|Лиса|Медведь
Wie heißt der Freund von Wickie, der starke Mann?|Tjure|Halvar|Olaf|Asterix ~ Как зовут силача в мультике о викинге Вики?|Тьюре|Хальвар|Олаф|Астерикс`,`
Wer sang „Purple Rain“?|Prince|Michael Jackson|David Bowie|Sting ~ Кто пел «Purple Rain»?|Принс|Майкл Джексон|Дэвид Боуи|Стинг
Welche Band sang „Yellow Submarine“?|The Beatles|Rolling Stones|Pink Floyd|The Who ~ Какая группа пела «Yellow Submarine»?|The Beatles|Rolling Stones|Pink Floyd|The Who
Aus welchem Land kommt die Band a-ha?|Norwegen|Schweden|Dänemark|Island ~ Из какой страны группа a-ha?|Норвегия|Швеция|Дания|Исландия`);
N('Sport & Spiele',`
Womit spielt man Eishockey?|Puck|Ball|Ring|Frisbee ~ Чем играют в хоккей?|Шайбой|Мячом|Кольцом|Фрисби
Wie viele Farben hat ein klassisches UNO-Spiel?|4|3|5|6 ~ Сколько цветов в игре UNO?
Welche Figur zieht beim Schach im L?|Springer|Turm|Läufer|Dame ~ Какая шахматная фигура ходит буквой «Г»?|Конь|Ладья|Слон|Ферзь`,`
Wie viele Spieler hat eine Handballmannschaft auf dem Feld?|7|6|5|11 ~ Сколько игроков гандбольной команды на поле?
Wie oft wurde Boris Becker Wimbledonsieger?|3-mal|1-mal|5-mal|7-mal ~ Сколько раз Борис Беккер выиграл Уимблдон?|3 раза|1 раз|5 раз|7 раз
In welcher Sportart gibt es einen „Strike“ mit zehn Pins?|Bowling|Curling|Billard|Darts ~ В каком спорте «страйк» — это десять кеглей?|Боулинг|Кёрлинг|Бильярд|Дартс
Wie viele Punkte bringt das Bullseye in der Mitte beim Darts?|50|25|60|100 ~ Сколько очков даёт центр мишени в дартсе?`);
N('Allgemeinwissen',`
Wie viele Stunden hat ein Tag?|24|12|20|30 ~ Сколько часов в сутках?
Welche Farbe entsteht aus Blau und Gelb?|Grün|Lila|Orange|Braun ~ Какой цвет получится из синего и жёлтого?|Зелёный|Фиолетовый|Оранжевый|Коричневый
Wie viele Tage hat eine Woche?|7|5|6|8 ~ Сколько дней в неделе?
Welche Jahreszeit kommt nach dem Winter?|Frühling|Sommer|Herbst|Advent ~ Какое время года после зимы?|Весна|Лето|Осень|Адвент`,`
Wer malte die Mona Lisa?|Leonardo da Vinci|Picasso|Van Gogh|Michelangelo ~ Кто написал «Мону Лизу»?|Леонардо да Винчи|Пикассо|Ван Гог|Микеланджело
Wie viele Bundesländer hat Deutschland?|16|14|15|18 ~ Сколько федеральных земель в Германии?
Welche Währung hat Japan?|Yen|Won|Yuan|Dollar ~ Какая валюта в Японии?|Иена|Вона|Юань|Доллар
Bei wie viel Grad Celsius kocht Wasser auf Meereshöhe?|100|90|80|120 ~ При скольких градусах кипит вода на уровне моря?
Wie viele Minuten hat ein ganzer Tag?|1440|1240|1600|2400 ~ Сколько минут в сутках?`);
N('Weihnachten & Essen',`
Wer zieht den Schlitten vom Weihnachtsmann?|Rentiere|Pferde|Hunde|Elche ~ Кто везёт сани Санты?|Олени|Лошади|Собаки|Лоси
Wie viele Kerzen hat ein Adventskranz?|4|3|5|24 ~ Сколько свечей на адвентском венке?
Wie viele Türchen hat ein Adventskalender meistens?|24|12|31|7 ~ Сколько окошек в адвент-календаре?`,`
Wer bringt in Italien am 6. Januar Geschenke?|Die Hexe Befana|Der Osterhase|Väterchen Frost|Knecht Ruprecht ~ Кто приносит подарки в Италии 6 января?|Ведьма Бефана|Пасхальный заяц|Дед Мороз|Кнехт Рупрехт
Wer begleitet Väterchen Frost?|Snegurotschka|Frau Holle|Babuschka|Das Christkind ~ Кто приходит с Дедом Морозом?|Снегурочка|Госпожа Метелица|Бабушка|Младенец Христос
Wo erklang „Stille Nacht“ 1818 zum ersten Mal?|Oberndorf bei Salzburg|München|Wien|Innsbruck ~ Где впервые прозвучала «Тихая ночь» в 1818 году?|Оберндорф под Зальцбургом|Мюнхен|Вена|Инсбрук
Welche Stadt ist für ihren Christkindlesmarkt berühmt?|Nürnberg|Bremen|Kiel|Kassel ~ Какой город знаменит рынком Christkindlesmarkt?|Нюрнберг|Бремен|Киль|Кассель`);
N('Football',`
Wo rennt man beim Football hin, um Punkte zu machen?|In die Endzone|Ins Tor|In den Korb|Zur Bank ~ Куда бегут в американском футболе за очками?|В зачётную зону|В ворота|В корзину|К скамейке`,`
Wie viele Spieler pro Team stehen beim Football auf dem Feld?|11|9|10|12 ~ Сколько игроков команды на поле в американском футболе?
Wie viele Teams spielen in der NFL?|32|30|28|36 ~ Сколько команд в НФЛ?
Wie viele Super Bowls gewann Tom Brady?|7|5|6|4 ~ Сколько Супербоулов выиграл Том Брэди?
Wie viele Yards braucht man für ein neues First Down?|10|5|15|20 ~ Сколько ярдов нужно для нового первого дауна?`);
N('Fußball',`
Welche Karte bekommt man als Verwarnung?|Gelb|Rot|Blau|Grün ~ Какую карточку дают как предупреждение?|Жёлтую|Красную|Синюю|Зелёную
Wie lange dauert eine Halbzeit?|45 Minuten|30 Minuten|60 Minuten|20 Minuten ~ Сколько длится тайм?|45 минут|30 минут|60 минут|20 минут`,`
Wer schoss das Siegtor im WM-Finale 2014?|Mario Götze|Thomas Müller|Miroslav Klose|Toni Kroos ~ Кто забил победный гол в финале ЧМ-2014?|Марио Гётце|Томас Мюллер|Мирослав Клозе|Тони Кроос
Wer wurde 2022 Fußball-Weltmeister?|Argentinien|Frankreich|Kroatien|Marokko ~ Кто стал чемпионом мира по футболу в 2022 году?|Аргентина|Франция|Хорватия|Марокко
Welcher Verein wurde 2024 ungeschlagen Deutscher Meister?|Bayer Leverkusen|Bayern München|Borussia Dortmund|RB Leipzig ~ Какой клуб стал чемпионом Германии 2024 без поражений?|Байер Леверкузен|Бавария|Боруссия Дортмунд|РБ Лейпциг`);
N('Autos & Technik',`
Wie viele Räder hat ein normales Auto?|4|3|6|8 ~ Сколько колёс у обычной машины?
Bei welcher Ampelfarbe darf man fahren?|Grün|Rot|Gelb|Blau ~ На какой свет можно ехать?|На зелёный|На красный|На жёлтый|На синий`,`
In welcher Stadt sitzt Porsche?|Stuttgart|München|Ingolstadt|Köln ~ В каком городе находится Porsche?|Штутгарт|Мюнхен|Ингольштадт|Кёльн
Wer meldete 1886 das Patent für den Motorwagen an?|Carl Benz|Henry Ford|Rudolf Diesel|Ferdinand Porsche ~ Кто в 1886 году запатентовал автомобиль?|Карл Бенц|Генри Форд|Рудольф Дизель|Фердинанд Порше
In welcher Einheit misst man das Drehmoment?|Newtonmeter|Kilowatt|Bar|Volt ~ В чём измеряют крутящий момент?|В ньютон-метрах|В киловаттах|В барах|В вольтах`);
N('Geschichte',`
Wer lebte in einer Burg und trug eine Rüstung?|Ritter|Pirat|Cowboy|Astronaut ~ Кто жил в замке и носил доспехи?|Рыцарь|Пират|Ковбой|Космонавт`,`
In welchem Jahr fiel die Berliner Mauer?|1989|1987|1991|1985 ~ В каком году пала Берлинская стена?
Wer war der erste Bundeskanzler?|Konrad Adenauer|Ludwig Erhard|Willy Brandt|Helmut Schmidt ~ Кто был первым канцлером ФРГ?|Конрад Аденауэр|Людвиг Эрхард|Вилли Брандт|Гельмут Шмидт
In welchem Jahr sank die Titanic?|1912|1905|1918|1923 ~ В каком году затонул «Титаник»?
Wer entdeckte 1492 Amerika für Europa?|Christoph Kolumbus|Vasco da Gama|James Cook|Marco Polo ~ Кто в 1492 году открыл Америку?|Христофор Колумб|Васко да Гама|Джеймс Кук|Марко Поло`);
N('Mensch & Kurioses',`
Wie viele Finger hat ein Mensch normalerweise?|10|8|12|20 ~ Сколько пальцев на руках у человека?
Womit riechen wir?|Mit der Nase|Mit den Ohren|Mit den Händen|Mit den Haaren ~ Чем мы чувствуем запах?|Носом|Ушами|Руками|Волосами`,`
Welches ist das größte Organ des Menschen?|Haut|Leber|Lunge|Darm ~ Какой орган человека самый большой?|Кожа|Печень|Лёгкие|Кишечник
Wo sitzt der kleinste Knochen des Menschen?|Im Ohr|In der Nase|Im Finger|Im Fuß ~ Где находится самая маленькая кость?|В ухе|В носу|В пальце|В стопе
Welche Blutgruppe gilt als Universalspender?|0 negativ|AB positiv|A positiv|B negativ ~ Какая группа крови подходит почти всем?|0 отрицательная|AB положительная|A положительная|B отрицательная`);
N('Weltraum','',`
Welcher Planet ist der größte im Sonnensystem?|Jupiter|Saturn|Neptun|Erde ~ Какая планета самая большая в Солнечной системе?|Юпитер|Сатурн|Нептун|Земля
Wie viele Planeten hat unser Sonnensystem?|8|7|9|10 ~ Сколько планет в Солнечной системе?`);
N('Essen & Trinken',`
Woraus macht man Pommes?|Kartoffeln|Karotten|Äpfel|Reis ~ Из чего делают картошку фри?|Из картофеля|Из моркови|Из яблок|Из риса
Welche Frucht ist gelb und krumm?|Banane|Erdbeere|Traube|Kiwi ~ Какой фрукт жёлтый и изогнутый?|Банан|Клубника|Виноград|Киви`,`
Aus welchem Gemüse wird Borschtsch rot?|Rote Bete|Tomate|Paprika|Radieschen ~ От какого овоща борщ красный?|От свёклы|От помидора|От перца|От редиса
Aus welchem Land kommt Feta?|Griechenland|Italien|Türkei|Frankreich ~ Откуда родом фета?|Из Греции|Из Италии|Из Турции|Из Франции
Woraus wird Tofu gemacht?|Sojabohnen|Reis|Milch|Weizen ~ Из чего делают тофу?|Из соевых бобов|Из риса|Из молока|Из пшеницы
Was ist die Hauptzutat von Guacamole?|Avocado|Gurke|Erbsen|Spinat ~ Из чего делают гуакамоле?|Из авокадо|Из огурца|Из гороха|Из шпината`);
N('Deutschland & Bayern','',`
Wie heißt der höchste Berg Deutschlands?|Zugspitze|Watzmann|Brocken|Feldberg ~ Какая гора самая высокая в Германии?|Цугшпитце|Вацман|Броккен|Фельдберг
Welcher Fluss fließt durch München?|Isar|Donau|Main|Inn ~ Какая река течёт через Мюнхен?|Изар|Дунай|Майн|Инн
Für welchen Fisch ist der Aischgrund berühmt?|Karpfen|Lachs|Hering|Aal ~ Какой рыбой славится долина реки Айш?|Карпом|Лососем|Сельдью|Угрём
Welcher König ließ Neuschwanstein bauen?|Ludwig II.|Max I. Joseph|Otto I.|Wilhelm II. ~ Какой король построил Нойшванштайн?|Людвиг II|Макс I Иосиф|Оттон I|Вильгельм II`);
N('Russische Kultur','',`
Welches Getränk wird aus Brot gebraut?|Kwas|Kefir|Kompott|Kissel ~ Какой напиток делают из хлеба?|Квас|Кефир|Компот|Кисель
Womit heizt man traditionell das Teewasser?|Samowar|Balalaika|Kosakenofen|Datscha ~ В чём по традиции кипятят воду для чая?|В самоваре|В балалайке|В казане|На даче
Wie heißen die ineinander steckenden Holzpuppen?|Matrjoschka|Babuschka-Ei|Troika|Uschanka ~ Как называются куклы, вложенные друг в друга?|Матрёшка|Писанка|Тройка|Ушанка
An welchem Fluss zogen die berühmten Treidler die Schiffe?|Wolga|Don|Newa|Lena ~ На какой реке жили знаменитые бурлаки?|На Волге|На Дону|На Неве|На Лене`);
N('Winter & Schnee',`
Woraus baut man ein Iglu?|Schnee|Holz|Sand|Stein ~ Из чего строят иглу?|Из снега|Из дерева|Из песка|Из камня
Welche Nase hat ein Schneemann meistens?|Karotte|Kartoffel|Knopf|Zapfen ~ Какой нос у снеговика?|Морковка|Картошка|Пуговица|Шишка`,`
Wie viele Ecken hat eine Schneeflocke normalerweise?|6|5|8|4 ~ Сколько лучей у снежинки?
In welcher Stadt findet das Neujahrsspringen statt?|Garmisch-Partenkirchen|Oberstdorf|Innsbruck|Bischofshofen ~ Где проходят новогодние прыжки с трамплина?|Гармиш-Партенкирхен|Оберстдорф|Инсбрук|Бишофсхофен`);
}
{const g=[['Zahnbürste','Зубная щётка'],['Schneebesen','Венчик'],['Büroklammer','Скрепка'],['Reißverschluss','Застёжка-молния'],['Korkenzieher','Штопор'],['Schere','Ножницы'],['Gießkanne','Лейка'],['Glühlampe','Лампочка'],['Tennisball','Теннисный мяч'],['Bleistift','Карандаш'],['Regenschirm','Зонт'],['Hammer','Молоток'],['Wäscheklammer','Прищепка'],['Reibe','Тёрка'],['Kamm','Расчёска'],['Sicherheitsnadel','Булавка'],['Nussknacker','Щелкунчик'],['Taschenrechner','Калькулятор'],['Schlüssel','Ключ'],['Toaster','Тостер'],['Maßband','Рулетка'],['Schraube','Винт'],['Besen','Метла'],['Spülbürste','Щётка для посуды']],w={Hammer:'Hammer (Werkzeug)',Reibe:'Küchenreibe',Toaster:'Toaster',Kamm:'Kamm',Schraube:'Schraube (Verbindungselement)'};
PIC.push({q:'Welcher Gegenstand ist das?',nah:1,l:g.map(x=>[x[0],w[x[0]]||x[0]])});RPICQ.push('Что это за предмет?');var RGEG=g}
