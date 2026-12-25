// Musikraten: Gruppe|Anzeige deutsch|Anzeige russisch (leer = gleich)|Suchbegriff
const SONG=`d|Nena – 99 Luftballons||Nena 99 Luftballons
d|Helene Fischer – Atemlos durch die Nacht||Helene Fischer Atemlos durch die Nacht
d|Udo Jürgens – Griechischer Wein||Udo Jürgens Griechischer Wein
d|Peter Fox – Haus am See||Peter Fox Haus am See
d|Die Ärzte – Westerland||Die Ärzte Westerland
d|Herbert Grönemeyer – Männer||Herbert Grönemeyer Männer
d|Spider Murphy Gang – Skandal im Sperrbezirk||Spider Murphy Gang Skandal im Sperrbezirk
d|Münchener Freiheit – Ohne dich||Münchener Freiheit Ohne dich
d|Falco – Rock Me Amadeus||Falco Rock Me Amadeus
d|Peter Schilling – Major Tom||Peter Schilling Major Tom
d|Wolfgang Petry – Wahnsinn||Wolfgang Petry Wahnsinn
d|Mark Forster – Chöre||Mark Forster Chöre
d|Andreas Bourani – Auf uns||Andreas Bourani Auf uns
d|Tim Bendzko – Nur noch kurz die Welt retten||Tim Bendzko Nur noch kurz die Welt retten
d|Die Toten Hosen – Tage wie diese||Die Toten Hosen Tage wie diese
d|Matthias Reim – Verdammt, ich lieb’ dich||Matthias Reim Verdammt ich lieb dich
d|Höhner – Viva Colonia||Höhner Viva Colonia
d|Apache 207 – Roller||Apache 207 Roller
d|Nina Chuba – Wildberry Lillet||Nina Chuba Wildberry Lillet
d|Rolf Zuckowski – In der Weihnachtsbäckerei||Rolf Zuckowski In der Weihnachtsbäckerei
e|Queen – Bohemian Rhapsody||Queen Bohemian Rhapsody
e|ABBA – Dancing Queen||ABBA Dancing Queen
e|Michael Jackson – Billie Jean||Michael Jackson Billie Jean
e|Wham! – Last Christmas||Wham Last Christmas
e|Mariah Carey – All I Want for Christmas Is You||Mariah Carey All I Want for Christmas Is You
e|a-ha – Take On Me||a-ha Take On Me
e|Bon Jovi – Livin’ on a Prayer||Bon Jovi Livin On A Prayer
e|Survivor – Eye of the Tiger||Survivor Eye of the Tiger
e|Toto – Africa||Toto Africa
e|Ed Sheeran – Shape of You||Ed Sheeran Shape of You
e|Adele – Rolling in the Deep||Adele Rolling in the Deep
e|The Weeknd – Blinding Lights||The Weeknd Blinding Lights
e|Eurythmics – Sweet Dreams||Eurythmics Sweet Dreams
e|AC/DC – Highway to Hell||AC/DC Highway to Hell
e|Boney M. – Rasputin||Boney M Rasputin
e|Village People – Y.M.C.A.||Village People YMCA
e|Coldplay – Viva la Vida||Coldplay Viva la Vida
e|Miley Cyrus – Flowers||Miley Cyrus Flowers
e|Pharrell Williams – Happy||Pharrell Williams Happy
e|Avicii – Wake Me Up||Avicii Wake Me Up
e|Shakira – Waka Waka||Shakira Waka Waka
e|Tina Turner – The Best||Tina Turner The Best
r|Alla Pugatschowa – Million Rosen|Алла Пугачёва – Миллион алых роз|Алла Пугачева Миллион алых роз
r|Alla Pugatschowa – Arlekino|Алла Пугачёва – Арлекино|Алла Пугачева Арлекино
r|Juri Antonow – Das Dach deines Hauses|Юрий Антонов – Крыша дома твоего|Юрий Антонов Крыша дома твоего
r|Semljane – Gras am Haus|Земляне – Трава у дома|Земляне Трава у дома
r|Laskowy Mai – Weiße Rosen|Ласковый май – Белые розы|Ласковый май Белые розы
r|Kino – Blutgruppe|Кино – Группа крови|Кино Группа крови
r|Kino – Ein Stern namens Sonne|Кино – Звезда по имени Солнце|Кино Звезда по имени Солнце
r|Anna German – Hoffnung|Анна Герман – Надежда|Анна Герман Надежда
r|Michail Bojarski – Grünäugiges Taxi|Михаил Боярский – Зеленоглазое такси|Михаил Боярский Зеленоглазое такси
r|Mirage – Die Musik hat uns verbunden|Мираж – Музыка нас связала|Мираж Музыка нас связала
r|Kombinazija – Buchhalter|Комбинация – Бухгалтер|Комбинация Бухгалтер
r|Wladimir Troschin – Moskauer Nächte|Владимир Трошин – Подмосковные вечера|Владимир Трошин Подмосковные вечера
r|Ljudmila Gurtschenko – Fünf Minuten|Людмила Гурченко – Пять минут|Людмила Гурченко Пять минут
r|Pesnjary – Wologda|Песняры – Вологда|Песняры Вологда
r|Sofia Rotaru – Lavendel|София Ротару – Лаванда|София Ротару Лаванда
r|Waleri Leontjew – Drachenflieger|Валерий Леонтьев – Дельтаплан|Валерий Леонтьев Дельтаплан
r|Forum – Weiße Nacht|Форум – Белая ночь|Форум Белая ночь
n|Ruki Wwerch – Mein Krümel|Руки Вверх – Крошка моя|Руки Вверх Крошка моя
n|Ruki Wwerch – 18 bin ich schon|Руки Вверх – 18 мне уже|Руки Вверх 18 мне уже
n|Iwanuschki International – Pappelflaum|Иванушки International – Тополиный пух|Иванушки International Тополиный пух
n|t.A.T.u. – Sie holen uns nicht ein|t.A.T.u. – Нас не догонят|t.A.T.u. Нас не догонят
n|Werka Serdjutschka – Alles wird gut|Верка Сердючка – Всё будет хорошо|Верка Сердючка Все будет хорошо
n|Diskoteka Awarija – Neujahrslied|Дискотека Авария – Новогодняя|Дискотека Авария Новогодняя
n|Zivert – Life||Zivert Life
n|Sweri – Bezirke, Viertel|Звери – Районы-кварталы|Звери Районы-кварталы
n|Dima Bilan – Unmögliches ist möglich|Дима Билан – Невозможное возможно|Дима Билан Невозможное возможно
n|Splin – Kein Ausweg|Сплин – Выхода нет|Сплин Выхода нет
n|Max Korzh – Der Kleine ist erwachsen|Макс Корж – Малый повзрослел|Макс Корж Малый повзрослел
n|Rauf & Faik – Kindheit|Rauf & Faik – Детство|Rauf Faik Детство
n|Dabro – Jugend|Dabro – Юность|Dabro Юность
n|Little Big – Skibidi||Little Big Skibidi
n|HammAli & Navai – Vögelchen|HammAli & Navai – Птичка|HammAli Navai Птичка
n|Mumi Troll – Wladiwostok 2000|Мумий Тролль – Владивосток 2000|Мумий Тролль Владивосток 2000
n|Semfira – Ich suchte|Земфира – Искала|Земфира Искала
n|Jolka – Provence|Ёлка – Прованс|Ёлка Прованс
n|Artik & Asti – Trauriger Tanz|Artik & Asti – Грустный дэнс|Artik Asti Грустный дэнс
n|Otpetyje Moschenniki – Lieb mich|Отпетые мошенники – Люби меня, люби|Отпетые мошенники Люби меня люби`.split('\n').map(l=>l.split('|'));
