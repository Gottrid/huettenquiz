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
n|Otpetyje Moschenniki – Lieb mich|Отпетые мошенники – Люби меня, люби|2654316252
d|Nena – Irgendwie, irgendwo, irgendwann||3802719362
d|Peter Maffay – Über sieben Brücken musst du gehn||566832
d|Westernhagen – Freiheit||5478718
d|Andrea Berg – Du hast mich tausendmal belogen||1008665
d|DJ Ötzi – Anton aus Tirol||13839753
d|DJ Ötzi – Ein Stern||1174425
d|Geier Sturzflug – Bruttosozialprodukt||6417948
d|Trio – Da Da Da||2531310
d|Die Fantastischen Vier – Die da!?!||4300806
d|Adel Tawil – Lieder||71688374
d|Max Giesinger – 80 Millionen||3786242132
d|Sarah Connor – Wie schön du bist||99550134
d|Silbermond – Symphonie||15539388
d|Juli – Perfekte Welle||121926890
d|Culcha Candela – Hamma!||1543796712
d|Seeed – Ding||3786243222
d|Cro – Easy||3786097162
d|Roland Kaiser – Santa Maria||576394
d|Jürgen Drews – Ein Bett im Kornfeld||62238193
d|Peter Fox – Zukunft Pink||1958028657
d|Rammstein – Engel||630595112
d|Die Ärzte – Schrei nach Liebe||1006163552
d|Echt – Du trägst keine Liebe in dir||2305250
d|Wolfgang Petry – Verlieben, verloren, vergessen, verzeih’n||120358360
e|Elton John – I’m Still Standing||1171163
e|Bee Gees – Stayin’ Alive||139138743
e|Gloria Gaynor – I Will Survive||1421635422
e|Backstreet Boys – I Want It That Way||13141170
e|Britney Spears – …Baby One More Time||540175
e|Spice Girls – Wannabe||3133738
e|Eiffel 65 – Blue||89629797
e|Haddaway – What Is Love||3786149242
e|Aqua – Barbie Girl||1115044
e|Rihanna – Umbrella||925106
e|Lady Gaga – Poker Face||734508762
e|Katy Perry – Roar||71645431
e|Mark Ronson & Bruno Mars – Uptown Funk||92734438
e|Imagine Dragons – Believer||528330441
e|Dua Lipa – Levitating||1124841682
e|Harry Styles – As It Was||1703487577
e|Europe – The Final Countdown||858371
e|Queen – We Will Rock You||4092312801
e|Cyndi Lauper – Girls Just Want to Have Fun||72194071
e|Whitney Houston – I Wanna Dance with Somebody||75981528
e|Chris Rea – Driving Home for Christmas||431825032
e|Shakin’ Stevens – Merry Christmas Everyone||1132604282
e|José Feliciano – Feliz Navidad||991049
e|Modern Talking – You’re My Heart, You’re My Soul||74249041
r|Alla Pugatschowa – Eisberg|Алла Пугачёва – Айсберг|389318021
r|Alla Pugatschowa – Ruf mich mit dir|Алла Пугачёва – Позови меня с собой|129740564
r|Philipp Kirkorow – Mein Häschen|Филипп Киркоров – Зайка моя|131602460
r|Natascha Koroljowa – Gelbe Tulpen|Наташа Королёва – Жёлтые тюльпаны|2237674967
r|Car-Man – London, Goodbye|Кар-Мэн – Лондон, гуд бай|78013770
r|Technologija – Drück auf den Knopf|Технология – Нажми на кнопку|3397865041
r|Kino – Zigarettenpackung|Кино – Пачка сигарет|491201782
r|Kino – Achtklässlerin|Кино – Восьмиклассница|491201692
r|Maschina Wremeni – Kurve|Машина времени – Поворот|416401582
r|Nautilus Pompilius – Ich will bei dir sein|Наутилус Помпилиус – Я хочу быть с тобой|131245188
r|Wjatscheslaw Dobrynin – Blauer Nebel|Вячеслав Добрынин – Синий туман|122176792
r|Igor Nikolajew – Trinken wir auf die Liebe|Игорь Николаев – Выпьем за любовь|95365558
r|Agatha Christie – Wie im Krieg|Агата Кристи – Как на войне|122179226
r|Laskowy Mai – Graue Nacht|Ласковый май – Седая ночь|2602359612
r|Waleri Meladse – Salut, Wera|Валерий Меладзе – Салют, Вера|80319334
n|Ruki Wwerch – Er küsst dich|Руки Вверх – Он тебя целует|510905062
n|Hi-Fi – Nicht gegeben|Hi-Fi – Не дано|133291450
n|Katja Lel – Mein Marmeladiger|Катя Лель – Мой мармеладный|4077363861
n|Blestjaschtschije – Und ich flog immer|Блестящие – А я всё летала|144474248
n|VIA Gra – Versuch Nr. 5|ВИА Гра – Попытка №5|129885310
n|Glukoza – Braut|Глюк’oZa – Невеста|4064090931
n|Njuscha – Ein Wunder wählen|Нюша – Выбирать чудо|122174562
n|Vintage – Eva|Винтаж – Ева|96409066
n|Potap & Nastja – Kein Paar|Потап и Настя – Не пара|2473146381
n|Wremja i Steklo – Name 505|Время и Стекло – Имя 505|2467360215
n|MONATIK – Es dreht sich|MONATIK – Кружит|1489753022
n|Mot – Falle|Мот – Капкан|121129032
n|Basta – Samsara|Баста – Сансара|4079463421
n|Quest Pistols – Ich bin müde|Quest Pistols – Я устал|1462781632
n|Gorod 312 – Ich bleibe|Город 312 – Останусь|1606933042
n|Schuki – Batterie|Жуки – Батарейка|3454747481
n|IOWA – Sammeltaxi|IOWA – Маршрутка|102533262
n|JONY – Komet|JONY – Комета|1390569892
n|Miyagi & Andy Panda – Kosandra||872973902
n|Loboda – Deine Augen|LOBODA – Твои глаза|1972390977
n|Ivan Dorn – Stytsamen|Иван Дорн – Стыцамэн|1393481682
n|Klawa Koka – Crush|Клава Кока – Краш|978210452
n|ANNA ASTI – Durch die Bars|ANNA ASTI – По барам|2396692205
d|Nena – Leuchtturm||3786035362
d|Peter Schilling – Die Wüste lebt||937066962
d|Extrabreit – Flieger, grüß mir die Sonne||1140787
d|Hubert Kah – Sternenhimmel||65461711
d|Joachim Witt – Goldener Reiter||759335
d|Udo Jürgens – Ich war noch niemals in New York||602261
d|Udo Jürgens – Aber bitte mit Sahne||602247
d|Howard Carpendale – Ti amo||1217605962
d|Costa Cordalis – Anita||13241391
d|Nicole – Ein bisschen Frieden||15540499
d|Dschinghis Khan – Moskau||470543912
d|Vicky Leandros – Theo, wir fahr’n nach Lodz||103472382
d|Falco – Der Kommissar||122363984
d|Herbert Grönemeyer – Mensch||3159895
d|LEA – Leiser||589119122
d|Helene Fischer – Herzbeben||376483341
d|Tokio Hotel – Durch den Monsun||7718640
d|Lou Bega – Mambo No. 5||434625962
d|Sportfreunde Stiller – Ein Kompliment||1791078487
e|Boney M. – Daddy Cool||364951
e|ABBA – Mamma Mia||884030
e|ABBA – Waterloo||884046
e|Madonna – Like a Prayer||664507
e|Michael Jackson – Beat It||4763165
e|Rick Astley – Never Gonna Give You Up||3786363472
e|Culture Beat – Mr. Vain||17347911
e|Snap! – Rhythm Is a Dancer||3785942552
e|Scatman John – Scatman||99360002
e|Vengaboys – We Like to Party||1802244617
e|Los del Río – Macarena||990761
e|Scorpions – Wind of Change||927900
e|Queen – We Are the Champions||4092339021
e|Bryan Adams – Summer of ’69||88902741
e|Shakira – Hips Don’t Lie||3389132901
e|Black Eyed Peas – I Gotta Feeling||7706035
e|PSY – Gangnam Style||60726278
e|Ed Sheeran – Perfect||142986206
e|Billie Eilish – Bad Guy||655095912
e|Luis Fonsi – Despacito||623698142
e|Sabrina Carpenter – Espresso||2743578151
e|Alphaville – Forever Young||698274
e|Modern Talking – Cheri Cheri Lady||74249000
e|Bad Boys Blue – You’re a Woman||3717822162
r|Alla Pugatschowa – Der Maestro|Алла Пугачёва – Маэстро|129869058
r|Alla Pugatschowa – Altmodische Uhr|Алла Пугачёва – Старинные часы|129869056
r|Wesjolyje Rebjata – Rosafarbene Rosen|Весёлые ребята – Розовые розы|709151552
r|Muslim Magomajew – Königin der Schönheit|Муслим Магомаев – Королева красоты|1893811607
r|Alexander Serow – Du liebst mich|Александр Серов – Ты меня любишь|95307086
r|Igor Skljar – Komarowo|Игорь Скляр – Комарово|2053972397
r|Laima Vaikule – Noch ist nicht Abend|Лайма Вайкуле – Ещё не вечер|1201541282
r|Na-Na – Faina|На-На – Фаина|4198168532
r|Wladimir Kusmin – Hey, Schönheit|Владимир Кузьмин – Эй, красотка|122170816
r|Bravo – Der orange Schlips|Браво – Оранжевый галстук|110703080
r|Kino – Ich will Veränderungen|Кино – Перемен|491201142
n|Ruki Wwerch – Weine nicht|Руки Вверх – Чужие губы|510901962
n|Iwanuschki International – Wolken|Иванушки International – Тучи|1617848002
n|Werka Serdjutschka – Dancing Lasha Tumbai|Верка Сердючка – Dancing Lasha Tumbai|66321038
n|VIA Gra – Biologie|ВИА Гра – Биология|98168910
n|Sweri – Alles, was dich betrifft|Звери – Всё, что тебя касается|2599676352
n|Zivert – Beverly Hills||739241032
n|Little Big – UNO||900879392
n|Serebro – Mama Ljuba|SEREBRO – Мама Люба|65751950
n|Max Korzh – Schlicht|Макс Корж – Стилево|630344092
n|Dabro – Um Mitternacht|Dabro – Услышит весь район|1682816907
n|HammAli & Navai – Tanzt wie ein Schmetterling|HammAli & Navai – Пустите меня на танцпол|3566360411
n|Sergei Lasarew – Du bist die Einzige|Сергей Лазарев – Это всё она|1992857917`.split('\n').map(l=>l.split('|'));
