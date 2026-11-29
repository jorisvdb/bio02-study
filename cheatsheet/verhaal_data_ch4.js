// Chapter 4 – story data for the "Verhalen" page (8 hangers of ch4_overview.html, S/P/A/F tricks).
// Sources: chapter_4/4.01–4.13 study pages, cheatsheet/cs4_techniques.html, cheatsheet/ch4_overview.html, quiz/data/off4a.js + off4b.js.
window.VH = {
  ch: 4,
  title: "Tools and techniques in molecular biology",
  big: "How do we grow, copy, read, find and change DNA, RNA and proteins?",
  bigNl: "Hoe kweken, kopiëren, lezen, vinden en veranderen we DNA, RNA en eiwitten?",
  intro: "<p>Hoofdstuk 4 is de gereedschapskist achter alles wat je in BIO01 en in hoofdstuk 1 tot 3 leerde. Het verhaal loopt als een dag in het labo: eerst heb je <b>materiaal</b> nodig (cellen, stamcellen, virussen), dan maak je er <b>meer</b> van (PCR, klonen), dan <b>meet en sorteer</b> je wat je hebt (licht, gels, massaspectrometrie), dan <b>lees</b> je de letters (sequencing), dan <b>zoek</b> je één stuk DNA, één RNA of één eiwit terug, en ten slotte <b>verander</b> je een gen om te zien wat het doet.</p><p>Bijna elke techniek gebruikt een van vier basistrucs: sorteren op grootte (S), een probe die aan zijn passende streng plakt (P), een antistof die één eiwit grijpt (A) en een label dat gloeit (F). De link met de andere hoofdstukken: met een karyotype en FISH vind je de trisomieën en translocaties van hoofdstuk 1, met exoomsequencing en knock-out muizen bestudeer je de kankergenen van hoofdstuk 2, en reverse transcriptase en virale vectoren komen rechtstreeks uit de virussen van hoofdstuk 3.</p>",
  resultLabel: "Wat zie je als resultaat",
  tricks: {
    S: { name: "Sorting by size", nl: "sorteren op grootte: in een gel lopen kleine stukjes het snelst (gels, Sanger, elke blot)" },
    P: { name: "Pairing (probe)", nl: "een kort, bekend stukje DNA of RNA plakt alleen aan zijn passende streng (A–T, G–C): PCR, FISH, chips, blots, CRISPR" },
    A: { name: "Antibody", nl: "een antistof: een eiwit van het afweersysteem dat precies één ander eiwit vastgrijpt (Western, ELISA, flowcytometrie)" },
    F: { name: "Fluorescence", nl: "een label dat in een kleur gloeit als er licht op schijnt (GFP, FISH, qRT-PCR, Illumina)" }
  },
  hangers: [
    // ───────────────────────────── 1 MATERIAL ─────────────────────────────
    {
      id: "h1", n: 1, color: "#2f6fbf",
      q: "Material: where do the experiments happen?",
      qNl: "Materiaal: in welk organisme of in welke cellen werk je?",
      nl: "Voor elke techniek heb je eerst iets nodig om op te werken: een makkelijk modelorganisme, cellen in een schaaltje, stamcellen of gekweekte virussen. Alles in deze bak gaat over: hoe krijg je veel, gelijk, betrouwbaar materiaal?",
      items: [
        {
          id: "invitro",
          name: "In vivo vs in vitro",
          full: "",
          problem: "Ik wil weten welke moleculen minimaal nodig zijn voor een proces, en precies meten.",
          story: "<p>Je bent onderzoeker en je wil weten hoe een cel mRNA maakt. In een levende cel gebeurt dat tussen duizenden andere processen: dat heet <b>in vivo</b> (Latijn: in het levende). Daar kun je moeilijk iets precies meten. Dus haal je de onderdelen uit de cel, maakt ze schoon (<b>purified components</b>, gezuiverde onderdelen) en mengt ze in een proefbuis: dat heet <b>in vitro</b> (Latijn: in glas). Als je RNA-polymerase, DNA en nucleotiden mengt en er komt mRNA uit, dan weet je de <b>minimal requirements</b>: de kleinste set moleculen die genoeg is. In vitro is ideaal om precies te meten en de hoofdrolspelers te vinden. Maar een buisje is geen cel: wat in vitro lukt, moet je nog in vivo controleren.</p>",
          trick: [],
          result: "Je kent de kleinste set moleculen die een proces laat werken, met precieze metingen; de echte cel test je daarna in vivo.",
          confuse: [ { with: "Model organisms", diff: "In vitro gaat over waar je werkt (buisje vs levend); een modelorganisme is welk levend wezen je kiest voor in-vivowerk." } ],
          exam: "In vitro experiments use purified components in a test tube to find the minimal requirements of a process, whereas in vivo experiments take place in a living cell or organism.",
          page: "../chapter_4/4.01_model_organisms_and_cell_culture.html"
        },
        {
          id: "model",
          name: "Model organisms",
          full: "",
          problem: "Ik wil iets leren over de mens, maar experimenten op mensen kan of mag ik niet doen.",
          story: "<p>Er bestaan miljoenen soorten, maar bijna al het onderzoek gebeurt op een paar tientallen: de <b>model organisms</b> (modelorganismen). Waarom werkt dat? Omdat veel moleculaire processen <b>conserved</b> zijn: door de evolutie bijna onveranderd gebleven. Jacques Monod zei het zo: <i>what is true for E. coli is true for the elephant</i>. Een goed model is makkelijk te voeden, heeft een korte <b>generation time</b> (tijd tussen twee generaties), is klein, kan jaren bewaard worden, laat toe mutanten te maken en heeft een gesequenced genoom met databanken. Je kiest volgens je vraag: de bacterie <b>E. coli</b> voor replicatie, transcriptie en translatie, gist (<b>Saccharomyces cerevisiae</b>) voor de celkern, de worm <b>C. elegans</b> en de fruitvlieg <b>Drosophila</b> voor de ontwikkeling van een dier, de plant <b>Arabidopsis</b> voor planten, en de muis voor alles wat typisch is voor zoogdieren. Let op: de schrijfwijze van gen-namen (<b>nomenclature</b>) verschilt per organisme.</p>",
          trick: [],
          result: "Een antwoord gevonden in een makkelijk organisme dat je mag overdragen op de mens, omdat het proces geconserveerd is.",
          confuse: [ { with: "Primary cells vs cell lines", diff: "Een modelorganisme is een hele soort (gist, muis); een cellijn is één soort cellen die eindeloos deelt in een fles." } ],
          exam: "Model organisms are useful because many fundamental molecular processes are evolutionarily conserved, and they are easy to grow and to manipulate genetically.",
          page: "../chapter_4/4.01_model_organisms_and_cell_culture.html"
        },
        {
          id: "culture",
          name: "Liquid culture and agar plates (colony)",
          full: "",
          problem: "Ik heb heel veel identieke cellen nodig, en ik wil cellen kunnen tellen en uit elkaar houden.",
          story: "<p>Biochemie werkt het best met een <b>homogeneous population</b>: cellen die allemaal hetzelfde zijn. Eencellige organismen zoals E. coli en gist kweek je op twee manieren. In een <b>liquid culture</b> (vloeibaar medium) zit een gebufferde voedingsoplossing; als de cellen delen, wordt ze <b>turbid</b> (troebel), ongeveer 10⁸ gistcellen per milliliter. Op een <b>agar plate</b> zit dezelfde voeding met <b>agar</b> erbij: een suiker uit zeewier die warm vloeibaar is en koud een gel wordt, zoals pudding. Je strijkt de cellen heel dun uit, zodat ze ver uit elkaar liggen. Elke cel deelt ter plaatse en zijn miljoenen nakomelingen vormen een zichtbaar stipje: een <b>colony</b> (kolonie). Eén kolonie is dus het nageslacht van één cel: een <b>clone</b>, genetisch identiek. Voordeel van kweken: je stuurt zuurstof, temperatuur en voeding zelf. Nadeel: veel organismen zijn niet kweekbaar; die kennen we alleen via hun genoomsequentie (metagenomics).</p>",
          trick: [],
          result: "Een troebele vloeistof vol cellen, of een plaat met losse kolonies: één kolonie = één cel = één kloon.",
          confuse: [ { with: "Virus culture and plaque assay", diff: "Een kolonie is een hoopje levende cellen uit één cel; een plaque is een gat van dode cellen door één virusdeeltje." } ],
          exam: "Each colony on an agar plate usually originates from one cell, so it is a clone of genetically identical cells.",
          page: "../chapter_4/4.01_model_organisms_and_cell_culture.html"
        },
        {
          id: "primary",
          name: "Primary cells vs cell lines",
          full: "",
          problem: "Ik wil menselijke of dierlijke cellen kweken, maar ze stoppen na een tijd met delen.",
          story: "<p>Je neemt een stukje weefsel, maakt de cellen los van elkaar en zet ze in een plastic fles met roze medium (de kleur is een pH-indicator). Deze verse cellen heten <b>primary cells</b> (primaire cellen). Ze hechten aan de bodem en delen, maar ze stoppen om twee redenen. Eén: <b>contact inhibition</b> (contactinhibitie): als cellen elkaar raken, stopt hun celcyclus, dus je krijgt één laagje, een <b>monolayer</b>. Twee: na een beperkt aantal delingen zijn hun <b>telomeres</b> (de uiteinden van de chromosomen) te kort geworden, en de cel gaat in <b>senescence</b> (definitieve deelstop), omdat gewone lichaamscellen geen <b>telomerase</b> maken. De oplossing is een <b>cell line</b> (cellijn): cellen die eindeloos delen. Meestal komen ze uit een tumor, maken ze telomerase en missen ze de normale remmen; je kunt cellen ook onsterfelijk maken met een kankerverwekkend virus. Drie waarschuwingen: cellijnen verschillen van echt weefsel, krijgen nieuwe mutaties tijdens het kweken, en worden soms verwisseld tussen labo's.</p>",
          trick: [],
          result: "Primaire cellen: één laagje en dan stop. Een cellijn: blijft eindeloos groeien, maar is niet meer helemaal normaal.",
          confuse: [ { with: "ES cells (totipotent vs pluripotent)", diff: "Een cellijn deelt eindeloos door kankerachtige veranderingen; een stamcel deelt eindeloos van nature én kan andere celtypes worden." } ],
          exam: "Primary cells stop dividing because of contact inhibition and telomere shortening leading to senescence, whereas cell lines, usually derived from tumours, express telomerase and divide indefinitely.",
          page: "../chapter_4/4.01_model_organisms_and_cell_culture.html"
        },
        {
          id: "es",
          name: "ES cells (totipotent vs pluripotent)",
          full: "Embryonic stem cells",
          problem: "Ik wil cellen die elk celtype kunnen worden, om verloren cellen bij een patiënt te vervangen.",
          story: "<p>Een <b>stem cell</b> (stamcel) heeft twee eigenschappen: hij deelt onbeperkt, en hij deelt <b>asymmetric</b> (ongelijk): één dochter blijft stamcel (<b>self-renewal</b>, zelfvernieuwing), de andere <b>differentiates</b> (specialiseert zich). De syllabus gebruikt twee woorden die je op het examen moet kunnen invullen: <b>totipotent</b> = kan elk celtype worden (de <b>embryonic stem cells</b>, ES-cellen, uit een vroeg embryo), en <b>pluripotent</b> = kan een beperkte set celtypes worden (de meeste volwassen stamcellen). Het bewijs dat iets een stamcel is: implanteer hem in een proefdier en kijk of hij alle celtypes maakt. Met <b>growth factors</b> (signaaleiwitten) kun je ES-cellen sturen: meer dan 99 % wordt bijvoorbeeld <b>neurons</b> (zenuwcellen), een hoop voor de ziekte van Parkinson. Het gevaar: als niet 100 % differentieert, groeien de overblijvers verder en kunnen ze een tumor geven; ES-cellen in een muis geven een <b>teratoma</b>, een klomp met een mengsel van weefsels (haar, tanden, spier).</p>",
          trick: [],
          result: "Een cel die alles kan worden: veelbelovend voor therapie, maar met tumorrisico (teratoom) als er ongedifferentieerde cellen overblijven.",
          confuse: [ { with: "iPS cells", diff: "ES-cellen komen uit een embryo; iPS-cellen maak je uit een gewone huidcel met vier transcriptiefactoren (geen embryo nodig)." }, { with: "Hematopoietic stem cells / bone marrow transplant", diff: "ES-cellen zijn totipotent (alles); bloedstamcellen zijn volwassen stamcellen die alleen bloedcellen maken." } ],
          exam: "Totipotent cells such as ES cells can give rise to any type of cell, whereas pluripotent cells give rise to a subset of cell types.",
          page: "../chapter_4/4.02_stem_cells_and_virus_culture.html"
        },
        {
          id: "hsc",
          name: "Hematopoietic stem cells / bone marrow transplant",
          full: "",
          problem: "Bloedcellen leven maar kort; hoe wordt het bloed elke dag vernieuwd, en hoe herstel je dat bij een zieke?",
          story: "<p>Sommige bloedcellen leven maar één dag, dus je lichaam moet elke dag nieuw bloed maken: dat heet <b>hematopoiesis</b> (bloedaanmaak). Dat doen de <b>hematopoietic stem cells</b> (bloedstamcellen) in het <b>bone marrow</b> (beenmerg, het zachte binnenste van botten). Ze vernieuwen zichzelf en maken <b>progenitor cells</b> (voorlopercellen) die uitgroeien tot rode bloedcellen (zuurstof), bloedplaatjes (stolling) en witte bloedcellen (afweer). Die stamboom is de best begrepen hiërarchie van stamceldifferentiatie. Bij een <b>bone marrow transplant</b> haal je zulke stamcellen uit het beenmerg van een donor en geef je ze aan een patiënt met een zieke bloedaanmaak (bloedziekte, kanker). In de patiënt doen ze wat ze altijd doen: zichzelf vernieuwen en het hele bloedsysteem heropbouwen. Dat is meteen het principe van de stamceltest: implanteer de cel en kijk of hij alle celtypes terugmaakt.</p>",
          trick: [],
          result: "Een patiënt die na de transplantatie weer al zijn bloedcellen zelf aanmaakt.",
          confuse: [ { with: "ES cells (totipotent vs pluripotent)", diff: "Bloedstamcellen zijn volwassen stamcellen (pluripotent: alleen bloedcellen); ES-cellen zijn totipotent." } ],
          exam: "Hematopoietic stem cells in the bone marrow self-renew and produce progenitors that differentiate into all blood cell types, which is the basis of a bone marrow transplant.",
          page: "../chapter_4/4.02_stem_cells_and_virus_culture.html"
        },
        {
          id: "ips",
          name: "iPS cells",
          full: "Induced pluripotent stem cells",
          problem: "Ik wil stamcellen voor een patiënt zonder embryo's te gebruiken en zonder afstoting.",
          story: "<p>ES-cellen hebben twee problemen: je hebt menselijke embryo's nodig (ethisch moeilijk) en de cellen zijn lichaamsvreemd voor de patiënt. Onderzoekers ontdekten een omweg. Ze stopten vier specifieke <b>transcription factors</b> (eiwitten die genen aan- of uitzetten) in volledig gedifferentieerde huidcellen. Die factoren zetten de genen weer aan die normaal actief zijn in een vroeg embryo, en de huidcel wordt <b>reprogrammed</b>: hij wordt terug een stamcel. Dat zijn <b>induced pluripotent stem cells</b>, iPS-cellen (induced = opgewekt). Een huidcel is een <b>somatic cell</b> (lichaamscel, geen eicel of zaadcel), dus de quizdefinitie is: <i>converting differentiated somatic cells to a pluripotent state</i>. De vier factoren worden binnengebracht met <b>viral vectors</b> (virussen als pakjesdienst voor genen). Twee grote voordelen: de cellen komen van de patiënt zelf, een <b>autologous</b> transplantatie met weinig kans op afstoting, en er zijn geen embryo's nodig.</p>",
          trick: [],
          result: "Stamcellen uit de eigen huid van de patiënt, die zich gedragen zoals ES-cellen.",
          confuse: [ { with: "ES cells (totipotent vs pluripotent)", diff: "iPS: herprogrammeerde huidcel, eigen cellen, geen embryo; ES: uit een vroeg embryo." } ],
          exam: "iPS cells are produced by converting differentiated somatic cells, such as skin cells, to a pluripotent state with four transcription factors delivered by viral vectors.",
          page: "../chapter_4/4.02_stem_cells_and_virus_culture.html"
        },
        {
          id: "plaque",
          name: "Virus culture and plaque assay",
          full: "",
          problem: "Ik wil virussen kweken en tellen hoeveel levende virusdeeltjes er in een staal zitten.",
          story: "<p>Een virus is een pakketje genen in een eiwitmantel, zonder eigen machinerie: het kan zich alleen vermenigvuldigen in een levende gastheercel (hoofdstuk 3). Je kweekt een virus dus in gekweekte cellen van het juiste type; het poliovaccin werd pas mogelijk toen men poliovirus in menselijke cellen kon kweken. Oogsten doe je door de cellen open te breken met <b>detergents</b> (zeepachtige stoffen), of je wacht bij <b>lytic viruses</b> tot de cellen zelf barsten. Tellen gebeurt met de <b>plaque assay</b>. Je laat een aaneengesloten laag cellen groeien op een plaat, een gazon. Je voegt het staal toe. Elk levend virusdeeltje infecteert één cel, maakt kopieën, de cel barst, de buren worden besmet, en zo ontstaat een groeiende kring dode cellen. Na kleuring zijn de levende cellen paars en de dode kringen helder: elke heldere kring is een <b>plaque</b>. Het aantal plaques = het aantal levende virussen; het virus uit één plaque is een zuivere stam.</p>",
          trick: [],
          result: "Een paars gekleurde laag cellen met heldere gaatjes; elk gaatje telt voor één levend virusdeeltje.",
          confuse: [ { with: "Liquid culture and agar plates (colony)", diff: "Kolonie = hoopje cellen uit één cel; plaque = gat in een cellaag door één virus." } ],
          exam: "Viruses lack the machinery for independent replication and must be grown in living host cells; in a plaque assay each live virus particle forms one countable plaque.",
          page: "../chapter_4/4.02_stem_cells_and_virus_culture.html"
        }
      ]
    },
    // ───────────────────────────── 2 COPY DNA ─────────────────────────────
    {
      id: "h2", n: 2, color: "#1f8a70",
      q: "Copy DNA: how do I make more of one piece?",
      qNl: "DNA kopiëren: hoe maak ik veel van één stuk?",
      nl: "Een cel geeft je te weinig DNA om mee te werken. Hier zitten de twee manieren om veel kopieën te maken: snel in een buisje (PCR) of traag maar blijvend in bacteriën (klonen), plus de enzymen die je daarvoor nodig hebt.",
      items: [
        {
          id: "pcr",
          name: "PCR",
          full: "Polymerase chain reaction",
          problem: "Ik heb maar een paar moleculen DNA (oud bot, één cel, een virus) en ik wil miljoenen kopieën van één gekozen stuk.",
          story: "<p>Stel: je vindt een stukje dodohuid van 400 jaar oud. Er zit amper DNA in, te weinig om te zien of te lezen. Met de <b>polymerase chain reaction</b> (PCR) maak je in een paar uur miljoenen kopieën van precies het stuk dat je wil. Je kiest de grenzen met twee <b>primers</b>: korte, synthetische stukjes enkelstrengs DNA (ongeveer 20 letters), elk passend op het 3′-uiteinde van één streng. In één buisje doe je het <b>template</b> (het DNA om te kopiëren), de twee primers, de vier <b>dNTPs</b> (de bouwstenen A, C, G, T) en een hittebestendige DNA-polymerase, <b>Taq polymerase</b> uit de heetwaterbacterie Thermus aquaticus. Een <b>thermocycler</b> draait dan cycli van drie temperaturen: <b>denaturation</b> (94–98 °C, de twee strengen gaan los), <b>annealing</b> (50–65 °C, de primers plakken op hun plek) en <b>extension</b> (72 °C, de polymerase bouwt de nieuwe streng). Elke cyclus verdubbelt het aantal kopieën: na 5 cycli 32, na 20 cycli meer dan een miljoen. Valkuilen: een primer die ergens anders half past kopieert het verkeerde stuk, een fout in een vroege cyclus wordt mee vermenigvuldigd, en stukken langer dan 4000–5000 bp zijn moeilijk.</p>",
          trick: ["P"],
          result: "Een buisje met miljoenen identieke kopieën van het stuk tussen de twee primers (bv. één band op een gel).",
          confuse: [ { with: "Cloning by ligation (transformation and selection)", diff: "PCR kopieert in een buisje, snel, maar je moet de uiteinden kennen; klonen kopieert in levende bacteriën, traag, maar blijvend en zonder voorkennis." }, { with: "Reverse transcription (cDNA)", diff: "PCR werkt alleen op DNA; voor RNA heb je eerst reverse transcriptase nodig." } ],
          exam: "PCR amplifies a defined DNA region from tiny amounts using a DNA template, two primers, dNTPs and a thermostable DNA polymerase in repeated cycles of denaturation, annealing and extension.",
          page: "../chapter_4/4.03_pcr_and_cdna.html"
        },
        {
          id: "rt",
          name: "Reverse transcription (cDNA)",
          full: "Reverse transcriptase → complementary DNA",
          problem: "Ik wil RNA kopiëren of lezen, maar PCR en sequencers werken alleen met DNA.",
          story: "<p>Je wil weten welke mRNA's een cel aan het maken is. Maar DNA-polymerase kopieert alleen DNA. De oplossing komt uit de virussen van hoofdstuk 3: <b>reverse transcriptase</b>, het enzym dat retrovirussen zoals HIV gebruiken om hun RNA naar DNA te kopiëren (omgekeerde richting, vandaar <b>reverse</b>). Het enzym leest elk mRNA en bouwt er een passende DNA-streng tegenover: <b>complementary DNA</b>, cDNA. Eerst heb je een RNA–DNA-hybride. Dan breekt een enzym het RNA af, en een gewone DNA-polymerase maakt de tweede DNA-streng. Nu heb je dubbelstrengs cDNA, en daarop kan PCR gewoon draaien (samen: RT-PCR). Belangrijk: het mRNA was al <b>spliced</b> (de introns waren eruit geknipt), dus cDNA heeft <b>no introns</b>. Daardoor kan een bacterie, die niet kan splicen, uit een menselijk cDNA toch het juiste eiwit maken. En cDNA weerspiegelt welke genen de cel gebruikte.</p>",
          trick: [],
          result: "Dubbelstrengs DNA met dezelfde sequentie als het mRNA, zonder introns, klaar voor PCR, een cDNA-bibliotheek of sequencing.",
          confuse: [ { with: "PCR", diff: "Reverse transcriptase maakt DNA op een RNA-template; DNA-polymerase in PCR verlengt primers op een DNA-template." }, { with: "DNA ligase", diff: "Reverse transcriptase bouwt DNA vanaf RNA; ligase plakt alleen twee DNA-uiteinden aan elkaar." } ],
          exam: "Reverse transcriptase synthesizes DNA using an RNA template, producing cDNA from mRNA; this cDNA lacks introns and can then be amplified by PCR.",
          page: "../chapter_4/4.03_pcr_and_cdna.html"
        },
        {
          id: "vector",
          name: "Plasmid vector",
          full: "",
          problem: "Ik wil een stuk DNA in een bacterie laten meekopiëren, maar los DNA wordt niet gekopieerd.",
          story: "<p>Een stuk DNA dat je in een bacterie stopt, wordt niet vanzelf meegekopieerd. Je hebt een drager nodig: een <b>vector</b>. Meestal is dat een <b>plasmid</b>, een klein rond DNA-molecuul dat in bacteriën los van het chromosoom leeft (soms een virus). Een goede plasmidevector, zoals de klassieke <b>pBR322</b>, heeft drie onderdelen. Een <b>origin of replication</b>: de startplaats waar de bacterie het plasmide begint te kopiëren. Een <b>selectable marker</b>: meestal een antibioticumresistentiegen (pBR322 heeft er twee: ampicilline en tetracycline), zodat alleen bacteriën met het plasmide overleven. En <b>unique restriction sites</b>: plekken waar één restrictie-enzym het plasmide precies één keer opent, zodat je er je stuk DNA (de <b>insert</b>) in kunt zetten. Vector + insert samen heet <b>recombinant DNA</b>. Een gewoon plasmide draagt tot ongeveer 15 kb; een <b>BAC</b> (bacterial artificial chromosome) honderden kb.</p>",
          trick: [],
          result: "Een rond plasmide met jouw insert erin, dat de bacterie bij elke deling mee kopieert.",
          confuse: [ { with: "Genomic and cDNA library", diff: "Een vector is één drager; een bibliotheek is duizenden vectoren, elk met een ander fragment." } ],
          exam: "A plasmid vector carries a DNA insert that can be propagated in a host cell; it needs an origin of replication, a selectable marker and unique restriction sites.",
          page: "../chapter_4/4.04_cloning_and_restriction_enzymes.html"
        },
        {
          id: "restriction",
          name: "Restriction enzyme (restriction endonuclease)",
          full: "",
          problem: "Ik wil DNA op een precieze, voorspelbare plek knippen.",
          story: "<p>Bacteriën verdedigen zich tegen vreemd DNA, bijvoorbeeld van een virus, met <b>restriction enzymes</b> (restrictie-enzymen): eiwitten die het vreemde DNA in stukken hakken. Hun volledige naam is <b>restriction endonuclease</b>: een <b>nuclease</b> knipt nucleïnezuren, <b>endo</b> betekent dat het binnenin de molecule knipt. Elk enzym herkent één korte sequentie van 4 tot 8 bp, de <b>restriction site</b> of <b>recognition site</b>. Die is <b>palindromic</b>: op beide strengen, telkens 5′→3′ gelezen, staat hetzelfde. Het klassieke voorbeeld is <b>EcoRI</b>: het herkent GAATTC en knipt op beide strengen na de G. Omdat de twee strengen een beetje verschoven geknipt worden, blijft aan elk uiteinde een kort enkelstrengs staartje over: een <b>overhang</b> of <b>sticky end</b> (AATT), dat weer kan paren met elk ander EcoRI-uiteinde. Andere enzymen knippen recht door en maken <b>blunt ends</b>. Er bestaan honderden zulke enzymen. Ze dienen ook voor diagnostiek: een mutatie die een knipplaats maakt of vernietigt, verandert het bandenpatroon.</p>",
          trick: [],
          result: "DNA-stukken met voorspelbare uiteinden, vaak plakkerige overhangen die weer met elkaar kunnen paren.",
          confuse: [ { with: "DNA ligase", diff: "Een restrictie-enzym knipt (en maakt sticky ends); ligase plakt. Examenvraag 11 verwisselt ze." } ],
          exam: "Restriction endonucleases cut double-stranded DNA at specific palindromic recognition sites, for example EcoRI at GAATTC, often leaving sticky ends.",
          page: "../chapter_4/4.04_cloning_and_restriction_enzymes.html"
        },
        {
          id: "ligase",
          name: "DNA ligase",
          full: "",
          problem: "Twee stukken DNA kleven met hun sticky ends tegen elkaar, maar de ruggengraat is nog niet dicht.",
          story: "<p>Na het knippen leg je je insert en je geopende vector samen. Hun passende overhangen paren (<b>anneal</b>), en zo hangt de insert op zijn plaats. Maar de suiker-fosfaatruggengraat heeft nog gaatjes, <b>nicks</b>: het is nog geen echt doorlopend molecuul. Daar komt <b>DNA ligase</b>: de lijm van het klonen. Het maakt een covalente <b>phosphodiester bond</b> (fosfodiësterbinding) tussen het 3′- en het 5′-uiteinde, dezelfde suiker-fosfaatbinding die DNA-polymerase maakt bij elke nieuwe nucleotide. Je kent het enzym uit BIO01: daar plakt het de Okazaki-fragmenten aan elkaar. Resultaat: één gesloten, rond recombinant plasmide. Onthoud: ligase knipt nooit, en ligase is niet nodig in PCR, want daar wordt niets aan elkaar geplakt.</p>",
          trick: [],
          result: "Eén doorlopend, gesloten recombinant DNA-molecuul.",
          confuse: [ { with: "Restriction enzyme (restriction endonuclease)", diff: "Ligase plakt; het restrictie-enzym knipt." }, { with: "PCR", diff: "PCR heeft polymerase nodig, geen ligase: de streng wordt letter per letter gebouwd." } ],
          exam: "DNA ligase seals the sugar-phosphate backbone by forming phosphodiester bonds between annealed DNA fragments; it joins DNA and never cuts it.",
          page: "../chapter_4/4.04_cloning_and_restriction_enzymes.html"
        },
        {
          id: "cloning",
          name: "Cloning by ligation (transformation and selection)",
          full: "",
          problem: "Ik wil een gen voor altijd bewaren, vermeerderen en kunnen gebruiken (eiwit maken, veranderen).",
          story: "<p><b>DNA cloning</b> betekent een stuk DNA isoleren en het laten vermeerderen door cellen. De zes stappen: eerst maak je de insert, meestal met PCR met primers die de knipplaats al aan hun uiteinden dragen. (1) Knip de insert met een restrictie-enzym. (2) Knip de vector met hetzelfde enzym, zodat de overhangen passen. (3) <b>Anneal</b>: meng, de sticky ends paren. (4) <b>Ligate</b>: DNA ligase sluit de ruggengraat. (5) <b>Transformation</b>: breng het plasmide in bacteriën. Bacteriën nemen niet vanzelf DNA op; je maakt ze eerst <b>competent</b> met zouten of een elektrisch veld. (6) <b>Selection</b>: strijk ze uit op een plaat met antibioticum; alleen cellen met het plasmide, en dus met het resistentiegen, overleven. Elke kolonie is een kloon met jouw plasmide. Een gekloneerd gen kun je daarna gebruiken: een <b>complementation test</b>, het aan <b>GFP</b> of een tag hangen, of achter een sterke promotor zetten voor veel eiwit. Een alternatief voor ligatie is <b>recombination</b> op basis van homologie.</p>",
          trick: [],
          result: "Kolonies op een antibioticumplaat; elke kolonie draagt en kopieert het recombinant plasmide.",
          confuse: [ { with: "PCR", diff: "Klonen: traag (dagen), in levende cellen, bijna foutloos en blijvend; PCR: snel (uren), in een buisje, verbruiksproduct." } ],
          exam: "Cloning by ligation: cut insert and vector with the same restriction enzyme, anneal the sticky ends, join them with DNA ligase, transform competent bacteria and select on an antibiotic plate.",
          page: "../chapter_4/4.04_cloning_and_restriction_enzymes.html"
        },
        {
          id: "library",
          name: "Genomic and cDNA library",
          full: "",
          problem: "Ik heb een mutant met een vreemd gedrag, maar ik weet niet welk gen kapot is, dus ik kan geen primers maken.",
          story: "<p>Een <b>library</b> (bibliotheek) is een verzameling van duizenden klonen, elk met een ander stukje DNA, zoals boeken die samen een heel onderwerp dekken. Voor een <b>genomic library</b> breek je het hele genoom in stukken (door <b>shearing</b>, scheuren, of met een restrictie-enzym) en zet je elk stuk in een eigen plasmide: alles zit erin, ook introns en het DNA tussen de genen. Voor een <b>cDNA library</b> kopieer je alle mRNA's van één weefsel met reverse transcriptase naar cDNA: alleen de genen die aan stonden, zonder introns, en dus één bibliotheek per weefsel of per toestand. Hoe vind je zo een onbekend gen? Je hebt een mutante giststam. Je transformeert hem met een genomische bibliotheek van normale gist, zodat elke cel één plasmide met één willekeurig stuk normaal DNA krijgt. Je zoekt de cellen waarin het gedrag weer normaal is: hun plasmide moet een goede kopie van het kapotte gen dragen. Dat herstellen heet <b>complementation</b>. Je leest de insert van dat plasmide: dat is je gen.</p>",
          trick: [],
          result: "Een verzameling klonen die samen een genoom (genomisch) of alle actieve genen van een weefsel (cDNA) bevat; met complementatie vis je er een gen uit.",
          confuse: [ { with: "Plasmid vector", diff: "Een vector is één drager; een bibliotheek is een hele verzameling klonen." }, { with: "Forward genetics (random mutagenesis)", diff: "De bibliotheek is het gereedschap; forward genetics is de strategie (van fenotype naar gen) die het gebruikt." } ],
          exam: "A genomic library contains fragments of the whole genome including introns, whereas a cDNA library is made from reverse-transcribed mRNA and represents only expressed sequences without introns.",
          page: "../chapter_4/4.05_libraries_and_genome_manipulation.html"
        }
      ]
    },
    // ───────────────────────────── 3 MEASURE & SORT ─────────────────────────────
    {
      id: "h3", n: 3, color: "#6b6b6b",
      q: "Measure & sort: how much is there, how big, what is it?",
      qNl: "Meten en sorteren: hoeveel zit erin, hoe groot is het, wat is het?",
      nl: "Je hebt een buisje: zit er DNA of eiwit in, hoeveel, en is het zuiver? Daarna sorteer je de moleculen op grootte in een gel, en weeg je ze om te weten wat ze zijn.",
      items: [
        {
          id: "absorbance",
          name: "Absorbance, spectrophotometer and Beer–Lambert law",
          full: "",
          problem: "Ik wil weten hoeveel DNA of eiwit er in mijn buisje zit, zonder het te verbruiken.",
          story: "<p>Biologische moleculen nemen licht op, maar alleen bij bepaalde golflengtes: hun <b>absorption spectrum</b> met pieken is een soort handtekening. DNA en RNA hebben hun piek bij 260 nm (UV-licht), door de basen. Eiwitten hebben een piek bij 280 nm, door de <b>aromatic amino acids</b> tryptofaan, tyrosine en fenylalanine. Je meet dat in een <b>spectrophotometer</b>: het staal zit in een doorzichtig bakje, de <b>cuvette</b>, er gaat een lichtstraal door, en het toestel vergelijkt het licht dat eruit komt (I) met het licht door alleen buffer (I₀). Hoe minder licht eruit komt, hoe meer het staal absorbeerde. De enige formule van het hoofdstuk is de <b>Beer–Lambert law</b>: A = ε · l · c. A is de <b>absorbance</b>, ε (epsilon) de <b>extinction coefficient</b> (een constante per soort molecuul), l de weglengte door het bakje (meestal 1 cm) en c de concentratie. Ken je ε, dan geeft één meting je c = A / (ε · l). Een molecuul dat zichtbaar licht absorbeert heeft een kleur: zijn <b>chromophore</b>, zoals heem dat bloed rood maakt.</p>",
          trick: [],
          result: "Een getal (de absorbantie) waaruit je de concentratie berekent.",
          confuse: [ { with: "Mass spectrometry (MALDI, ESI, MS/MS)", diff: "Een spectrofotometer meet hoeveel licht een staal opneemt (hoeveel); een massaspectrometer meet de massa/lading van ionen (wat)." }, { with: "A260/A280 purity ratio", diff: "Beer–Lambert geeft de hoeveelheid; de A260/A280-verhouding zegt of het DNA zuiver is." } ],
          exam: "A spectrophotometer measures light absorbance at a selected wavelength; by the Beer–Lambert law (A = ε·l·c) the absorbance is proportional to concentration.",
          page: "../chapter_4/4.07_detecting_molecules.html"
        },
        {
          id: "purity",
          name: "A260/A280 purity ratio",
          full: "",
          problem: "Ik wil controleren of mijn DNA-staal zuiver is voor ik er een PCR of sequencing mee doe.",
          story: "<p>Voor DNA ken je de constante ε vaak niet, dus het labo gebruikt vuistregels. Een absorbantie van 1,0 bij 260 nm komt overeen met ongeveer 50 µg/ml dubbelstrengs DNA, of 40 µg/ml RNA. Een absorbantie van 1,0 bij 280 nm komt overeen met ongeveer 1 mg/ml eiwit. Om de zuiverheid te checken, meet je bij twee golflengtes en deel je: <b>A260/A280</b>. Zuiver DNA geeft ongeveer 2, een zuiver eiwit ongeveer 0,6. Zit er eiwit in je DNA-staal, dan absorbeert dat eiwit extra bij 280 nm, en zakt de verhouding onder 2. Zo zie je in één meting of je DNA vervuild is. Elk DNA-staal wordt zo gecontroleerd voor sequencing of PCR.</p>",
          trick: [],
          result: "Een verhouding: ongeveer 2 = zuiver DNA; duidelijk lager = eiwit in je staal.",
          confuse: [ { with: "Absorbance, spectrophotometer and Beer–Lambert law", diff: "De verhouding meet zuiverheid; één absorbantiewaarde meet hoeveelheid." } ],
          exam: "Pure DNA has an A260/A280 ratio of about 2 (protein about 0.6); a DNA sample with a clearly lower ratio is contaminated with protein.",
          page: "../chapter_4/4.07_detecting_molecules.html"
        },
        {
          id: "etbr",
          name: "Fluorescent dyes (ethidium bromide)",
          full: "",
          problem: "DNA is onzichtbaar; ik wil de DNA-banden in een gel kunnen zien.",
          story: "<p>Je kunt een molecuul ook zichtbaar maken door er een tweede molecuul aan te hangen dat kleurt of gloeit: een label. <b>Fluorescence</b> betekent: een molecuul neemt licht van één golflengte op en zendt licht van een langere golflengte uit, het gloeit; zo'n molecuul heet een <b>fluorochrome</b> of <b>fluorophore</b>. Voor DNA is de klassieke kleurstof <b>ethidium bromide</b>. Het is een plat molecuul dat <b>intercalates</b>: het schuift tussen de gestapelde basenparen van de dubbele helix. Daar fluoresceert het onder UV-licht: elke plek in de gel waar DNA zit, gloeit oranje. Maar precies omdat het in het DNA gaat zitten, is het een <b>mutagen</b> (veroorzaakt mutaties) en een risico voor gezondheid en milieu. Veiligere vervangers met dezelfde taak zijn <b>SYBR Green</b>, <b>SYBR Safe</b> en <b>GelRed</b>.</p>",
          trick: ["F"],
          result: "Oranje gloeiende DNA-banden in de gel onder UV-licht.",
          confuse: [ { with: "Agarose gel electrophoresis", diff: "De gel sorteert het DNA; de kleurstof maakt het daarna zichtbaar." } ],
          exam: "Ethidium bromide intercalates between DNA base pairs and fluoresces under UV light, making DNA bands visible; because it is a mutagen, safer dyes such as SYBR Safe or GelRed are used.",
          page: "../chapter_4/4.07_detecting_molecules.html"
        },
        {
          id: "activity",
          name: "Activity assay (coupled reaction)",
          full: "",
          problem: "Ik wil weten hoe snel een enzym werkt, maar het enzym zelf is moeilijk te zien.",
          story: "<p>Een enzym zie je vaak niet goed, zeker niet in kleine hoeveelheden of in een onzuiver mengsel. Maar wat het enzym maakt, zie je wel. Bij een <b>activity assay</b> meet je dus niet het enzym, maar zijn product: hoe snel het zijn <b>substrate</b> (het molecuul waarop het werkt) omzet. Klassiek: er verschijnt een gekleurd product dat toeneemt met de tijd, en de snelheid van die toename is de activiteit. Een <b>kinase</b> (enzym dat een fosfaatgroep aan een eiwit hangt) volg je met radioactief fosfaat dat op het doelwit belandt. Is het product moeilijk te meten, dan koppel je de reactie aan een andere: een <b>coupled reaction</b>. Het syllabusvoorbeeld: <b>topoisomerase II</b> zet ATP om in ADP. Extra enzymen gebruiken dat ADP in een ketting van reacties die <b>NADH</b> omzet in <b>NAD⁺</b>. NADH absorbeert licht bij 340 nm, NAD⁺ niet. Dus hoe sneller het enzym werkt, hoe sneller de absorbantie bij 340 nm daalt.</p>",
          trick: [],
          result: "Een signaal dat met de tijd verandert (kleur neemt toe, of A340 daalt); de helling is de activiteit van het enzym.",
          confuse: [ { with: "Western blot (immunoblot)", diff: "Een activiteitstest meet wat het enzym doet; een Western blot meet of het eiwit er is en hoe groot het is." } ],
          exam: "An activity assay measures the product of an enzyme rather than the enzyme itself; in the coupled assay NADH (absorbing at 340 nm) is converted to NAD+, so A340 falls as the enzyme works.",
          page: "../chapter_4/4.07_detecting_molecules.html"
        },
        {
          id: "agarose",
          name: "Agarose gel electrophoresis",
          full: "",
          problem: "Ik heb een mengsel van DNA-stukken en wil ze op grootte sorteren en zien hoe groot ze zijn.",
          story: "<p>Na een PCR of een knipbeurt met een restrictie-enzym heb je een buisje met DNA-stukken van verschillende lengte. Twee feiten lossen dit op. Eén: DNA en RNA zijn negatief geladen door hun fosfaten, dus in een elektrisch veld bewegen ze naar de <b>positive pole</b> (pluspool); elk stuk heeft dezelfde lading per lengte. Twee: in een <b>porous gel</b> (gel vol gaatjes) glippen kleine stukken sneller door dan grote. Samen: <b>gel electrophoresis</b>. Je giet een gel van <b>agarose</b> (suiker uit zeewier) of polyacrylamide met putjes, legt hem in een bak met buffer, met de putjes aan de mintkant. Je pipetteert je stalen in de putjes, zet de stroom aan, en het DNA loopt naar plus; kleine stukken lopen het verst. Daarna kleur je met ethidium bromide en kijk je onder UV: elke grootte is een gloeiende band. Een <b>ladder</b> met stukken van gekende grootte ernaast is je meetlat.</p>",
          trick: ["S"],
          result: "Gloeiende banden in de gel; kleine stukken het verst van de putjes, af te lezen tegen de ladder.",
          confuse: [ { with: "SDS-PAGE", diff: "DNA is van nature gelijkmatig negatief; eiwitten moet je eerst met SDS ontvouwen en negatief maken." }, { with: "PCR", diff: "Een gel sorteert en toont DNA; hij maakt er niet meer van (dodovraag: PCR, niet elektroforese)." } ],
          exam: "In gel electrophoresis negatively charged DNA fragments move towards the positive pole, and because DNA has a uniform charge-to-mass ratio the gel separates them by length, small fragments running fastest.",
          page: "../chapter_4/4.08_gels_and_mass_spectrometry.html"
        },
        {
          id: "sdspage",
          name: "SDS-PAGE",
          full: "Sodium dodecyl sulfate polyacrylamide gel electrophoresis",
          problem: "Ik wil eiwitten op grootte sorteren, maar ze verschillen in lading en vorm.",
          story: "<p>Eiwitten zijn lastiger dan DNA: sommige zijn positief, andere negatief, sommige rond, andere lang. In een gewone gel zouden lading en vorm hun snelheid bepalen, niet hun grootte. De truc: maak ze allemaal gelijk. Je voegt <b>SDS</b> toe (sodium dodecyl sulfate), een sterk, negatief geladen <b>detergent</b> (zeep), en je verwarmt. Het eiwit ontvouwt (<b>denature</b>) en SDS bedekt het hele eiwit met negatieve lading, evenredig met de lengte. Vaak voeg je ook een <b>reducing agent</b> toe, die de <b>disulfide bonds</b> (zwavelbruggen) breekt. Nu is elk eiwit een slappe, negatieve keten, en de polyacrylamidegel sorteert alleen op <b>molecular weight</b>. Bovenaan zit een <b>stacking gel</b> die elk staal samenperst tot een strak bandje, daaronder de <b>resolving gel</b> die scheidt. Je kleurt met <b>Coomassie Brilliant Blue</b> en leest de grootte af aan een marker in <b>kDa</b> (kilodalton). De syllabus noemt ook tweedimensionale gels (eerst op lading, dan op grootte), zonder details.</p>",
          trick: ["S"],
          result: "Blauwe eiwitbanden gesorteerd op grootte, af te lezen in kDa tegen de marker.",
          confuse: [ { with: "Agarose gel electrophoresis", diff: "SDS-PAGE is voor eiwitten en heeft SDS nodig; een agarosegel is voor DNA, dat al vanzelf negatief is." }, { with: "Western blot (immunoblot)", diff: "SDS-PAGE toont alle eiwitten; een Western blot begint met SDS-PAGE en zoekt dan één eiwit met een antistof." } ],
          exam: "In SDS-PAGE the detergent SDS unfolds proteins and gives them a uniform negative charge relative to mass, so the polyacrylamide gel separates them by molecular weight only.",
          page: "../chapter_4/4.08_gels_and_mass_spectrometry.html"
        },
        {
          id: "massspec",
          name: "Mass spectrometry (MALDI, ESI, MS/MS)",
          full: "",
          problem: "Ik heb een zuiver eiwit of klein molecuul (bv. een band uit een gel) en wil weten wat het is.",
          story: "<p>Je snijdt een band uit een SDS-PAGE-gel en vraagt: welk eiwit is dit? <b>Mass spectrometry</b> (MS) weegt moleculen uiterst precies. Eerst maak je er geladen deeltjes (<b>ions</b>) van die door een vacuüm vliegen: met <b>MALDI</b> (het staal zit in een chemische matrix en een laser schiet geladen moleculen los) of met <b>ESI</b> (electrospray: een fijne nevel in een sterk elektrisch veld). Dan sorteert het toestel de ionen op hun <b>mass-to-charge ratio</b> (m/z, massa gedeeld door lading), en een detector geeft een <b>spectrum</b> met één piek per soort ion. Kleine moleculen weeg je tot op één dalton. Een groot eiwit knip je eerst met <b>trypsin</b> (een protease die voorspelbaar knipt) in <b>peptides</b>. De computer berekent welke peptidemassa's elk eiwit uit het genoom zou geven, en vergelijkt: zo ken je het eiwit. Is dat niet genoeg, dan breekt <b>tandem MS (MS/MS)</b> een peptide verder en geeft zo zijn aminozuurvolgorde. MS ziet ook modificaties zoals fosforylering, en werkt zelfs in mengsels van honderden eiwitten.</p>",
          trick: [],
          result: "Een spectrum met pieken (m/z); na vergelijking met het genoom: de naam van het eiwit en eventuele modificaties.",
          confuse: [ { with: "Western blot (immunoblot)", diff: "MS identificeert een onbekend eiwit door het te wegen; een Western blot zoekt een gekend eiwit met een antistof." }, { with: "Absorbance, spectrophotometer and Beer–Lambert law", diff: "Spectrofotometer = lichtabsorptie (hoeveel); massaspectrometer = m/z (wat)." } ],
          exam: "Mass spectrometry ionizes molecules (MALDI or ESI), separates the ions by mass-to-charge ratio and identifies proteins by matching trypsin peptide masses to those predicted from the genome.",
          page: "../chapter_4/4.08_gels_and_mass_spectrometry.html"
        }
      ]
    },
    // ───────────────────────────── 4 READ THE SEQUENCE ─────────────────────────────
    {
      id: "h4", n: 4, color: "#7c3aed",
      q: "Read the sequence: which letters, and what do they mean?",
      qNl: "De sequentie lezen: welke letters, en wat betekenen ze?",
      nl: "Hier lees je de letters A, C, G, T: van één gen (Sanger) tot een heel genoom (shotgun, Illumina, Nanopore). Daarna kies je wat je leest (genoom, exoom, enkele genen, microben, epigenetische labels) en wat de letters betekenen (BLAST).",
      items: [
        {
          id: "sanger",
          name: "Sanger sequencing (chain termination)",
          full: "",
          problem: "Ik wil de exacte lettervolgorde van één stuk DNA (één gen, één PCR-product) kennen.",
          story: "<p>Frederick Sanger had een slim idee: laat DNA-polymerase je fragment kopiëren, maar meng er een paar vergiftigde bouwstenen bij die de kopie stoppen. Dat zijn <b>ddNTPs</b> (dideoxynucleotiden). Ze missen de <b>3′ OH</b>-groep: op koolstof 3 zit alleen een H. De polymerase kan een ddNTP nog inbouwen, maar daarna kan er niets meer aan vast: de keten stopt voor altijd (<b>chain termination</b>). In je buisje doe je het template, één primer, DNA-polymerase, de vier gewone dNTPs en een klein beetje ddNTP, plus een label. Per positie kiest het enzym toevallig een gewone of een stop-bouwsteen, dus in de hele populatie krijg je kopieën die op elke mogelijke plek stoppen. Klassiek: vier buisjes (ddA, ddC, ddG, ddT), vier banen in een gel, en je leest van onder (kortste = eerste letter na de primer) naar boven. Modern: elke ddNTP heeft een eigen fluorescente kleur, alles in één buisje, een <b>capillary gel</b> sorteert op lengte, een laser leest de kleur: een <b>chromatogram</b> met gekleurde pieken. Eén reactie leest tot ongeveer 900 letters: perfect voor één gen, veel te traag voor een genoom.</p>",
          trick: ["S", "F"],
          result: "Een chromatogram (of vier-banen-gel) waaruit je tot ongeveer 900 letters afleest.",
          confuse: [ { with: "Illumina sequencing (NGS, 2nd generation)", diff: "Een ddNTP stopt de keten voor altijd; Illumina gebruikt een reversible terminator waarvan de blokkering na elke cyclus weggaat." } ],
          exam: "Sanger sequencing uses ddNTPs that lack the 3′-OH group, so incorporation terminates the chain; the fragments are separated by size and read base by base.",
          page: "../chapter_4/4.09_sanger_sequencing_and_blast.html"
        },
        {
          id: "blast",
          name: "BLAST (alignment, E value)",
          full: "Basic Local Alignment Search Tool",
          problem: "Ik heb een nieuwe sequentie en geen idee wat het gen doet.",
          story: "<p>Je hebt een rij letters gelezen, maar die zegt op zich niets. Het idee: als je sequentie lijkt op een gen waarvan de functie bekend is, doet ze waarschijnlijk iets gelijkaardigs, want ze zijn <b>homologs</b>: afstammelingen van één voorouder-gen. Twee sequenties letter per letter onder elkaar zetten heet een <b>alignment</b> (uitlijning); de computer geeft punten voor identieke letters, minder voor gelijkaardige, en strafpunten (<b>gap penalty</b>) voor elk gat dat hij moest invoegen. Het standaardprogramma is <b>BLAST</b>, gratis op de website van het NCBI. Het vergelijkt je <b>query</b> paarsgewijs met elke sequentie in een databank. <b>BLASTN</b> doet DNA en start van 11 exact passende nucleotiden; <b>BLASTP</b> doet eiwitten en start van 3 aminozuren. Per hit krijg je een score en een <b>E value</b>: de kans dat zo'n goede match toevallig is. Hoe lager, hoe beter. Vaak vind je een bekend <b>domain</b> (kinase, zinkvinger) als eerste aanwijzing. Voorbeeld: de Hermes-transposase van de huisvlieg vond de Hobo-transposase van de fruitvlieg. Blijf kritisch: één ander aminozuur in de actieve plaats en het eiwit werkt niet.</p>",
          trick: [],
          result: "Een lijst hits met alignments, scores en E-waarden; een hypothese over wat je gen doet.",
          confuse: [ { with: "Sanger sequencing (chain termination)", diff: "Sanger leest de letters in het labo; BLAST is een computerprogramma dat de letters vergelijkt met een databank." } ],
          exam: "BLAST aligns a query sequence with sequences in a database to identify similar nucleotide or protein sequences; a lower E value means the match is less likely to be due to chance.",
          page: "../chapter_4/4.09_sanger_sequencing_and_blast.html"
        },
        {
          id: "shotgun",
          name: "Shotgun sequencing and depth of coverage",
          full: "",
          problem: "Een genoom is miljoenen keren langer dan wat een machine in één keer kan lezen.",
          story: "<p>Een menselijk genoom heeft drie miljard letters, en geen enkele machine leest een chromosoom van begin tot eind. Dus doe je het zoals een hagelgeweer (<b>shotgun</b>): je breekt het genoom willekeurig in stukken, door scheuren of met een restrictie-enzym. Je plakt aan alle uiteinden <b>linkers</b> (adapters), korte synthetische stukjes DNA, zodat één primerpaar op alle fragmenten past. Je vermenigvuldigt alles met PCR, je leest alle fragmenten, en de computer zoekt reads waarvan de uiteinden <b>overlap</b> hebben en ketent ze aaneen tot het hele genoom (<b>assembly</b>). Je moet veel meer lezen dan het genoom lang is, om drie redenen: fouten corrigeren, alle plekken raken (8 <b>genome equivalents</b> voor 99,9 %; E. coli van 4,6 Mbp vraagt zo'n 37 Mbp reads) en genoeg overlap hebben. De <b>depth of coverage</b> van een base is het aantal reads dat haar bevat: 30X betekent gemiddeld 30 reads per base, en hoe meer, hoe betrouwbaarder je een <b>variant</b> (bv. een SNP) vindt. Het moeilijke deel: <b>repeats</b> langer dan de reads kun je niet plaatsen, vandaar de gaten in de eerste genomen.</p>",
          trick: [],
          result: "Een gereconstrueerd genoom uit miljoenen overlappende reads, met een dekking (bv. 30X) die zegt hoe betrouwbaar elke base is.",
          confuse: [ { with: "Whole genome vs exome vs targeted sequencing", diff: "Shotgun is de strategie om een genoom in stukken te lezen en terug te bouwen; WGS/WES/targeted gaat over hoeveel van het genoom je leest." }, { with: "Nanopore sequencing (3rd generation)", diff: "Shotgun met korte reads struikelt over repeats; lange Nanopore-reads overspannen ze." } ],
          exam: "In shotgun sequencing the genome is randomly fragmented, all fragments are sequenced and overlapping reads are assembled; a depth of 30× means each base is covered by about 30 reads on average.",
          page: "../chapter_4/4.10_genome_sequencing.html"
        },
        {
          id: "illumina",
          name: "Illumina sequencing (NGS, 2nd generation)",
          full: "Next-generation sequencing",
          problem: "Sanger is veel te traag en te duur om duizenden genomen te lezen.",
          story: "<p>Het Human Genome Project met Sanger duurde meer dan tien jaar en kostte miljarden. De tweede generatie, <b>next-generation sequencing</b> (NGS), leest miljoenen fragmenten tegelijk (<b>massively parallel</b>). De workflow: DNA isoleren, een <b>library</b> maken (fragmenteren + adapters), sequencen, data analyseren (reads op een referentiegenoom leggen en varianten bepalen). Bij <b>Illumina</b> hechten de enkelstrengs fragmenten aan een glasplaat (<b>flow cell</b>) vol primers. Met <b>bridge amplification</b> buigt elk fragment om naar een buurprimer en wordt het telkens gekopieerd, tot elke plek een <b>cluster</b> van duizenden identieke kopieën is: één molecuul geeft te weinig licht, een cluster genoeg. Dan het sleutelmolecuul: de <b>reversible terminator</b>, een nucleotide met een eigen kleur en een blokkering op het 3′-uiteinde. Per cyclus wordt precies één base ingebouwd, alles wordt gewassen, een camera fotografeert de kleur van elke cluster, en de kleur én de blokkering worden weggehaald. Dat herhaal je 75 tot 150 keer. Nadeel: korte reads, dus meer dekking nodig en moeite met repeats; daarom meestal met een referentiegenoom.</p>",
          trick: ["F"],
          result: "Miljoenen korte reads (75–150 letters) tegelijk, goedkoop per base.",
          confuse: [ { with: "Sanger sequencing (chain termination)", diff: "Reversible terminator: blokkering na elke cyclus verwijderd; ddNTP: stop voor altijd." }, { with: "Nanopore sequencing (3rd generation)", diff: "Illumina: kort, na PCR, kleuren fotograferen; Nanopore: lang, één origineel molecuul, stroom meten." } ],
          exam: "Illumina sequencing amplifies fragments into clusters by bridge amplification and adds one fluorescent reversible terminator per cycle, so each base is imaged before the block is removed and extension continues.",
          page: "../chapter_4/4.10_genome_sequencing.html"
        },
        {
          id: "nanopore",
          name: "Nanopore sequencing (3rd generation)",
          full: "",
          problem: "Ik wil heel lange stukken DNA lezen (repeats, grote herschikkingen), snel en zelfs in het veld.",
          story: "<p>De derde generatie leest één origineel DNA-molecuul rechtstreeks: geen PCR, geen kleuren. Bij <b>Nanopore</b> zit een piepklein gaatje, de <b>nanopore</b>, gevormd door een eiwit in een membraan. Dat membraan scheidt twee kamers met zoutoplossing. Een spanning laat ionen door het gaatje stromen: een constante <b>ionic current</b>. Een <b>motor protein</b> ontwindt de dubbele helix en voert één streng met gecontroleerde snelheid door de porie. Elke base blokkeert de stroom op haar eigen manier, en het stroomsignaal wordt vertaald in letters, terwijl de streng passeert: <b>real time</b>. Voordelen: zeer lange reads, zelfs hele chromosomen, ideaal voor repeats en <b>structural variants</b>; het toestel (<b>MinION</b>) past in je hand, dus sequencen kan in het veld, bijvoorbeeld om een ziekteverwekker te vinden tijdens een uitbraak; RNA kan rechtstreeks gelezen worden; en gemethyleerde C geeft een eigen signaal, dus je ziet methylering direct.</p>",
          trick: [],
          result: "Zeer lange reads, live terwijl het DNA (of RNA) door de porie gaat, inclusief methylering.",
          confuse: [ { with: "Illumina sequencing (NGS, 2nd generation)", diff: "Nanopore meet een elektrische stroom, zonder kleuren of reversible terminators; Illumina fotografeert kleuren." } ],
          exam: "Nanopore sequencing reads a single DNA or RNA molecule by measuring changes in ionic current as it passes through a protein pore, giving long reads in real time without PCR.",
          page: "../chapter_4/4.10_genome_sequencing.html"
        },
        {
          id: "wgswes",
          name: "Whole genome vs exome vs targeted sequencing",
          full: "WGS = whole genome sequencing · WES = whole exome sequencing",
          problem: "Ik moet kiezen hoeveel van het genoom ik lees: alles, alleen de genen, of een paar gekende genen.",
          story: "<p>Dezelfde sequencer kan breed en ondiep of smal en diep lezen, voor dezelfde prijs. <b>WGS</b> (whole genome sequencing) leest alles, met een dekking van meer dan 30X: alle soorten varianten, ook buiten genen en grote herschikkingen. Nadelen: enorme hoeveelheden data en bio-informatica, plekken met weinig dekking missen zeldzame varianten, een gebrekkig referentiegenoom geeft fouten, en er zijn ethische vragen (privacy). <b>WES</b> (whole exome sequencing) leest alleen het <b>exome</b>: alle exonen van alle eiwitcoderende genen, ongeveer 21 000 genen, slechts 1,5 % van het genoom. Minder data, dus meer diepte (50 tot 100X) en meer patiënten; maar je mist <b>promoters</b> en <b>splice sites</b>. <b>Targeted sequencing</b> leest alleen een paar gekozen regio's, bijvoorbeeld een panel van kankergenen, met meer dan 500X: de goedkoopste manier om zeldzame varianten in gekende genen betrouwbaar te vinden. De schaalregel uit de quiz: één of enkele gekende genen → targeted; honderden kandidaat-genen die coderen → WES; een variant die overal kan zitten → WGS.</p>",
          trick: [],
          result: "De juiste keuze tussen volledigheid en diepte: WGS > 30X, WES 50–100X, targeted > 500X.",
          confuse: [ { with: "Metagenome sequencing", diff: "WGS/WES/targeted lezen het DNA van één organisme; metagenomics leest alle organismen in een staal samen." }, { with: "Exome capture (biotin probes, streptavidin beads)", diff: "WES is de keuze (alleen exonen lezen); exome capture is de procedure om die exonen eruit te vissen." } ],
          exam: "Whole-exome sequencing reads all protein-coding exons (about 1.5 % of the genome), targeted sequencing reads a few chosen regions at very high depth, and whole-genome sequencing is needed for a variant that could be anywhere in the genome.",
          page: "../chapter_4/4.11_sequencing_applications.html"
        },
        {
          id: "capture",
          name: "Exome capture (biotin probes, streptavidin beads)",
          full: "",
          problem: "Ik wil alleen de 1,5 % exonen sequencen en de andere 98,5 % weggooien.",
          story: "<p>Voor WES moet je de exonen eerst uit het mengsel vissen. Je begint met genomisch DNA in stukken, met linkers, vermenigvuldigd met PCR. (1) Je <b>denatures</b> de stukken tot enkele strengen. (2) Je voegt <b>RNA probes</b> toe: synthetische RNA-stukjes die passen op alle gekende exonen. Elke probe draagt een <b>biotin</b> (een vitamine die als haakje werkt). Fragmenten met een exon paren met een probe; fragmenten uit de rest van het genoom vinden geen partner. (3) Je voegt <b>magnetic beads</b> toe met <b>streptavidin</b> erop, een eiwit dat biotine extreem stevig vastgrijpt: moleculair klittenband. Elke probe met zijn gevangen DNA hangt nu aan een korrel. (4) Een magneet houdt de korrels vast terwijl je de 98,5 % ongebonden DNA wegspoelt. (5) Je maakt het DNA weer los (<b>elute</b>) en sequencet het diep met Illumina.</p>",
          trick: ["P"],
          result: "Een buisje met alleen de exon-fragmenten, klaar om diep te sequencen.",
          confuse: [ { with: "Whole genome vs exome vs targeted sequencing", diff: "Capture is de visprocedure; WES is de strategie die ze gebruikt." } ],
          exam: "In exome capture, biotinylated RNA probes hybridize to exon-containing DNA fragments, which are then enriched with streptavidin-coated magnetic beads while the rest of the genome is washed away.",
          page: "../chapter_4/4.11_sequencing_applications.html"
        },
        {
          id: "metagenome",
          name: "Metagenome sequencing",
          full: "",
          problem: "Ik wil weten welke microben in een staal (darm, bodem, zeewater) leven, maar de meeste kan ik niet kweken.",
          story: "<p>Veel micro-organismen kun je niet in het labo kweken, omdat niemand weet wat ze nodig hebben. Daardoor is onze biochemische kennis scheef: ze komt vooral van kweekbare soorten. <b>Metagenome sequencing</b> slaat het kweken over. Je haalt al het DNA rechtstreeks uit een staal, bijvoorbeeld zeewater, bodem of de menselijke darm, en sequencet alles samen. Het <b>metagenome</b> is de som van alle genomen in dat staal. Uit de reads lees je af welke soorten aanwezig zijn (de <b>diversity</b> van de gemeenschap) en welke genen ze dragen, dus wat ze kunnen doen (<b>functional potential</b>), bijvoorbeeld een vervuilende stof afbreken. Toepassingen: milieustalen en <b>microbiomes</b>, de gemeenschap van microben op of in een gastheer.</p>",
          trick: [],
          result: "Een lijst van de soorten in het staal en van de genen die ze samen dragen, zonder iets te kweken.",
          confuse: [ { with: "Whole genome vs exome vs targeted sequencing", diff: "Metagenomics: veel soorten tegelijk uit één staal; WGS: het genoom van één organisme." } ],
          exam: "Metagenome sequencing extracts and sequences all the DNA of a mixed microbial sample without culturing, revealing which species are present and which genes they carry.",
          page: "../chapter_4/4.11_sequencing_applications.html"
        },
        {
          id: "epigenome",
          name: "Epigenome methods (bisulfite-seq, ChIP-seq, ATAC-seq, DRIP-seq)",
          full: "ChIP = chromatin immunoprecipitation · ATAC = Assay for Transposase-Accessible Chromatin · DRIP = DNA-RNA immunoprecipitation",
          problem: "Ik wil niet de letters lezen, maar de chemische labels die bepalen welke genen open en actief zijn.",
          story: "<p>Een cel draagt chemische labels op haar DNA en op de <b>histones</b> (de eiwitten waarrond het DNA gewonden is); samen heet dat het <b>epigenome</b>. Die labels bepalen welke genen gebruikt worden, zonder de letters te veranderen. Vier methoden, allemaal gevolgd door diep sequencen (-seq), maken er een kaart van over het hele genoom. <b>Bisulfite sequencing</b>: de stof bisulfiet verandert een gewone C in U (gelezen als T), maar laat een <b>methylated C</b> (C met een methylgroep) ongemoeid; vergelijk voor en na en je ziet elke gemethyleerde C. <b>ChIP-seq</b>: een antistof tegen één <b>histone modification</b> vist het DNA op dat rond die histonen zit, en dat DNA lees je. <b>ATAC-seq</b>: een enzym (een transposase) kan alleen DNA knippen en merken dat niet ingepakt is, dus je leest de <b>open chromatin</b>, waar actieve regelregio's zitten. <b>DRIP-seq</b>: een antistof tegen DNA–RNA-hybriden vist de <b>R-loops</b> op, plekken waar RNA aan het DNA blijft hangen. Onthoud: Nanopore ziet methylering zelfs zonder bisulfiet.</p>",
          trick: [],
          result: "Kaarten over het hele genoom van methylering, histonlabels, open chromatine of R-loops.",
          confuse: [ { with: "RNA-seq", diff: "Epigenoommethoden tonen welke genen open of gelabeld zijn; RNA-seq toont welke genen nu echt RNA maken." } ],
          exam: "Bisulfite sequencing maps DNA methylation, ChIP-seq maps histone modifications, ATAC-seq maps open chromatin and DRIP-seq maps R-loops genome-wide.",
          page: "../chapter_4/4.11_sequencing_applications.html"
        }
      ]
    },
    // ───────────────────────────── 5 FIND A DNA SEQUENCE ─────────────────────────────
    {
      id: "h5", n: 5, color: "#b45309",
      q: "Find a DNA sequence: is it there, where, how many copies?",
      qNl: "Een DNA-sequentie vinden: is ze er, waar zit ze, hoeveel kopieën?",
      nl: "Vaak hoef je niet alle letters te lezen; je wil weten of een stuk DNA er is, op welk chromosoom het zit, of er een chromosoom te veel is of een stuk ontbreekt. Van grof (karyotype) naar fijn (aCGH).",
      items: [
        {
          id: "rflp",
          name: "Restriction pattern (restriction enzyme digestion pattern)",
          full: "",
          problem: "Ik wil snel en goedkoop zien of twee DNA-stalen hetzelfde zijn, of een mutatie een knipplaats heeft veranderd.",
          story: "<p>Opgelet: de syllabus heeft hier alleen een lege titel, dus leer enkel het idee. Je knipt een DNA-staal met een restrictie-enzym. Dat enzym knipt alleen op zijn eigen herkenningssequentie, dus het aantal stukken en hun grootte liggen vast door de sequentie. Je laat de stukken lopen in een agarosegel en kleurt ze: je krijgt een <b>band pattern</b> (bandenpatroon). Twee stalen met hetzelfde patroon zijn waarschijnlijk hetzelfde DNA. Een mutatie die een knipplaats maakt of vernietigt, verandert het patroon: een band verdwijnt of splitst in twee. Zo onderscheid je DNA-moleculen zonder ze te sequencen.</p>",
          trick: ["S"],
          result: "Een bandenpatroon op een gel; een andere knipplaats geeft een ander patroon.",
          confuse: [ { with: "Southern blot", diff: "Een restrictiepatroon toont alle banden; een Southern blot zoekt daarna met een probe de ene band met jouw sequentie." } ],
          exam: "A restriction digestion pattern is obtained by cutting DNA with a restriction enzyme and separating the fragments on a gel; a mutation that creates or destroys a site changes the band pattern.",
          page: "../chapter_4/4.12_detecting_dna_sequences.html"
        },
        {
          id: "southern",
          name: "Southern blot",
          full: "",
          problem: "Ik wil weten welke band in een DNA-gel mijn ene sequentie bevat, en hoe groot dat stuk is.",
          story: "<p>Ook dit is een lege titel in de syllabus: leer het idee, niet de details. Na een gel zie je vaak veel banden of een vage veeg, en je wil weten waar jouw ene sequentie zit. Bij de <b>Southern blot</b> breng je de DNA-banden uit de gel over (<b>blotting</b>) naar een <b>membrane</b> (een dun vel), waar ze op dezelfde plaats blijven liggen. Dan voeg je een gelabelde <b>probe</b> toe: een stukje enkelstrengs DNA met een bekende sequentie. De probe <b>hybridizes</b> (paart) alleen met de band die de passende sequentie bevat, en het label toont welke band dat is en hoe groot het stuk is. De naam komt van de uitvinder Edwin Southern. De andere blots zijn woordspelingen daarop: Northern voor RNA, Western voor eiwit. Ezelsbruggetje: S = DNA, N = RNA, W = eiwit.</p>",
          trick: ["S", "P"],
          result: "Eén gelabelde band op het membraan: het fragment met jouw sequentie, met zijn grootte.",
          confuse: [ { with: "Northern blot", diff: "Southern = DNA + probe; Northern = RNA + probe." }, { with: "FISH", diff: "Southern: probe op DNA-stukken op een membraan; FISH: probe op chromosomen in vastgezette cellen." } ],
          exam: "In a Southern blot DNA fragments separated on a gel are transferred to a membrane and a specific sequence is detected with a labelled DNA probe.",
          page: "../chapter_4/4.12_detecting_dna_sequences.html"
        },
        {
          id: "karyotype",
          name: "Karyotype (Giemsa banding)",
          full: "",
          problem: "Ik wil zien of een persoon een chromosoom te veel of te weinig heeft, of een grote herschikking.",
          story: "<p>De ziektes van hoofdstuk 1, zoals een extra chromosoom 21, zijn groot genoeg om onder de microscoop te zien. Je neemt delende cellen, bijvoorbeeld witte bloedcellen, en vangt ze in de <b>metaphase</b>: het moment waarop de chromosomen maximaal opgerold en zichtbaar zijn. Je kleurt ze met <b>Giemsa stain</b>, een kleurstof die sterker bindt op genarme, A/T-rijke stukken. Zo krijgt elk chromosoom een vast patroon van donkere en lichte banden, en herken je chromosoom 1 altijd aan dezelfde banden. Je fotografeert ze en sorteert ze in paren volgens grootte en bandenpatroon: dat beeld is het <b>karyotype</b>. Dan kijk je: <b>aneuploidy</b> (verkeerd aantal), grote <b>deletions</b>, <b>translocations</b>? Gebruik: diagnose van syndromen, prenatale screening via <b>amniocentesis</b> (vruchtwaterpunctie: de foetale cellen in het vruchtwater worden gekweekt en gekaryotypeerd), en kankers zoals het <b>Philadelphia chromosome</b>. Beperking: alleen grove veranderingen; een ontbrekend gen of een puntmutatie zie je niet.</p>",
          trick: [],
          result: "Een foto met alle chromosomen in paren, bv. 47,XX,+21: een extra chromosoom 21.",
          confuse: [ { with: "FISH", diff: "Een karyotype kleurt alle chromosomen zonder probe en ziet alleen grote veranderingen; FISH licht één gekende sequentie op met een gloeiende probe." }, { with: "ELISA", diff: "ELISA meet een eiwit in een vloeistof en zegt niets over chromosomen." } ],
          exam: "A karyotype is made from metaphase chromosomes stained with Giemsa and sorted in pairs; it reveals aneuploidy and large deletions or translocations, but not small changes.",
          page: "../chapter_4/4.12_detecting_dna_sequences.html"
        },
        {
          id: "fish",
          name: "FISH",
          full: "Fluorescence in situ hybridization",
          problem: "Ik wil zien waar een gekende sequentie op een chromosoom zit, en of ze verplaatst is (translocatie).",
          story: "<p>Op een karyotype zie je staafjes met banden, maar niet één gen. <b>FISH</b> (fluorescence in situ hybridization) lost dat op met een gloeiende probe, rechtstreeks op de chromosomen: <b>in situ</b> betekent ter plaatse. Je zet de cellen vast op een glaasje (<b>fix</b>), maakt gaatjes in de membranen (<b>permeabilise</b>) en <b>denature</b> het DNA zodat de probe kan paren. Je voegt de fluorescente DNA-probe toe; die hybridiseert met haar passende sequentie. Met twee probes geef je elk een andere kleur. Je kleurt al het DNA blauw met <b>DAPI</b> en kijkt in een fluorescentiemicroscoop: blauwe chromosomen met gekleurde stipjes. Voorbeeld uit de syllabus: een groene probe op chromosoom 4 en een rode op chromosoom 11. In een gezonde cel zie je twee groene en twee rode stippen, ver uit elkaar. Bij een leukemie met een translocatie 4;11 komen de twee regio's naast elkaar te liggen: groen en rood overlappen tot een gele stip. Beperkingen: je moet vooraf weten welke regio je zoekt, en kleine deleties of amplificaties zie je niet.</p>",
          trick: ["P", "F"],
          result: "Gekleurde stipjes op blauwe chromosomen: twee stippen per probe = normaal; een gele samengesmolten stip = translocatie.",
          confuse: [ { with: "aCGH (array CGH)", diff: "FISH: één gekende plek, grote veranderingen, in cellen; aCGH: het hele genoom tegelijk op een chip, ook kleine winst of verlies, zonder voorkennis." }, { with: "Karyotype (Giemsa banding)", diff: "FISH gebruikt een probe voor één sequentie; een karyotype kleurt alles zonder probe." } ],
          exam: "FISH uses fluorescently labelled DNA probes that hybridize to fixed cells or chromosomes to locate a specific sequence, for example showing a translocation as a merged signal.",
          page: "../chapter_4/4.12_detecting_dna_sequences.html"
        },
        {
          id: "acgh",
          name: "aCGH (array CGH)",
          full: "Array comparative genomic hybridization",
          problem: "Ik wil over het hele genoom zien welke stukken een patiënt kwijt is of dubbel heeft, zonder te weten waar ik moet zoeken.",
          story: "<p>FISH vraagt dat je weet waar je zoekt. <b>aCGH</b> (array comparative genomic hybridization) kijkt overal tegelijk. <b>Comparative</b> omdat je het DNA van de patiënt vergelijkt met normaal DNA, <b>array</b> omdat dat gebeurt op een <b>microarray</b>: een glazen chip met in rijen en kolommen stipjes DNA uit het hele genoom. Je labelt het DNA van de patiënt met één kleur (bv. groen) en het referentie-DNA met een andere (bv. rood); welke kleur welke is, is een keuze. Je mengt beide en laat ze samen hybridiseren: op elk stipje concurreren patiënt- en referentie-DNA om te paren. Een scanner meet beide kleuren per stip. Evenveel kopieën → evenveel groen en rood → geel. Een <b>deletion</b> bij de patiënt → minder patiënt-DNA → de referentiekleur wint. Een <b>duplication</b> → de patiëntkleur wint. De scanner zet de verhouding uit langs elk chromosoom: een vlakke lijn met trapjes omhoog (winst) en omlaag (verlies). Voorbeeld: een hondenkanker-cellijn met een extra chromosoom 10 en maar één kopie van 15 en 22. Let op: een gebalanceerde verandering (translocatie, inversie) verandert het kopieaantal niet, dus die ziet aCGH niet.</p>",
          trick: ["P", "F"],
          result: "Een grafiek per chromosoom met de kleurverhouding: omhoog = winst, omlaag = verlies, ook voor korte stukken.",
          confuse: [ { with: "FISH", diff: "aCGH: genoombreed, kwantitatief, zonder voorkennis; FISH: één gekende regio, ziet ook translocaties." }, { with: "DNA microarray (expression)", diff: "Zelfde soort chip, maar aCGH hybridiseert genomisch DNA (kopieaantal); de expressie-microarray hybridiseert cDNA van RNA (genexpressie)." } ],
          exam: "Array CGH co-hybridizes differently labelled patient and reference DNA to a genome-wide microarray to detect DNA copy-number gains and losses across the genome.",
          page: "../chapter_4/4.12_detecting_dna_sequences.html"
        }
      ]
    },
    // ───────────────────────────── 6 GENE ON? (RNA) ─────────────────────────────
    {
      id: "h6", n: 6, color: "#be185d",
      q: "Gene on? How much RNA does a gene make?",
      qNl: "Staat het gen aan? Hoeveel RNA maakt het?",
      nl: "Alle cellen van een lichaam hebben hetzelfde DNA maar gebruiken andere genen. Of een gen aan staat, meet je meestal aan zijn mRNA: één gen (Northern, qRT-PCR), waar en wanneer (reporter), of alle genen tegelijk (microarray, RNA-seq).",
      items: [
        {
          id: "northern",
          name: "Northern blot",
          full: "",
          problem: "Ik wil zien of één gen wordt afgeschreven tot RNA, en hoeveel.",
          story: "<p>De syllabus noemt de <b>Northern blot</b> alleen als lid van de blot-familie, dus leer het recept. Het is hetzelfde als de Southern blot, maar met RNA in plaats van DNA. Je laat het RNA van je cellen lopen in een gel, zodat het op grootte gesorteerd wordt. Je brengt het over naar een <b>membrane</b>. Dan voeg je een gelabelde DNA-<b>probe</b> toe die past op het RNA van jouw gen; ze hybridiseert alleen met die band. De band toont of het gen wordt afgeschreven (<b>transcribed</b>), en hoe sterk de band is, zegt hoeveel. De drie blots met hetzelfde recept (gel → membraan → zoeken): Southern = DNA met een probe, Northern = RNA met een probe, Western = eiwit met een antistof.</p>",
          trick: ["S", "P"],
          result: "Eén band op het membraan: het RNA van jouw gen, met zijn grootte en (ruwweg) hoeveelheid.",
          confuse: [ { with: "Southern blot", diff: "Northern = RNA; Southern = DNA. Allebei met een probe." }, { with: "qRT-PCR", diff: "Een Northern blot ziet het RNA rechtstreeks op een membraan; qRT-PCR maakt eerst cDNA en is veel gevoeliger." } ],
          exam: "A Northern blot detects a specific RNA: RNA is separated on a gel, transferred to a membrane and detected with a labelled probe.",
          page: "../chapter_4/4.13_detecting_rna_proteins_cells.html"
        },
        {
          id: "qrtpcr",
          name: "qRT-PCR",
          full: "Quantitative reverse transcription PCR",
          problem: "Ik wil de hoeveelheid mRNA van één gen vergelijken, bv. tussen behandelde en onbehandelde cellen.",
          story: "<p>Veel genen worden geregeld bij de transcriptie, dus hoeveel mRNA een gen heeft, zegt hoe sterk het aan staat. <b>qRT-PCR</b> (quantitative reverse transcription PCR) meet dat voor één gen, uiterst gevoelig. Stap één: reverse transcriptase maakt cDNA van het RNA. Stap twee: PCR met twee primers binnenin het transcript, terwijl een machine na elke cyclus een kleurstof meet die aan DNA bindt: <b>real time</b>. De truc: in de <b>exponential phase</b> verdubbelt het product elke cyclus, dus de hoeveelheid is evenredig met het start-RNA. De machine trekt een horizontale drempellijn en noteert de cyclus waarop elk staal ze kruist: de <b>threshold cycle</b>. Meer RNA aan het begin = minder cycli nodig. Syllabusvoorbeeld: 100 ng RNA kruist bij ongeveer cyclus 18, 1 ng bij 25, 1 pg bij 35. Valkuilen: alleen geldig in de exponentiële fase, controles nodig, en je ziet alleen het stuk tussen de primers, dus verschillende splicevormen mis je.</p>",
          trick: ["P", "F"],
          result: "Een curve per staal; het staal dat de drempel het vroegst kruist, had het meeste mRNA.",
          confuse: [ { with: "DNA microarray (expression)", diff: "qRT-PCR meet één gen heel gevoelig; een microarray meet duizenden genen tegelijk." }, { with: "PCR", diff: "Gewone PCR maakt DNA-kopieën; qRT-PCR start van RNA en meet tijdens elke cyclus hoeveel er was." } ],
          exam: "In qRT-PCR, RNA is reverse-transcribed and amplified while fluorescence is measured each cycle; a sample that reaches the threshold at an earlier cycle started with more target RNA.",
          page: "../chapter_4/4.13_detecting_rna_proteins_cells.html"
        },
        {
          id: "reporter",
          name: "Reporter genes (GFP, luciferase, lacZ)",
          full: "",
          problem: "Ik wil zien waar en wanneer een gen aan staat in een levend organisme.",
          story: "<p>qRT-PCR geeft één getal uit een buisje, maar zegt niet in welke cellen van een levend dier het gen aan staat, of op welk moment. Dus laat je het gen zichzelf tonen. Een <b>reporter gene</b> is een gen met een product dat je makkelijk ziet. Je hangt de <b>promoter</b> (de startplaats) van jouw gen voor de reporter, je brengt dat construct in cellen of een organisme, en waar en wanneer de promotor actief is, verschijnt de reporter. De gangbare reporters: <b>β-galactosidase</b> (<b>lacZ</b>, uit E. coli) geeft een blauwe kleur, <b>luciferase</b> (van de vuurvlieg) geeft licht, <b>GFP</b> (green fluorescent protein, van een kwal) gloeit groen uit zichzelf, en <b>Spinach</b> is een RNA dat fluoresceert. Twee koppelingen: promotor → reporter toont alleen de transcriptie; reporter aan het <b>ORF</b> (het eiwitcoderende deel) toont transcriptie én translatie. Voorbeeld: GFP achter de promotor van cycline E in de worm C. elegans laat een rij delende cellen oplichten. Reporters zijn snel en herhaaldelijk af te lezen, ook om duizenden kolonies te screenen.</p>",
          trick: ["F"],
          result: "Kleur, licht of groene fluorescentie precies in de cellen en op het moment dat het gen aan staat.",
          confuse: [ { with: "qRT-PCR", diff: "Reporter: waar en wanneer, in levende cellen; qRT-PCR: hoeveel, in een buisje met RNA." } ],
          exam: "A reporter gene such as GFP, luciferase or lacZ fused to a promoter monitors the activity of that regulatory region, showing where and when the gene is transcribed.",
          page: "../chapter_4/4.13_detecting_rna_proteins_cells.html"
        },
        {
          id: "microarray",
          name: "DNA microarray (expression)",
          full: "",
          problem: "Ik wil weten welke genen twee celtypes (bv. zenuwcel en spiercel) verschillend gebruiken, voor duizenden genen tegelijk.",
          story: "<p>Een <b>DNA microarray</b> (chip) is een glasplaatje met duizenden piepkleine stipjes; elk stipje bevat DNA van één gen. Je isoleert het RNA uit je cellen en maakt er fluorescent gelabeld cDNA van (reverse transcriptase + gekleurde nucleotiden). Dat cDNA laat je hybridiseren op de chip: elk cDNA paart met het stipje van zijn eigen gen. De helderheid van een stipje zegt hoeveel mRNA van dat gen er was. Om twee stalen te vergelijken, label je het cDNA van staal 1 groen (<b>Cy3</b>) en dat van staal 2 rood (<b>Cy5</b>), meng je ze en laat je ze samen op dezelfde chip hybridiseren. Geel = evenveel in beide; groen of rood = meer in één van de twee. Genen met hetzelfde patroon zet je naast elkaar (<b>clustering</b>), zoals bij de gistcelcyclus. Dit is het antwoord op examenvraag 15 (welke genen brengen zenuw- en spiercellen tot expressie?). Valkuilen: je ziet alleen genen die op de chip staan, de cDNA-stap kan vertekenen, en geel betekent gelijk, niet uit.</p>",
          trick: ["P", "F"],
          result: "Een chip vol gekleurde stipjes: geel = gelijk, groen of rood = meer in één van de twee stalen.",
          confuse: [ { with: "RNA-seq", diff: "Microarray: alleen de genen op de chip, via hybridisatie; RNA-seq: alle RNA's, via sequencen en tellen." }, { with: "aCGH (array CGH)", diff: "Expressie-chip: cDNA van RNA (genexpressie); aCGH: genomisch DNA (kopieaantal)." } ],
          exam: "A DNA microarray compares the expression of thousands of genes between two samples by hybridizing differently labelled cDNAs to spots of known genes.",
          page: "../chapter_4/4.13_detecting_rna_proteins_cells.html"
        },
        {
          id: "rnaseq",
          name: "RNA-seq",
          full: "RNA sequencing (transcriptome sequencing)",
          problem: "Ik wil alle RNA's van een cel kennen en hoeveel van elk: het hele transcriptoom.",
          story: "<p>De letters van het DNA zeggen wat een cel kan doen; het RNA zegt wat ze nu doet. Alle RNA in een cel samen is het <b>transcriptome</b>. <b>RNA-seq</b> leest het in zes stappen: je isoleert al het RNA, je breekt het in stukken van sequencinggrootte, reverse transcriptase maakt er cDNA van (stabieler, en wat de machine kan lezen), je plakt adapters aan en vermenigvuldigt met PCR (een library), je sequencet diep met NGS (vele miljoenen reads), en je legt de reads op het referentiegenoom en telt ze per gen. Hoe meer reads op een gen, hoe meer RNA dat gen maakte. Je ziet ook welke <b>splice variants</b> en welke niet-coderende RNA's er zijn. Een valkuil voor RNA-seq én microarray: reverse transcriptase valt soms af bij een sterk gevouwen stuk RNA of een gemodificeerde nucleotide, zodat dat RNA ondergeteld wordt. Onderzoekers draaien dat om: waar het enzym stopt, zit de vouwing of de modificatie.</p>",
          trick: [],
          result: "Een telling van reads per gen voor alle genen, plus splicevormen en niet-coderende RNA's.",
          confuse: [ { with: "DNA microarray (expression)", diff: "RNA-seq leest alle RNA's (ook onbekende); een microarray ziet alleen de genen op de chip." }, { with: "qRT-PCR", diff: "RNA-seq: alle genen; qRT-PCR: één gen, zeer gevoelig." } ],
          exam: "RNA-seq converts all RNA to cDNA, sequences it deeply and counts the reads per gene, characterizing the entire collection of transcripts (the transcriptome) of a cell.",
          page: "../chapter_4/4.11_sequencing_applications.html"
        }
      ]
    },
    // ───────────────────────────── 7 PROTEIN THERE? ─────────────────────────────
    {
      id: "h7", n: 7, color: "#c2410c",
      q: "Protein there? Find one protein, or count the cells",
      qNl: "Is het eiwit er? Eén eiwit vinden, of de cellen tellen",
      nl: "RNA is maar de boodschap; het eiwit doet het werk, en de hoeveelheid eiwit volgt niet altijd het mRNA. Hier zoek je één eiwit met een antistof, of tel en sorteer je hele cellen. (Een onbekend eiwit identificeren door te wegen: massaspectrometrie, bak 3.)",
      items: [
        {
          id: "antibody",
          name: "Antibodies (primary and secondary)",
          full: "",
          problem: "Ik heb een middel nodig dat één bepaald eiwit tussen duizenden andere herkent.",
          story: "<p>Het afweersysteem van een dier maakt <b>antibodies</b> (antistoffen): Y-vormige eiwitten die één doelwit binden met hoge <b>affinity</b> (sterkte van binding) en <b>specificity</b> (ze binden dat doelwit en bijna niets anders). Om een antistof tegen jouw eiwit te krijgen, spuit je een muis, konijn, geit of kip in met het gezuiverde eiwit of met een kort stukje ervan (een <b>peptide</b>), en verzamel je de antistoffen uit het bloed. Je kunt ook een antistof gebruiken tegen een <b>tag</b> die je via klonen aan het eiwit hebt gehangen. In de praktijk werk je met twee: de <b>primary antibody</b> bindt jouw eiwit, de <b>secondary antibody</b> bindt de primaire antistof en draagt het label (radioactiviteit, een fluorofoor of een enzym zoals <b>horseradish peroxidase</b> dat een gekleurd of lichtgevend product maakt). Opgelet: <b>polyclonal</b> antistoffen (een mengsel dat verschillende plekjes, <b>epitopes</b>, op het eiwit herkent) kunnen ook met andere eiwitten reageren. Daarom altijd een controle: een extract van cellen zonder jouw eiwit.</p>",
          trick: ["A"],
          result: "Een gereedschap dat precies één eiwit grijpt, met een label dat je kunt zien.",
          confuse: [ { with: "Southern blot", diff: "Een antistof herkent een eiwit aan zijn vorm; een probe herkent DNA of RNA door basenparing." } ],
          exam: "An antibody binds one target protein with high affinity and specificity; in detection the primary antibody binds the protein and a labelled secondary antibody binds the primary.",
          page: "../chapter_4/4.13_detecting_rna_proteins_cells.html"
        },
        {
          id: "western",
          name: "Western blot (immunoblot)",
          full: "",
          problem: "Ik wil weten of eiwit X in mijn celextract zit, hoeveel, en hoe groot het is.",
          story: "<p>Je hebt een extract van cellen en vraagt: is mijn eiwit erbij? De <b>Western blot</b> (ook <b>immunoblot</b>) volgt het blot-recept met een antistof. (1) <b>SDS-PAGE</b>: de eiwitten worden op grootte gescheiden, met een marker ernaast. (2) <b>Transfer</b>: een elektrisch veld brengt de eiwitten uit de gel naar een <b>membrane</b>; een kleurstof zoals <b>Ponceau S</b> kan alle eiwitten en de marker tonen. (3) <b>Blocking</b>: je weekt het membraan in een eiwitrijke oplossing, bijvoorbeeld <b>BSA</b> (een goedkoop koeieneiwit), zodat antistoffen niet aan lege plekken kleven. (4) De <b>primary antibody</b> bindt jouw eiwit; wassen. (5) De <b>secondary antibody</b> met het label bindt de primaire; wassen. (6) Detectie: één band op de grootte van jouw eiwit. Altijd een controle zonder het eiwit meelopen, want polyklonale antistoffen kunnen kruisreageren. De naam is een woordspeling op Southern (DNA).</p>",
          trick: ["S", "A"],
          result: "Eén band op het membraan: het eiwit is aanwezig, met zijn grootte (kDa) en een idee van de hoeveelheid.",
          confuse: [ { with: "SDS-PAGE", diff: "SDS-PAGE toont alle eiwitten op grootte; de Western blot zoekt daarna één eiwit met een antistof." }, { with: "Flow cytometry (FACS idea)", diff: "Western: eiwit in een vermalen extract; flowcytometrie: hele cellen, één voor één." } ],
          exam: "A Western blot detects a specific protein using antibodies after the proteins have been separated by SDS-PAGE and transferred to a membrane.",
          page: "../chapter_4/4.13_detecting_rna_proteins_cells.html"
        },
        {
          id: "elisa",
          name: "ELISA",
          full: "Enzyme-linked immunosorbent assay",
          problem: "Ik wil snel meten hoeveel van een eiwit in een vloeistof zit (bv. bloed).",
          story: "<p>De studiepagina noemt <b>ELISA</b> maar kort, als vergelijking: denk eraan als een Western blot zonder gel. Een <b>ELISA</b> (enzyme-linked immunosorbent assay) is een test met antistoffen die een eiwit in een vloeibaar staal opspoort, in de putjes van een plastic plaat. De antistof grijpt het eiwit, een enzym aan de antistof maakt een kleur, en hoe sterker de kleur, hoe meer eiwit. Belangrijk voor de quiz: ELISA meet een eiwit en zegt niets over chromosomen. Wordt gevraagd hoe je een extra chromosoom (bv. trisomie 21) ziet, dan is ELISA fout en het karyotype juist.</p>",
          trick: ["A"],
          result: "Een kleur in een putje; hoe sterker, hoe meer van het eiwit in de vloeistof.",
          confuse: [ { with: "Western blot (immunoblot)", diff: "Western: eerst een gel, dus je ziet ook de grootte; ELISA: geen gel, alleen hoeveel in een vloeistof." }, { with: "Karyotype (Giemsa banding)", diff: "ELISA = eiwit; karyotype = chromosomen." } ],
          exam: "ELISA is an antibody-based test that detects a protein in a liquid sample in the wells of a plate; it gives no information about chromosomes.",
          page: "../chapter_4/4.12_detecting_dna_sequences.html"
        },
        {
          id: "flow",
          name: "Flow cytometry (FACS idea)",
          full: "",
          problem: "Ik wil tellen hoeveel cellen van een bepaald type in een bloedstaal zitten, en ze van elkaar onderscheiden.",
          story: "<p>Een Western blot vermaalt duizenden cellen tot één extract, dus je weet niet in welke cellen het eiwit zat. <b>Flow cytometry</b> (flowcytometrie: cyto = cel, metry = meten) houdt de cellen heel. Je maakt een vloeistof met losse cellen en zet het kenmerk dat je zoekt in de verf: met een fluorescente kleurstof of een fluorescent gelabelde antistof, bijvoorbeeld tegen een eiwit op het celoppervlak, of tegen DNA. De cellen gaan in een dunne stroom één voor één door een laserstraal, zoals auto's één voor één door een tolhuisje. Per cel meten detectoren het verstrooide licht (<b>light scatter</b>: grootte en vorm) en de fluorescentie (draagt de cel het gelabelde kenmerk?). Zo meet je duizenden cellen in enkele minuten. Gebruik: celtypes onderscheiden (soorten afweercellen), leukemie diagnosticeren door abnormale cellen in het bloed te vinden, het immuunsysteem opvolgen bij hiv of tijdens kankerbehandeling, en zien of cellen groeien, delen of sterven.</p>",
          trick: ["A", "F"],
          result: "Een puntenwolk (dot plot) waarin elke cel een punt is; gelabelde en ongelabelde populaties tel je apart.",
          confuse: [ { with: "Western blot (immunoblot)", diff: "Flowcytometrie: hele cellen één voor één; Western: eiwitten in een extract op een membraan." }, { with: "Mass spectrometry (MALDI, ESI, MS/MS)", diff: "Flowcytometrie meet licht van cellen; MS meet de m/z van ionen." } ],
          exam: "In flow cytometry cells pass individually through a laser beam while light scatter (size, shape) and fluorescence of tagged markers are measured, allowing rapid counting of cell types such as in leukemia diagnosis.",
          page: "../chapter_4/4.13_detecting_rna_proteins_cells.html"
        }
      ]
    },
    // ───────────────────────────── 8 CHANGE THE GENE ─────────────────────────────
    {
      id: "h8", n: 8, color: "#0f766e",
      q: "Change the gene: what happens then?",
      qNl: "Het gen veranderen: wat gebeurt er dan?",
      nl: "De beste manier om te weten wat een gen doet: verander het of zet het uit, en kijk wat er misgaat, zoals een zekering uittrekken om te zien welke lamp uitgaat. Alle methodes hier veranderen bewust het gen (of zijn mRNA); geen enkele is 100 % nauwkeurig.",
      items: [
        {
          id: "forward",
          name: "Forward genetics (random mutagenesis)",
          full: "",
          problem: "Ik heb een vreemd gedrag (fenotype) en wil weten welk gen erachter zit.",
          story: "<p>Bij <b>forward genetics</b> start je bij het <b>phenotype</b>: hoe een organisme eruitziet of werkt. Je behandelt cellen zodat ze willekeurige mutaties krijgen (<b>random mutagenesis</b>), bijvoorbeeld met straling of chemicaliën; in het labo kan ook een met opzet slordige PCR (andere zoutconcentratie, ongelijke hoeveelheden dNTPs) willekeurige mutanten maken. Dan zoek je (<b>screen</b>) de cellen met het gedrag dat je interesseert. Het syllabusvoorbeeld gaat over DNA-herstel: cellen die DNA niet goed herstellen, zijn gevoelig voor straling, dus je zoekt stralingsgevoelige mutanten. Daarna identificeer je het kapotte gen, bijvoorbeeld door <b>complementation</b> met een genomische bibliotheek: de kloon die het normale gedrag herstelt, draagt het gen. De richting is dus: van gedrag naar gen.</p>",
          trick: [],
          result: "De naam en sequentie van het gen dat verantwoordelijk is voor een gekend fenotype.",
          confuse: [ { with: "Reverse genetics", diff: "Forward: fenotype eerst → gen zoeken; reverse: gen eerst → veranderen → naar fenotype kijken." } ],
          exam: "Forward genetics starts from a phenotype: random mutants are screened (for example radiation-sensitive DNA repair mutants) and the responsible gene is then identified, for example by complementation.",
          page: "../chapter_4/4.05_libraries_and_genome_manipulation.html"
        },
        {
          id: "reverse",
          name: "Reverse genetics",
          full: "",
          problem: "Ik heb een gen in handen (gekend uit het genoom) en wil weten wat het doet.",
          story: "<p>Bij <b>reverse genetics</b> draai je de richting om: je start bij een gen waarvan je de sequentie al kent, en je vraagt wat het doet. Je verandert of verwijdert het gen met opzet en brengt het veranderde gen tot expressie <b>in vivo</b>, in een levende cel of een dier. Dan kijk je wat er verandert aan het fenotype. Het syllabusvoorbeeld: je vindt een nieuw eiwit omdat het bindt aan een gekend eiwit; je verwijdert zijn gen en kijkt wat er gebeurt. Een belangrijk punt: een gen op een plasmide wordt vaak niet op het normale niveau gemaakt, en om een functie echt uit te schakelen moet je de kopie op het chromosoom raken (bij een diploïd organisme allebei). Daarom gebruik je de genoomtechnieken van deze bak: RNAi, CRISPR of homologe recombinatie (knock-out muis).</p>",
          trick: [],
          result: "Het fenotype dat hoort bij het uitschakelen of veranderen van een gekend gen.",
          confuse: [ { with: "Forward genetics (random mutagenesis)", diff: "Reverse: gen → fenotype; forward: fenotype → gen." } ],
          exam: "Reverse genetics starts from a cloned gene: its sequence is altered or deleted, expressed in vivo, and the resulting change in phenotype is analysed.",
          page: "../chapter_4/4.05_libraries_and_genome_manipulation.html"
        },
        {
          id: "sdm",
          name: "Site-directed mutagenesis",
          full: "",
          problem: "Ik wil één gekozen letter in een gekloneerd gen veranderen om te zien wat dat met het eiwit doet.",
          story: "<p>Klonen maakte exacte kopieën, maar soms wil je net een fout op een gekozen plek. Dat heet <b>site-directed mutagenesis</b>: site = plaats, directed = gericht, mutagenesis = mutaties maken. Je brengt een vooraf bepaalde verandering aan in een gekloneerd gen, bijvoorbeeld één nucleotide, om het gen te veranderen of uit te schakelen. De syllabus zegt er niet meer over dan twee zinnen, zonder methode. (Alleen om het je voor te stellen, niet uit de syllabus: men maakt een primer met de gewenste foute letter erin en gebruikt die in een PCR, zodat alle kopieën de verandering dragen.) Het verschil met willekeurige mutagenese (straling, chemicaliën, slordige PCR): hier kies jij de plek en de letter.</p>",
          trick: [],
          result: "Een gekloneerd gen met precies de ene verandering die je koos.",
          confuse: [ { with: "Forward genetics (random mutagenesis)", diff: "Site-directed: één gekozen verandering; random: willekeurige mutaties overal." }, { with: "CRISPR-Cas9", diff: "Site-directed mutagenesis verandert een gekloneerd gen (plasmide); CRISPR knipt het gen in het genoom zelf." } ],
          exam: "Site-directed mutagenesis introduces a predefined nucleotide change at a chosen site of a cloned gene.",
          page: "../chapter_4/4.05_libraries_and_genome_manipulation.html"
        },
        {
          id: "transgenic",
          name: "Transgenic organism (transgenesis)",
          full: "",
          problem: "Ik wil een organisme een bepaald gen geven dat het eerst niet had, vaak van een andere soort.",
          story: "<p>Soms wil je niet iets afbreken, maar iets toevoegen: een specifiek gen, gericht en niet willekeurig, in het genoom van een organisme. Dat heet <b>transgenesis</b> (trans = over, genesis = maken), en het resultaat is een <b>transgenic organism</b>: het draagt een gen dat het vroeger niet had, vaak van een andere soort. Examenvraag 14 test dit: een rat met insulinegenen van een konijn is transgeen. De valstrikken: een bacterie behandeld met een stof die de genexpressie verandert, is niet transgeen (er komt geen nieuw gen bij); een varen gegroeid uit één wortelcel is niet transgeen (een kloon met dezelfde genen); en een mens die insuline krijgt die door E. coli gemaakt is, is niet transgeen (hij krijgt het eiwit, niet het gen; de bacterie met het menselijke insulinegen is wel transgeen). In hoofdstuk 2 kwamen transgene muizen voor die een oncogen tot overexpressie brengen.</p>",
          trick: [],
          result: "Een organisme met een vreemd gen in zijn genoom, dat dat gen ook gebruikt (en vaak doorgeeft).",
          confuse: [ { with: "Knockout mouse", diff: "Transgeen: er komt een gen bij; knock-out: een eigen gen wordt uitgeschakeld." } ],
          exam: "A transgenic organism carries a specific foreign gene introduced into its genome, for example a rat with rabbit insulin genes.",
          page: "../chapter_4/4.05_libraries_and_genome_manipulation.html"
        },
        {
          id: "rnai",
          name: "RNAi / siRNA",
          full: "RNA interference / small interfering RNA",
          problem: "Ik wil snel testen wat er gebeurt als een gen minder actief is, zonder het DNA te veranderen.",
          story: "<p>Planten, dieren en schimmels hebben een eigen systeem om genen stil te leggen: <b>RNA interference</b> (RNAi). Zo werkt het in de cel: er verschijnt een <b>double-stranded RNA</b> (dsRNA), wat zeldzaam is en vaak op een virus wijst. Het enzym <b>Dicer</b> knipt het in stukjes van ongeveer 21 nucleotiden: de <b>small interfering RNAs</b> (siRNAs). Een siRNA gaat in een eiwit van de <b>Argonaute</b>-familie; één streng wordt weggegooid, de andere blijft en zoekt het passende mRNA (A met U, G met C). Heeft ze het gevonden, dan breekt Argonaute het mRNA af of blokkeert het. Het gen staat nog in het DNA en wordt nog afgeschreven, maar zijn mRNA wordt nooit eiwit: <b>silencing</b>. Als werktuig bestel je synthetische siRNAs met de sequentie van jouw gen, al op de juiste maat, dus zonder Dicer. In de cel laden ze in Argonaute en het mRNA van jouw gen verdwijnt. De expressie daalt, maar niet per se tot nul: een <b>knock-down</b>, gedeeltelijk en tijdelijk. Met siRNA-bibliotheken kun je elk gen van een genoom één voor één testen.</p>",
          trick: ["P"],
          result: "Minder mRNA en dus minder eiwit van één gen (knock-down); het DNA blijft intact.",
          confuse: [ { with: "CRISPR-Cas9", diff: "siRNA vernietigt het mRNA (tijdelijk, DNA intact); CRISPR knipt het DNA zelf (blijvend)." } ],
          exam: "siRNAs guide Argonaute to a complementary mRNA, which is destroyed or blocked; this knocks down the gene temporarily while the DNA remains unchanged.",
          page: "../chapter_4/4.06_rnai_crispr_knockout_mice.html"
        },
        {
          id: "crisprbact",
          name: "CRISPR-Cas in bacteria (immune memory)",
          full: "Clustered regularly interspaced short palindromic repeats / CRISPR-associated protein",
          problem: "Hoe onthoudt een bacterie een virus dat haar eerder aanviel, zodat ze het de volgende keer kapot kan knippen?",
          story: "<p>Bacteriën worden aangevallen door virussen (bacteriofagen, hoofdstuk 3). Sommige bacteriën hebben een geheugen. Overleeft een bacterie een infectie, dan bewaart ze een stukje virus-DNA in een speciale regio van haar chromosoom: <b>CRISPR</b> (clustered regularly interspaced short palindromic repeats). Dat is een rij korte herhalingen (<b>repeats</b>), met daartussen de bewaarde virusstukjes, de <b>spacers</b>. De hele rij is de <b>CRISPR array</b>: het geheugen. De array wordt afgeschreven tot RNA en in stukjes geknipt, één per spacer: de <b>crRNAs</b> (CRISPR RNAs). Elk crRNA hangt aan een <b>Cas</b>-eiwit (CRISPR-associated), een nuclease die DNA knipt, en leidt het. Valt hetzelfde virus opnieuw aan, dan paart het crRNA met het passende virus-DNA en knipt Cas het kapot. Kort: een geheugen (spacer), een gids (crRNA) en een schaar (Cas). Wetenschappers beseften dat de gids elke sequentie kan zijn die zij kiezen.</p>",
          trick: ["P"],
          result: "Een bacterie die een virus herkent en zijn DNA kapotknipt bij een tweede aanval.",
          confuse: [ { with: "CRISPR-Cas9", diff: "In bacteriën: een natuurlijk afweersysteem tegen virussen; als werktuig: een zelfontworpen guide RNA richt Cas9 op elk gekozen gen." }, { with: "RNAi / siRNA", diff: "RNAi is een systeem van eukaryoten dat mRNA afbreekt; CRISPR-Cas is een bacterieel systeem dat DNA knipt." } ],
          exam: "In bacteria the CRISPR array stores spacers from viral DNA; transcribed crRNAs guide Cas nucleases to cut the matching viral DNA during a new infection.",
          page: "../chapter_4/4.06_rnai_crispr_knockout_mice.html"
        },
        {
          id: "crispr",
          name: "CRISPR-Cas9",
          full: "",
          problem: "Ik wil een gen in het genoom blijvend uitschakelen of precies veranderen, op een plek die ik kies.",
          story: "<p>De syllabus beschrijft <b>CRISPR-Cas9</b> als een moleculaire schaar met een GPS. De schaar is het eiwit <b>Cas9</b>; de GPS is een <b>guide RNA</b> (gRNA of sgRNA) dat jij ontwerpt met de sequentie van je doelwit. Je brengt guide RNA en Cas9 in de cel. Het guide RNA paart met de passende DNA-sequentie, zodat Cas9 precies daar zit, en Cas9 maakt een <b>double-strand break</b> (beide strengen geknipt). Cas9 knipt alleen; de cel herstelt, en dat bepaalt het resultaat. Route één: <b>NHEJ</b> (non-homologous end joining): de uiteinden worden zonder model aan elkaar geplakt, slordig, er gaan letters verloren of komen bij, en het gen is meestal kapot: goed voor een knock-out. Route twee: <b>homologous recombination</b>: geef je een stuk DNA mee met uiteinden die passen op beide kanten van de breuk, dan gebruikt de cel het als model en kopieert ze wat in het midden staat: een precieze verandering. Met twee guide RNAs maak je twee knippen: grote deletie of herschikking. Toepassingen: taaislijmziekte, sikkelcelanemie, sommige blindheid, <b>CAR-T</b>-cellen tegen kanker, gewassen, malariamuggen. Ethische vragen: embryo's en erfelijke veranderingen.</p>",
          trick: ["P"],
          result: "Een blijvende verandering in het DNA: een kapot gen (NHEJ) of een precieze aanpassing (homologe recombinatie met template).",
          confuse: [ { with: "RNAi / siRNA", diff: "CRISPR knipt het DNA (blijvend); siRNA breekt het mRNA af (tijdelijk, DNA intact)." }, { with: "Knockout mouse", diff: "CRISPR knipt een gekozen plek in cellen; de klassieke knock-out muis vervangt het gen door homologe recombinatie in ES-cellen en kweekt daar een heel dier uit." } ],
          exam: "In CRISPR-Cas9 a designed guide RNA provides sequence specificity and Cas9 creates a double-strand break; repair by NHEJ gives a knockout, repair by homologous recombination with a template gives a precise edit.",
          page: "../chapter_4/4.06_rnai_crispr_knockout_mice.html"
        },
        {
          id: "knockout",
          name: "Knockout mouse",
          full: "",
          problem: "Ik wil weten wat een gen doet in een heel zoogdier, met het defect in elke cel en erfelijk.",
          story: "<p>RNAi en CRISPR werken in cellen in een schaaltje. Om te zien wat een gen doet in een heel dier, moet elke cel de verandering dragen en moet ze doorgegeven worden. Dat doet de <b>knockout mouse</b>, met <b>homologous recombination</b> in ES-cellen en vachtkleur als zichtbare merker. (1) Kweek ES-cellen van een witte muis. (2) Breng een <b>targeting vector</b> in: het gen is vervangen door een resistentiegen tegen <b>G418</b> (een antibioticum dat zoogdiercellen doodt), met aan beide kanten DNA dat past op het genoom; in enkele cellen ruilt homologe recombinatie het gen voor de merker. (3) Selecteer op G418. (4) Spuit die ES-cellen in een <b>blastocyst</b> (een heel vroeg embryo, een holle bal van enkele honderden cellen) van een zwarte muis. (5) Plaats die in een zwarte draagmoeder. (6) De jongen zijn <b>chimeras</b>: zwart-wit gevlekt. (7) Kruis ze terug met zwarte muizen: witte jongen bewijzen dat de ES-cellen ook de <b>germ line</b> (kiembaan) maakten; ze zijn <b>heterozygous</b>. (8) Kruis die onderling: een kwart is <b>homozygous</b>, beide kopieën uit in elke cel: de knock-out muis.</p>",
          trick: [],
          result: "Een muis waarin beide kopieën van het gen in elke cel uitgeschakeld zijn, erfelijk; je bestudeert wat er misloopt.",
          confuse: [ { with: "Transgenic organism (transgenesis)", diff: "Knock-out: een eigen gen uitgeschakeld; transgeen: een vreemd gen toegevoegd." }, { with: "CRISPR-Cas9", diff: "Knock-out muis: homologe recombinatie in ES-cellen + kruisen; CRISPR: Cas9 knipt rechtstreeks een gekozen plek." } ],
          exam: "A knockout mouse is made by homologous recombination in ES cells, injection into a blastocyst, chimeras and breeding to homozygosity, to model the consequences of inactivating a particular gene.",
          page: "../chapter_4/4.06_rnai_crispr_knockout_mice.html"
        }
      ]
    }
  ],
  practice: [
    { q: "You have a tiny piece of 400-year-old dodo skin and want enough DNA to study one gene. Which technique increases the amount of DNA?", a: "PCR", why: "PCR maakt miljoenen kopieën van één stuk DNA; een gel sorteert alleen, hij maakt niet meer." },
    { q: "Which pairing is wrong: DNA ligase – cutting DNA; restriction enzyme – cutting DNA; reverse transcriptase – cDNA from mRNA; electrophoresis – separating DNA fragments?", a: "DNA ligase – cutting DNA", why: "Ligase plakt, het restrictie-enzym knipt. De andere drie paren kloppen." },
    { q: "You want to amplify the mRNA of a gene by PCR. What must happen first?", a: "Reverse transcription (cDNA)", why: "DNA-polymerase kopieert alleen DNA; reverse transcriptase maakt eerst cDNA van het RNA." },
    { q: "Which organism is transgenic: a rat with rabbit insulin genes, a fern grown from one root cell, or a human treated with insulin made by E. coli?", a: "Transgenic organism (the rat)", why: "Alleen de rat kreeg een vreemd gen in zijn genoom; de mens kreeg het eiwit, de varen is een kloon." },
    { q: "Fill in: ___ cells can give rise to any type of cell, whereas ___ cells give rise to a subset of cell types.", a: "Totipotent / pluripotent", why: "Volgens de syllabus: totipotent = elk celtype (ES-cellen), pluripotent = een deel (volwassen stamcellen)." },
    { q: "You cut a band out of an SDS-PAGE gel and want to know which protein it is. Which technique?", a: "Mass spectrometry", why: "Trypsine knipt het eiwit in peptiden, MS weegt ze (m/z) en de computer vergelijkt met wat het genoom voorspelt." },
    { q: "In a sequencing method, a nucleotide with a 3′ block is added, imaged, and then the block is removed so the next base can be added. Which method?", a: "Illumina sequencing", why: "Dat is een reversible terminator; een ddNTP van Sanger stopt de keten voor altijd." },
    { q: "You need to sequence through long repeated regions and want to detect methylation directly, in the field. Which technology?", a: "Nanopore sequencing", why: "Nanopore leest één lang molecuul via de stroom door een porie, ziet gemethyleerde C en is draagbaar (MinION)." },
    { q: "You have a new gene sequence and want to know what it resembles in the databases. Which tool, and is a high or low E value good?", a: "BLAST; a low E value", why: "BLAST zoekt gelijkaardige sequenties; de E-waarde is de kans op toeval, dus hoe lager hoe beter." },
    { q: "A patient may carry a mutation in one of hundreds of candidate protein-coding genes. Which sequencing strategy?", a: "Whole-exome sequencing (WES)", why: "WES leest alle exonen in één keer (1,5 % van het genoom); targeted is voor enkele genen, WGS leest veel onnodig DNA." },
    { q: "You want to know which bacteria live in a soil sample, most of which cannot be cultured. Which method?", a: "Metagenome sequencing", why: "Al het DNA uit het staal samen sequencen toont welke soorten er zijn en welke genen ze dragen, zonder kweken." },
    { q: "You want to know whether a patient has an extra copy of chromosome 21. Which technique gives a view of all chromosomes in dividing cells?", a: "Karyotype", why: "Metafasechromosomen kleuren met Giemsa en in paren sorteren toont meteen drie chromosomen 21; ELISA is een eiwittest." },
    { q: "In a leukaemia, a green probe for chromosome 4 and a red probe for chromosome 11 give a merged yellow signal. Which technique, and what does it show?", a: "FISH: a translocation 4;11", why: "Door de translocatie liggen de twee regio's naast elkaar, dus de kleuren smelten samen tot geel." },
    { q: "You want to find all regions that are deleted or duplicated anywhere in a tumour genome, without knowing where to look. Which technique?", a: "aCGH (array CGH)", why: "Tumor-DNA en referentie-DNA in twee kleuren op een genoombrede chip: de kleurverhouding toont winst en verlies overal." },
    { q: "Sample A crosses the qRT-PCR threshold at cycle 18, sample B at cycle 25. Which sample had more target RNA?", a: "Sample A (qRT-PCR)", why: "Meer start-RNA = minder cycli nodig om de drempel te halen." },
    { q: "Nerve cells and muscle cells express different genes. Which technique identifies the genes each cell type expresses most efficiently?", a: "DNA microarray (or RNA-seq)", why: "Eén chip meet duizenden genen tegelijk in twee kleuren; het examen verwacht de microarray." },
    { q: "You want to check whether protein X is present in a cell extract and how big it is. Which technique?", a: "Western blot", why: "SDS-PAGE sorteert op grootte, een antistof op het membraan vindt één eiwit: één band op de juiste grootte." },
    { q: "A doctor wants to count abnormal white blood cells in a blood sample to diagnose leukaemia. Which technique?", a: "Flow cytometry", why: "Cellen gaan één voor één door een laser; fluorescente antistoffen tonen welke cellen het merkteken dragen." },
    { q: "You want to reduce the expression of a gene temporarily without changing its DNA. Which method, and what is the result called?", a: "RNAi / siRNA: a knock-down", why: "siRNA laat Argonaute het mRNA afbreken; het DNA blijft intact en het effect is gedeeltelijk en tijdelijk." },
    { q: "Which component of CRISPR-Cas9 provides the sequence specificity, and what does Cas9 do at the target?", a: "The guide RNA; Cas9 makes a double-strand break", why: "Het guide RNA is de GPS die op het doelwit paart; Cas9 is de schaar, de herstelroute van de cel bepaalt het resultaat." }
  ]
};

/* the story card that answers each practice question, in order */
(function (c) { window.VH.practice.forEach(function (p, i) { if (c[i]) p.card = c[i]; }); })(['pcr','ligase','rt','transgenic','es','massspec','illumina','nanopore','blast','wgswes','metagenome','karyotype','fish','acgh','qrtpcr','microarray','western','flow','rnai','crispr']);
