window.VH = {
  ch: 2,
  title: "The genetic basis of cancer",
  big: "How does one normal cell turn into a cancer that spreads, and which genes go wrong along the way?",
  bigNl: "Hoe wordt één gewone cel een kanker die uitzaait, en welke genen gaan daarbij kapot?",
  intro: "<p>Je lichaam is een <b>society of cells</b> (samenleving van cellen): miljarden cellen die braaf luisteren naar signalen die zeggen ‘deel’, ‘rust’ of ‘sterf’. Kanker begint wanneer één cel door een mutatie een klein voordeel krijgt en die regels begint te negeren. Haar nakomelingen vormen een <b>clone</b> (kloon) die jarenlang evolueert, mutatie na mutatie, tot een tumor die binnendringt in ander weefsel en uitzaait (<b>metastasis</b>). In de tweede helft van het hoofdstuk kijken we binnen in de cel: welke genen gaan kapot? Er zijn twee soorten: het gaspedaal dat vastzit (<b>oncogene</b>) en de rem die wegvalt (<b>tumor suppressor gene</b>), met <b>Rb</b> en <b>p53</b> als beroemdste remmen. Hoofdstuk 1 gaf je al het <b>Philadelphia chromosome</b> en aneuploïdie; hier zie je hoe zulke chromosoomongelukken kanker voeden. De technieken om tumor-DNA te lezen (sequencing, FISH) komen terug in hoofdstuk 4.</p>",
  resultLabel: "Gevolg",
  hangers: [
    {
      id: "h1", n: 1, color: "#2c6e9b",
      q: "Cancer basics: normal cell behaviour, cell fates, benign vs malignant, tumor names",
      qNl: "Basis van kanker: hoe gewone cellen zich gedragen en wanneer een gezwel kanker is",
      nl: "De basiswoorden van het hoofdstuk. Hoe gezonde cellen samenwerken, wat een cel kan doen, en wanneer een tumor echt kanker is.",
      items: [
        {
          id: "society",
          name: "Social controls (growth factors vs growth-inhibiting factors)",
          full: "",
          problem: "Hoe weten miljarden cellen in één lichaam wanneer ze mogen delen en wanneer niet?",
          short: "Je lichaam is een <b>society of cells</b>: <b>somatic cells</b> offeren zich op voor de <b>germ cells</b>, die als enige naar de volgende generatie gaan. <b>Growth factors</b> zeggen ‘deel’, <b>growth-inhibiting factors</b> zeggen ‘stop’. Hun balans houdt het weefsel stabiel (<b>homeostasis</b>). Kanker is een cel die deze regels breekt.",
          vs: "Hier: de normale regels (groeisignalen tegen stopsignalen) die het weefsel stabiel houden. <b>Hallmarks of cancer</b>: de manieren waarop een kankercel die regels breekt.",
          story: "<p>Stel je je lichaam voor als een dorp waar iedereen voor de gemeenschap werkt. Dat is het beeld van de syllabus: een <b>society of cells</b> (samenleving van cellen). Gewone lichaamscellen (<b>somatic cells</b>) offeren zich op voor de kiemcellen (<b>germ cells</b>: zaadcellen en eicellen), want alleen die gaan naar de volgende generatie. Dat is geen verlies, want ze hebben hetzelfde genoom. Om samen te werken sturen cellen elkaar boodschappen van buitenaf, de <b>social controls</b> (sociale controles). Er zijn twee soorten. <b>Growth factors</b> (groeifactoren) binden aan een <b>receptor</b> (ontvanger-eiwit) op de cel en zeggen ‘groei en deel’. <b>Growth-inhibiting factors</b> (groeiremmende factoren) zeggen ‘stop’. De balans tussen die twee houdt het weefsel in <b>homeostasis</b> (een stabiele toestand waarin evenveel cellen bijkomen als verdwijnen). Kanker is in de grond een cel die deze sociale regels breekt.</p>",
          result: "Zolang gas en rem in balans zijn, blijft het weefsel stabiel; een cel die de stopsignalen negeert, kan een tumor beginnen.",
          confuse: [ { with: "Hallmarks of cancer (Hanahan and Weinberg 2000)", diff: "Social controls zijn de normale regels; de hallmarks zijn de manieren waarop een kankercel die regels breekt (eigen groeisignalen, stopsignalen negeren …)." } ],
          exam: "Growth factors promote cell growth, division and survival, while growth-inhibiting factors stop the cell cycle; their balance keeps tissue homeostasis and prevents tumor formation.",
          page: "../chapter_2/2.01_what_cancer_is.html"
        },
        {
          id: "fates",
          name: "Quiescence, dormancy and senescence (the cell fates)",
          full: "",
          problem: "Een cel die niet deelt: rust ze even, slaapt ze lang, of is ze voorgoed gestopt?",
          short: "Een cel kan delen (<b>proliferation</b>), zich specialiseren (<b>differentiation</b>), rusten of sterven. <b>Quiescence</b> = omkeerbare rust (G0). <b>Dormancy</b> = lange, omkeerbare lage activiteit bij slechte omstandigheden. <b>Senescence</b> = <b>irreversible</b> deelstop na stress of schade: de cel leeft verder maar deelt nooit meer, en dat beschermt tegen tumoren.",
          vs: "Hier: bij senescence leeft de cel verder, maar deelt ze nooit meer. <b>Apoptosis</b>: de cel sterft en wordt opgeruimd.",
          story: "<p>Een cel in een weefsel kan zeven dingen ‘doen’: delen (<b>proliferation</b>), zich specialiseren (<b>differentiation</b>), volwassen worden (<b>maturation</b>), rusten, lang slapen, voorgoed stoppen of sterven. Drie van die toestanden lijken op elkaar, want de cel deelt telkens niet, en daar zit de examenval. <b>Quiescence</b> is een omkeerbare rust: de cel zit in G0 en kan weer gaan delen zodra er een signaal komt. <b>Dormancy</b> (dormant = slapend) is een lange, omkeerbare toestand van lage activiteit, als aanpassing aan slechte omstandigheden. <b>Senescence</b> is anders: een <b>irreversible</b> (onomkeerbare) stop van de deling, vaak uitgelokt door stress of schade. De cel blijft wel leven, maar deelt nooit meer. Daarom is senescence een bescherming tegen kanker (<b>tumor-suppressive mechanism</b>): een beschadigde cel kan geen beschadigde dochters meer maken. Je komt senescence later terug tegen als één van de antwoorden van <b>p53</b>.</p>",
          result: "Quiescence en dormancy zijn omkeerbaar; senescence is definitief en beschermt zo tegen tumoren.",
          confuse: [ { with: "Apoptosis", diff: "Bij senescence blijft de cel leven maar deelt ze nooit meer; bij apoptosis sterft de cel." }, { with: "Quiescence vs senescence", diff: "Quiescence = omkeerbare rust (G0); senescence = onomkeerbare deelstop." } ],
          exam: "Senescence is an irreversible growth arrest, often triggered by cellular stress or damage, that prevents further cell division; quiescence is a reversible non-dividing state (G0).",
          page: "../chapter_2/2.01_what_cancer_is.html"
        },
        {
          id: "apoptosis",
          name: "Apoptosis",
          full: "",
          problem: "Hoe ruimt het lichaam een beschadigde of overbodige cel op zonder schade aan te richten?",
          short: "<b>Apoptosis</b> = <b>programmed cell death</b>: een beschadigde of overbodige cel breekt zichzelf netjes af en de buren hergebruiken de stukjes. Dat beschermt tegen kanker; <b>evasion of apoptosis</b> is een hallmark. Werkt een eiwit dat apoptose bevordert niet meer, dan krijg je te veel cellen, ook bij normale deling.",
          vs: "Hier: de cel breekt zichzelf netjes af, zonder ontsteking. <b>Necrosis</b>: de cel barst open, morst haar inhoud en veroorzaakt ontsteking.",
          story: "<p>Soms is het beste wat een cel voor het lichaam kan doen: verdwijnen. Daarvoor bestaat <b>apoptosis</b>, de <b>programmed cell death</b> (geprogrammeerde celdood). De cel breekt zichzelf netjes af, en de buurcellen eten de stukjes op en hergebruiken ze. Dat is de ‘goede dood’. De ‘slechte dood’ heet <b>necrosis</b>: de cel barst open, morst haar inhoud en veroorzaakt een ontsteking (<b>inflammation</b>). Apoptosis is een tweede bescherming tegen kanker: een cel met zware schade ruimt zichzelf op voor ze kan woekeren. Daarom is <b>evasion of apoptosis</b> (apoptose ontwijken) één van de hallmarks van kanker. En daarom vraagt het examen: ‘een eiwit dat apoptose bevordert, werkt niet meer’ kan leiden tot te veel cellen, ook als de deling zelf normaal blijft. Minder sterven betekent ook meer cellen.</p>",
          result: "Beschadigde cellen verdwijnen netjes; valt apoptose weg, dan stapelen beschadigde cellen zich op.",
          confuse: [ { with: "Quiescence, dormancy and senescence (the cell fates)", diff: "Senescence: de cel leeft verder zonder te delen; apoptosis: de cel sterft." }, { with: "Necrosis", diff: "Apoptosis is netjes en zonder ontsteking; necrosis is barsten, inhoud morsen en ontsteking." } ],
          exam: "Apoptosis is programmed cell death in which a damaged or unneeded cell dismantles itself and is recycled by its neighbours, unlike necrosis, which causes inflammation.",
          page: "../chapter_2/2.01_what_cancer_is.html"
        },
        {
          id: "benign",
          name: "Benign vs malignant tumor",
          full: "",
          problem: "Wanneer is een gezwel ‘maar’ een gezwel, en wanneer is het echte kanker?",
          short: "Een <b>tumor</b> (<b>neoplasm</b>) is een massa cellen die te veel delen. Kankercellen hebben twee erfelijke eigenschappen: ze delen ondanks de remmen én dringen ander weefsel binnen. Dat binnendringen (<b>invasiveness</b>) beslist: <b>benign</b> blijft binnen de <b>basal lamina</b> (wegsnijden geneest), <b>malignant</b> breekt erdoor en is echte kanker. Grootte telt niet.",
          vs: "Hier: binnendringen ter plaatse (malignant breekt door de basal lamina, benign niet). <b>Metastasis</b>: cellen reizen weg en stichten een tweede tumor op een verre plek.",
          story: "<p>Een dokter vindt een knobbel. Is het gevaarlijk? Een <b>tumor</b> of <b>neoplasm</b> (letterlijk ‘nieuwe groei’, gezwel) is een massa cellen die te veel gedeeld hebben. Kankercellen hebben twee eigenschappen die ze doorgeven aan hun dochters: ze delen ondanks de remmen, én ze dringen binnen in het gebied van andere cellen. Die tweede eigenschap, <b>invasiveness</b>, maakt het verschil. Een <b>benign</b> (goedaardige) tumor blijft op zijn plaats: hij blijft binnen de <b>basal lamina</b>, het dunne eiwitvlies dat de grens van het weefsel aangeeft. Wegsnijden geneest meestal volledig. Een <b>malignant</b> (kwaadaardige) tumor breekt door die basal lamina en groeit in het omliggende weefsel: alleen dat is echte kanker. Grootte of snelheid beslissen het niet; een grote benigne tumor blijft benigne. Een maligne tumor kan cellen loslaten die elders een tweede tumor stichten: een <b>metastasis</b> (uitzaaiing).</p>",
          result: "Benigne = blijft binnen de basal lamina, lokaal wegnemen geneest; maligne = invasief = kanker, met kans op metastasen.",
          confuse: [ { with: "Metastasis (the steps; colonization is rate limiting)", diff: "Malignant zegt dat de tumor ter plaatse binnendringt; metastasis is een tweede tumor op een andere plaats in het lichaam." } ],
          exam: "A malignant tumor is distinguished from a benign tumor by the ability of its cells to invade the surrounding tissue; a benign tumor stays in place and is usually cured by local removal.",
          page: "../chapter_2/2.01_what_cancer_is.html"
        },
        {
          id: "names",
          name: "Carcinoma, sarcoma, leukemia / lymphoma / myeloma, adenoma",
          full: "",
          problem: "Hoe geef je een kanker een naam, en waarom komt de ene soort zoveel vaker voor?",
          short: "De naam zegt het weefsel van oorsprong. <b>Carcinoma</b>: uit <b>epithelium</b>, ±85 % van de kankers (veel delingen, veel schade). <b>Sarcoma</b>: bindweefsel of spier. <b>Leukemia</b>, <b>lymphoma</b>, <b>myeloma</b>: witte bloedcellen. <b>Adenoma</b> = goedaardige kliertumor, <b>adenocarcinoma</b> = kwaadaardig. <b>Basal-cell carcinoma</b> blijft lokaal; <b>melanoma</b> zaait vaak uit.",
          vs: "Hier: de naam zegt het weefsel; <b>carcinoma</b> komt uit epitheel en is veruit het vaakst (±85 %). <b>Sarcoma</b>: komt uit bindweefsel of spier en is zeldzaam.",
          story: "<p>Kankers krijgen hun naam van het weefsel waaruit ze ontstaan. Een <b>carcinoma</b> komt uit <b>epithelium</b> (epitheel: de lagen cellen die de huid bedekken en alle buizen en klieren bekleden). Dat is veruit de grootste groep: ongeveer 85 %. Waarom? Epitheel vernieuwt zich het meest, dus die cellen delen het vaakst en verzamelen de meeste mutaties, en ze krijgen de meeste schade (zon op de huid, rook in de luchtwegen, voedsel in de darm). <b>Leukemia</b>, <b>lymphoma</b> en <b>myeloma</b> komen uit witte bloedcellen en hun voorlopers (<b>hemopoietic cells</b>). Een <b>sarcoma</b> komt uit bindweefsel (<b>connective tissue</b>) of spier en is veel zeldzamer. Goedaardige en kwaadaardige namen gaan in paren: een <b>adenoma</b> is een goedaardige tumor van klierweefsel (‘adeno’ = klier), een <b>adenocarcinoma</b> de kwaadaardige versie. Kankers houden trekjes van hun oorsprong: een <b>basal-cell carcinoma</b> van de huid blijft lokaal en is goed te genezen, een <b>melanoma</b> (uit pigmentcellen) zaait vaak uit.</p>",
          result: "De naam vertelt het weefsel van oorsprong; carcinomen (epitheel) zijn de meest voorkomende kankers.",
          confuse: [ { with: "Carcinoma vs sarcoma", diff: "Carcinoma = uit epitheel (85 %); sarcoma = uit bindweefsel of spier (zeldzaam)." }, { with: "Adenoma vs adenocarcinoma", diff: "Adenoma is goedaardig (blijft binnen de basal lamina); adenocarcinoma is kwaadaardig." } ],
          exam: "A carcinoma arises from epithelial cells (about 85 % of cancers), a sarcoma from connective tissue or muscle, and leukemias, lymphomas and myelomas from white blood cells and their precursors.",
          page: "../chapter_2/2.01_what_cancer_is.html"
        }
      ]
    },
    {
      id: "h2", n: 2, color: "#1e8449",
      q: "Clonal evolution: how one mutant cell grows into a tumor over many years",
      qNl: "Klonale evolutie: hoe één gemuteerde cel over jaren uitgroeit tot een tumor",
      nl: "Kanker is evolutie binnen één lichaam. Eén cel met een voordeel wordt een kloon die jarenlang nieuwe mutaties verzamelt.",
      items: [
        {
          id: "clone",
          name: "Selective advantage, mutant clone, microevolution",
          full: "",
          problem: "Elke dag muteren miljarden cellen; waarom wordt maar heel zelden één ervan kanker?",
          short: "Je lichaam telt meer dan 10¹³ cellen; elke dag muteren er miljarden. Kanker begint als één mutatie een cel een <b>selective advantage</b> geeft, al deelt ze maar een beetje sneller. Haar nakomelingen (<b>mutant clone</b>) verzamelen nieuwe mutaties en de beste winnen: mutatie plus selectie, een <b>microevolutionary process</b>.",
          vs: "Hier: hoe kanker evolueert (mutatie plus selectie van de cel met een voordeel). <b>Knudson's multiple hit theory</b>: hoeveel er nodig is (meerdere mutaties na elkaar).",
          story: "<p>Je lichaam telt meer dan 10¹³ cellen, en elke dag krijgen miljarden daarvan een mutatie. De meeste doen niets. Gevaarlijk wordt het pas als één mutatie een cel een <b>selective advantage</b> (selectief voordeel) geeft: ze deelt net iets vlotter of sterft net iets minder dan haar buren. Die cel wordt de stichter van een <b>mutant clone</b> (alle nakomelingen van één cel, met dezelfde mutatie). Binnen die kloon komen er nieuwe mutaties bij, de cellen concurreren, en de beste winnen: precies de drie ingrediënten van Darwin, variatie, overerving en selectie. Alleen speelt dat zich nu af tussen de cellen van één lichaam, binnen één mensenleven. De syllabus noemt kanker daarom een <b>microevolutionary process</b> (micro-evolutie). Zo kan een kleine mutatie die de deling maar een beetje versnelt, op termijn toch kanker opleveren.</p>",
          result: "Een cel met een klein voordeel groeit uit tot een kloon die steeds abnormaler wordt en uiteindelijk de hele ‘samenleving’ kan vernietigen.",
          confuse: [ { with: "Knudson's multiple hit theory (clonal evolution)", diff: "Microevolutie beschrijft het mechanisme (mutatie + selectie); Knudson zegt dat er meerdere mutaties na elkaar nodig zijn." } ],
          exam: "A mutation that modestly increases cell division gives the mutant cell lineage a selective advantage, so its clone expands and evolves by repeated rounds of mutation and natural selection.",
          page: "../chapter_2/2.01_what_cancer_is.html"
        },
        {
          id: "monoclonal",
          name: "Monoclonal origin and the Philadelphia chromosome",
          full: "",
          problem: "Hoe bewijs je dat alle cellen van een kanker van één enkele cel afstammen?",
          short: "De meeste kankers zijn <b>monoclonal</b>: ze stammen af van één abnormale voorouder-cel. Bewijs uit <b>CML</b>: het breukpunt van het <b>Philadelphia chromosome</b> (translocatie tussen chromosoom 9 en 22) ligt in alle leukemiecellen van één patiënt op exact dezelfde plek, maar verschilt tussen patiënten.",
          vs: "Hier: de start; de hele tumor stamt af van één abnormale cel. <b>Intratumor heterogeneity</b>: later; die kloon splitst zich in genetisch verschillende subklonen.",
          story: "<p>Een tumor bevat miljarden cellen. Zijn die allemaal familie van elkaar, of zijn ze op veel plaatsen tegelijk ontstaan? De syllabus zegt: de meeste kankers zijn <b>monoclonal</b> (monoklonaal), ze stammen af van één abnormale voorouder-cel. Het bewijs komt uit <b>CML</b> (chronic myelogenous leukemia, een kanker van witte bloedcellen). Bijna elke leukemiecel draagt daar het <b>Philadelphia chromosome</b>: een ingekort chromosoom 22, ontstaan door een <b>translocation</b> (uitwisseling van stukken) tussen chromosoom 9 en 22. Onderzoekers lazen het DNA op de breukplaats. In één patiënt lag die breuk in álle leukemiecellen op exact dezelfde plek. Tussen patiënten verschilde de plek een beetje. Dat past alleen als elke kanker begon met één uniek ongeluk in één cel, dat al haar nakomelingen geërfd hebben. Let op: monoklonaal zegt iets over de oorsprong, niet dat de tumor bij de diagnose uniform is.</p>",
          result: "Elke patiënt heeft zijn eigen breukpunt, overal identiek in zijn kankercellen: de kanker komt uit één cel.",
          confuse: [ { with: "Intratumor heterogeneity (subclones)", diff: "Monoclonal = één voorouder-cel; heterogeneity = later ontstaan subklonen, waardoor de tumor toch gemengd is." } ],
          exam: "Most cancers are monoclonal: in CML the Philadelphia translocation breakpoint is identical in all leukemic cells of one patient but differs between patients, showing that each cancer arose from a single cell.",
          page: "../chapter_2/2.02_one_cell_and_tumor_progression.html"
        },
        {
          id: "primary",
          name: "Primary tumor, doubling time and tumor stroma",
          full: "",
          problem: "Hoe groot en hoe oud is een tumor op het moment dat iemand hem vindt?",
          short: "De <b>primary tumor</b> is de oorspronkelijke tumor, in het orgaan waar de kanker begon. Bij ontdekking groeit hij al jaren en telt hij ongeveer een miljard (10⁹) cellen of meer; een borsttumor verdubbelt om de ±100 dagen. Erin zit ook <b>stroma</b>: <b>fibroblasts</b>, immuuncellen, <b>endothelial cells</b> en <b>extracellular matrix</b>.",
          vs: "Hier: de oorspronkelijke tumor, in het orgaan waar de kanker begon. <b>Metastasis</b>: een tweede tumor op een andere plek, gesticht door cellen van de primaire tumor.",
          story: "<p>Ook als een kanker al uitgezaaid is, kun je hem meestal terugvoeren tot één <b>primary tumor</b> (primaire tumor): de oorspronkelijke tumor in het orgaan waar de ziekte begon. Een tumor groeit lang onzichtbaar. Een typische borsttumor verdubbelt ongeveer om de 100 dagen (<b>doubling time</b>). Na zo’n 26 verdubbelingen, dus jaren later, heeft hij zo’n 10⁸ cellen en zie je hem op een röntgenfoto. Bij 10⁹ cellen (een miljard, ongeveer 1 cm) voel je hem met de vingers. Rond 10¹² cellen is hij dodelijk. Een tumor bevat bovendien niet alleen kankercellen. Er zit ook <b>stroma</b> in (het steunweefsel): <b>fibroblasts</b> (bindweefselcellen die vezels maken), immuuncellen, <b>endothelial cells</b> (cellen van de bloedvatwand) en <b>extracellular matrix</b> (het netwerk van eiwitvezels tussen de cellen). Over dat stroma gaat bak 4.</p>",
          result: "Bij ontdekking is een tumor al jaren oud en telt hij minstens een miljard cellen, plus normaal steunweefsel.",
          confuse: [ { with: "Metastasis (the steps; colonization is rate limiting)", diff: "De primary tumor is de oorspronkelijke tumor; een metastasis is een tweede tumor elders die ervan afstamt." } ],
          exam: "The primary tumor is the original tumor in the organ where the cancer started; by the time it is detected it usually contains a billion or more cells after many years of growth.",
          page: "../chapter_2/2.02_one_cell_and_tumor_progression.html"
        },
        {
          id: "progression",
          name: "Tumor progression",
          full: "",
          problem: "Waarom verschijnt kanker pas jaren of decennia na de oorzaak?",
          short: "<b>Tumor progression</b> = een milde stoornis evolueert geleidelijk tot volwaardige kanker, doordat cellen na elkaar mutaties (of <b>epigenetic changes</b>) verzamelen. Daarom de lange wachttijd: longkanker decennia na roken, leukemie ±5 jaar na Hiroshima, kanker 10–20 jaar na carcinogenen op het werk. Baarmoederhals: normaal → <b>low-grade</b> → <b>high-grade intraepithelial neoplasia</b> → <b>invasive carcinoma</b>.",
          vs: "Hier: geleidelijk, mutatie na mutatie, over jaren. <b>Big Bang theory</b>: daarnaast plotse sprongen, doordat een catastrofe het genoom in één klap door elkaar gooit.",
          story: "<p>Iemand rookt jarenlang, maar longkanker stijgt pas na decennia. Na de atoombommen op Hiroshima en Nagasaki steeg leukemie pas ongeveer 5 jaar later. Arbeiders die met kankerverwekkende stoffen (<b>carcinogens</b>) werkten, krijgen hun kanker 10 tot 20 jaar later. Waarom die lange wachttijd? Omdat één mutatie niet volstaat: een cel moet mutaties in verschillende genen na elkaar opstapelen. Bij elke stap krijgt één cel een extra mutatie of <b>epigenetic change</b> (een erfelijke verandering in welke genen aan staan, zonder de DNA-letters te veranderen) die haar een voordeel geeft. In de tumor is het hard leven: weinig zuurstof, weinig voedsel. Wie dat beter aankan, wint. Dat geleidelijke proces heet <b>tumor progression</b>: een milde stoornis evolueert stap voor stap tot volwaardige kanker. Een patholoog ziet het in de baarmoederhals: normaal epitheel → <b>low-grade</b> → <b>high-grade intraepithelial neoplasia</b> → <b>invasive carcinoma</b> (door de basal lamina).</p>",
          result: "Kanker groeit in stappen, over jaren; hoe groter de tumor, hoe sneller de volgende stap komt.",
          confuse: [ { with: "Knudson's multiple hit theory (clonal evolution)", diff: "Tumor progression is het hele verloop (mild → kanker); Knudson’s theorie is de verklaring: er zijn meerdere ‘hits’ nodig." }, { with: "Big Bang theory of cancer evolution", diff: "Progression gaat geleidelijk; de Big Bang-theorie voegt plotse grote sprongen toe." } ],
          exam: "Tumor progression is the gradual evolution of an initial mild disorder of cell behaviour into a full-blown cancer through successive mutations or epigenetic changes, each selected because it gives a cell an advantage.",
          page: "../chapter_2/2.02_one_cell_and_tumor_progression.html"
        },
        {
          id: "knudson",
          name: "Knudson's multiple hit theory (clonal evolution)",
          full: "",
          problem: "Hoeveel mutaties heeft een gewone cel nodig om een kankercel te worden?",
          short: "<b>Knudson's multiple hit theory</b>: één mutatie volstaat niet; er zijn meerdere ‘hits’ na elkaar nodig om van een gezonde cel een kankercel te maken. Elke hit geeft een nieuwe subkloon die de groep overneemt (<b>clonal evolution</b>). Hoe groter de kloon, hoe groter de kans op de volgende nuttige mutatie: de progressie versnelt.",
          vs: "Hier: meerdere hits in verschillende genen, na elkaar, maken een kankercel. <b>Retinoblastoma and the two-hit model</b>: de twee hits treffen de twee kopieën van één gen (Rb).",
          story: "<p>Alfred Knudson stelde de vraag: volstaat één mutatie voor kanker? Zijn antwoord, de <b>multiple hit theory</b> (meervoudige-treffer-theorie), is nee. Er zijn meerdere genetische mutaties of ‘hits’ nodig, en elke hit zet één stap in de geleidelijke verandering van gezonde naar kwaadaardige cel. De syllabus tekent het als <b>clonal evolution</b> (Figuur 2-10). Eerst krijgt één cel een mutatie en haar nakomelingen worden de grootste groep. Dan krijgt één van die nakomelingen een tweede mutatie, en die subgroep neemt het over. Zo gaat het verder, tot de meest gevorderde cellen door de basal lamina breken. Elke groeiende kloon versnelt de volgende stap: meer cellen betekent meer kans op de volgende nuttige mutatie. Het blijft wel grotendeels toeval en duurt meestal jaren, en daarom sterven de meeste mensen aan iets anders. Bij darmkanker kent men de volgorde van de genen (bak 8).</p>",
          result: "Kanker vraagt een opeenstapeling van meerdere hits; elke hit geeft een nieuwe, dominante subkloon.",
          confuse: [ { with: "Retinoblastoma and the two-hit model", diff: "Knudson’s multiple hits gaan over meerdere genen in de evolutie van een kanker; de twee hits van Rb zijn de twee kopieën van één tumorsuppressorgen." } ],
          exam: "Knudson's multiple hit theory states that several mutations (hits), accumulated one after the other, are necessary to transform a normal cell into a cancer cell.",
          page: "../chapter_2/2.02_one_cell_and_tumor_progression.html"
        },
        {
          id: "heterogeneity",
          name: "Intratumor heterogeneity (subclones)",
          full: "",
          problem: "Waarom komt een kanker vaak terug, ook als de behandeling bijna alle cellen gedood heeft?",
          short: "Na de start blijven de cellen muteren en geselecteerd worden. Zo splitst de kloon zich in genetisch verschillende <b>subclones</b>: <b>intratumor heterogeneity</b>. Gevolg: een behandeling doodt de meeste subklonen, maar een resistente subkloon overleeft en groeit terug. Daarom is kanker moeilijk te genezen en is vroege opsporing belangrijk.",
          vs: "Hier: later; de tumor is een mengsel van genetisch verschillende subklonen. <b>Monoclonal origin</b>: de start; alle cellen stammen af van één cel.",
          story: "<p>Je zou denken dat een tumor uit één cel ook uit één soort cel bestaat. Maar de cellen blijven muteren en geselecteerd worden. Zoals in de natuur een soort zich kan opsplitsen (<b>speciation</b>), zo splitst de oorspronkelijke kloon zich in genetisch verschillende <b>subclones</b> (subklonen: de nakomelingen van één cel uit de kloon, met een extra verandering). Die subklonen kunnen naast elkaar in dezelfde tumor leven, of elders gaan wonen en daar als aparte metastasen verder evolueren. De ene subkloon wint even, en wordt dan ingehaald door een andere. Die genetische verscheidenheid binnen één tumor heet <b>intratumor heterogeneity</b>. Ze is een hoofdreden waarom kanker moeilijk te genezen is: een behandeling kan de meeste subklonen doden en één resistente subkloon laten overleven, die dan opnieuw uitgroeit. Daarom is vroege opsporing belangrijk: een jonge tumor is minder divers. De samenvatting van het hoofdstuk noemt ook <b>cancer stem cells</b>: cellen die de hele tumor opnieuw kunnen opbouwen.</p>",
          result: "Een tumor is een mengsel van subklonen; een resistente subkloon kan een behandeling overleven.",
          confuse: [ { with: "Monoclonal origin and the Philadelphia chromosome", diff: "Monoclonal gaat over de start (één cel); heterogeneity over wat er later ontstaat (veel subklonen)." }, { with: "Genetic instability (two flavours)", diff: "Instabiliteit is de motor die nieuwe mutaties levert; heterogeniteit is het resultaat." } ],
          exam: "Intratumor heterogeneity is the genetic diversity of subclones within one tumor, which arises because new heritable changes and selection continue during tumor development and makes cancers hard to cure.",
          page: "../chapter_2/2.02_one_cell_and_tumor_progression.html"
        }
      ]
    },
    {
      id: "h3", n: 3, color: "#7b3fa0",
      q: "Genetic instability and hallmarks: why cancer cells mutate fast, what they acquire",
      qNl: "Genetische instabiliteit en hallmarks: waarom kankercellen snel muteren en wat ze leren",
      nl: "Kankercellen maken veel sneller fouten in hun DNA, soms in één klap. Wat ze zo verwerven, vat de lijst van hallmarks samen.",
      items: [
        {
          id: "instability",
          name: "Genetic instability (two flavours)",
          full: "",
          problem: "Hoe krijgt een kankercel zo snel al die extra mutaties die ze nodig heeft?",
          short: "Kankercellen zijn <b>genetically unstable</b>: ze muteren veel sneller, en dat wordt geselecteerd omdat het de evolutie versnelt (geen toevallig bijproduct). Twee vormen: normaal <b>karyotype</b> met veel <b>point mutations</b> (DNA-herstel faalt), of <b>chromosomal instability</b>: veel herschikkingen en abnormale chromosoomaantallen (fouten bij het verdelen in de mitose).",
          vs: "Hier: een blijvende neiging om sneller fouten te maken (puntmutaties of chromosoomfouten). <b>Chromothripsis</b>: één plotse gebeurtenis waarbij één chromosoom versplintert.",
          story: "<p>Een kanker heeft veel mutaties nodig. Met het gewone, lage mutatietempo zou dat bijna nooit lukken. Maar de meeste kankercellen zijn <b>genetically unstable</b> (genetisch onstabiel): ze verzamelen veranderingen veel sneller dan normale cellen. Dat is voor de kanker juist een voordeel, want het levert sneller nieuwe mutaties, dus de selectie houdt die instabiliteit in stand. Er zijn twee vormen. In de eerste ziet het <b>karyotype</b> (het overzicht van alle chromosomen) er normaal uit, maar zitten er veel <b>point mutations</b> (puntmutaties, één letter veranderd) in genen; oorzaak: de DNA-herstelsystemen falen. In de tweede is het karyotype één grote rommel: breuken, <b>deletions</b>, <b>duplications</b>, <b>amplifications</b> (extra kopieën van stukken), extra chromosomen en chromosomen uit stukjes van andere. Oorzaak: fouten bij het kopiëren of verdelen (<b>segregation</b>) van de chromosomen tijdens de mitose. Die tweede vorm heet in het quiz <b>chromosomal instability</b>.</p>",
          result: "Mutaties komen sneller, de evolutie naar kanker versnelt, en de tumor wordt heterogener.",
          confuse: [ { with: "Lagging chromosome, micronucleus and chromothripsis", diff: "Instabiliteit is de algemene eigenschap; chromothripsis is één specifiek catastrofaal ongeluk dat eruit kan voortkomen." } ],
          exam: "Most cancer cells are genetically unstable, accumulating either point mutations through failed DNA repair or a disordered karyotype through mitotic segregation errors, and this instability is selected for because it speeds tumor progression.",
          page: "../chapter_2/2.03_genetic_instability_and_hallmarks.html"
        },
        {
          id: "bigbang",
          name: "Big Bang theory of cancer evolution",
          full: "",
          problem: "Waarom kun je niet voorspellen hoe lang het duurt voor een voorstadium uitzaaiende kanker wordt?",
          short: "De <b>Big Bang theory</b>: naast geleidelijke mutatie en selectie gooien af en toe catastrofes een groot deel van het genoom in één klap door elkaar. Na lange stille periodes maakt kanker zo plots een sprong naar kwaadaardigheid. Een voorbeeld van zo’n catastrofe is <b>chromothripsis</b>.",
          vs: "Hier: plotse, grote sprongen na lange stille periodes. <b>Tumor progression</b>: de geleidelijke weg, mutatie na mutatie.",
          story: "<p>Als kanker alleen geleidelijk, mutatie per mutatie, zou evolueren, dan zou de tijd van een <b>premalignant lesion</b> (een abnormaal plekje dat nog niet kwaadaardig is) tot een uitzaaiende kanker voorspelbaar zijn. Dat is niet zo. Net als bij de evolutie van soorten zie je lange periodes zonder zichtbare verandering, plots onderbroken door een sprong: nieuwe eigenschappen verschijnen in één keer. De <b>Big Bang theory</b> zegt: naast de geleidelijke mutatie en selectie zijn er af en toe catastrofes die een groot deel van het genoom in één klap door elkaar gooien (<b>cataclysmic genome disruption</b>). Zo’n catastrofe kan de cel in één stap veel dichter bij kwaadaardigheid brengen. Een voorbeeld van zo’n catastrofe is <b>chromothripsis</b>, het versplinteren van een chromosoom.</p>",
          result: "Kanker evolueert met lange stille periodes en plotse sprongen; het verloop is daardoor niet voorspelbaar.",
          confuse: [ { with: "Tumor progression", diff: "Tumor progression is de geleidelijke weg; de Big Bang-theorie voegt plotse, grote genoomcatastrofes toe." } ],
          exam: "The Big Bang theory states that, besides gradual mutation and selection, periodic cataclysmic disruptions of the genome can cause sudden, rapid steps toward malignancy.",
          page: "../chapter_2/2.03_genetic_instability_and_hallmarks.html"
        },
        {
          id: "chromothripsis",
          name: "Lagging chromosome, micronucleus and chromothripsis",
          full: "",
          problem: "Hoe kan één fout in de mitose eindigen in een chromosoom dat in honderd stukken breekt?",
          short: "<b>Chromothripsis</b> = een chromosoom versplintert plots in vele stukken die willekeurig weer aan elkaar gezet worden (sommige omgekeerd of verdubbeld, sommige kwijt). Volgorde: <b>lagging chromosome</b> in de anafase → apart in een <b>micronucleus</b> → slecht gekopieerd, schade → versplintert in de volgende mitose. Belandt de achterblijver bij zijn zus, dan krijg je <b>aneuploidy</b>.",
          vs: "Hier: één chromosoom versplintert in vele stukken die kris-kras hersteld worden. <b>Translocation</b>: één uitwisseling van stukken tussen twee chromosomen.",
          story: "<p>Kijk naar een cel in mitose. Elk gekopieerd chromosoom bestaat uit twee zusterchromatiden, en elk zusje moet aan een andere pool van de <b>spindle</b> (spoelfiguur) vastzitten. In kankercellen gaat dat vaak mis. Eén chromatide hangt aan beide polen tegelijk, wordt in de anafase in twee richtingen getrokken en blijft in het midden achter: een <b>lagging chromosome</b> (achterblijvend chromosoom). Twee mogelijke afloop. Belandt het toch bij zijn zusje, dan krijgt de ene dochter een chromosoom te veel en de andere te weinig: <b>aneuploidy</b>. Blijft het apart, dan krijgt het in de volgende interfase zijn eigen klein kernmembraan: een <b>micronucleus</b> (mini-kern met één chromosoom). Daar wordt het DNA slecht gekopieerd en stapelt schade zich op, zonder dat de celcyclus stopt. In de volgende mitose versplintert dat chromosoom: <b>chromothripsis</b> (Grieks: in stukken breken). De stukken worden willekeurig weer aan elkaar gezet, sommige omgekeerd, sommige verdubbeld, sommige verloren.</p>",
          result: "In één klap ontstaat een zwaar herschikt chromosoom; zulke catastrofes ‘schudden de kaarten’ en voeden de heterogeniteit.",
          confuse: [ { with: "Translocation", diff: "Een translocatie is één uitwisseling tussen twee chromosomen; chromothripsis is één chromosoom dat in vele stukken breekt en kris-kras hersteld wordt." }, { with: "Genetic instability (two flavours)", diff: "Instabiliteit is de algemene neiging tot fouten; chromothripsis is één plotse, massale gebeurtenis." } ],
          exam: "Chromothripsis is the sudden shattering of a chromosome, typically one isolated in a micronucleus after lagging in anaphase, into many fragments that are reassembled in random order with inversions, duplications and losses.",
          page: "../chapter_2/2.03_genetic_instability_and_hallmarks.html"
        },
        {
          id: "hallmarks",
          name: "Hallmarks of cancer (Hanahan and Weinberg 2000)",
          full: "",
          problem: "Elke kanker heeft andere mutaties; wat hebben ze dan allemaal gemeen?",
          short: "De zes <b>hallmarks of cancer</b> (2000): <b>self-sufficiency in growth signals</b>, <b>insensitivity to antigrowth signals</b>, <b>evasion of apoptosis</b>, <b>limitless replicative potential</b> (de cel houdt haar <b>telomeres</b> in stand), <b>tissue invasion and metastasis</b> en <b>sustained angiogenesis</b>. Elke kanker verwerft ze, langs zijn eigen mutaties.",
          vs: "Hier: een hallmark is een vaardigheid van de kankercel zelf (bv. evasion of apoptosis). <b>Enabling characteristics</b>: helpen die vaardigheden verwerven (genome instability, inflammation).",
          story: "<p>Elke kanker volgt zijn eigen route, met zijn eigen mutaties. Toch komen ze uit bij dezelfde handvol vaardigheden. Douglas Hanahan en Robert Weinberg zetten die in 2000 op een lijst: de <b>hallmarks of cancer</b> (kenmerken van kanker). Er zijn er zes. Eén: <b>self-sufficiency in growth signals</b>, de cel maakt haar eigen ‘deel’-signalen. Twee: <b>insensitivity to antigrowth signals</b>, ze negeert de ‘stop’-signalen. Drie: <b>evasion of apoptosis</b>, ze overleeft waar ze zichzelf zou moeten opruimen. Vier: <b>limitless replicative potential</b>, ze houdt haar <b>telomeres</b> (de beschermende uiteinden van chromosomen, die bij elke deling korter worden) in stand en kan eindeloos delen. Vijf: <b>tissue invasion and metastasis</b>. Zes: <b>sustained angiogenesis</b>, ze laat nieuwe bloedvaten aanleggen. De syllabus geeft daarnaast een eigen lijst van zes eigenschappen, met o.a. veranderd metabolisme en ontsnappen aan het immuunsysteem.</p>",
          result: "Een kankercel is een cel die al deze vaardigheden verzameld heeft, langs welke mutaties ook.",
          confuse: [ { with: "Emerging hallmarks and enabling characteristics (2011, 2022)", diff: "De zes van 2000 zijn de oorspronkelijke lijst; 2011 voegde metabolisme en immuunontwijking toe plus twee ‘enabling characteristics’." } ],
          exam: "The six hallmarks of Hanahan and Weinberg (2000) are self-sufficiency in growth signals, insensitivity to antigrowth signals, evasion of apoptosis, limitless replicative potential, tissue invasion and metastasis, and sustained angiogenesis.",
          page: "../chapter_2/2.03_genetic_instability_and_hallmarks.html"
        },
        {
          id: "hallmarks2",
          name: "Emerging hallmarks and enabling characteristics (2011, 2022)",
          full: "",
          problem: "Welke vaardigheden kwamen later bij op de lijst, en wat helpt een cel om ze te verwerven?",
          short: "2011 voegde toe: <b>reprogramming cellular metabolism</b> en <b>avoiding immune destruction</b> (sinds 2022 kern-hallmarks). <b>Enabling characteristics</b> helpen de hallmarks te verwerven: <b>genome instability and mutation</b> en <b>tumor-promoting inflammation</b>. 2022 stelde nog voor: <b>unlocking phenotypic plasticity</b>, <b>nonmutational epigenetic reprogramming</b>, <b>polymorphic microbiomes</b> en <b>senescent cells</b>.",
          vs: "Hier: een enabling characteristic (genome instability, inflammation) helpt de hallmarks verwerven. <b>Hallmarks of cancer</b>: de vaardigheden zelf, zoals evasion of apoptosis.",
          story: "<p>In 2011 vulden Hanahan en Weinberg hun lijst aan. Ze voegden twee voorlopige <b>emerging hallmarks</b> toe: <b>reprogramming cellular metabolism</b> (de stofwisseling omgooien, eerst ‘cellular energetics’ genoemd) en <b>avoiding immune destruction</b> (ontsnappen aan het immuunsysteem). Sinds 2022 horen die bij de kern: acht hallmarks in totaal. Ze noemden ook twee <b>enabling characteristics</b>: eigenschappen die zelf geen hallmark zijn, maar het makkelijker maken om de hallmarks te verwerven. Dat zijn <b>genome instability and mutation</b> en <b>tumor-promoting inflammation</b> (ontsteking die de tumor helpt, bak 4). De angiogenese-hallmark werd breder: een tumor kan ook bestaande bloedvaten ‘inpikken’. In 2022 kwamen er nog vier voorstellen bij: <b>unlocking phenotypic plasticity</b> (cellen die van type veranderen), <b>nonmutational epigenetic reprogramming</b>, <b>polymorphic microbiomes</b> (de microben in en op het lichaam) en <b>senescent cells</b>.</p>",
          result: "Acht kern-hallmarks plus twee hulpkenmerken (instabiliteit, ontsteking) en vier nieuwe voorstellen uit 2022.",
          confuse: [ { with: "Hallmarks of cancer (Hanahan and Weinberg 2000)", diff: "Een hallmark is een vaardigheid van de kankercel; een enabling characteristic helpt alleen om die vaardigheden te verwerven." } ],
          exam: "In 2011 reprogramming of cellular metabolism and avoiding immune destruction were added as emerging hallmarks (core since 2022), with genome instability and tumor-promoting inflammation as enabling characteristics.",
          page: "../chapter_2/2.03_genetic_instability_and_hallmarks.html"
        }
      ]
    },
    {
      id: "h4", n: 4, color: "#16707a",
      q: "Tumor microenvironment and metastasis: the tissue around a tumor, and how it spreads",
      qNl: "Tumoromgeving en uitzaaiing: hoe het weefsel rond de tumor helpt, en hoe hij uitzaait",
      nl: "Normaal weefsel rond de tumor helpt hem groeien. Uitzaaien gebeurt in stappen, en kolonisatie is de moeilijkste.",
      items: [
        {
          id: "stroma",
          name: "Tumor microenvironment (stroma)",
          full: "",
          problem: "Zijn de normale cellen rond een tumor onschuldige toeschouwers, of helpen ze mee?",
          short: "Het <b>tumor microenvironment</b> (<b>stroma</b>) is het normale weefsel in en rond de tumor: <b>fibroblasts</b>, witte bloedcellen (ontsteking), <b>endothelial cells</b> van bloed- en lymfevaten met <b>pericytes</b>, en <b>extracellular matrix</b>. Alleen de kankercellen zijn gemuteerd, maar beide praten met elkaar en evolueren samen; het stroma helpt de tumor groeien.",
          vs: "Hier: wát er rond de tumor zit (fibroblasts, immuuncellen, bloedvaten, matrix). <b>Inflammation and immunosuppression</b>: hoe de tumor de immuuncellen daarin manipuleert.",
          story: "<p>Denk aan de bekleding van de darm. Het <b>epithelium</b> staat op een dun vlies, het <b>basement membrane</b>, en daaronder ligt bindweefsel: het <b>stroma</b>. In een gezond orgaan is dat stroma rustig. Een carcinoom breekt door het vlies en bouwt het stroma naar zijn hand om. Het stroma bestaat uit <b>fibroblasts</b> (bindweefselcellen die de vezels maken), witte bloedcellen van de ontsteking, <b>endothelial cells</b> van bloed- en lymfevaten met hun <b>pericytes</b> (spiercellen rond kleine vaten), en de <b>extracellular matrix</b>. Alleen de kankercellen dragen de mutaties; de stromacellen zijn genetisch normaal, maar gedragen zich anders. De kankercellen sturen signaaleiwitten en <b>proteases</b> (enzymen die eiwitten knippen, om de matrix te verbouwen). Het stroma antwoordt met groeisignalen en nog meer proteasen. Zo evolueren ze samen, ‘zoals onkruid en het ecosysteem dat het binnendringt’, en wordt de tumor afhankelijk van zijn stroma.</p>",
          result: "Tumor en stroma praten in twee richtingen en evolueren samen; het stroma helpt de tumor groeien.",
          confuse: [ { with: "Inflammation (unhealed wound) and immunosuppression", diff: "Het stroma is het hele steunweefsel rond de tumor; inflammation en immunosuppression zijn twee manieren waarop de tumor het immuunsysteem daarin manipuleert." } ],
          exam: "The tumor microenvironment consists of stromal cells (fibroblasts, endothelial cells with pericytes, infiltrating immune cells) and extracellular matrix, which communicate in both directions with the genetically altered cancer cells.",
          page: "../chapter_2/2.04_microenvironment_and_metastasis.html"
        },
        {
          id: "immune",
          name: "Inflammation (unhealed wound) and immunosuppression",
          full: "",
          problem: "Het immuunsysteem zou een tumor kunnen vernietigen; hoe ontsnapt de tumor daaraan, en hoe misbruikt hij het?",
          short: "Tumoren lijken op <b>unhealed wounds</b>: ze lokken <b>inflammation</b> uit zoals beschadigd weefsel, met lekke bloedvaten, nieuwe matrix en nieuwe vaten; zo krijgen ze het stroma dat ze nodig hebben. Tegelijk maken ze een <b>immunosuppressive microenvironment</b>: ze blokkeren de witte bloedcellen die hen zouden kunnen doden.",
          vs: "Hier: de tumor manipuleert immuuncellen (ontsteking uitlokken, hun aanval blokkeren). <b>Angiogenesis</b>: de tumor laat nieuwe bloedvaten aanleggen voor zuurstof en voeding.",
          story: "<p>De immuuncellen in het stroma zijn een tweesnijdend zwaard: ze kunnen de tumor vernietigen, maar ook helpen met groeisignalen. De tumor manipuleert ze op twee manieren. Eén: hij lokt een ontsteking (<b>inflammation</b>) uit, net zoals beschadigd weefsel dat doet. Tumoren worden daarom vergeleken met <b>unhealed wounds</b> (wonden die nooit helen). De bloedvaten in de buurt worden lekker (meer <b>permeability</b>), zodat signaalmoleculen in en uit kunnen, er wordt matrix afgezet, en er komen nieuwe bloedvaten bij. Zo krijgt de tumor het stroma dat hij nodig heeft. Twee: hij maakt een <b>immunosuppressive microenvironment</b> (een omgeving die het immuunsysteem onderdrukt): hij blokkeert de activatie van de witte bloedcellen die hem zouden kunnen doden. Behandelingen die die onderdrukking opheffen, zijn recent krachtige wapens tegen kanker geworden.</p>",
          result: "De tumor gebruikt ontsteking als bouwhulp en zet tegelijk de immuuncellen die hem zouden aanvallen buiten spel.",
          confuse: [ { with: "Angiogenesis", diff: "Angiogenesis (nieuwe bloedvaten) is één onderdeel van de wondreactie; immunosuppression gaat over het afremmen van witte bloedcellen." } ],
          exam: "Tumors resemble unhealed wounds, invoking an inflammatory reaction that supplies stroma and new vessels, and they create an immunosuppressive microenvironment that blocks activation of the white blood cells that could destroy them.",
          page: "../chapter_2/2.04_microenvironment_and_metastasis.html"
        },
        {
          id: "angiogenesis",
          name: "Angiogenesis",
          full: "",
          problem: "Hoe krijgt het binnenste van een groeiende tumor nog genoeg zuurstof en voeding?",
          short: "<b>Angiogenesis</b> = de aanleg van nieuwe bloedvaten. Als de tumor groeit, wordt zijn binnenste <b>hypoxic</b> (zuurstoftekort). Nieuwe vaten leveren bloed, dus zuurstof en voeding, zodat de tumor verder kan groeien; daarom is <b>sustained angiogenesis</b> een hallmark. Angiogenese maakt geen groeifactoren en remt geen apoptose.",
          vs: "Hier: nieuwe bloedvaten groeien naar de tumor toe en brengen zuurstof en voeding. <b>Metastasis</b>: kankercellen gaan via bloed of lymfe van de tumor weg.",
          story: "<p>Een kleine tumor krijgt zuurstof en voeding van de bloedvaten in de buurt. Maar hoe groter hij wordt, hoe verder het binnenste van die vaten af ligt. Het binnenste wordt <b>hypoxic</b> (zuurstoftekort, <b>hypoxia</b>), en zonder hulp zou de tumor stoppen met groeien. De oplossing is <b>angiogenesis</b>: de aanleg van nieuwe bloedvaten (angio = vat, genesis = ontstaan). De tumor stuurt signalen naar het stroma, en de <b>endothelial cells</b> bouwen nieuwe vaatjes naar de tumor toe. Die brengen zuurstof en voedingsstoffen, en de tumor kan verder groeien. Daarom is <b>sustained angiogenesis</b> één van de zes hallmarks. Let op voor de examenval: angiogenese maakt geen groeifactoren, remt de apoptose niet en versnelt de DNA-replicatie niet. Ze levert gewoon bloed. En die bloedvaten zijn meteen ook de weg waarlangs kankercellen kunnen uitzaaien.</p>",
          result: "Nieuwe bloedvaten leveren zuurstof en voeding, zodat een tumor groter kan worden dan een paar millimeter.",
          confuse: [ { with: "Metastasis (the steps; colonization is rate limiting)", diff: "Angiogenesis brengt bloed naar de tumor; metastasis is kankercellen die via bloed of lymfe naar elders reizen." } ],
          exam: "Angiogenesis, the formation of new blood vessels, supports cancer cells by supplying blood, and thus oxygen and nutrients, to the tumor as its interior becomes hypoxic.",
          page: "../chapter_2/2.04_microenvironment_and_metastasis.html"
        },
        {
          id: "metastasis",
          name: "Metastasis (the steps; colonization is rate limiting)",
          full: "",
          problem: "Waarom is uitzaaiing zo dodelijk, en welke stap is voor een kankercel het moeilijkst?",
          short: "<b>Metastasis</b> = uitzaaiing naar een verre plek; oorzaak van ±90 % van de kankersterfte. Stappen: lokaal binnendringen (de cel verliest haar <b>adhesion</b>), vat in, meereizen, vat uit, kolonie stichten (<b>colonization</b>). Kolonisatie is de <b>rate-limiting step</b>: minder dan 1 op 1000 cellen leeft na 24 uur. Een <b>micrometastasis</b> kan jaren <b>dormant</b> blijven.",
          vs: "Hier: een nieuwe tumor op een verre plek, na een reis via bloed of lymfe. <b>Malignant</b>: de tumor dringt ter plaatse binnen in het weefsel ernaast.",
          story: "<p>Kanker doodt meestal niet op de plek waar hij begon, maar door uitzaaiingen: <b>metastasis</b> is verantwoordelijk voor zo’n 90 % van de kankersterfte. Een uitgezaaide kanker kun je nauwelijks nog wegsnijden of lokaal bestralen. Uitzaaien gaat in stappen. Eerst lokaal binnendringen, waarvoor de cel haar <b>adhesion</b> (vasthechting aan buren en matrix) moet verliezen. Dan een bloed- of lymfevat binnengaan, meereizen, het vat weer verlaten, en ten slotte een kolonie stichten: <b>colonization</b>. Welke stap is het moeilijkst? Onderzoekers kleurden kankercellen met <b>GFP</b> (green fluorescent protein, een groen oplichtend eiwit) en spoten ze in het bloed van een muis. Veel cellen raakten nog uit het vat. Maar daarna stierven de meeste, of overleefden ze zonder te delen, of vormden ze een <b>micrometastasis</b> van tien tot enkele duizenden cellen die stopte. Minder dan 1 op 1000 cellen leeft na 24 uur, en minder dan 0,1 % daarvan koloniseert. Kolonisatie is dus de <b>rate-limiting step</b> (de traagste, bepalende stap). Soms blijft een micrometastase jaren <b>dormant</b> (slapend) en groeit ze pas lang na de operatie uit.</p>",
          result: "Bijna alle cellen falen bij de kolonisatie; de weinige die slagen, maken de uitzaaiingen die patiënten doden.",
          confuse: [ { with: "Circulating tumor cells (CTCs) and lymph-node metastases", diff: "CTC’s zijn cellen die onderweg zijn in het bloed; metastasis is het hele proces, met kolonisatie als moeilijkste laatste stap." }, { with: "Benign vs malignant tumor", diff: "Malignant = ter plaatse binnendringen; metastasis = een nieuwe tumor op een verre plaats." } ],
          exam: "Metastasis, responsible for about 90 % of cancer deaths, proceeds by local invasion, entry into the circulation, exit from the vessels and colonization of a distant site, and colonization is the rate-limiting step.",
          page: "../chapter_2/2.04_microenvironment_and_metastasis.html"
        },
        {
          id: "ctc",
          name: "Circulating tumor cells (CTCs) and lymph-node metastases",
          full: "circulating tumor cell",
          problem: "Langs welke weg reizen kankercellen, en waarom vind je uitzaaiingen zo vaak in de lymfeklieren?",
          short: "Lymfevaten zijn groter en slapper: kankercellen gaan erin in klompjes die vastlopen in de <b>lymph nodes</b>, dus vaak <b>lymph-node metastases</b>. In bloedvaten gaan ze meestal één voor één: <b>circulating tumor cells</b> (<b>CTCs</b>), te vinden in een bloedstaal. Een <b>disseminated tumor cell</b> is al aangekomen in een ander orgaan.",
          vs: "Hier: een CTC reist nog in het bloed (je vindt ze in een bloedstaal). <b>Disseminated tumor cell</b>: is al aangekomen in een ander orgaan.",
          story: "<p>Een kankercel die wil uitzaaien, moet de wand van een vat doorbreken. Ze kan kiezen: een bloedvat of een lymfevat (<b>lymphatic vessel</b>, dat lymfe afvoert, het heldere vocht uit de weefsels). Lymfevaten zijn ruimer en hebben slappere wanden. Kankercellen gaan er daarom in kleine klompjes in. Die klompjes blijven steken in de <b>lymph nodes</b> (lymfeklieren, kleine filterorgaantjes langs de lymfevaten): zo ontstaan <b>lymph-node metastases</b>. Bloedvaten laten cellen meestal één voor één binnen, zelden in kleine groepjes. Die kankercellen in het bloed heten <b>circulating tumor cells</b> (CTC’s); met moderne celsorteertechnieken vind je ze in een bloedstaal, al zijn ze piepklein in aantal. Is de cel al aangekomen in een ander orgaan, dan heet ze een <b>disseminated tumor cell</b>. In een muismodel zaaiden klompjes CTC’s veel vaker uit dan losse cellen, waarschijnlijk omdat cellen die aan elkaar kleven doodssignalen onderdrukken.</p>",
          result: "Lymfevaten brengen klompjes naar de lymfeklieren; in het bloed reizen vooral losse CTC’s, maar clusters slagen beter.",
          confuse: [ { with: "Disseminated tumor cell", diff: "Een CTC is nog onderweg in het bloed; een disseminated tumor cell is al aangekomen in een ander orgaan." } ],
          exam: "Cancer cells enter the larger, flimsier lymphatic vessels in clumps that are trapped in lymph nodes, whereas they enter blood vessels mostly singly as circulating tumor cells, of which clusters metastasize more efficiently.",
          page: "../chapter_2/2.04_microenvironment_and_metastasis.html"
        }
      ]
    },
    {
      id: "h5", n: 5, color: "#c0392b",
      q: "Cancer gene classes: oncogenes (gas pedal stuck) vs tumor suppressors (brake gone)",
      qNl: "Twee soorten kankergenen: oncogen (gaspedaal vast) en tumorsuppressorgen (rem weg)",
      nl: "Een oncogen is te actief; één kapotte kopie volstaat. Een tumorsuppressorgen valt weg; meestal moeten beide kopieën kapot.",
      items: [
        {
          id: "protoonc",
          name: "Proto-oncogene and oncogene",
          full: "",
          problem: "Welk soort gen wordt gevaarlijk wanneer het te hard gaat werken?",
          short: "Een <b>proto-oncogene</b> is een normaal gen dat groei aanzwengelt. Een <b>gain-of-function mutation</b> maakt er een <b>oncogene</b> van: het eiwit wordt overactief of te veel gemaakt. Dat werkt <b>dominant</b>: één gemuteerde kopie volstaat. Dus fout: ‘een proto-oncogen moet beide allelen verliezen’.",
          vs: "Hier: gain-of-function; één gemuteerde kopie volstaat (dominant). <b>Tumor suppressor gene</b>: loss-of-function; meestal moeten beide kopieën uitvallen (recessive).",
          story: "<p>Elke cel heeft genen die groei en deling aanzwengelen: het gaspedaal. Zo’n normaal gen heet een <b>proto-oncogene</b> (proto = vóór, het gen voor het misloopt). Gaat er een mutatie in die het product sterker maakt, een <b>gain-of-function mutation</b>, dan wordt het eiwit overactief of wordt er te veel van gemaakt. Het gemuteerde gen heet dan een <b>oncogene</b> (onkos = tumor): het duwt de cel richting kanker. Belangrijk is dat een oncogen <b>dominant</b> werkt: één gemuteerde kopie volstaat. Het overactieve eiwit drukt het gaspedaal al in, en het normale eiwit van de andere kopie kan dat niet ongedaan maken. Beroemde voorbeelden zijn <b>Ras</b> (een schakelaar die groeisignalen doorgeeft) en <b>Myc</b>. Onthoud de examenformulering letterlijk: een oncogene is ‘a mutant gene whose overactive form causes cancer’, een proto-oncogene is ‘a normal gene in which a gain-of-function mutation can drive a cell towards cancer’.</p>",
          result: "Eén gemuteerde kopie is genoeg: het gaspedaal zit vast en de cel deelt te veel.",
          confuse: [ { with: "Tumor suppressor gene (and genome maintenance genes)", diff: "Een oncogen is gevaarlijk door gain-of-function in één kopie (dominant); een tumorsuppressor door loss-of-function, meestal van beide kopieën (recessief)." }, { with: "Proto-oncogene vs oncogene", diff: "Proto-oncogene = het normale gen; oncogene = de overactieve, gemuteerde vorm." } ],
          exam: "A proto-oncogene is a normal gene in which a gain-of-function mutation can drive a cell towards cancer; the resulting oncogene acts dominantly, so mutation of one copy is enough.",
          page: "../chapter_2/2.05_oncogenes_and_tumor_suppressors.html"
        },
        {
          id: "tsg",
          name: "Tumor suppressor gene (and genome maintenance genes)",
          full: "",
          problem: "Welk soort gen wordt gevaarlijk wanneer het wegvalt?",
          short: "Een <b>tumor suppressor gene</b> is een normaal remgen; een <b>loss-of-function mutation</b> laat de rem wegvallen. Meestal <b>recessive</b>: één goede kopie remt nog, dus beide kopieën moeten uitvallen. <b>Genome maintenance genes</b> (bv. DNA-herstel) zijn een subgroep: hun verlies geeft instabiliteit. Gas vast of rem weg: beide kunnen te veel deling geven.",
          vs: "Hier: loss-of-function; meestal moeten beide kopieën uitvallen (recessive). <b>Oncogene</b>: gain-of-function; één gemuteerde kopie volstaat (dominant).",
          story: "<p>Naast het gaspedaal heeft een cel remmen: genen die de deling afremmen of het genoom beschermen. Zo’n gen heet een <b>tumor suppressor gene</b> (suppress = onderdrukken). Het wordt gevaarlijk door een <b>loss-of-function mutation</b>: het eiwit ontbreekt of werkt niet meer, en de rem valt weg. Een tumorsuppressor werkt meestal <b>recessive</b>: zolang één goede kopie werkende rem-eiwitten maakt, remt de cel nog. Pas als beide kopieën weg zijn, faalt de rem (Figuur 2-18). Een subgroep zijn de <b>genome maintenance genes</b>, bijvoorbeeld DNA-herstelgenen: hun verlies maakt de cel onstabiel, zodat andere mutaties sneller komen. Gaspedaal en rem zijn ‘twee kanten van dezelfde munt’: te veel deelsignaal kan komen van een vastgezet gaspedaal of van een doorgeknipte remkabel. De auto rijdt in beide gevallen te snel. De bekendste tumorsuppressoren zijn <b>Rb</b> (bak 6) en <b>p53</b> (bak 8).</p>",
          result: "Pas als beide kopieën uitvallen, is de rem weg en kan de cel ontsporen.",
          confuse: [ { with: "Proto-oncogene and oncogene", diff: "Tumorsuppressor: verlies van functie, meestal 2 hits; oncogen: winst van functie, 1 hit." } ],
          exam: "A tumor suppressor gene is a normal gene in which a loss-of-function mutation can contribute to cancer; it usually acts recessively, so both copies must be inactivated.",
          page: "../chapter_2/2.05_oncogenes_and_tumor_suppressors.html"
        },
        {
          id: "threeways",
          name: "Three accidents that make an oncogene (point mutation, gene amplification, rearrangement)",
          full: "",
          problem: "Welke ongelukken in het DNA maken van een normaal groeigen een oncogen?",
          short: "Een proto-oncogen wordt oncogen via een <b>hyperactive protein</b> of <b>overproduction</b> van normaal eiwit. Drie ongelukken: een <b>point mutation</b> of kleine deletie (coderend deel: hyperactief; regulerend gebied: te veel), <b>gene amplification</b> (extra kopieën, bv. 15 i.p.v. 2: te veel), <b>chromosomal rearrangement</b> (hyperactief <b>fusion protein</b>, of gen naast sterke promoter: te veel).",
          vs: "Hier: het groeigen wint activiteit of kopieën (bv. gene amplification) en wordt een oncogen. <b>Loss of heterozygosity</b>: de cel verliest de goede kopie van een remgen.",
          story: "<p>Begin met een gewoon proto-oncogen dat een normale hoeveelheid normaal eiwit maakt. Op eiwitniveau kan het maar op twee manieren ‘te sterk’ worden: een <b>hyperactive protein</b> (elk molecule werkt te hard) of <b>overproduction</b> (te veel moleculen van een normaal eiwit). Drie soorten ongelukken geven één van die twee. Eén: een kleine verandering, een <b>point mutation</b> of kleine <b>deletion</b>. In het coderende deel geeft dat een hyperactief eiwit; in een regulerend gebied (bv. een <b>promoter</b>) een normaal eiwit dat te veel gemaakt wordt. Twee: <b>gene amplification</b>, fouten bij de DNA-replicatie maken extra kopieën van het gen (bv. 15 in plaats van 2), dus veel te veel eiwit. Drie: een <b>chromosomal rearrangement</b> (breuk en herlijming, zoals een translocatie). Dat kan het gen versmelten met een ander gen tot een hyperactief <b>fusion protein</b>, of het gen naast de sterke promoter van een ander, druk afgelezen gen zetten, zodat het normale eiwit massaal gemaakt wordt.</p>",
          result: "Altijd hetzelfde eindpunt: een hyperactief eiwit of te veel van een normaal eiwit.",
          confuse: [ { with: "Loss of heterozygosity (six ways to lose the second copy)", diff: "Gene amplification wint extra kopieën (oncogen); LOH verliest de tweede, verschillende kopie (tumorsuppressor)." } ],
          exam: "A proto-oncogene becomes an oncogene by a small change in its coding or regulatory sequence, by gene amplification, or by a chromosomal rearrangement, each giving either a hyperactive protein or overproduction of the normal protein.",
          page: "../chapter_2/2.05_oncogenes_and_tumor_suppressors.html"
        },
        {
          id: "egfr",
          name: "EGF receptor in glioblastoma (truncated receptor)",
          full: "epidermal growth factor receptor",
          problem: "Hoe kan een receptor ‘deel’ blijven roepen terwijl er geen signaal is?",
          short: "De <b>EGF receptor</b> vangt buiten de cel zijn <b>ligand</b> EGF en geeft dan ‘deel’ door. In <b>glioblastoma</b> knipt een deletie vaak een stuk van het <b>extracellular domain</b> weg. Die <b>truncated</b> receptor is altijd actief, ook zonder EGF: een <b>activating alteration</b> (gain-of-function), ondanks het verloren stuk.",
          vs: "Hier: er valt een stuk eiwit weg, toch wint de receptor activiteit: gain-of-function. <b>Loss-of-function</b>: het eiwit werkt minder of niet meer (tumorsuppressorpatroon).",
          story: "<p><b>EGF</b> (epidermal growth factor) is een klein signaaleiwit dat cellen zegt te delen. De <b>EGF receptor</b> zit in het celmembraan, als een deurbel. Het <b>extracellular domain</b> (het deel buiten de cel) vangt EGF, het <b>ligand</b> (het signaalmolecule dat aan de receptor bindt). Dan krijgt het <b>intracellular domain</b> (het deel binnen) fosfaatgroepen opgeplakt (<b>phosphorylation</b>, een aan-knop) en gaat het signaal ‘deel’ de cel in. In <b>glioblastoma</b>, de meest voorkomende hersentumor, knipt een deletie vaak een stuk van het buitendeel weg. De ingekorte (<b>truncated</b>) receptor is dan altijd actief, ook zonder EGF: een kapotte deurbel die rinkelt terwijl niemand op de knop drukt. Dit is ongeluk type 1: een deletie in het coderende deel geeft een hyperactief eiwit. Het is dus een <b>activating alteration</b>, een gain-of-function, géén verlies van functie, ook al is er een stuk weg.</p>",
          result: "De receptor stuurt voortdurend ‘deel’ de cel in: een oncogen.",
          confuse: [ { with: "Tumor suppressor gene (and genome maintenance genes)", diff: "Een stuk eiwit kwijt klinkt als verlies, maar hier wint de receptor een activiteit (signaal zonder ligand): gain-of-function, oncogenpatroon." } ],
          exam: "In glioblastoma a deletion removing part of the extracellular domain of the EGF receptor makes the truncated receptor active without its ligand, an activating gain-of-function alteration.",
          page: "../chapter_2/2.05_oncogenes_and_tumor_suppressors.html"
        },
        {
          id: "whichmut",
          name: "Which mutations can result in an oncogene?",
          full: "",
          problem: "Je krijgt een lijst mutaties: welke kunnen een oncogen opleveren?",
          short: "Toets: wordt het product actiever of talrijker? Dan kan het een oncogen geven. Ja: een <b>silencer</b> weg in de 3′ <b>UTR</b>, een activerende <b>point mutation</b>, een translocatie onder een <b>constitutive promoter</b>. Nee (verlies van functie): coderend gebied of beide kopieën weg, <b>enhancer</b> weg, <b>3′ splice acceptor</b> weg, <b>premature stop codon</b>.",
          vs: "Hier: een <b>silencer</b> wegnemen geeft méér product, dus kan een oncogen geven. <b>Enhancer</b>: wegnemen geeft minder product, dus geen oncogen.",
          story: "<p>Dit is een leerdoel van de cursus en een vraag uit de syllabus (2.4). Gebruik één toets: maakt de mutatie het product actiever of talrijker? Dan ja. Maakt ze het kapot of minder? Dan nee. Ja: een deletie van een <b>silencer</b> in de 3′ <b>UTR</b> (UTR = untranslated region, het niet-vertaalde stuk van het mRNA; een silencer zet expressie zachter), want zonder rem op de expressie komt er meer product. Ja: een <b>point mutation</b>, als die een aminozuur zo verandert dat het eiwit hyperactief wordt, zoals bij Ras. Ja: een translocatie die het coderende deel onder een <b>constitutive promoter</b> (een promoter die altijd aan staat) zet. Nee: het hele coderende gebied weg (geen eiwit), een <b>enhancer</b> weg (een enhancer versterkt, dus minder product), een <b>3′ splice acceptor</b> weg (het intron wordt verkeerd uitgeknipt, kapot eiwit), en een <b>premature stop codon</b> (afgeknot eiwit). Die laatste vier zijn verliezen: het patroon van een tumorsuppressor. Let op: dit is Claude’s redenering, de syllabus geeft geen officiële sleutel.</p>",
          result: "Oncogeen: silencer weg, activerende puntmutatie, translocatie onder een altijd-aan-promoter. Niet: alles wat het eiwit kapotmaakt of vermindert.",
          confuse: [ { with: "Silencer vs enhancer", diff: "Een silencer wegnemen geeft méér product (ja); een enhancer wegnemen geeft minder product (nee)." } ],
          exam: "Mutations that increase the activity or amount of the product, such as deletion of a silencer, an activating point mutation or a translocation under a constitutive promoter, can create an oncogene, whereas deletions, splice-site loss or premature stop codons cause loss of function.",
          page: "../chapter_2/2.05_oncogenes_and_tumor_suppressors.html"
        }
      ]
    },
    {
      id: "h6", n: 6, color: "#b35900",
      q: "Rb and the two-hit model: how a cell loses both copies of a tumor suppressor gene",
      qNl: "Rb en het two-hit model: hoe een cel beide kopieën van een remgen verliest",
      nl: "Het retinoblastoom toonde dat een remgen pas faalt als beide kopieën weg zijn. Er zijn zes manieren om de tweede kopie te verliezen.",
      items: [
        {
          id: "retino",
          name: "Retinoblastoma and the two-hit model",
          full: "",
          problem: "Waarom krijgen sommige kinderen tumoren in beide ogen, en andere maar één tumor in één oog?",
          short: "<b>Retinoblastoma</b> (netvlieskanker bij kinderen) toonde het <b>two-hit model</b>. <b>Hereditary</b>: één kapotte <b>Rb</b>-kopie in elke cel; één extra hit in een netvliescel volstaat → meerdere tumoren, beide ogen. <b>Nonhereditary</b>: twee hits in dezelfde cellijn nodig → één tumor, één oog. Rb werd gevonden via een deletie op <b>chromosome 13</b>.",
          vs: "Hier: de twee hits treffen de twee kopieën van één gen (Rb). <b>Knudson's multiple hit theory</b>: meerdere hits in verschillende genen, na elkaar, tijdens de progressie.",
          story: "<p>Een gen dat wég is, kun je niet vinden door het aan cellen toe te voegen, zoals bij een oncogen. Je moet zoeken naar wat ontbreekt. De sleutel kwam van een zeldzame kinderkanker: <b>retinoblastoma</b>, een kanker van het netvlies (<b>retina</b>), bij ongeveer 1 kind op 20 000. Er zijn twee vormen. Bij de <b>hereditary</b> (erfelijke) vorm erft het kind één kapotte kopie van het gen <b>Rb</b>, die dus in álle cellen zit. Er is maar één extra ongeluk in een netvliescel nodig om de tweede kopie te verliezen. Dat gebeurt in meerdere cellen: meerdere tumoren, meestal in beide ogen. Bij de <b>nonhereditary</b> vorm moeten twee onafhankelijke ongelukken in dezelfde cellijn beide kopieën uitschakelen. Dat is zo zeldzaam dat er maar één tumor komt, in één oog. Het gen werd gevonden doordat sommige patiënten een zichtbare deletie van een band op <b>chromosome 13</b> hadden; diezelfde plek was ook weg in tumorcellen. Dit is het <b>two-hit model</b>, dat geldt voor elke tumorsuppressor.</p>",
          result: "Erfelijk: 1 hit al aanwezig → meerdere tumoren, beide ogen. Niet-erfelijk: 2 hits nodig → één tumor, één oog.",
          confuse: [ { with: "Knudson's multiple hit theory (clonal evolution)", diff: "Hier zijn de twee hits de twee kopieën van één gen (Rb); Knudson’s multiple hits zijn mutaties in verschillende genen tijdens de progressie." } ],
          exam: "In hereditary retinoblastoma every cell carries one defective Rb allele, so inactivation of the remaining functional allele in a single retinal cell is enough to start a tumor, giving multiple tumors in both eyes.",
          page: "../chapter_2/2.06_rb_and_losing_the_second_copy.html"
        },
        {
          id: "rb",
          name: "Rb protein (RB1): the cell-cycle brake",
          full: "retinoblastoma protein",
          problem: "Wat doet Rb in een gewone cel, en waarom is het meer dan een oogkankergen?",
          short: "Het <b>Rb protein</b> (gen <b>RB1</b>) is een universele rem op de celcyclus: het houdt de cel in <b>G1</b> en verhindert een te vroege start van de <b>S phase</b>. Zonder Rb gaat de cel ongecontroleerd de cyclus in. Rb ontbreekt ook in veel gewone carcinomen (long, borst, blaas).",
          vs: "Hier: Rb is de gewone rem op de start van de celcyclus (G1 naar S). <b>p53</b>: komt pas op bij stress; het is de guardian of the genome.",
          story: "<p>Het gen <b>Rb</b> (in het examen ook <b>RB1</b>) maakt het <b>Rb protein</b>. Dat is een universele regelaar van de celcyclus, aanwezig in bijna alle cellen. Het is één van de belangrijkste remmen: het houdt de cel in <b>G1</b> tot de juiste signalen er zijn, en verhindert zo dat de cel te vroeg naar de <b>S phase</b> (waar het DNA gekopieerd wordt) gaat. Valt Rb weg, dan kan de cel de cyclus binnengaan wanneer ze dat niet zou mogen. Rb is dus geen oogkankergen alleen. Het ontbreekt ook in veel gewone, niet-erfelijke (<b>sporadic</b>) kankers: carcinomen van long, borst en blaas. Die hebben meer mutaties nodig en verschijnen later in het leven, maar het verlies van Rb is er vaak een belangrijke stap. Let op de examenval: Rb is níet de ‘guardian of the genome’. Rb bewaakt de poort van de celcyclus; de bewaker van het genoom is p53.</p>",
          result: "Zonder Rb mag de cel ongecontroleerd de celcyclus in.",
          confuse: [ { with: "p53, the stress sensor (guardian of the genome)", diff: "Rb is altijd aanwezig en remt de start van de cyclus; p53 is normaal schaars en komt pas op bij stress (guardian of the genome)." } ],
          exam: "The Rb protein is a universal brake on the cell cycle that holds cells in G1 and prevents inappropriate entry into S phase; it is also lost in lung, breast and bladder carcinomas.",
          page: "../chapter_2/2.06_rb_and_losing_the_second_copy.html"
        },
        {
          id: "loh",
          name: "Loss of heterozygosity (six ways to lose the second copy)",
          full: "LOH",
          problem: "Een cel heeft nog één goede kopie van een remgen: hoe raakt ze die ook kwijt?",
          short: "<b>Loss of heterozygosity</b> (LOH): de cel had één goede en één kapotte kopie en verliest de goede. Zes manieren: <b>deletion</b>, <b>point mutation</b>, <b>chromosome loss</b> (verdeelfout), <b>mitotic recombination</b> (dochter krijgt twee kapotte kopieën), <b>gene conversion</b> (goede kopie overschreven) en <b>epigenetic silencing</b>. Daarna is er geen werkend rem-eiwit meer.",
          vs: "Hier: de cel verliest de goede kopie van een remgen (tumorsuppressor). <b>Gene amplification</b>: de cel wint extra kopieën van een groeigen (oncogen).",
          story: "<p>Neem een cel met één kapotte en één goede kopie van een tumorsuppressor, bijvoorbeeld Rb. Ze is nog gezond. De eerste kopie ging meestal verloren door een klein, precies ongeluk: een kleine deletie of een puntmutatie. De tweede gaat vaker verloren door een groot, slordig ongeluk, het soort dat gebeurt in een cel die al onstabiel is. Het resultaat heet altijd <b>loss of heterozygosity</b> (LOH): de cel had twee verschillende allelen (<b>heterozygous</b>), nu heeft ze alleen nog de kapotte. Figuur 2-23 geeft zes manieren. Eén: <b>deletion</b>, het stuk met de goede kopie valt weg. Twee: een <b>point mutation</b> maakt de goede kopie kapot. Drie: <b>chromosome loss</b>, het hele chromosoom met de goede kopie gaat verloren door een verdeelfout in de mitose. Vier: <b>mitotic recombination</b>, de twee homologe chromosomen wisselen in de mitose stukken uit, en een dochtercel krijgt twee keer de kapotte kopie. Vijf: <b>gene conversion</b>, de goede kopie wordt ‘overschreven’ met de volgorde van de kapotte. Zes: <b>epigenetic silencing</b>, de goede kopie wordt uitgezet zonder dat er een letter verandert.</p>",
          result: "Welke weg ook: er blijft geen werkend rem-eiwit over, en de tumorsuppressor is uitgeschakeld.",
          confuse: [ { with: "Three accidents that make an oncogene (point mutation, gene amplification, rearrangement)", diff: "LOH is een kopie verliezen (tumorsuppressor); gene amplification is extra kopieën winnen (oncogen)." }, { with: "Mitotic recombination vs gene conversion", diff: "Mitotic recombination wisselt stukken tussen homologen uit; gene conversion overschrijft de goede kopie met de kapotte volgorde." } ],
          exam: "The remaining good copy of a tumor suppressor can be lost by deletion, point mutation, chromosome loss, mitotic recombination, gene conversion or epigenetic silencing, all giving loss of heterozygosity.",
          page: "../chapter_2/2.06_rb_and_losing_the_second_copy.html"
        },
        {
          id: "epi",
          name: "Epigenetic silencing (promoter methylation)",
          full: "",
          problem: "Kan een remgen uitvallen zonder dat er één letter van het DNA verandert?",
          short: "<b>Epigenetic silencing</b>: methylgroepen op de C’s van <b>CG sequences</b> in de <b>promoter</b> (<b>DNA methylation</b>) zetten een tumorsuppressorgen uit. De DNA-letters blijven onveranderd, maar het gen zwijgt, en dat patroon gaat over naar alle dochtercellen.",
          vs: "Hier: methylgroepen zetten het gen uit; de DNA-letters blijven gelijk. <b>Point mutation</b>: één DNA-letter verandert.",
          story: "<p>Ja, en dat is de zesde manier om de tweede kopie te verliezen. Vóór elk gen ligt een <b>promoter</b>: het stuk DNA waar het aflezen begint. Op sommige plaatsen staat er een C gevolgd door een G (een <b>CG sequence</b>). De cel kan op die C’s een kleine methylgroep (–CH₃) plakken: <b>DNA methylation</b>. Raakt de promoter van de goede kopie van een tumorsuppressor zo vol methylgroepen, dan wordt het gen niet meer afgelezen. De DNA-letters zijn nog perfect in orde, maar het gen zwijgt. Dat heet <b>epigenetic silencing</b>. Het verraderlijke is dat dit patroon bij elke deling naar de dochtercellen gekopieerd wordt: de uitschakeling is blijvend voor de hele cellijn. Daarom staat ‘promoter DNA methylation’ in het quiz als antwoord op de vraag welk proces een tumorsuppressor stillegt zonder de nucleotidevolgorde te veranderen.</p>",
          result: "Het gen is intact maar staat permanent uit, ook in alle dochtercellen.",
          confuse: [ { with: "Loss of heterozygosity (six ways to lose the second copy)", diff: "De andere vijf manieren veranderen of verliezen DNA; epigenetic silencing laat de letters intact." } ],
          exam: "Methylation of the cytosines in CG sequences of a tumor suppressor's promoter silences the gene without changing its nucleotide sequence, and the silencing is inherited by daughter cells.",
          page: "../chapter_2/2.06_rb_and_losing_the_second_copy.html"
        }
      ]
    },
    {
      id: "h7", n: 7, color: "#5d6d7e",
      q: "Cancer genome sequencing: driver mutations, mutation patterns and three key pathways",
      qNl: "Tumor-DNA lezen: drivers, mutatiepatronen en de drie routes die bijna elke kanker breekt",
      nl: "Duizenden tumoren werden gesequencet. Zo’n 300 genen kunnen kanker drijven, maar ze breken telkens dezelfde drie controles.",
      items: [
        {
          id: "scan",
          name: "Scanning cancer genomes (whole genome, exome, TCGA, COSMIC)",
          full: "The Cancer Genome Atlas; Catalog of Somatic Mutations in Cancer",
          problem: "Hoe vind je alle veranderingen in het DNA van een tumor in één keer?",
          short: "Je kunt een tumor lezen op niveau van <b>whole genome</b>, <b>exome</b> (de ±21 000 eiwitcoderende genen, goedkoper), <b>copy number</b>, methylering, RNA en eiwitten, altijd vergeleken met normale cellen van dezelfde persoon. <b>The Cancer Genome Atlas</b>: meer dan 10 000 tumoren van 33 types. <b>COSMIC</b> = Catalog of Somatic Mutations in Cancer.",
          vs: "Hier: het <b>exome</b> = alleen de ±21 000 eiwitcoderende genen lezen (goedkoper). <b>Whole genome</b>: al het DNA lezen, elke mutatie, maar duurder.",
          story: "<p>Vroeger vond men kankergenen één voor één. Sinds DNA-sequencing goedkoop werd (hoofdstuk 4), kun je het hele genoom van een kankercel lezen. Er zijn verschillende niveaus. Het hele genoom lezen (<b>whole genome sequencing</b>) toont elke mutatie, maar is het duurst. Goedkoper is enkel het <b>exome</b>: de ongeveer 21 000 eiwitcoderende genen, waar de mutaties zitten die een eiwit veranderen of verhinderen. Je kunt ook het <b>copy number</b> meten (welke stukken verdwenen of verdubbeld zijn, welke chromosomen te veel of te weinig), de epigenetische merktekens zoals methylering, het RNA (hoeveel van elk gen wordt afgelezen) en de eiwitten (met <b>mass spectrometry</b>). Telkens vergelijk je met normale cellen, liefst uit hetzelfde weefsel van dezelfde persoon, zodat je ziet wat echt van de tumor is. <b>The Cancer Genome Atlas</b> deed dit voor meer dan 10 000 tumoren van 33 kankertypes; de gratis databank <b>COSMIC</b> verzamelt alle somatische mutaties.</p>",
          result: "Een volledig beeld van de veranderingen in tumoren, waaruit patronen in genen en routes blijken.",
          confuse: [ { with: "Whole genome vs exome", diff: "Whole genome = alles; exome = alleen de ~21 000 eiwitcoderende genen (goedkoper)." } ],
          exam: "A cancer genome can be scanned at the level of the whole genome, the exome, copy number, epigenetic marks, RNA and proteins, always compared with normal cells, ideally from the same person.",
          page: "../chapter_2/2.07_cancer_genomes_and_pathways.html"
        },
        {
          id: "pattern",
          name: "Mutation pattern: oncogene vs tumor suppressor",
          full: "",
          problem: "Kun je aan de mutaties alleen al zien of een gen een oncogen of een tumorsuppressor is?",
          short: "Leg de mutaties van één gen uit veel tumoren naast elkaar. <b>Oncogene</b>: steeds dezelfde <b>missense mutation</b> op één of enkele plekken (bv. <b>PIK3CA</b>). <b>Tumor suppressor</b>: <b>truncating mutations</b> (<b>nonsense</b>, <b>frameshift</b>) verspreid over het hele gen (bv. Rb). Reden: een eiwit activeren is moeilijk, kapotmaken is makkelijk.",
          vs: "Hier: het patroon zegt welk soort gen het is (oncogen of tumorsuppressor). <b>Driver vs passenger</b>: zegt of één mutatie de tumor helpt.",
          story: "<p>Leg alle mutaties die in één gen gevonden zijn bij honderden patiënten naast elkaar. Je ziet dan twee heel verschillende patronen (Figuur 2-24). Bij een oncogen duikt steeds dezelfde verandering op, op één of enkele plekken. Het zijn <b>missense mutations</b> (één letter anders, dus een ander aminozuur). Voorbeeld: <b>PIK3CA</b>, het gen voor een deel van het enzym PI 3-kinase, met mutaties gegroepeerd in het kinasedomein. Bij een tumorsuppressor zie je <b>truncating mutations</b> (mutaties die het eiwit afknotten, zoals <b>nonsense</b>: een vroegtijdig stopcodon, of <b>frameshift</b>: het leesraam verschuift), verspreid over het hele gen. Voorbeeld: Rb. Waarom? Een eiwit hyperactief maken is moeilijk: je moet precies de juiste plek op de juiste manier raken. Een eiwit kapotmaken is makkelijk: bijna overal werkt het.</p>",
          result: "Oncogen: dezelfde missense op enkele plekken. Tumorsuppressor: afknottende mutaties overal.",
          confuse: [ { with: "Proto-oncogene and oncogene", diff: "Bak 5 zegt wat een oncogen is; dit item zegt hoe je het in sequentiedata herkent." } ],
          exam: "Oncogene mutations recur at one or a few positions as the same missense change (e.g. PIK3CA), whereas tumor suppressor mutations are truncating mutations scattered across the gene (e.g. Rb), because activation is hard and inactivation is easy.",
          page: "../chapter_2/2.07_cancer_genomes_and_pathways.html"
        },
        {
          id: "driver",
          name: "Driver vs passenger mutations (cancer-critical genes)",
          full: "",
          problem: "Een tumor bevat duizenden mutaties: welke veroorzaken de kanker echt?",
          short: "Een <b>driver mutation</b> geeft de cel een selectief voordeel (meer deling, minder sterven) en komt bij veel patiënten terug. Een <b>passenger mutation</b> lift toevallig mee door de instabiliteit, helpt de tumor niet en zie je zelden twee keer. <b>Cancer-critical genes</b>: ±300 genen (±1 % van onze genen) die kanker kunnen helpen veroorzaken.",
          vs: "Hier: driver of passenger zegt iets over een mutatie (helpt ze de tumor?). <b>Proto-oncogene and oncogene</b>: zegt iets over een gen (normaal of overactief).",
          story: "<p>Omdat kankercellen onstabiel zijn, dragen ze een hoop mutaties die toevallig meeliften. Die heten <b>passengers</b>: ze zijn er, maar ze geven geen voordeel en helpen de tumor niet. De mutaties die de kanker echt veroorzaken of vooruit helpen, heten <b>drivers</b>: ze geven de cel een selectief voordeel, meer deling of minder sterven. Hoe herken je ze? Vooral aan de frequentie: een driver in een belangrijk gen zie je telkens opnieuw, bij veel patiënten met hetzelfde kankertype. Een passenger zie je maar zelden. Zo kwam men tot een lijst van <b>cancer-critical genes</b>: alle genen waarvan een verandering kan bijdragen aan het ontstaan of de evolutie van kanker. Het zijn er ongeveer 300, zo’n 1 % van onze genen. Ze zijn heel divers: signalen en celcyclus, maar ook metabolisme, chromatine, RNA-splicing, eiwithuishouding en differentiatie.</p>",
          result: "Een paar drivers maken de kanker; de vele passengers zijn bijproducten van de instabiliteit.",
          confuse: [ { with: "Proto-oncogene and oncogene", diff: "Driver/passenger zegt iets over een mutatie; proto-oncogene/oncogene over een gen." } ],
          exam: "A driver mutation gives cells a proliferative or selective advantage and recurs in many patients, whereas a passenger mutation is an accidental by-product of genetic instability that does not promote tumor growth.",
          page: "../chapter_2/2.07_cancer_genomes_and_pathways.html"
        },
        {
          id: "pathways",
          name: "Three pathways: Rb, RTK / Ras / PI 3-kinase, p53",
          full: "RTK = receptor tyrosine kinase; PI 3-kinase = phosphoinositide 3-kinase",
          problem: "Rb en Ras zijn maar in een minderheid van de kankers gemuteerd; wat gebeurt er in de rest?",
          short: "Bijna elke kanker breekt drie routes: de <b>Rb pathway</b> (start van de celcyclus), de <b>RTK/Ras/PI 3-kinase pathway</b> (groeisignalen naar binnen) en de <b>p53 pathway</b> (stress en DNA-schade). Zo vallen de normale remmen op deling weg. Meestal is er één gemuteerd gen per route: is ze kapot, dan helpt een tweede niet meer.",
          vs: "Hier: in de <b>Rb pathway</b> is Rb een rem (tumorsuppressor) op de start van de cyclus. <b>Ras</b> (RTK/Ras/PI 3-kinase pathway): een gaspedaal (proto-oncogen) dat groeisignalen doorgeeft.",
          story: "<p>Zelfs de bekendste kankergenen zoals Rb en Ras zijn maar in een minderheid van de patiënten gemuteerd. Het antwoord kwam toen men naar routes (<b>pathways</b>: ketens van eiwitten die samen één controle uitvoeren) keek in plaats van naar losse genen. In een studie van 91 <b>glioblastomas</b> vond men 79 genen die bij meer dan één patiënt gemuteerd waren. Drie groepen sprongen eruit. De <b>Rb pathway</b> regelt de start van de celcyclus. De <b>RTK / Ras / PI 3-kinase pathway</b> brengt groeisignalen van buiten naar binnen: een <b>RTK</b> (receptor tyrosine kinase, een receptor die fosfaatgroepen plakt als er een groeifactor bindt, zoals de EGF-receptor) zet <b>Ras</b> aan (een schakelaar-eiwit), en dat zet <b>PI 3-kinase</b> aan (een enzym dat groei stuurt). De <b>p53 pathway</b> reageert op stress en DNA-schade. Bij 74 % waren alle drie geraakt. Opvallend: per tumor is er meestal maar één gen per route gemuteerd. Is de route kapot, dan geeft een tweede mutatie geen extra voordeel en wordt ze niet geselecteerd. Ook bij eierstokkanker: 67 % Rb-route, 45 % Ras/PI 3-kinase, meer dan 96 % p53-route.</p>",
          result: "Bijna elke kanker breekt drie controles: celcyclus, celproliferatie en celoverleving; welk gen het doet, maakt niet uit.",
          confuse: [ { with: "Driver vs passenger mutations (cancer-critical genes)", diff: "300 verschillende genen klinkt complex, maar ze komen samen in maar drie hoofdroutes." }, { with: "Ras vs Rb", diff: "Ras is een gaspedaal (proto-oncogen) in de groeisignaal-route; Rb is een rem (tumorsuppressor) op de start van de cyclus." } ],
          exam: "Nearly every cancer disrupts three pathways, the Rb pathway (cell-cycle entry), the RTK/Ras/PI 3-kinase pathway (growth signals) and the p53 pathway (stress and DNA damage), usually with only one mutated gene per pathway.",
          page: "../chapter_2/2.07_cancer_genomes_and_pathways.html"
        }
      ]
    },
    {
      id: "h8", n: 8, color: "#a0306a",
      q: "p53 and colorectal cancer: the stress guardian, and the mutation order Apc → K-Ras → p53",
      qNl: "p53 en darmkanker: de bewaker bij stress, en de volgorde Apc → K-Ras → p53",
      nl: "p53 houdt beschadigde cellen tegen, dus een kankercel moet het uitschakelen. Bij darmkanker gebeurt dat als laatste stap.",
      items: [
        {
          id: "p53",
          name: "p53, the stress sensor (guardian of the genome)",
          full: "TP53 = tumor protein 53 (the gene)",
          problem: "Wie houdt een beschadigde of ontspoorde cel tegen, en waarom moet bijna elke kanker die uitschakelen?",
          short: "<b>p53</b> (gen <b>TP53</b>), de <b>guardian of the genome</b>, is in ±50 % van alle kankers gemuteerd. Normaal is er weinig; het stijgt bij stress: <b>DNA damage</b>, korte <b>telomeres</b>, <b>hypoxia</b>, <b>osmotic</b> of <b>oxidative stress</b>, <b>oncogene overdrive</b>. Dan stopt de cel (<b>cell-cycle arrest</b>, <b>senescence</b>) of sterft ze (<b>apoptosis</b>). Muizen zonder p53: allemaal kanker vóór 10 maanden.",
          vs: "Hier: p53 is normaal schaars en komt pas op bij stress; het kan ook apoptose uitlokken. <b>Rb</b>: is gewoon aanwezig als vaste rem op de start van de celcyclus.",
          story: "<p><b>p53</b> is een eiwit (genoemd naar zijn massa, 53 kilodalton; het gen heet <b>TP53</b>). Het is in ongeveer 50 % van alle kankers gemuteerd, meer dan elk ander gen. In een gezonde cel is er bijna geen p53: het wordt voortdurend gemaakt en meteen afgebroken. Muizen zonder p53 zien er normaal uit, maar krijgen allemaal kanker voor ze 10 maanden oud zijn. p53 is dus een noodhulp. Het niveau stijgt bij gevaar: <b>DNA damage</b>, korter wordende <b>telomeres</b>, <b>hypoxia</b> (zuurstoftekort), <b>osmotic stress</b> (zwellen of krimpen), <b>oxidative stress</b> (vrije radicalen) en <b>oncogene overdrive</b>, groeisignalen die zo sterk zijn dat de cel over haar grenzen gaat (bv. te veel Myc). Dan kiest p53 tussen twee antwoorden: stoppen met delen (tijdelijke <b>cell-cycle arrest</b> om te herstellen, of blijvende <b>senescence</b>), of netjes sterven door <b>apoptosis</b>. Een cel met onherstelde DNA-schade en een werkend p53 kan dus niet woekeren. Daarom heet p53 de <b>guardian of the genome</b> (bewaker van het genoom), en moet een kankercel het uitschakelen om te overleven.</p>",
          result: "Een beschadigde cel stopt of sterft; zonder p53 deelt ze verder met al haar schade.",
          confuse: [ { with: "Rb protein (RB1): the cell-cycle brake", diff: "Rb is altijd aanwezig en remt de start van de cyclus; p53 is schaars en komt pas op bij stress, en kan ook apoptose uitlokken." }, { with: "Ras", diff: "Ras geeft groeisignalen door (proto-oncogen); het is geen bewaker van het genoom." } ],
          exam: "p53 is the guardian of the genome: this tumor suppressor, mutated in about half of human cancers, senses stress such as DNA damage and responds by halting the cell cycle for repair, senescence or apoptosis.",
          page: "../chapter_2/2.08_p53_and_colorectal_cancer.html"
        },
        {
          id: "p21",
          name: "How p53 acts: transcription regulator, p21 and Cdk",
          full: "Cdk = cyclin-dependent kinase",
          problem: "Hoe zet p53 de celcyclus concreet stil?",
          short: "p53 is een <b>transcription regulator</b>: het bindt DNA en zet genen aan. Keten: DNA-schade → p53 wordt niet meer afgebroken en stijgt → p53 zet <b>p21</b> aan → p21 blokkeert de <b>Cdk</b> complexen → geen <b>S phase</b>. Voor apoptose zet p53 <b>pro-apoptotic genes</b> aan. De meeste kankermutaties zitten in zijn <b>DNA-binding domain</b>.",
          vs: "Hier: p53 remt de cyclus pas bij stress, door p21 aan te zetten dat de Cdk’s blokkeert. <b>Rb</b>: remt de start van de celcyclus ook zonder stress.",
          story: "<p>p53 werkt vooral als <b>transcription regulator</b>: een eiwit dat op het DNA bindt en genen aanzet. Om de cyclus te stoppen, zet p53 het gen voor <b>p21</b> aan. Het p21-eiwit bindt en blokkeert de <b>Cdk</b> complexen (cyclin-dependent kinases, de enzymen die samen met hun cycline de celcyclus vooruit duwen). Met de Cdk’s geblokkeerd kan de cel niet naar de <b>S phase</b> en kan ze haar DNA niet kopiëren. De keten is: stress → p53 stijgt → p21 wordt gemaakt → Cdk’s geblokkeerd → geen S-fase. Om apoptose uit te lokken zet p53 andere genen aan: <b>pro-apoptotic genes</b> (genen die de cel naar apoptose duwen). Omdat p53 werkt door op DNA te binden, zitten de meeste kankermutaties van p53 in zijn <b>DNA-binding domain</b>: het deel dat het DNA vastgrijpt. Een p53 dat niet meer kan binden, kan niets meer aanzetten.</p>",
          result: "p53 → p21 → Cdk geblokkeerd → geen S-fase; of p53 → pro-apoptotische genen → celdood.",
          confuse: [ { with: "Rb protein (RB1): the cell-cycle brake", diff: "Beide houden de cel voor de S-fase, maar Rb is een vaste rem, terwijl p53 pas bij stress p21 aanmaakt." } ],
          exam: "p53 acts as a transcription regulator: it induces p21, which inhibits the Cdk complexes so the cell cannot enter S phase, and it induces pro-apoptotic genes; most cancer mutations hit its DNA-binding domain.",
          page: "../chapter_2/2.08_p53_and_colorectal_cancer.html"
        },
        {
          id: "colorectal",
          name: "Colorectal cancer: Apc → K-Ras → p53",
          full: "",
          problem: "In welke volgorde gaan de genen kapot in een echte tumor, en hoe weten we dat?",
          short: "Darmkanker toont dat progressie een reeks mutaties in verschillende controleroutes is. Typische volgorde: <b>Apc</b> weg (vroeg, kleine <b>polyp</b>) → <b>K-Ras</b> geactiveerd (groter <b>adenoma</b>) → <b>Smad4</b> weg (laat adenoom) → <b>p53</b> weg (<b>carcinoma</b>). p53 pas laatst: een oncogen boven zijn grens stresseert de cel. Niet elke patiënt volgt exact deze volgorde.",
          vs: "Hier: de namen en de typische volgorde bij darmkanker (Apc → K-Ras → Smad4 → p53). <b>Knudson's multiple hit theory</b>: zegt alleen dat er meerdere hits nodig zijn.",
          story: "<p>In de darm kun je elk stadium van kanker zien: bij een <b>colonoscopy</b> worden <b>polyps</b> (knobbeltjes die uit de darmbekleding steken) weggenomen, van piepkleine tot grote, tot carcinomen. Een mutatie die even vaak in kleine poliepen als in carcinomen zit, gebeurt vroeg; een mutatie die je alleen in carcinomen vindt, gebeurt laat. Zo vond men een typische volgorde. Eerst valt de tumorsuppressor <b>Apc</b> uit (beide kopieën): de rem op het delen van de darmcellen is weg, en er ontstaat een kleine poliep. Vroeg komt er ook vaak instabiliteit bij, bv. door het verlies van een <b>DNA mismatch repair</b> gen; soms is dat zelfs de eerste stap. Later zet een puntmutatie <b>K-Ras</b> (een Ras-gen, proto-oncogen) vast in de aan-stand: de poliep groeit uit tot een groter <b>adenoma</b>. Als laatste valt <b>p53</b> uit, en wordt het een kwaadaardig <b>carcinoma</b>. Waarom p53 zo laat? Een matig actief oncogen stresseert de cel niet; voor snelle, kwaadaardige groei moet het oncogen boven zijn grens, en dat overleeft de cel alleen zonder p53. Onthoud: rem weg, gas vast, bewaker uit. Het blijft wel een typisch verloop: elke patiënt verschilt.</p>",
          result: "Apc vroeg (poliep), K-Ras later (groter adenoom), p53 laatst (carcinoom); elke stap breekt een andere controle.",
          confuse: [ { with: "Knudson's multiple hit theory (clonal evolution)", diff: "Knudson zegt dat er meerdere hits nodig zijn; het darmkankermodel geeft de namen en de typische volgorde ervan." } ],
          exam: "In colorectal cancer Apc inactivation is an early step, K-Ras activation follows in larger polyps and p53 inactivation comes last in carcinomas, showing that progression involves a sequence of mutations in different control pathways.",
          page: "../chapter_2/2.08_p53_and_colorectal_cancer.html"
        }
      ]
    }
  ],
  practice: [
    { q: "A tumor removed from a gland had not grown through the basal lamina. Is it benign or malignant, and what is it called?", a: "Benign vs malignant tumor (adenoma)", why: "Niet door de basal lamina = niet invasief = goedaardig. Een goedaardige kliertumor heet een adenoma; de kwaadaardige versie een adenocarcinoma." },
    { q: "A colon tumor gives rise to a secondary tumor in the liver. What is this process called?", a: "Metastasis", why: "Een tweede tumor op een andere plaats, gesticht door cellen die via bloed of lymfe reisden, is een metastase. De darmtumor is de primary tumor." },
    { q: "Which term describes an irreversible growth arrest, often triggered by stress or damage, in a cell that stays alive?", a: "Senescence", why: "Senescence is onomkeerbaar en de cel leeft verder. Quiescence is omkeerbare rust (G0); apoptosis is celdood." },
    { q: "In every leukemic cell of one CML patient, the 9;22 breakpoint lies at exactly the same position, but the position differs between patients. What does this prove?", a: "Monoclonal origin (Philadelphia chromosome)", why: "Hetzelfde breukpunt in alle cellen van één patiënt betekent één uniek ongeluk in één cel: de kanker stamt af van één voorouder-cel." },
    { q: "Lung cancer appears only decades after someone starts smoking. Which theory explains the delay?", a: "Knudson's multiple hit theory (tumor progression)", why: "Er zijn meerdere mutaties na elkaar nodig; het opstapelen ervan duurt jaren." },
    { q: "After chemotherapy a tumor shrinks to almost nothing, but it regrows and no longer responds to the drug. Which property of tumors explains this?", a: "Intratumor heterogeneity", why: "De tumor is een mengsel van subklonen; een resistente subkloon overleefde de behandeling en groeide opnieuw uit." },
    { q: "A tumor has a normal-looking karyotype but thousands of point mutations. What is the likely cause of its instability?", a: "Genetic instability: failure of DNA repair", why: "Normaal karyotype met veel puntmutaties wijst op falende DNA-herstelsystemen; een rommelig karyotype wijst op fouten bij de chromosoomverdeling." },
    { q: "A chromosome isolated in a micronucleus breaks into many fragments that are rejoined in random order, some inverted and some lost. What is this event?", a: "Chromothripsis", why: "Chromothripsis = een chromosoom versplintert in één klap en wordt kris-kras hersteld, met omkeringen, verdubbelingen en verliezen." },
    { q: "What role does angiogenesis play in supporting cancer cells?", a: "Angiogenesis supplies blood to the tumor", why: "Nieuwe bloedvaten brengen zuurstof en voeding naar het hypoxische binnenste van de tumor. Ze maken geen groeifactoren en remmen geen apoptose." },
    { q: "A disseminated tumor cell reaches a distant organ but dies there. Which step of metastasis has failed?", a: "Colonization (the rate-limiting step of metastasis)", why: "De cel is aangekomen maar overleeft niet: de kolonisatie, de moeilijkste en bepalende stap, is mislukt." },
    { q: "A tumor cell carries 15 copies of a growth-promoting gene instead of two. Which mechanism is this?", a: "Gene amplification", why: "Extra kopieën door replicatiefouten geven veel te veel normaal eiwit: ongeluk type 2 dat een oncogen maakt. LOH is juist een kopie verliezen." },
    { q: "A growth-factor receptor signals without its ligand because part of its extracellular domain is deleted. What kind of change is this?", a: "An activating (gain-of-function) alteration: the truncated EGF receptor", why: "Zoals de EGF-receptor in glioblastoom: een kapotte deurbel die zonder EGF rinkelt. Een stuk weg, maar de functie wint: oncogenpatroon." },
    { q: "Which of these can create an oncogene: deletion of a silencer, deletion of an enhancer, or a premature stop codon?", a: "Deletion of a silencer", why: "Silencer weg = meer product (gain). Enhancer weg = minder product; een vroegtijdig stopcodon = afgeknot eiwit: allebei verlies." },
    { q: "A child has several separate retinoblastomas in both eyes. Which form is this, and why?", a: "Hereditary retinoblastoma (two-hit model)", why: "Elke cel heeft al één kapotte Rb-kopie geërfd; één extra hit per cel volstaat, dus ontstaan er meerdere tumoren in beide ogen." },
    { q: "Which process can switch off a tumor suppressor gene without changing its nucleotide sequence?", a: "Epigenetic silencing (promoter DNA methylation)", why: "Methylgroepen op de C’s van CG-paren in de promoter zetten het gen uit; de letters blijven intact en het patroon wordt aan dochtercellen doorgegeven." },
    { q: "In one gene, mutations from many patients are all the same missense change at two positions. Oncogene or tumor suppressor?", a: "Oncogene (mutation pattern)", why: "Maar weinig veranderingen maken een eiwit hyperactief, dus selectie pikt telkens dezelfde missense eruit (zoals PIK3CA). Een tumorsuppressor heeft afknottende mutaties overal." },
    { q: "A glioblastoma has no mutation in Rb. Is its control of cell-cycle entry therefore intact?", a: "Usually not: another gene of the Rb pathway is mutated (three pathways)", why: "Wat telt is dat de route kapot is, niet welk gen; per route is er meestal één gemuteerd gen." },
    { q: "Which gene is called the guardian of the genome?", a: "p53", why: "p53 voelt DNA-schade aan en stopt de cyclus voor herstel of stuurt de cel in apoptose. Rb remt de start van de cyclus, Ras geeft groeisignalen door." },
    { q: "After DNA damage, a cell stops before S phase because its Cdk complexes are blocked. Which protein, switched on by p53, does this?", a: "p21", why: "p53 is een transcriptieregulator die het p21-gen aanzet; p21 blokkeert de Cdk-complexen, dus geen S-fase." },
    { q: "Put in order for colorectal cancer: activation of K-Ras, loss of p53, loss of Apc.", a: "Apc → K-Ras → p53", why: "Apc zit al in kleine poliepen, K-Ras in grotere poliepen, p53-verlies vooral in carcinomen: rem weg, gas vast, bewaker uit." }
  ]
};

/* the story card that answers each practice question, in order */
(function (c) { window.VH.practice.forEach(function (p, i) { if (c[i]) p.card = c[i]; }); })(['benign','metastasis','fates','monoclonal','knudson','heterogeneity','instability','chromothripsis','angiogenesis','metastasis','threeways','egfr','whichmut','retino','epi','pattern','pathways','p53','p21','colorectal']);
