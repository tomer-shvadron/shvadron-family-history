const YV = id => 'https://collections.yadvashem.org/en/names/' + id;
const KENN = 'Kraków card file, February 1941';
const src = {
  family: ['Told by the family'],
  halM: ['A niece’s page for Mundek, 1999', YV(1138294)], halP: ['A page for Pepa by the same niece, 1999', YV(1166880)],
  resB: ['Zamość residents list, 1939–42'], resS: ['Zamość residents list, 1939–42'], resF: ['Zamość residents list, 1939–42'],
  sem: ['Study of police cases against Jews, 1945–56', 'https://czasopisma.ipn.gov.pl/index.php/pjs/article/download/2153/2312/3427'],
  stola: ['History of Jewish emigration from Poland', 'https://www.prchiz.pl/storage/app/media/2017/00/dariusz-stola/jewish-emigration-from-communist-poland.pdf'],
  paris: ['Study of a family that left in 1957', 'https://migrantknowledge.org/2021/03/29/knowledge-as-strategy-on-migratory-routes/'],
  route: ['Thesis on the 1956–60 emigration', 'https://ruj.uj.edu.pl//handle/item/287333'],
  graveS: ['His gravestone'], graveB: ['Her gravestone'],
  jawor: ['History of Jews in Jawor (Żydoteka Foundation)', 'https://zydowskidolnyslask.pl/miejscowosci/jawor/'], edu: ['Jewish schools archive inventory', 'https://www.jhi.pl/storage/file/core_files/2020/10/28/6b0f6f9e2987d26e52363c7a5e249bba/Wydzia__O_wiaty_303_IX.pdf'],
  hub: ['Bat-Sheva’s page for Chana, 1957', YV(657606)], pes: ['Bat-Sheva’s page for Pesza, 1957', YV(657590)], rej: ['Bat-Sheva’s page for Rejzl, 1957', YV(657593)],
  f226: ['Shimshon’s page for Fani, 1983', YV(1967583)], f225: ['Shimshon’s page for Fani, 1957', YV(1679206)],
  f194: ['Shimshon’s page for Jakub, 1983', YV(13751079)], f195: ['Shimshon’s page for Jakub, 1957', YV(13751079)],
  f212: ['Shimshon’s page for Markus, 1983', YV(590423)], f214: ['Shimshon’s page for Markus, 1957', YV(1363530)],
  f228: ['Shimshon’s page for Pepa, 1957', YV(499082)], f216: ['Shimshon’s page for Natan, 1983', YV(1976673)],
  f217: ['Shimshon’s page for Natan, 1957', YV(495682)], f233: ['Shimshon’s page for Roza, Natan’s wife, 1957', YV(938318)],
  f208: ['Shimshon’s page for Mina, 1983', YV(665130)], f220: ['Shimshon’s page for Salo, 1957', YV(1998826)],
  f232: ['Shimshon’s page for Roza (aunt), 1957', YV(1363535)], f155: ['Shimshon’s page for Oskar, 1957', YV(1998818)],
  f206: ['Shimshon’s page for Maniek, 1957', YV(1679350)], f204: ['Shimshon’s page for Lota, 1957', YV(1651224)],
  self: ['Yad Vashem combined record', YV(16051266)],
  kSalo: [KENN, YV(10115806)], kRosa: [KENN, YV(10115811)], kOskar: [KENN, YV(10115798)],
  osk1: ['Page by an acquaintance (1904)', YV(495652)], osk2: ['Page by an acquaintance (1910)', YV(1653972)],
  oskN: ['Page by a relative of Marian’s wife', YV(996087)], lotN: ['Page by a relative of Marian’s wife', YV(1107705)],
  adeN: ['Page by a relative of Marian’s wife', YV(1124025)],
  marS: ['Survivor registration', YV(7731478)], zof: ['Yad Vashem record', YV(13960398)], jan: ['Yad Vashem record', YV(13946108)],
  straty: ['Polish war-losses database', 'https://straty.pl/szukaj-osoby.php'],
  toz: ['TOZ archive inventory', 'https://collections.ushmm.org/findingaids/RG-15.107M_02_fnd_pl.pdf'],
  ter373: ['Tarnopol memorial book', 'https://www.jewishgen.org/yizkor/Ternopil/ter373.html'],
  ter403: ['Tarnopol memorial book, survivor’s letter', 'https://www.jewishgen.org/yizkor/Ternopil/ter403.html']
};
// fact = [label, text, sources, 'likely' when it is an inference]
const people = [
 {id:'shimshon', n:'Shimshon Shvadron', he:'שמשון שוודרון', c:'1910–1992', st:'Survived', rel:'Signed himself “Shimshon (Salek)” in 1983.', forms:['grave-shimshon'], f:[
  ['Born','October 1910, probably the Tarnopol area.',['family']],
  ['Parents','Mauritius (Moshe-Yehuda) and Fani. The gravestone matches the Yad Vashem pages, which confirms that he wrote them.',['graveS','self','family']],
  ['Home','Szeptyckich 25, Tarnopol. He gave this address for his mother, brothers and Mina, so it was probably his too.',['f226','f208'],'likely'],
  ['Headmaster','A Samson Szwadron headed the Peretz Jewish school in Jawor, south-west Poland, in about 1946–48. Samson is the Polish form of Shimshon, and this matches the family story that he was a Jewish school headmaster. A Szwadron also sat on the town’s Jewish committee.',['jawor','family'],'likely'],
  ['Also after the war','A “Szwadron Samson” filled in a membership form for the Jewish health society in Pieszyce, south-west Poland, in 1946–47. Pieszyce is in the same region as Jawor. I saw only the name in the index, not the form.',['toz'],'possible'],
  ['To Israel','Around 1957.',['family']],
  ['1957','Living in Be’er Sheva when a clerk filled in pages for him on 5 July.',['f225']],
  ['Leaving Poland','The family story: the police wanted to jail him for Zionist work, so they fled through France with their daughter in 1956 or 1957. I found no record naming him.',['family'],'possible'],
  ['For the story','Police kept files on former Zionists in Legnica, near Jawor, in 1949, and in Dzierżoniów, next to Pieszyce, in 1950–55. Marseille was one of the ports used in 1956–60, and another family left through Paris in spring 1957. He was in Israel by 5 July 1957.',['sem','route','paris','f225']],
  ['Against the story','By 1957 leaving for Israel was legal: over 30,000 people got exit permits that year, and few were refused. Most of the police cases against Zionists that I found began before 1954, so the threat may have come earlier than the departure.',['stola','sem']],
  ['1983','Living in Bat Yam when he wrote five more pages on 31 May.',['f226']],
  ['Died','19 June 1992 (18 Sivan 5752).',['graveS']],
  ['Not found','How and where he survived the war.',[]]],
  x:'Yad Vashem shows 1912 as his birth year, but neither form behind that record states it. I kept October 1910.'},
 {id:'batsheva', n:'Bat-Sheva Shvadron', he:'בת-שבע שוודרון', c:'1920–1991', st:'Survived', rel:'Shimshon’s wife. Her maiden name is known but left out of this public page.', forms:['grave-bat-sheva'], f:[
  ['Born','1920. She grew up in Zamość, Poland.',['family']],
  ['On a Zamość list','A Szejwa with her maiden name, single, born 1 August 1920 in Zamość, is on the list of the town’s Jewish residents at Spadek 22. The name, year and town all fit. The entry names no parents.',['resB'],'likely'],
  ['Parents','Shalom and Chaya-Rachya.',['graveB']],
  ['In the war','She and her family are thought to have fled to Russia. Her cousin Pesza is recorded in Vinnytsia, Soviet Ukraine, so part of the family did go east.',['family','pes'],'likely'],
  ['After the war','Kindergarten teacher at the Jewish school Shimshon headed; they met there. The Jawor school had a kindergarten group, and its staff lists for 1947–48 survive in Warsaw.',['family','edu'],'likely'],
  ['1957','On 5 July, the same day and address as Shimshon, she had 13 pages of testimony filled in: three for relatives, the rest for neighbours and friends from Zamość.',['hub','pes','rej']],
  ['Died','5 December 1991 (28 Kislev 5752), six months before Shimshon.',['graveB']]],
  x:'The clerk wrote her name as “Sheva”, and Yad Vashem indexes her as “Sheiva”, “Tova” and even “Shvagron”. That is why these pages are hard to find. She recorded no parents, brothers or sisters as murdered. Being on the residents list does not mean she stayed: another family of five on the same list matches one deported from Volhynia to the Urals in 1940.'},
 {id:'bparents', n:'Shalom and Chaya-Rachya', he:'שלום וחיה-רכיה', c:'Bat-Sheva’s parents', st:'Fate not found', rel:'Bat-Sheva’s parents.', forms:['grave-bat-sheva'], f:[
  ['Named','On Bat-Sheva’s gravestone. Their surname is left out of this public page.',['graveB','family']],
  ['Not found','Their dates and fate. I found neither of them on the Zamość residents list or in Soviet records.',[]]]},
 {id:'szandla', n:'Szandla Fajga', he:'', c:'Born 1914', st:'Fate not found', rel:'Probably Bat-Sheva’s sister.', forms:[], f:[
  ['Born','15 May 1914, Zamość. Single.',['resF']],['Work','Seamstress.',['resF']],
  ['Bat-Sheva’s sister','Same surname and same address, Spadek 22. The entry names no parents.',['resF','resB'],'likely']]},
 {id:'sura', n:'Sura', he:'', c:'Born 1917', st:'Fate not found', rel:'Probably Bat-Sheva’s sister.', forms:[], f:[
  ['Born','9 January 1917, Zamość. Single.',['resS']],
  ['Bat-Sheva’s sister','Same surname and same address, Spadek 22. The entry names no parents.',['resS','resB'],'likely']]},
 {id:'huber', n:'Chana and Avraham Huber', he:'חנה ואברהם הובר', c:'Chana born 1900', st:'Chana murdered', rel:'Bat-Sheva’s aunt and uncle.', forms:[657606], f:[
  ['Chana','Born 1900 in Tomaszów Lubelski and lived there. Three children.',['hub']],
  ['Died','Chana: Tomaszów, “1941”. I found no page for Avraham.',['hub']],
  ['How they are related','Bat-Sheva signed as Chana’s “sister’s daughter”, so Chana and Chaya-Rachya were probably sisters.',['hub'],'likely']]},
 {id:'rejzl', n:'Rejzl Huber', he:'רייזל הובר', c:'Born 1920', st:'Murdered', rel:'Bat-Sheva’s cousin.', forms:[657593], f:[
  ['Born','1920, Zamość. Parents Avraham and Chana.',['rej']],['Married','Her husband also perished. His name appears to be Leizer.',['rej']],['Died','Belzec, “1941”.',['rej']]]},
 {id:'pesza', n:'Pesza Huber', he:'פשה הובר', c:'Born 1921', st:'Murdered', rel:'Bat-Sheva’s cousin.', forms:[657590], f:[
  ['Born','1921, Zamość. Parents Avraham and Chana.',['pes']],['Married','Her husband also perished. The form does not name him.',['pes']],['Died','Vinnytsia, Soviet Ukraine, 1941.',['pes']]]},
 {id:'mina', n:'Mina (Minka) Shvadron', he:'מינקה, לבית קורנבייץ', c:'Born 1920', st:'Murdered', rel:'Probably Shimshon’s first wife. Née Kornweitz.', forms:[208], f:[
  ['Born','4 August 1920, Tarnopol.',['f208']],['Parents','Shmuel and Zahava.',['f208']],
  ['Home','Szeptyckich 25, Tarnopol, before and during the war.',['f208']],
  ['Married to Shimshon','He crossed out one word and wrote בעל, “husband”, as his relationship.',['f208'],'likely'],
  ['Children','None found. No Shvadron at Yad Vashem names Shimshon or Mina as a parent, and none of the pages he filed is for a child. That is not proof: the 1983 form he used for Mina has no space for children, and many children were never recorded.',['f208']]],
  x:'Yad Vashem’s index calls him her “son”, which is impossible: she was ten years younger. The form also names her spouse as “Moshe”, which I cannot explain.'},
 {id:'kornweitz', n:'Shmuel and Zahava Kornweitz', he:'שמואל וזהבה', c:'Mina’s parents', st:'Fate not found', rel:'Parents of Mina.', forms:[208], f:[
  ['Named','Only on Mina’s page. I found no page for either of them.',['f208']]]},
 {id:'moshe', n:'Moshe-Yehuda (Moritz) Shvadron', he:'משה-יהודה (מוריץ)', c:'Father', st:'Fate not found', rel:'Shimshon’s father.', forms:[194,225], f:[
  ['Named','As father on his sons’ pages, as Fani’s husband, and as “Mauritius” on Shimshon’s gravestone.',['f194','f212','f216','f225','graveS']],
  ['Origin','Probably Załoźce or nearby, where his son Markus and his probable brother Salo were born.',['f214','f220'],'likely'],
  ['Not found','Birth, death, and any page of testimony. Shimshon recorded his mother and brothers but, as far as I found, not his father.',[]]]},
 {id:'fani', n:'Fani Shvadron', he:'פני, לבית הולצמן', c:'Born 1870 or 1885', st:'Murdered', rel:'Shimshon’s mother. Née Holzman.', forms:[225,226], f:[
  ['Born (1957)','1870, Kopyczyńce.',['f225']],['Born (1983)','2 June 1885, Mszaniec.',['f226']],
  ['Parents','Moshe and Bunia.',['f226']],['Children','Four. That fits Jakub, Markus, Natan and Shimshon.',['f225']],
  ['Home','Szeptyckich 25, Tarnopol.',['f226']],['Died','Tarnopol, 1941.',['f225']]],
  x:'1870 fits sons born in 1896 and 1897; 1885 does not. The 1983 page names her spouse as “Yaakov”, but he wrote the same name on all three brothers’ pages, so it looks like a slip.'},
 {id:'holzman', n:'Moshe and Bunia Holzman', he:'משה ובוניה', c:'Fani’s parents', st:'Fate not found', rel:'Shimshon’s grandparents on his mother’s side.', forms:[226], f:[
  ['Named','Only as Fani’s parents.',['f226']],
  ['Roza’s parents too','If Roza was Fani’s sister, they were also her parents.',['osk1','f232'],'likely']]},
 {id:'natan', n:'Natan (Nadek) Shvadron', he:'נתן', c:'Born 1903 or 1909', st:'Murdered', rel:'Shimshon’s brother. Also written Nataniel.', forms:[216,217], f:[
  ['Born','9 February 1903 (1983 page) or 1909 (1957 page), Tarnopol.',['f216','f217']],
  ['Work and home','A clerk living in Lwów with his wife Roza.',['f217']],['Died','Belzec, “1941”.',['f217']],
  ['Zionist society','A Nathan Schwadron is listed among murdered members of Bar Kokhba, Tarnopol’s academic Zionist society. Same name and town, but no age or parents.',['ter373'],'likely']],
  x:'The 1983 page puts him at Szeptyckich 25, Tarnopol, instead of Lwów.'},
 {id:'rozaN', n:'Roza Shvadron', he:'רוזה', c:'Born 1910', st:'Murdered', rel:'Natan’s wife.', forms:[233,217], f:[
  ['Born','1910, Tarnopol.',['f233']],['Home','Lwów.',['f233']],['Died','Belzec, “1941”.',['f233']],
  ['Maiden name','Indexed as “Ruben”. The handwriting is unclear to me.',['f217']],
  ['Father','The form says “not known”.',['f233']]]},
 {id:'markus', n:'Markus (Mundek) Shvadron', he:'מרדכי (מונדק)', c:'Born 1897', st:'Murdered', rel:'Shimshon’s brother. Hebrew name Mordechai.', forms:[212,214], f:[
  ['Born','8 July 1897, Tarnopol (1983 page) or 1898, Załoźce (1957 page).',['f212','f214']],['Work','Teacher.',['f214']],
  ['Home','Szeptyckich 25, Tarnopol.',['f212']],['Died','Belzec, “1941”.',['f214']],
  ['Katowice','A niece recorded a teacher called Mundek Szwadron, born in Tarnopol and married to Pepa. He lived in Katowice before the war, was in Tarnopol during it, and was “taken in transport”, perhaps in 1943.',['halM'],'likely']]},
 {id:'pepa', n:'Pepa Shvadron', he:'פפה', c:'Born 1900 or 1910', st:'Murdered', rel:'Markus’s wife.', forms:[228], f:[
  ['Born','1900, Tarnopol.',['f228']],['Died','Belzec, “1941”.',['f228']],['Maiden name','Rossman, daughter of Samuel and Regina née Springer. This page gives her birth year as 1910.',['halP'],'likely']]},
 {id:'jakub', n:'Jakub (Kuba) Shvadron', he:'יעקב (קובה)', c:'Born 1896', st:'Murdered', rel:'Shimshon’s brother.', forms:[194,195], f:[
  ['Born','10 March 1896 (1983 page) or 1887 (1957 page), Tarnopol.',['f194','f195']],['Work','Clerk.',['f195']],
  ['Home','Szeptyckich 25, Tarnopol.',['f194']],['Died','Belzec, “1941”.',['f195']],['Wife','None named in 1957.',['f195']]]},
 {id:'roza', n:'Roza Szwadron', he:'רוזה, לבית הולצמן', c:'Born 1872 or 1885', st:'Murdered', rel:'Shimshon’s aunt. Née Holzman.', forms:[232,'157-mother-line'], f:[
  ['Born','1872 (German card) or 1885, Kopyczyńce (1957 page).',['kRosa','f232']],
  ['Home','Kołłątaja 12, Kraków, in February 1941.',['kRosa']],['Children','Four.',['f232']],['Died','Płaszów, “1941”.',['f232']],
  ['Maiden name','Holzman, on an acquaintance’s page for her son Oskar.',['osk1']],
  ['Fani’s sister','Same maiden name, same birthplace, and Shimshon called himself her “sister’s son”.',['f232','f225','osk1'],'likely']],
  x:'Yad Vashem’s index gives her place of death as Pleszew. The form reads Płaszów.'},
 {id:'salo', n:'Salo (Salomon) Szwadron', he:'סלו', c:'Born 1872 or 1883', st:'Murdered', rel:'Shimshon’s uncle.', forms:[220], f:[
  ['Born','1872 (German card) or 1883, “Złoszcze”, almost certainly Załoźce (1957 page).',['kSalo','f220']],
  ['Home and work','Clerk. Kołłątaja 12, Kraków, in February 1941.',['f220','kSalo']],['Children','Four.',['f220']],['Died','Płaszów, “1941”.',['f220']],
  ['Moshe-Yehuda’s brother','He shared the surname, and Shimshon called his children cousins. No source says “brother” outright.',['f220','f155'],'likely']]},
 {id:'adela', n:'Adela Szwadron', he:'אדלה', c:'Born about 1905', st:'Murdered', rel:'Probably Shimshon’s cousin.', forms:[], f:[
  ['Details','Clerk, single, Kraków. About 38 when murdered, about 1943–44.',['adeN']],
  ['Salo and Roza’s daughter','Recorded as a sister of Marian. Salo and Roza had four children, and Shimshon wrote pages for only three.',['adeN','f220'],'likely']]},
 {id:'lota', n:'Lota (Lotka) Szwadron', he:'לוטה', c:'Born 1910', st:'Murdered', rel:'Shimshon’s cousin.', forms:[204], f:[
  ['Born','1910, Kraków.',['f204']],['Work','Clerk.',['f204']],['Family','Married. In place of her husband’s name the form says “perished”.',['f204']],
  ['Died','Płaszów, “1941” (Shimshon), or 1943, aged about 30 (other page).',['f204','lotN']]]},
 {id:'oskar', n:'Oskar Jakub Szwadron', he:'אוסקר', c:'Born 1904', st:'Murdered', rel:'Shimshon’s cousin. Officially Ozjasz Jakub.', forms:[155,'157-mother-line'], f:[
  ['Born','24 January 1904, Beremowce, Zborów district.',['kOskar']],['Parents','Salomon and Rosa.',['kOskar']],
  ['Work','Pharmacist. Shimshon placed him in Chorzów.',['kOskar','f155']],['Home','Kołłątaja 12, Kraków, in February 1941. Divorced.',['kOskar']],
  ['In the war','Later in Bochnia, according to an acquaintance.',['osk1']]],
  x:'Four people recorded his death differently: Majdanek “1941” (Shimshon), Belzec, Bochnia, and 1943 with no place. Birth years run from 1904 to 1910; the 1941 card is the strongest.'},
 {id:'marian', n:'Dr. Marian (Maniek) Szwadron', he:'מניק', c:'About 1900–1965', st:'Survived', rel:'Shimshon’s cousin. Probably also called Maurycy.', forms:[206], f:[
  ['Shimshon’s version','Maniek, a doctor in Łódź, born Kraków 1905, murdered at Majdanek “1941”.',['f206']],
  ['Survivor record','Marjan Szwadron, a physician from Łódź, born Kraków 1900. Liberated in Slatina, Romania. Died in Łódź in 1965.',['marS']],
  ['Same man','Surname, nickname, profession, birthplace and city all fit. Only the birth year differs.',['f206','marS'],'likely'],
  ['1946 papers','A “Schwadron Maurycy” filled in a staff questionnaire for the Jewish health society. The war-losses database calls Janina’s father Maurycy.',['toz','straty'],'likely']],
  x:'If this is right, Shimshon still believed in 1957 that his cousin was dead, while Marian was living in Łódź.'},
 {id:'zofia', n:'Zofia Szwadron', he:'זופיה, לבית הירשברג', c:'Born 1903', st:'Murdered', rel:'Marian’s wife. Née Hirszberg.', forms:[], f:[
  ['Born','27 May 1903 (Yad Vashem) or 30 January 1903 (war-losses database), Łódź.',['zof','straty']],['Work','Teacher.',['zof']],
  ['Link to this family','Marian’s wife is documented. She belongs here only if Marian is the cousin Shimshon called Maniek.',['zof','marS','f206'],'likely'],
  ['Died','1944; one record says 29 August. Yad Vashem also lists her among Łódź ghetto inmates.',['zof','straty']]]},
 {id:'hirszberg', n:'Władysław and Roza Hirszberg', he:'', c:'Zofia’s parents', st:'Fate not found', rel:'Parents of Zofia. Roza’s maiden name was Wiślicki.', forms:[], f:[
  ['Named','Only as Zofia’s parents. The mother also appears as Rojza or Faiga.',['zof','straty']]]},
 {id:'janina', n:'Janina Szwadron', he:'ינינה', c:'1932–1944', st:'Murdered', rel:'Marian and Zofia’s daughter.', forms:[], f:[
  ['Born','10 February 1932, Łódź.',['jan','straty']],['Died','1944, aged 12; one record says 10 September.',['jan','straty']]]},
 {id:'dad', n:'Their son', he:'', c:'Living family', st:'Family', rel:'Son of Shimshon and Bat-Sheva.', forms:[], f:[
  ['Name','Left out, because this page is on the public web. I did not research living relatives.',[]]]},
 {id:'you', n:'Their grandchild', he:'', c:'Living family', st:'Family', rel:'Grandchild of Shimshon and Bat-Sheva.', forms:[], f:[['Name','Left out, because this page is on the public web.',[]]]},
 {id:'aunt', n:'Their daughter', he:'', c:'Daughter', st:'Family', rel:'Daughter of Shimshon and Bat-Sheva.', forms:[], f:[['Name','Left out, because this page is on the public web.',[]]]}
];

