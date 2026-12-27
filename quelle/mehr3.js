{const M=(n,k,e)=>{const i=CATS.findIndex(c=>c.n==n);if(i<0)throw Error('Kategorie '+n);const all=new Set(CATS.flatMap(c=>(c.k+'\n'+c.e).split('\n').map(q=>q.split('|')[0]))),neu=t=>t.split('\n').filter(l=>l&&!all.has(l.split('|')[0])).join('\n');ADD(i,neu(k),neu(e))};
M('Allgemeinwissen',`
Wie viele Monate hat ein Jahr?|12|10|11|13 ~ Сколько месяцев в году?
Welche Farbe entsteht aus Rot und Weiß?|Rosa|Orange|Lila|Braun ~ Какой цвет получится из красного и белого?|Розовый|Оранжевый|Фиолетовый|Коричневый
Womit misst man Fieber?|Thermometer|Lineal|Waage|Kompass ~ Чем измеряют температуру?|Термометром|Линейкой|Весами|Компасом
Was zeigt nach Norden?|Kompassnadel|Uhrzeiger|Windrad|Wetterhahn ~ Что показывает на север?|Стрелка компаса|Стрелка часов|Вертушка|Флюгер`,`
Wie viele Seiten hat ein Würfel?|6|4|8|12 ~ Сколько граней у кубика?
Welches chemische Zeichen hat Gold?|Au|Ag|Go|Gd ~ Какой символ у золота в таблице Менделеева?
Wie viele Karten hat ein Skatblatt?|32|36|52|24 ~ Сколько карт в колоде для ската?
Welche Sprache spricht man in Brasilien?|Portugiesisch|Spanisch|Französisch|Italienisch ~ На каком языке говорят в Бразилии?|На португальском|На испанском|На французском|На итальянском
Wer schrieb „Faust“?|Goethe|Schiller|Kafka|Brecht ~ Кто написал «Фауста»?|Гёте|Шиллер|Кафка|Брехт
Wofür steht die römische Zahl L?|50|100|500|10 ~ Что означает римская цифра L?
Aus welchen zwei Elementen besteht Wasser?|Wasserstoff und Sauerstoff|Stickstoff und Sauerstoff|Kohlenstoff und Wasserstoff|Helium und Sauerstoff ~ Из каких двух элементов состоит вода?|Водород и кислород|Азот и кислород|Углерод и водород|Гелий и кислород
Welches Jahr folgte auf 1999?|2000|1998|2001|1990 ~ Какой год был после 1999?`);
M('Welt & Länder',`
In welchem Land steht der Eiffelturm?|Frankreich|Italien|Spanien|Belgien ~ В какой стране стоит Эйфелева башня?|Франция|Италия|Испания|Бельгия
Auf welchem Kontinent leben Kängurus?|Australien|Afrika|Europa|Asien ~ На каком континенте живут кенгуру?|В Австралии|В Африке|В Европе|В Азии
Welches Land hat die Form eines Stiefels?|Italien|Norwegen|Polen|Portugal ~ Какая страна похожа на сапог?|Италия|Норвегия|Польша|Португалия`,`
Wie heißt die Hauptstadt von Australien?|Canberra|Sydney|Melbourne|Perth ~ Как называется столица Австралии?|Канберра|Сидней|Мельбурн|Перт
Wie heißt die Hauptstadt der Türkei?|Ankara|Istanbul|Izmir|Antalya ~ Как называется столица Турции?|Анкара|Стамбул|Измир|Анталья
Welcher Fluss fließt durch Paris?|Seine|Loire|Rhône|Themse ~ Какая река течёт через Париж?|Сена|Луара|Рона|Темза
Wie heißt der höchste Berg der Welt?|Mount Everest|K2|Mont Blanc|Kilimandscharo ~ Какая гора самая высокая в мире?|Эверест|К2|Монблан|Килиманджаро
In welchem Land liegt Machu Picchu?|Peru|Mexiko|Chile|Kolumbien ~ В какой стране находится Мачу-Пикчу?|Перу|Мексика|Чили|Колумбия
Welches Land hat ein Ahornblatt auf der Flagge?|Kanada|Schweden|Neuseeland|Irland ~ У какой страны на флаге кленовый лист?|Канада|Швеция|Новая Зеландия|Ирландия
Wie heißt die Hauptstadt von Kasachstan?|Astana|Almaty|Taschkent|Bischkek ~ Как называется столица Казахстана?|Астана|Алматы|Ташкент|Бишкек
Welches ist flächenmäßig das kleinste Land der Welt?|Vatikanstadt|Monaco|San Marino|Liechtenstein ~ Какая страна самая маленькая по площади?|Ватикан|Монако|Сан-Марино|Лихтенштейн`);
M('Tiere & Natur',`
Welches Tier bellt?|Hund|Katze|Kuh|Ente ~ Какое животное лает?|Собака|Кошка|Корова|Утка
Welches Tier trägt sein Haus auf dem Rücken?|Schnecke|Igel|Maus|Frosch ~ Кто носит свой дом на спине?|Улитка|Ёж|Мышь|Лягушка
Welches Tier hat schwarz-weiße Streifen?|Zebra|Panda|Tiger|Dalmatiner ~ У кого чёрно-белые полоски?|У зебры|У панды|У тигра|У далматинца
Was frisst ein Panda am liebsten?|Bambus|Fisch|Honig|Nüsse ~ Что больше всего любит панда?|Бамбук|Рыбу|Мёд|Орехи
Was wird aus einer Raupe?|Schmetterling|Spinne|Käfer|Biene ~ Кем становится гусеница?|Бабочкой|Пауком|Жуком|Пчелой`,`
Wie viele Beine hat eine Spinne?|8|6|10|4 ~ Сколько ног у паука?
Wie viele Herzen hat ein Krake?|3|1|2|8 ~ Сколько сердец у осьминога?
Wie heißt ein männliches Schwein?|Eber|Hengst|Bulle|Widder ~ Как называется самец свиньи?|Хряк|Жеребец|Бык|Баран
Welcher Vogel legt seine Eier in fremde Nester?|Kuckuck|Specht|Elster|Meise ~ Какая птица подкладывает яйца в чужие гнёзда?|Кукушка|Дятел|Сорока|Синица
Welches Tier schläft bis zu 20 Stunden am Tag und frisst Eukalyptus?|Koala|Faultier|Panda|Wombat ~ Кто много спит и ест эвкалипт?|Коала|Ленивец|Панда|Вомбат
Aus welchem Baum gewinnt man Ahornsirup?|Zuckerahorn|Birke|Buche|Linde ~ Из какого дерева делают кленовый сироп?|Из сахарного клёна|Из берёзы|Из бука|Из липы
Welcher Pilz ist rot mit weißen Punkten?|Fliegenpilz|Steinpilz|Pfifferling|Champignon ~ Какой гриб красный с белыми точками?|Мухомор|Белый гриб|Лисичка|Шампиньон`);
M('Essen & Trinken',`
Woraus macht man Butter?|Milch|Mehl|Öl|Eiern ~ Из чего делают масло?|Из молока|Из муки|Из растительного масла|Из яиц
Was wächst unter der Erde?|Karotte|Tomate|Gurke|Erdbeere ~ Что растёт под землёй?|Морковь|Помидор|Огурец|Клубника
Welche Farbe hat Eigelb?|Gelb|Weiß|Rot|Blau ~ Какого цвета желток?|Жёлтый|Белый|Красный|Синий`,`
Aus welchem Land kommt Sushi?|Japan|China|Thailand|Vietnam ~ Откуда родом суши?|Из Японии|Из Китая|Из Таиланда|Из Вьетнама
Welches Gewürz gilt als das teuerste der Welt?|Safran|Vanille|Zimt|Kardamom ~ Какая специя считается самой дорогой?|Шафран|Ваниль|Корица|Кардамон
Woraus wird Marzipan gemacht?|Mandeln|Haselnüssen|Kokos|Erdnüssen ~ Из чего делают марципан?|Из миндаля|Из фундука|Из кокоса|Из арахиса
Woraus wird Wodka klassisch gebrannt?|Getreide oder Kartoffeln|Trauben|Äpfeln|Zuckerrohr ~ Из чего обычно делают водку?|Из зерна или картофеля|Из винограда|Из яблок|Из тростника
Welche Nudeln sehen aus wie Schmetterlinge?|Farfalle|Penne|Fusilli|Rigatoni ~ Какие макароны похожи на бабочек?|Фарфалле|Пенне|Фузилли|Ригатони
Was ist in einer Quiche Lorraine typisch drin?|Speck|Thunfisch|Spinat|Lachs ~ Что обычно кладут в киш лорен?|Бекон|Тунца|Шпинат|Лосося
Wie heißt der georgische Käsefladen?|Chatschapuri|Tschebureki|Lachmacun|Börek ~ Как называется грузинская лепёшка с сыром?|Хачапури|Чебурек|Лахмаджун|Бурек`);
M('Sport & Spiele',`
Welche Farbe haben Tennisbälle meistens?|Gelb|Rot|Blau|Schwarz ~ Какого цвета обычно теннисные мячи?|Жёлтые|Красные|Синие|Чёрные
Was ruft man beim Kartenspiel UNO bei der letzten Karte?|UNO|Stopp|Matt|Bingo ~ Что кричат в UNO с последней картой?|UNO|Стоп|Мат|Бинго
Wo springt man vom Zehnmeterbrett?|Im Schwimmbad|Auf der Piste|Im Stadion|In der Turnhalle ~ Где прыгают с десятиметровой вышки?|В бассейне|На склоне|На стадионе|В спортзале`,`
Wie lang ist ein Marathon ungefähr?|42 km|21 km|50 km|35 km ~ Какова длина марафона?|42 км|21 км|50 км|35 км
Wie viele Ringe hat das olympische Symbol?|5|4|6|7 ~ Сколько колец в олимпийском символе?
Wer wurde wie Michael Schumacher siebenmal Formel-1-Weltmeister?|Lewis Hamilton|Sebastian Vettel|Ayrton Senna|Alain Prost ~ Кто, как и Шумахер, семь раз выиграл «Формулу-1»?|Льюис Хэмилтон|Себастьян Феттель|Айртон Сенна|Ален Прост
Wie viele Spieler stehen beim Basketball pro Team auf dem Feld?|5|6|7|4 ~ Сколько баскетболистов одной команды на площадке?
In welcher Sportart war Dirk Nowitzki ein Star?|Basketball|Handball|Tennis|Boxen ~ В каком спорте блистал Дирк Новицки?|Баскетбол|Гандбол|Теннис|Бокс
Welche Straße ist im deutschen Monopoly die teuerste?|Schlossallee|Parkstraße|Opernplatz|Badstraße ~ Какая улица самая дорогая в немецкой «Монополии»?`);
M('Fußball',`
Wie viele Spieler hat eine Fußballmannschaft auf dem Feld?|11|9|10|7 ~ Сколько футболистов одной команды на поле?
Wer darf den Ball mit der Hand fangen?|Torwart|Stürmer|Trainer|Kapitän ~ Кому можно ловить мяч руками?|Вратарю|Нападающему|Тренеру|Капитану`,`
Wie oft wurde Deutschland bei den Männern Weltmeister?|4-mal|3-mal|5-mal|2-mal ~ Сколько раз Германия была чемпионом мира?|4 раза|3 раза|5 раз|2 раза
Welcher Verein spielt im Signal Iduna Park?|Borussia Dortmund|FC Schalke 04|Hamburger SV|1. FC Köln ~ Какой клуб играет на «Сигнал-Идуна Парк»?|Боруссия Дортмунд|Шальке 04|Гамбург|Кёльн
Welches Land hat die meisten Weltmeistertitel der Männer?|Brasilien|Deutschland|Italien|Argentinien ~ У какой страны больше всего титулов чемпиона мира?|Бразилия|Германия|Италия|Аргентина
Wer ist Rekordtorschütze bei Weltmeisterschaften für Deutschland mit 16 Toren?|Miroslav Klose|Gerd Müller|Thomas Müller|Jürgen Klinsmann ~ Кто забил за Германию 16 голов на чемпионатах мира?|Мирослав Клозе|Герд Мюллер|Томас Мюллер|Юрген Клинсманн
Welcher Verein trägt den Spitznamen „Der Club“?|1. FC Nürnberg|FC Augsburg|SC Freiburg|VfL Bochum ~ Какой клуб называют «Der Club»?|Нюрнберг|Аугсбург|Фрайбург|Бохум`);
M('Football',`
Welche Form hat ein Football?|Ei|Kugel|Würfel|Scheibe ~ Какой формы мяч в американском футболе?|Как яйцо|Шар|Куб|Диск`,`
Wie viele Punkte bringt ein Touchdown?|6|3|7|2 ~ Сколько очков даёт тачдаун?
Wie viele Punkte bringt ein Field Goal?|3|1|2|6 ~ Сколько очков даёт филд-гол?
Wie heißt das Team aus Dallas?|Cowboys|Broncos|Raiders|Texans ~ Как называется команда из Далласа?
Aus welcher Stadt kommen die Bengals?|Cincinnati|Cleveland|Chicago|Baltimore ~ Из какого города «Бенгалс»?|Цинциннати|Кливленд|Чикаго|Балтимор
Wie heißt die Trophäe für den Super-Bowl-Sieger?|Vince Lombardi Trophy|Stanley Cup|Larry O’Brien Trophy|Heisman Trophy ~ Как называется трофей Супербоула?|Трофей Винса Ломбарди|Кубок Стэнли|Трофей Ларри О’Брайена|Приз Хайсмана
Wer wirft normalerweise die Pässe?|Quarterback|Kicker|Center|Safety ~ Кто обычно бросает пасы?|Квотербек|Кикер|Центр|Сэйфти`);
M('Geschichte',`
Womit fuhren die Wikinger?|Schiffen|Zügen|Autos|Fahrrädern ~ На чём плавали викинги?|На кораблях|На поездах|На машинах|На велосипедах
Wo wohnten viele Ritter?|In einer Burg|Im Zelt|Im Hochhaus|Im Iglu ~ Где жили многие рыцари?|В замке|В палатке|В небоскрёбе|В иглу`,`
In welchem Jahr endete der Zweite Weltkrieg?|1945|1939|1949|1918 ~ В каком году закончилась Вторая мировая война?
Wer war der erste Präsident der USA?|George Washington|Abraham Lincoln|Thomas Jefferson|John Adams ~ Кто был первым президентом США?|Джордж Вашингтон|Авраам Линкольн|Томас Джефферсон|Джон Адамс
Wer erfand in Mainz den Buchdruck mit beweglichen Lettern in Europa?|Johannes Gutenberg|Martin Luther|Leonardo da Vinci|Albrecht Dürer ~ Кто изобрёл книгопечатание в Европе?|Иоганн Гутенберг|Мартин Лютер|Леонардо да Винчи|Альбрехт Дюрер
Welcher Kosmonaut war 1961 als erster Mensch im All?|Juri Gagarin|Neil Armstrong|German Titow|Alexei Leonow ~ Кто в 1961 году первым полетел в космос?|Юрий Гагарин|Нил Армстронг|Герман Титов|Алексей Леонов
In welchem Jahr wurde der Euro als Bargeld eingeführt?|2002|1999|2000|2005 ~ В каком году ввели наличные евро?
Welche Zarin holte viele deutsche Siedler an die Wolga?|Katharina die Große|Elisabeth|Anna|Alexandra ~ Какая императрица пригласила немецких колонистов на Волгу?|Екатерина Великая|Елизавета|Анна|Александра
Welcher Vulkan begrub Pompeji?|Vesuv|Ätna|Stromboli|Krakatau ~ Какой вулкан засыпал Помпеи?|Везувий|Этна|Стромболи|Кракатау`);
M('Weltraum',`
Was sieht man nachts am Himmel funkeln?|Sterne|Wolken|Fische|Blumen ~ Что ночью сверкает на небе?|Звёзды|Облака|Рыбы|Цветы
Auf welchem Planeten wohnen wir?|Erde|Mars|Venus|Jupiter ~ На какой планете мы живём?|На Земле|На Марсе|На Венере|На Юпитере`,`
Wer betrat als erster Mensch den Mond?|Neil Armstrong|Buzz Aldrin|Juri Gagarin|Michael Collins ~ Кто первым ступил на Луну?|Нил Армстронг|Базз Олдрин|Юрий Гагарин|Майкл Коллинз
Wie heißt der größte Mond des Saturn?|Titan|Europa|Io|Ganymed ~ Как называется самый большой спутник Сатурна?|Титан|Европа|Ио|Ганимед
Wie lange dauert ein Umlauf der Erde um die Sonne?|Ein Jahr|Ein Monat|Ein Tag|Eine Woche ~ За сколько Земля обходит Солнце?|За год|За месяц|За день|За неделю
Welcher Planet ist von der Sonne am weitesten entfernt?|Neptun|Uranus|Saturn|Jupiter ~ Какая планета дальше всех от Солнца?|Нептун|Уран|Сатурн|Юпитер`);
M('Mensch & Kurioses',`
Womit hören wir?|Mit den Ohren|Mit den Augen|Mit der Nase|Mit den Knien ~ Чем мы слышим?|Ушами|Глазами|Носом|Коленями
Was pumpt das Blut durch den Körper?|Herz|Lunge|Magen|Gehirn ~ Что качает кровь по телу?|Сердце|Лёгкие|Желудок|Мозг`,`
Wie viele Zähne hat ein Erwachsener mit Weisheitszähnen?|32|28|30|36 ~ Сколько зубов у взрослого вместе с зубами мудрости?
Welches Vitamin bildet die Haut bei Sonnenlicht?|Vitamin D|Vitamin C|Vitamin A|Vitamin K ~ Какой витамин образуется в коже на солнце?|Витамин D|Витамин C|Витамин A|Витамин K
Wo wird Insulin gebildet?|Bauchspeicheldrüse|Leber|Niere|Milz ~ Где вырабатывается инсулин?|В поджелудочной железе|В печени|В почках|В селезёнке
Welche Augenfarbe ist weltweit am häufigsten?|Braun|Blau|Grün|Grau ~ Какой цвет глаз самый частый в мире?|Карий|Голубой|Зелёный|Серый
Wovor hat man bei Arachnophobie Angst?|Spinnen|Höhe|Schlangen|Dunkelheit ~ Чего боятся при арахнофобии?|Пауков|Высоты|Змей|Темноты`);
M('Autos & Technik',`
Was braucht ein E-Auto zum Fahren?|Strom|Benzin|Heu|Kohle ~ Что нужно электромобилю?|Электричество|Бензин|Сено|Уголь
Womit bremst man beim Fahrrad vorne meist?|Mit der Hand|Mit dem Kopf|Mit der Klingel|Mit dem Sattel ~ Чем обычно тормозят передним тормозом велосипеда?|Рукой|Головой|Звонком|Седлом`,`
Wofür steht „PS“ beim Auto?|Pferdestärke|Power Speed|Primärsteuerung|Pumpensystem ~ Что означает «л. с.» у машины?|Лошадиная сила|Лёгкая скорость|Линия связи|Литр смеси
Welche Marke hat vier Ringe im Logo?|Audi|Opel|BMW|Toyota ~ У какой марки четыре кольца на эмблеме?
In welcher Stadt sitzt BMW?|München|Stuttgart|Wolfsburg|Köln ~ В каком городе находится BMW?|Мюнхен|Штутгарт|Вольфсбург|Кёльн
Was macht ein Turbolader?|Er presst mehr Luft in den Motor|Er kühlt das Öl|Er lädt die Batterie|Er reinigt Abgase ~ Что делает турбина?|Подаёт в мотор больше воздуха|Охлаждает масло|Заряжает аккумулятор|Очищает выхлоп
Welcher Motor hat keine Zündkerzen?|Dieselmotor|Ottomotor|Wankelmotor|Zweitakter ~ У какого двигателя нет свечей зажигания?|У дизельного|У бензинового|У роторного|У двухтактного
Welche Automarke baut den „Golf“?|Volkswagen|Ford|Renault|Opel ~ Какая марка выпускает «Гольф»?`);
M('Haus & Garten',`
Womit kehrt man den Boden?|Besen|Gabel|Säge|Pinsel ~ Чем подметают пол?|Метлой|Вилкой|Пилой|Кисточкой`,`
Welche Blume blüht als eine der ersten im Jahr?|Schneeglöckchen|Sonnenblume|Rose|Dahlie ~ Какой цветок распускается одним из первых?|Подснежник|Подсолнух|Роза|Георгин
Welche Pflanze hängt man gern gegen Motten in den Schrank?|Lavendel|Efeu|Farn|Moos ~ Какое растение отпугивает моль запахом?|Лаванда|Плющ|Папоротник|Мох
Was entfernt man beim Entlüften der Heizung?|Luft|Kalk|Rost|Öl ~ Что удаляют из батареи отопления?|Воздух|Известь|Ржавчину|Масло`);
M('Games & Internet',`
Welche Tiere sind die Helden bei „Angry Birds“?|Vögel|Hunde|Fische|Bären ~ Кто герои игры «Angry Birds»?|Птицы|Собаки|Рыбы|Медведи
Wie heißt die Prinzessin bei Super Mario?|Peach|Elsa|Zelda|Belle ~ Как зовут принцессу в «Супер Марио»?|Пич|Эльза|Зельда|Белль`,`
Welche Firma macht die PlayStation?|Sony|Microsoft|Nintendo|Sega ~ Какая фирма делает PlayStation?
Was bedeutet „www“?|World Wide Web|World Web Work|Wide Web Window|Wild Wild West ~ Что означает «www»?
Wer schuf die Suchmaschine Google zusammen mit Sergey Brin?|Larry Page|Bill Gates|Steve Jobs|Elon Musk ~ Кто создал Google вместе с Сергеем Брином?|Ларри Пейдж|Билл Гейтс|Стив Джобс|Илон Маск`);
M('Musik & Stars',`
Wie viele Saiten hat eine normale Gitarre?|6|4|5|8 ~ Сколько струн у обычной гитары?
Welches Instrument hat schwarze und weiße Tasten?|Klavier|Geige|Trommel|Flöte ~ У какого инструмента чёрные и белые клавиши?|У пианино|У скрипки|У барабана|У флейты`,`
Wer sang „Thriller“?|Michael Jackson|Prince|Madonna|Lionel Richie ~ Кто пел «Thriller»?|Майкл Джексон|Принс|Мадонна|Лайонел Ричи
Aus welcher Stadt kamen die Beatles?|Liverpool|London|Manchester|Birmingham ~ Из какого города были «Битлз»?|Ливерпуль|Лондон|Манчестер|Бирмингем
Wer war der Sänger von Queen?|Freddie Mercury|David Bowie|Mick Jagger|Elton John ~ Кто был вокалистом Queen?|Фредди Меркьюри|Дэвид Боуи|Мик Джаггер|Элтон Джон
Welche Sängerin ist für „Million Rosen“ bekannt?|Alla Pugatschowa|Sofia Rotaru|Anna German|Irina Allegrowa ~ Кто поёт «Миллион алых роз»?|Алла Пугачёва|София Ротару|Анна Герман|Ирина Аллегрова
Wer war der Sänger der Gruppe Kino?|Viktor Zoi|Juri Schewtschuk|Andrei Makarewitsch|Boris Grebenschtschikow ~ Кто был солистом группы «Кино»?|Виктор Цой|Юрий Шевчук|Андрей Макаревич|Борис Гребенщиков`);
M('Märchen & Helden',`
Wer besucht die Großmutter mit einem Korb?|Rotkäppchen|Schneewittchen|Rapunzel|Gretel ~ Кто идёт к бабушке с корзинкой?|Красная Шапочка|Белоснежка|Рапунцель|Гретель
Wie viele Zwerge wohnen bei Schneewittchen?|7|5|6|8 ~ Сколько гномов у Белоснежки?
Woraus ist das Haus der Hexe bei Hänsel und Gretel?|Lebkuchen|Stein|Stroh|Glas ~ Из чего дом ведьмы в «Гензеле и Гретель»?|Из пряников|Из камня|Из соломы|Из стекла
Was wächst Pinocchio beim Lügen?|Nase|Ohren|Haare|Füße ~ Что растёт у Пиноккио, когда он врёт?|Нос|Уши|Волосы|Ноги
Wer schüttelt die Betten, damit es schneit?|Frau Holle|Dornröschen|Die Schneekönigin|Rumpelstilzchen ~ Кто взбивает перины, чтобы пошёл снег?|Госпожа Метелица|Спящая красавица|Снежная королева|Румпельштильцхен`,`
Was spinnt Rumpelstilzchen zu Gold?|Stroh|Wolle|Haare|Heu ~ Из чего Румпельштильцхен прядёт золото?|Из соломы|Из шерсти|Из волос|Из сена
Welcher Held hat eine Schwachstelle an der Ferse?|Achilles|Herkules|Odysseus|Siegfried ~ У какого героя слабое место — пятка?|У Ахилла|У Геракла|У Одиссея|У Зигфрида
Wie heißt der Hammer von Thor?|Mjölnir|Excalibur|Gungnir|Aegis ~ Как называется молот Тора?|Мьёльнир|Экскалибур|Гунгнир|Эгида`);
M('Weihnachten & Essen',`
Was stellt man am 5. Dezember abends vor die Tür?|Stiefel|Hut|Korb Eier|Fahrrad ~ Что ставят за дверь вечером 5 декабря?|Сапожки|Шляпу|Корзину яиц|Велосипед
Was steckt oben auf dem Weihnachtsbaum?|Stern|Mond|Hut|Banane ~ Что на верхушке ёлки?|Звезда|Луна|Шляпа|Банан
Welche Farbe hat die Nase von Rentier Rudolph?|Rot|Schwarz|Grün|Blau ~ Какого цвета нос у оленя Рудольфа?|Красный|Чёрный|Зелёный|Синий`,`
Aus welcher Stadt kommt der berühmte Christstollen?|Dresden|Lübeck|Aachen|Ulm ~ Из какого города знаменитый рождественский штоллен?|Дрезден|Любек|Ахен|Ульм
Wann feiert die russisch-orthodoxe Kirche Weihnachten?|7. Januar|25. Dezember|6. Januar|14. Januar ~ Когда православное Рождество?|7 января|25 декабря|6 января|14 января
Welcher Salat steht in vielen russischen Familien an Silvester auf dem Tisch?|Olivier|Caesar|Nizza|Waldorf ~ Какой салат ставят на стол в новогоднюю ночь?|Оливье|Цезарь|Нисуаз|Вальдорф
Was brachten die Heiligen Drei Könige neben Gold und Weihrauch?|Myrrhe|Silber|Salz|Honig ~ Что волхвы принесли кроме золота и ладана?|Смирну|Серебро|Соль|Мёд`);
M('Winter & Schnee',`
Womit fährt man auf dem Eis?|Schlittschuhe|Rollschuhe|Gummistiefel|Flossen ~ На чём катаются по льду?|На коньках|На роликах|В резиновых сапогах|В ластах
Welches Tier hält Winterschlaf?|Igel|Reh|Hase|Fuchs ~ Кто спит всю зиму?|Ёж|Косуля|Заяц|Лиса`,`
Wann ist der kürzeste Tag des Jahres?|Um den 21. Dezember|Um den 1. Januar|Um den 1. Dezember|Um den 6. Februar ~ Когда самый короткий день в году?|Около 21 декабря|Около 1 января|Около 1 декабря|Около 6 февраля
Welche Sportart verbindet Langlauf und Schießen?|Biathlon|Triathlon|Curling|Skeleton ~ Какой спорт сочетает лыжи и стрельбу?|Биатлон|Триатлон|Кёрлинг|Скелетон
In welcher Stadt gab es die Winterspiele 2014?|Sotschi|Vancouver|Turin|Peking ~ Где прошла зимняя Олимпиада 2014 года?|Сочи|Ванкувер|Турин|Пекин`);
M('Reisen & Urlaub',`
Womit fliegt man in den Urlaub?|Flugzeug|Traktor|Boot|Bagger ~ На чём летят в отпуск?|На самолёте|На тракторе|На лодке|На экскаваторе`,`
In welchem Land liegt Dubrovnik?|Kroatien|Italien|Griechenland|Slowenien ~ В какой стране находится Дубровник?|Хорватия|Италия|Греция|Словения
Zu welchem Land gehört Kreta?|Griechenland|Türkei|Zypern|Italien ~ Какой стране принадлежит Крит?|Греции|Турции|Кипру|Италии
In welcher Stadt steht die Sagrada Família?|Barcelona|Madrid|Valencia|Lissabon ~ В каком городе стоит Саграда Фамилия?|Барселона|Мадрид|Валенсия|Лиссабон
Zu welchem Land gehören die Kanarischen Inseln?|Spanien|Portugal|Marokko|Frankreich ~ Какой стране принадлежат Канары?|Испании|Португалии|Марокко|Франции
In welcher Stadt steht der Burj Khalifa?|Dubai|Doha|Abu Dhabi|Riad ~ В каком городе стоит Бурдж-Халифа?|Дубай|Доха|Абу-Даби|Эр-Рияд`);
M('Deutschland & Bayern','',`
Wie heißt die Hauptstadt von Bayern?|München|Nürnberg|Augsburg|Würzburg ~ Какая столица у Баварии?|Мюнхен|Нюрнберг|Аугсбург|Вюрцбург
Welche Stadt ist die Hauptstadt von Hessen?|Wiesbaden|Frankfurt|Kassel|Darmstadt ~ Какой город столица Гессена?|Висбаден|Франкфурт|Кассель|Дармштадт
Wie heißt der größte See, an dem Deutschland Anteil hat?|Bodensee|Müritz|Chiemsee|Ammersee ~ Какое озеро самое большое в Германии?|Боденское|Мюриц|Кимзе|Аммерзе
Welche fränkische Stadt ist für ihre mittelalterliche Stadtmauer berühmt?|Rothenburg ob der Tauber|Fürth|Erlangen|Schweinfurt ~ Какой город во Франконии славится средневековой стеной?|Ротенбург-на-Таубере|Фюрт|Эрланген|Швайнфурт
Woher kommen Drei im Weckla?|Nürnberg|München|Passau|Regensburg ~ Откуда родом «три колбаски в булочке»?|Из Нюрнберга|Из Мюнхена|Из Пассау|Из Регенсбурга`);
M('Russische Kultur','',`
Wie heißt der berühmte Platz am Kreml?|Roter Platz|Schlossplatz|Puschkinplatz|Manegenplatz ~ Как называется площадь у Кремля?|Красная площадь|Дворцовая площадь|Пушкинская площадь|Манежная площадь
Wie heißt das Krokodil mit dem Freund Tscheburaschka?|Gena|Kolja|Wowa|Petja ~ Как зовут крокодила, друга Чебурашки?|Гена|Коля|Вова|Петя
Womit klopft man sich in der russischen Banja ab?|Birkenzweigen|Handtüchern|Steinen|Schneebällen ~ Чем парятся в бане?|Веником|Полотенцем|Камнями|Снежками
Welcher Dichter starb 1837 nach einem Duell?|Alexander Puschkin|Leo Tolstoi|Anton Tschechow|Sergei Jessenin ~ Какой поэт погиб после дуэли в 1837 году?|Александр Пушкин|Лев Толстой|Антон Чехов|Сергей Есенин`);
M('Rekorde',`
Welches Tier ist das größte der Welt?|Blauwal|Elefant|Giraffe|Hai ~ Какое животное самое большое в мире?|Синий кит|Слон|Жираф|Акула
Welches Landtier ist am höchsten?|Giraffe|Elefant|Kamel|Strauß ~ Какое наземное животное самое высокое?|Жираф|Слон|Верблюд|Страус`,`
Welches Land ist flächenmäßig das größte der Welt?|Russland|Kanada|China|USA ~ Какая страна самая большая по площади?|Россия|Канада|Китай|США
Wie heißt der kleinste Knochen des Menschen?|Steigbügel|Elle|Speiche|Kniescheibe ~ Как называется самая маленькая кость?|Стремечко|Локтевая|Лучевая|Коленная чашечка
Welcher Edelstein ist der härteste?|Diamant|Rubin|Quarz|Saphir ~ Какой природный камень самый твёрдый?|Алмаз|Рубин|Кварц|Сапфир`);
M('Logik & Zahlen',`
Wie viel ist 10 minus 4?|6|5|7|4 ~ Сколько будет 10 минус 4?
Welche Zahl ist gerade?|8|5|7|9 ~ Какое число чётное?
Wie viele Beine haben zwei Hunde zusammen?|8|4|6|10 ~ Сколько ног у двух собак вместе?`,`
Wie viel ist 7 mal 8?|56|54|48|64 ~ Сколько будет 7 умножить на 8?
Wie viel ist die Hälfte von 3/4?|3/8|1/4|3/2|1/2 ~ Сколько будет половина от 3/4?
Ein Zug braucht für 60 km 45 Minuten. Wie schnell fährt er?|80 km/h|60 km/h|75 km/h|90 km/h ~ Поезд проходит 60 км за 45 минут. Какая скорость?|80 км/ч|60 км/ч|75 км/ч|90 км/ч
Wie geht es weiter: 1, 4, 9, 16, …?|25|20|24|32 ~ Как продолжить: 1, 4, 9, 16, …?
Heute ist Mittwoch. Welcher Tag ist in 100 Tagen?|Freitag|Donnerstag|Samstag|Mittwoch ~ Сегодня среда. Какой день будет через 100 дней?|Пятница|Четверг|Суббота|Среда`);
M('Trickfilm & Serien',`
Wo wohnt SpongeBob?|In einer Ananas|In einer Muschel|Im Schuh|Im Baum ~ Где живёт Губка Боб?|В ананасе|В ракушке|В ботинке|На дереве
Wie heißen die gelben Helfer mit Latzhosen?|Minions|Schlümpfe|Trolle|Pokémon ~ Как зовут жёлтых помощников в комбинезонах?|Миньоны|Смурфики|Тролли|Покемоны
Welche Farbe haben die Schlümpfe?|Blau|Grün|Gelb|Rot ~ Какого цвета смурфики?|Синие|Зелёные|Жёлтые|Красные`,`
In welchem Bundesstaat spielt „Breaking Bad“ hauptsächlich?|New Mexico|Texas|Arizona|Nevada ~ В каком штате происходит «Во все тяжкие»?|Нью-Мексико|Техас|Аризона|Невада
Wie heißt „Die Nanny“ in der gleichnamigen Serie?|Fran Fine|Rachel Green|Peggy Bundy|Lucy Ricardo ~ Как зовут «Мою прекрасную няню» в американской версии?|Фрэн Файн|Рэйчел Грин|Пегги Банди|Люси Рикардо
Welche Serie spielt in der Stadt Hawkins?|Stranger Things|Dark|Riverdale|Twin Peaks ~ Какой сериал происходит в городе Хокинс?|Очень странные дела|Тьма|Ривердейл|Твин Пикс`);
PLUS(EMO,REMO,`
🧊🐿️🦣|Ice Age|Bambi|Madagascar|Die Eiskönigin ~ Ледниковый период|Бэмби|Мадагаскар|Холодное сердце
🐼🥋🥟|Kung Fu Panda|Karate Kid|Mulan|Bärenbrüder ~ Кунг-фу Панда|Карате-пацан|Мулан|Братец медвежонок
👻🚫🔫|Ghostbusters|Casper|Scream|Men in Black ~ Охотники за привидениями|Каспер|Крик|Люди в чёрном
🍫🏭🎩|Charlie und die Schokoladenfabrik|Mary Poppins|Ratatouille|Oliver Twist ~ Чарли и шоколадная фабрика|Мэри Поппинс|Рататуй|Оливер Твист
🐀👨‍🍳🍲|Ratatouille|Stuart Little|Tom und Jerry|Zoomania ~ Рататуй|Стюарт Литтл|Том и Джерри|Зверополис
🏠🎈👴|Oben|Das wandelnde Schloss|Paddington|Up in the Air ~ Вверх|Ходячий замок|Паддингтон|Мне бы в небо
🦈🏖️😱|Der weiße Hai|Findet Nemo|Baywatch|Titanic ~ Челюсти|В поисках Немо|Спасатели Малибу|Титаник
🥊🏃🪜|Rocky|Forrest Gump|Ali|Stirb langsam ~ Рокки|Форрест Гамп|Али|Крепкий орешек
💍🌋🧝|Der Herr der Ringe|Harry Potter|Star Wars|Shrek ~ Властелин колец|Гарри Поттер|Звёздные войны|Шрек
🎅🟢😠|Der Grinch|Shrek|Hulk|Santa Clause ~ Гринч|Шрек|Халк|Санта-Клаус
🍎👸7️⃣|Schneewittchen|Aschenputtel|Rapunzel|Dornröschen ~ Белоснежка|Золушка|Рапунцель|Спящая красавица
👗🎃🕛|Aschenputtel|Die Schöne und das Biest|Schneewittchen|Arielle ~ Золушка|Красавица и Чудовище|Белоснежка|Русалочка
🌹👹📚|Die Schöne und das Biest|Shrek|Der Froschkönig|Aladdin ~ Красавица и Чудовище|Шрек|Царевна-лягушка|Аладдин
🍕🐢🥷|Ninja Turtles|Findet Nemo|Kung Fu Panda|Karate Kid ~ Черепашки-ниндзя|В поисках Немо|Кунг-фу Панда|Карате-пацан
🧔🏝️🏐|Cast Away|Lost|Die Schatzinsel|Baywatch ~ Изгой|Остаться в живых|Остров сокровищ|Спасатели Малибу
🏠👦🎄|Kevin – Allein zu Haus|Der Grinch|Der Polarexpress|Toy Story ~ Один дома|Гринч|Полярный экспресс|История игрушек
🚂❄️🎅|Der Polarexpress|Harry Potter|Snowpiercer|Thomas, die Lokomotive ~ Полярный экспресс|Гарри Поттер|Сквозь снег|Паровозик Томас
💚🧪💪|Hulk|Shrek|Der Grinch|Green Lantern ~ Халк|Шрек|Гринч|Зелёный Фонарь
🛁💥✈️|Ironie des Schicksals|Kevin – Allein in New York|Airplane!|Terminal ~ Ирония судьбы|Один дома 2|Аэроплан|Терминал
🐘👂🎪|Dumbo|Benjamin Blümchen|Das Dschungelbuch|Madagascar ~ Дамбо|Слонёнок Бенджамин|Книга джунглей|Мадагаскар`);
`Der Mond leuchtet selbst.|0|Er wirft nur Sonnenlicht zurück.|Луна светится сама.|Она отражает свет Солнца.
Tomaten sind botanisch gesehen Beeren.|1|Ja, sie entstehen aus einem Fruchtknoten.|Помидоры с точки зрения ботаники — ягоды.|Да, ботаники относят их к ягодам.
Fledermäuse sind Vögel.|0|Sie sind Säugetiere.|Летучие мыши — птицы.|Они млекопитающие.
Honig kann bei guter Lagerung jahrelang halten.|1|Er enthält sehr wenig Wasser.|Мёд при хорошем хранении годами не портится.|В нём очень мало воды.
Goldfische haben nur ein Gedächtnis von drei Sekunden.|0|Sie merken sich Dinge über Monate.|У золотых рыбок память всего три секунды.|Они помнят месяцами.
Der Eiffelturm ist im Sommer etwas höher als im Winter.|1|Eisen dehnt sich bei Wärme aus.|Летом Эйфелева башня немного выше, чем зимой.|Железо расширяется от тепла.
Spinnen sind Insekten.|0|Sie sind Spinnentiere mit acht Beinen.|Пауки — насекомые.|Они паукообразные с восемью ногами.
Erdnüsse sind Hülsenfrüchte.|1|Sie sind mit Bohnen und Erbsen verwandt.|Арахис — бобовое растение.|Он родственник фасоли и гороха.
Wasser leitet Schall schneller als Luft.|1|Ungefähr viermal so schnell.|В воде звук быстрее, чем в воздухе.|Примерно в четыре раза.
Napoleon war für seine Zeit extrem klein.|0|Er war etwa durchschnittlich groß.|Наполеон был очень маленьким для своего времени.|Он был среднего роста.
Ein Oktopus hat blaues Blut.|1|Darin steckt Kupfer statt Eisen.|У осьминога голубая кровь.|В ней медь вместо железа.
Die Chinesische Mauer sieht man vom Mond mit bloßem Auge.|0|Dafür ist sie viel zu schmal.|Китайскую стену видно с Луны невооружённым глазом.|Для этого она слишком узкая.
Kamele speichern Wasser in ihren Höckern.|0|Dort speichern sie Fett.|Верблюды хранят в горбах воду.|Там они хранят жир.
Bananen sind botanisch Beeren, Erdbeeren aber nicht.|1|Erdbeeren sind Sammelnussfrüchte.|Банан ботанически ягода, а клубника — нет.|Клубника — многоорешек.
Sankt Petersburg war einmal Hauptstadt von Russland.|1|Über 200 Jahre lang, bis 1918.|Санкт-Петербург был столицей России.|Больше 200 лет, до 1918 года.
Der Döner kommt aus Italien.|0|Er hat türkische Wurzeln.|Дёнер родом из Италии.|У него турецкие корни.
Pinguine leben am Nordpol.|0|Sie leben auf der Südhalbkugel.|Пингвины живут на Северном полюсе.|Они живут в Южном полушарии.
Ein Tag auf der Venus dauert länger als ein Jahr dort.|1|Sie dreht sich extrem langsam.|День на Венере длиннее её года.|Она вращается очень медленно.
Glas ist eine sehr langsam fließende Flüssigkeit.|0|Es ist ein fester Stoff.|Стекло — очень медленно текущая жидкость.|Это твёрдое вещество.
Kühe haben vier Mägen, genauer vier Magenkammern.|1|Pansen, Netz-, Blätter- und Labmagen.|У коровы желудок из четырёх отделов.|Да, рубец, сетка, книжка и сычуг.`.split('\n').forEach(l=>{const[a,b,c,d,e]=l.split('|');TF.push([a,b,c]);RTF.push([d,e])});
`Wie hoch ist der Eiffelturm mit Antenne ungefähr in Metern?|330|Meter|Какова высота Эйфелевой башни с антенной в метрах?|метров
Wie hoch ist die Zugspitze in Metern?|2962|Meter|Какова высота горы Цугшпитце в метрах?|метров
Wie hoch ist der Mount Everest in Metern?|8849|Meter|Какова высота Эвереста в метрах?|метров
In welchem Jahr kam das erste iPhone heraus?|2007||В каком году вышел первый iPhone?|
In welchem Jahr kam „Titanic“ mit Leonardo DiCaprio ins Kino?|1997||В каком году вышел «Титаник» с Ди Каприо?|
Wie viele Tasten hat ein normales Klavier?|88|Tasten|Сколько клавиш у обычного пианино?|клавиш
Wie viele Felder hat ein Schachbrett?|64|Felder|Сколько клеток на шахматной доске?|клеток
In welchem Jahr gewann Nicole den Grand Prix?|1982||В каком году Николь выиграла Евровидение?|
Wie viele Kilometer sind es Luftlinie von Berlin nach Moskau ungefähr?|1610|km|Сколько километров по прямой от Берлина до Москвы?|км
Wie viele Sekunden hat eine Stunde?|3600|Sekunden|Сколько секунд в часе?|секунд
In welchem Jahr sang Lena „Satellite“ beim ESC?|2010||В каком году Лена спела «Satellite» на Евровидении?|
Wie viele Treppenstufen führen auf den Turm des Ulmer Münsters?|768|Stufen|Сколько ступеней ведёт на башню собора в Ульме?|ступеней
In welchem Jahr wurde YouTube gegründet?|2005||В каком году основали YouTube?|
Wie viele Meter lang ist ein olympisches Schwimmbecken?|50|Meter|Какова длина олимпийского бассейна в метрах?|метров
Wie viele Tage dauert eine Schwangerschaft, gerechnet wie beim Arzt?|280|Tage|Сколько дней в среднем длится беременность?|дней`.split('\n').forEach(l=>{const[a,b,c,d,e]=l.split('|');EST.push([a,b,c]);REST.push([d,e])});
PLUS(SRT,RSRT,`
Vom kleinsten zum größten Land|Vatikanstadt|Deutschland|Brasilien|Russland ~ От самой маленькой страны к самой большой|Ватикан|Германия|Бразилия|Россия
Vom langsamsten zum schnellsten|Schildkröte|Mensch|Pferd|Gepard ~ От самого медленного к самому быстрому|Черепаха|Человек|Лошадь|Гепард
Erfindungen von alt nach neu|Buchdruck|Dampflok|Telefon|Internet ~ Изобретения от старых к новым|Книгопечатание|Паровоз|Телефон|Интернет
Vom niedrigsten zum höchsten|Haus|Kölner Dom|Eiffelturm|Burj Khalifa ~ От низкого к высокому|Дом|Кёльнский собор|Эйфелева башня|Бурдж-Халифа
Filme von alt nach neu|E.T.|Titanic|Avatar|Barbie ~ Фильмы от старых к новым|Инопланетянин|Титаник|Аватар|Барби
Flüsse von kurz nach lang|Main|Rhein|Donau|Nil ~ Реки от короткой к длинной|Майн|Рейн|Дунай|Нил
Feste im Jahr der Reihe nach|Neujahr|Ostern|Oktoberfest|Weihnachten ~ Праздники по порядку в году|Новый год|Пасха|Октоберфест|Рождество
Kartenwerte von niedrig nach hoch|Zwei|Zehn|Bube|König ~ Карты от младшей к старшей|Двойка|Десятка|Валет|Король
Von wenig zu viel Kalorien (100 g)|Gurke|Apfel|Brot|Schokolade ~ От малого к большому по калориям (100 г)|Огурец|Яблоко|Хлеб|Шоколад
Plätzchen backen, der Reihe nach|Teig kneten|Ausstechen|Backen|Verzieren ~ Печём печенье по порядку|Замесить тесто|Вырезать фигурки|Испечь|Украсить`);
}
/* Doppelte Fragen mit anderem Wortlaut: werden nicht mehr gestellt */
const WEG=new Set(['Aus welchem Gemüse wird Borschtsch rot?','Für welchen Fisch ist der Aischgrund berühmt?','Welche Stadt ist für ihre Gondeln berühmt?','Wie viele Ecken hat eine Schneeflocke normalerweise?','In welcher Stadt findet das Neujahrsspringen statt?','Womit heizt man traditionell das Teewasser?','Wie heißen die ineinander steckenden Holzpuppen?','In welcher Einheit misst man das Drehmoment?','Welche Stadt ist für ihren Christkindlesmarkt berühmt?','Wer begleitet Väterchen Frost?','Welches Getränk wird aus Brot gebraut?','Welche Karte bekommt man als Verwarnung?']);
