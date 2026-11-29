// Verhalen-data hoofdstuk 1: Alterations of chromosomes
// Bronnen: chapter_1/1.01–1.03, cheatsheet/cs1_chromosomes.html, quiz/data/off1.js
window.VH = {
  ch: 1,
  title: "Alterations of chromosomes",
  big: "What happens when a cell has the wrong number of chromosomes, or a broken chromosome, and which human conditions does that cause?",
  bigNl: "Wat gebeurt er als een cel het verkeerde aantal chromosomen heeft, of een gebroken chromosoom, en welke aandoeningen geeft dat bij de mens?",
  intro: "<p>In de basiscursus ging een <b>mutation</b> (mutatie) over één fout letterje in één gen. Dit hoofdstuk gaat over het grote werk: een heel <b>chromosome</b> te veel of te weinig, of een groot stuk dat afbreekt en verkeerd terugkomt. Het verhaal heeft twee sporen. Spoor één is het <b>aantal</b>: bij de vorming van eicellen en zaadcellen worden de chromosomen soms verkeerd verdeeld (<b>nondisjunction</b>), en dan heeft elke cel van het kind er één te veel of te weinig. Spoor twee is de <b>bouw</b>: een chromosoom breekt, en het stuk gaat verloren, komt dubbel, omgekeerd of op een ander chromosoom terecht. Bijna altijd verstoort dat het evenwicht tussen honderden genen tegelijk, en dan sterft het embryo vroeg. Een paar fouten zijn mild genoeg om mee geboren te worden: dat zijn de syndromen zoals <b>Down</b>, <b>Klinefelter</b>, <b>Turner</b> en <b>cri du chat</b>. Eén breuk, de <b>Philadelphia chromosome</b>, gebeurt in een gewone lichaamscel en geeft kanker: zo vormt dit hoofdstuk de brug naar hoofdstuk 2 (cancer). In hoofdstuk 4 zie je dan hoe we chromosomen in het labo zichtbaar maken (karyotype, FISH).</p>",
  resultLabel: "Gevolg",
  hangers: [
    {
      id: "h1", n: 1, color: "#2f6db5",
      q: "Abnormal chromosome number: the types (aneuploidy, monosomy, trisomy, polyploidy)",
      qNl: "Abnormaal aantal chromosomen: welke soorten zijn er?",
      nl: "Namen voor een fout aantal chromosomen. Eén chromosoom te veel of te weinig is aneuploidy, hele sets extra is polyploidy.",
      items: [
        {
          id: "smalllarge",
          name: "Small-scale vs large-scale changes",
          full: "",
          problem: "Waar komen nieuwe genversies vandaan, en wat is het verschil met een fout in een heel chromosoom?",
          short: "Een <b>random mutation</b> verandert een paar DNA-letters van één gen (<b>small-scale change</b>) en is de enige bron van nieuwe <b>alleles</b> (genversies). Een <b>large-scale change</b> raakt een heel chromosoom of een groot stuk ervan; oorzaak: chromosoombreuk (straling, chemische stoffen) of fouten in de <b>meiosis</b>. Bij zoogdieren geeft dat meestal een miskraam.",
          vs: "Hier: een random mutation verandert DNA-letters en maakt een nieuw allel. <b>Normal segregation / mitosis</b>: verdelen of kopiëren alleen bestaande chromosomen, maken geen nieuw allel.",
          story: "<p>Stel je het DNA voor als een bibliotheek. Een <b>small-scale change</b> (kleine verandering) is één tikfout in één boek: een <b>random mutation</b> (toevallige mutatie) verandert een paar letters van één gen. Zo ontstaat een nieuwe versie van dat gen, een nieuw <b>allele</b> (allel). Dit is de enige bron van alle nieuwe allelen. Een <b>large-scale change</b> (grote verandering) is iets heel anders: een hele boekenkast te veel, een kast die ontbreekt, of een rek dat omvalt en verkeerd teruggezet wordt. Dat raakt een heel <b>chromosome</b> of een groot stuk ervan, met honderden genen tegelijk. De cursus noemt twee oorzaken: beschadiging door straling of chemische stoffen die chromosomen breekt, en fouten tijdens de <b>meiosis</b> (de deling die eicellen en zaadcellen maakt). Grote veranderingen zijn veel erger: bij zoogdieren eindigen ze meestal in een <b>spontaneous abortion</b> (miskraam), en wie toch geboren wordt heeft vaak <b>developmental disorders</b> (ontwikkelingsstoornissen). Planten verdragen ze veel beter.</p>",
          result: "Kleine verandering → nieuw allel. Grote verandering → vaak miskraam of ontwikkelingsstoornis.",
          confuse: [ { with: "Nondisjunction in meiosis I", diff: "Een random mutation maakt een nieuw allel (nieuwe letters); nondisjunction maakt niets nieuws, het verdeelt bestaande chromosomen verkeerd." } ],
          exam: "Random mutation is the original source of new alleles; large-scale changes affect whole chromosomes and arise from chromosome damage or errors in meiosis.",
          page: "../chapter_1/1.01_abnormal_chromosome_number.html"
        },
        {
          id: "aneuploidy",
          name: "Aneuploidy",
          full: "",
          problem: "Hoe noem je een cel met één chromosoom te veel of te weinig?",
          short: "<b>Aneuploidy</b>: één bepaald chromosoom te veel of te weinig (2n + 1 of 2n − 1), dus geen hele sets. Ontstaat als een gameet uit <b>nondisjunction</b> (n + 1 of n − 1) bevrucht wordt. Via mitose krijgen dan <b>alle</b> cellen de fout. Komt voor bij 10–25 % van de bevruchtingen: hoofdoorzaak van miskramen.",
          vs: "Hier: één bepaald chromosoom te veel of te weinig (2n + 1, 2n − 1). <b>Polyploidy</b>: hele extra sets van alle chromosomen (3n, 4n).",
          story: "<p>Een normale lichaamscel bij de mens is <b>diploid</b> (2n = 46): twee sets van 23 chromosomen, één set van moeder en één van vader. Een <b>gamete</b> (geslachtscel: eicel of zaadcel) is <b>haploid</b> (n = 23). Bij de bevruchting smelten ze samen tot een <b>zygote</b> (bevruchte eicel) met weer 46. Maar wat als één gameet een chromosoom te veel had (n + 1) of er één miste (n − 1)? Dan heeft de zygote ook het verkeerde aantal van dat ene chromosoom. Dat heet <b>aneuploidy</b> (aneuploïdie): \"eu\" = goed, \"ploid\" = sets, \"an\" = niet: de sets zijn niet compleet. De zygote deelt daarna door <b>mitosis</b> (gewone celdeling), en die kopieert het aantal exact. Dus élke cel van het embryo heeft de fout. De cursus geeft een opvallend getal: 10 tot 25 % van alle bevruchtingen is aneuploïd, en dat is de hoofdoorzaak van miskramen.</p>",
          result: "Elke lichaamscel heeft 45 of 47 chromosomen; meestal miskraam, anders een syndroom.",
          confuse: [ { with: "Polyploidy (triploid 3n, tetraploid 4n)", diff: "Aneuploidy = één (of enkele) chromosomen te veel of te weinig (2n ± 1); polyploidy = hele extra sets (3n, 4n)." } ],
          exam: "Aneuploidy is an abnormal number of a particular chromosome (2n + 1 or 2n − 1), resulting from fertilization involving a gamete produced by nondisjunction.",
          page: "../chapter_1/1.01_abnormal_chromosome_number.html"
        },
        {
          id: "monosomy",
          name: "Monosomy (monosomic, 2n − 1)",
          full: "",
          problem: "Hoe heet een zygote met maar één kopie van een bepaald chromosoom?",
          short: "<b>Monosomic</b>: maar één kopie van een bepaald chromosoom, <b>2n − 1</b> (45 bij de mens). Ontstaat als een gameet met n − 1 (22) een normale gameet (23) bevrucht: 22 + 23 = 45. Monosomie van een autosoom is dodelijk; de enige levensvatbare is monosomie X (<b>Turner</b>, 45,X).",
          vs: "Hier: maar één kopie van dat chromosoom (2n − 1, 45). <b>Trisomy</b>: drie kopieën van dat chromosoom (2n + 1, 47).",
          story: "<p>Een zaadcel heeft door een verdeelfout maar 22 chromosomen: hij mist er één (n − 1). Hij bevrucht een normale eicel met 23. De zygote telt 22 + 23 = 45 chromosomen: dat is 2n − 1. Van het ontbrekende chromosoom is er nu maar één kopie in plaats van twee. De zygote is <b>monosomic</b> (monosoom) voor dat chromosoom; de toestand heet <b>monosomy</b> (mono = één). Let op de woorden: je zegt \"monosomic for chromosome X\", want alle andere paren zijn normaal. Bij de mens is een monosomie van een gewoon chromosoom (een <b>autosome</b>, nummer 1 tot 22) altijd dodelijk. De enige uitzondering is één ontbrekend X-chromosoom: dat is het <b>Turner syndrome</b>.</p>",
          result: "45 chromosomen; voor autosomen dodelijk, voor X levensvatbaar (Turner).",
          confuse: [ { with: "Trisomy (trisomic, 2n + 1)", diff: "Monosomy = één kopie (2n − 1, 45); trisomy = drie kopieën (2n + 1, 47)." } ],
          exam: "A monosomic zygote has only one copy of a particular chromosome (2n − 1; 45 in humans), after fertilization by an n − 1 gamete.",
          page: "../chapter_1/1.01_abnormal_chromosome_number.html"
        },
        {
          id: "trisomy",
          name: "Trisomy (trisomic, 2n + 1)",
          full: "",
          problem: "Hoe heet een zygote met drie kopieën van één bepaald chromosoom?",
          short: "<b>Trisomic</b>: drie kopieën van één bepaald chromosoom, <b>2n + 1</b> (47 bij de mens), bv. trisomie 21 (Down) of trisomie 18. Ontstaat uit een gameet met n + 1. Alle genen van dat chromosoom zijn 1,5 keer te veel aanwezig (verkeerde <b>gene dose</b>), en dat verstoort de ontwikkeling.",
          vs: "Hier: drie kopieën van één chromosoom (2n + 1, 47). <b>Triploidy</b>: drie complete sets van álle chromosomen (3n, 69).",
          story: "<p>Nu heeft een eicel door een verdeelfout twee kopieën van chromosoom 21 meegekregen (n + 1 = 24). Een normale zaadcel brengt er nog één bij. De zygote telt 47 chromosomen: 2n + 1. Van chromosoom 21 zijn er drie kopieën, van alle andere paren gewoon twee. De zygote is <b>trisomic for chromosome 21</b>; de toestand heet <b>trisomy</b> (tri = drie). Waarom is dat erg? Elk gen op dat chromosoom is nu drie keer aanwezig, dus de cel maakt van al die genen ongeveer 1,5 keer de normale hoeveelheid product. Die verkeerde <b>gene dose</b> (gendosis) van honderden genen tegelijk verstoort de ontwikkeling. Het bekendste voorbeeld is <b>Down syndrome</b> (trisomie 21); trisomie 18 en 13 komen ook voor bij pasgeborenen, maar die kinderen leven meestal niet lang.</p>",
          result: "47 chromosomen in elke cel; een syndroom door de te hoge gendosis van één chromosoom.",
          confuse: [ { with: "Polyploidy (triploid 3n, tetraploid 4n)", diff: "Trisomy = drie kopieën van één chromosoom (2n + 1); triploidy = drie complete sets van alle chromosomen (3n)." }, { with: "Monosomy (monosomic, 2n − 1)", diff: "Trisomy = één extra kopie; monosomy = één kopie te weinig." } ],
          exam: "A trisomic zygote has three copies of a particular chromosome (2n + 1; 47 in humans), for example trisomy 21 in Down syndrome.",
          page: "../chapter_1/1.01_abnormal_chromosome_number.html"
        },
        {
          id: "polyploidy",
          name: "Polyploidy (triploid 3n, tetraploid 4n)",
          full: "",
          problem: "Hoe noem je een organisme met meer dan twee complete sets chromosomen, en waarom gaat dat soms goed?",
          short: "<b>Polyploidy</b>: meer dan twee complete sets in alle lichaamscellen: <b>triploid</b> 3n (69 bij de mens), <b>tetraploid</b> 4n (92). Gewoon bij planten: banaan 3n, tarwe <b>hexaploid</b> 6n, aardbei <b>octoploid</b> 8n; zeldzaam bij dieren (enkele vissen, amfibieën). Polyploïden zien er normaler uit dan aneuploïden: het <b>genetic balance</b> blijft.",
          vs: "Hier: hele sets extra, dus het evenwicht tussen de genen blijft. <b>Aneuploidy</b>: één chromosoom te veel of te weinig, dus het evenwicht breekt.",
          story: "<p>Bij <b>polyploidy</b> (polyploïdie, poly = veel) is er niet één chromosoom te veel, maar hebben alle lichaamscellen meer dan twee complete sets. <b>Triploid</b> = drie sets (3n; bij de mens 69), <b>tetraploid</b> = vier sets (4n; 92). In de notatie zie je het aan het totaal: 69,XXX is drie keer 23. Bij planten is dit vrij gewoon en belangrijk voor hun evolutie; veel van wat we eten is polyploïd: de banaan is triploïd (3n), tarwe <b>hexaploid</b> (6n) en de aardbei <b>octoploid</b> (8n). Bij dieren is het zeldzaam: enkele vissen en amfibieën (kikkers, salamanders). Het verrassende: polyploïden zien er normaler uit dan aneuploïden. De reden is het <b>genetic balance</b> (genetisch evenwicht): met een hele set extra is elk gen evenveel keer aanwezig, dus de verhoudingen tussen de genen blijven kloppen.</p>",
          result: "Meer van alles in dezelfde verhouding: het evenwicht blijft, dus vaak een normaal uitzicht (vooral bij planten).",
          confuse: [ { with: "Aneuploidy", diff: "Polyploidy: hele sets extra, evenwicht blijft; aneuploidy: één chromosoom te veel of te weinig, evenwicht breekt." } ],
          exam: "Polyploidy is having more than two complete chromosome sets in all somatic cells (triploid 3n, tetraploid 4n); it is common in plants (banana 3n, wheat 6n, strawberry 8n) and rare in animals.",
          page: "../chapter_1/1.01_abnormal_chromosome_number.html"
        }
      ]
    },
    {
      id: "h2", n: 2, color: "#7b4fb0",
      q: "Nondisjunction: how a cell gets a wrong chromosome number (meiosis I, II, mitosis)",
      qNl: "Nondisjunctie: hoe een geslachtscel of embryo een verkeerd aantal chromosomen krijgt",
      nl: "Chromosomen die uit elkaar moeten, blijven samen. Wanneer dat gebeurt (meiose I, meiose II of mitose) bepaalt het gevolg.",
      items: [
        {
          id: "meiosis",
          name: "Meiosis I vs meiosis II (homologs vs sister chromatids)",
          full: "",
          problem: "Wat gaat er normaal uit elkaar in de eerste en in de tweede deling van de meiose?",
          short: "Een chromosoompaar = twee <b>homologous chromosomes</b> (één van moeder, één van vader); na het kopiëren bestaat elk uit twee identieke <b>sister chromatids</b>. In <b>meiosis I</b> gaan de homologen uit elkaar, in <b>meiosis II</b> de zusterchromatiden. Resultaat: vier haploïde gameten (n = 23).",
          vs: "Hier: twee delingen (I: homologen, II: zusterchromatiden) → vier haploïde gameten. <b>Mitosis</b>: één deling (zusterchromatiden) → twee identieke diploïde cellen.",
          story: "<p>Om nondisjunction te snappen, moet je eerst weten wat er normaal gebeurt. Een cel die eicellen of zaadcellen gaat maken, heeft van elk chromosoom twee versies: de <b>homologous chromosomes</b> (homologen), één van moeder en één van vader, met dezelfde genen in dezelfde volgorde. Vóór de deling kopieert de cel haar DNA; elk chromosoom bestaat dan uit twee identieke kopieën, de <b>sister chromatids</b> (zusterchromatiden), vastgehouden in de taille, het <b>centromere</b>. Dan volgen twee delingen. In <b>meiosis I</b> trekt de <b>spindle</b> (spoelfiguur, een net van eiwitdraden) de homologen uit elkaar. In <b>meiosis II</b> worden de zusterchromatiden uit elkaar getrokken. Het resultaat zijn vier haploïde cellen met elk één chromosoom van elk paar.</p>",
          result: "Meiose I scheidt de homologen, meiose II de zusterchromatiden → vier gameten met n = 23.",
          confuse: [ { with: "Nondisjunction in meiosis II", diff: "Normaal scheiden in meiose II de zusterchromatiden; als dát mislukt, is het nondisjunction in meiose II." } ],
          exam: "Homologous chromosomes separate during meiosis I; sister chromatids separate during meiosis II.",
          page: "../chapter_1/1.01_abnormal_chromosome_number.html"
        },
        {
          id: "nd1",
          name: "Nondisjunction in meiosis I",
          full: "",
          problem: "Wat gebeurt er als de twee homologen van één paar niet uit elkaar gaan?",
          short: "<b>Nondisjunction</b> = chromosomen die uit elkaar moeten, blijven samen. In <b>meiosis I</b> gaan beide <b>homologs</b> naar dezelfde cel; meiose II kopieert die fout. Gevolg: <b>alle vier</b> gameten fout: twee n + 1 en twee n − 1. De meeste gevallen van Down komen van nondisjunction in meiose I.",
          vs: "Hier: homologen blijven samen, alle vier gameten fout. <b>Nondisjunction in meiosis II</b>: zusterchromatiden blijven samen, twee gameten fout, twee normaal.",
          story: "<p><b>Nondisjunction</b> (non-disjunctie) betekent letterlijk \"niet uit elkaar gaan\". Stel: in meiose I trekt het spoelfiguur beide homologen van chromosoom 21 naar dezelfde kant. De ene dochtercel heeft ze allebei, de andere geen. Daarna volgt meiose II gewoon normaal, maar die kopieert de fout in beide helften. De cel met het extra chromosoom geeft twee gameten met n + 1, de cel zonder geeft twee gameten met n − 1. Alle andere chromosomen worden wel normaal verdeeld. Conclusie: een fout in meiose I maakt alle vier de gameten fout. De cursus zegt dat de meeste gevallen van Down syndrome uit zo'n fout in meiose I komen.</p>",
          result: "Alle 4 gameten abnormaal: 2 × n + 1 en 2 × n − 1.",
          confuse: [ { with: "Nondisjunction in meiosis II", diff: "Meiose I: alle vier gameten fout (2 × n + 1, 2 × n − 1); meiose II: twee normaal, één n + 1, één n − 1." } ],
          exam: "Nondisjunction in meiosis I (homologs fail to separate) makes all four gametes abnormal: two n + 1 and two n − 1.",
          page: "../chapter_1/1.01_abnormal_chromosome_number.html"
        },
        {
          id: "nd2",
          name: "Nondisjunction in meiosis II",
          full: "",
          problem: "Wat gebeurt er als de twee zusterchromatiden van één chromosoom niet uit elkaar gaan?",
          short: "In <b>meiosis II</b> blijven de twee <b>sister chromatids</b> van één chromosoom samen, in één van de twee cellen. Die cel geeft één gameet n + 1 en één n − 1; de andere cel geeft twee normale gameten (n). Meiose I verliep normaal.",
          vs: "Hier: zusterchromatiden blijven samen, twee gameten fout (n + 1, n − 1), twee normaal. <b>Nondisjunction in meiosis I</b>: homologen blijven samen, alle vier gameten fout.",
          story: "<p>Nu loopt meiose I perfect: de homologen gaan netjes uit elkaar, en de twee cellen die meiose II ingaan zijn allebei correct. Maar in één van die twee cellen blijven de twee <b>sister chromatids</b> van een chromosoom aan elkaar plakken, en ze gaan samen naar één kant. Die cel geeft dus één gameet met n + 1 en één met n − 1. De andere cel deelt normaal en geeft twee gewone gameten met n. Waarom is het verschil met meiose I zo groot? Omdat meiose I de twee cellen maakt die elk meiose II doen: een fout vroeg gaat naar beide, een fout laat raakt er maar één.</p>",
          result: "2 gameten normaal (n), 1 × n + 1, 1 × n − 1.",
          confuse: [ { with: "Nondisjunction in meiosis I", diff: "Meiose II: zusterchromatiden blijven samen, helft van de gameten fout; meiose I: homologen blijven samen, alle gameten fout." } ],
          exam: "Nondisjunction in meiosis II (sister chromatids fail to separate) gives two normal gametes, one n + 1 and one n − 1.",
          page: "../chapter_1/1.01_abnormal_chromosome_number.html"
        },
        {
          id: "mosaic",
          name: "Mosaicism (nondisjunction in mitosis)",
          full: "",
          problem: "Wat gebeurt er als de verdeelfout in een gewone deling (mitose) van een jong embryo gebeurt?",
          short: "Nondisjunction kan ook in <b>mitosis</b> gebeuren, in een vroege deling van het embryo. De ene dochtercel krijgt 47, de andere 45 chromosomen; de rest van het lichaam blijft 46. Het lichaam wordt een <b>mosaic</b>: twee verschillende celpopulaties (<b>mosaicism</b>). Het is een van de routes naar Down syndrome.",
          vs: "Hier: fout in een mitose van het embryo, dus maar een déél van de cellen is fout. <b>Aneuploidy via een gameet</b>: fout vóór de bevruchting, álle cellen fout.",
          story: "<p>Nondisjunction kan ook gebeuren in <b>mitosis</b>, de gewone celdeling waarmee een embryo groeit. Het embryo begon met een correcte zygote van 46 chromosomen. Maar bij een van de eerste delingen blijven twee zusterchromatiden samen. Eén dochtercel krijgt er 47, de andere 45. Die foute cel blijft zich delen en geeft haar fout door aan al haar nakomelingen, terwijl de andere cellen normaal blijven. Gebeurt dit vroeg genoeg, dan heeft een groot deel van het lichaam het verkeerde aantal, en het effect kan groot zijn. Het lichaam is dan een <b>mosaic</b> (mozaïek): een mengsel van cellen met een normaal en cellen met een abnormaal aantal, zoals een vloer met verschillende tegels. Het examen noemt dit <b>mosaicism</b>, en het is een van de drie routes naar Down syndrome.</p>",
          result: "Eén lichaam met twee soorten cellen: normaal en aneuploïd.",
          confuse: [ { with: "Aneuploidy", diff: "Bij gewone aneuploïdie (fout in de gameet) hebben álle cellen het foute aantal; bij een mosaic maar een deel." } ],
          exam: "Nondisjunction during an early mitotic division of the embryo produces mosaicism: genetically distinct cell populations in one individual.",
          page: "../chapter_1/1.01_abnormal_chromosome_number.html"
        },
        {
          id: "polyorigin",
          name: "How polyploids arise (diploid egg; zygote that does not divide)",
          full: "",
          problem: "Hoe krijgt een zygote drie of vier complete sets chromosomen?",
          short: "<b>Triploid</b> (3n): alle chromosomen gaan niet uit elkaar in de meiose → een abnormale <b>diploid egg</b> (2n), bevrucht door een normale zaadcel (n): 2n + n = 3n. <b>Tetraploid</b> (4n): een 2n-zygote kopieert haar chromosomen maar deelt niet.",
          vs: "Hier: álle chromosomen falen samen (of de zygote deelt niet) → hele extra sets (3n, 4n). <b>Nondisjunction in meiosis I</b>: één paar faalt → één chromosoom te veel of te weinig.",
          story: "<p>De cursus geeft twee routes. Voor een <b>triploid</b> (3n): tijdens de meiose gaan niet één, maar álle chromosomen niet uit elkaar. Zo ontstaat een abnormale <b>diploid egg</b> (diploïde eicel, 2n in plaats van n). Bevrucht door een normale zaadcel (n) geeft dat 2n + n = 3n. Voor een <b>tetraploid</b> (4n): een normale 2n-zygote kopieert haar chromosomen, maar deelt daarna niet. Eén cel bevat nu 4n. Alle volgende delingen verlopen normaal, dus het hele embryo wordt 4n.</p>",
          result: "3n uit een diploïde eicel + normale zaadcel; 4n uit een zygote die kopieert maar niet deelt.",
          confuse: [ { with: "Nondisjunction in meiosis I", diff: "Gewone nondisjunction raakt één chromosoompaar (→ aneuploïdie); voor een triploïd mislukt de verdeling van alle chromosomen tegelijk." } ],
          exam: "A triploid zygote arises when a diploid egg (from nondisjunction of all chromosomes) is fertilized by a normal sperm; a tetraploid arises when a 2n zygote replicates its chromosomes but fails to divide.",
          page: "../chapter_1/1.01_abnormal_chromosome_number.html"
        }
      ]
    },
    {
      id: "h3", n: 3, color: "#c0392b",
      q: "Structural changes: a chromosome breaks (deletion, duplication, inversion, translocation)",
      qNl: "Structuurveranderingen: wat er gebeurt als een chromosoom breekt",
      nl: "Eerst breekt een chromosoom, dan wordt het verkeerd hersteld. Vier uitkomsten: het stuk is weg, dubbel, omgekeerd of verhuisd.",
      items: [
        {
          id: "breakage",
          name: "Chromosome breakage",
          full: "",
          problem: "Wat moet er eerst gebeuren voordat een chromosoom van bouw kan veranderen?",
          short: "Een structuurverandering begint altijd met een <b>chromosome breakage</b> (breuk). Oorzaken: fouten in de <b>meiosis</b> (vooral bij <b>crossing over</b>) of <b>damaging agents</b> zoals straling. Wordt de breuk verkeerd hersteld, dan krijg je een <b>deletion</b>, <b>duplication</b>, <b>inversion</b> of <b>translocation</b>.",
          vs: "Hier: een chromosoom breekt, dus de bouw verandert (een stuk). <b>Nondisjunction</b>: hele chromosomen worden verkeerd verdeeld, dus het aantal verandert.",
          story: "<p>Een chromosoom verandert niet zomaar van vorm: eerst moet het <b>breken</b>. De cursus geeft twee oorzaken. Ten eerste fouten in de <b>meiosis</b>, vooral tijdens <b>crossing over</b>: dan liggen de homologen naast elkaar en worden ze met opzet doorgeknipt en weer aan elkaar gezet om stukken te ruilen. Ten tweede <b>damaging agents</b> (beschadigende factoren) zoals <b>radiation</b> (straling, bijvoorbeeld röntgenstralen), die het DNA doorknippen. Na een breuk probeert het herstelsysteem van de cel de uiteinden weer aan elkaar te lijmen. Lijmt het de verkeerde uiteinden, of raakt er een stuk kwijt, dan krijg je een van de vier veranderingen: <b>deletion</b>, <b>duplication</b>, <b>inversion</b> of <b>translocation</b>.</p>",
          result: "Een los stuk chromosoom (fragment) dat verloren kan gaan of verkeerd terug kan komen.",
          confuse: [ { with: "Nondisjunction in meiosis I", diff: "Breuk verandert de bouw (een stuk van een chromosoom); nondisjunction verandert het aantal (hele chromosomen)." } ],
          exam: "Chromosome breakage is caused by errors in meiosis (especially during crossing over) or by damaging agents such as radiation.",
          page: "../chapter_1/1.02_chromosome_structure_changes.html"
        },
        {
          id: "deletion",
          name: "Deletion",
          full: "",
          problem: "Wat als het afgebroken stuk gewoon verloren gaat?",
          short: "<b>Deletion</b>: een afgebroken stuk (<b>fragment</b>) gaat verloren, dus het chromosoom mist die genen (ABCDEFGH → ABEFGH). Zo kunnen <b>essential genes</b> verdwijnen. Soms is één aangetast chromosoom al genoeg voor een ernstige ziekte (<b>cri du chat</b>, 5p−).",
          vs: "Hier: het stuk is weg, die genen ontbreken (dosis te laag). <b>Duplication</b>: het stuk staat er twee keer, die genen zijn dubbel (dosis te hoog).",
          story: "<p>Denk aan een chromosoom als een rij vakjes met letters, A B C D E F G H, elk vakje met een paar genen. Het chromosoom breekt op twee plaatsen, en het stukje C D raakt kwijt. Wat overblijft is A B E F G H. Dat is een <b>deletion</b> (deletie): de genen op dat <b>fragment</b> (afgebroken stuk) ontbreken nu. Of dat erg is, hangt ervan af of het andere chromosoom van het paar nog een goede kopie heeft. Soms is één kopie al niet genoeg: bij <b>cri du chat</b> ontbreekt een stuk van chromosoom 5 op maar één van de twee homologen, en toch is het kind ernstig ziek.</p>",
          result: "Genen ontbreken: de dosis is te laag (nul als beide homologen het stuk missen).",
          confuse: [ { with: "Duplication", diff: "Deletion: het stuk is weg; duplication: het stuk is er twee keer." } ],
          exam: "A deletion is the loss of a chromosomal segment, so the chromosome is missing certain genes.",
          page: "../chapter_1/1.02_chromosome_structure_changes.html"
        },
        {
          id: "duplication",
          name: "Duplication",
          full: "",
          problem: "Wat als een afgebroken stuk als extra kopie aan een ander chromatide blijft hangen?",
          short: "<b>Duplication</b>: een afgebroken stuk wordt als <b>extra</b> segment vastgezet op een sister of non-sister chromatid (ABCD → ABCDCD). Het origineel blijft staan, dus die genen zijn dubbel aanwezig. Quizval: een duplicatie haalt het origineel <b>niet</b> weg. Duplicatie van chromosoom-21-materiaal kan Down geven.",
          vs: "Hier: een extra kopie komt erbij, het origineel blijft, genen dubbel. <b>Translocation</b>: het stuk verhuist naar een niet-homoloog chromosoom, geen extra kopie.",
          story: "<p>Bij een <b>duplication</b> (duplicatie) wordt het afgebroken stuk opnieuw vastgezet als extra segment, op een <b>sister chromatid</b> of een <b>non-sister chromatid</b> (een chromatide van de andere homoloog). Dat chromatide krijgt dus een stuk dat het al had. A B C D E F G H wordt A B C D C D E F G H: het stuk C D staat er twee keer. Belangrijk voor de quiz: het origineel blijft gewoon staan, er komt alleen een kopie bij. Alle genen in dat stuk krijgen zo een dubbele dosis, en de cursus zegt kort dat duplicaties meestal ook schadelijk zijn. Een duplicatie van materiaal van chromosoom 21 is een van de routes naar Down syndrome.</p>",
          result: "Een stuk staat er twee keer: te hoge dosis van die genen.",
          confuse: [ { with: "Translocation (reciprocal translocation)", diff: "Duplication voegt een extra kopie toe (genen dubbel); translocation verhuist een stuk naar een niet-homoloog chromosoom (geen extra kopie)." }, { with: "Deletion", diff: "Duplication = stuk dubbel; deletion = stuk weg." } ],
          exam: "A duplication occurs when a broken fragment is reattached as an extra segment to a sister or nonsister chromatid, so that segment is present twice.",
          page: "../chapter_1/1.02_chromosome_structure_changes.html"
        },
        {
          id: "inversion",
          name: "Inversion",
          full: "",
          problem: "Wat als het afgebroken stuk terugkomt op zijn eigen chromosoom, maar omgekeerd?",
          short: "<b>Inversion</b>: een stuk breekt af en wordt op <b>hetzelfde</b> chromosoom teruggezet, maar omgekeerd (<b>reverse orientation</b>): ABCDEFGH → ABEDCFGH. Er gaat niets verloren en er komt niets bij, dus de dosis is normaal. Toch kan het fenotype veranderen (<b>position effect</b>).",
          vs: "Hier: het stuk blijft op zijn eigen chromosoom, maar omgedraaid. <b>Translocation</b>: het stuk gaat naar een ánder, niet-homoloog chromosoom.",
          story: "<p>Het chromosoom breekt op twee plaatsen, het middenstuk C D E komt los, draait om en wordt op dezelfde plaats teruggezet. A B C D E F G H wordt A B E D C F G H. Dat is een <b>inversion</b> (inversie): het fragment zit terug op het originele chromosoom, maar in <b>reverse orientation</b> (omgekeerde richting). Er gaat niets verloren en er komt niets bij: dezelfde genen, alleen in een andere volgorde. De <b>gene dose</b> blijft dus normaal. En toch kan het fenotype veranderen, omdat een gen nu andere buren heeft (zie hanger 4).</p>",
          result: "Zelfde genen, omgekeerde volgorde; dosis normaal.",
          confuse: [ { with: "Translocation (reciprocal translocation)", diff: "Inversion: het stuk blijft op zijn eigen chromosoom, maar omgedraaid; translocation: het stuk gaat naar een ander, niet-homoloog chromosoom." } ],
          exam: "An inversion is a segment that breaks off and reattaches to the original chromosome in reverse orientation; no genes are lost or gained.",
          page: "../chapter_1/1.02_chromosome_structure_changes.html"
        },
        {
          id: "translocation",
          name: "Translocation (reciprocal translocation)",
          full: "",
          problem: "Wat als het afgebroken stuk op een heel ander chromosoom terechtkomt?",
          short: "<b>Translocation</b>: een fragment gaat naar een <b>non-homologous chromosome</b> (niet de paarpartner), bv. een stuk van 9 op 22. Ruilen twee chromosomen stukken, dan is het een <b>reciprocal translocation</b>: geen genen verloren, en toch kan het fenotype veranderen. Voorbeeld: de 9;22-translocatie bij CML.",
          vs: "Hier: het stuk gaat naar een ánder, niet-homoloog chromosoom. <b>Inversion</b>: het stuk blijft op zijn eigen chromosoom, alleen omgedraaid.",
          story: "<p>Bij een <b>translocation</b> (translocatie) verhuist het fragment naar een <b>non-homologous chromosome</b>: een chromosoom dat niet de partner van het paar is en dus totaal andere genen draagt, bijvoorbeeld een stuk van chromosoom 9 dat op chromosoom 22 terechtkomt. Vaak gaat het in twee richtingen: twee niet-homologe chromosomen breken allebei en ruilen hun eindstukken. Dat heet een <b>reciprocal translocation</b> (reciproke, wederzijdse translocatie). Chromosoom 1 (A B C D E F G H) en chromosoom 2 (M N O P Q) worden bijvoorbeeld A B C D P Q en M N O E F G H. Alle genen zijn er nog, maar op een ander chromosoom. De cursus zegt dat translocaties toch vaak schadelijk zijn; het beroemde voorbeeld is de 9;22-translocatie bij leukemie (CML).</p>",
          result: "Genen zitten op een ander chromosoom; bij reciproke translocatie gaat niets verloren.",
          confuse: [ { with: "Inversion", diff: "Translocation: naar een ander chromosoom; inversion: op hetzelfde chromosoom, omgedraaid." }, { with: "Duplication", diff: "Translocation verhuist een stuk; duplication voegt een extra kopie toe." } ],
          exam: "A translocation is the transfer of a chromosomal fragment to a nonhomologous chromosome; in a reciprocal translocation two nonhomologous chromosomes exchange segments.",
          page: "../chapter_1/1.02_chromosome_structure_changes.html"
        },
        {
          id: "unequal",
          name: "Unequal crossing over",
          full: "",
          problem: "Waarom ontstaan deleties en duplicaties vooral tijdens de meiose, en altijd samen?",
          short: "Bij <b>crossing over</b> (meiose I) ruilen twee <b>nonsister chromatids</b> stukken. Liggen ze verschoven, dan ruilen ze stukken van ongelijke grootte: <b>unequal crossing over</b>. De ene geeft meer weg dan ze krijgt (<b>deletion</b>), de andere krijgt meer (<b>duplication</b>): altijd samen als paar.",
          vs: "Hier: tussen homologen (niet-zusterchromatiden), ongelijke stukken → één deletie plus één duplicatie. <b>Reciprocal translocation</b>: tussen níet-homologe chromosomen, er gaat niets verloren of dubbel.",
          story: "<p>Bij gewone <b>crossing over</b> in meiose I liggen twee <b>non-sister chromatids</b> (chromatiden van de twee homologen) naast elkaar en ruilen ze stukken van precies dezelfde grootte. Daarna heeft elk dezelfde genen als ervoor. Maar soms liggen ze niet mooi tegenover elkaar, een beetje verschoven. Dan ruilen ze stukken van verschillende lengte: de ene geeft meer genen weg dan ze terugkrijgt. Dat is een <b>unequal crossover</b> (ongelijke crossing-over). Het resultaat komt altijd als een paar: het ene chromatide heeft een <b>deletion</b> (gaf meer dan het kreeg), het andere een <b>duplication</b> (kreeg meer dan het gaf). Wat de ene verliest, wint de andere.</p>",
          result: "Altijd een paar: één chromosoom met een deletie, één met een duplicatie.",
          confuse: [ { with: "Translocation (reciprocal translocation)", diff: "Unequal crossing over gebeurt tussen homologen (zelfde genen) en geeft deletie + duplicatie; een reciproke translocatie gebeurt tussen niet-homologe chromosomen en verliest niets." } ],
          exam: "Unequal crossing over between nonsister chromatids exchanges segments of unequal size and produces one chromosome with a deletion and one with a duplication.",
          page: "../chapter_1/1.02_chromosome_structure_changes.html"
        }
      ]
    },
    {
      id: "h4", n: 4, color: "#b5651d",
      q: "Gene dose and genetic balance: why chromosome changes are harmful (or not)",
      qNl: "Gendosis en evenwicht: waarom chromosoomfouten schadelijk zijn (of meevallen)",
      nl: "Het sleutelwoord is evenwicht: hoeveel kopieën van elk gen er zijn, en waar ze liggen.",
      items: [
        {
          id: "dose",
          name: "Gene dose and genetic balance",
          full: "",
          problem: "Waarom is één extra chromosoom zo erg, terwijl een hele extra set soms meevalt?",
          short: "De <b>gene dose</b> is het aantal kopieën van een gen; meer kopieën = meer product. Eén chromosoom extra geeft honderden genen tegelijk 1,5 keer te veel, terwijl de rest normaal blijft: het <b>genetic balance</b> breekt. Bij een hele extra set blijven de verhoudingen kloppen; daarom zien polyploïden er normaler uit.",
          vs: "Hier: het aantal kopieën is fout (te veel of te weinig). <b>Position effect</b>: het aantal kopieën is normaal, maar de plaats van het gen is het probleem.",
          story: "<p>Een chromosoom draagt honderden tot duizenden genen. Hoeveel product (eiwit) een cel van een gen maakt, hangt af van het aantal kopieën: dat is de <b>gene dose</b> (gendosis). Met drie kopieën van een chromosoom maakt de cel van al die genen tegelijk ongeveer 1,5 keer te veel. Alle andere genen blijven op het normale niveau. Zo is het <b>genetic balance</b> (genetisch evenwicht), de normale verhouding tussen alle genen, gebroken: honderden genen tegelijk uit balans, en dat verstoort de ontwikkeling. Vergelijk met <b>polyploidy</b>: daar is elk gen drie keer aanwezig, dus de verhoudingen blijven kloppen. Daarom zien polyploïden er normaler uit dan aneuploïden, en verdragen planten extra sets zo goed.</p>",
          result: "Eén chromosoom extra of te weinig breekt het evenwicht; een hele set extra niet.",
          confuse: [ { with: "Gene position effect (balanced inversion / reciprocal translocation)", diff: "Gene dose gaat over hoeveel kopieën; het positie-effect gaat over waar een gen ligt (dosis kan dan normaal zijn)." } ],
          exam: "One extra or missing chromosome upsets the genetic balance more than an entire extra set, because the genes of that chromosome are out of proportion to all the others.",
          page: "../chapter_1/1.01_abnormal_chromosome_number.html"
        },
        {
          id: "lethaldel",
          name: "Lethal large deletion (homozygous, or on a male's single X)",
          full: "",
          problem: "Wanneer is een grote deletie dodelijk?",
          short: "Een grote <b>deletion</b> is meestal dodelijk (<b>lethal</b>) als er geen goede kopie overblijft van <b>essential genes</b>: bij een embryo dat <b>homozygous</b> is (beide homologen missen het stuk), of bij een man met de deletie op zijn enige X.",
          vs: "Hier: geen goede kopie over (homozygoot, of de enige X van een man) → meestal dodelijk. <b>Cri du chat</b>: één homoloog aangetast (heterozygoot) → geboren, ernstig ziek.",
          story: "<p>Een <b>deletion</b> haalt genen weg. Meestal is er nog een tweede chromosoom van het paar met een goede kopie. Maar wat als die er niet is? De cursus beschrijft twee slechtste gevallen. Eén: een diploïd embryo dat <b>homozygous</b> (homozygoot) is voor een grote deletie, dus beide homologen missen hetzelfde stuk. Twee: een man met een grote deletie op zijn X-chromosoom. Een man (XY) heeft maar één X, dus er is geen tweede X om de ontbrekende genen te leveren. In beide gevallen ontbreken er <b>essential genes</b> (genen die je nodig hebt om te leven) volledig, en dat is meestal <b>lethal</b> (dodelijk). Zelfs <b>heterozygous</b> (heterozygoot: maar één homoloog aangetast) kan al ernstig zijn, zoals bij cri du chat.</p>",
          result: "Geen enkele goede kopie van essentiële genen → het embryo sterft.",
          confuse: [ { with: "Cri du chat syndrome (5p−)", diff: "Een homozygote grote deletie is dodelijk; cri du chat is een heterozygote deletie: het kind wordt geboren, maar is ernstig ziek." } ],
          exam: "A diploid embryo homozygous for a large deletion, or a male with a large deletion on his single X chromosome, lacks essential genes, which is typically lethal.",
          page: "../chapter_1/1.02_chromosome_structure_changes.html"
        },
        {
          id: "position",
          name: "Gene position effect (balanced inversion / reciprocal translocation)",
          full: "",
          problem: "Waarom kan een inversie of reciproke translocatie schade doen, als er geen enkel gen verloren gaat?",
          short: "Bij een <b>inversion</b> of <b>reciprocal translocation</b> zijn alle genen er in normale dosis (<b>balanced</b>). Toch kan het fenotype veranderen: de <b>gene expression</b> hangt af van de plaats, tussen buurgenen en <b>regulatory regions</b>. In een nieuwe buurt kan een gen te sterk, te zwak of gefuseerd (CML) werken.",
          vs: "Hier: het aantal kopieën is normaal, de nieuwe plaats van het gen is het probleem. <b>Gene dose</b>: het aantal kopieën zelf is fout.",
          story: "<p>Bij een <b>inversion</b> en een <b>reciprocal translocation</b> is het <b>gene balance</b> normaal: alle genen zijn er, in de normale dosis. Je zou denken: geen probleem. Maar hoe sterk een gen wordt afgelezen, zijn <b>gene expression</b> (genexpressie), hangt ook af van zijn plaats tussen de buurgenen en van de controle-DNA in de buurt, de <b>regulatory regions</b> (regelgebieden). Verhuist een gen naar een nieuwe buurt, dan kan het te sterk aangezet worden, uitgezet worden, of zelfs vastgeplakt worden aan een ander gen. De cursus zegt dat dit \"devastating effects\" (verwoestende gevolgen) kan hebben. Het woord \"position effect\" staat zelf niet in de syllabus, maar het idee wel. Het voorbeeld is de leukemie CML: daar plakt een translocatie twee genen aan elkaar tot een nieuw <b>fused gene</b>.</p>",
          result: "Normale dosis, en toch een ander fenotype, omdat de plaats van een gen mee bepaalt hoe het werkt.",
          confuse: [ { with: "Gene dose and genetic balance", diff: "Hier is de dosis normaal en is de plaats het probleem; bij gene dose is het aantal kopieën het probleem." } ],
          exam: "Inversions and reciprocal translocations keep a normal gene balance but can alter the phenotype, because a gene's expression is influenced by its location among neighbouring genes and regulatory regions.",
          page: "../chapter_1/1.02_chromosome_structure_changes.html"
        },
        {
          id: "size",
          name: "Why only trisomies 21, 18 and 13 survive (chromosome size)",
          full: "",
          problem: "Waarom zie je bij pasgeborenen alleen trisomie 21, 18 en 13, en niet van andere chromosomen?",
          short: "Bij pasgeborenen zie je van de <b>autosomes</b> alleen trisomie <b>21, 18 en 13</b>. Dat zijn kleine chromosomen met minder genen, dus een derde kopie verstoort het evenwicht minder. Trisomie van een groot chromosoom eindigt in een miskraam. Kinderen met trisomie 18 of 13 leven zelden lang.",
          vs: "Hier: alleen trisomie van de kleine autosomen 21, 18, 13 haalt de geboorte: weinig genen. <b>Sex-chromosome aneuploidy</b>: mild, want Y draagt weinig genen, extra X-en zijn stil.",
          story: "<p>Aneuploïde zygoten komen vaak voor, maar de meeste fouten zijn zo rampzalig dat het embryo lang vóór de geboorte spontaan verloren gaat. Van de autosomen zie je alleen trisomieën van de chromosomen 21, 18 en 13 bij pasgeborenen (trisomieën van X, zoals 47,XXX en 47,XXY, bestaan ook), en dat zijn relatief kleine chromosomen. De uitleg van de cursus: een klein chromosoom draagt minder genen, dus een derde kopie verstoort het evenwicht minder, en het embryo heeft een betere kans om zich te ontwikkelen. Grote chromosomen hebben meer en complexere genen en regelgebieden; een extra kopie daarvan is niet te overleven. Figuur 1-4 van de syllabus toont de grootte (in <b>Mb</b>, megabasen = miljoenen DNA-letters) en het aantal genen van de 24 menselijke chromosomen, met gemiddeld ongeveer 6,7 eiwitcoderende genen per Mb. Trisomie 18 en 13 overleven de geboorte wel, maar die kinderen leven zelden lang.</p>",
          result: "Kleine chromosomen = minder genen = minder verstoring → trisomie 21 (en zelden 18, 13) haalt de geboorte.",
          confuse: [ { with: "Why sex-chromosome aneuploidy is milder", diff: "Bij 21, 18, 13 is de reden: klein chromosoom, weinig genen; bij de geslachtschromosomen: de Y draagt weinig genen." } ],
          exam: "Only trisomies of the small chromosomes 21, 18 and 13 are seen in newborns, because a small chromosome carries fewer genes and a third copy upsets the balance less.",
          page: "../chapter_1/1.03_human_conditions.html"
        }
      ]
    },
    {
      id: "h5", n: 5, color: "#1e8449",
      q: "Human conditions from autosome changes: Down, cri du chat, CML",
      qNl: "Aandoeningen door een fout in een autosoom (chromosoom 1–22): Down, cri du chat, CML",
      nl: "Eén syndroom door een verkeerd aantal (Down), één door een deletie (cri du chat), één kanker door een translocatie (CML).",
      items: [
        {
          id: "down",
          name: "Down syndrome (trisomy 21)",
          full: "",
          problem: "Wat is Down syndrome, hoe vaak komt het voor, en wat zijn de kenmerken?",
          short: "<b>Down syndrome</b> = meestal <b>trisomy 21</b>: een extra chromosoom 21, dus 47 in elke cel (<b>47,XX,+21</b>). Meestal door nondisjunction in <b>meiosis I</b>; ongeveer 1 op 1000–1100 geboorten. Meer leukemie en Alzheimer, maar <b>minder</b> hoge bloeddruk, aderverkalking en vaste tumoren. De kans stijgt met de leeftijd van de moeder.",
          vs: "Hier: aantalfout, een heel extra chromosoom 21 (47 chromosomen). <b>Cri du chat</b>: bouwfout, een stuk van chromosoom 5 ontbreekt (5p−).",
          story: "<p>Down syndrome is het bekendste voorbeeld van een <b>trisomy</b> bij de mens. Meestal heeft elke lichaamscel een extra chromosoom 21, dus 47 chromosomen; daarom heet het ook <b>trisomy 21</b>. Het karyotype is 47,XX,+21 bij een meisje of 47,XY,+21 bij een jongen. De meeste gevallen komen van <b>nondisjunction</b> in <b>meiosis I</b>. Het komt voor bij ongeveer 1 op 1000 tot 1100 levendgeborenen wereldwijd. Kenmerken: een typisch gezicht, <b>short stature</b> (kleine gestalte), hartafwijkingen die te verhelpen zijn, en een ontwikkelingsachterstand. Er is meer kans op leukemie en Alzheimer, maar minder kans op hoge bloeddruk, <b>atherosclerosis</b> (aderverkalking), beroerte en veel vaste tumoren. Gemiddeld is het leven korter, maar met goede zorg worden de meesten middelbare leeftijd of ouder; velen leven zelfstandig en werken. Bijna alle mannen en ongeveer de helft van de vrouwen zijn seksueel onderontwikkeld en <b>sterile</b> (onvruchtbaar).</p>",
          result: "47 chromosomen in elke cel; een vast patroon van kenmerken door de extra dosis van chromosoom 21.",
          confuse: [ { with: "Routes to Down syndrome: nondisjunction, duplication or mosaicism", diff: "Down syndrome = de aandoening zelf; de routes = de drie mechanismen die het kunnen veroorzaken." } ],
          exam: "Down syndrome is usually caused by an extra chromosome 21 (trisomy 21, 47 chromosomes), mostly from nondisjunction in meiosis I, in about 1 in 1000 live births.",
          page: "../chapter_1/1.03_human_conditions.html"
        },
        {
          id: "downroutes",
          name: "Routes to Down syndrome: nondisjunction, duplication or mosaicism",
          full: "",
          problem: "Welke genetische mechanismen kunnen Down syndrome veroorzaken (examenvraag 2)?",
          short: "Down vraagt extra chromosoom-21-materiaal. Drie routes geven dat: <b>nondisjunction</b> (meiose), <b>mosaicism</b> (nondisjunction in mitose van het embryo) en <b>duplication</b> van een stuk 21. <b>Inversion</b> en <b>deletion</b> voegen niets toe, dus die kunnen het niet. Examenantwoord: \"nondisjunction, duplication or mosaicism\".",
          vs: "Hier: nondisjunction, mosaicism en duplication leveren extra chromosoom-21-materiaal. <b>Inversion / deletion</b>: voegen niets toe (omdraaien, verliezen), dus geven geen Down.",
          story: "<p>De voorbeeldexamenvraag zegt: \"Down syndrome can result from multiple genetic mechanisms\". Hoe vind je het juiste antwoord? Vraag je af: welk mechanisme kan extra materiaal van chromosoom 21 opleveren? Eén: <b>nondisjunction</b> in de meiose, de gewone oorzaak, geeft een gameet met twee kopieën. Twee: nondisjunction in de mitose van een jong embryo geeft een <b>mosaic</b>, deels normale en deels trisome cellen (<b>mosaicism</b>). Drie: een <b>duplication</b> van een stuk chromosoom 21 verhoogt ook de dosis van die genen. Een <b>inversion</b> of een <b>deletion</b> kan het niet: die voegen niets toe. Dus het volledigste antwoord is \"nondisjunction, duplication or mosaicism\". Let op: de syllabus noemt zelf de woorden duplication en mosaicism niet bij Down; dit is de redenering van de studiepagina.</p>",
          result: "Drie routes: nondisjunction, duplication of mosaicism. Niet: inversion of deletion.",
          confuse: [ { with: "Inversion", diff: "Een inversie draait een stuk om maar voegt geen chromosoom-21-materiaal toe, dus kan geen Down geven." } ],
          exam: "Down syndrome can result from nondisjunction, duplication of chromosome 21 material, or mosaicism; inversions and deletions do not add chromosome 21 material.",
          page: "../chapter_1/1.03_human_conditions.html"
        },
        {
          id: "maternal",
          name: "Maternal age effect",
          full: "",
          problem: "Hangt de kans op een kind met Down syndrome af van de leeftijd van de moeder?",
          short: "De kans op Down syndrome <b>stijgt met de leeftijd van de moeder</b>: ongeveer 0,1 % (1 op 900) op 30 jaar, 1 % (1 op 100) op 40 jaar. Waarom is nog niet verklaard. Ook trisomie 13 en 18 komen vaker voor bij oudere moeders.",
          vs: "Hier: de kans op Down stijgt met de leeftijd van de moeder (oorzaak onbekend). <b>Nondisjunction in meiosis I</b>: het mechanisme, hoe de extra 21 ontstaat.",
          story: "<p>Ja. De kans op Down syndrome stijgt met de leeftijd van de moeder. De cursus geeft twee getallen: op 30 jaar ongeveer 0,1 % (1 op 900), op 40 jaar ongeveer 1 % (1 op 100), dus tien keer hoger, en daarna nog hoger. Waarom dat zo is, is nog niet verklaard. Omdat de meeste gevallen van nondisjunction in meiose I komen, wijst sommig onderzoek naar een leeftijdsafhankelijke fout in de meiose. (Achtergrond uit BIO01: de eicellen van een vrouw beginnen al vóór haar geboorte aan de meiose en blijven tientallen jaren stilstaan in meiose I.) Ook trisomie 13 en 18 komen vaker voor bij oudere moeders, maar die kinderen overleven zelden lang. Zulke aandoeningen kunnen vóór de geboorte opgespoord worden met <b>fetal testing</b> (onderzoek van cellen van het ongeboren kind).</p>",
          result: "0,1 % op 30 jaar, 1 % op 40 jaar; de oorzaak is onbekend.",
          confuse: [ { with: "Down syndrome (trisomy 21)", diff: "Het leeftijdseffect gaat over de kans (stijgt met de leeftijd van de moeder), niet over het mechanisme zelf (nondisjunction)." } ],
          exam: "The frequency of Down syndrome increases with maternal age, from about 0.1 % at age 30 to about 1 % at age 40; the reason is not yet explained.",
          page: "../chapter_1/1.03_human_conditions.html"
        },
        {
          id: "cridu",
          name: "Cri du chat syndrome (5p−)",
          full: "cri du chat = French for \"cry of the cat\"; 5p− = deletion on the short arm of chromosome 5",
          problem: "Welke aandoening komt van een deletie, en waarom is één aangetast chromosoom al genoeg?",
          short: "<b>Cri du chat</b> komt van een <b>deletion</b> op de korte arm van chromosoom 5: <b>5p−</b>. Eén aangetast chromosoom (<b>heterozygous</b>) is al genoeg voor een ernstig syndroom: hoge kattenhuil, klein hoofd, zware verstandelijke beperking; meestal vroeg overlijden.",
          vs: "Hier: bouwfout, een deletie op de korte arm van chromosoom 5 (5p−). <b>Down syndrome</b>: aantalfout, een heel extra chromosoom 21.",
          story: "<p>Veel deleties bij de mens geven al ernstige problemen in de <b>heterozygous state</b> (heterozygoot: maar één van de twee homologen heeft de deletie). Het voorbeeld van de cursus is <b>cri du chat</b>, Frans voor \"kattengehuil\". Het komt van een specifieke <b>deletion</b> op de korte arm van chromosoom 5, geschreven als <b>5p−</b>: 5 = chromosoom 5, p = de korte arm, − = er ontbreekt een stuk. Een kind met deze deletie heeft een klein hoofd (<b>microcephaly</b>), een afwijkend gezicht (ogen ver uit elkaar, kleine kaak, laag ingeplante oren), een zware verstandelijke beperking, een laag geboortegewicht, en een hoge huil die klinkt als een angstige kat. Deze kinderen sterven meestal als baby of jong kind; vroege begeleiding helpt hun ontwikkeling, maar genezing is er niet.</p>",
          result: "Één kopie van die genen is niet genoeg: kattenhuil, klein hoofd, zware verstandelijke beperking, meestal vroeg overlijden.",
          confuse: [ { with: "Down syndrome (trisomy 21)", diff: "Cri du chat = bouwfout (deletie 5p−); Down = aantalfout (extra chromosoom 21)." }, { with: "Lethal large deletion (homozygous, or on a male's single X)", diff: "Cri du chat is heterozygoot en wordt geboren; een homozygote grote deletie is dodelijk vóór de geboorte." } ],
          exam: "Cri du chat syndrome results from a specific deletion on the short arm of chromosome 5 (5p−) and is severe even in the heterozygous state.",
          page: "../chapter_1/1.03_human_conditions.html"
        },
        {
          id: "cml",
          name: "Philadelphia chromosome (CML)",
          full: "CML = chronic myelogenous leukemia",
          problem: "Hoe kan een translocatie in een gewone lichaamscel kanker veroorzaken?",
          short: "In een voorloper van een witte bloedcel in het beenmerg ruilen chromosoom 9 en 22 stukken: een <b>reciprocal translocation</b>, in <b>mitosis</b> (dus niet erfelijk). Het sterk verkorte chromosoom 22 heet het <b>Philadelphia chromosome</b>. Op de las ontstaat een <b>fused gene</b> dat de celcyclus aandrijft: <b>chronic myelogenous leukemia</b> (CML).",
          vs: "Hier: het Philadelphia chromosome is een verkort chromosoom 22 na een translocatie 9;22 (CML). <b>Barr body</b>: een uitgeschakeld X-chromosoom, niets met kanker.",
          story: "<p>Translocaties kunnen ook gebeuren tijdens de <b>mitosis</b>, in gewone lichaamscellen, en sommige veroorzaken kanker. Het voorbeeld is <b>chronic myelogenous leukemia</b> (CML): <b>leukemia</b> is kanker van de witte bloedcellen, <b>myelogenous</b> betekent \"uit het <b>bone marrow</b> (beenmerg)\", waar bloedcellen gemaakt worden, en <b>chronic</b> wil zeggen dat het langzaam ontstaat. In het beenmerg deelt een <b>precursor cell</b> (voorlopercel) van een witte bloedcel. Chromosoom 9 en chromosoom 22 breken allebei, en er volgt een <b>reciprocal translocation</b>: een groot stuk van 22 wordt geruild tegen een klein topje van 9. Het resultaat is een sterk verkort, makkelijk herkenbaar chromosoom 22, de <b>Philadelphia chromosome</b> (naar de stad waar het werd beschreven), en een abnormaal lang chromosoom 9. Op de las worden twee genen die normaal op verschillende chromosomen liggen aan elkaar geplakt tot een nieuw <b>fused gene</b> (fusiegen). Dat gen jaagt de cel ongecontroleerd door de <b>cell cycle</b> (celcyclus). De cel geeft de fout door aan al haar nakomelingen, en die kloon wordt de leukemie. Bijna alle CML-patiënten dragen het Philadelphia-chromosoom in hun kankercellen.</p>",
          result: "Een verkort chromosoom 22 met een fusiegen dat de cel ongeremd laat delen → CML. Alleen in de kankercellen, niet erfelijk.",
          confuse: [ { with: "Translocation (reciprocal translocation)", diff: "Translocation is het algemene mechanisme; het Philadelphia-chromosoom is het concrete voorbeeld (9;22, in mitose, geeft CML)." }, { with: "Down syndrome (trisomy 21)", diff: "CML: bouwfout in mitose van één lichaamscel; Down: aantalfout via een gameet, in alle cellen." } ],
          exam: "The Philadelphia chromosome is a shortened chromosome 22 produced by a reciprocal translocation between chromosomes 9 and 22 during mitosis in a white blood cell precursor; the resulting fused gene drives uncontrolled cell cycle progression in chronic myelogenous leukemia.",
          page: "../chapter_1/1.03_human_conditions.html"
        }
      ]
    },
    {
      id: "h6", n: 6, color: "#b03a78",
      q: "Sex-chromosome aneuploidy: Klinefelter, XYY, trisomy X and Turner",
      qNl: "Fout aantal X- of Y-chromosomen: Klinefelter, XYY, trisomie X en Turner",
      nl: "Milder dan fouten in autosomen; alle vier komen van nondisjunction. Leer per aandoening het karyotype en één kernkenmerk.",
      items: [
        {
          id: "sexmild",
          name: "Why sex-chromosome aneuploidy is milder",
          full: "",
          problem: "Waarom is een extra of ontbrekend X of Y minder erg dan een extra autosoom?",
          short: "Fouten in X of Y (<b>sex chromosomes</b>) verstoren het <b>genetic balance</b> minder dan fouten in <b>autosomes</b> (1–22). Reden in de syllabus: het Y-chromosoom draagt weinig genen. Extra reden: door <b>X-inactivation</b> worden alle X-en op één na grotendeels stilgelegd (<b>Barr body</b>).",
          vs: "Hier: X/Y-fouten zijn mild omdat Y weinig genen draagt en extra X-en stilgelegd worden. <b>Trisomie 21, 18, 13</b>: overleefbaar omdat het kleine autosomen zijn.",
          story: "<p>De <b>sex chromosomes</b> (geslachtschromosomen) zijn X en Y: een vrouw is XX, een man XY. Aneuploïdieën van X of Y verstoren het <b>genetic balance</b> minder dan die van <b>autosomes</b> (chromosomen 1 tot 22). De uitleg van de syllabus: het Y-chromosoom is klein en draagt relatief weinig genen. De studiepagina geeft nog een tweede reden, als achtergrond uit BIO01: in elke cel met meer dan één X worden alle X-en op één na grotendeels uitgeschakeld. Dat heet <b>X-inactivation</b> (X-inactivatie); de stille X is zichtbaar als een dicht klompje in de kern, het <b>Barr body</b>. Daarom is 47,XXX veel milder dan trisomie 21: de extra X is grotendeels stil, terwijl alle drie de kopieën van chromosoom 21 actief blijven. Een ontbrekende X kan je zelfs overleven (Turner), een ontbrekend autosoom niet.</p>",
          result: "Een extra of ontbrekend X of Y verandert de dosis van veel minder actieve genen → mildere syndromen.",
          confuse: [ { with: "Why only trisomies 21, 18 and 13 survive (chromosome size)", diff: "Bij de autosomen overleven alleen de kleine (21, 18, 13); bij de geslachtschromosomen is de reden: Y draagt weinig genen (en extra X-en worden uitgeschakeld)." } ],
          exam: "Sex-chromosome aneuploidies upset the genetic balance less than autosomal ones because the Y chromosome carries relatively few genes (and X-inactivation silences extra X chromosomes).",
          page: "../chapter_1/1.03_human_conditions.html"
        },
        {
          id: "klinefelter",
          name: "Klinefelter syndrome (47,XXY)",
          full: "",
          problem: "Wat veroorzaakt Klinefelter syndrome, en hoe herken je het (examenvraag 1)?",
          short: "<b>Klinefelter syndrome</b> = <b>47,XXY</b>: een man met een extra X (1 op 650 jongens). Oorzaak: <b>nondisjunction during meiosis</b> (eicel XX of zaadcel XY), niet translocation, duplication of polyploidy. Mannelijk, maar kleine <b>testes</b> met weinig of geen sperma, vaak lang, soms borstweefsel; <b>testosterone</b> helpt.",
          vs: "Hier: man met een extra X (47,XXY): kleine testes, weinig sperma, een syndroom. <b>XYY</b>: man met een extra Y (47,XYY): normale ontwikkeling, geen echt syndroom.",
          story: "<p>Een man met een extra X: het karyotype is <b>47,XXY</b>. Het komt voor bij ongeveer 1 op 650 levendgeboren jongens. Hoe ontstaat het? Bij een van de ouders gingen de geslachtschromosomen niet uit elkaar in de meiose (<b>nondisjunction</b>): er ontstond een eicel met XX of een zaadcel met XY. Na de bevruchting heeft de zygote drie geslachtschromosomen. Deze mannen hebben mannelijke geslachtsorganen, maar kleine <b>testes</b> (teelballen) die weinig of geen zaadcellen maken. Verder wisselt het: vaak langer dan gemiddeld, minder spiermassa, borstontwikkeling (<b>gynecomastia</b>), soms leerproblemen. Behandeling met <b>testosterone</b> (het mannelijke hormoon) helpt bij de veranderingen van de puberteit. Op het examen: de oorzaak is nondisjunction tijdens de meiose, niet translocation (verhuist een stuk), niet polyploidy (hele sets), niet duplication (verdubbelt een stuk).</p>",
          result: "Man met kleine testes, weinig of geen sperma, vaak lang, borstweefsel; testosteron helpt.",
          confuse: [ { with: "XYY (47,XYY)", diff: "Klinefelter = extra X bij een man (XXY), wel een syndroom; XYY = extra Y, geen echt syndroom." }, { with: "Translocation (reciprocal translocation)", diff: "Een translocatie verhuist een stuk en kan nooit een heel extra X geven; Klinefelter komt van nondisjunction." } ],
          exam: "Klinefelter syndrome (47,XXY) is caused by nondisjunction during meiosis, producing a gamete with an extra sex chromosome; affected males have small testes with reduced sperm production.",
          page: "../chapter_1/1.03_human_conditions.html"
        },
        {
          id: "xyy",
          name: "XYY (47,XYY)",
          full: "",
          problem: "Wat gebeurt er bij een man met een extra Y-chromosoom?",
          short: "<b>47,XYY</b>: een man met een extra Y, door nondisjunction (1 op 1000 jongens). Het Y draagt weinig genen, dus normale seksuele ontwikkeling en geen duidelijk syndroom; wel vaak langer dan gemiddeld.",
          vs: "Hier: man met een extra Y (47,XYY): normale ontwikkeling, geen echt syndroom. <b>Klinefelter (47,XXY)</b>: man met een extra X: kleine testes, weinig sperma.",
          story: "<p>Bij <b>47,XYY</b> heeft een man een extra Y-chromosoom, ook door <b>nondisjunction</b> in de meiose. Het komt voor bij ongeveer 1 op 1000 jongens. Omdat het Y-chromosoom weinig genen draagt, verandert er weinig: de seksuele ontwikkeling is normaal en er is geen duidelijk omschreven syndroom. Het enige wat de cursus noemt: ze zijn meestal langer dan gemiddeld. Dit is het mooiste bewijs dat een extra Y bijna geen effect op het evenwicht heeft.</p>",
          result: "Normale ontwikkeling, geen syndroom; wel vaak langer.",
          confuse: [ { with: "Klinefelter syndrome (47,XXY)", diff: "XYY: extra Y, geen syndroom; XXY: extra X, wel syndroom (kleine testes, weinig sperma)." } ],
          exam: "XYY males (47,XYY, about 1 in 1000 male births) have typical sexual development and no well-defined syndrome, but tend to be taller than average.",
          page: "../chapter_1/1.03_human_conditions.html"
        },
        {
          id: "xxx",
          name: "Trisomy X (47,XXX)",
          full: "",
          problem: "Wat gebeurt er bij een vrouw met een extra X-chromosoom?",
          short: "<b>Trisomy X</b> = <b>47,XXX</b>: een vrouw met een extra X (1 op 1000 meisjes). Meestal gezond, iets langer, wat meer risico op leerproblemen. Milder dan een autosomale trisomie omdat <b>X-inactivation</b> de extra X grotendeels uitschakelt.",
          vs: "Hier: vrouw met één X te veel (47,XXX), meestal gezond. <b>Turner (45,X)</b>: vrouw met één X te weinig, klein en meestal steriel.",
          story: "<p>Bij <b>trisomy X</b> (47,XXX) heeft een vrouw drie X-chromosomen, opnieuw door <b>nondisjunction</b>. Het komt voor bij ongeveer 1 op 1000 levendgeboren meisjes. Deze vrouwen zijn over het algemeen gezond, iets langer dan gemiddeld, en hebben een verhoogd risico op leerproblemen. Waarom zo mild, terwijl een extra chromosoom 21 zoveel doet? Een quizvraag legt het uit met <b>X-inactivation</b>: in elke cel worden alle X-chromosomen op één na grotendeels uitgeschakeld, dus de extra X voegt weinig actieve gendosis toe. (Dat is achtergrond uit BIO01; de syllabus zelf geeft als reden dat de geslachtschromosomen het evenwicht minder verstoren.)</p>",
          result: "Een meestal gezonde, iets langere vrouw met wat risico op leerproblemen.",
          confuse: [ { with: "Turner syndrome (45,X or X0)", diff: "Trisomy X = één X te veel (47,XXX), mild; Turner = één X te weinig (45,X), steriel en klein." } ],
          exam: "Trisomy X (47,XXX, about 1 in 1000 live female births) is generally healthy and milder than autosomal trisomies, partly because X-inactivation compensates for the extra X.",
          page: "../chapter_1/1.03_human_conditions.html"
        },
        {
          id: "turner",
          name: "Turner syndrome (45,X or X0)",
          full: "X0 = X-zero: no second sex chromosome",
          problem: "Kan een mens leven met een ontbrekend chromosoom?",
          short: "<b>Turner syndrome</b> = <b>45,X</b> (X0): een vrouw met maar één X (1 op 2500 meisjes). De <b>enige levensvatbare monosomy</b> bij de mens. Meestal steriel, klein, <b>webbed neck</b>; normale intelligentie. <b>Estrogen</b> brengt de secundaire geslachtskenmerken op gang.",
          vs: "Hier: vrouw met één X te weinig (45,X); oestrogeen helpt. <b>Klinefelter (47,XXY)</b>: man met één X te veel; testosteron helpt.",
          story: "<p>Bij <b>Turner syndrome</b> mist een vrouw één X: het karyotype is <b>45,X</b>, in oudere notatie <b>X0</b> (de 0 betekent: geen tweede geslachtschromosoom). Het ontstaat door <b>nondisjunction</b>: een gameet zonder geslachtschromosoom versmelt met een gameet met een X. Het komt voor bij ongeveer 1 op 2500 meisjes. Deze vrouwen zien er vrouwelijk uit, maar zijn meestal <b>sterile</b> omdat de geslachtsorganen niet rijpen. Verder: kleine gestalte, een <b>webbed neck</b> (huidplooi in de nek), een late of onvolledige puberteit, soms hartafwijkingen; de intelligentie is meestal normaal. Behandeling met <b>estrogen</b> (het vrouwelijke hormoon) brengt de secundaire geslachtskenmerken op gang. Het belangrijkste weetje: Turner is de enige levensvatbare <b>monosomy</b> bij de mens. Een ontbrekend autosoom is altijd dodelijk.</p>",
          result: "Vrouw, meestal steriel, klein, normale intelligentie; oestrogeen helpt. De enige monosomie die je overleeft.",
          confuse: [ { with: "Klinefelter syndrome (47,XXY)", diff: "Turner = 45,X, vrouw met één X te weinig (oestrogeen); Klinefelter = 47,XXY, man met één X te veel (testosteron)." }, { with: "Monosomy (monosomic, 2n − 1)", diff: "Monosomie is het algemene begrip; Turner is de enige monosomie die een mens overleeft." } ],
          exam: "Turner syndrome (45,X or X0) is the only known viable monosomy in humans; affected females are usually sterile and of short stature, with normal intelligence.",
          page: "../chapter_1/1.03_human_conditions.html"
        }
      ]
    },
    {
      id: "h7", n: 7, color: "#16727a",
      q: "Notation: reading a karyotype (47,XXY) and chromosome arms (5p−)",
      qNl: "Notatie: een karyotype (47,XXY) en chromosoomarmen (5p−) lezen",
      nl: "Twee korte codes die je op het examen moet kunnen lezen.",
      items: [
        {
          id: "karyotype",
          name: "Karyotype notation (46,XX · 47,XXY · 47,XX,+21)",
          full: "",
          problem: "Hoe lees je een code als 47,XXY of 47,XX,+21, en zie je aneuploïdie of polyploïdie?",
          short: "Een <b>karyotype</b> schrijf je als: totaal aantal, komma, geslachtschromosomen, dan een extra autosoom. 46,XX = normale vrouw; 47,XX,+21 = Down; 47,XXY = Klinefelter; 45,X = Turner; 69,XXX = triploïd. Totaal 69 of 92 (3 of 4 × 23) → <b>polyploidy</b>; één chromosoom te veel of te weinig → <b>aneuploidy</b>.",
          vs: "Hier: telt alle chromosomen van de cel (47,XXY). <b>p/q-notatie (5p−)</b>: beschrijft een stuk van één chromosoom.",
          story: "<p>Een <b>karyotype</b> is een foto van alle chromosomen van één cel, per paar gesorteerd op grootte, om ze te tellen en fouten te zien. Je schrijft het als: eerst het totale aantal chromosomen, dan een komma, dan de geslachtschromosomen. 46,XX is een normale vrouw, 46,XY een normale man. 47,XXY lees je als \"zevenenveertig chromosomen, met X, X en Y\": Klinefelter. 45,X (of X0) is Turner. Een extra autosoom schrijf je met een plus en het nummer, na de geslachtschromosomen: 47,XX,+21 = een meisje met een extra chromosoom 21 (Down). Een triploïd schrijf je 69,XXX: 69 is drie keer 23. Handige regel: is het totaal een veelvoud van 23 boven de normale 46 (69, 92), dan is het <b>polyploidy</b>; staat er een + of − met een nummer, of één geslachtschromosoom te veel of te weinig, dan is het <b>aneuploidy</b>.</p>",
          result: "Uit de code lees je het aantal, het geslacht en welk chromosoom te veel of te weinig is.",
          confuse: [ { with: "Chromosome arms p and q (5p−)", diff: "Het karyotype telt hele chromosomen (47,XXY); de p/q-notatie beschrijft een stuk van één chromosoom (5p−)." } ],
          exam: "A karyotype is written as the total chromosome number followed by the sex chromosomes, for example 47,XXY (Klinefelter), 45,X (Turner) and 47,XX,+21 (trisomy 21).",
          page: "../chapter_1/1.03_human_conditions.html"
        },
        {
          id: "pq",
          name: "Chromosome arms p and q (5p−)",
          full: "p = short arm, q = long arm",
          problem: "Hoe beschrijf je waar op een chromosoom een stuk ontbreekt?",
          short: "Het <b>centromere</b> verdeelt een chromosoom in een korte arm <b>p</b> en een lange arm <b>q</b>. Een minteken betekent: er ontbreekt een stuk. <b>5p−</b> = chromosoom 5, korte arm, <b>deletion</b>: de fout bij cri du chat.",
          vs: "Hier: beschrijft een stuk van één chromosoom (5p− = korte arm van 5, stuk weg). <b>Karyotype (47,XXY)</b>: telt alle chromosomen van de cel.",
          story: "<p>Het <b>centromere</b>, de vernauwde taille van een chromosoom, verdeelt het in twee armen van ongelijke lengte. De korte arm heet <b>p</b>, de lange arm <b>q</b>. Zo betekent \"5p\" de korte arm van chromosoom 5, en \"22q\" de lange arm van chromosoom 22. Een minteken erachter betekent dat er een stuk ontbreekt. <b>5p−</b> lees je dus letter per letter: chromosoom 5, korte arm, stuk weg, een <b>deletion</b>. Dat is precies de fout bij cri du chat. Met deze notatie kan je in één korte code zeggen welk chromosoom, welke arm en wat er mis is.</p>",
          result: "Een korte code die zegt: welk chromosoom, welke arm, en of er een stuk ontbreekt.",
          confuse: [ { with: "Karyotype notation (46,XX · 47,XXY · 47,XX,+21)", diff: "p/q zegt waar op één chromosoom iets mis is; het karyotype zegt hoeveel chromosomen er in totaal zijn." } ],
          exam: "The centromere divides a chromosome into a short arm (p) and a long arm (q); 5p− means a deletion on the short arm of chromosome 5, as in cri du chat syndrome.",
          page: "../chapter_1/1.03_human_conditions.html"
        }
      ]
    }
  ],
  practice: [
    { q: "A man is tall, has small testes and produces almost no sperm. His karyotype is 47,XXY. What genetic defect caused this?", a: "Nondisjunction during meiosis (Klinefelter syndrome)", why: "Een ouder maakte een gameet met een extra geslachtschromosoom (XX-eicel of XY-zaadcel). Een translocatie, duplicatie of polyploïdie kan geen heel extra X geven." },
    { q: "In meiosis I, both homologs of chromosome 21 move to the same pole. What chromosome counts do the four gametes have?", a: "Two n + 1 and two n − 1", why: "Een fout in meiose I zit in beide cellen die meiose II doen, dus alle vier de gameten zijn fout." },
    { q: "Meiosis I is normal, but in one of the two cells the sister chromatids of one chromosome do not separate in meiosis II. What gametes result?", a: "One n + 1, one n − 1 and two normal n gametes", why: "Alleen één van de twee cellen maakt de fout; de andere geeft twee normale gameten." },
    { q: "A sperm cell with 22 chromosomes fertilizes a normal egg. What is the zygote called, and how many chromosomes does it have?", a: "Monosomic (2n − 1 = 45)", why: "22 + 23 = 45: van één chromosoom is er maar één kopie." },
    { q: "A child has some body cells with 46 chromosomes and other cells with 47 chromosomes. What happened?", a: "Mosaicism: nondisjunction in mitosis early in the embryo", why: "De fout gebeurde na de bevruchting in een gewone deling, dus maar een deel van de cellen heeft het foute aantal." },
    { q: "Which karyotype shows polyploidy rather than aneuploidy: 47,XX,+21; 45,X; 69,XXX; 47,XYY?", a: "69,XXX (triploidy)", why: "69 = 3 × 23: drie complete sets. De andere hebben één chromosoom te veel of te weinig." },
    { q: "Why does a triploid banana plant grow normally, while a human with one extra chromosome has a syndrome?", a: "Genetic balance: a whole extra set keeps gene proportions, one extra chromosome does not", why: "Bij 3n is elk gen drie keer aanwezig, dus de verhoudingen kloppen; bij 2n + 1 zijn de genen van één chromosoom uit balans." },
    { q: "A chromosome A B C D E F G H becomes A B E D C F G H. Which structural change is this?", a: "Inversion", why: "Het stuk C D E staat nog op hetzelfde chromosoom, maar omgekeerd; er gaat niets verloren." },
    { q: "Two nonsister chromatids are misaligned during crossing over and exchange segments of different sizes. What two products result?", a: "One deletion and one duplication (unequal crossing over)", why: "De ene geeft meer weg dan ze krijgt (deletie), de andere krijgt meer dan ze geeft (duplicatie)." },
    { q: "A reciprocal translocation is balanced: no genes are lost. How can it still change the phenotype?", a: "A gene may be placed near different regulatory regions (position effect)", why: "Hoe sterk een gen werkt, hangt af van zijn buren en controle-DNA; in een nieuwe buurt kan het te sterk, te zwak of gefuseerd werken." },
    { q: "A male embryo has a large deletion on his only X chromosome. What is the most likely outcome?", a: "It is typically lethal", why: "Een man heeft maar één X, dus er is geen goede kopie van de ontbrekende essentiële genen, net als bij een homozygote deletie." },
    { q: "Down syndrome can result from multiple genetic mechanisms. Which set is complete: nondisjunction or duplication; nondisjunction, duplication or mosaicism; inversion, deletion or nondisjunction?", a: "Nondisjunction, duplication or mosaicism", why: "Alle drie geven extra chromosoom-21-materiaal; inversie en deletie voegen niets toe." },
    { q: "A 40-year-old woman asks how her risk of having a child with Down syndrome compares with that of a 30-year-old. What does the course say?", a: "About ten times higher (1 % versus 0.1 %)", why: "Het maternal age effect: 1 op 900 op 30 jaar, 1 op 100 op 40 jaar; de oorzaak is nog niet verklaard." },
    { q: "Why are trisomies 21, 18 and 13 the only autosomal trisomies seen in newborns?", a: "They are small chromosomes with fewer genes", why: "Een derde kopie van een klein chromosoom verstoort het evenwicht minder; grote chromosomen hebben meer en complexere genen." },
    { q: "Which is the only viable monosomy in humans?", a: "Turner syndrome (45,X)", why: "Een ontbrekend X overleef je; een ontbrekend autosoom (1 tot 22) is altijd dodelijk." },
    { q: "Why can trisomy X (47,XXX) have milder effects than many autosomal trisomies?", a: "X-inactivation partly compensates for the extra X", why: "Alle X-chromosomen op één na worden grotendeels uitgeschakeld (Barr body), dus de extra X voegt weinig actieve genen toe." },
    { q: "A newborn has a high-pitched, cat-like cry, a small head and a deletion on the short arm of chromosome 5. What condition is this?", a: "Cri du chat syndrome (5p−)", why: "Een heterozygote deletie op 5p: één aangetast chromosoom 5 is al genoeg voor een ernstig syndroom." },
    { q: "Bone marrow cells of a leukemia patient show a much shortened chromosome 22 and a long chromosome 9. What is this chromosome called, and what event made it?", a: "The Philadelphia chromosome, from a reciprocal translocation between chromosomes 9 and 22", why: "In mitose van een voorloper van een witte bloedcel ruilen 9 en 22 stukken; op de las ontstaat een fusiegen dat de celcyclus aandrijft (CML)." }
  ]
};

/* the story card that answers each practice question, in order */
(function (c) { window.VH.practice.forEach(function (p, i) { if (c[i]) p.card = c[i]; }); })(['klinefelter','nd1','nd2','monosomy','mosaic','polyploidy','dose','inversion','unequal','position','lethaldel','downroutes','maternal','size','turner','xxx','cridu','cml']);