const life = [
 ['October 1910','Shimshon is born, probably in the Tarnopol area','Told by the family.',''],
 ['1920','Bat-Sheva is born; she grows up in Zamość','Told by the family.',''],
 ['Before 1939','Family home at Szeptyckich 25, Tarnopol','From the 1983 pages.',''],
 ['1939–1945','No record of either of them','She is thought to have fled to Russia. His mother, brothers and Mina were murdered. The memorial book counts 139 Jews alive in Tarnopol after liberation, and about 200 more who had been deported to Russia or drafted into the Soviet army.','gap'],
 ['1946–48','Probably headmaster in Jawor, Poland','A Samson Szwadron headed the Jewish school there. The family story says he met Bat-Sheva, a kindergarten teacher, at the school.','maybe'],
 ['1948–56','No record found','Police watched former Zionists in this part of Poland. I found no file that names him.','gap'],
 ['1956 or 1957','They leave through France','A family story: the police wanted to jail him for Zionist work. No record found yet, but the route was in use.','maybe'],
 ['By July 1957','In Israel','They were in Be’er Sheva by 5 July 1957.',''],
 ['5 July 1957','They record their dead in Be’er Sheva','A clerk fills in eleven pages of testimony for him and thirteen for her.',''],
 ['31 May 1983','He records his family again in Bat Yam','Five pages in his own hand.',''],
 ['5 December 1991','Bat-Sheva dies','From her gravestone.',''],
 ['19 June 1992','Shimshon dies','From his gravestone.','']
];

