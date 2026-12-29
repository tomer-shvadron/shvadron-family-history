const YV = id => 'https://collections.yadvashem.org/en/names/' + id;
const KENN = 'Kraków card file, February 1941';
const src = {
  family: ['Told by the family'],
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
 {id:'shimshon', n:'Shimshon Shvadron', he:'שמשון שוודרון', c:'Born 1910', st:'Survived', rel:'Signed himself “Shimshon (Salek)” in 1983.', forms:[], f:[
  ['Born','October 1910, probably the Tarnopol area.',['family']],
  ['Parents','Moshe and Fani.',['self','family']],
  ['Home','Szeptyckich 25, Tarnopol. He gave this address for his mother, brothers and Mina, so it was probably his too.',['f226','f208'],'likely'],
  ['After the war','A “Szwadron Samson” filled in a membership form for the Jewish health society in Pieszyce, south-west Poland, in 1946–47. Samson is the Polish form of Shimshon. I saw only the name in the index, not the form.',['toz'],'possible'],
  ['To Israel','Around 1957.',['family']],
  ['1957','Living in Be’er Sheva when a clerk filled in pages for him on 5 July.',['f225']],
  ['1983','Living in Bat Yam when he wrote five more pages on 31 May.',['f226']],
  ['Not found','How he survived, his work, and when he died.',[]]],
  x:'Yad Vashem shows 1912 as his birth year, but neither form behind that record states it. I kept October 1910.'},
 {id:'mina', n:'Mina (Minka) Shvadron', he:'מינקה, לבית קורנבייץ', c:'Born 1920', st:'Murdered', rel:'Probably Shimshon’s first wife. Née Kornweitz.', forms:[208], f:[
  ['Born','4 August 1920, Tarnopol.',['f208']],['Parents','Shmuel and Zahava.',['f208']],
  ['Home','Szeptyckich 25, Tarnopol, before and during the war.',['f208']],
  ['Married to Shimshon','He crossed out one word and wrote בעל, “husband”, as his relationship.',['f208'],'likely']],
  x:'Yad Vashem’s index calls him her “son”, which is impossible: she was ten years younger. The form also names her spouse as “Moshe”, which I cannot explain.'},
 {id:'kornweitz', n:'Shmuel and Zahava Kornweitz', he:'שמואל וזהבה', c:'Mina’s parents', st:'Fate not found', rel:'Parents of Mina.', forms:[208], f:[
  ['Named','Only on Mina’s page. I found no page for either of them.',['f208']]]},
 {id:'moshe', n:'Moshe-Yehuda (Moritz) Shvadron', he:'משה-יהודה (מוריץ)', c:'Father', st:'Fate not found', rel:'Shimshon’s father.', forms:[194,225], f:[
  ['Named','As father on his sons’ pages, and as Fani’s husband.',['f194','f212','f216','f225']],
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
  ['Home','Szeptyckich 25, Tarnopol.',['f212']],['Died','Belzec, “1941”.',['f214']]]},
 {id:'pepa', n:'Pepa Shvadron', he:'פפה', c:'Born 1900', st:'Murdered', rel:'Markus’s wife.', forms:[228], f:[
  ['Born','1900, Tarnopol.',['f228']],['Died','Belzec, “1941”.',['f228']],['Not found','Her maiden name.',[]]]},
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
 {id:'dad', n:'His son', he:'', c:'Living family', st:'Family', rel:'Shimshon’s son.', forms:[], f:[
  ['Name','Left out, because this page is on the public web. I did not research living relatives.',[]]]},
 {id:'you', n:'His grandchild', he:'', c:'Living family', st:'Family', rel:'Shimshon’s grandchild.', forms:[], f:[['Name','Left out, because this page is on the public web.',[]]]}
];

const life = [
 ['October 1910','Born, probably in the Tarnopol area','Told by the family.',''],
 ['Before 1939','Family home at Szeptyckich 25, Tarnopol','From the 1983 pages.',''],
 ['1939–1945','No record of him found','His mother, brothers and Mina were murdered. The memorial book counts 139 Jews alive in Tarnopol after liberation, and about 200 more who had been deported to Russia or drafted into the Soviet army.','gap'],
 ['1946–47','Possibly in Pieszyce, Poland','A Samson Szwadron joined the Jewish health society there. Many Jews returning from the USSR settled in that area.','maybe'],
 ['1947–57','No record found','If he left from Poland, an emigration file may exist.','gap'],
 ['About 1957','Arrives in Israel','Told by the family.',''],
 ['5 July 1957','Records his family in Be’er Sheva','A clerk fills in eleven pages of testimony for him.',''],
 ['31 May 1983','Records them again in Bat Yam','Five pages in his own hand.','']
];

