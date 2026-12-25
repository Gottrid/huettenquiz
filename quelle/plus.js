// Erweiterung: jede Zeile deutsch ~ russisch (ohne russische Antworten = Antworten bleiben gleich)
const ADD=(i,k,e)=>{for(const[l,t]of[['k',k],['e',e]]){if(!t)continue;const a=t.trim().split('\n').map(x=>x.split(' ~ '));CATS[i][l]=[CATS[i][l],...a.map(x=>x[0])].filter(Boolean).join('\n');RQ[i][l]=[RQ[i][l],...a.map(x=>x[1])].filter(Boolean).join('\n')}};
const NEU=(n,s,c,rn,rs,k,e)=>{CATS.push({n,s,c,k:'',e:''});RQ.push({n:rn,s:rs,k:'',e:''});ADD(CATS.length-1,k,e)};
NEU('Russische Kultur','Russisch','#a8324a','Русская культура','Культура',`
Wie heißt die russische Holzpuppe, in der immer kleinere Puppen stecken?|Matrjoschka|Babuschka|Balalaika|Samowar ~ Как называется деревянная кукла с куклами внутри?|Матрёшка|Бабушка|Балалайка|Самовар
Auf wessen Haus mit Hühnerbeinen trifft man im russischen Märchen?|Baba Jaga|Schneewittchen|Rapunzel|Frau Holle ~ Чья избушка стоит на курьих ножках?|Бабы-яги|Белоснежки|Рапунцель|Госпожи Метелицы
Wie heißt das russische Schneemädchen, das Väterchen Frost begleitet?|Snegurotschka|Aljonka|Mascha|Wassilissa ~ Как зовут внучку Деда Мороза?|Снегурочка|Алёнка|Маша|Василиса
Wen ärgert Mascha in der Trickserie ständig?|Den Bären|Den Hasen|Den Wolf|Den Fuchs ~ Кого Маша всё время достаёт в мультике?|Медведя|Зайца|Волка|Лису
Wer jagt in „Nu, pogodi!“ den Hasen?|Der Wolf|Der Bär|Der Fuchs|Die Katze ~ Кто гоняется за зайцем в «Ну, погоди!»?|Волк|Медведь|Лиса|Кот
Welche Farbe hat eine klassische Borschtsch-Suppe?|Rot|Grün|Gelb|Weiß ~ Какого цвета классический борщ?|Красный|Зелёный|Жёлтый|Белый
Was sind Pelmeni?|Gefüllte Teigtaschen|Kekse|Bonbons|Würstchen ~ Что такое пельмени?|Тесто с начинкой|Печенье|Конфеты|Сосиски
Was heißt „Spasibo“ auf Deutsch?|Danke|Bitte|Hallo|Tschüss ~ Как по-немецки «спасибо»?
Wer bringt in Russland zu Neujahr die Geschenke?|Väterchen Frost|Der Osterhase|Die Zahnfee|Der Sandmann ~ Кто приносит подарки на Новый год?|Дед Мороз|Пасхальный заяц|Зубная фея|Песочный человек
Was isst man an Masleniza besonders gern?|Dünne Pfannkuchen|Eis|Pommes|Lebkuchen ~ Что едят на Масленицу?|Блины|Мороженое|Картошку фри|Пряники`,`
Wer schrieb „Krieg und Frieden“?|Leo Tolstoi|Fjodor Dostojewski|Anton Tschechow|Alexander Puschkin ~ Кто написал «Войну и мир»?|Лев Толстой|Фёдор Достоевский|Антон Чехов|Александр Пушкин
Wer schrieb „Schuld und Sühne“?|Dostojewski|Tolstoi|Gogol|Bulgakow ~ Кто написал «Преступление и наказание»?|Достоевский|Толстой|Гоголь|Булгаков
Wie heißt das berühmte Museum in Sankt Petersburg?|Eremitage|Louvre|Prado|Uffizien ~ Как называется знаменитый музей в Санкт-Петербурге?|Эрмитаж|Лувр|Прадо|Уффици
Worin kocht man in Russland traditionell Teewasser?|Samowar|Wok|Tajine|Fondue-Topf ~ В чём по традиции кипятят воду для чая?|В самоваре|В воке|В таджине|В кастрюле для фондю
Wie viele Saiten hat eine Balalaika üblicherweise?|3|4|6|12 ~ Сколько струн обычно у балалайки?
Aus welchem Gemüse kommt die rote Farbe des Borschtsch?|Rote Bete|Tomate|Paprika|Radieschen ~ Какой овощ делает борщ красным?|Свёкла|Помидор|Перец|Редиска
Welcher Film läuft in vielen russischsprachigen Familien zu Silvester?|Ironie des Schicksals|Dinner for One|Titanic|Sissi ~ Какой фильм многие семьи смотрят под Новый год?|Ирония судьбы|Ужин на одного|Титаник|Сисси
Wer komponierte das Ballett „Schwanensee“?|Tschaikowsky|Rachmaninow|Strawinsky|Prokofjew ~ Кто написал балет «Лебединое озеро»?|Чайковский|Рахманинов|Стравинский|Прокофьев
Woraus wird Kwas traditionell hergestellt?|Brot|Trauben|Äpfeln|Honigmelone ~ Из чего по традиции делают квас?|Из хлеба|Из винограда|Из яблок|Из дыни
Wer schrieb „Eugen Onegin“?|Puschkin|Lermontow|Turgenew|Jessenin ~ Кто написал «Евгения Онегина»?|Пушкин|Лермонтов|Тургенев|Есенин
Wie viele Buchstaben hat das russische Alphabet?|33|26|30|36 ~ Сколько букв в русском алфавите?
Wie heißt die lange Bahnstrecke von Moskau nach Wladiwostok?|Transsibirische Eisenbahn|Orient-Express|Seidenbahn|Polarbahn ~ Как называется дорога от Москвы до Владивостока?|Транссибирская магистраль|Восточный экспресс|Шёлковая дорога|Полярная дорога
Was wird beim Salat „Schuba“ unter Roter Bete versteckt?|Hering|Huhn|Schinken|Käse ~ Что прячут под «шубой»?|Селёдку|Курицу|Ветчину|Сыр
Für welche kostbaren Eier wurde der Juwelier Fabergé berühmt?|Ostereier|Straußeneier|Schokoeier|Dinosauriereier ~ Какими яйцами прославился ювелир Фаберже?|Пасхальными|Страусиными|Шоколадными|Яйцами динозавров`);
NEU('Essen & Trinken','Essen','#d06a00','Еда и напитки','Еда',`
Aus welchem Tierprodukt macht man Rührei?|Eier|Milch|Honig|Fleisch ~ Из чего делают яичницу?|Из яиц|Из молока|Из мёда|Из мяса
Welche Farbe hat eine reife Erdbeere?|Rot|Blau|Grün|Schwarz ~ Какого цвета спелая клубника?|Красная|Синяя|Зелёная|Чёрная
Woraus macht man Ketchup?|Tomaten|Erdbeeren|Karotten|Kirschen ~ Из чего делают кетчуп?|Из помидоров|Из клубники|Из моркови|Из вишни
Was kommt in einen klassischen Kakao?|Milch|Cola|Essig|Orangensaft ~ Что добавляют в какао?|Молоко|Колу|Уксус|Апельсиновый сок
Welches Gemüse bringt einen beim Schneiden zum Weinen?|Zwiebel|Gurke|Karotte|Salat ~ От какого овоща плачут, когда его режут?|От лука|От огурца|От моркови|От салата
Woraus wird Popcorn gemacht?|Mais|Reis|Kartoffeln|Nüsse ~ Из чего делают попкорн?|Из кукурузы|Из риса|Из картофеля|Из орехов
Was ist in einem Döner?|Fleisch und Salat|Eis und Sahne|Marmelade|Nudeln mit Zucker ~ Что внутри дёнера?|Мясо и салат|Мороженое и сливки|Варенье|Макароны с сахаром
Welche Frucht ist außen grün, innen rot und sehr saftig?|Wassermelone|Banane|Birne|Pflaume ~ Что снаружи зелёное, внутри красное и очень сочное?|Арбуз|Банан|Груша|Слива
Womit isst man in Japan oft?|Stäbchen|Schaufel|Zange|Strohhalm ~ Чем часто едят в Японии?|Палочками|Лопатой|Щипцами|Соломинкой
Welches Tier gibt uns Honig?|Biene|Wespe|Ameise|Schmetterling ~ Кто даёт нам мёд?|Пчела|Оса|Муравей|Бабочка`,`
Aus welchem Land kommt die Paella?|Spanien|Italien|Portugal|Mexiko ~ Из какой страны паэлья?|Испания|Италия|Португалия|Мексика
Welche Zutat lässt Hefeteig aufgehen?|Hefe|Salz|Butter|Zucker ~ Что заставляет дрожжевое тесто подниматься?|Дрожжи|Соль|Масло|Сахар
Woraus wird Hummus gemacht?|Kichererbsen|Linsen|Bohnen|Erbsen ~ Из чего делают хумус?|Из нута|Из чечевицы|Из фасоли|Из гороха
Welche Nuss steckt klassisch in Nutella?|Haselnuss|Walnuss|Erdnuss|Cashew ~ Какой орех в «Нутелле»?|Фундук|Грецкий|Арахис|Кешью
Welche Sorte Kaffee ist ein Espresso mit viel Milchschaum?|Cappuccino|Americano|Ristretto|Filterkaffee ~ Как называется эспрессо с молочной пеной?|Капучино|Американо|Ристретто|Фильтр-кофе
Aus welcher Stadt kommt die Currywurst nach verbreiteter Ansicht?|Berlin|München|Köln|Leipzig ~ Из какого города, как считают, карривурст?|Берлин|Мюнхен|Кёльн|Лейпциг
Was ist die Hauptzutat von Sauerkraut?|Weißkohl|Rettich|Spargel|Spinat ~ Из чего делают Sauerkraut?|Из белокочанной капусты|Из редьки|Из спаржи|Из шпината
Welcher Käse gehört klassisch auf die Pizza Margherita?|Mozzarella|Emmentaler|Camembert|Gorgonzola ~ Какой сыр кладут на «Маргариту»?|Моцарелла|Эмменталь|Камамбер|Горгонзола
Wo wächst Pfeffer?|An einer Kletterpflanze|Unter der Erde|Im Wasser|An Nadelbäumen ~ Где растёт перец горошком?|На лиане|Под землёй|В воде|На хвойных деревьях
Was bedeutet „al dente“?|Bissfest|Sehr weich|Kalt|Scharf ~ Что значит «al dente»?|С лёгкой твёрдостью|Очень мягко|Холодно|Остро
Welches Getreide steckt in Weißbier besonders viel?|Weizen|Roggen|Hafer|Mais ~ Какого зерна много в белом пиве?|Пшеницы|Ржи|Овса|Кукурузы
Welche Frucht wird zur Rosine getrocknet?|Traube|Pflaume|Kirsche|Aprikose ~ Из чего делают изюм?|Из винограда|Из слив|Из вишни|Из абрикосов
Aus welchem Land kommt der Gouda?|Niederlande|Schweiz|Frankreich|Dänemark ~ Из какой страны сыр гауда?|Нидерланды|Швейцария|Франция|Дания
Was gehört in einen klassischen Mojito?|Rum und Minze|Wodka und Tomate|Gin und Tonic|Whisky und Cola ~ Что входит в мохито?|Ром и мята|Водка и томат|Джин и тоник|Виски и кола`);
NEU('Weltraum','Weltall','#283a8f','Космос','Космос',`
Wie heißt der Stern, der uns Licht und Wärme gibt?|Sonne|Mond|Mars|Polarstern ~ Какая звезда даёт нам свет и тепло?|Солнце|Луна|Марс|Полярная звезда
Welcher Planet wird „Roter Planet“ genannt?|Mars|Venus|Erde|Neptun ~ Какую планету называют красной?|Марс|Венеру|Землю|Нептун
Welcher Planet ist für seine Ringe berühmt?|Saturn|Mars|Merkur|Erde ~ Какая планета знаменита кольцами?|Сатурн|Марс|Меркурий|Земля
Womit fliegen Astronauten ins All?|Rakete|Hubschrauber|Heißluftballon|Segelflugzeug ~ На чём летят в космос?|На ракете|На вертолёте|На воздушном шаре|На планере
Wie viele Planeten hat unser Sonnensystem?|8|7|9|12 ~ Сколько планет в Солнечной системе?
Was trägt ein Astronaut draußen im All?|Raumanzug|Badehose|Regenjacke|Schlafanzug ~ Что носит космонавт в открытом космосе?|Скафандр|Плавки|Дождевик|Пижаму
Wie nennt man den Mond, wenn er ganz rund ist?|Vollmond|Neumond|Halbmond|Sichelmond ~ Как называют совсем круглую луну?|Полнолуние|Новолуние|Полумесяц|Серп
Mit welchem Gerät schaut man Sterne an?|Teleskop|Mikroskop|Stethoskop|Kaleidoskop ~ Через что смотрят на звёзды?|Через телескоп|Через микроскоп|Через стетоскоп|Через калейдоскоп
Was schwebt auf einer Raumstation?|Alles|Nur Wasser|Nur Essen|Nichts ~ Что парит на космической станции?|Всё|Только вода|Только еда|Ничего
Wie heißt der Hund, der 1957 als erstes Tier die Erde umkreiste?|Laika|Bello|Strelka|Lassie ~ Как звали собаку, первой облетевшую Землю в 1957 году?|Лайка|Белло|Стрелка|Лесси`,`
Welcher Planet ist der Sonne am nächsten?|Merkur|Venus|Mars|Erde ~ Какая планета ближе всех к Солнцу?|Меркурий|Венера|Марс|Земля
Wie heißt unsere Galaxie?|Milchstraße|Andromeda|Magellan|Orion ~ Как называется наша галактика?|Млечный Путь|Андромеда|Магелланова|Орион
Wie lange braucht das Licht von der Sonne zur Erde ungefähr?|8 Minuten|8 Sekunden|1 Stunde|1 Tag ~ За сколько примерно свет долетает от Солнца до Земли?|8 минут|8 секунд|1 час|1 день
Seit welchem Jahr gilt Pluto als Zwergplanet?|2006|1999|2012|1986 ~ С какого года Плутон считается карликовой планетой?
Welcher Planet ist der heißeste im Sonnensystem?|Venus|Merkur|Mars|Jupiter ~ Какая планета самая горячая?|Венера|Меркурий|Марс|Юпитер
Wie heißt die internationale Raumstation kurz?|ISS|NASA|MIR|ESA ~ Как сокращённо называется Международная космическая станция?|МКС|НАСА|МИР|ЕКА
Welcher Deutsche war 2018 Kommandant der ISS?|Alexander Gerst|Matthias Maurer|Ulf Merbold|Thomas Reiter ~ Какой немец командовал МКС в 2018 году?|Александр Герст|Маттиас Маурер|Ульф Мербольд|Томас Райтер
Wer war die erste Frau im Weltall?|Walentina Tereschkowa|Sally Ride|Swetlana Sawizkaja|Mae Jemison ~ Кто была первой женщиной в космосе?|Валентина Терешкова|Салли Райд|Светлана Савицкая|Мэй Джемисон
Was ist ein Lichtjahr?|Eine Entfernung|Eine Zeitspanne|Eine Helligkeit|Eine Geschwindigkeit ~ Что такое световой год?|Расстояние|Промежуток времени|Яркость|Скорость
Welcher Himmelskörper verursacht hauptsächlich Ebbe und Flut?|Mond|Mars|Venus|Polarstern ~ Что в основном вызывает приливы?|Луна|Марс|Венера|Полярная звезда
Woraus bestehen Kometen vor allem?|Eis und Staub|Reinem Gold|Feuer|Lava ~ Из чего в основном состоят кометы?|Лёд и пыль|Чистое золото|Огонь|Лава
Welche Mission brachte 1969 die ersten Menschen auf den Mond?|Apollo 11|Apollo 13|Sojus 1|Gemini 4 ~ Какая миссия доставила первых людей на Луну в 1969 году?|Аполлон-11|Аполлон-13|Союз-1|Джемини-4
Wie lange braucht die ISS ungefähr für eine Erdumrundung?|90 Minuten|24 Stunden|7 Tage|12 Stunden ~ За сколько примерно МКС облетает Землю?|90 минут|24 часа|7 дней|12 часов
Welcher Planet dreht sich fast „auf der Seite liegend“?|Uranus|Saturn|Mars|Venus ~ Какая планета вращается «лёжа на боку»?|Уран|Сатурн|Марс|Венера`);
NEU('Trickfilm & Serien','Serien','#c2307f','Мультики и сериалы','Мульты',`
Welches Tier ist Micky?|Maus|Hund|Ente|Katze ~ Кто такой Микки?|Мышь|Собака|Утка|Кошка
Wie heißt der Hund in „Paw Patrol“, der Feuerwehrhund ist?|Marshall|Chase|Skye|Rubble ~ Как зовут пса-пожарного в «Щенячьем патруле»?|Маршал|Гонщик|Скай|Крепыш
Was isst Popeye, um stark zu werden?|Spinat|Schokolade|Pizza|Brokkoli ~ Что ест моряк Попай, чтобы стать сильным?|Шпинат|Шоколад|Пиццу|Брокколи
Welche Farbe hat Peppa Wutz?|Rosa|Blau|Grün|Gelb ~ Какого цвета свинка Пеппа?|Розовая|Синяя|Зелёная|Жёлтая
Wie heißt die Katze, die Jerry jagt?|Tom|Garfield|Kater Karlo|Simba ~ Как зовут кота, который гоняется за Джерри?|Том|Гарфилд|Пит|Симба
Was isst Garfield am liebsten?|Lasagne|Salat|Fisch|Karotten ~ Что больше всего любит Гарфилд?|Лазанью|Салат|Рыбу|Морковку
Welches Tier ist Dumbo?|Elefant|Bär|Pferd|Löwe ~ Кто такой Дамбо?|Слон|Медведь|Лошадь|Лев
Was für ein Tier ist Shaun aus der Trickserie?|Schaf|Schwein|Hund|Hase ~ Какое животное Шон?|Барашек|Свинья|Собака|Заяц
Wie heißt das gelbe Pokémon mit den Blitzen?|Pikachu|Glumanda|Schiggy|Evoli ~ Как зовут жёлтого покемона с молниями?|Пикачу|Чармандер|Сквиртл|Иви
Womit fliegt Aladdin durch die Nacht?|Fliegender Teppich|Besen|Drache|Rakete ~ На чём Аладдин летает ночью?|На ковре-самолёте|На метле|На драконе|На ракете`,`
Wie heißt die Familie mit Homer, Marge, Bart, Lisa und Maggie?|Simpsons|Griffins|Feuersteins|Jetsons ~ Как фамилия Гомера, Мардж, Барта, Лизы и Мэгги?|Симпсоны|Гриффины|Флинтстоуны|Джетсоны
In welchem Café treffen sich die „Friends“?|Central Perk|MacLaren’s|Moe’s|Monk’s ~ В каком кафе встречаются «Друзья»?
Wie heißt der Chemielehrer in „Breaking Bad“?|Walter White|Jesse Pinkman|Saul Goodman|Hank Schrader ~ Как зовут учителя химии в сериале «Во все тяжкие»?|Уолтер Уайт|Джесси Пинкман|Сол Гудман|Хэнк Шрейдер
In welcher Stadt wohnt Sherlock Holmes?|London|Edinburgh|Dublin|New York ~ В каком городе живёт Шерлок Холмс?|Лондон|Эдинбург|Дублин|Нью-Йорк
Wie heißt der Außerirdische aus Melmac?|ALF|E.T.|Spock|Yoda ~ Как зовут пришельца с планеты Мелмак?|Альф|Инопланетянин E.T.|Спок|Йода
Was sagt der Nachbar der Simpsons, Ned Flanders, gern?|„Hallihallöchen“|„Nein!“|„Beam me up“|„Yabba dabba doo“ ~ Как любит здороваться сосед Симпсонов Нед Фландерс в немецком переводе?
Wie heißt das Auto in „Knight Rider“?|K.I.T.T.|Herbie|Bumblebee|General Lee ~ Как зовут машину в «Рыцаре дорог»?
In welcher Serie aus Südkorea tragen die Spieler grüne Trainingsanzüge?|Squid Game|Dark|Lost|Haus des Geldes ~ В каком корейском сериале игроки в зелёных костюмах?|Игра в кальмара|Тьма|Остаться в живых|Бумажный дом
Welche Sonntagabend-Krimireihe läuft seit 1970 im Ersten?|Tatort|Derrick|Der Alte|SOKO ~ Какой детектив идёт в Германии по воскресеньям с 1970 года?
Welche Farbe haben die Overalls in „Haus des Geldes“?|Rot|Grün|Gelb|Blau ~ Какого цвета комбинезоны в «Бумажном доме»?|Красные|Зелёные|Жёлтые|Синие
Wie heißt der kleine Hund von Obelix?|Idefix|Struppi|Rantanplan|Snoopy ~ Как зовут пёсика Обеликса?|Идефикс|Милу|Рантанплан|Снупи
Wie heißt der reichste Bewohner Entenhausens?|Dagobert Duck|Donald Duck|Gustav Gans|Daniel Düsentrieb ~ Кто самый богатый селезень?|Скрудж Макдак|Дональд Дак|Гладстон Гусь|Винт Разболтайло
Welche Serie dreht sich um ein Büro der Firma Capitol in Köln?|Stromberg|Pastewka|Ladykracher|Die Camper ~ Какой немецкий сериал про офис страховой фирмы Capitol?
In welcher Serie kämpfen Häuser wie Stark und Lannister?|Game of Thrones|Vikings|The Crown|Outlander ~ В каком сериале воюют Старки и Ланнистеры?|Игра престолов|Викинги|Корона|Чужестранка`);
NEU('Games & Internet','Games','#5a35c8','Игры и интернет','Игры',`
Woraus ist die Welt in „Minecraft“ gebaut?|Blöcken|Kugeln|Papier|Schnee ~ Из чего построен мир Minecraft?|Из блоков|Из шаров|Из бумаги|Из снега
Welche Farbe hat der Igel Sonic?|Blau|Rot|Grün|Gelb ~ Какого цвета ёж Соник?|Синий|Красный|Зелёный|Жёлтый
Wie heißt Marios Bruder?|Luigi|Wario|Toad|Yoshi ~ Как зовут брата Марио?|Луиджи|Варио|Тоад|Йоши
Was ist ein Emoji?|Ein kleines Bildchen|Ein Handy|Ein Passwort|Ein Kabel ~ Что такое эмодзи?|Маленькая картинка|Телефон|Пароль|Провод
Wofür braucht man WLAN?|Fürs Internet|Zum Kochen|Zum Schwimmen|Zum Autofahren ~ Для чего нужен Wi-Fi?|Для интернета|Чтобы готовить|Чтобы плавать|Чтобы водить машину
Welche fallenden Teile stapelt man in „Tetris“?|Blöcke|Bananen|Autos|Tiere ~ Что падает в «Тетрисе»?|Блоки|Бананы|Машины|Звери
Was sollte man niemandem im Internet verraten?|Sein Passwort|Die Lieblingsfarbe|Das Wetter|Den Wochentag ~ Что нельзя никому говорить в интернете?|Свой пароль|Любимый цвет|Погоду|День недели
Womit fahren die Figuren in „Mario Kart“?|Karts|Schiffen|Pferden|Zügen ~ На чём гоняют в Mario Kart?|На картах|На кораблях|На лошадях|На поездах
Wie heißt ein Foto, das man von sich selbst macht?|Selfie|Puzzle|Video|Zeichnung ~ Как называется фото самого себя?|Селфи|Пазл|Видео|Рисунок
Was frisst Pac-Man?|Punkte|Pizza|Schlangen|Äpfel vom Baum ~ Что ест Пакман?|Точки|Пиццу|Змей|Яблоки с дерева`,`
Wer entwickelt die Spielereihe „Grand Theft Auto“?|Rockstar Games|Ubisoft|Nintendo|Blizzard ~ Кто создаёт серию игр Grand Theft Auto?
In welcher an Miami angelehnten Stadt spielt „GTA 6“?|Vice City|Liberty City|Los Santos|San Fierro ~ В каком городе, похожем на Майами, происходит GTA 6?
Wer gründete Facebook mit?|Mark Zuckerberg|Elon Musk|Bill Gates|Steve Jobs ~ Кто среди основателей Facebook?|Марк Цукерберг|Илон Маск|Билл Гейтс|Стив Джобс
Aus welchem Land kommt „Tetris“-Erfinder Alexei Paschitnow?|Sowjetunion|USA|Japan|Polen ~ Откуда создатель «Тетриса» Алексей Пажитнов?|Из СССР|Из США|Из Японии|Из Польши
Welche Firma entwickelt das iPhone?|Apple|Samsung|Google|Nokia ~ Какая фирма делает iPhone?
Wofür steht die Abkürzung „LOL“?|Laughing out loud|Lots of luck|Life online|Love or leave ~ Как расшифровывается LOL?
Welche Konsole kam 2017 von Nintendo?|Switch|Wii|GameCube|Game Boy ~ Какая приставка Nintendo вышла в 2017 году?
Wie heißt die Heldin in „Tomb Raider“?|Lara Croft|Samus Aran|Zelda|Ellie ~ Как зовут героиню Tomb Raider?|Лара Крофт|Самус Аран|Зельда|Элли
Was ist Phishing?|Datenklau mit falschen Nachrichten|Ein Angelspiel|Ein Fotofilter|Schnelles Tippen ~ Что такое фишинг?|Кража данных через ложные сообщения|Игра про рыбалку|Фотофильтр|Быстрая печать
Welche Plattform gehört zu Google?|YouTube|TikTok|Netflix|WhatsApp ~ Какая платформа принадлежит Google?
Aus welchem Land stammt TikTok?|China|Japan|USA|Südkorea ~ Из какой страны TikTok?|Китай|Япония|США|Южная Корея
Welches Raumschiffspiel mit „Hochstaplern“ wurde 2020 zum Hit?|Among Us|Fall Guys|Fortnite|Rocket League ~ Какая игра про предателя на корабле стала хитом в 2020 году?
Wie viele Megabyte sind ein Gigabyte (dezimal)?|1000|100|10|10000 ~ Сколько мегабайт в гигабайте (десятичном)?
Wofür steht „PC“?|Personal Computer|Private Card|Power Cable|Public Code ~ Как расшифровывается PC?`);
NEU('Deutschland & Bayern','Heimat','#1c6fa8','Германия и Бавария','Германия',`
Welche Farben hat die bayerische Fahne?|Weiß und Blau|Rot und Grün|Gelb und Schwarz|Rosa und Lila ~ Какие цвета у баварского флага?|Белый и синий|Красный и зелёный|Жёлтый и чёрный|Розовый и фиолетовый
Welches große Fest feiert man im Herbst in München?|Oktoberfest|Karneval|Osterfest|Hafenfest ~ Какой праздник осенью в Мюнхене?|Октоберфест|Карнавал|Пасха|Праздник порта
Was trägt man in Bayern gern aus Leder?|Hose|Hut|Schal|Socken ~ Что в Баварии носят из кожи?|Штаны|Шляпу|Шарф|Носки
Wie sagt man in Bayern oft „Hallo“?|Servus|Moin|Ahoi|Hola ~ Как в Баварии часто здороваются?
Welches Tier steht auf dem deutschen Wappen?|Adler|Löwe|Bär|Pferd ~ Кто изображён на гербе Германии?|Орёл|Лев|Медведь|Лошадь
Wie heißt der höchste Berg Deutschlands?|Zugspitze|Brocken|Watzmann|Feldberg ~ Какая гора самая высокая в Германии?|Цугшпитце|Броккен|Вацман|Фельдберг
Welche vier Tiere sind die Bremer Stadtmusikanten?|Esel, Hund, Katze, Hahn|Kuh, Schwein, Ente, Maus|Pferd, Hase, Fuchs, Igel|Löwe, Tiger, Bär, Affe ~ Кто такие бременские музыканты?|Осёл, пёс, кот, петух|Корова, свинья, утка, мышь|Лошадь, заяц, лиса, ёж|Лев, тигр, медведь, обезьяна
In welcher Stadt steht das Brandenburger Tor?|Berlin|München|Köln|Hamburg ~ В каком городе Бранденбургские ворота?|Берлин|Мюнхен|Кёльн|Гамбург
Was isst man in München gern mit süßem Senf?|Weißwurst|Pizza|Fisch|Eis ~ Что в Мюнхене едят со сладкой горчицей?|Белые колбаски|Пиццу|Рыбу|Мороженое
Welche Stadt ist für ihren großen Dom am Rhein bekannt?|Köln|Berlin|Leipzig|Rostock ~ Какой город знаменит собором на Рейне?|Кёльн|Берлин|Лейпциг|Росток`,`
Wie viele Bundesländer hat Deutschland?|16|14|12|18 ~ Сколько федеральных земель в Германии?
Welcher König ließ Neuschwanstein bauen?|Ludwig II.|Ludwig I.|Maximilian II.|Otto ~ Какой король построил Нойшванштайн?|Людвиг II|Людвиг I|Максимилиан II|Отто
Wie heißt der größte See, der ganz in Bayern liegt?|Chiemsee|Bodensee|Starnberger See|Ammersee ~ Какое озеро самое большое целиком в Баварии?|Кимзе|Боденское|Штарнбергское|Аммерзе
Welche fränkische Stadt ist für ihren Christkindlesmarkt berühmt?|Nürnberg|Würzburg|Fürth|Bayreuth ~ Какой город Франконии знаменит рождественским рынком?|Нюрнберг|Вюрцбург|Фюрт|Байройт
Welches Bier ist eine Bamberger Spezialität?|Rauchbier|Kölsch|Altbier|Gose ~ Какое пиво — фирменное в Бамберге?|Копчёное (Rauchbier)|Кёльш|Альтбир|Гозе
Für welchen Fisch ist der Aischgrund bekannt?|Karpfen|Forelle|Hecht|Lachs ~ Какой рыбой известна долина Айша?|Карпом|Форелью|Щукой|Лососем
In welcher Stadt finden die Wagner-Festspiele statt?|Bayreuth|Salzburg|Passau|Ulm ~ Где проходит Вагнеровский фестиваль?|Байройт|Зальцбург|Пассау|Ульм
Welche drei Flüsse treffen in Passau zusammen?|Donau, Inn, Ilz|Main, Rhein, Neckar|Elbe, Saale, Mulde|Isar, Lech, Iller ~ Какие три реки сливаются в Пассау?|Дунай, Инн, Ильц|Майн, Рейн, Неккар|Эльба, Заале, Мульде|Изар, Лех, Иллер
Wie heißt die größte deutsche Insel?|Rügen|Sylt|Usedom|Fehmarn ~ Какой остров самый большой в Германии?|Рюген|Зильт|Узедом|Фемарн
Welche Stadt ist nach Einwohnern die zweitgrößte Deutschlands?|Hamburg|München|Köln|Frankfurt ~ Какой город второй по населению в Германии?|Гамбург|Мюнхен|Кёльн|Франкфурт
Wo sitzt das Hauptwerk von Audi?|Ingolstadt|Stuttgart|Regensburg|Zwickau ~ Где главный завод Audi?|Ингольштадт|Штутгарт|Регенсбург|Цвиккау
In welcher Stadt steht Deutschlands höchster Kirchturm?|Ulm|Köln|Freiburg|Regensburg ~ В каком городе самый высокий церковный шпиль Германии?|Ульм|Кёльн|Фрайбург|Регенсбург
Welches Gebirge liegt an der Grenze zwischen Bayern und Tschechien?|Bayerischer Wald|Harz|Eifel|Schwarzwald ~ Какие горы на границе Баварии и Чехии?|Баварский лес|Гарц|Айфель|Шварцвальд
Wann ist der Tag der Deutschen Einheit?|3. Oktober|1. Mai|9. November|17. Juni ~ Когда День германского единства?|3 октября|1 мая|9 ноября|17 июня`);
// Mehr Kinderfragen für Kategorien, die bisher wenige hatten
ADD(6,`
Welche Farbe hat ein Football meistens?|Braun|Blau|Weiß|Rosa ~ Какого цвета обычно мяч в американском футболе?|Коричневый|Синий|Белый|Розовый
Wie wird das Spielfeld beim Football manchmal genannt?|Gridiron|Pool|Bühne|Rennbahn ~ Как иногда называют поле в американском футболе?|Гридайрон|Бассейн|Сцена|Трек
Welches Tier gehört zum Team aus Miami?|Delfin|Adler|Bär|Falke ~ Какое животное у команды из Майами?|Дельфин|Орёл|Медведь|Сокол
Was machen Cheerleader?|Sie feuern an und turnen|Sie pfeifen das Spiel|Sie verkaufen Tickets|Sie mähen den Rasen ~ Что делают чирлидеры?|Подбадривают и выступают|Судят матч|Продают билеты|Косят газон
Welche Form haben die Torstangen beim Football?|Wie eine Stimmgabel|Rund|Dreieckig|Wie ein Haus ~ На что похожи ворота в американском футболе?|На камертон|На круг|На треугольник|На дом`,`
Welche Mannschaft trägt ein Hufeisen auf dem Helm?|Indianapolis Colts|Denver Broncos|Dallas Cowboys|Baltimore Ravens ~ У какой команды подкова на шлеме?
Welcher Quarterback führte die Kansas City Chiefs zu mehreren Titeln?|Patrick Mahomes|Josh Allen|Joe Burrow|Lamar Jackson ~ Какой квотербек привёл «Канзас-Сити Чифс» к нескольким титулам?|Патрик Махоумс|Джош Аллен|Джо Бёрроу|Ламар Джексон
In welchem Monat findet der Super Bowl üblicherweise statt?|Februar|Dezember|Januar|April ~ В каком месяце обычно Супербоул?|В феврале|В декабре|В январе|В апреле
Wie heißt der jährliche Auswahltag für College-Spieler?|Draft|Combine|Playoffs|Kickoff ~ Как называется ежегодный отбор игроков из колледжей?|Драфт|Комбайн|Плей-офф|Кик-офф
Welche deutsche Stadt war 2023 Gastgeber von zwei NFL-Spielen?|Frankfurt|München|Hamburg|Köln ~ Какой немецкий город принял два матча NFL в 2023 году?|Франкфурт|Мюнхен|Гамбург|Кёльн
Welches NFL-Team kommt aus der Region New England?|Patriots|Giants|Jets|Bills ~ Какая команда NFL из Новой Англии?`);
ADD(7,`
Was bekommt eine Mannschaft für einen Sieg in der Liga?|3 Punkte|1 Punkt|5 Punkte|10 Punkte ~ Сколько очков дают за победу в лиге?|3 очка|1 очко|5 очков|10 очков
Womit darf ein Feldspieler den Ball nicht absichtlich spielen?|Hand|Fuß|Kopf|Brust ~ Чем полевому игроку нельзя играть специально?|Рукой|Ногой|Головой|Грудью
Welche Farbe hat das Heimtrikot des FC Bayern meistens?|Rot|Grün|Gelb|Schwarz ~ Какого цвета обычно домашняя форма «Баварии»?|Красная|Зелёная|Жёлтая|Чёрная
Was zeigt der Schiedsrichter bei einer Verwarnung?|Gelbe Karte|Rote Karte|Grüne Karte|Blaue Karte ~ Что показывает судья при предупреждении?|Жёлтую карточку|Красную|Зелёную|Синюю
Wie heißt der Superstar aus Argentinien mit der Nummer 10?|Messi|Ronaldo|Mbappé|Neymar ~ Как зовут звезду Аргентины с номером 10?|Месси|Роналду|Мбаппе|Неймар`,`
Aus welchem Land kommt Lionel Messi?|Argentinien|Spanien|Brasilien|Uruguay ~ Из какой страны Лионель Месси?|Аргентина|Испания|Бразилия|Уругвай
Welche Mannschaft gewann 2024 die Europameisterschaft in Deutschland?|Spanien|England|Frankreich|Deutschland ~ Кто выиграл Евро-2024 в Германии?|Испания|Англия|Франция|Германия
Wie heißt der Torwart, der 2014 mit Deutschland Weltmeister wurde?|Manuel Neuer|Oliver Kahn|Jens Lehmann|Marc-André ter Stegen ~ Кто был вратарём чемпионов мира 2014 года?|Мануэль Нойер|Оливер Кан|Йенс Леманн|Марк-Андре тер Штеген`);
ADD(8,`
Was zeigt der Tacho an?|Die Geschwindigkeit|Die Uhrzeit|Das Wetter|Den Preis ~ Что показывает спидометр?|Скорость|Время|Погоду|Цену
Was schützt einen im Auto beim Bremsen?|Sicherheitsgurt|Fußmatte|Radio|Rückspiegel ~ Что защищает в машине при торможении?|Ремень безопасности|Коврик|Радио|Зеркало
Welches Fahrzeug fliegt mit Rotorblättern?|Hubschrauber|Traktor|U-Boot|Straßenbahn ~ Что летает с помощью винта?|Вертолёт|Трактор|Подлодка|Трамвай
Womit putzt man bei Regen die Autoscheibe?|Scheibenwischer|Blinker|Auspuff|Hupe ~ Чем очищают стекло в дождь?|Дворниками|Поворотником|Выхлопом|Гудком
Was fährt unter Wasser?|U-Boot|Fähre|Segelboot|Schlauchboot ~ Что плавает под водой?|Подлодка|Паром|Парусник|Надувная лодка`,`
Welche Marke trägt einen Stern im Logo?|Mercedes-Benz|Audi|Renault|Skoda ~ У какой марки звезда на логотипе?
Was misst man in Newtonmetern?|Drehmoment|Leistung|Verbrauch|Hubraum ~ Что измеряют в ньютон-метрах?|Крутящий момент|Мощность|Расход|Объём
Aus welchem Land stammt die Automarke Xpeng?|China|Japan|Südkorea|USA ~ Из какой страны марка Xpeng?|Китай|Япония|Южная Корея|США`);
ADD(9,`
Welches Volk baute die Pyramiden von Gizeh?|Die Ägypter|Die Römer|Die Wikinger|Die Azteken ~ Кто построил пирамиды Гизы?|Египтяне|Римляне|Викинги|Ацтеки
Was suchten Piraten gern?|Schätze|Schulbücher|Schneebälle|Kartoffeln ~ Что искали пираты?|Сокровища|Учебники|Снежки|Картошку
Womit machten Steinzeitmenschen Licht und Wärme?|Feuer|Lampe|Heizung|Handy ~ Чем люди каменного века грелись?|Огнём|Лампой|Батареей|Телефоном
Welches Tier ist auf Höhlenbildern oft riesig mit Stoßzähnen zu sehen?|Mammut|Pinguin|Känguru|Koala ~ Какой огромный зверь с бивнями есть на пещерных рисунках?|Мамонт|Пингвин|Кенгуру|Коала
Worauf saß ein König bei Festen?|Thron|Schaukel|Hocker|Sofa ~ На чём сидел король?|На троне|На качелях|На табуретке|На диване`);
ADD(10,`
Wer hat im Märchen sehr langes Haar und lebt im Turm?|Rapunzel|Dornröschen|Gretel|Aschenputtel ~ У кого длинные волосы и кто живёт в башне?|У Рапунцель|У Спящей красавицы|У Гретель|У Золушки
In wen verwandelt sich der Frosch im Märchen?|Prinz|Drache|Zwerg|Hexe ~ В кого превращается лягушонок в сказке?|В принца|В дракона|В гнома|В ведьму
Welcher Held trägt eine Fledermaus auf der Brust?|Batman|Superman|Hulk|Iron Man ~ У какого героя летучая мышь на груди?|У Бэтмена|У Супермена|У Халка|У Железного человека
Welche Farbe hat Hulk?|Grün|Rot|Blau|Gelb ~ Какого цвета Халк?|Зелёный|Красный|Синий|Жёлтый
Womit zauberte die Fee aus einem Kürbis eine Kutsche?|Zauberstab|Löffel|Besen|Hammer ~ Чем фея превратила тыкву в карету?|Волшебной палочкой|Ложкой|Метлой|Молотком`);
ADD(11,`
Was wächst auf dem Kopf?|Haare|Zähne|Federn|Schuppen ~ Что растёт на голове?|Волосы|Зубы|Перья|Чешуя
Was sollte man sich nach dem Essen putzen?|Zähne|Ohren|Schuhe|Fenster ~ Что надо чистить после еды?|Зубы|Уши|Ботинки|Окна
Wo sitzt das Gehirn?|Im Kopf|Im Bauch|Im Fuß|Im Arm ~ Где находится мозг?|В голове|В животе|В ноге|В руке
Welcher Körperteil hat eine Kniescheibe?|Bein|Arm|Kopf|Rücken ~ Где есть коленная чашечка?|На ноге|На руке|На голове|На спине
Wie viele Augen hat ein Mensch?|2|1|3|4 ~ Сколько глаз у человека?`);
// Minispiele auffüllen
const PLUS=(A,B,t)=>t.trim().split('\n').forEach(l=>{const[a,b]=l.split(' ~ ');A.push(a.split('|'));B.push(b.split('|'))});
PLUS(EMO,REMO,`
🐰🥚🌷|Ostern|Weihnachten|Muttertag|Halloween ~ Пасха|Рождество|День матери|Хеллоуин
🏴‍☠️🚢💀|Fluch der Karibik|Titanic|Moby Dick|Peter Pan ~ Пираты Карибского моря|Титаник|Моби Дик|Питер Пэн
🦇🌃🃏|Batman|Dracula|Spider-Man|Hellboy ~ Бэтмен|Дракула|Человек-паук|Хеллбой
🧜‍♀️🌊🦀|Arielle|Vaiana|Findet Nemo|Aquaman ~ Русалочка|Моана|В поисках Немо|Аквамен
👨‍🚀🥔🔴|Der Marsianer|Gravity|Interstellar|Apollo 13 ~ Марсианин|Гравитация|Интерстеллар|Аполлон-13
🐻👧🏠|Mascha und der Bär|Winnie Puuh|Balu|Balto ~ Маша и Медведь|Винни-Пух|Балу|Балто
🐺🐰🏃|Nu, pogodi!|Zoomania|Tom und Jerry|Bugs Bunny ~ Ну, погоди!|Зверополис|Том и Джерри|Багз Банни
👸🐸💋|Der Froschkönig|Dornröschen|Shrek|Die Schöne und das Biest ~ Король-лягушонок|Спящая красавица|Шрек|Красавица и чудовище
👸😴🌹|Dornröschen|Schneewittchen|Aschenputtel|Rapunzel ~ Спящая красавица|Белоснежка|Золушка|Рапунцель
🏈🏆🎤|Super Bowl|Olympia|Weltmeisterschaft|Eurovision ~ Супербоул|Олимпиада|Чемпионат мира|Евровидение
🎤🇪🇺🏆|Eurovision Song Contest|Super Bowl|Europameisterschaft|The Voice ~ Евровидение|Супербоул|Чемпионат Европы|Голос
🚗⚡🤖|Transformers|Cars|Knight Rider|Fast & Furious ~ Трансформеры|Тачки|Рыцарь дорог|Форсаж
🦸‍♂️🔨⚡|Thor|Hulk|Iron Man|Captain America ~ Тор|Халк|Железный человек|Капитан Америка
👦🐯⛵|Life of Pi|Das Dschungelbuch|Tarzan|Robinson Crusoe ~ Жизнь Пи|Книга джунглей|Тарзан|Робинзон Крузо
👽🚲🌕|E.T.|Alien|Men in Black|Star Wars ~ Инопланетянин|Чужой|Люди в чёрном|Звёздные войны
💃🕺🌃🎶|Saturday Night Fever|Dirty Dancing|Grease|Mamma Mia ~ Лихорадка субботнего вечера|Грязные танцы|Бриолин|Мамма миа`);
`Wer würde im Supermarkt sein Auto nicht mehr finden?|Кто не найдёт свою машину у супермаркета?
Wer schaut heimlich am meisten aufs Handy?|Кто тайком чаще всех смотрит в телефон?
Wer würde bei einem Horrorfilm am lautesten schreien?|Кто громче всех закричит на фильме ужасов?
Wer kocht am besten?|Кто лучше всех готовит?
Wer würde den Wecker fünfmal wegdrücken?|Кто пять раз отложит будильник?
Wer gibt am schnellsten Geld aus?|Кто быстрее всех тратит деньги?
Wer tanzt am verrücktesten?|Кто танцует безумнее всех?
Wer würde einen fremden Hund sofort adoptieren?|Кто сразу приютит чужую собаку?
Wer hat immer recht, zumindest nach eigener Meinung?|Кто всегда прав, по крайней мере по своему мнению?
Wer würde bei „Wer wird Millionär?“ am weitesten kommen?|Кто дальше всех пройдёт в «Кто хочет стать миллионером»?
Wer würde sich beim Skifahren als Erster in den Schnee setzen?|Кто первым сядет в снег на лыжах?
Wer verschickt die meisten Sprachnachrichten?|Кто отправляет больше всех голосовых?
Wer würde aus Versehen den Weihnachtsbaum umwerfen?|Кто случайно уронит ёлку?
Wer könnte einen Tag lang nicht schweigen?|Кто не сможет молчать целый день?
Wer hat die meisten Süßigkeiten versteckt?|Кто спрятал больше всех сладостей?
Wer würde als Superheld seinen Umhang falsch herum tragen?|Кто наденет плащ супергероя задом наперёд?
Wer umarmt am liebsten?|Кто больше всех любит обниматься?
Wer würde diese Runde heimlich schummeln?|Кто тайком сжульничает в этой игре?`.split('\n').forEach(l=>WHO.push(l.split('|')));
`Erkläre in 20 Sekunden dein Handy, als käme es aus dem Mittelalter!|Объясни за 20 секунд свой телефон, будто ты из Средневековья!
Rufe wie ein Marktverkäufer drei Dinge aus, die im Raum stehen!|Прокричи как продавец на рынке три вещи в этой комнате!
Mach die Begrüßung eines Nachrichtensprechers mit einer Quatschnachricht!|Поприветствуй всех как диктор и скажи дурацкую новость!
Spiele eine Szene: Du hast deine Schlüssel verloren und bist zu spät dran!|Сыграй сцену: ты потерял ключи и опаздываешь!
Zähle rückwärts von 20 bis 0, so schnell du kannst!|Посчитай назад от 20 до 0 как можно быстрее!
Nenne in 15 Sekunden zehn Tiere!|Назови за 15 секунд десять животных!
Schau jemandem 15 Sekunden in die Augen, ohne zu lachen!|Смотри кому-нибудь в глаза 15 секунд и не смейся!
Mach zehn Kniebeugen und singe dabei!|Сделай десять приседаний и пой!
Ahme jemanden aus der Runde nach, bis er erraten wird!|Изобрази кого-нибудь из присутствующих, пока не угадают!
Erfinde einen Werbespruch für Omas Essen!|Придумай рекламный слоган для бабушкиной еды!
Tanze einen Walzer mit einem Kissen!|Станцуй вальс с подушкой!
Sag jedem in der Runde ein nettes Wort, aber mit Micky-Maus-Stimme!|Скажи каждому что-то приятное голосом Микки Мауса!
Stehe 15 Sekunden auf einem Bein und erzähle von deinem Tag!|Стой 15 секунд на одной ноге и расскажи о своём дне!
Gib eine Wettervorhersage für das Wohnzimmer!|Дай прогноз погоды для этой комнаты!`.split('\n').forEach(l=>DARE.push(l.split('|')));
PLUS(ACT,RACT,`
Astronaut auf dem Mond|Taucher|Feuerwehrmann|Bergsteiger ~ Космонавт на Луне|Водолаз|Пожарный|Альпинист
Katze|Hund|Hase|Eichhörnchen ~ Кошка|Собака|Заяц|Белка
Auto waschen|Reifen wechseln|Tanken|Einparken ~ Мыть машину|Менять колесо|Заправляться|Парковаться
Kellner mit vollem Tablett|Pizzabäcker|Barkeeper|Metzger ~ Официант с полным подносом|Пиццайоло|Бармен|Мясник
Sich verschlafen|Eine Mücke jagen|Einen Kaugummi am Schuh haben|Schluckauf haben ~ Проспать|Ловить комара|Жвачка на ботинке|Икать
Roboter|Marionette|Statue|Zombie ~ Робот|Марионетка|Статуя|Зомби
Fußball-Elfmeter|Freistoß-Mauer|Einwurf|Torjubel ~ Пенальти|Стенка|Вбрасывание|Празднование гола
Baby|Uropa|Teenager|Model ~ Младенец|Прадедушка|Подросток|Модель
Kuh melken|Pferd striegeln|Hühner füttern|Heu machen ~ Доить корову|Чистить лошадь|Кормить кур|Косить сено
Koffer packen|Im Stau stehen|Am Strand liegen|Durch die Flughafenkontrolle gehen ~ Собирать чемодан|Стоять в пробке|Лежать на пляже|Проходить досмотр
Affe|Schlange|Krokodil|Flamingo ~ Обезьяна|Змея|Крокодил|Фламинго
Geist erschrickt jemanden|Magier zersägt eine Kiste|Clown stolpert|Akrobat macht Spagat ~ Призрак пугает|Фокусник пилит ящик|Клоун спотыкается|Акробат садится на шпагат`);
PLUS(SRT,RSRT,`
Vom kürzesten zum längsten Zeitraum|Sekunde|Stunde|Monat|Jahrhundert ~ От короткого к длинному|Секунда|Час|Месяц|Век
Von leicht nach schwer|Feder|Apfel|Fahrrad|Elefant ~ От лёгкого к тяжёлому|Перо|Яблоко|Велосипед|Слон
Planeten von klein nach groß|Merkur|Mars|Erde|Jupiter ~ Планеты от малой к большой|Меркурий|Марс|Земля|Юпитер
Nintendo von alt nach neu|Game Boy|Nintendo 64|Wii|Switch ~ Nintendo от старой к новой|Game Boy|Nintendo 64|Wii|Switch
Weltmeister von früher nach heute|Deutschland 1974|Frankreich 1998|Spanien 2010|Argentinien 2022 ~ Чемпионы мира по порядку|Германия 1974|Франция 1998|Испания 2010|Аргентина 2022
Von wenigen zu vielen Beinen|Schlange|Huhn|Katze|Spinne ~ От меньшего числа ног к большему|Змея|Курица|Кошка|Паук
Brot backen, der Reihe nach|Teig kneten|Teig gehen lassen|Backen|Aufschneiden ~ Печём хлеб по порядку|Замесить тесто|Дать подняться|Испечь|Нарезать
Von klein nach groß|Ameise|Igel|Schäferhund|Giraffe ~ От маленького к большому|Муравей|Ёж|Овчарка|Жираф
Mahlzeiten am Tag|Frühstück|Mittagessen|Kaffee und Kuchen|Abendessen ~ Еда в течение дня|Завтрак|Обед|Кофе с пирогом|Ужин
Musik zum Hören von alt nach neu|Schallplatte|Kassette|CD|Streaming ~ Музыка от старого к новому|Пластинка|Кассета|CD|Стриминг`);
`Ein Kolibri kann rückwärts fliegen.|1|Das schafft sonst kaum ein Vogel.|Колибри умеет летать назад.|Почти никакая другая птица так не может.
Kamele speichern Wasser im Höcker.|0|Im Höcker steckt Fett.|Верблюды хранят воду в горбу.|В горбу жир.
Der Mensch nutzt nur 10 Prozent seines Gehirns.|0|Das ist ein Mythos, wir nutzen alle Bereiche.|Человек использует только 10 процентов мозга.|Это миф, работают все участки.
Tomaten sind botanisch gesehen Beeren.|1|Sie erfüllen alle Merkmale einer Beere.|Помидор с точки зрения ботаники — ягода.|У него все признаки ягоды.
Spinnen sind Insekten.|0|Sie haben acht Beine und gehören zu den Spinnentieren.|Пауки — насекомые.|У них восемь ног, это паукообразные.
Es gibt mehr Handys als Zahnbürsten, das ist sicher bewiesen.|0|Dafür gibt es keine verlässlichen Zahlen.|Точно доказано, что телефонов в мире больше, чем зубных щёток.|Надёжных данных нет.
Schallwellen breiten sich im Weltall nicht aus.|1|Im Vakuum fehlt die Luft als Träger.|В космосе звук не распространяется.|В вакууме нет воздуха.
Pinguine haben Knie.|1|Sie sind unter dem Gefieder versteckt.|У пингвинов есть колени.|Они спрятаны под перьями.
Schnee ist eigentlich durchsichtig.|1|Er wirkt nur weiß, weil er das Licht streut.|Снег на самом деле прозрачный.|Он кажется белым, потому что рассеивает свет.
Russland und die USA sind an der engsten Stelle weniger als 100 Kilometer voneinander entfernt.|1|An der Beringstraße.|Между Россией и США в самом узком месте меньше 100 километров.|В Беринговом проливе.
Die Matrjoschka gibt es seit dem Mittelalter.|0|Sie entstand erst Ende des 19. Jahrhunderts.|Матрёшка существует со Средневековья.|Она появилась только в конце XIX века.
Ein Marienkäfer hat für jedes Lebensjahr einen Punkt.|0|Die Zahl der Punkte hängt von der Art ab.|У божьей коровки столько точек, сколько ей лет.|Число точек зависит от вида.
Delfine schlafen immer nur mit einer Gehirnhälfte.|1|So können sie weiter auftauchen und atmen.|У дельфинов во сне спит только половина мозга.|Так они могут всплывать и дышать.
Das Oktoberfest beginnt im September.|1|Meist Mitte bis Ende September.|Октоберфест начинается в сентябре.|Обычно во второй половине сентября.
Gold ist schwerer als Blei, wenn beide Stücke gleich groß sind.|1|Gold hat die höhere Dichte.|Кусок золота тяжелее такого же куска свинца.|У золота выше плотность.
Lachs ist von Natur aus Pflanzenfresser.|0|Er frisst Krebse und kleine Fische.|Лосось от природы травоядный.|Он ест рачков и мелкую рыбу.`.split('\n').forEach(l=>{const[a,b,c,d,e]=l.split('|');TF.push([a,b,c]);RTF.push([d,e])});
`Wie viele Zähne hat ein vollständiges Milchgebiss?|20|Zähne|Сколько всего молочных зубов?|зубов
Wie viele Meter ist eine olympische Schwimmbahn lang?|50|Meter|Какой длины олимпийский бассейн?|метров
In welchem Jahr wurde der FC Bayern München gegründet?|1900||В каком году основали «Баварию»?|
Wie viele Stockwerke hat das Empire State Building?|102|Stockwerke|Сколько этажей в Эмпайр-стейт-билдинг?|этажей
Wie viele Kilometer sind es Luftlinie von Berlin nach Moskau ungefähr?|1610|Kilometer|Сколько примерно километров по прямой от Берлина до Москвы?|километров
Wie lang ist die Transsibirische Eisenbahn von Moskau nach Wladiwostok?|9288|Kilometer|Какой длины Транссиб от Москвы до Владивостока?|километров
Wie viele weiße und schwarze Felder hat ein Damebrett mit 8 mal 8 zusammen?|64|Felder|Сколько клеток на доске 8 на 8?|клеток
In welchem Jahr wurde der erste Super Bowl gespielt?|1967||В каком году сыграли первый Супербоул?|
Wie tief ist der Baikalsee an der tiefsten Stelle?|1642|Meter|Какова максимальная глубина Байкала?|метров
Wie viele Tage dauert eine Schwangerschaft bei Pferden ungefähr?|340|Tage|Сколько примерно дней лошадь ждёт жеребёнка?|дней
Wie hoch liegt die ISS ungefähr über der Erde?|400|Kilometer|На какой высоте летает МКС?|километров
In welchem Jahr erschien das erste „GTA“?|1997||В каком году вышла первая GTA?|`.split('\n').forEach(l=>{const[a,b,c,d,e]=l.split('|');EST.push([a,b,c]);REST.push([d,e])});