const todo = [
 {id:'jhi', t:'The Jawor school files, 1946–48', top:1, w:'Jewish Historical Institute, Warsaw (genealogy department)', u:'https://www.jhi.pl/en/genealogy/contact-us',
  get:'Named staff lists of the school and its kindergarten. They could confirm them both, and perhaps give birth dates and where each spent the war.',
  why:'The inventory is online, but the files are not. The most promising are 1141 (kindergarten staff) and 1818 (personnel).',
  ask:'Dear Genealogy Department,\n\nI am looking for records of my parents / grandparents, who I believe worked at the Jewish school in Jawor, Lower Silesia, after the war.\n\nShimshon (Samson, Szymszon) Szwadron / Schwadron, born October 1910, probably in the Tarnopol area, son of Mojżesz-Jehuda (Maurycy) and Fani née Holzman. He was head of the school.\n\nBat-Sheva (Batszewa, Szejwa, Szewa) née [ADD MAIDEN NAME], born 1920 (possibly 1 August) in Zamość, daughter of Szalom / Szulim and Chaja. She was a kindergarten teacher.\n\nCould you please check, and send me copies of any pages that mention them:\n1. Collection 303/IX (Education Department), files 1135, 1136, 1138, 1139, 1140, 1141 and 1818: Jawor school and kindergarten, staff lists and personnel files.\n2. Collection 303/IX, files 870–892: personnel files of employees.\n3. Collection 324 (TOZ), file 1023, Pieszyce, membership declarations 1946–1947: Szwadron Samson.\n4. Collection 324 (TOZ), files 931–933: Jawor branch, indexes of persons.\n5. Collection 324 (TOZ), file 394: Schwadron Maurycy, probably his cousin, a physician from Łódź.\n6. Any survivor registration cards (CKŻP) for either of them, including any mention of an earlier marriage or children. His wife before the war was probably Mina née Kornweitz, born 4 August 1920 in Tarnopol.\n\nPlease let me know about any fees first.\n\nThank you.'},
 {id:'zamosc', t:'Bat-Sheva’s family in Zamość', top:1, w:'State Archive in Zamość', u:'https://www.zamosc.ap.gov.pl/',
  get:'Shows whether the Szejwa of Spadek 22 is Bat-Sheva, by naming her parents. It may also show the rest of the household.',
  why:'Yad Vashem shows only a summary of the residents list, with no parents for her. Birth records from 1920 are now old enough to be open.',
  ask:'Dear Sir or Madam,\n\nI am looking for records of my mother’s / grandmother’s family in Zamość.\n\nSzejwa (Bat-Sheva) [ADD MAIDEN NAME], born 1 August 1920 in Zamość, daughter of Szulim / Szalom and Chaja (Chaja Rachla or similar). Address around 1939: Spadek 22.\nProbable sisters at the same address: Szandla Fajga, born 15 May 1914, and Sura, born 9 January 1917.\n\nCould you please check:\n1. The Jewish birth records of Zamość for these three births.\n2. The marriage record of Szulim / Szalom [ADD SURNAME] and Chaja.\n3. The registers of residents for Spadek 22, and the lists of Jewish residents from 1939–1942.\n\nPlease let me know about any fees first.\n\nThank you.'},
 {id:'ushmm', t:'A free search by the US Holocaust Museum', top:1, w:'Holocaust Survivors and Victims Resource Center, Washington', u:'https://www.ushmm.org/remember/resources-holocaust-survivors-victims/individual-research',
  get:'Its staff search for free, including the Arolsen records I could not open. It also holds a copy of the Pieszyce file.',
  why:'Needs a personal request. Email: resource-center@ushmm.org.',
  ask:'Hello,\n\nI would like to request a search for my father / grandfather, Shimshon Shvadron (also Samson or Szymszon Szwadron / Schwadron, nickname Salek), born October 1910, probably in the Tarnopol area, Poland. Parents: Moshe-Yehuda (Moritz) and Fani née Holzman. He survived the Holocaust and came to Israel around 1957.\n\nPlease search the ITS Digital Archive and your other collections. Please also check RG-15.107M (TOZ, collection 324), file 1023, Pieszyce branch, membership declarations 1946–1947, for Szwadron Samson, and file 394 for Schwadron Maurycy.\n\nHis wife before the war was probably Mina née Kornweitz, born 4 August 1920 in Tarnopol. Please check for any children of theirs.\n\nPlease also search for his later wife, Bat-Sheva (Batszewa, Szejwa) née [ADD MAIDEN NAME], born 1920 in Zamość, daughter of Szalom / Szulim and Chaja. She may have spent the war in the Soviet Union, perhaps with sisters Szandla Fajga (born 1914) and Sura (born 1917).\n\nThank you.'},
 {id:'ipn', t:'Their emigration and police files, 1949–57', top:1, w:'Institute of National Remembrance (IPN), Poland', u:'https://archiwum.ipn.gov.pl/',
  get:'The best chance of proving the family story. A passport file can hold a photo, a life story and the reason for leaving. A police file would show whether he was watched as a Zionist.',
  why:'Its catalogue of people under surveillance has no Szwadron or Schwadron, but it does not cover everyone. The search of its full inventory ignores my queries. Ask the staff to check.',
  ask:'Dear Sir or Madam,\n\nI am looking for passport, emigration and security-police files of my father / grandfather. He left Poland for Israel in 1956 or 1957, probably through France. According to my family, the police wanted to imprison him for Zionist activity.\n\nName: Samson (Szymszon, Shimshon) Szwadron / Schwadron\nBorn: October 1910, probably in the Tarnopol area\nParents: Mojżesz-Jehuda (Maurycy) and Fani née Holzman\nWife: Bat-Sheva (Batszewa, Szejwa) née [ADD MAIDEN NAME], born 1920 in Zamość, daughter of Szalom / Szulim and Chaja\nDaughter: [add her name and birth date]\nPossible addresses: Jawor and Pieszyce (Piotrolesie), Lower Silesia, 1946–1948\nProfession: head of the Jewish school in Jawor, about 1946–1948\n\nI would also like to know whether his papers mention an earlier marriage (probably to Mina née Kornweitz, born 1920 in Tarnopol) or children.\n\nCould you please check, especially in the Wrocław branch:\n1. Passport and emigration files from 1949–1957, including refused applications.\n2. Files on people under surveillance, and any investigation or court case.\n3. Group files on former Zionists: “Starcy” (Wrocław, from 1947), “Walka”, “Czasowi” and “Niewierni” (Legnica, 1949), and “Jerozolima”, “Tel Aviv” and “Jordan” (Dzierżoniów, 1950–1955).\n\nPlease tell me how to obtain copies.\n\nThank you.'},
 {id:'birth49', t:'Their daughter’s birth certificate, and their marriage certificate', top:1, w:'Civil registry office in Jawor, um@jawor.pl', u:'https://www.gov.pl/web/izrael/uzyskanie-odpisow-akt-stanu-cywilnego-i-zaswiadczen',
  get:'Where the family lived after the war, and both parents’ names and ages. The marriage record may also show their birthplaces, and whether Shimshon was a widower.',
  why:'These records are not online. A brother can request her birth certificate, and a child or grandchild can request the marriage certificate, with no need to justify it. A nephew or niece would have to show a legal interest. Ask for the full copy (odpis zupełny, 33 zł each). The embassy in Israel cannot order it for you. Her birthplace is a guess: Jawor is where a Samson Szwadron was headmaster. The letter is in Polish; it asks for both records, and how to apply and pay from Israel.',
  ask:'Dzień dobry,\n\nproszę o wydanie odpisu zupełnego aktu urodzenia mojej siostry oraz odpisu zupełnego aktu małżeństwa naszych rodziców.\n\nWnioskodawca: [IMIĘ I NAZWISKO], ur. [DATA] w Izraelu, brat i syn wymienionych osób\nAdres: [ADRES]\nNumer paszportu: [NUMER]\n\n1. Akt urodzenia\nImię i nazwisko: [IMIĘ I NAZWISKO] (możliwe też: Schwadron)\nData urodzenia: [DATA]\nMiejsce urodzenia: prawdopodobnie Jawor lub inna miejscowość na Dolnym Śląsku\n\n2. Akt małżeństwa (około 1946–1949)\nMąż: Samson (Szymszon) Szwadron, ur. w październiku 1910, syn Mojżesza (Maurycego) i Fani z d. Holzman\nŻona: Batszewa (Szejwa) z d. [NAZWISKO PANIEŃSKIE], ur. 1920 w Zamościu, córka Szulima (Szaloma) i Chai\n\nJeśli aktów nie ma w Państwa urzędzie, proszę o informację, czy można je odszukać w innych urzędach, na przykład w Pieszycach, Dzierżoniowie, Legnicy lub Wrocławiu.\n\nProszę też o informację:\n- czy mogę złożyć wniosek korespondencyjnie z Izraela i jakie dokumenty dołączyć,\n- na jaki rachunek wpłacić opłatę skarbową,\n- czy odpisy można wysłać na mój adres w Izraelu lub doręczyć przez konsula.\n\nZ poważaniem,\n[PODPIS]'},
 {id:'mina', t:'A marriage or child of Shimshon and Mina', w:'Civil Registry Office, Warsaw (registers from former eastern Poland)', u:'https://warszawa19115.pl/en/-/ksiegi-aktow-stanu-cywilnego-znajdujace-sie-w-usc-m-st-warszawy-ksiegi-zabuzanskie',
  get:'A marriage record would prove Mina was his wife. A birth record would show whether they had a child.',
  why:'These registers are not online, and many are missing. Marriages open after 80 years and births after 100, so a close relative may have to ask. The AGAD archive also lists Tarnopol births for 1919–1938 with some marriage certificates.',
  ask:'Dear Sir or Madam,\n\nI am looking for Jewish civil records from Tarnopol, about 1937–1943.\n\nHusband: Samson (Szymszon) Szwadron / Schwadron, born October 1910, son of Mojżesz-Jehuda (Maurycy) and Fani née Holzman.\nWife: Mina (Minka) née Kornweitz, born 4 August 1920 in Tarnopol, daughter of Samuel (Szmuel) and Zahava (perhaps Golda or Złata).\nAddress: Szeptyckich 25, Tarnopol.\n\nCould you please check for:\n1. Their marriage record.\n2. The birth record of any child of theirs.\n\nI am a direct descendant of Samson Szwadron. Please tell me which documents you need from me, and about any fees.\n\nThank you.'},
 {id:'krakow', t:'The Kraków cards, with photographs', w:'National Archives in Kraków, or Yad Vashem', u:'https://ank.gov.pl/en/contact/',
  get:'Possibly photographs of Salo, Roza and Oskar. The file is described as including photographs.',
  why:'Yad Vashem’s site shows the text of these cards, not the cards. Ask for the Kennkarte card file of Kraków’s Jews, nos. 3001–3256, February 1941: Salomon, Rosa and Ozjasz Jakub Schwardron (spelled this way), Kołłątaja 12.'},
 {id:'gesher', t:'The 1910 Tarnopol Jewish census', w:'Gesher Galicia, All Galicia Database', u:'https://search.geshergalicia.org/',
  get:'Ages, birthplaces and relationships of the household. The census surname list includes Schwadron.',
  why:'The search page never loaded for me. Try it in a normal browser: Schwadron, Szwadron, Holzman and Kornweitz, with Tarnopol, Załoźce and Kopyczyńce.'},
 {id:'births', t:'Tarnopol birth certificates', w:'AGAD archive, Warsaw, listed by Gesher Galicia', u:'https://www.geshergalicia.org/vital-records',
  get:'Possibly birth certificates for Shimshon and his brothers, which would settle their parents and dates.',
  why:'Listed, but not online. Ask for fond 424, files 151 and 165; their ranges include 1896–1907 and 1910.'},
 {id:'arolsen', t:'Arolsen Archives', w:'Online search and inquiry form', u:'https://arolsen-archives.org/en/archive/inquiry/',
  get:'Camp, displaced-person and tracing records.',
  why:'The site opened but would not run my searches. Try Szwadron and Schwadron with Samson, Szymszon and Salek.'},
 {id:'israel', t:'Their arrival in Israel', w:'Israel State Archives lists, searchable free on MyHeritage', u:'https://www.myheritage.com/wiki/Israeli_immigration_records',
  get:'The arrival date and the name of the ship. A ship from Marseille would support the France part of the story.',
  why:'The State Archives site blocked me, and MyHeritage blocks automated access. Search the immigration lists for 1919–1974, for שוודרון, שבדרון and Szwadron, arriving 1956–57. The Population and Immigration Authority should hold their personal files, for close family only.'},
 {id:'jdc', t:'Emigrant cards from Paris', w:'JDC Archives Names Index', u:'https://names.jdc.org/',
  get:'Whether a Jewish aid office in Paris helped them. The cards can show birth dates, relatives and destination.',
  why:'The site blocked me. It is free to search in a normal browser. Try Szwadron, Schwadron and Shvadron. It includes about 30,000 cards from the Paris emigration office.'},
 {id:'trees', t:'Family-tree sites', w:'MyHeritage and Geni', u:'https://www.myheritage.com/',
  get:'Trees by unknown relatives, perhaps from Salo’s or the Holzman side.',
  why:'Both block automated access. Search Szwadron with Łódź and Kraków, Holzman with Kopyczyńce, and Bat-Sheva’s maiden name with Zamość.'},
 {id:'soviet', t:'Soviet army and prisoner records', w:'Pamyat Naroda and Memorial', u:'https://pamyat-naroda.ru/',
  get:'Evidence that he was in the Red Army or a Soviet camp.',
  why:'Both refused or timed out. Search Швадрон with Самсон, Шимшон or Семён, born 1910.'},
 {id:'papers', t:'Israeli newspapers', w:'National Library of Israel', u:'https://www.nli.org.il/en/newspapers',
  get:'Death notices, or “searching for relatives” notices from the late 1950s.',
  why:'Blocked for me. Search שוודרון, שבדרון and שודרון with באר שבע or בת ים.'},
 {id:'scans', t:'Three scanned inventories', w:'Jewish Historical Institute, Warsaw', u:'https://www.jhi.pl/en/collections/inventories',
  get:'Name lists of Jews who emigrated from Poland with help from Jewish organisations.',
  why:'They are scanned images that I could not search as text: HIAS (351), the Emigration Department (303/XIV) and TOZ (324). They have to be read by eye.'}
];