const todo = [
 {id:'jhi', t:'The Pieszyce form from 1946–47', top:1, w:'Jewish Historical Institute, Warsaw (genealogy department)', u:'https://www.jhi.pl/en/genealogy/contact-us',
  get:'Settles whether Samson Szwadron is him. It may give a birth date, address or occupation.',
  why:'The inventory is online, but the forms are not.',
  ask:'Dear Genealogy Department,\n\nI am looking for records of my father / grandfather, Shimshon (Samson, Szymszon) Szwadron / Schwadron, born October 1910, probably in the Tarnopol area, son of Mojżesz-Jehuda (Maurycy) and Fani née Holzman.\n\nCould you please send me copies of:\n1. Collection 324 (TOZ), file 1023, Pieszyce branch, membership declarations R–Ż, 1946–1947: Szwadron Samson.\n2. Collection 324 (TOZ), file 394, staff questionnaires, 1946: Schwadron Maurycy (probably his cousin, a physician from Łódź).\n3. Collection 303/I, file 230, parcel correspondence, 1946–1948: Szwadron S. M.\n4. Any survivor registration card (CKŻP) for Samson, Szymszon or Salek Szwadron / Schwadron.\n\nPlease let me know about any fees first.\n\nThank you.'},
 {id:'ushmm', t:'A free search by the US Holocaust Museum', top:1, w:'Holocaust Survivors and Victims Resource Center, Washington', u:'https://www.ushmm.org/remember/resources-holocaust-survivors-victims/individual-research',
  get:'Its staff search for free, including the Arolsen records I could not open. It also holds a copy of the Pieszyce file.',
  why:'Needs a personal request. Email: resource-center@ushmm.org.',
  ask:'Hello,\n\nI would like to request a search for my father / grandfather, Shimshon Shvadron (also Samson or Szymszon Szwadron / Schwadron, nickname Salek), born October 1910, probably in the Tarnopol area, Poland. Parents: Moshe-Yehuda (Moritz) and Fani née Holzman. He survived the Holocaust and came to Israel around 1957.\n\nPlease search the ITS Digital Archive and your other collections. Please also check RG-15.107M (TOZ, collection 324), file 1023, Pieszyce branch, membership declarations 1946–1947, for Szwadron Samson, and file 394 for Schwadron Maurycy.\n\nHis wife before the war was probably Mina née Kornweitz, born 4 August 1920 in Tarnopol.\n\nThank you.'},
 {id:'ipn', t:'His emigration file from about 1957', top:1, w:'Institute of National Remembrance (IPN), Poland', u:'https://archiwum.ipn.gov.pl/',
  get:'Files like this can hold a photo, a life story, addresses and family details. This is the best chance of learning about 1939–1957.',
  why:'Its online search ignored my queries, then blocked me. A file will exist only if he left from Poland, which is not confirmed.',
  ask:'Dear Sir or Madam,\n\nI am looking for passport and emigration files of my father / grandfather, who I believe left Poland for Israel around 1957.\n\nName: Samson (Szymszon, Shimshon) Szwadron / Schwadron\nBorn: October 1910, probably in the Tarnopol area\nParents: Mojżesz-Jehuda (Maurycy) and Fani née Holzman\nPossible address: Pieszyce (Piotrolesie), Lower Silesia, 1946–1947\n\nCould you please check your collections, especially the Wrocław branch, and tell me how to obtain copies?\n\nThank you.'},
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
 {id:'israel', t:'His Israeli immigration file', w:'Population and Immigration Authority, or the Israel State Archives', u:'https://www.gov.il/en/departments/population_and_immigration_authority',
  get:'Arrival date, the country he came from, marital status and declared birthplace.',
  why:'The State Archives site blocked me, and personal files probably need a request from close family.'},
 {id:'grave', t:'Burial record and gravestone', w:'Burial society (חברה קדישא) serving Bat Yam',
  get:'Date of death, plot, and usually his father’s name. If it says הכהן, a link to the famous rabbinic Schwadrons becomes more plausible.',
  why:'The grave-search sites blocked me. You will need his approximate year of death.'},
 {id:'trees', t:'Family-tree sites', w:'MyHeritage and Geni', u:'https://www.myheritage.com/',
  get:'Trees by unknown relatives, perhaps from Salo’s or the Holzman side.',
  why:'Both block automated access. Search Szwadron with Łódź and Kraków, and Holzman with Kopyczyńce.'},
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
 ['Natan’s home','Lwów (1957)','Tarnopol (1983)','Open. He may have moved'],
 ['Salo’s and Roza’s births','1883 and 1885 (1957)','1872 for both (1941 card)','1872: official, and recorded in their lifetime'],
 ['Shimshon’s tie to his brothers','“Brother” (1957)','“Son” (1983)','Brother: the parents’ names match'],
 ['Deaths in Belzec','“1941” on his pages','Killing there began in March 1942','1942 is more likely']
];

const others = [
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
