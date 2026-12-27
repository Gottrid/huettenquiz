{const M=(n,k,e)=>{const i=CATS.findIndex(c=>c.n==n);if(i<0)throw Error('Kategorie '+n);const all=new Set(CATS.flatMap(c=>(c.k+'\n'+c.e).split('\n').map(q=>q.split('|')[0]))),neu=t=>t.split('\n').filter(l=>l&&!all.has(l.split('|')[0])).join('\n');ADD(i,neu(k),neu(e))};
M('Allgemeinwissen',`
Welcher Tag kommt nach Freitag?|Samstag|Sonntag|Montag|Donnerstag ~ Какой день идёт после пятницы?|Суббота|Воскресенье|Понедельник|Четверг
Wie viele Minuten hat eine Stunde?|60|30|100|24 ~ Сколько минут в часе?`,`
Welches Gas atmen Pflanzen bei der Photosynthese ein?|Kohlendioxid|Sauerstoff|Stickstoff|Helium ~ Какой газ растения поглощают при фотосинтезе?|Углекислый газ|Кислород|Азот|Гелий
Wie viele Sterne hat die EU-Flagge?|12|15|27|10 ~ Сколько звёзд на флаге ЕС?
Welches Metall ist bei Zimmertemperatur flüssig?|Quecksilber|Blei|Zink|Zinn ~ Какой металл жидкий при комнатной температуре?|Ртуть|Свинец|Цинк|Олово`);
M('Welt & Länder',`
In welchem Land stehen die Pyramiden von Gizeh?|Ägypten|Mexiko|Indien|Griechenland ~ В какой стране стоят пирамиды Гизы?|Египет|Мексика|Индия|Греция`,`
Wie heißt die Hauptstadt von Ungarn?|Budapest|Bukarest|Prag|Belgrad ~ Как называется столица Венгрии?|Будапешт|Бухарест|Прага|Белград
Wie heißt die Hauptstadt von Neuseeland?|Wellington|Auckland|Christchurch|Hamilton ~ Как называется столица Новой Зеландии?|Веллингтон|Окленд|Крайстчерч|Гамильтон
Welche Meerenge trennt Europa und Afrika?|Straße von Gibraltar|Bosporus|Ärmelkanal|Beringstraße ~ Какой пролив разделяет Европу и Африку?|Гибралтарский|Босфор|Ла-Манш|Берингов
In welchem Land steht das Taj Mahal?|Indien|Pakistan|Iran|Nepal ~ В какой стране находится Тадж-Махал?|Индия|Пакистан|Иран|Непал`);
M('Tiere & Natur',`
Welches Tier macht „Muh“?|Kuh|Schaf|Ziege|Pferd ~ Кто говорит «му»?|Корова|Овца|Коза|Лошадь
Wo wohnt ein Vogel mit seinen Küken?|Im Nest|Im Aquarium|Im Iglu|In der Garage ~ Где живёт птица с птенцами?|В гнезде|В аквариуме|В иглу|В гараже`,`
Welches Tier kann im Stehen schlafen?|Pferd|Hund|Bär|Hase ~ Какое животное может спать стоя?|Лошадь|Собака|Медведь|Заяц
Wie viele Arme hat ein typischer Seestern?|5|6|8|4 ~ Сколько лучей у обычной морской звезды?
Welche Tiere schlafen kopfüber?|Fledermäuse|Eulen|Spechte|Krähen ~ Кто спит вниз головой?|Летучие мыши|Совы|Дятлы|Вороны`);
M('Essen & Trinken',`
Was streut man auf Pommes?|Salz|Zucker|Zimt|Kakao ~ Чем посыпают картошку фри?|Солью|Сахаром|Корицей|Какао`,`
Woraus wird Wein gemacht?|Trauben|Äpfeln|Hopfen|Gerste ~ Из чего делают вино?|Из винограда|Из яблок|Из хмеля|Из ячменя
Welcher Käse hat große Löcher?|Emmentaler|Feta|Camembert|Mozzarella ~ В каком сыре большие дырки?|Эмменталь|Фета|Камамбер|Моцарелла
Was ist Tiramisu typischerweise?|Ein Dessert mit Kaffee|Eine Nudelsuppe|Ein Fischgericht|Ein Brotaufstrich ~ Что такое тирамису?|Десерт с кофе|Суп с лапшой|Рыбное блюдо|Паста для бутербродов`);
M('Sport & Spiele',`
Welche Farbe hat die Medaille für den ersten Platz?|Gold|Silber|Bronze|Blau ~ Какая медаль за первое место?|Золотая|Серебряная|Бронзовая|Синяя`,`
Wie viele Augen hat ein normaler Spielwürfel insgesamt?|21|18|24|20 ~ Сколько всего точек на игральном кубике?
In welchem Sport gibt es Birdie und Eagle?|Golf|Tennis|Cricket|Polo ~ В каком спорте есть «бёрди» и «игл»?|Гольф|Теннис|Крикет|Поло
Wo findet das Tennisturnier Roland Garros statt?|Paris|London|New York|Melbourne ~ Где проходит турнир «Ролан Гаррос»?|Париж|Лондон|Нью-Йорк|Мельбурн`);
M('Fußball','',`
Welches Land gewann die EM 2004 überraschend?|Griechenland|Portugal|Tschechien|Dänemark ~ Кто неожиданно выиграл Евро-2004?|Греция|Португалия|Чехия|Дания
Wer war 2014 Bundestrainer beim WM-Sieg?|Joachim Löw|Jürgen Klinsmann|Rudi Völler|Hansi Flick ~ Кто тренировал Германию на победном ЧМ-2014?|Йоахим Лёв|Юрген Клинсманн|Руди Фёллер|Ханси Флик
Wie weit ist der Elfmeterpunkt vom Tor entfernt?|11 Meter|9 Meter|12 Meter|16 Meter ~ На каком расстоянии от ворот точка пенальти?|11 метров|9 метров|12 метров|16 метров`);
M('Football','',`
Wie viele Versuche hat die Offense für zehn Yards?|4|3|5|6 ~ Сколько попыток у нападения на десять ярдов?
Wie heißt das Team aus Green Bay?|Packers|Bears|Vikings|Lions ~ Как называется команда из Грин-Бэй?
Wie lang ist ein Football-Feld ohne Endzonen?|100 Yards|120 Yards|90 Yards|80 Yards ~ Какова длина поля без зачётных зон?|100 ярдов|120 ярдов|90 ярдов|80 ярдов`);
M('Geschichte','',`
In welchem Jahr begann der Erste Weltkrieg?|1914|1918|1912|1939 ~ В каком году началась Первая мировая война?
Welche Königin regierte Großbritannien von 1952 bis 2022?|Elisabeth II.|Victoria|Anne|Maria II. ~ Какая королева правила Великобританией с 1952 по 2022 год?|Елизавета II|Виктория|Анна|Мария II
In welchem Jahr löste sich die Sowjetunion auf?|1991|1989|1993|1985 ~ В каком году распался Советский Союз?`);
M('Kino & Filme',`
Welches Tier ist Paddington?|Bär|Hund|Hase|Igel ~ Какой зверь Паддингтон?|Медведь|Собака|Заяц|Ёж
Wie heißt der Löwe in „Der König der Löwen“, der König wird?|Simba|Scar|Timon|Balu ~ Как зовут львёнка, который стал королём?|Симба|Шрам|Тимон|Балу`,`
Welcher Schauspieler spielte Captain Jack Sparrow?|Johnny Depp|Orlando Bloom|Brad Pitt|Tom Cruise ~ Кто сыграл капитана Джека Воробья?|Джонни Депп|Орландо Блум|Брэд Питт|Том Круз
Wer spielt Ethan Hunt in „Mission: Impossible“?|Tom Cruise|Matt Damon|Daniel Craig|Keanu Reeves ~ Кто играет Итана Ханта в «Миссия невыполнима»?|Том Круз|Мэтт Дэймон|Дэниел Крэйг|Киану Ривз
Wer führte Regie bei „Jurassic Park“?|Steven Spielberg|George Lucas|James Cameron|Ridley Scott ~ Кто снял «Парк юрского периода»?|Стивен Спилберг|Джордж Лукас|Джеймс Кэмерон|Ридли Скотт`);
M('Musik & Stars','',`
Aus welchem Land kommt ABBA?|Schweden|Norwegen|Dänemark|Finnland ~ Из какой страны группа ABBA?|Швеция|Норвегия|Дания|Финляндия
Welche Band sang „Wind of Change“?|Scorpions|Bon Jovi|Europe|Toto ~ Какая группа пела «Wind of Change»?
Wer sang „Griechischer Wein“?|Udo Jürgens|Costa Cordalis|Roland Kaiser|Peter Maffay ~ Кто пел «Griechischer Wein»?|Удо Юргенс|Коста Кордалис|Роланд Кайзер|Петер Маффай`);
M('Autos & Technik','',`
Aus welchem Land kommt Volvo ursprünglich?|Schweden|Deutschland|Frankreich|Japan ~ Откуда родом Volvo?|Из Швеции|Из Германии|Из Франции|Из Японии
Welches Tier ziert das Ferrari-Logo?|Pferd|Stier|Löwe|Jaguar ~ Какое животное на эмблеме Ferrari?|Лошадь|Бык|Лев|Ягуар
Welches Tier ziert das Lamborghini-Logo?|Stier|Pferd|Adler|Skorpion ~ Какое животное на эмблеме Lamborghini?|Бык|Лошадь|Орёл|Скорпион`);
M('Deutschland & Bayern','',`
In welcher Stadt steht der Zwinger?|Dresden|Leipzig|Potsdam|Weimar ~ В каком городе находится Цвингер?|Дрезден|Лейпциг|Потсдам|Веймар
Welcher Fluss fließt durch Nürnberg?|Pegnitz|Isar|Lech|Altmühl ~ Какая река течёт через Нюрнберг?|Пегниц|Изар|Лех|Альтмюль
Welche Stadt ist durch ihre Speicherstadt am Hafen berühmt?|Hamburg|Bremen|Kiel|Rostock ~ Какой город славится кварталом складов у порта?|Гамбург|Бремен|Киль|Росток`);
M('Russische Kultur','',`
Wie heißt das berühmte Theater in Moskau für Oper und Ballett?|Bolschoi|Mariinski|Taganka|Lenkom ~ Как называется главный театр оперы и балета в Москве?|Большой|Мариинский|Таганка|Ленком
Welche Süßspeise aus Honigteigschichten ist typisch russisch?|Medowik|Baklava|Tiramisu|Donauwelle ~ Как называется торт из медовых коржей?|Медовик|Пахлава|Тирамису|Дунайские волны`);
M('Weihnachten & Essen',`
Was rufen viele an Silvester um Mitternacht?|Frohes neues Jahr|Gute Nacht|Guten Appetit|Helau ~ Что говорят в новогоднюю полночь?|С Новым годом|Спокойной ночи|Приятного аппетита|Привет`,`
In welcher Stadt steht der Weihnachtsbaum am Rockefeller Center?|New York|Chicago|London|Toronto ~ В каком городе стоит ёлка у Рокфеллер-центра?|Нью-Йорк|Чикаго|Лондон|Торонто
Was hängt man auf, um sich darunter zu küssen?|Mistelzweig|Tannenzapfen|Efeu|Lametta ~ Под чем целуются на Рождество?|Под омелой|Под шишкой|Под плющом|Под мишурой`);
M('Logik & Zahlen',`
Wie viel ist 3 mal 3?|9|6|12|8 ~ Сколько будет 3 умножить на 3?`,`
Was ist die nächste Primzahl nach 13?|17|15|19|16 ~ Какое простое число идёт после 13?
Wie viel ist 25 Prozent von 80?|20|25|16|24 ~ Сколько будет 25 процентов от 80?
Fünf Maschinen bauen in 5 Minuten 5 Teile. Wie lange brauchen 100 Maschinen für 100 Teile?|5 Minuten|100 Minuten|20 Minuten|1 Minute ~ Пять станков за 5 минут делают 5 деталей. За сколько 100 станков сделают 100?|5 минут|100 минут|20 минут|1 минута`);
}