const clash = [
 ['Fani’s birth','1870, Kopyczyńce (1957)','2 June 1885, Mszaniec (1983)','1870: her sons were born in 1896–97'],
 ['Shimshon’s birth','October 1910 (family)','1912 (Yad Vashem index)','1910: neither form behind the index states a date'],
 ['Jakub’s birth','1887 (1957)','10 March 1896 (1983)','1896: a full date, in his own hand'],
 ['Natan’s birth','1909 (1957)','9 February 1903 (1983)','1903, for the same reason'],
 ['Pepa’s birth','1900 (Shimshon, 1957)','1910 (her family, 1999)','Open'],
 ['Mundek and Pepa’s home','Tarnopol (Shimshon)','Katowice before the war (her family)','Probably both: Katowice, then back to Tarnopol'],
 ['Natan’s home','Lwów (1957)','Tarnopol (1983)','Open. He may have moved'],
 ['Salo’s and Roza’s births','1883 and 1885 (1957)','1872 for both (1941 card)','1872: official, and recorded in their lifetime'],
 ['Shimshon’s tie to his brothers','“Brother” (1957)','“Son” (1983)','Brother: the parents’ names match'],
 ['Deaths in Belzec','“1941” on his pages','Killing there began in March 1942','1942 is more likely']
];

