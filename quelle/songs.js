// Musikraten: Gruppe|Anzeige deutsch|Anzeige russisch (leer = gleich)|Deezer-Nummer der Hörprobe
const SONG=`d|Nena – 99 Luftballons||3786206112
d|Helene Fischer – Atemlos durch die Nacht||72761680
d|Udo Jürgens – Griechischer Wein||584325
d|Peter Fox – Haus am See||2200206
d|Die Ärzte – Westerland||1095340122
d|Herbert Grönemeyer – Männer||3159913
d|Spider Murphy Gang – Skandal im Sperrbezirk||568156472
d|Münchener Freiheit – Ohne dich||630374
d|Falco – Rock Me Amadeus||139898623
d|Peter Schilling – Major Tom||14683660
d|Wolfgang Petry – Wahnsinn||120358320
d|Mark Forster – Chöre||426347072
d|Andreas Bourani – Auf uns||77045434
d|Tim Bendzko – Nur noch kurz die Welt retten||12000049
d|Die Toten Hosen – Tage wie diese||142393383
d|Matthias Reim – Verdammt, ich lieb’ dich||3786128952
d|Höhner – Viva Colonia||3156476
d|Apache 207 – Roller||735495312
d|Nina Chuba – Wildberry Lillet||1841649517
e|Queen – Bohemian Rhapsody||4091937401
e|ABBA – Dancing Queen||884025
e|Michael Jackson – Billie Jean||4603408
e|Wham! – Last Christmas||1036586
e|Mariah Carey – All I Want for Christmas Is You||62710442
e|a-ha – Take On Me||664107
e|Bon Jovi – Livin’ on a Prayer||538660022
e|Survivor – Eye of the Tiger||576431
e|Toto – Africa||1079668
e|Ed Sheeran – Shape of You||139470659
e|Adele – Rolling in the Deep||1174602992
e|The Weeknd – Blinding Lights||908604612
e|Eurythmics – Sweet Dreams||561836
e|AC/DC – Highway to Hell||92719900
e|Boney M. – Rasputin||364962
e|Village People – Y.M.C.A.||436646702
e|Coldplay – Viva la Vida||3157972
e|Miley Cyrus – Flowers||2105158337
e|Pharrell Williams – Happy||701326562
e|Avicii – Wake Me Up||70266756
e|Shakira – Waka Waka||6048762
e|Tina Turner – The Best||3142379
r|Alla Pugatschowa – Million Rosen|Алла Пугачёва – Миллион алых роз|129740558
r|Alla Pugatschowa – Arlekino|Алла Пугачёва – Арлекино|129740542
r|Semljane – Gras am Haus|Земляне – Трава у дома|2545972792
r|Laskowy Mai – Weiße Rosen|Ласковый май – Белые розы|2248797167
r|Kino – Blutgruppe|Кино – Группа крови|448260732
r|Kino – Ein Stern namens Sonne|Кино – Звезда по имени Солнце|448265892
r|Anna German – Hoffnung|Анна Герман – Надежда|121688486
r|Michail Bojarski – Grünäugiges Taxi|Михаил Боярский – Зеленоглазое такси|2576441372
r|Mirage – Die Musik hat uns verbunden|Мираж – Музыка нас связала|4110016851
r|Kombinazija – Buchhalter|Комбинация – Бухгалтер|116969258
r|Wladimir Troschin – Moskauer Nächte|Владимир Трошин – Подмосковные вечера|2249204717
r|Ljudmila Gurtschenko – Fünf Minuten|Людмила Гурченко – Пять минут|761734832
r|Pesnjary – Wologda|Песняры – Вологда|943746022
r|Waleri Leontjew – Drachenflieger|Валерий Леонтьев – Дельтаплан|1190196712
r|Forum – Weiße Nacht|Форум – Белая ночь|129267788
n|Ruki Wwerch – Mein Krümel|Руки Вверх – Крошка моя|510902042
n|Ruki Wwerch – 18 bin ich schon|Руки Вверх – 18 мне уже|510905232
n|Iwanuschki International – Pappelflaum|Иванушки International – Тополиный пух|1617848102
n|t.A.T.u. – Sie holen uns nicht ein|t.A.T.u. – Нас не догонят|3920984661
n|Werka Serdjutschka – Alles wird gut|Верка Сердючка – Всё будет хорошо|81551216
n|Diskoteka Awarija – Neujahrslied|Дискотека Авария – Новогодняя|136911984
n|Zivert – Life||592088522
n|Sweri – Bezirke, Viertel|Звери – Районы-кварталы|2599676392
n|Dima Bilan – Unmögliches ist möglich|Дима Билан – Невозможное возможно|3705220972
n|Splin – Kein Ausweg|Сплин – Выхода нет|458840332
n|Max Korzh – Der Kleine ist erwachsen|Макс Корж – Малый повзрослел|630344072
n|Dabro – Jugend|Dabro – Юность|1682296147
n|Little Big – Skibidi||562731192
n|HammAli & Navai – Vögelchen|HammAli & Navai – Птичка|2893011671
n|Mumi Troll – Wladiwostok 2000|Мумий Тролль – Владивосток 2000|16100298
n|Semfira – Ich suchte|Земфира – Искала|1520555562
n|Jolka – Provence|Ёлка – Прованс|770836972
n|Otpetyje Moschenniki – Lieb mich|Отпетые мошенники – Люби меня, люби|2654316252`.split('\n').map(l=>l.split('|'));
