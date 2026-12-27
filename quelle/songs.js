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
n|Sergei Lasarew – Du bist die Einzige|Сергей Лазарев – Это всё она|1992857917
d|Nena – Nur geträumt||3786035262
d|Die Toten Hosen – Hier kommt Alex||142393465
d|Die Toten Hosen – Eisgekühlter Bommerlunder||1749459447
d|Die Ärzte – Junge||1006111382
d|Die Ärzte – Zu spät||1095340722
d|Die Prinzen – Alles nur geklaut||3808712202
d|Die Prinzen – Millionär||3783349982
d|Udo Lindenberg – Sonderzug nach Pankow||136432688
d|Udo Lindenberg – Cello||699007
d|Herbert Grönemeyer – Bochum||3159923
d|Herbert Grönemeyer – Flugzeuge im Bauch||3159915
d|Opus – Live Is Life||15379465
d|Falco – Jeanny||139898631
d|Klaus Lage – 1000 und 1 Nacht||2572286372
d|Purple Schulz – Verliebte Jungs||4293647842
d|Ideal – Blaue Augen||725925
d|Spliff – Carbonara||582479
d|Markus – Ich will Spaß||5336565
d|Fräulein Menke – Hohe Berge||140344157
d|Rio Reiser – König von Deutschland||869747
d|Reinhard Mey – Über den Wolken||3297738
d|Jürgen Marcus – Eine neue Liebe ist wie ein neues Leben||539083782
d|Marianne Rosenberg – Er gehört zu mir||1048291
d|Chris Roberts – Du kannst nicht immer 17 sein||664403992
d|Tony Marshall – Schöne Maid||3785428612
d|Mickie Krause – Schatzi, schenk mir ein Foto||3375768031
d|Matthias Reim – Ich hab’ geträumt von dir||3786129002
d|Roland Kaiser – Joana||3552220221
d|Andrea Berg – Ja, ich will||4003400141
d|Helene Fischer – Phänomen||14176727
d|Vanessa Mai – Ich sterb für dich||122886242
d|Rammstein – Sonne||14381638
d|Rammstein – Du hast||630595142
d|Revolverheld – Ich lass für dich das Licht an||95107830
d|Silbermond – Das Beste||15478334
d|Wir sind Helden – Denkmal||3090905
d|Rosenstolz – Liebe ist alles||134946088
d|Xavier Naidoo – Dieser Weg||2008975647
d|Clueso – Gewinner||937040012
d|Philipp Poisel – Eiserner Steg||1754064117
d|Johannes Oerding – An guten Tagen||652578862
d|Wincent Weiss – Musik sein||347321671
d|Mark Forster – Au Revoir||78304783
d|Namika – Je ne parle pas français||479680632
d|Nico Santos – Rooftop||410098502
d|Alligatoah – Willst du||1753937087
d|Marteria – Lila Wolken||585140732
d|Sido – Bilder im Kopf||2124682767
d|AnnenMayKantereit – Oft gefragt||109701654
d|Kerstin Ott – Die immer lacht||1939650897
d|Ayliva – Hässlich||2404013495
d|Peter Fox – Alles neu||2200204
e|The Beatles – Hey Jude||116348632
e|The Beatles – Let It Be||116348656
e|The Rolling Stones – Paint It Black||7818900
e|Elvis Presley – Jailhouse Rock||1045565
e|Elvis Presley – Suspicious Minds||1055776
e|John Lennon – Imagine||7193834
e|Eagles – Hotel California||426703682
e|Led Zeppelin – Stairway to Heaven||88003859
e|Deep Purple – Smoke on the Water||121716038
e|Queen – Don’t Stop Me Now||4092329741
e|Queen – Radio Ga Ga||4092326601
e|Guns N’ Roses – Sweet Child O’ Mine||518458172
e|Nirvana – Smells Like Teen Spirit||13693497
e|Metallica – Nothing Else Matters||136408148
e|AC/DC – Thunderstruck||92720102
e|Kiss – I Was Made for Lovin’ You||2267042
e|Journey – Don’t Stop Believin’||625643
e|Foreigner – I Want to Know What Love Is||977948
e|The Police – Every Breath You Take||2525864
e|U2 – With or Without You||347363311
e|Depeche Mode – Enjoy the Silence||68515055
e|Pet Shop Boys – It’s a Sin||1912802487
e|Duran Duran – Wild Boys||3130438
e|Irene Cara – Flashdance... What a Feeling||62419007
e|Kenny Loggins – Footloose||134012978
e|Ray Parker Jr. – Ghostbusters||969252
e|Bonnie Tyler – Total Eclipse of the Heart||5404547
e|Kim Wilde – Kids in America||2891799832
e|Laura Branigan – Self Control||4288159
e|Baltimora – Tarzan Boy||3389903
e|Desireless – Voyage, voyage||4298172
e|Kaoma – Lambada||309174
e|Michael Jackson – Thriller||555639
e|Prince – Purple Rain||374283061
e|Stevie Wonder – Superstition||596034702
e|Earth, Wind & Fire – September||487484142
e|ABBA – Gimme! Gimme! Gimme!||884041
e|ABBA – The Winner Takes It All||884035
e|Céline Dion – My Heart Will Go On||14552280
e|Whitney Houston – I Will Always Love You||7675403
e|Cher – Believe||786717
e|Robbie Williams – Angels||3138729
e|Robbie Williams – Feel||3098217
e|Oasis – Wonderwall||985745702
e|The Cranberries – Zombie||980117
e|Corona – The Rhythm of the Night||3685508042
e|Dr. Alban – It’s My Life||3801448032
e|2 Unlimited – No Limit||134706074
e|Ace of Base – All That She Wants||94676692
e|Daft Punk – Get Lucky||66609426
e|Darude – Sandstorm||11390027
e|O-Zone – Dragostea Din Tei||1411240392
e|Las Ketchup – Aserejé||476739462
e|Eminem – Lose Yourself||1109731
e|Beyoncé – Crazy in Love||609244
e|Linkin Park – In the End||676183
e|Red Hot Chili Peppers – Californication||725274
e|The White Stripes – Seven Nation Army||1153182282
e|Lady Gaga – Bad Romance||4601933
e|Katy Perry – Firework||17135111
e|Bruno Mars – Just the Way You Are||7216935
e|Adele – Someone Like You||1174603092
e|Gotye – Somebody That I Used to Know||119615552
e|Carly Rae Jepsen – Call Me Maybe||16670786
e|Taylor Swift – Shake It Off||602092492
e|Justin Timberlake – Can’t Stop the Feeling!||132635830
e|OneRepublic – Counting Stars||65759979
e|Tones and I – Dance Monkey||739870792
e|Lewis Capaldi – Someone You Loved||582143242
e|Måneskin – Beggin’||437046332
e|Lil Nas X – Old Town Road||699056192
e|Ava Max – Sweet but Psycho||539562302
e|ROSÉ – APT.||3050380851
e|Teddy Swims – Lose Control||2319265555
e|Band Aid – Do They Know It’s Christmas?||2261797
e|Brenda Lee – Rockin’ Around the Christmas Tree||593706102
e|Bobby Helms – Jingle Bell Rock||24136701
e|Paul McCartney – Wonderful Christmastime||640963102
e|Dean Martin – Let It Snow!||4304510
r|Alla Pugatschowa – Könige können alles|Алла Пугачёва – Всё могут короли|129740556
r|Sofia Rotaru – Mond, Mond|София Ротару – Луна, луна|4293179372
r|Semljane – Kaskadeure|Земляне – Каскадёры|2545972932
r|Mirage – Der neue Held|Мираж – Новый герой|4110016941
r|Mirage – Sterne warten auf uns|Мираж – Звёзды нас ждут|4110017261
r|Kombinazija – American Boy|Комбинация – American Boy|116117522
r|Kombinazija – Zwei Stück Wurst|Комбинация – Два кусочека колбаски|3075943611
r|Tatjana Owsijenko – Kapitän|Татьяна Овсиенко – Капитан|1140433362
r|Irina Allegrowa – Kaiserin|Ирина Аллегрова – Императрица|1776278087
r|Irina Allegrowa – Fotografie 9 × 12|Ирина Аллегрова – Фотография 9х12|1655004062
r|Natascha Koroljowa – Kleines Land|Наташа Королёва – Маленькая страна|850534852
r|Philipp Kirkorow – Einzige|Филипп Киркоров – Единственная|122177474
r|Michail Schufutinski – Dritter September|Михаил Шуфутинский – Третье сентября|70661963
r|Ljube – Pferd|Любэ – Конь|1606955212
r|Ljube – Kombat|Любэ – Комбат|1606955222
r|DDT – Was ist Herbst|ДДТ – Что такое осень|2738179801
r|Alisa – Himmel der Slawen|Алиса – Небо славян|82445408
r|Tschaif – Oh-jo|Чайф – Ой-йо|2194036227
r|Tschaif – Argentinien – Jamaika 5:0|Чайф – Аргентина – Ямайка 5:0|2203473387
r|Kino – Ruhige Nacht|Кино – Спокойная ночь|491201822
r|Kino – Kuckuck|Кино – Кукушка|491201752
r|Nautilus Pompilius – Flügel|Наутилус Помпилиус – Крылья|105436936
r|Nautilus Pompilius – Spaziergang auf dem Wasser|Наутилус Помпилиус – Прогулки по воде|102529062
r|Bravo – Wassja|Браво – Вася|110702922
r|Aria – Straße der Rosen|Ария – Улица роз|75147956
r|Aria – Verlorenes Paradies|Ария – Потерянный рай|69041058
n|Serebro – Song #1|Serebro – Song #1|65751941
n|Splin – Romanze|Сплин – Романс|143769148
n|Bi-2 – Oberst|Би-2 – Полковнику никто не пишет|76271131
n|Bi-2 – Mein Rock ’n’ Roll|Би-2 – Мой рок-н-ролл|660860082
n|Leningrad – Exponat|Ленинград – Экспонат|921718382
n|Korol i Schut – Der Förster|Король и Шут – Лесник|2603529472
n|Sweri – Regen aus Pistolen|Звери – Дожди-пистолеты|2599676292
n|Ranetki – Über dich|Ранетки – О тебе|1067302982
n|Fabrika – Meer ruft|Фабрика – Море зовёт|1606956702
n|Dima Bilan – Du musst da sein|Дима Билан – Ты должна рядом быть|1112368872
n|Ani Lorak – Sonne|Ани Лорак – Солнце|2125988397
n|Max Barskih – Nebel|Макс Барских – Туманы|1733230467
n|Max Barskih – Unehrlich|Макс Барских – Неверная|132950892
n|Artik & Asti – Nummer 1|Artik & Asti – Номер 1|349671791
n|Artik & Asti – Traurige Tanzfläche|Artik & Asti – Грустный дэнс|694298892
n|Jegor Kreed – Die Allerbeste|Егор Крид – Самая самая|101767581
n|Timati – Aubergine|Тимати – Баклажан|2121798027
n|MakSim – Zärtlichkeit|МакSим – Нежность|3430972981
n|Jolka – Um dich herum|Ёлка – Около тебя|770837052
n|Polina Gagarina – Kuckuck|Полина Гагарина – Кукушка|2502327131
n|Polina Gagarina – A Million Voices|Полина Гагарина – A Million Voices|2502327141
n|Zivert – Credo|Zivert – Credo|739241052
n|Rauf & Faik – Kindheit|Rauf & Faik – Детство|1394206342
n|2Maschi – Mama, ich tanze|#2Маши – Мама, я танцую|2390556445
n|Slawa Marlow – Ich betrinke mich wieder|Slava Marlow – Снова я напиваюсь|1938560197
n|INSTASAMKA – Für Geld ja|INSTASAMKA – За деньги да|2072525237
n|Jamala – 1944|Jamala – 1944|2104555137`.split('\n').map(l=>l.split('|'));