const others = [
 ['Bat-Sheva’s neighbours and friends, Zamość',[
  ['Majta Drong','Born 1884. Neighbour, wife of Baruch.',YV(657186)],
  ['Daniel and Reizl Drong','Born 1904 and 1906. Neighbours. Their son Moshe was 8.',YV(1537561)],
  ['Judko Jidel and Roza Drong','Born 1907 and 1910. Neighbours. He was a butcher.',YV(809618)],
  ['Boruch Ajler','Born 1888. Teacher and neighbour.',YV(1291645)],
  ['Alte Ajler','Born 1914. Friend, daughter of Boruch.',YV(1291644)],
  ['Rywka Felsztejn','Born 1920. Friend.',YV(1613431)],
  ['Jakob Felsztejn','Born 1917. Friend.',YV(745449)],
  ['Lea Zycer','Born 16 September 1920. Friend.',YV(15815793)]]],
 ['Possible post-war traces',[
  ['Szwadron S. M.','Relief-parcel letters, Poland, 1946–48. Could be Shimshon.','https://collections.ushmm.org/findingaids/RG-15.246_01_fnd_en.pdf'],
  ['Marek Szwadron','Health society member, Wrocław, 1946–47.',src.toz[1]]]],
 ['From Załoźce, his family’s town',[
  ['Leon Schwadron','Born April 1894. Parents Moses and Brana. Lived in Lwów, murdered 1943.',YV(590422)],
  ['Salo (Shlomo) Schwadron','Born 1895. Father Shalom Shachne, mother Golda. Postman, died in Tarnopol.',YV(1920880)],
  ['Herman Schwadron','Clerk in Kraków. Murdered at Belzec, 1942.',YV(1679533)],
  ['Osias Schwadron','Born 1874. Parents Leizer and Iuta. Merchant in Vienna.',YV(1654128)],
  ['Hilel Schwadron','Born 1907, lived in Vienna.',YV(573579)],
  ['Reuven Schwadron','Born 1920, lived in Vienna.',YV(1394868)],
  ['Moshe Schwadron','Born 1922, lived in Vienna.',YV(1394864)],
  ['Markus Berisch Schwadron','A creditor in an 1887 court notice.','http://www.olejow.pl/readarticle.php?article_id=1070'],
  ['Osias Schwadron','Lost an insurance policy in 1913. May be the merchant above.','http://www.olejow.pl/readarticle.php?article_id=1069'],
  ['Leizor Berisch Szwadron','Born 1902. Parents Aron and Scheindla.','http://www.olejow.pl/readarticle.php?article_id=1017']]],
 ['In and around Tarnopol',[
  ['Malka Ort, née Shvadron','Born Złoczów 1885. Parents Yosef and Sara. Lived in Tarnopol.',YV(1378111)],
  ['Mordechai Shvadron','Born Mikulince 1898. Parents Eliahu and Sheiva.',YV(5234553)],
  ['Sabina Reiss, née Shvadron','Born Mikulince 1905. Parents Eli and Golda.',YV(2028055)],
  ['Ida Schwadron','Born Tarnopol 1876. Deported from Vienna, February 1941.',YV(9599069)],
  ['Chawa Szwadron, née Distenfeld','Lived in Zbaraż.',YV(665117)],
  ['Josephine Schwadron','Born Tarnopol, 23 March 1901. Married Herman Thorn, New York.','https://ics.uci.edu/~dhirschb/genealogy/Krakow/Families/Thorn.html'],
  ['Moses Rafael Schwadron','Zborów, born 1890. Parents Tzvi Efraim and Lea.',YV(938328)],
  ['Shmuel Schwadron','Zborów, born 1895. Parents Tzvi Efraim and Lea.',YV(523115)]]],
 ['Kornweitz of Tarnopol, Mina’s maiden name',[
  ['Moris Kornweitz','Born 1883.',YV(13928845)],
  ['Minna Kornweitz','Born 1898.',YV(13971849)],
  ['Oskar Kornweitz','Born 1926.',YV(13971851)],
  ['Gabriel Kornweitz','Son of Moris and Mina. Alive after the war.',YV(16917124)],
  ['Loni Kornweitz','Born 1920. Parents Misha and Bela.',YV(903986)]]]
];
