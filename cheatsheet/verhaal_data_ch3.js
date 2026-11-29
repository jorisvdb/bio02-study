// Chapter 3 – Dutch story data for the "Verhalen" page. Sources: chapter_3/3.01–3.03, cheatsheet/cs3_viruses.html,
// cheatsheet/stories.html (stories 19–22), quiz/data/off3.js (32 official questions).
window.VH = {
  ch: 3,
  title: 'Human pathogens: viruses',
  big: 'What is a virus, and how does a packet of genes that cannot live on its own take over a cell to make hundreds of copies of itself?',
  bigNl: 'Wat is een virus, en hoe neemt een pakketje genen dat op zichzelf niet kan leven een cel over om er honderden kopieën van zichzelf te laten maken?',
  intro: '<p>Dit hoofdstuk gaat over <b>pathogens</b> (ziekteverwekkers), maar alleen over één soort: de <b>viruses</b>. Het verhaal heeft twee helften. Eerst kijk je naar het deeltje zelf: een stukje DNA of RNA in een eiwitjas, soms met een vliesje rond. Daarna kijk je wat dat deeltje doet: het zoekt een cel met het juiste "slot", sluipt binnen en laat de cel al het werk doen. Elk virus moet daarbij één probleem oplossen: "hoe krijg ik <b>mRNA</b>, zodat de ribosomen van de cel mijn eiwitten maken?" Dat is de sleutel tot de zes klassen, en tot de vreemdste van allemaal: de <b>retroviruses</b> zoals <b>HIV</b>, die RNA terug omzetten in DNA. Je gebruikt hier de basis uit BIO01 (DNA → RNA → eiwit, membranen, ER en Golgi). Hoofdstuk 2 komt terug via de virussen die kanker veroorzaken, en hoofdstuk 4 gebruikt het enzym van HIV, <b>reverse transcriptase</b>, als labogereedschap.</p>',
  resultLabel: 'Gevolg',
  hangers: [
    {
      id: 'h1', n: 1, color: '#2e6da4',
      q: 'Virus basics: what a pathogen is, and why a virus is not a living cell',
      qNl: 'Basis: wat een ziekteverwekker is, en waarom een virus geen levende cel is',
      nl: 'Een pathogen is een microbe die ziek maakt, maar weinig microben doen dat. Een virus is er één soort: geen cel, en niet echt levend.',
      items: [
        {
          id: 'pathogen',
          name: 'Pathogen / infectious disease',
          full: '',
          problem: 'Waarom zou je microben bestuderen, en zijn ze allemaal gevaarlijk?',
          short: 'Een <b>pathogen</b> (ziekteverwekker) is een microbe die een ziekte kan veroorzaken: bacterie, parasiet of virus. Belangrijk: maar een <b>small fraction</b> van alle microben is een pathogen; de meeste zijn onschuldig of nuttig. Voorbeeld: de meeste maagzweren komen niet door stress, maar door de bacterie <b>Helicobacter pylori</b>.',
          vs: 'Hier: verzamelnaam voor elke microbe die ziek kan maken, ook echte cellen zoals bacteriën. <b>Virus</b>: maar één soort pathogen, en zelf geen cel.',
          story: '<p>Stel je een lijst voor van alle sterfgevallen op de wereld. Ongeveer een kwart komt door een <b>infectious disease</b> (besmettelijke ziekte): meer dan alle kankers samen, alleen hart- en vaatziekten doen het "beter". De boosdoener heet een <b>pathogen</b> (ziekteverwekker): een microbe die een ziekte kan veroorzaken. Oude ziekten zoals <b>tuberculosis</b> (tbc) en <b>malaria</b> worden moeilijker te behandelen door <b>drug resistance</b>: de microben reageren niet meer op de medicijnen. Nieuwe ziekten duiken op, zoals <b>COVID-19</b> in 2019, een <b>pandemic</b> (wereldwijde epidemie) door het virus <b>SARS-CoV-2</b>. En soms blijkt een ziekte die je aan stress toeschreef een infectie: de meeste maagzweren komen door de bacterie <b>Helicobacter pylori</b>. Arme landen lijden het meest (cholera in Haïti na de aardbeving van 2010), maar rijke landen hebben hun eigen ziekten, zoals <b>Legionnaires\' disease</b> via airco\'s.</p><p>Toch het belangrijke tegengewicht: slechts een <b>small fraction</b> van alle microben is een pathogen. De meeste microben maken zuurstof, voeden de bodem of leven vreedzaam in je lichaam. En omdat pathogens de normale werking van onze cellen misbruiken, leer je door ze te bestuderen ook hoe een gezonde cel werkt. Dit hoofdstuk behandelt alleen de virussen.</p>',
          result: 'Infectieziekten veroorzaken ongeveer een kwart van alle sterfgevallen, maar de meeste microben zijn onschuldig of nuttig.',
          confuse: [ { with: 'Virus (not a cell, not truly alive)', diff: 'Pathogen is de verzamelnaam voor elke ziekteverwekkende microbe (bacterie, parasiet, virus); een virus is maar één soort pathogen.' } ],
          exam: 'Only a small fraction of the microorganisms humans encounter are pathogens; infectious diseases cause about one quarter of all human deaths.',
          page: '../chapter_3/3.01_what_is_a_virus.html'
        },
        {
          id: 'virus',
          name: 'Virus (not a cell, not truly alive)',
          full: '',
          problem: 'Is een virus een heel kleine cel, of iets heel anders?',
          short: 'Een <b>virus</b> is geen cel maar een <b>infectious particle</b>: genen in een eiwitjas, soms met een membraan. Het heeft geen ribosomen en geen <b>metabolism</b> (stofwisseling), en vermenigvuldigt zich niet buiten een gastheercel. Daarom is het <b>not truly alive</b>: een grijze zone. De kleinste meten ongeveer <b>20 nm</b>, kleiner dan een ribosoom.',
          vs: 'Hier: geen cel, geen ribosomen, geen stofwisseling, dus niet echt levend. <b>Bacterie</b>: wel een echte cel, met eigen ribosomen en stofwisseling, dus wel levend.',
          story: '<p>Rond 1900 dachten onderzoekers dat virussen gewoon de kleinste levende wezens waren, een soort mini-bacteriën. Het woord <b>virus</b> komt nochtans van het Latijn voor "gif". Vandaag weten we: een virus is geen cel. Het is een <b>infectious particle</b> (besmettelijk deeltje): genen in een eiwitjas, en verder niets. Het heeft geen <b>ribosomes</b> (de eiwitfabriekjes van een cel), geen enzymen om energie te maken, dus geen <b>metabolism</b> (stofwisseling). Zonder een gastheercel kan het zich niet vermenigvuldigen en doet het helemaal niets.</p><p>Daarom zeggen de meeste biologen dat virussen <b>not truly alive</b> zijn: ze zitten in een <b>grey area</b> (grijze zone) tussen levende wezens en chemische stoffen. Ze hebben wel genen en ze evolueren, maar buiten een cel zijn ze slechts "een pakketje genen onderweg van de ene cel naar de andere". Ze zijn ook piepklein: de kleinste meten ongeveer <b>20 nm</b> (nanometer, een miljoenste millimeter), kleiner dan een ribosoom; de grootste meten <b>1500 nm</b> en zie je net in een lichtmicroscoop. Een bacterie meet zo\'n 1000 nm.</p>',
          result: 'Een virus kan niets zonder gastheercel; het is geen cel en niet echt levend, maar een grijze zone tussen leven en chemie.',
          confuse: [ { with: 'Pathogen / infectious disease', diff: 'Een bacterie is ook een pathogen, maar wel een echte cel met eigen ribosomen en stofwisseling; een virus heeft die niet.' },
                     { with: 'Obligate intracellular parasite', diff: '"Niet levend" beschrijft wat een virus is; "obligate intracellular parasite" beschrijft het gevolg: het kan zich alleen binnen een cel vermenigvuldigen.' } ],
          exam: 'Viruses are not considered living cells because they cannot replicate or carry out metabolism independently of a host cell; they range from about 20 nm to 1500 nm.',
          page: '../chapter_3/3.01_what_is_a_virus.html'
        }
      ]
    },
    {
      id: 'h2', n: 2, color: '#6c3483',
      q: 'Virus structure: genome, capsid (helical, icosahedral, phage), envelope, spikes',
      qNl: 'Bouw van een virus: genoom, eiwitjas (capside), envelop en stekels',
      nl: 'Elk virus heeft een genoom in een capside. Sommige hebben daarrond nog een envelop met stekels.',
      items: [
        {
          id: 'genome',
          name: 'Viral genome (DNA virus / RNA virus)',
          full: 'ds = double-stranded, ss = single-stranded',
          problem: 'Waaruit bestaan de genen van een virus: altijd uit dubbelstrengs DNA, zoals bij ons?',
          short: 'Het <b>viral genome</b> kan <b>DNA of RNA</b> zijn, <b>single- of double-stranded</b> (enkel- of dubbelstrengs): dsDNA, ssDNA, dsRNA of ssRNA. Daarnaar heet het een <b>DNA virus</b> of <b>RNA virus</b>. Eiwit is nooit een genoom. De kleinste virussen hebben maar <b>3</b> genen, de grootste tot <b>2000</b>.',
          vs: 'Hier: dsDNA, ssDNA, dsRNA of ssRNA, alle vier mogelijk. <b>Onze eigen cellen</b>: genen altijd in dsDNA.',
          story: '<p>In je eigen cellen zitten de genen altijd in <b>double-stranded DNA</b> (dubbelstrengs DNA, twee strengen in een spiraal). Virussen trekken zich van die regel niets aan. Het <b>viral genome</b> (alle genen van het virus) kan op vier manieren gemaakt zijn: <b>dsDNA</b>, <b>ssDNA</b> (enkelstrengs DNA), <b>dsRNA</b> of <b>ssRNA</b>. Naar dat materiaal krijgt het virus zijn naam: een <b>DNA virus</b> of een <b>RNA virus</b>.</p><p>Meestal is het genoom één molecule, lineair (een lijn) of circulair (een ringetje); soms zijn het er een paar. Het aantal genen verschilt enorm: de kleinste virussen hebben er maar <b>3</b>, de grootste enkele honderden tot <b>2000</b>. Ter vergelijking: een bacterie heeft er ongeveer 200 tot een paar duizend. Eiwit is nooit een genoom: het draagt geen genen.</p>',
          result: 'Het genoom kan dsDNA, ssDNA, dsRNA of ssRNA zijn; dat bepaalt of het een DNA-virus of een RNA-virus is, en later ook in welke klasse het valt.',
          confuse: [ { with: 'The six classes of animal viruses (classes I, II, III)', diff: 'DNA- of RNA-virus is de grove indeling; de zes klassen verfijnen die verder naar het soort streng en hoe het virus mRNA maakt.' } ],
          exam: 'A viral genome may consist of DNA or RNA, single- or double-stranded, and the virus is called a DNA virus or an RNA virus accordingly.',
          page: '../chapter_3/3.01_what_is_a_virus.html'
        },
        {
          id: 'capsid',
          name: 'Capsid / capsomeres',
          full: '',
          problem: 'Hoe wordt het kwetsbare genoom ingepakt en beschermd?',
          short: 'De <b>capsid</b> is de eiwitjas rond het genoom; de hoofdtaak is het nucleïnezuur <b>omsluiten</b> en beschermen. Ze is gebouwd uit veel <b>capsomeres</b> (blokjes) van maar een paar soorten eiwit. Elk virus heeft een capside.',
          vs: 'Hier: eiwitjas rond het genoom, bij elk virus. <b>Envelope</b>: membraan van de gastheer rond de capside, alleen bij sommige virussen.',
          story: '<p>Een los stukje DNA of RNA zou in de buitenwereld snel kapotgaan. Daarom zit het genoom in een eiwitjas: de <b>capsid</b> (capside). Die jas is gebouwd uit heel veel kleine eiwitblokjes, de <b>capsomeres</b> (capsomeren), maar meestal van maar een paar verschillende soorten eiwit. Denk aan een iglo van honderden identieke ijsblokken.</p><p>Omdat er zo weinig soorten blokjes zijn, kan de capside zichzelf in elkaar zetten, zonder bouwmeester. De vorm hangt af van het virus: een staafje (<b>helical</b>), een bol met platte vlakken (<b>icosahedral</b>) of een ingewikkelde vorm met staart (<b>bacteriophage</b>). Soms zitten er binnenin ook een paar virale enzymen, zoals een <b>viral polymerase</b> (een enzym dat nucleïnezuur kopieert). Wat er nooit in zit: ribosomen.</p>',
          result: 'De capside omsluit en beschermt het genoom; elk virus heeft er een.',
          confuse: [ { with: 'Envelope', diff: 'De capside is de eiwitjas rond het genoom (elk virus); de envelop is een extra membraan rond de capside (alleen sommige virussen).' } ],
          exam: 'The capsid is the protein shell, built from many capsomeres of a few protein types, that encloses the viral nucleic acid.',
          page: '../chapter_3/3.01_what_is_a_virus.html'
        },
        {
          id: 'helical',
          name: 'Helical capsid (tobacco mosaic virus)',
          full: 'TMV = tobacco mosaic virus',
          problem: 'Hoe ziet een staafvormig virus er vanbinnen uit?',
          short: 'Een <b>helical</b> capside is staafvormig: de eiwitblokjes liggen in een spiraal rond het genoom. Voorbeeld: het <b>tobacco mosaic virus</b> (een plantenvirus), een stijve staaf uit meer dan 1000 kopieën van één eiwit.',
          vs: 'Hier: staafvorm, blokjes in een spiraal rond het genoom (tobacco mosaic virus). <b>Icosahedral capsid</b>: gesloten bolvorm met 20 driehoekige vlakken (adenovirus).',
          story: '<p>Het bekendste staafvirus is het <b>tobacco mosaic virus</b> (TMV, tabaksmozaïekvirus), dat tabaksplanten ziek maakt. Bekijk je het van dichtbij, dan zie je een stijve staaf. Die staaf bestaat uit meer dan <b>1000</b> kopieën van één en hetzelfde eiwit. De blokjes liggen in een spiraal (<b>helix</b>) rond het genoom, zoals een wenteltrap rond een paal.</p><p>Omdat de blokjes in een helix liggen, noemt men zulke staafvormige virussen <b>helical viruses</b> (helicale virussen). Het genoom ligt beschermd binnen in die spiraal. Let op: TMV is een plantenvirus, dat de cursus alleen gebruikt als voorbeeld van deze vorm. Veel kopieën, maar maar één soort eiwit: dat is typisch voor een capside.</p>',
          result: 'Een staafvormig virus met een spiraal van identieke eiwitblokjes rond het genoom.',
          confuse: [ { with: 'Icosahedral capsid (adenovirus)', diff: 'Helicaal = staaf, blokjes in een spiraal (TMV); icosaëdrisch = gesloten bol met 20 driehoekige vlakken (adenovirus).' } ],
          exam: 'Helical (rod-shaped) viruses such as tobacco mosaic virus have capsomeres arranged in a spiral around the genome.',
          page: '../chapter_3/3.01_what_is_a_virus.html'
        },
        {
          id: 'icosahedral',
          name: 'Icosahedral capsid (adenovirus)',
          full: '',
          problem: 'Hoe maak je een gesloten bolletje uit allemaal dezelfde blokjes?',
          short: 'Een <b>icosahedral</b> capside is een gesloten veelvlak met <b>20 triangular faces</b> (20 driehoekige vlakken). Voorbeeld: het <b>adenovirus</b>, gebouwd uit 252 identieke eiwitmoleculen.',
          vs: 'Hier: gesloten bolvorm met 20 driehoekige vlakken (adenovirus). <b>Helical capsid</b>: staafvorm, blokjes in een spiraal rond het genoom (tobacco mosaic virus).',
          story: '<p>Neem een voetbal: die is gemaakt uit platte stukjes leer die samen een bol vormen. Veel virussen doen hetzelfde met eiwitblokjes. Hun capside is een <b>icosahedron</b> (icosaëder): een gesloten vorm met <b>20 triangular faces</b> (20 driehoekige vlakken; "eikosi" is Grieks voor twintig).</p><p>Het voorbeeld uit de cursus is het <b>adenovirus</b>, een virus van de luchtwegen bij dieren. Zijn capside bestaat uit <b>252</b> identieke eiwitmoleculen, netjes geschikt in die twintig vlakken. Veel kopieën, maar één soort eiwit: zo kan het geheel zichzelf opbouwen. Zulke virussen heten <b>icosahedral viruses</b>.</p>',
          result: 'Een veelvlakkige, bolvormige capside met 20 driehoekige vlakken.',
          confuse: [ { with: 'Helical capsid (tobacco mosaic virus)', diff: 'Icosaëdrisch heeft 20 driehoekige vlakken (adenovirus, 252 eiwitten); helicaal is een staaf met een spiraal (TMV, 1000+ eiwitten).' } ],
          exam: 'An icosahedral capsid has 20 triangular faces; adenovirus is built from 252 identical protein molecules arranged in this shape.',
          page: '../chapter_3/3.01_what_is_a_virus.html'
        },
        {
          id: 'phage',
          name: 'Bacteriophage (phage)',
          full: '',
          problem: 'Hoe krijgt een virus zijn genen in een bacterie, die een stevige wand heeft?',
          short: 'Een <b>bacteriophage</b> (<b>phage</b>) is een virus dat <b>bacteriën</b> infecteert. Fagen hebben de ingewikkeldste capsides: een kop met DNA en een staart waarmee ze het DNA in de bacterie spuiten (<b>injection</b>). Door hun eenvoud bewezen fagen dat genen uit nucleïnezuur bestaan.',
          vs: 'Hier: een virus dat bacteriën infecteert. <b>Plasmid</b>: een DNA-ringetje in een bacterie, geen virus. <b>Prion</b>: een besmettelijk eiwit, geen virus.',
          story: '<p>Ook bacteriën worden ziek van virussen. Zo\'n virus heet een <b>bacteriophage</b> of kortweg <b>phage</b> (faag; "phagein" is Grieks voor eten). Fagen hebben de meest ingewikkelde capsides van alle virussen. Ze bestaan uit een icosaëdrische kop met het DNA erin, en daaronder een eiwitstaart met vezels, een beetje als een maanlander.</p><p>Met die vezels hecht de faag zich vast aan de bacterie, en met de staart spuit hij zijn DNA naar binnen, als een injectienaald: dat heet <b>injection</b>. Fagen waren ook heel nuttig voor de wetenschap: experimenten met fagen bewezen dat genen uit nucleïnezuur bestaan, en hielpen om DNA-replicatie, transcriptie en translatie te ontrafelen. Bacteriële virussen worden in dit hoofdstuk verder niet besproken.</p>',
          result: 'Een virus dat bacteriën infecteert, met kop en staart om zijn DNA in te spuiten.',
          confuse: [ { with: 'Virus (not a cell, not truly alive)', diff: 'Een faag is gewoon een virus, maar specifiek van bacteriën; geen plasmide (DNA-ringetje in een bacterie) en geen prion (besmettelijk eiwit).' } ],
          exam: 'A virus that infects bacteria is called a bacteriophage (phage); phages have the most complex capsids, with a tail used to inject their DNA.',
          page: '../chapter_3/3.01_what_is_a_virus.html'
        },
        {
          id: 'envelope',
          name: 'Envelope',
          full: '',
          problem: 'Waarom hebben sommige virussen nog een vliesje rond hun eiwitjas, en waar komt dat vandaan?',
          short: 'De <b>envelope</b> is een membraan rond de capside van <b>sommige</b> virussen (griep, corona, herpes, HIV). Het komt van de gastheercel: <b>host phospholipids</b> en gastheereiwitten, met virale eiwitten en <b>glycoproteins</b> erin. Het virus krijgt het bij <b>budding</b>. Er zit nooit DNA, kern of celwand in.',
          vs: 'Hier: membraan van de gastheer met virale stekels, alleen bij sommige virussen. <b>Capsid</b>: eiwitjas rond het genoom, bij elk virus.',
          story: '<p>Bij griep- en coronavirussen zit er rond de capside nog een extra laag: de <b>envelope</b> (envelop, omhulsel). Dat is een <b>membrane</b> (membraan: een dubbel laagje vetmoleculen, zoals rond elke cel). Het virus maakt dat membraan niet zelf: het is "geleend" van de gastheercel. Het bevat dus <b>host phospholipids</b> (de vetten van de gastheer) en eiwitten van de gastheer.</p><p>Maar het virus heeft er wel zijn eigen eiwitten in geplant: virale eiwitten en <b>glycoproteins</b> die als stekeltjes naar buiten steken. Influenza, coronavirussen, herpes en HIV hebben een envelop; veel andere virussen niet. In de envelop zit nooit DNA, geen kern en geen bacteriewand. Hoe het virus aan die envelop komt, zie je bij <b>budding</b>.</p>',
          result: 'Een membraan van de gastheer met virale glycoproteïnen erin, rond de capside van sommige virussen.',
          confuse: [ { with: 'Capsid / capsomeres', diff: 'Envelop = membraan van de gastheer, alleen bij sommige virussen; capside = eiwitjas, bij elk virus.' },
                     { with: 'Viral glycoprotein (spike)', diff: 'De envelop is het hele vliesje; de glycoproteïnen zijn de virale stekeltjes die erin steken.' } ],
          exam: 'A viral envelope is a membrane layer surrounding some capsids, containing host-derived membrane lipids and proteins together with viral proteins and glycoproteins.',
          page: '../chapter_3/3.01_what_is_a_virus.html'
        },
        {
          id: 'glycoprotein',
          name: 'Viral glycoprotein (spike)',
          full: '',
          problem: 'Hoe herkent een virus met envelop de juiste cel?',
          short: 'Een <b>viral glycoprotein</b> is een eiwit met suikers dat als stekel (<b>spike</b>) uit de envelop steekt. Taak: <b>host-cell recognition</b>. Het past als sleutel op de <b>receptor</b> van de gastheercel, zodat het virus zich kan vasthechten.',
          vs: 'Hier: het virale stekeltje (de sleutel) dat de receptor van de cel bindt. <b>Envelope</b>: het hele membraan waarin die stekeltjes steken.',
          story: '<p>Een <b>glycoprotein</b> is een eiwit met suikerkettingen eraan ("glyco" betekent suiker). Bij een virus met envelop steken de virale glycoproteïnen als <b>spikes</b> (stekels) uit het vliesje. Bij het coronavirus is dat het bekende "spike-eiwit".</p><p>Die stekels zijn de <b>sleutels</b> van het virus. Ze passen op een <b>receptor</b> (een eiwit aan de buitenkant van de cel, het "slot"). Past de sleutel, dan kan het virus zich vasthechten en binnengaan; past hij niet, dan gebeurt er niets. De glycoproteïnen worden gemaakt door de gastheercel zelf, volgens de virale genen, op het ER en in het Golgi-apparaat.</p>',
          result: 'De stekels op de envelop binden de receptor van de gastheercel: zo herkent het virus zijn cel.',
          confuse: [ { with: 'Envelope', diff: 'De glycoproteïne is het virale stekeltje (de sleutel); de envelop is het membraan waar het in steekt.' },
                     { with: 'Host range (receptor "handshake")', diff: 'De glycoproteïne is het eiwit op het virus; de host range is het gevolg: welke soorten en cellen een receptor hebben die erop past.' } ],
          exam: 'Viral glycoproteins are surface proteins in the envelope that bind host-cell receptors and so mediate host-cell recognition and attachment.',
          page: '../chapter_3/3.01_what_is_a_virus.html'
        }
      ]
    },
    {
      id: 'h3', n: 3, color: '#117a65',
      q: 'Host range, tropism and entry: which cells a virus infects and how it gets in',
      qNl: 'Gastheerbereik, tropisme en binnenkomst: welke cellen een virus besmet en hoe het erin geraakt',
      nl: 'Een virus vermenigvuldigt zich alleen in een cel, en alleen in een cel met de juiste receptor. Daarna moet het genoom naar binnen.',
      items: [
        {
          id: 'obligate',
          name: 'Obligate intracellular parasite',
          full: '',
          problem: 'Waarom kan een virus zich niet vermenigvuldigen in een proefbuis vol bouwstenen?',
          short: 'Een virus is een <b>obligate intracellular parasite</b>: het kan zich <b>alleen binnen een levende gastheercel</b> vermenigvuldigen. Het mist immers enzymen voor stofwisseling en ribosomen; de cel levert de hele fabriek.',
          vs: 'Hier: zegt waar een virus zich vermenigvuldigt: alleen binnen een levende gastheercel. <b>Not truly alive</b>: zegt wat een virus is: geen cel, een grijze zone.',
          story: '<p>Stel: je zet een virus in een buisje met alle bouwstenen die het nodig heeft, nucleotiden en aminozuren. Er gebeurt niets. Het virus heeft geen enzymen voor stofwisseling en geen <b>ribosomes</b> om eiwitten te maken. Het mist de hele fabriek.</p><p>Daarom heet een virus een <b>obligate intracellular parasite</b>. <b>Obligate</b> (verplicht) betekent: het heeft geen keuze. <b>Intracellular</b> betekent: binnen in een cel. Een <b>parasite</b> (parasiet) leeft ten koste van een gastheer. Samen: een virus kan zich alleen vermenigvuldigen binnen een levende gastheercel. Het virus brengt het plan (de genen), de cel levert al de rest.</p>',
          result: 'Virussen kunnen zich alleen binnen een gastheercel vermenigvuldigen, met de machines van die cel.',
          confuse: [ { with: 'Virus (not a cell, not truly alive)', diff: '"Obligate intracellular parasite" gaat over waar het zich kan vermenigvuldigen (alleen in een cel); "niet levend" gaat over wat het is.' } ],
          exam: 'Viruses are obligate intracellular parasites: lacking metabolic enzymes and ribosomes, they can replicate only within a host cell.',
          page: '../chapter_3/3.02_how_viruses_replicate.html'
        },
        {
          id: 'hostrange',
          name: 'Host range (receptor "handshake")',
          full: '',
          problem: 'Waarom kan niet elk virus elk dier besmetten?',
          short: 'De <b>host range</b> is de set gastheersoorten die een virus kan infecteren. Die is beperkt: het virus moet zich hechten aan een passende <b>receptor</b> op de cel, een <b>handshake</b> met zijn oppervlakte-eiwit. Niet elk virus infecteert dus elke soort. Breed: <b>West Nile virus</b>; smal: <b>measles</b> (alleen mensen).',
          vs: 'Hier: welke soorten een virus kan infecteren (mens, vogel, paard). <b>Tissue / cell tropism</b>: welke weefsels of celtypes binnen één lichaam.',
          story: '<p>Je hebt nog nooit mazelen gekregen van je kat, en je hond krijgt geen griep van jou. Dat komt doordat elk virus maar een beperkt aantal soorten kan infecteren: zijn <b>host range</b> (gastheerbereik). De reden is een soort <b>handshake</b> (handdruk): een eiwit op het oppervlak van het virus moet precies passen op een <b>receptor</b> op de buitenkant van de cel, zoals een sleutel in een slot.</p><p>Die receptoren zijn eigenlijk gewone eiwitten met een nuttige taak voor de cel; het virus heeft ze gewoon "geadopteerd" als deur (<b>portal of entry</b>). Geen passende receptor, geen infectie. Sommige virussen hebben een <b>broad host range</b> (breed gastheerbereik): het <b>West Nile virus</b> en het <b>equine encephalitis virus</b> infecteren muggen, vogels, paarden én mensen. Andere hebben een <b>narrow host range</b> (smal): het <b>measles virus</b> (mazelen) infecteert alleen mensen.</p>',
          result: 'Elk virus kan maar bepaalde soorten (en cellen) infecteren: die met een receptor die past op zijn oppervlakte-eiwit.',
          confuse: [ { with: 'Tissue / cell tropism', diff: 'Host range gaat vooral over welke soorten (mens, vogel, paard); tropism over welke weefsels of celtypes binnen één lichaam.' } ],
          exam: 'A virus has a limited host range because attachment requires a compatible host-cell receptor that fits its viral surface proteins; West Nile virus has a broad host range, measles a narrow one.',
          page: '../chapter_3/3.02_how_viruses_replicate.html'
        },
        {
          id: 'tropism',
          name: 'Tissue / cell tropism',
          full: '',
          problem: 'Waarom besmet een verkoudheidsvirus je neus, maar niet je lever?',
          short: '<b>Tissue / cell tropism</b>: een virus infecteert vaak alleen bepaalde weefsels of celtypes, omdat alleen die de passende receptor dragen. Een menselijk virus besmet dus niet alle menselijke cellen. Voorbeelden: verkoudheid alleen de bovenste luchtwegen; <b>HIV</b> alleen bepaalde <b>immune cells</b>.',
          vs: 'Hier: welke weefsels of celtypes binnen één lichaam (HIV: bepaalde immuuncellen). <b>Host range</b>: welke soorten een virus kan infecteren.',
          story: '<p>Zelfs binnen één lichaam kiest een virus meestal maar één soort cel. Een verkoudheidsvirus infecteert alleen de cellen die de bovenste luchtwegen bekleden: neus en keel. Je lever blijft gespaard. <b>HIV</b> bindt aan receptoren die alleen op bepaalde <b>immune cells</b> (afweercellen) zitten, dus het infecteert alleen die.</p><p>Die beperking tot bepaalde weefsels of celtypes heet <b>tissue tropism</b> of <b>cell tropism</b> (tropisme; "tropism" betekent "zich naar iets toe draaien", dus de voorkeur van een virus voor bepaalde cellen). De oorzaak is dezelfde handdruk als bij de host range: alleen cellen met de juiste receptor kunnen besmet worden.</p>',
          result: 'Een virus infecteert vaak maar één weefsel of celtype, omdat alleen die cellen de passende receptor dragen.',
          confuse: [ { with: 'Host range (receptor "handshake")', diff: 'Tropism = welke cellen binnen één lichaam (verkoudheid: luchtwegen; HIV: immuuncellen); host range = welke soorten.' } ],
          exam: 'HIV preferentially infects certain immune cells because only they carry its receptor; this restriction to particular tissues or cell types is called tissue or cell tropism.',
          page: '../chapter_3/3.02_how_viruses_replicate.html'
        },
        {
          id: 'entry',
          name: 'Entry: injection, endocytosis, fusion',
          full: '',
          problem: 'Hoe krijgt een virus zijn genoom tot binnen in de cel?',
          short: 'Na het vasthechten gaat het genoom op drie manieren naar binnen: <b>injection</b> via een staart (<b>bacteriophage</b>), <b>endocytosis</b> (de cel slokt het virus op in een blaasje; veel virussen zonder envelop) of <b>fusion</b>: bij een virus met envelop smelt de envelop samen met het celmembraan. Mitose, meiose of spoeldraden spelen geen rol.',
          vs: 'Hier: de weg naar binnen; bij fusie smelt de envelop samen met het celmembraan. <b>Budding</b>: de weg naar buiten; de capside neemt een stuk celmembraan mee.',
          story: '<p>Het virus heeft zich vastgehecht aan de receptor. Nu moet het genoom naar binnen, en daar zijn drie manieren voor, afhankelijk van het virus en de cel. Een <b>bacteriophage</b> gebruikt <b>injection</b>: hij spuit zijn DNA met zijn staart in de bacterie. Andere virussen laten zich opslokken door <b>endocytosis</b>: de cel vouwt haar membraan rond het virus en neemt het op in een blaasje (<b>vesicle</b>).</p><p>Virussen met een envelop gebruiken <b>fusion</b> (fusie): de glycoproteïne-stekels binden de receptor, en dan smelt het membraan van de envelop samen met het <b>plasma membrane</b> (celmembraan) van de gastheer, zoals twee zeepbellen die één worden. De capside belandt zo in de cel. Mitose, meiose of de celkern spelen bij het binnenkomen geen rol.</p>',
          result: 'Het genoom (met of zonder capside) zit in de cel en kan de cel gaan overnemen.',
          confuse: [ { with: 'Budding', diff: 'Fusie is de weg naar binnen (envelop smelt met het celmembraan); budding is de weg naar buiten (capside neemt een stuk celmembraan mee).' } ],
          exam: 'A viral genome enters a cell by injection (phage tail), by endocytosis, or, for an enveloped virus, by fusion of the viral envelope with the host plasma membrane.',
          page: '../chapter_3/3.02_how_viruses_replicate.html'
        }
      ]
    },
    {
      id: 'h4', n: 4, color: '#9a6408',
      q: 'Replicative cycle: how the host cell copies, assembles and releases the virus',
      qNl: 'De replicatiecyclus: hoe de gastheercel het virus kopieert, in elkaar zet en vrijlaat',
      nl: 'Het virus brengt alleen het plan; de cel levert bouwstenen, ribosomen en energie. Daarna klikken de deeltjes vanzelf in elkaar en vertrekken ze.',
      items: [
        {
          id: 'cycle',
          name: 'Replicative cycle (commandeering the host)',
          full: '',
          problem: 'Hoe laat een virus de cel al het werk doen?',
          short: 'Het virale genoom neemt de cel over. Volgorde: binden aan de receptor → genoom binnen → de cel kopieert het genoom en maakt virale eiwitten → <b>self-assembly</b> → exit. De gastheer levert <b>nucleotides</b>, enzymen, <b>ribosomes</b> (die maken de virale eiwitten), <b>tRNAs</b>, aminozuren en <b>ATP</b>; het virus het genoom, soms met één eigen enzym.',
          vs: 'Hier: de algemene cyclus, zonder inbouwen in een chromosoom. <b>HIV replicative cycle</b>: twee extra stappen: RNA → DNA, en dat DNA inbouwen in een chromosoom (provirus).',
          story: '<p>De cursus vertelt het eenvoudigste geval: een DNA-virus met een capside uit één soort eiwit. Begin: een virus en een cel met de juiste receptor. Het virus bindt, en het genoom gaat naar binnen. Dan <b>commandeer</b>en (overnemen, het bevel nemen) de eiwitten die het virale genoom codeert de cel: de cel wordt herprogrammeerd om viraal genoom te kopiëren en virale eiwitten te maken in plaats van haar eigen werk.</p><p>De gastheer levert bijna alles: de <b>nucleotides</b> (bouwstenen van DNA en RNA), de enzymen, de <b>ribosomes</b>, de <b>tRNAs</b>, de <b>amino acids</b> (bouwstenen van eiwitten) en <b>ATP</b> (energie). De virale genen worden overgeschreven en vertaald met die machines, en de capside-eiwitten stapelen zich op. Daarna volgen <b>self-assembly</b> en de uitgang (<b>exit</b>). Het virus levert dus alleen het plan, en soms één enzym dat de cel niet heeft.</p>',
          result: 'De cel maakt nieuwe virale genomen en eiwitten met haar eigen bouwstenen en machines, volgens het plan van het virus.',
          confuse: [ { with: 'HIV replicative cycle', diff: 'De algemene cyclus geldt voor alle virussen; de HIV-cyclus heeft twee extra stappen: RNA → DNA en inbouwen in een chromosoom.' } ],
          exam: 'In the replicative cycle the viral genome commandeers the host cell, which supplies nucleotides, enzymes, ribosomes, tRNAs, amino acids and ATP to make new viral genomes and proteins.',
          page: '../chapter_3/3.02_how_viruses_replicate.html'
        },
        {
          id: 'polymerase',
          name: 'Who copies the genome: host DNA polymerase vs viral RNA polymerase',
          full: '',
          problem: 'Welk enzym kopieert het genoom van het virus: dat van de cel, of een eigen enzym?',
          short: 'Om hun genoom te kopiëren gebruiken veel <b>DNA viruses</b> gewoon het <b>DNA polymerase</b> van de gastheer. <b>RNA viruses</b> kunnen dat niet: een cel heeft geen enzym dat RNA kopieert van een <b>RNA template</b>. Daarom hebben ze een <b>virally encoded RNA polymerase</b> nodig.',
          vs: 'Hier: DNA-virus gebruikt het DNA polymerase van de gastheer; RNA-virus codeert een eigen RNA polymerase (RNA van RNA). <b>Reverse transcriptase</b>: maakt DNA van RNA.',
          story: '<p>Om nieuwe virussen te maken, moet het genoom gekopieerd worden. Een <b>polymerase</b> is een enzym dat een nieuwe streng bouwt langs een <b>template</b> (mal, de streng die wordt afgelezen). Een cel heeft <b>DNA polymerase</b> (maakt DNA op een DNA-mal) en <b>RNA polymerase</b> (maakt RNA op een DNA-mal).</p><p>Voor een DNA-virus is dat handig: veel DNA-virussen gebruiken gewoon het DNA-polymerase van de gastheer. Maar een RNA-virus zit met een probleem: een cel heeft geen enzym dat RNA maakt op een RNA-mal. Dus brengt het RNA-virus een eigen gen mee voor een <b>virally encoded RNA polymerase</b>, een enzym dat RNA als mal gebruikt. Welk RNA-virus dat enzym precies nodig heeft en waarom het mee in de capside reist, zie je bij de zes klassen.</p>',
          result: 'DNA-virussen gebruiken meestal het DNA-polymerase van de gastheer; RNA-virussen moeten hun eigen RNA-kopieerenzym coderen.',
          confuse: [ { with: 'RNA-dependent RNA polymerase', diff: 'Hier gaat het om de algemene regel (DNA-virus: enzym van de gastheer, RNA-virus: eigen enzym); het RNA-dependent RNA polymerase is dat eigen enzym zelf, dat ook in de capside wordt meeverpakt.' },
                     { with: 'Class VI: retrovirus and reverse transcriptase', diff: 'Het RNA-polymerase van een RNA-virus maakt RNA van RNA; reverse transcriptase maakt DNA van RNA.' } ],
          exam: 'Many DNA viruses use the host DNA polymerase to copy their genome, whereas RNA viruses need a virally encoded polymerase because cells cannot copy RNA from an RNA template.',
          page: '../chapter_3/3.02_how_viruses_replicate.html'
        },
        {
          id: 'assembly',
          name: 'Self-assembly',
          full: '',
          problem: 'Wie zet al die losse genomen en eiwitblokjes in elkaar tot nieuwe virussen?',
          short: 'Als de nieuwe genomen en capside-eiwitten gemaakt zijn, klikken ze <b>vanzelf</b> in elkaar tot nieuwe virusdeeltjes: <b>self-assembly</b>. Dat lukt omdat een capside uit maar een paar soorten blokjes bestaat; er is geen extra machine nodig.',
          vs: 'Hier: genoom en capsomeren klikken vanzelf in elkaar, binnen in de cel. <b>Budding</b>: het afgewerkte deeltje gaat naar buiten en neemt een stuk celmembraan mee.',
          story: '<p>Na een tijdje zit de cel vol losse onderdelen: honderden nieuwe virale genomen en duizenden capside-blokjes (<b>capsomeres</b>). Je zou denken dat er een bouwploeg nodig is om dat te monteren. Maar niemand doet het.</p><p>De onderdelen klikken vanzelf in elkaar tot nieuwe virusdeeltjes: dat heet <b>self-assembly</b> (zelfassemblage). Dat lukt omdat een capside uit maar een paar soorten blokjes bestaat, die precies op elkaar passen. Er is geen extra machine nodig. Bij RNA-virussen wordt het eigen polymerase meteen mee ingepakt, zodat het in de volgende cel klaarligt.</p>',
          result: 'Genomen en capsomeren vormen spontaan nieuwe, complete virusdeeltjes.',
          confuse: [ { with: 'Budding', diff: 'Self-assembly is het in elkaar klikken van genoom en capside binnen de cel; budding is het naar buiten gaan met een stuk membraan.' } ],
          exam: 'After viral genomes and capsid proteins have been synthesized, they self-assemble spontaneously into new virus particles.',
          page: '../chapter_3/3.02_how_viruses_replicate.html'
        },
        {
          id: 'exit',
          name: 'Exit, lytic cycle (lysis) and symptoms',
          full: '',
          problem: 'Hoe komen de nieuwe virussen buiten, en waarom word je daar ziek van?',
          short: 'Op het einde verlaten honderden tot duizenden nieuwe virussen de cel (<b>exit</b>) en besmetten ze andere cellen. Vaak wordt de cel daarbij beschadigd of gedood; bij fagen barst ze open (<b>lysis</b>, <b>lytic cycle</b>). Die celschade en de reactie van je lichaam erop geven de <b>symptoms</b> van een virusziekte.',
          vs: 'Hier: bij lysis barst de cel open en sterft (lytic cycle van fagen). <b>Budding</b>: een virus met envelop knopt af; de cel sterft niet noodzakelijk.',
          story: '<p>De cel zit nu propvol nieuwe virusdeeltjes. Die moeten naar buiten, want binnen in één cel kunnen ze zich niet verder verspreiden. De laatste stap van de cyclus is dus de uitgang (<b>exit</b>): honderden of duizenden nieuwe virussen verlaten de cel en kunnen andere cellen besmetten. Bij fagen gebeurt dat in een <b>lytic cycle</b> (lytische cyclus): de cel barst open, dat heet <b>lysis</b> (lyse, openspringen), en sterft.</p><p>Die schade aan cellen, en de reactie van je lichaam erop, veroorzaakt veel van de symptomen van een virusinfectie: je voelt je ziek omdat cellen beschadigd of gedood worden en je afweer daarop reageert. Niet elk virus doodt zijn cel bij het buitengaan: virussen met een envelop kunnen ook via <b>budding</b> vertrekken.</p>',
          result: 'De nieuwe virussen verspreiden zich; de cel wordt vaak beschadigd of gedood, en dat geeft de ziektesymptomen.',
          confuse: [ { with: 'Budding', diff: 'Lyse = de cel barst open en sterft (fagen); budding = de capside knopt af in een stukje membraan, de cel overleeft niet noodzakelijk.' } ],
          exam: 'Viruses exit the cell in hundreds or thousands, often damaging or destroying it (lysis in the lytic cycle of phages); this damage and the body\'s response cause many symptoms.',
          page: '../chapter_3/3.02_how_viruses_replicate.html'
        }
      ]
    },
    {
      id: 'h5', n: 5, color: '#a93226',
      q: 'Enveloped viruses: making spikes, budding out of the cell, herpes latency',
      qNl: 'Virussen met envelop: stekels maken, afknoppen uit de cel, en herpes die slaapt',
      nl: 'Virussen met envelop krijgen hun vliesje van de gastheercel bij het naar buiten gaan. Herpes kan zich daarna jaren verstoppen in zenuwcellen.',
      items: [
        {
          id: 'spikes',
          name: 'Making envelope glycoproteins (ER and Golgi)',
          full: 'ER = endoplasmic reticulum',
          problem: 'Waar komen de stekels op de nieuwe envelop vandaan?',
          short: 'De gastheercel maakt de stekels, in deze volgorde: ribosomen op het <b>ER</b> (endoplasmic reticulum) maken het eiwitdeel → enzymen in ER en <b>Golgi apparatus</b> hangen de suikers eraan → de <b>glycoproteins</b> reizen in gastheermembraan naar het celoppervlak → nieuwe capsides knoppen daar af (<b>budding</b>) → de virussen besmetten andere cellen.',
          vs: 'Hier: de cel maakt de stekels (ER en Golgi) en brengt ze naar het celmembraan. <b>Budding</b>: de volgende stap: de capside neemt dat stuk membraan mee naar buiten.',
          story: '<p>Een nieuw virus met envelop heeft nieuwe stekels nodig. Die maakt het virus niet zelf: de cel doet het, langs exact dezelfde weg als voor haar eigen membraaneiwitten. Eerst maken ribosomen die vastzitten op het <b>ER</b> (endoplasmic reticulum, een netwerk van membranen waar membraan- en exporteiwitten gemaakt worden) de eiwitdelen van de virale glycoproteïnen.</p><p>Dan hangen enzymen van de cel, in het ER en in het <b>Golgi apparatus</b> (waar eiwitten worden afgewerkt en gesorteerd), de suikerketens eraan: zo worden het <b>glycoproteins</b>. Ten slotte reizen ze, ingebed in membraan van de gastheer, naar het celoppervlak en gaan ze in het <b>plasma membrane</b> zitten. Nu ligt het membraan klaar met virale stekels erin.</p>',
          result: 'Het celmembraan bevat nu virale glycoproteïnen, gemaakt door het ER en Golgi van de gastheer volgens virale genen.',
          confuse: [ { with: 'Budding', diff: 'Hier worden de stekels gemaakt en naar het oppervlak gebracht; budding is de volgende stap, waarin de capside dat stuk membraan meeneemt.' } ],
          exam: 'The protein parts of viral envelope glycoproteins are made by ER-bound host ribosomes, the sugars are added in the ER and Golgi, and the glycoproteins are transported to the plasma membrane.',
          page: '../chapter_3/3.02_how_viruses_replicate.html'
        },
        {
          id: 'budding',
          name: 'Budding',
          full: '',
          problem: 'Hoe krijgt een nieuw virus zijn envelop, en moet de cel daarvoor sterven?',
          short: 'Bij <b>budding</b> duwt een nieuwe capside tegen het celmembraan, dat zich eromheen vouwt en afknipt, zoals bij <b>exocytosis</b>. Zo krijgt het virus zijn <b>envelope</b>: gastheermembraan met virale glycoproteïnen. Budding doodt de cel <b>niet noodzakelijk</b>, en er is geen meiose voor nodig.',
          vs: 'Hier: de capside knopt af in een stuk celmembraan; de cel sterft niet noodzakelijk. <b>Lysis</b>: de cel barst open en sterft.',
          story: '<p>De nieuwe capsides zijn klaar, en in het celmembraan zitten virale stekels. Nu duwt een capside zich naar buiten tegen een stuk membraan waar die stekels in zitten. Het membraan stulpt uit rond de capside, als een bel, en knipt zich dan af. Dat heet <b>budding</b> (afknoppen). Het lijkt sterk op <b>exocytosis</b>, het proces waarmee een cel iets naar buiten duwt in een blaasje.</p><p>Zo is de envelop van het nieuwe virus een stukje <b>host plasma membrane</b>, maar bijna alle eiwitten erin zijn gemaakt volgens virale genen. Het grote verschil met een lytische cyclus: budding doodt de cel <b>not necessarily</b> (niet noodzakelijk). De cel kan blijven leven en virussen blijven afgeven. De nieuwe virussen met envelop kunnen meteen andere cellen besmetten.</p>',
          result: 'Een compleet virus met een envelop van gastheermembraan en virale stekels; de cel blijft niet noodzakelijk dood achter.',
          confuse: [ { with: 'Exit, lytic cycle (lysis) and symptoms', diff: 'Budding doodt de cel niet noodzakelijk; lyse laat de cel openbarsten.' },
                     { with: 'Entry: injection, endocytosis, fusion', diff: 'Budding is naar buiten (membraan meenemen), fusie naar binnen (envelop versmelt met het celmembraan).' } ],
          exam: 'Enveloped viruses acquire their envelope by budding through the host plasma membrane, a process like exocytosis that need not kill the host cell.',
          page: '../chapter_3/3.02_how_viruses_replicate.html'
        },
        {
          id: 'herpes',
          name: 'Herpesvirus and latency',
          full: '',
          problem: 'Waarom komen koortsblaasjes na jaren altijd terug?',
          short: '<b>Herpesviruses</b> hebben <b>dsDNA</b> en vermenigvuldigen zich in de celkern. Hun envelop komt eerst van het kernmembraan, daarna van het <b>Golgi</b>. Ze blijven <b>latent</b> (slapend) als <b>mini-chromosomes</b> in de kernen van bepaalde <b>nerve cells</b>. <b>Stress</b> wekt ze op: opnieuw <b>cold sores</b> of genitale blaasjes. Ze gaan nooit weg.',
          vs: 'Hier: herpes-DNA blijft los als mini-chromosoom in de kern van zenuwcellen, niet ingebouwd. <b>Provirus</b>: HIV-DNA is echt ingebouwd in een chromosoom van de gastheer.',
          story: '<p>Wie ooit een <b>cold sore</b> (koortsblaasje) had, weet dat het terugkomt. De schuldige is een <b>herpesvirus</b>, dat ook <b>genital sores</b> (blaasjes aan de geslachtsdelen) veroorzaakt. Het is een virus met <b>dsDNA</b> dat zich vermenigvuldigt in de <b>nucleus</b> (celkern) van de gastheer, met een mix van virale en cellulaire enzymen. Ook zijn envelop haalt het op een aparte manier: eerst krijgt het tijdelijk een vliesje van de <b>nuclear envelope</b> (het kernmembraan), dat het in het cytoplasma weer afwerpt, en dan krijgt het een nieuwe envelop van het membraan van het <b>Golgi apparatus</b>, niet van het celmembraan.</p><p>Zijn grote truc is <b>latency</b> (latentie: aanwezig maar slapend). Kopieën van het virale DNA blijven achter als <b>mini-chromosomes</b> (kleine extra DNA-moleculen) in de kernen van bepaalde <b>nerve cells</b> (zenuwcellen). Daar doen ze niets, soms jarenlang. Tot lichamelijke of emotionele <b>stress</b> een nieuwe ronde virusproductie start: de nieuwe virussen besmetten andere cellen en de blaasjes verschijnen opnieuw. Zo\'n <b>flare-up</b> (opflakkering) kan je hele leven terugkomen: het virus gaat nooit meer weg.</p>',
          result: 'Herpes blijft levenslang slapend in zenuwcellen en kan bij stress telkens opnieuw blaasjes geven.',
          confuse: [ { with: 'Provirus / integration', diff: 'Herpes-DNA blijft als los mini-chromosoom in de kern van zenuwcellen; het HIV-provirus wordt echt ingebouwd in een chromosoom van de gastheer.' },
                     { with: 'Budding', diff: 'Gewone virussen met envelop knoppen af van het celmembraan; herpes haalt zijn envelop eerst van het kernmembraan en dan van het Golgi.' } ],
          exam: 'Herpesviruses are dsDNA viruses that replicate in the nucleus and can persist in a latent state as mini-chromosomes in the nuclei of certain nerve cells until stress reactivates them.',
          page: '../chapter_3/3.02_how_viruses_replicate.html'
        }
      ]
    },
    {
      id: 'h6', n: 6, color: '#1e8449',
      q: 'Six classes of animal viruses: grouped by genome and how each makes mRNA',
      qNl: 'De zes klassen van dierlijke virussen: ingedeeld naar genoom en hoe ze mRNA maken',
      nl: 'De klassen volgen het genoom: DNA of RNA, enkel of dubbel. Elke klasse maakt op een andere manier mRNA voor de ribosomen.',
      items: [
        {
          id: 'classes',
          name: 'The six classes of animal viruses (classes I, II, III)',
          full: 'ds = double-stranded, ss = single-stranded',
          problem: 'Hoe orden je al die verschillende virussen op een logische manier?',
          short: 'Dierlijke virussen zitten in zes klassen, volgens hun genoom en hoe ze <b>mRNA</b> maken: <b>I dsDNA</b> (bv. adenovirus, herpes), <b>II ssDNA</b>, <b>III dsRNA</b>, <b>IV</b> ssRNA dat zelf mRNA is, <b>V</b> ssRNA dat mal is voor mRNA, <b>VI</b> ssRNA-<b>retrovirus</b> (RNA → DNA met reverse transcriptase).',
          vs: 'Hier: zes klassen, naar soort genoom (DNA/RNA, enkel/dubbel) en hoe het mRNA gemaakt wordt. <b>DNA virus / RNA virus</b>: de grove indeling in maar twee groepen.',
          story: '<p>Dierlijke virussen worden ingedeeld volgens hun genetisch materiaal, in zes klassen (de cursus noemt het <b>Table 1</b>). De vraag achter elke klasse is altijd dezelfde: hoe krijg ik <b>mRNA</b> (messenger RNA, het boodschapper-RNA dat een ribosoom afleest), zodat de ribosomen van de cel mijn eiwitten maken?</p><p><b>Class I</b> heeft <b>dsDNA</b>, net als onze cellen: het RNA-polymerase van de gastheer schrijft het gewoon over naar mRNA. Voorbeelden zijn het <b>adenovirus</b> en de <b>herpesviruses</b>. <b>Class II</b> heeft <b>ssDNA</b>: de gastheer maakt het eerst dubbelstrengs, en schrijft het dan over. <b>Class III</b> heeft <b>dsRNA</b>: een viraal RNA-polymerase kopieert het RNA in mRNA. Classes IV, V en VI hebben allemaal enkelstrengs RNA en verschillen in wat die streng is. De meeste variatie in RNA-genomen vind je bij dierlijke virussen.</p>',
          result: 'Zes klassen: I dsDNA, II ssDNA, III dsRNA, IV ssRNA = mRNA, V ssRNA = mal voor mRNA, VI retrovirus.',
          confuse: [ { with: 'Viral genome (DNA virus / RNA virus)', diff: 'DNA-virus of RNA-virus is de grove indeling; de zes klassen splitsen verder op naar enkel/dubbel en hoe het mRNA gemaakt wordt.' } ],
          exam: 'Animal viruses are classified by their genome into six classes: I dsDNA, II ssDNA, III dsRNA, IV ssRNA that serves as mRNA, V ssRNA that is a template for mRNA, and VI ssRNA retroviruses.',
          page: '../chapter_3/3.03_rna_viruses_and_hiv.html'
        },
        {
          id: 'class4',
          name: 'Class IV (+ssRNA, positive-sense)',
          full: '+ssRNA = positive-sense single-stranded RNA',
          problem: 'Kan een virus zijn RNA-genoom meteen laten aflezen als boodschap?',
          short: 'Bij <b>class IV</b> (<b>positive-sense ssRNA</b>) is het RNA-genoom zelf al <b>mRNA</b>. Meteen na binnenkomst lezen de ribosomen van de gastheer het af en maken ze virale eiwitten, zonder kopieerstap. Voorbeelden: <b>poliovirus</b>, <b>SARS-CoV-2</b>.',
          vs: 'Hier: het genoom is zelf al mRNA en wordt meteen vertaald. <b>Class V</b>: het genoom moet eerst omgezet worden in complementair (+) RNA.',
          story: '<p>Sommige virussen leveren een kant-en-klare boodschap af. Hun genoom is enkelstrengs RNA dat zelf al <b>mRNA</b> is: de <b>+ strand</b> of <b>positive-sense RNA</b> (positief-strengig RNA). "Sense" betekent dat het in dezelfde richting leest als een mRNA.</p><p>Zodra het virus binnen is, kunnen de ribosomen van de gastheer het genoom dus onmiddellijk vertalen in virale eiwitten, zonder eerste kopieerstap. Voorbeelden uit de cursus zijn het <b>poliovirus</b> en <b>SARS-CoV-2</b> en de andere coronavirussen. Om later nieuwe genomen te maken, moet ook dit virus RNA van RNA kopiëren, en daarvoor gebruikt het een eigen enzym.</p>',
          result: 'Het genoom wordt meteen na binnenkomst vertaald in virale eiwitten.',
          confuse: [ { with: 'Class V (−ssRNA, negative-sense)', diff: 'Klasse IV is zelf het mRNA en wordt meteen vertaald; klasse V is de tegengestelde streng en moet eerst omgezet worden in + RNA.' } ],
          exam: 'The genomic RNA of a class IV (positive-sense ssRNA) virus can act directly as mRNA and is translated immediately after entry.',
          page: '../chapter_3/3.03_rna_viruses_and_hiv.html'
        },
        {
          id: 'class5',
          name: 'Class V (−ssRNA, negative-sense)',
          full: '−ssRNA = negative-sense single-stranded RNA',
          problem: 'Wat moet een virus doen als zijn RNA-genoom de "verkeerde" streng is om af te lezen?',
          short: 'Bij <b>class V</b> (<b>negative-sense ssRNA</b>) is het genoom de tegengestelde streng van mRNA; een ribosoom kan het niet lezen. Het moet eerst gekopieerd worden in <b>complementary RNA</b>: de <b>conversion to positive-sense RNA</b>. Dat + RNA is mRNA én mal voor nieuwe genomen. Voorbeelden: <b>influenza</b>, <b>measles</b>.',
          vs: 'Hier: het genoom moet eerst omgezet worden in complementair (+) RNA. <b>Class IV</b>: het genoom is zelf al mRNA en wordt meteen vertaald.',
          story: '<p>Het griepvirus (<b>influenza</b>) en het <b>measles virus</b> (mazelen) hebben ook een genoom van enkelstrengs RNA, maar het is de tegengestelde streng van het mRNA: de <b>− strand</b> of <b>negative-sense RNA</b> (negatief-strengig). Een ribosoom kan dat niet lezen, zoals je een foto-negatief niet als gewone foto kunt bekijken.</p><p>Dus moet het virus eerst een <b>complementary RNA</b> maken (de streng die er precies op past, A tegenover U, G tegenover C): dat is de <b>positive-sense</b> streng. Die doet twee dingen: ze dient als mRNA voor de virale eiwitten, én als mal voor nieuwe genomen. Omdat de cel geen enzym heeft voor RNA → RNA, moet het virus zijn eigen polymerase meebrengen in de capside: anders zou er in de nieuwe cel niets kunnen starten. De conversie naar positive-sense RNA is dus de verplichte stap vóór translatie.</p>',
          result: 'Het genoom wordt eerst in complementair (+) RNA omgezet, dat dient als mRNA én als mal voor nieuwe genomen.',
          confuse: [ { with: 'Class IV (+ssRNA, positive-sense)', diff: 'Klasse V moet eerst gekopieerd worden in + RNA; klasse IV is zelf al mRNA.' },
                     { with: 'Class VI: retrovirus and reverse transcriptase', diff: 'Klasse V maakt RNA van RNA; klasse VI maakt DNA van RNA.' } ],
          exam: 'A negative-sense ssRNA (class V) virus must convert its genome into complementary positive-sense RNA, which serves as mRNA and as template for new genomes, before its genes can be translated.',
          page: '../chapter_3/3.03_rna_viruses_and_hiv.html'
        },
        {
          id: 'rdrp',
          name: 'RNA-dependent RNA polymerase',
          full: '',
          problem: 'Welk enzym maakt RNA op een RNA-mal, als de cel dat niet kan?',
          short: 'Virussen die een RNA-genoom als mal voor mRNA gebruiken, moeten RNA maken van RNA. De meeste cellen hebben daar geen enzym voor. Dus <b>codeert het virus zelf</b> een <b>RNA-dependent RNA polymerase</b>, en verpakt het mee in de capside, zodat het in de volgende cel meteen klaarligt.',
          vs: 'Hier: maakt RNA van een RNA-mal (klassen III, IV, V). <b>Reverse transcriptase</b>: maakt DNA van een RNA-mal (klasse VI).',
          story: '<p>Al de virussen die een RNA-genoom als mal gebruiken voor mRNA (klassen III en V, en klasse IV wanneer het zijn genoom kopieert) moeten <b>RNA → RNA synthesis</b> doen: RNA maken op een RNA-mal. Maar in de meeste cellen bestaat er geen enzym dat dat kan. Het RNA-polymerase van de cel leest alleen DNA.</p><p>Dus codeert het virus zelf zo\'n enzym: een <b>RNA-dependent RNA polymerase</b> (RNA-afhankelijk RNA-polymerase). Nadat de virale eiwitten gemaakt zijn, wordt dat enzym bij de <b>self-assembly</b> samen met het genoom in de capside verpakt. Zo heeft het virus het enzym meteen bij de hand in de volgende cel die het besmet, nog voor er ook maar één viraal eiwit gemaakt is.</p>',
          result: 'Het virus kan RNA van RNA kopiëren, met een eigen enzym dat mee in de capside reist.',
          confuse: [ { with: 'Class VI: retrovirus and reverse transcriptase', diff: 'RNA-dependent RNA polymerase maakt RNA van RNA (klassen III, IV, V); reverse transcriptase maakt DNA van RNA (klasse VI).' },
                     { with: 'Who copies the genome: host DNA polymerase vs viral RNA polymerase', diff: 'Dit is het virale enzym zelf; de algemene regel is dat DNA-virussen meestal het enzym van de gastheer gebruiken.' } ],
          exam: 'Many RNA viruses need a virally encoded RNA-dependent RNA polymerase, because a polymerase that copies RNA from an RNA template is absent from most cells; it is packaged with the genome in the capsid.',
          page: '../chapter_3/3.03_rna_viruses_and_hiv.html'
        }
      ]
    },
    {
      id: 'h7', n: 7, color: '#c2185b',
      q: 'Retroviruses and HIV (class VI): RNA copied into DNA that builds into the host',
      qNl: 'Retrovirussen en HIV (klasse VI): RNA wordt DNA en bouwt zich in het chromosoom in',
      nl: 'Retrovirussen maken met reverse transcriptase DNA van hun RNA. Dat DNA wordt voorgoed ingebouwd als provirus.',
      items: [
        {
          id: 'rt',
          name: 'Class VI: retrovirus and reverse transcriptase',
          full: 'RT = reverse transcriptase',
          problem: 'Hoe kan een RNA-virus zich in het DNA van een cel nestelen?',
          short: '<b>Retroviruses</b> (klasse VI) gaan achteruit: hun enzym <b>reverse transcriptase</b> gebruikt het <b>viral RNA</b> als mal om <b>DNA</b> te maken (RNA → DNA). Dat onderscheidt ze van alle andere virussen. Valkuilen: RT gebruikt geen RNA van de gastheer, maakt geen RNA van RNA, knipt geen DNA en maakt geen eiwit.',
          vs: 'Hier: maakt DNA van een RNA-mal (klasse VI). <b>RNA-dependent RNA polymerase</b>: maakt RNA van een RNA-mal (klassen III, IV, V).',
          story: '<p>Normaal stroomt informatie in één richting: DNA → RNA → eiwit, het <b>central dogma</b> (centrale dogma). DNA wordt overgeschreven naar RNA (<b>transcription</b>), RNA wordt vertaald naar eiwit (<b>translation</b>). De <b>retroviruses</b> (klasse VI) doen iets wat geen cel kan: ze gaan achteruit. Ze dragen een enzym, <b>reverse transcriptase</b> (RT), dat een RNA-mal overschrijft naar een DNA-kopie: RNA → DNA.</p><p>Die achterwaartse stap geeft de naam: <b>retro</b> betekent achteruit. De gastheercel heeft geen enzym dat DNA maakt op een RNA-mal, dus moet het virus het zelf meebrengen. Retrovirussen hebben de ingewikkeldste cyclus van alle RNA-virussen. Let op de examenval: RT gebruikt het <b>viral RNA</b> als mal (niet het RNA van de gastheer), het knipt geen DNA, maakt geen RNA van RNA en maakt geen eiwit.</p>',
          result: 'Het RNA-genoom wordt omgezet in DNA, dat daarna in een chromosoom kan worden ingebouwd.',
          confuse: [ { with: 'RNA-dependent RNA polymerase', diff: 'Reverse transcriptase maakt DNA van RNA; het RNA-dependent RNA polymerase maakt RNA van RNA.' },
                     { with: 'Class V (−ssRNA, negative-sense)', diff: 'Klasse V kopieert zijn RNA in complementair RNA; klasse VI kopieert zijn RNA in DNA.' } ],
          exam: 'Reverse transcriptase uses viral RNA as a template for DNA synthesis; retroviruses differ from other viruses because they can transcribe a DNA copy from an RNA template.',
          page: '../chapter_3/3.03_rna_viruses_and_hiv.html'
        },
        {
          id: 'hiv',
          name: 'HIV and AIDS',
          full: 'HIV = human immunodeficiency virus; AIDS = acquired immunodeficiency syndrome',
          problem: 'Wat zit er in een HIV-deeltje, en waarom is het zo gevaarlijk?',
          short: '<b>HIV</b> is het retrovirus dat <b>AIDS</b> veroorzaakt; het infecteert bepaalde <b>white blood cells</b> (afweercellen). Een HIV-deeltje heeft een <b>envelope</b>, en in de capside <b>two identical single-stranded RNA molecules</b> en <b>two molecules of reverse transcriptase</b>. Er zit geen DNA in het deeltje.',
          vs: 'Hier: het HIV-deeltje zelf bevat RNA (twee kopieën) en reverse transcriptase, geen DNA. <b>Provirus</b>: DNA, pas in de cel gemaakt en in een chromosoom ingebouwd.',
          story: '<p>Het medisch belangrijkste retrovirus is <b>HIV</b> (human immunodeficiency virus). Het veroorzaakt <b>AIDS</b> (acquired immunodeficiency syndrome): het afweersysteem valt uit, zodat andere infecties vrij spel krijgen. HIV infecteert namelijk bepaalde <b>immune cells</b> (afweercellen, witte bloedcellen), omdat alleen die de receptor dragen waarop het past.</p><p>Kijk binnen in één HIV-deeltje. Buiten zit een <b>envelope</b> met glycoproteïne-stekels, daarbinnen een capside. In die capside zitten <b>two identical molecules of single-stranded RNA</b> (twee identieke kopieën van het RNA-genoom) en <b>two molecules of reverse transcriptase</b>. Het enzym reist mee, omdat de gastheer het niet heeft. Belangrijk: in het deeltje zit RNA, geen DNA. DNA verschijnt pas in de besmette cel.</p>',
          result: 'HIV brengt twee RNA-genomen en twee reverse transcriptase-moleculen in afweercellen, en verzwakt zo het afweersysteem (AIDS).',
          confuse: [ { with: 'Provirus / integration', diff: 'Het HIV-deeltje bevat RNA; pas in de cel wordt daar DNA van gemaakt, dat als provirus wordt ingebouwd.' } ],
          exam: 'HIV, the retrovirus that causes AIDS, is an enveloped virus containing two identical single-stranded RNA molecules and two molecules of reverse transcriptase.',
          page: '../chapter_3/3.03_rna_viruses_and_hiv.html'
        },
        {
          id: 'hivcycle',
          name: 'HIV replicative cycle',
          full: '',
          problem: 'Welke stappen zet HIV van de eerste handdruk tot nieuwe virussen?',
          short: 'Volgorde: <b>fusion</b> (envelop versmelt met het membraan) → reverse transcriptase maakt viraal DNA in het <b>cytoplasm</b> → het DNA gaat de kern in en wordt ingebouwd als <b>provirus</b> → het <b>host RNA polymerase</b> schrijft het over → dat RNA is mRNA voor eiwitten én nieuw genoom → assemblage en <b>budding</b>.',
          vs: 'Hier: twee extra stappen: RNA → DNA (reverse transcription) en inbouwen in een chromosoom (provirus). <b>Replicative cycle</b>: de algemene cyclus, zonder die twee stappen.',
          story: '<p>Begin: een HIV-deeltje botst op een witte bloedcel met de juiste receptor. De glycoproteïnen binden de receptor, de envelop versmelt met het celmembraan (<b>fusion</b>), en de capside laat zijn inhoud vrij in het <b>cytoplasm</b> (het celvocht). Daar maakt reverse transcriptase viraal DNA, met het virale RNA als mal: <b>reverse transcription</b>. Het enzym maakt ook de tweede streng, dus het resultaat is dubbelstrengs DNA.</p><p>Dat nieuwe DNA gaat de <b>nucleus</b> (celkern) binnen en wordt ingebouwd in een chromosoom: <b>integration</b>, nu heet het een <b>provirus</b>. Vanaf dan doet de cel de rest met haar gewone machines: het <b>host RNA polymerase</b> schrijft het provirus over naar RNA, net als een eigen gen. Dat RNA heeft twee taken: het is <b>mRNA</b> voor de virale eiwitten (gemaakt door de ribosomen van de gastheer) én het <b>genome</b> van nieuwe virussen. Nieuwe capsides met twee RNA-genomen en reverse transcriptase zetten zich in elkaar en vertrekken via <b>budding</b>.</p>',
          result: 'Volgorde: binnenkomst → RT maakt DNA (cytoplasma) → DNA naar de kern → integratie als provirus → host RNA-polymerase → RNA als mRNA en genoom → assemblage en budding.',
          confuse: [ { with: 'Replicative cycle (commandeering the host)', diff: 'De HIV-cyclus heeft twee unieke stappen bovenop de algemene cyclus: RNA → DNA (reverse transcription) en integratie in een chromosoom.' } ],
          exam: 'In the HIV cycle, reverse transcriptase makes viral DNA from the RNA genome in the cytoplasm, the DNA integrates into a host chromosome as a provirus, host RNA polymerase transcribes it, and the RNA serves as mRNA and as new genomes before budding.',
          page: '../chapter_3/3.03_rna_viruses_and_hiv.html'
        },
        {
          id: 'provirus',
          name: 'Provirus / integration',
          full: '',
          problem: 'Waarom kan HIV wel behandeld, maar niet genezen worden?',
          short: 'Een <b>provirus</b> is viraal DNA dat <b>integrated</b> (ingebouwd) is in een chromosoom van de gastheer; dat doen alleen retrovirussen. Het verlaat het genoom nooit meer. Het <b>host-cell RNA polymerase</b> schrijft het over naar viraal RNA. Daarom kan HIV behandeld, maar niet genezen worden.',
          vs: 'Hier: viraal DNA, echt ingebouwd in een chromosoom van de gastheer, blijvend. <b>Herpes latency</b>: herpes-DNA blijft los als mini-chromosoom, niet ingebouwd.',
          story: '<p>Na de omzetting van RNA naar DNA gebeurt er iets wat geen ander virus doet. Het virale DNA wordt <b>integrated</b> (ingebouwd) in het DNA van een chromosoom van de gastheer. Dat ingebouwde virale DNA heet een <b>provirus</b>. Die stap is <b>unique to retroviruses</b> (uniek voor retrovirussen).</p><p>Het provirus verlaat het genoom van de gastheer nooit meer: het is een <b>permanent resident</b> (vaste bewoner) van de cel, en het wordt mee gekopieerd telkens de cel zich deelt. Omdat het nu "geschreven" is in dezelfde taal als de eigen genen, schrijft het RNA-polymerase van de gastheer het gewoon over. Medicijnen kunnen nieuwe rondes van de cyclus stoppen, bijvoorbeeld door reverse transcriptase te blokkeren, maar de ingebouwde kopieën blijven zitten. Daarom wordt HIV behandeld, maar niet genezen.</p>',
          result: 'Het virale DNA wordt een vast deel van het chromosoom en blijft levenslang in de cel.',
          confuse: [ { with: 'Herpesvirus and latency', diff: 'Het provirus zit ingebouwd in een chromosoom; latent herpes-DNA blijft als apart mini-chromosoom in de kern.' },
                     { with: 'HIV and AIDS', diff: 'Het HIV-deeltje (virion) bevat RNA; het provirus is het DNA dat in de gastheer is ingebouwd.' } ],
          exam: 'A provirus is the viral DNA copy of a retroviral genome integrated into a host chromosome; it never leaves the host genome and is transcribed by host RNA polymerase.',
          page: '../chapter_3/3.03_rna_viruses_and_hiv.html'
        }
      ]
    }
  ],
  practice: [
    { q: 'A particle of about 20 nm contains RNA in a protein shell, has no ribosomes and cannot reproduce outside a cell. What is it, and why is it not considered alive?', a: 'Virus (not a cell, not truly alive)', why: 'Geen ribosomen, geen stofwisseling en geen vermenigvuldiging zonder gastheercel: een virus zit in de grijze zone tussen leven en chemie.' },
    { q: 'A plant virus is a rigid rod made of more than 1000 copies of one protein wound in a spiral around its genome. What type of capsid does it have?', a: 'Helical capsid (tobacco mosaic virus)', why: 'Blokjes in een spiraal rond het genoom = helicaal; het voorbeeld uit de cursus is het tobacco mosaic virus.' },
    { q: 'A virus has a capsid of 252 identical proteins forming 20 triangular faces. What is this capsid shape called?', a: 'Icosahedral capsid (adenovirus)', why: 'Twintig driehoekige vlakken = icosaëder; het adenovirus is het cursusvoorbeeld.' },
    { q: 'An influenza particle is surrounded by a membrane containing host phospholipids and viral spike proteins. What is this layer called and where does it come from?', a: 'Envelope', why: 'De envelop is een stuk membraan van de gastheercel, met virale glycoproteïnen erin geplant.' },
    { q: 'Measles infects only humans, while West Nile virus infects mosquitoes, birds, horses and humans. Which concept explains the difference?', a: 'Host range (receptor "handshake")', why: 'Het gastheerbereik hangt af van welke soorten een receptor hebben die past op het oppervlakte-eiwit van het virus.' },
    { q: 'A cold virus infects only the cells lining your upper airways, and HIV only certain immune cells. What is this called?', a: 'Tissue / cell tropism', why: 'De voorkeur van een virus voor bepaalde weefsels of celtypes, omdat alleen die de juiste receptor dragen.' },
    { q: 'An enveloped virus binds a receptor and its membrane merges with the plasma membrane of the host cell. Which entry route is this?', a: 'Entry: injection, endocytosis, fusion', why: 'Fusie: de envelop smelt samen met het celmembraan en de capside komt binnen.' },
    { q: 'Which host component translates viral mRNA into viral proteins?', a: 'Replicative cycle (commandeering the host)', why: 'Een virus heeft geen ribosomen; de ribosomen, tRNA\'s, aminozuren en ATP van de gastheer maken de virale eiwitten.' },
    { q: 'Why can a DNA virus often use the host\'s enzymes to copy its genome, while an RNA virus must encode its own polymerase?', a: 'Who copies the genome: host DNA polymerase vs viral RNA polymerase', why: 'Cellen hebben DNA-polymerase, maar geen enzym dat RNA maakt op een RNA-mal.' },
    { q: 'New viral genomes and capsomeres have been made in a cell. What happens next, without any extra machinery?', a: 'Self-assembly', why: 'De onderdelen klikken vanzelf in elkaar tot nieuwe virusdeeltjes.' },
    { q: 'A virus leaves its host cell wrapped in a piece of plasma membrane, and the cell survives. What is this process called, and how does it differ from lysis?', a: 'Budding', why: 'Budding lijkt op exocytose en doodt de cel niet noodzakelijk; bij lyse barst de cel open.' },
    { q: 'A woman gets a cold sore every time she is under stress, years after her first infection. Where does the virus hide between outbreaks?', a: 'Herpesvirus and latency', why: 'Herpes-DNA blijft latent als mini-chromosomen in de kernen van bepaalde zenuwcellen; stress wekt het weer op.' },
    { q: 'Right after entry, the ribosomes of the host translate the single-stranded RNA genome of poliovirus into protein. Which class of virus is this?', a: 'Class IV (+ssRNA, positive-sense)', why: 'Een positive-sense genoom is zelf al mRNA en wordt meteen vertaald.' },
    { q: 'An influenza virus must first copy its single-stranded RNA genome into a complementary strand before any viral protein can be made. Which class is it?', a: 'Class V (−ssRNA, negative-sense)', why: 'Een negative-sense genoom moet eerst omgezet worden in positive-sense RNA, dat mRNA en mal voor nieuwe genomen is.' },
    { q: 'Why must a class V virus carry an enzyme inside its capsid when it enters a new cell?', a: 'RNA-dependent RNA polymerase', why: 'De cel heeft geen enzym voor RNA → RNA, en zonder dat enzym kan er geen mRNA en dus geen enkel viraal eiwit gemaakt worden.' },
    { q: 'What is the function of reverse transcriptase in retroviruses?', a: 'Class VI: retrovirus and reverse transcriptase', why: 'Reverse transcriptase gebruikt viraal RNA als mal om DNA te maken: RNA → DNA, de omgekeerde richting van het centrale dogma.' },
    { q: 'How do retroviruses, such as HIV, differ from other viruses?', a: 'Class VI: retrovirus and reverse transcriptase', why: 'Alleen retrovirussen kunnen een DNA-kopie maken van een RNA-mal (en die inbouwen); nucleïnezuur hebben en alleen in cellen vermenigvuldigen doen alle virussen.' },
    { q: 'According to the syllabus, what does one HIV particle carry inside its envelope and capsid?', a: 'HIV and AIDS', why: 'Twee identieke enkelstrengs RNA-moleculen en twee moleculen reverse transcriptase; geen DNA.' },
    { q: 'Put in order: integration, budding, reverse transcription, entry, transcription by host RNA polymerase, viral DNA enters the nucleus.', a: 'HIV replicative cycle', why: 'Binnenkomst → reverse transcription (cytoplasma) → DNA naar de kern → integratie → host RNA-polymerase schrijft over → assemblage en budding.' },
    { q: 'The integrated DNA copy of a retroviral genome is copied every time the cell divides and cannot be removed by drugs. What is it called?', a: 'Provirus / integration', why: 'Het provirus is viraal DNA ingebouwd in een chromosoom van de gastheer; het gaat nooit meer weg, daarom is HIV niet te genezen.' }
  ]
};

/* the story card that answers each practice question, in order */
(function (c) { window.VH.practice.forEach(function (p, i) { if (c[i]) p.card = c[i]; }); })(['virus','helical','icosahedral','envelope','hostrange','tropism','entry','cycle','polymerase','assembly','budding','herpes','class4','class5','rdrp','rt','rt','hiv','hivcycle','provirus']);
