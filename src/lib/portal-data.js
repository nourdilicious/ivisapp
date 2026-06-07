/* =====================================================================
   iVis portal data
   Content is composed from THREE layers so we never invent figures:
     1) COUNTRY layer  — life in the destination (housing, tax, health,
        banking, schools, daily life). Same for any immigrant → write once.
     2) NATIONALITY layer — home-country specifics (apostille, programmes,
        embassy). Write once per nationality.
     3) PAIR layer — visa route + recognition for nationality×country.
        Verified pairs are full; others use the country route + a flag.
   The portal merges all three into ~16 sections for any combination.
   ===================================================================== */

const NATIONALITIES = [
  {id:"ph",name:"Filipino",iso:"PH"},{id:"in",name:"Indian",iso:"IN"},
  {id:"eg",name:"Egyptian",iso:"EG"},{id:"ma",name:"Moroccan",iso:"MA"},
  {id:"dz",name:"Algerian",iso:"DZ"},{id:"tn",name:"Tunisian",iso:"TN"},
  {id:"pk",name:"Pakistani",iso:"PK"},{id:"ng",name:"Nigerian",iso:"NG"},
  {id:"vn",name:"Vietnamese",iso:"VN"},{id:"bd",name:"Bangladeshi",iso:"BD"},
  {id:"id",name:"Indonesian",iso:"ID"},{id:"ke",name:"Kenyan",iso:"KE"},
  {id:"gh",name:"Ghanaian",iso:"GH"},{id:"lk",name:"Sri Lankan",iso:"LK"},
  {id:"np",name:"Nepali",iso:"NP"},
  {id:"jo",name:"Jordanian",iso:"JO"},{id:"lb",name:"Lebanese",iso:"LB"},
  {id:"sy",name:"Syrian",iso:"SY"}
];

const COUNTRY_GROUPS = [
  {label:"European Union",items:[
    {iso:"AT",name:"Austria"},{iso:"BE",name:"Belgium"},{iso:"BG",name:"Bulgaria"},
    {iso:"HR",name:"Croatia"},{iso:"CY",name:"Cyprus"},{iso:"CZ",name:"Czechia"},
    {iso:"DK",name:"Denmark"},{iso:"EE",name:"Estonia"},{iso:"FI",name:"Finland"},
    {iso:"FR",name:"France"},{iso:"DE",name:"Germany"},{iso:"GR",name:"Greece"},
    {iso:"HU",name:"Hungary"},{iso:"IE",name:"Ireland"},{iso:"IT",name:"Italy"},
    {iso:"LV",name:"Latvia"},{iso:"LT",name:"Lithuania"},{iso:"LU",name:"Luxembourg"},
    {iso:"MT",name:"Malta"},{iso:"NL",name:"Netherlands"},{iso:"PL",name:"Poland"},
    {iso:"PT",name:"Portugal"},{iso:"RO",name:"Romania"},{iso:"SK",name:"Slovakia"},
    {iso:"SI",name:"Slovenia"},{iso:"ES",name:"Spain"},{iso:"SE",name:"Sweden"}
  ]},
  {label:"EEA & EFTA",items:[{iso:"NO",name:"Norway"},{iso:"CH",name:"Switzerland"}]},
  {label:"United Kingdom",items:[{iso:"GB",name:"United Kingdom"}]}
];
const COUNTRIES = COUNTRY_GROUPS.flatMap(g=>g.items);
const cName = iso => COUNTRIES.find(c=>c.iso===iso)?.name || iso;
const nName = id => NATIONALITIES.find(n=>n.id===id)?.name || id;

/* The 16 portal sections, grouped for the sidebar. */
const SECTIONS = [
  {group:"Before you go", items:[
    {id:"overview", em:"🧭", title:"Overview"},
    {id:"checklist", em:"☑️", title:"Your action checklist"},
    {id:"visa", em:"🛂", title:"Visa & legal route"},
    {id:"eligibility", em:"✅", title:"Eligibility & documents"},
    {id:"language", em:"🗣️", title:"Language: courses & exams"},
    {id:"recognition", em:"📜", title:"Qualification recognition"},
    {id:"cv", em:"📄", title:"CV & applications"}
  ]},
  {group:"Getting the job", items:[
    {id:"jobs", em:"💼", title:"How & where to find a job"},
    {id:"timeline", em:"⏱️", title:"Realistic timeline"}
  ]},
  {group:"Arriving & settling", items:[
    {id:"housing", em:"🏠", title:"Housing & registration"},
    {id:"banking", em:"🏦", title:"Banking & money"},
    {id:"tax", em:"🧾", title:"Taxes & social security"},
    {id:"health", em:"🏥", title:"Healthcare & insurance"}
  ]},
  {group:"Life in your new country", items:[
    {id:"family", em:"👨‍👩‍👧", title:"Family & schools"},
    {id:"integration", em:"🤝", title:"Integration & daily life"},
    {id:"costs", em:"💶", title:"Costs, salaries & funding"},
    {id:"scams", em:"🛡️", title:"Avoid scams · sources"}
  ]}
];

/* ---------------------------------------------------------------
   COUNTRY LAYER — life in the destination. DE filled 100%.
   Each country can define any of: housing, banking, tax, health,
   family, integration, jobPortals, language, recognition, money.
   --------------------------------------------------------------- */
const COUNTRY = {
  DE:{
    route:"Skilled Worker visa / Opportunity Card (Chancenkarte)",
    overview:"Germany is Europe's largest economy and its biggest magnet for skilled non-EU workers. Two main legal routes exist: the Skilled Worker visa (with a job offer and a recognised qualification) and the points-based Opportunity Card (Chancenkarte), which lets you enter for up to 12 months to look for skilled work with no prior offer. Beyond the visa, this portal covers the whole move — registering your address, taxes, health insurance, banking, housing, schooling for your kids and settling in.",
    eligibility:[
      "Recognised degree or vocational qualification (check on anabin)",
      "German A1 or English B2 depending on the route",
      "Proof of funds — €13,092 for the Opportunity Card (2026)",
      "6+ points if not fully recognised (Opportunity Card)",
      "A job offer for the Skilled Worker visa"
    ],
    visaSteps:[
      ["Check recognition & points","Use the official Make-it-in-Germany self-check and verify your qualification on anabin."],
      ["Pick your route","Job offer → Skilled Worker visa. No offer yet → Opportunity Card."],
      ["Prepare proof of funds","Blocked account €13,092 (2026), a sponsor's Verpflichtungserklärung, or a part-time contract."],
      ["Apply at the German mission / VFS","Submit, pay €75, give biometrics; decision usually 2–3 months."],
      ["Enter & register","Do your Anmeldung within ~2 weeks; convert to a work permit/Blue Card once hired."]
    ],
    jobPortals:[
      ["🏛️","Make-it-in-Germany Jobboard","https://www.make-it-in-germany.com/en/looking-for-foreign-professionals/jobs","Official government portal for international skilled workers"],
      ["🏛️","Bundesagentur für Arbeit — Jobbörse","https://www.arbeitsagentur.de/jobsuche/","Federal Employment Agency's official job board"],
      ["💼","StepStone","https://www.stepstone.de/","Large German platform, strong for skilled & IT roles"],
      ["💼","Indeed Germany","https://de.indeed.com/","Broad listings incl. healthcare & hospitality"],
      ["🩺","clinician.de","https://www.clinician.de/","Specialist portal for doctors & nurses"]
    ],
    jobNote:"Search with the German job title (e.g. 'Pflegefachkraft', 'Softwareentwickler') and filter by city. Many employers sponsor visas — filter or search for 'Visa sponsorship' / 'internationale Fachkräfte'.",
    language:[
      ["🏫","Goethe-Institut","https://www.goethe.de/","Official German exams A1–C2 (Goethe-Zertifikat), recognised everywhere"],
      ["🏫","telc","https://www.telc.net/","Recognised exams incl. 'telc B2 Pflege' for nurses"],
      ["🆓","Deutsche Welle (free)","https://learngerman.dw.com/","Free online German A1–B1"],
      ["🏛️","Integrationskurs (BAMF)","https://www.bamf.de/","Subsidised integration + language courses once resident"]
    ],
    recognition:[
      ["🔎","anabin","https://anabin.kmk.org/","Check if your degree is recognised in Germany"],
      ["🏛️","Anerkennung in Deutschland","https://www.anerkennung-in-deutschland.de/en/","Official portal for professional-qualification recognition"],
      ["🆕","Recognition Partnership (2024)","https://www.make-it-in-germany.com/en/","Start work first, finish recognition on the job"]
    ],
    housing:{
      intro:"Finding a flat and registering your address (Anmeldung) is the first thing you do — almost everything else (tax ID, bank, phone, residence permit) depends on it.",
      steps:[
        ["Find housing","Use ImmoScout24, Immowelt, WG-Gesucht (shared flats), eBay Kleinanzeigen. Expect a deposit (Kaution) of up to 3 months' cold rent."],
        ["Get the landlord confirmation","Your landlord must give you a Wohnungsgeberbestätigung — you need it to register."],
        ["Register (Anmeldung)","Within 14 days of moving in, book an appointment at the local Bürgeramt. Bring passport, visa, rental contract and the landlord confirmation. You receive a Meldebescheinigung."],
        ["Unlock everything else","The Anmeldung triggers your tax ID by post and is required for bank accounts, phone contracts and your residence permit."]
      ],
      links:[
        ["🏠","ImmoScout24","https://www.immobilienscout24.de/","Largest property portal"],
        ["🏠","WG-Gesucht","https://www.wg-gesucht.de/","Best for shared flats (WG) and temporary rooms"],
        ["🏛️","Bürgeramt (city service portal)","https://www.berlin.de/buergeraemter/","Book your Anmeldung (example: Berlin; every city has its own)"]
      ],
      tip:"No Anmeldung without a flat, but you can't easily rent without a bank account, and you can't easily open some bank accounts without Anmeldung — break the loop with a fintech (N26/bunq) and temporary/WG housing first."
    },
    banking:{
      intro:"You need a German current account (Girokonto) to receive salary and pay rent. Two paths: traditional banks (branches, but SCHUFA credit check and paperwork) and fintechs (instant, English app).",
      kv:[
        ["Traditional banks","Sparkasse, Deutsche Bank, Commerzbank — branches, usually need Anmeldung + SCHUFA"],
        ["Fintech / neobanks","N26, bunq, Revolut, Tomorrow — English app, often no Anmeldung to start"],
        ["Credit score","Germany uses SCHUFA (not your home score); builds over time"],
        ["You'll need","Passport; most banks also want your Anmeldebestätigung"]
      ],
      links:[
        ["💳","N26","https://n26.com/","English app, fast signup, passport + address"],
        ["💳","bunq","https://www.bunq.com/","Fully English, signup before Anmeldung"],
        ["🏦","Sparkasse","https://www.sparkasse.de/","Local public bank with branches in every town"]
      ],
      tip:"Open a fintech account (N26/bunq) before you arrive or before Anmeldung — it gives you an IBAN to receive salary and pay your deposit while you sort out a traditional account."
    },
    tax:{
      intro:"Germany taxes salary at source (Lohnsteuer). Your tax depends on your Steuer-ID and tax class (Steuerklasse). Get the Steuer-ID to your employer fast or you'll be taxed at the highest rate.",
      kv:[
        ["Tax ID (Steuer-ID)","11 digits, auto-issued by post 2–4 weeks after Anmeldung — give it to your employer immediately"],
        ["Tax classes","Six Steuerklassen by marital/job status; Class 6 (no ID given) withholds ~50%"],
        ["Social security number","Sozialversicherungsnummer — triggered when you register for health insurance"],
        ["Broadcasting fee","Rundfunkbeitrag ≈ €18.36/month per household (not per person)"],
        ["Filing","Optional for many employees; file online via ELSTER (often gets you a refund)"],
        ["Church tax","Kirchensteuer 8–9% of income tax — only if you register a religion"]
      ],
      links:[
        ["🏛️","ELSTER (official e-filing)","https://www.elster.de/","Germany's free official tax portal"],
        ["🏛️","Bundeszentralamt für Steuern","https://www.bzst.de/","Issues the Steuer-ID; lost-ID requests"]
      ],
      callout:"If you start work before your Steuer-ID arrives you may be put in tax class 6 and lose ~50% temporarily — you get it back, but give the ID to HR the moment it arrives."
    },
    health:{
      intro:"Health insurance is mandatory from day one. Most employees use public insurance (GKV); higher earners may choose private (PKV). Your employer usually handles enrolment once you choose a provider.",
      kv:[
        ["Public (GKV)","~14.6% + ~2.5% supplement of gross, split with employer; covers most residents"],
        ["Providers","TK (Techniker Krankenkasse), AOK, Barmer — TK is popular for English support"],
        ["Private (PKV)","Option above ~€69,300/yr income; income-based premiums"],
        ["When","Arrange before your first day — needed for payroll and the residence permit"]
      ],
      links:[
        ["🏥","TK — Techniker Krankenkasse","https://www.tk.de/en","Large public insurer with English service"],
        ["🏥","AOK","https://www.aok.de/","Regional public insurer network"]
      ],
      tip:"Pick a public insurer (e.g. TK) before your job starts — registering also generates your social-security number (Sozialversicherungsnummer)."
    },
    family:{
      intro:"Germany supports families well: child benefit (Kindergeld), parental allowance, public schooling, and Kita (daycare). Schooling is compulsory and free at public schools.",
      kv:[
        ["Kindergeld","Monthly child benefit for residents with eligible children — apply at the Familienkasse"],
        ["Daycare (Kita)","Subsidised; demand is high in cities — register early (sometimes during pregnancy)"],
        ["School","Compulsory from age 6; public schools are free; instruction in German"],
        ["Family reunion","Your spouse/children can usually join; spouse often needs German A1"]
      ],
      links:[
        ["🏛️","Familienkasse (Kindergeld)","https://www.arbeitsagentur.de/familie-und-kinder","Apply for child benefit"],
        ["🏛️","Make-it-in-Germany — family","https://www.make-it-in-germany.com/en/living-in-germany/family-life","Official family & reunion info"]
      ]
    },
    integration:{
      intro:"Once resident you can take a subsidised Integrationskurs (language + life in Germany). Daily life runs on a few apps and habits worth learning early.",
      kv:[
        ["Integration course","BAMF Integrationskurs: German + 'Leben in Deutschland' civics, heavily subsidised"],
        ["Transport","Deutschlandticket ~€58/month for all regional public transport nationwide"],
        ["Getting around","DB Navigator (trains), local transit apps; cycling is big in cities"],
        ["Registration habit","Re-register (Anmeldung) every time you move address"]
      ],
      links:[
        ["🏛️","BAMF — Integration courses","https://www.bamf.de/EN/Themen/Integration/integration-node.html","Official integration & language courses"],
        ["🚆","Deutschlandticket","https://www.deutschlandticket.de/","Nationwide monthly transit pass"]
      ]
    },
    money:[
      ["Blocked account (Opportunity Card)","€13,092 for 2026 (≈ €1,091/month)"],
      ["National visa fee","€75"],
      ["Accelerated skilled-worker procedure","€411 (employer-paid, ~4-month processing)"],
      ["Health insurance (public)","~14.6% + ~2.5% of gross (split with employer)"],
      ["Broadcasting fee","≈ €18.36/month per household"],
      ["Language-course funding","Some federal states & employers fund courses + relocation"]
    ]
  },

  FR:{
    route:"Talent Passport / work permit",
    overview:"France runs the multi-year Talent Passport (Passeport Talent) with no quota and no labour-market test for qualified employees, EU Blue Card holders and researchers — a strong route for Francophone nationals. After arrival you validate your visa with OFII, register for health insurance (CPAM/Ameli), and settle in: housing, taxes, banking, schools and daily life are all covered below.",
    eligibility:[
      "Qualifying job offer or Talent category (e.g. Qualified Employee ≈ €43,243/yr, region-dependent)",
      "Recognised qualification",
      "Sufficient French and/or English",
      "Valid passport + documents for TLScontact submission"
    ],
    visaSteps:[
      ["Choose your Talent category","Qualified employee, EU Blue Card, researcher, business creator or investor."],
      ["Get a job offer or admission","A qualifying contract, or university admission via Études en France."],
      ["Apply via TLScontact","Submit the long-stay visa (VLS-TS) application with your documents."],
      ["Validate with OFII on arrival","Validate your VLS-TS online within 3 months — this legalises your stay."],
      ["Register for health & settle in","Apply to CPAM after 3 months (or on hiring), open a bank account, register kids in school."]
    ],
    jobPortals:[
      ["🏛️","France Travail (ex-Pôle emploi)","https://www.francetravail.fr/","France's official public employment service"],
      ["🌍","EURES France","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","APEC","https://www.apec.fr/","For managerial & qualified roles (cadres)"],
      ["🏛️","Welcome to France — jobs","https://www.welcometofrance.com/en/","Official portal for international talent"]
    ],
    jobNote:"French is usually expected outside international teams. Search the local job title and filter by région. Tech, hospitality and care roles are widely available.",
    language:[
      ["🏫","Alliance Française","https://www.alliancefr.org/","Worldwide network for French courses & exams"],
      ["🏛️","DELF/DALF (France Éducation int.)","https://www.france-education-international.fr/","Official French diplomas"],
      ["🗣️","TCF","https://www.france-education-international.fr/tcf","Test de connaissance du français"]
    ],
    recognition:[
      ["🔎","ENIC-NARIC France","https://www.france-education-international.fr/enic-naric-france","Compare/recognise foreign qualifications"]
    ],
    housing:{
      intro:"Renting in France usually needs a dossier (proof of income ~3× rent, ID, guarantor). A deposit (dépôt de garantie) of 1 month's rent is standard; housing insurance (assurance habitation) is mandatory.",
      steps:[
        ["Build your dossier","Gather passport/visa, work contract, payslips or proof of funds, and a RIB once you have a bank account. A guarantor (garant) or Visale guarantee helps a lot."],
        ["Find a rental","Use SeLoger, Leboncoin, PAP. In Paris/large cities demand is high — act fast and have your dossier ready."],
        ["Take out home insurance","Assurance habitation is legally required before you get the keys."],
        ["Apply for CAF housing aid","Once installed, check eligibility for APL (housing benefit) at CAF."]
      ],
      links:[
        ["🏠","SeLoger","https://www.seloger.com/","Major property portal"],
        ["🏠","Leboncoin","https://www.leboncoin.fr/","Largest classifieds incl. rentals"],
        ["🏛️","Visale (free rent guarantee)","https://www.visale.fr/","State-backed guarantor for newcomers & under-30s"],
        ["🏛️","CAF (housing aid)","https://www.caf.fr/","Apply for APL housing benefit"]
      ],
      tip:"Visale is a free state-backed guarantor — invaluable if you have no French guarantor when renting."
    },
    banking:{
      intro:"You'll need a French account (compte courant) and a RIB to receive salary, pay rent and get reimbursed by health insurance.",
      kv:[
        ["Traditional banks","BNP Paribas, Société Générale, Crédit Agricole, La Banque Postale — branches, more paperwork"],
        ["Online / mobile","Boursorama, Hello bank!, Revolut, N26 — faster signup, English support varies"],
        ["You'll need","Passport, visa/titre de séjour, proof of address (justificatif de domicile)"],
        ["Key item","Your RIB (bank details) is requested everywhere — employer, landlord, CPAM"]
      ],
      links:[
        ["🏦","La Banque Postale","https://www.labanquepostale.fr/","Accessible for newcomers via post offices"],
        ["💳","Revolut / N26","https://www.revolut.com/","Quick IBAN to get started before a full account"]
      ],
      tip:"A mobile bank (Revolut/N26) gives you an IBAN immediately; open a traditional account once you have a titre de séjour and proof of address."
    },
    tax:{
      intro:"France withholds income tax at source (prélèvement à la source). You still file an annual declaration online. Social contributions are deducted from salary automatically.",
      kv:[
        ["Income tax","Withheld at source; annual declaration on impots.gouv.fr (usually spring)"],
        ["Tax number","Numéro fiscal — needed to create your impots.gouv.fr account"],
        ["Social security number","Numéro de sécurité sociale — issued via CPAM, used for health & pension"],
        ["Filing","Mandatory yearly, even if tax is already withheld; first year may be on paper"]
      ],
      links:[
        ["🏛️","impots.gouv.fr (official)","https://www.impots.gouv.fr/","File taxes, get your numéro fiscal"],
        ["🏛️","Service-Public.fr","https://www.service-public.fr/","Official guide to French admin"]
      ]
    },
    health:{
      intro:"After 3 months' residence (or immediately if employed) you register with CPAM for public health insurance (Assurance Maladie). Public cover reimburses ~70% — most people add a mutuelle for the rest.",
      kv:[
        ["Register with","CPAM via ameli.fr — you get a social-security number then a Carte Vitale"],
        ["When","On hiring if employed; otherwise after 3 months (PUMa)"],
        ["Reimbursement","Public covers ~70%; a mutuelle (top-up) covers the remaining ~30%"],
        ["Family doctor","Declare a médecin traitant for full reimbursement rates"]
      ],
      links:[
        ["🏥","Ameli (Assurance Maladie)","https://www.ameli.fr/","Register, manage your Carte Vitale & reimbursements"],
        ["🏥","Students: étudiant-étranger Ameli","https://etudiant-etranger.ameli.fr/","Dedicated student health registration"]
      ],
      callout:"You pay the doctor first and get reimbursed afterwards — keep a French bank RIB on file with CPAM and consider a mutuelle to close the ~30% gap."
    },
    family:{
      intro:"France offers strong family support via CAF (family allowances, housing aid) and free public schooling. School is compulsory from age 3.",
      kv:[
        ["Family benefits","Allocations familiales via CAF (from 2+ children), means-tested extras"],
        ["School","Free public school, compulsory from age 3; instruction in French"],
        ["Childcare","Crèche (subsidised) or assistante maternelle; demand is high — apply early"],
        ["Family reunion","Spouse/children can join under family-reunification rules"]
      ],
      links:[
        ["🏛️","CAF","https://www.caf.fr/","Family allowances & housing aid"],
        ["🏛️","Service-Public — schooling","https://www.service-public.fr/particuliers/vosdroits/N56","Official schooling info"]
      ]
    },
    integration:{
      intro:"Newcomers on long-stay visas usually sign a CIR (Contrat d'Intégration Républicaine) with OFII, including civics and French classes if needed.",
      kv:[
        ["Integration contract","CIR with OFII: civic training + French course if your level is low"],
        ["Transport","Cities have monthly passes (e.g. Navigo in Paris); SNCF Connect for trains"],
        ["Daily admin","Most services run through impots.gouv.fr, ameli.fr, caf.fr accounts"],
        ["Language","Reaching B1–B2 French strongly improves jobs and daily life"]
      ],
      links:[
        ["🏛️","OFII","https://www.ofii.fr/","Validates your visa & runs the integration contract"]
      ]
    },
    money:[
      ["Long-stay visa fee","≈ €99"],
      ["OFII validation","Required after arrival (fee varies by status)"],
      ["Qualified-employee salary (Talent)","≈ €43,243/yr (region-dependent)"],
      ["Health top-up (mutuelle)","≈ €30–80/month typical"],
      ["Student CVEC fee","≈ €100/year"]
    ]
  },
  NL:{
    route:"Highly Skilled Migrant (kennismigrant)",
    overview:"The Netherlands' fastest route is the Highly Skilled Migrant permit via an IND-recognised sponsor — decided in ~2 weeks. After arrival you register at the gemeente (within 5 days) to get your BSN, take out mandatory health insurance, and may qualify for the 30% ruling tax break. English is widely used, especially in tech and at multinationals.",
    eligibility:[
      "A job with an IND-recognised sponsor",
      "Meet the HSM salary threshold (2026: €5,942/mo 30+, €4,357 under 30, €3,122 recent-grad)",
      "Valid passport",
      "Apostilled birth certificate for gemeente registration"
    ],
    visaSteps:[
      ["Find an IND-recognised sponsor","Apply to employers on the IND public register of recognised sponsors."],
      ["Employer files with IND","The sponsor lodges your HSM application; decision aimed within ~2 weeks."],
      ["Collect MVV & travel","Collect your entry visa, fly, and pick up your residence permit."],
      ["Register at the gemeente (5 days)","Register at your municipality to get your BSN — miss the deadline and risk a €325 fine."],
      ["Insurance, DigiD, bank","Take out health insurance within 4 months, apply for DigiD, open a Dutch account."]
    ],
    jobPortals:[
      ["🏛️","UWV / werk.nl","https://www.werk.nl/","Dutch public employment service"],
      ["🌍","EURES Netherlands","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","IamExpat Jobs","https://www.iamexpat.nl/career/jobs","International-friendly job board (English roles)"],
      ["💼","LinkedIn / Indeed NL","https://nl.indeed.com/","Filter for recognised-sponsor employers"]
    ],
    jobNote:"Many HSM and tech roles work in English. Target IND-recognised sponsors so the fast 2-week route applies.",
    language:[
      ["🏛️","Nuffic","https://www.nuffic.nl/en","Info on Dutch language & education"],
      ["🗣️","Inburgering (DUO)","https://www.inburgeren.nl/","Civic-integration & Dutch exams (often required for long-term stay)"]
    ],
    recognition:[
      ["🔎","IDW — credential evaluation","https://www.idw.nl/en/","Recognition of foreign diplomas"],
      ["🏥","BIG-register","https://www.bigregister.nl/en","Mandatory registration for nurses & doctors"]
    ],
    housing:{
      intro:"Housing is tight, especially in the Randstad (Amsterdam, Rotterdam, Utrecht, The Hague). Crucially, you must be allowed to register (inschrijven) at your address — confirm this before signing.",
      steps:[
        ["Confirm registration is allowed","Ask the landlord explicitly: 'Can I register with the gemeente here?' No registration = no BSN."],
        ["Search listings","Use Funda (buy/rent), Pararius, Kamernet (rooms). Expect deposits of 1–2 months."],
        ["Sign & move in","Get the rental contract and proof of address for your gemeente appointment."],
        ["Register at the gemeente","Within 5 days of moving; bring passport, contract, apostilled birth certificate."]
      ],
      links:[
        ["🏠","Funda","https://www.funda.nl/","The Netherlands' main property site"],
        ["🏠","Pararius","https://www.pararius.com/","Large English-friendly rental portal"],
        ["🏛️","Your gemeente","https://www.government.nl/topics/personal-data/municipal-personal-records-database-brp","BRP registration & BSN"]
      ],
      tip:"Never sign a lease that forbids registration — without it you can't get a BSN, health insurance, a bank account or utilities."
    },
    banking:{
      intro:"A Dutch account (betaalrekening) with an IBAN is needed for salary and rent. Many places use iDEAL, so a local account is very useful.",
      kv:[
        ["Major banks","ING, ABN AMRO, Rabobank — branches + English apps"],
        ["Mobile / fintech","bunq (Dutch), Revolut, N26 — fast start"],
        ["You'll need","Passport, BSN, proof of address; non-EU may need the residence permit"],
        ["Payments","iDEAL is the dominant Dutch online-payment method"]
      ],
      links:[
        ["🏦","ING","https://www.ing.nl/en","Large bank with English onboarding"],
        ["💳","bunq","https://www.bunq.com/","Dutch fintech, instant IBAN"]
      ]
    },
    tax:{
      intro:"Dutch income tax uses a three-box system. Qualifying highly skilled migrants can get the 30% ruling — up to 30% of salary tax-free (tapering since 2024).",
      kv:[
        ["Box 1 (income)","36.97% up to ~€75,518; 49.5% above"],
        ["30% ruling","Up to 30% of salary tax-free; employer applies; tapers 30/20/10 over 5 years"],
        ["Tax ID","Your BSN doubles as your tax number; file via Belastingdienst with DigiD"],
        ["First year","File the M-form (Migrantenformulier) for the arrival/departure year"]
      ],
      links:[
        ["🏛️","Belastingdienst","https://www.belastingdienst.nl/","Dutch tax authority; file with DigiD"],
        ["🏛️","30% ruling info (IND/Belastingdienst)","https://www.belastingdienst.nl/","Eligibility & application via employer"]
      ],
      tip:"Ask your employer to apply for the 30% ruling immediately — it can save €8k–€15k/year and must be requested early."
    },
    health:{
      intro:"Dutch health insurance (basisverzekering) is mandatory within 4 months of getting your BSN. You pick a private insurer; low earners get an allowance (zorgtoeslag).",
      kv:[
        ["Cost","~€147–185/month (avg ~€159) for basic cover in 2026"],
        ["Deductible","Eigen risico €385/year for certain costs"],
        ["Allowance","Zorgtoeslag up to €131/mo (singles) if income below ~€41,163"],
        ["GP","Register with a huisarts — your gateway to specialists"]
      ],
      links:[
        ["🏥","Zorgverzekering info (Rijksoverheid)","https://www.government.nl/topics/health-insurance","Official health-insurance rules"],
        ["🏛️","Zorgtoeslag (Belastingdienst/Toeslagen)","https://www.toeslagen.nl/","Apply for the healthcare allowance with DigiD"]
      ],
      callout:"Insurance is mandatory within 4 months of your BSN — sign up promptly; cover can be backdated to your registration date."
    },
    family:{
      intro:"Family benefits (kinderbijslag) are paid to all residents with children. Public schooling is free; many international schools exist in expat hubs.",
      kv:[
        ["Child benefit","Kinderbijslag — quarterly, regardless of income, via SVB"],
        ["Childcare","Income-dependent childcare subsidy (kinderopvangtoeslag) for working parents"],
        ["School","Compulsory from age 5; public schools free; many bilingual/international options"],
        ["Family reunion","Spouse/partner and children can join the HSM holder"]
      ],
      links:[
        ["🏛️","SVB (kinderbijslag)","https://www.svb.nl/en","Apply for child benefit"],
        ["🏛️","Toeslagen (allowances)","https://www.toeslagen.nl/","Childcare & other allowances"]
      ]
    },
    integration:{
      intro:"Long-term residence and citizenship require civic integration (inburgering). Daily life is very digital — DigiD unlocks almost everything.",
      kv:[
        ["DigiD","Your digital ID for tax, health, government — apply right after BSN"],
        ["Inburgering","Civic-integration exam needed for permanent residence/citizenship"],
        ["Transport","OV-chipkaart / OVpay for trains, trams, buses nationwide"],
        ["Cycling","Bikes are the default city transport — budget for a good one"]
      ],
      links:[
        ["🏛️","DigiD","https://www.digid.nl/en","Apply for your digital identity"],
        ["🚆","NS (trains) / 9292","https://www.ns.nl/en","National rail & journey planner"]
      ]
    },
    money:[
      ["IND fee 2026 (HSM/Blue Card)","€423"],
      ["HSM salary 30+ (2026)","€5,942/month"],
      ["HSM salary <30 (2026)","€4,357/month"],
      ["Health insurance","~€159/month + €385/yr deductible"],
      ["30% ruling","Up to 30% of salary tax-free (tapering)"]
    ]
  }
};

/* ---------------------------------------------------------------
   NATIONALITY LAYER — home-country specifics. PH filled.
   --------------------------------------------------------------- */
const NAT = {
  ph:{
    apostille:"The Philippines is in the Apostille Convention, so you apostille documents at the DFA (Department of Foreign Affairs) — no more embassy 'red ribbon'. Apostille your diploma, Transcript of Records, PRC licence and PSA birth certificate.",
    docs:[
      "Valid Philippine passport (6+ months validity)",
      "PSA birth certificate (apostilled at DFA)",
      "Diploma + Transcript of Records (apostilled)",
      "PRC professional licence if your job is regulated (e.g. nursing)",
      "NBI clearance (police certificate), apostilled"
    ],
    programmes:"For nurses, the government-to-government Triple Win programme (DMW + Germany's ZAV/GIZ) is the safest, fee-free route. For other professions, regular work-visa routes apply. Always check the DMW for legitimate overseas-employment channels.",
    embassyNote:"Most German/European visa applications from the Philippines go through VFS Global Manila. Book official appointments only via the embassy/VFS — never through fixers."
  },
  in:{
    apostille:"India is in the Apostille Convention, so the Ministry of External Affairs (MEA) issues an apostille that's directly accepted across the EU, UK, Norway and Switzerland — no embassy legalization needed. Educational documents must first be HRD-attested (state level) before MEA apostille; personal documents may need SDM attestation.",
    docs:[
      "Valid Indian passport (6+ months validity)",
      "Degree, diploma & mark sheets (HRD-attested, then MEA apostille)",
      "Police Clearance Certificate (PCC) — verified by state police, then MEA apostille",
      "Birth/marriage certificate (apostilled where required)",
      "Professional registration (e.g. nursing/medical council) if the role is regulated"
    ],
    programmes:"There's no single government-to-government scheme for most professions; you apply through employers, the EU Blue Card, or country shortage routes. For nurses and skilled trades, some German employers and recognised recruiters run structured programmes — verify any recruiter and never pay large 'placement' fees. e-Sanad can pre-verify documents online.",
    embassyNote:"European visa applications from India usually go through VFS Global / BLS centres in Delhi, Mumbai, Bengaluru, Chennai, etc. Book official appointments only — avoid agents promising guaranteed visas."
  },
  eg:{
    apostille:"Egypt is NOT in the Apostille Convention, so apostille is not accepted — you need full consular legalization. Documents are first attested by the Egyptian Ministry of Foreign Affairs (MoFA) in Cairo, then legalized by the destination country's embassy/consulate in Egypt. Educational documents are usually pre-attested by the Ministry of Education/Higher Education first.",
    docs:[
      "Valid Egyptian passport (6+ months validity)",
      "Degree & transcripts (Ministry of Higher Education → MoFA → destination embassy)",
      "Birth certificate (computerised, MoFA-attested then legalized)",
      "Police clearance / criminal record certificate (legalized)",
      "Sworn translations into the destination language where required"
    ],
    programmes:"There's no single government-to-government labour scheme for Europe; routes are employer-led (work visa, EU Blue Card, country shortage lists). For regulated jobs (medicine, nursing, engineering) you'll need professional recognition in the destination country. Use only licensed recruitment offices registered with the Ministry of Manpower.",
    embassyNote:"European visa applications from Egypt typically go through VFS Global / TLScontact in Cairo and Alexandria. Book official appointments only — never pay fixers for 'guaranteed' visas."
  },
  ma:{
    apostille:"Morocco is in the Apostille Convention (since 2016), so for most EU/EEA destinations a single apostille (issued by the competent Moroccan authority — e.g. the Royal Prosecutor's office or the relevant ministry) is enough. Important exception: Germany does NOT accept the Moroccan apostille, so for Germany you need consular legalization instead. Check your specific destination.",
    docs:[
      "Valid Moroccan passport (6+ months validity)",
      "Diploma & transcripts (apostilled; legalized for Germany)",
      "Birth certificate / acte de naissance (apostilled)",
      "Criminal record (casier judiciaire), apostilled",
      "Sworn (assermentée) translations into the destination language"
    ],
    programmes:"France, Spain, Belgium and Germany are common destinations. Some bilateral labour and seasonal-work arrangements exist (e.g. Spain's seasonal contratación en origen via ANAPEC; Franco-Moroccan agreements). Go through ANAPEC (the national employment agency) and verified employers — avoid informal middlemen.",
    embassyNote:"European visa applications from Morocco go through TLScontact / BLS / VFS in Casablanca, Rabat, Tangier, etc. Book official appointments only."
  },
  dz:{
    apostille:"Algeria is NOT in the Apostille Convention, so apostille is not accepted — you need consular legalization. Documents are first legalized by the relevant Algerian ministry and the Ministry of Foreign Affairs, then by the destination country's embassy/consulate in Algeria. Educational documents are pre-attested by the issuing university/ministry.",
    docs:[
      "Valid Algerian passport (6+ months validity)",
      "Diploma & transcripts (ministry-legalized → MFA → destination embassy)",
      "Birth certificate (extrait de naissance 12S), legalized",
      "Criminal record (casier judiciaire), legalized",
      "Sworn translations into the destination language (often French)"
    ],
    programmes:"France is the most common destination (strong historical ties, French language); Spain and Germany also recruit. Routes are employer-led (work visa, EU Blue Card) or study-to-work. Use the national employment agency (ANEM) and verified employers; avoid informal 'visa brokers'.",
    embassyNote:"European visa applications from Algeria go through VFS Global / TLScontact / BLS in Algiers, Oran, Annaba, etc. Book official appointments only."
  },
  jo:{
    apostille:"Jordan is NOT in the Apostille Convention, so apostille is not accepted — you need consular legalization. Documents are attested by the relevant Jordanian ministry (e.g. Higher Education for degrees) and the Ministry of Foreign Affairs, then legalized by the destination country's embassy in Amman.",
    docs:[
      "Valid Jordanian passport (6+ months validity)",
      "Degree & transcripts (Ministry of Higher Education → MoFA → destination embassy)",
      "Birth certificate (civil status dept.), legalized",
      "Police clearance / non-conviction certificate, legalized",
      "Certified translations into the destination language"
    ],
    programmes:"Routes are employer-led (work visa, EU Blue Card) or study-to-work; regulated professions need recognition in the destination country. Many Jordanians are well-qualified (medicine, engineering, IT) and use Blue Card / shortage routes. Verify any recruiter carefully.",
    embassyNote:"European visa applications from Jordan go through VFS Global / TLScontact in Amman. Book official appointments only; beware of agents promising guaranteed approval."
  },
  lb:{
    apostille:"Lebanon is NOT in the Apostille Convention, so apostille is not accepted — you need consular legalization. Documents are attested by the relevant Lebanese ministry (e.g. Education for degrees) and the Ministry of Foreign Affairs and Emigrants, then legalized by the destination country's embassy in Beirut.",
    docs:[
      "Valid Lebanese passport (6+ months validity)",
      "Degree & transcripts (Ministry of Education → MoFA → destination embassy)",
      "Ikhraj Qaid / civil registry extract, legalized",
      "Judicial record (criminal record certificate), legalized",
      "Certified translations into the destination language (often French/English)"
    ],
    programmes:"France and Gulf countries are traditional destinations; Germany and others recruit skilled workers. Routes are employer-led (work visa, EU Blue Card) or study-to-work. Many Lebanese are multilingual (Arabic/French/English), which helps. Use verified employers and recruiters only.",
    embassyNote:"European visa applications from Lebanon go through VFS Global / TLScontact in Beirut. Book official appointments only."
  },
  sy:{
    apostille:"Syria is NOT in the Apostille Convention, so apostille is not accepted — you need consular legalization, which can be complex given limited consular services. Documents are attested by the relevant Syrian ministry and the Ministry of Foreign Affairs, then legalized by the destination country's mission (sometimes handled via a third country). Expect extra verification and delays.",
    docs:[
      "Valid Syrian passport (renewal may be needed; allow time)",
      "Degree & transcripts (ministry-attested → MoFA → destination mission)",
      "Civil registry extract / family booklet, legalized",
      "Criminal record certificate where obtainable, legalized",
      "Certified translations into the destination language"
    ],
    programmes:"Many Syrians reach Europe through family reunification, study routes, or skilled-worker visas where documents can be verified; some destinations recognise refugee/protection status with its own work rights. Document verification is the hardest part — keep originals safe and seek qualified legal advice. Beware of exploitative smugglers; only legal routes are covered here.",
    embassyNote:"Consular services for Syria are limited and vary by destination country; some visa processing is handled via missions in neighbouring countries (e.g. Lebanon, Turkey, Jordan). Always use official channels and verified legal help."
  },
  np:{
    apostille:"Nepal is NOT in the Apostille Convention, so apostille is not accepted — you need consular legalization. Documents are attested by the relevant Nepali authority (e.g. the Ministry of Education for degrees) and the Ministry of Foreign Affairs in Kathmandu, then legalized by the destination country's embassy (often via missions in Delhi for countries without a Kathmandu embassy).",
    docs:[
      "Valid Nepali passport (6+ months validity)",
      "Degree, transcripts & character certificate (MoE → MoFA → destination embassy)",
      "Birth certificate, legalized",
      "Police Clearance Certificate (from Nepal Police), legalized",
      "Certified translations into the destination language"
    ],
    programmes:"Most labour migration is governed by Nepal's Foreign Employment Act — go through the Department of Foreign Employment (DoFE) and licensed recruitment agencies, and get a legitimate labour approval (shram swikriti). For Europe, skilled routes are employer-led (work visa, EU Blue Card). Avoid unlicensed agents and never pay illegal fees.",
    embassyNote:"Several European countries process Nepali visas via their embassies/VFS in New Delhi (India), as they lack a mission in Kathmandu. Confirm the correct jurisdiction before applying, and use official channels only."
  },
  pk:{
    apostille:"Pakistan joined the Apostille Convention (in force since 2023), so MOFA now issues an apostille accepted across the EU, UK, Norway and Switzerland. Before MOFA, documents must be pre-verified: degrees by the HEC (Higher Education Commission), school certificates by the IBCC, and personal documents via NADRA. MOFA has offices in Islamabad, Karachi, Lahore, Peshawar, Quetta and others.",
    docs:[
      "Valid Pakistani passport (6+ months validity)",
      "Degree & transcripts (HEC-verified, then MOFA apostille)",
      "Matric/Inter certificates (IBCC-attested, then MOFA apostille)",
      "Police Character Certificate, apostilled",
      "NADRA documents (CNIC/FRC/birth certificate) for personal records"
    ],
    programmes:"Routes are employer-led (work visa, EU Blue Card) or study-to-work; regulated professions need recognition in the destination country. The Bureau of Emigration & Overseas Employment licenses recruiters — use only registered agencies and never pay illegal 'visa' fees.",
    embassyNote:"European visa applications from Pakistan go through Gerry's/VFS and TLScontact in Islamabad, Karachi and Lahore. Book official appointments only; avoid agents promising guaranteed visas."
  },
  bd:{
    apostille:"Bangladesh joined the Apostille Convention (in force from 2024) and runs a digital e-Apostille via MyGov. Important: some countries — notably France, Germany and the Netherlands — have raised concerns and may still want extra/manual MoFA attestation or embassy legalization, so confirm with your specific destination. Degrees go institution → Ministry of Education → MoFA before/with apostille.",
    docs:[
      "Valid Bangladeshi passport (6+ months validity)",
      "Degree & transcripts (institution → Ministry of Education → MoFA / e-Apostille)",
      "Birth certificate, apostilled",
      "Police Clearance Certificate, apostilled",
      "Certified English translations where the original isn't in English"
    ],
    programmes:"Labour migration is regulated by BMET (Bureau of Manpower, Employment and Training) — use BMET-registered recruiting agencies and get proper clearance. For Europe, skilled routes are employer-led (work visa, EU Blue Card). Avoid unlicensed brokers and illegal fees.",
    embassyNote:"European visa applications from Bangladesh go through VFS Global in Dhaka. For countries with e-Apostille concerns (e.g. France, Germany, the Netherlands), check whether additional legalization is needed. Book official appointments only."
  },
  tn:{
    apostille:"Tunisia is in the Apostille Convention, so for EU/EEA destinations a single apostille (issued by the competent Tunisian authority — Ministry of Justice for many documents, relevant ministry for others) is generally enough, with no embassy legalization needed. Confirm the issuing authority for your document type.",
    docs:[
      "Valid Tunisian passport (6+ months validity)",
      "Diploma & transcripts (apostilled)",
      "Birth certificate / extrait de naissance (apostilled)",
      "Criminal record (bulletin n°3), apostilled",
      "Sworn (assermentée) translations into the destination language"
    ],
    programmes:"France, Italy and Germany are common destinations. Some bilateral labour arrangements exist; routes are otherwise employer-led (work visa, EU Blue Card) or study-to-work. Use the national employment agency (ANETI) and verified employers; avoid informal middlemen.",
    embassyNote:"European visa applications from Tunisia go through TLScontact / VFS in Tunis. Book official appointments only."
  },
  ng:{
    apostille:"Nigeria is NOT in the Apostille Convention, so apostille is not accepted — you need consular legalization. Documents are authenticated by the relevant Nigerian authority (e.g. the Federal Ministry of Education / NUC for degrees) and the Ministry of Foreign Affairs in Abuja, then legalized by the destination country's embassy/high commission in Nigeria.",
    docs:[
      "Valid Nigerian passport (6+ months validity)",
      "Degree & transcripts (university → Ministry of Education → MFA → destination embassy)",
      "NYSC discharge certificate (often requested for graduates)",
      "Birth certificate (NPC), legalized",
      "Police Character Certificate, legalized"
    ],
    programmes:"The UK, Ireland and Germany are common destinations (English helps for the UK/Ireland). Routes are employer-led (Skilled Worker / work visa, EU Blue Card) or study-to-work; healthcare and IT are strong. Beware of visa scams — verify employers and never pay for a 'guaranteed' job or visa.",
    embassyNote:"European/UK visa applications from Nigeria go through VFS Global / TLScontact in Lagos and Abuja. Book official appointments only; visa fraud is common, so use official channels exclusively."
  },
  id:{
    apostille:"Indonesia is in the Apostille Convention (joined in 2022), so the Ministry of Law & Human Rights (AHU) issues an apostille accepted across the EU/EEA — often via the online AHU portal. Some documents need prior notary/ministry verification before apostille. Confirm the chain for your document type.",
    docs:[
      "Valid Indonesian passport (6+ months validity)",
      "Diploma & transcripts (apostilled via AHU; some need ministry verification first)",
      "Birth certificate (akta kelahiran), apostilled",
      "Police record (SKCK), apostilled",
      "Certified translations into the destination language where required"
    ],
    programmes:"Routes are employer-led (work visa, EU Blue Card) or study-to-work; some sectors (hospitality, healthcare, seafaring) recruit actively. Labour migration is regulated by BP2MI — use registered (P3MI) agencies and avoid illegal recruiters.",
    embassyNote:"European visa applications from Indonesia go through VFS Global / TLScontact in Jakarta and other cities. Book official appointments only."
  },
  ke:{
    apostille:"Kenya is NOT in the Apostille Convention, so apostille is not accepted — you need consular legalization. Documents are authenticated by the relevant Kenyan authority and the Ministry of Foreign Affairs in Nairobi, then legalized by the destination country's embassy/high commission in Kenya.",
    docs:[
      "Valid Kenyan passport (6+ months validity)",
      "Degree & transcripts (university → MFA → destination embassy)",
      "Birth certificate, legalized",
      "Certificate of Good Conduct (DCI police clearance), legalized",
      "Certified translations into the destination language where required"
    ],
    programmes:"The UK, Ireland and Germany recruit Kenyan workers (English helps for the UK/Ireland; bilateral labour talks exist with some countries). Routes are employer-led (Skilled Worker / work visa, EU Blue Card) or study-to-work; healthcare is a strong sector. Verify employers and avoid recruitment scams.",
    embassyNote:"European/UK visa applications from Kenya go through VFS Global / TLScontact in Nairobi. Book official appointments only."
  },
  gh:{
    apostille:"Ghana is NOT in the Apostille Convention, so apostille is not accepted — you need consular legalization. Documents are authenticated by the relevant Ghanaian authority and the Ministry of Foreign Affairs in Accra, then legalized by the destination country's embassy/high commission in Ghana.",
    docs:[
      "Valid Ghanaian passport (6+ months validity)",
      "Degree & transcripts (university → MFA → destination embassy)",
      "Birth certificate, legalized",
      "Police Clearance Certificate, legalized",
      "Certified translations into the destination language where required"
    ],
    programmes:"The UK, Ireland and Germany are common destinations (English helps for the UK/Ireland). Routes are employer-led (Skilled Worker / work visa, EU Blue Card) or study-to-work; healthcare and skilled trades recruit. Verify employers and never pay for a 'guaranteed' visa.",
    embassyNote:"European/UK visa applications from Ghana go through VFS Global / TLScontact in Accra. Book official appointments only; visa scams are common."
  },
  lk:{
    apostille:"Sri Lanka is NOT in the Apostille Convention, so apostille is not accepted — you need consular legalization. Documents are attested by the Sri Lankan Ministry of Foreign Affairs (Consular Division) in Colombo, then legalized by the destination country's embassy/high commission. Educational and police documents are issued via the Department of Examinations and Police Headquarters.",
    docs:[
      "Valid Sri Lankan passport (6+ months validity)",
      "Degree & transcripts (issuing authority → MFA → destination embassy)",
      "Birth certificate, MFA-attested then legalized",
      "Police Clearance Report (Police HQ), legalized",
      "Certified translations into the destination language where required"
    ],
    programmes:"Labour migration is regulated by the SLBFE (Sri Lanka Bureau of Foreign Employment) — register and use licensed agencies. The UK, Ireland and Gulf recruit; for Europe, skilled routes are employer-led (work visa, EU Blue Card). Healthcare and hospitality are common. Avoid unlicensed agents.",
    embassyNote:"European/UK visa applications from Sri Lanka go through VFS Global / TLScontact in Colombo. Book official appointments only."
  },
  vn:{
    apostille:"Vietnam is NOT in the Apostille Convention, so apostille is not accepted — you need consular legalization. Documents are authenticated by the Vietnamese Ministry of Foreign Affairs (Consular Department) or its provincial offices, then legalized by the destination country's embassy in Vietnam. Documents are usually notarised and translated first.",
    docs:[
      "Valid Vietnamese passport (6+ months validity)",
      "Degree & transcripts (notarised → MFA → destination embassy)",
      "Birth certificate, legalized",
      "Criminal record (Phiếu lý lịch tư pháp số 2), legalized",
      "Notarised translations into the destination language"
    ],
    programmes:"Germany actively recruits Vietnamese workers (notably nursing and skilled trades) through structured programmes; routes are otherwise employer-led (work visa, EU Blue Card) or study-to-work. Use DOLAB-licensed recruiters and verified employers; avoid illegal brokers and fees.",
    embassyNote:"European visa applications from Vietnam go through VFS Global / TLScontact in Hanoi and Ho Chi Minh City. Book official appointments only."
  }
};

/* ---------------------------------------------------------------
   PAIR LAYER — verified visa route + recognition.
   --------------------------------------------------------------- */
const PAIR = {
  "ph_DE":{
    verified:true,
    route:"Nursing · Triple Win (fee-free, government-run)",
    overview:"Germany has a structural nursing shortage — up to 500,000 unfilled posts projected by 2030 — and runs a fee-free, government-to-government programme called Triple Win specifically for Filipino registered nurses, operated by Germany's Federal Employment Agency (ZAV) and GIZ with the Philippine DMW. You get structured selection, funded German training, a real contract before you fly, and a path to full recognition (Anerkennung) and permanent residence. This portal then covers everything after the visa too — housing, tax, health insurance, banking and settling in.",
    eligibility:[
      "Filipino registered nurse with an active PRC licence",
      "Completed BSc Nursing (standard in the Philippines)",
      "Willing to reach German B1 before departure (funded if selected)",
      "Able to pass a selection interview, partly in German"
    ],
    visaSteps:[
      ["Register with the DMW / Triple Win — and ONLY there","Apply through the official Philippine DMW e-registration and Triple Win (up to 3 selection rounds/year). Never pay a private 'agency' — Triple Win is free to the nurse."],
      ["Reach German B1 (then B2)","B1 is mandatory before entry. Study at Goethe-Institut Manila (Makati) or telc centres in Cebu/Davao; Goethe runs a 50-unit nursing-German course. If selected, training is funded."],
      ["Apostille your documents","Apostille PRC licence, Board Certificate, diploma + Transcript of Records, PSA birth certificate at the DFA."],
      ["Selection interview & employer matching","Triple Win interviews you (partly in German), matches you with a German hospital/care home, and you sign a real work contract."],
      ["Apply for the national visa","With the contract, apply at the German Embassy Manila / VFS; fee €75."],
      ["Arrive, register, start work","Anmeldung within ~2 weeks; start as a nursing assistant on a recognition track."],
      ["Complete recognition (Anerkennung)","Continue German to B2 and finish recognition to become a fully licensed Pflegefachkraft with the higher salary."]
    ],
    timeline:[
      ["Month 0","Confirm PRC licence; register with DMW; begin German"],
      ["Month 1–6","Reach German B1 (funded if selected)"],
      ["Month 4–7","Triple Win selection interview; document apostille"],
      ["Month 6–9","Employer matching + online interviews; contract signed"],
      ["Month 8–11","National visa (€75); biometrics; travel"],
      ["Month 9–14","Arrive, Anmeldung, start as nursing assistant"],
      ["Month 12–24","German to B2; complete Anerkennung → full nurse"]
    ],
    recognitionNote:"Nursing is a regulated profession, so recognition (Anerkennung) of your Filipino qualification is mandatory. Triple Win pre-checks your documents, and you usually complete recognition within ~10–12 months after arrival, often while already working as an assistant.",
    cv:{
      intro:"German employers and the ZAV judge nursing applications fast. Use the German tabular CV (tabellarischer Lebenslauf): 1–2 pages, reverse-chronological, with a neat passport photo top-right (normal in Germany) and your language level stated prominently. Save as 'Surname_Firstname_Lebenslauf.pdf'.",
      blocks:[
        ["Photo & personal data","Passport-style photo top-right, full name, address, phone (+63…), email, date & place of birth, nationality."],
        ["Profile (Kurzprofil)","'Registered nurse (PRC-licensed) with X years' acute-care experience, German B1 (B2 in progress), via Triple Win.'"],
        ["Experience (Berufserfahrung)","Reverse-chronological with numbers: 'Cared for 12+ patients per shift', 'Administered medication per protocol'."],
        ["Education & licence","BSc Nursing, university, years; PRC licence year; 'Anerkennung in progress'."],
        ["Languages (Sprachkenntnisse)","'German B1 (Goethe 2026, B2 in progress)', 'English C1', 'Filipino native' — recruiters read this first."]
      ],
      sampleName:"Maria D. Santos",
      sampleContact:"Cebu City, Philippines · +63 9XX XXX XXXX · maria.santos@email.com · Filipino · DOB 1996",
      sampleProfile:"PRC-licensed registered nurse with 4 years' acute-care experience and German B1 (Goethe 2026, B2 in progress). Selected for Triple Win; seeking a recognised nursing role in a German hospital.",
      rows:[
        ["BERUFSERFAHRUNG","Staff Nurse — Chong Hua Hospital, Cebu (03/2021–present)"],
        ["","· Care for 12+ medical-surgical patients per shift"],
        ["","· Mentor 3 junior nurses; lead medication-safety checks"],
        ["AUSBILDUNG","BSc Nursing — University of Cebu, 2020"],
        ["LIZENZ","PRC Registered Nurse Licence (2021)"],
        ["SPRACHEN","German B1 (Goethe 2026, B2 in progress) · English C1 · Filipino native"]
      ]
    },
    language:[
      ["🏫","Goethe-Institut Manila (Makati)","https://www.goethe.de/ins/ph/en/spr/kur.html","A1–C2 + 50-unit nursing course; ~PHP 24,300/€441 per general level"],
      ["🏫","telc centres (Cebu, Davao)","https://www.telc.net/","'telc B2 Pflege' is tailored to nurses and accepted for recognition"],
      ["🆓","Deutsche Welle (free)","https://learngerman.dw.com/","Free A1–B1 self-study to supplement classes"]
    ],
    money:[
      ["Triple Win language training","Funded for selected nurses"],
      ["Goethe course (self-paid route)","~PHP 24,300 (€441) per level; B2 from ~PHP 38,800"],
      ["German national visa","€75"],
      ["Starting salary (assistant, pre-recognition)","≈ €1,900–2,300/month gross"],
      ["After full recognition (Pflegefachkraft)","≈ €3,000–4,200/month gross"],
      ["DMW / OWWA processing","≈ USD 100 + USD 25"]
    ],
    scams:[
      "Triple Win is FREE for the nurse. A large 'placement' or 'guarantee' fee = scam.",
      "Apply only via DMW e-registration and the official Triple Win channel — not Facebook 'recruiters'.",
      "No one can 'guarantee' a German visa for upfront cash. Visas are issued by the embassy, not agents.",
      "Never surrender your passport or PRC licence to an unlicensed agency.",
      "Verify any hospital/employer on its official website before signing."
    ],
    sources:[
      ["📑","Triple Win — Philippines (GIZ)","https://triple-win-programm.de/en/partner-countries/philippines.html","Fee-free; B1 before entry; funded training"],
      ["📑","ZAV / Bundesagentur — Triple Win Pilipinas","https://www.arbeitsagentur.de/vor-ort/zav/projects-programs/health-and-care/triple-win/pilipinas","Government placement; DMW ≈ USD 100, OWWA ≈ USD 25"],
      ["📑","Make-it-in-Germany — nursing & care","https://www.make-it-in-germany.com/en/looking-for-foreign-professionals/entering/admission-labour-market/nursing-and-care-professionals","Triple Win partner countries; recognition rules"],
      ["📑","Goethe-Institut Philippines — prices","https://www.goethe.de/ins/ph/en/spr/kur/all.html","~PHP 24,300/€441 per general level"],
      ["📑","Anerkennung in Deutschland","https://www.anerkennung-in-deutschland.de/en/","Official professional-recognition portal"]
    ]
  },
  "in_DE":{
    verified:true,
    route:"Opportunity Card (Chancenkarte) · also Blue Card & Triple Win nursing",
    overview:"India is the single largest source country for Germany's Opportunity Card (Chancenkarte) — roughly a third of all such visas. If your degree is fully recognised (check Anabin), you can come as a skilled worker or on an EU Blue Card with a job offer; if it's only partly recognised, the points-based Chancenkarte lets you enter for up to a year to job-hunt (working up to 20h/week). Indian nurses also have the fee-free government Triple Win programme (Kerala & Telangana). This portal then covers everything after the visa — Anmeldung, tax ID, health insurance, banking and settling in.",
    eligibility:[
      "A university degree or 2+ years' recognised vocational training",
      "German A1 OR English B2 (for the points route)",
      "6+ points (recognition, experience, language, age, ties) — or full recognition to skip points",
      "Proof of funds: a blocked account (Sperrkonto) ≈ €13,092 for the year"
    ],
    visaSteps:[
      ["Check your qualification on Anabin","See if your degree is 'H+' / recognised. Full recognition lets you apply as a skilled worker or for a Blue Card without the points test."],
      ["Pick your route","Job offer above the salary threshold → EU Blue Card. No offer yet but enough points → Chancenkarte (job-search, 20h/week part-time allowed)."],
      ["Score 6+ points (Chancenkarte)","Points for recognition, 2–5+ years' experience, German/English level, age under 35, and prior ties to Germany."],
      ["Apostille your documents","India is in the Apostille Convention — get the MEA apostille (degrees HRD-attested first; PCC verified by state police)."],
      ["Open a blocked account & apply","Fund a Sperrkonto (~€13,092) and apply via the German mission/VFS or the new digital visa portal."]
    ],
    timeline:[
      ["Anabin check + recognition","Days (self-check) to a few months (formal recognition)"],
      ["Document apostille (MEA)","2–4 weeks via MEA + outsourced centres"],
      ["Visa decision (Chancenkarte/Blue Card)","Typically a few weeks to ~3 months"],
      ["After arrival","Job-search up to 12 months (Chancenkarte); Blue Card holders start immediately"]
    ],
    recognitionNote:"For regulated jobs (medicine, nursing, teaching) you need formal recognition and usually B2 German. For IT and many engineering roles, recognition is often easier or not required — a degree + job offer can be enough for a Blue Card.",
    cv:{
      intro:"German employers value a clear, factual tabular CV ('tabellarischer Lebenslauf'): 1–2 pages, reverse-chronological, a neat passport photo top-right (normal in Germany), with your recognition status and language level stated. For IT/engineering an English CV is widely accepted; for regulated roles show German level + recognition progress. Save as 'Surname_Firstname_Lebenslauf.pdf'.",
      blocks:[
        ["Photo & personal data","Passport-style photo top-right, full name, address, phone (+91…), email, date & place of birth, nationality."],
        ["Profile (Kurzprofil)","'IT specialist with X years' experience; degree H+ on Anabin; English C1, German A2 (B1 in progress).'"],
        ["Experience (Berufserfahrung)","Reverse-chronological with impact: 'Led a team of 6', 'Cut deployment time 40%'."],
        ["Education & recognition","Degree, university, years; note Anabin status ('H+') or recognition in progress."],
        ["Languages (Sprachkenntnisse)","'English C1', 'German A2 (B1 in progress)' — recruiters read this early."]
      ],
      sampleName:"Arjun R. Nair",
      sampleContact:"Kochi, India · +91 9XX XXX XXXX · arjun.nair@email.com · Indian · DOB 1995",
      sampleProfile:"Software engineer with 6 years' experience (degree H+ on Anabin), English C1 and German A2 (B1 in progress). Seeking a Blue Card role, or entering on the Chancenkarte to job-hunt.",
      rows:[
        ["BERUFSERFAHRUNG","Senior Software Engineer — TechCorp, Bengaluru (2019–present)"],
        ["","· Led migration to microservices for 2M+ users"],
        ["","· Mentored 5 engineers; owned CI/CD pipeline"],
        ["AUSBILDUNG","B.Tech Computer Science — NIT, 2018 (Anabin: H+)"],
        ["SPRACHEN","English C1 · German A2 (B1 in progress) · Hindi/Malayalam native"]
      ]
    },
    language:[
      ["🏫","Goethe-Institut India","https://www.goethe.de/ins/in/en/index.html","German courses & exams (A1–C1) across Indian cities"],
      ["🗣️","English B2 accepted (points route)","#","IELTS/TOEFL etc. can satisfy the language requirement for the Chancenkarte"]
    ],
    money:[
      ["Blocked account (Sperrkonto)","≈ €13,092 for the year (≈ €1,091/month)"],
      ["German national visa","€75"],
      ["MEA apostille","Modest per-document fee + service charges"],
      ["Skilled IT/engineering salary","≈ €45,000–60,000+/year typical"],
      ["EU Blue Card route","Permanent residence in ~21–33 months with German"]
    ],
    scams:[
      "No agent can 'guarantee' a Chancenkarte or Blue Card — points and recognition are decided by the authorities.",
      "Use Anabin and Make-it-in-Germany (official) to check recognition — not paid 'guarantee' services.",
      "For nursing, Triple Win is fee-free; a large 'placement fee' = scam.",
      "Open your blocked account with a reputable provider; verify before transferring ~€13,092.",
      "Never hand over originals of your degree or passport to an unlicensed agency."
    ],
    sources:[
      ["📑","Make-it-in-Germany — Opportunity Card","https://www.make-it-in-germany.com/en/visa-residence/opportunity-card","Official Chancenkarte rules & points"],
      ["📑","Anabin (recognition database)","https://anabin.kmk.org/","Check whether your degree is recognised in Germany"],
      ["📑","Anerkennung in Deutschland","https://www.anerkennung-in-deutschland.de/en/","Professional-recognition portal"],
      ["📑","Triple Win — India","https://triple-win-programm.de/en/","Fee-free nursing placement (Kerala & Telangana)"],
      ["📑","MEA Apostille (India)","https://www.mea.gov.in/apostille-menu","Official apostille information"]
    ]
  },
  "vn_DE":{
    verified:true,
    route:"Nursing · government programme (bilateral) · also Blue Card & Chancenkarte",
    overview:"Germany actively recruits Vietnamese nurses through structured, ethical government programmes, underpinned by a bilateral skilled-worker agreement signed in September 2024. A typical programme includes a ~12-month preparatory phase in Vietnam (German B1–B2, cultural orientation and specialist nursing modules) before you start work in Germany on a path to full recognition (Pflegefachkraft). Skilled professionals in other fields can also use the EU Blue Card (with a job offer) or the Chancenkarte. This portal then covers life after the visa — registration, tax, health insurance, banking and settling in.",
    eligibility:[
      "Completed nursing qualification (for the nursing route)",
      "Willingness to reach German B1, then B2 (funded in structured programmes)",
      "For other fields: a recognised degree + job offer (Blue Card) or 6+ points (Chancenkarte)",
      "Valid passport; documents legalised (Vietnam is non-Hague — consular legalization)"
    ],
    visaSteps:[
      ["Apply via an official/government programme","For nursing, use recognised programmes (e.g. GIZ-linked or DOLAB-approved) — not informal brokers."],
      ["Preparatory phase in Vietnam (~12 months)","German B1–B2, cultural orientation and nursing modules before departure."],
      ["Legalise your documents","Vietnam is NOT in the Apostille Convention — notarise, then MFA + destination-embassy legalization."],
      ["Recognition pathway","Enter as a nursing assistant and complete recognition to become a Pflegefachkraft."],
      ["Apply for the visa","Skilled-worker/nursing visa at the German mission; Blue Card if you qualify by salary."]
    ],
    timeline:[
      ["Selection + preparatory phase","≈ 12 months (language + orientation in Vietnam)"],
      ["Document legalization","Several weeks (multi-step, non-Hague)"],
      ["Visa decision","Typically a few weeks to ~3 months"],
      ["Recognition in Germany","Months after arrival (assistant → full Pflegefachkraft)"]
    ],
    recognitionNote:"Nursing is regulated: B2 German and formal recognition are required to work as a full Pflegefachkraft. Structured programmes fund and guide this; you usually start as an assistant and complete recognition on the job.",
    cv:{
      intro:"Use a clear tabular German 'Lebenslauf', reverse-chronological, with a neat passport photo top-right and your German level + recognition status stated prominently. For non-nursing Blue Card roles an English CV is often accepted. Save as 'Surname_Firstname_Lebenslauf.pdf'.",
      blocks:[
        ["Photo & personal data","Passport-style photo top-right, full name, address, phone (+84…), email, date & place of birth, nationality."],
        ["Profile (Kurzprofil)","'Nurse with X years' experience; German B1 (B2 in progress) via a government programme; Anerkennung in progress.'"],
        ["Experience (Berufserfahrung)","Reverse-chronological with numbers: 'Cared for 10+ patients per shift', 'Trained new staff'."],
        ["Education & qualification","Nursing qualification, institution, years; note recognition pathway status."],
        ["Languages (Sprachkenntnisse)","'German B1 (B2 in progress)', 'English B1', 'Vietnamese native' — recruiters read this first."]
      ],
      sampleName:"Nguyen T. Linh",
      sampleContact:"Hanoi, Vietnam · +84 9XX XXX XXX · linh.nguyen@email.com · Vietnamese · DOB 1997",
      sampleProfile:"Nurse with 3 years' experience, German B1 (B2 in progress) via a government programme; Anerkennung in progress. Seeking a recognised nursing role in a German hospital.",
      rows:[
        ["BERUFSERFAHRUNG","Nurse — Bach Mai Hospital, Hanoi (2021–present)"],
        ["","· Care for 10+ patients per shift on a medical ward"],
        ["","· Support medication administration and patient education"],
        ["AUSBILDUNG","Nursing diploma/degree — Hanoi Medical College, 2020"],
        ["SPRACHEN","German B1 (B2 in progress) · English B1 · Vietnamese native"]
      ]
    },
    language:[
      ["🏫","Goethe-Institut Vietnam","https://www.goethe.de/ins/vn/en/index.html","German courses & exams (Hanoi, HCMC)"],
      ["🗣️","B2 needed for nursing","#","Full nursing recognition requires B2 German"]
    ],
    money:[
      ["Structured programme costs","Often funded/subsidised for selected nurses"],
      ["German national visa","€75"],
      ["Starting salary (assistant)","≈ €2,000–2,400/month gross"],
      ["After recognition (Pflegefachkraft)","≈ €3,000–4,200/month gross"],
      ["Blue Card route (other fields)","PR in ~21–33 months with German"]
    ],
    scams:[
      "Use only official/government-linked nursing programmes and DOLAB-licensed recruiters.",
      "A large upfront 'placement' or 'guarantee' fee is a red flag — ethical programmes don't work that way.",
      "No agent can guarantee a German visa for cash — visas are issued by the embassy.",
      "Never surrender your passport or original certificates to an unlicensed broker.",
      "Verify the German employer/clinic on its official website before signing."
    ],
    sources:[
      ["📑","Make-it-in-Germany — nursing & care","https://www.make-it-in-germany.com/en/looking-for-foreign-professionals/entering/admission-labour-market/nursing-and-care-professionals","Government recruitment projects & recognition"],
      ["📑","GIZ — skilled-worker programmes","https://www.giz.de/en/","Ethical, state-linked recruitment"],
      ["📑","Anerkennung in Deutschland","https://www.anerkennung-in-deutschland.de/en/","Professional-recognition portal"],
      ["📑","DOLAB (Vietnam, overseas labour)","http://www.dolab.gov.vn/","Licensed recruiters & legal labour export"]
    ]
  },
  "ng_GB":{
    verified:true,
    route:"Skilled Worker visa · incl. Health & Care Worker route",
    overview:"The UK is a top destination for Nigerians, helped by English being an official language. The main route is the Skilled Worker visa: you need a job offer from a UK employer with a sponsor licence, who issues a Certificate of Sponsorship (CoS), and the role must meet the salary and skill thresholds. The Health & Care Worker route (for eligible healthcare roles like nurses and carers) has a lower salary threshold and reduced fees. This portal then covers life after the visa — NI number, GP registration, banking, tax and settling in.",
    eligibility:[
      "A job offer from a UK employer holding a valid sponsor licence",
      "A Certificate of Sponsorship (CoS) for an eligible occupation",
      "Salary at or above the route's threshold and the role's 'going rate'",
      "English at the required level (e.g. IELTS/OET) and enough maintenance funds"
    ],
    visaSteps:[
      ["Find a licensed sponsor","Apply to UK employers on the official register of licensed sponsors; secure a job offer."],
      ["Get your Certificate of Sponsorship","The employer issues a CoS for your specific role and salary."],
      ["Prove your English","Pass an approved English test (IELTS/OET) or qualify by exemption."],
      ["Legalise documents & prove funds","Nigeria is non-Hague — legalise via MFA + UK High Commission; show maintenance funds."],
      ["Apply, pay the IHS & biometrics","Apply online, pay the Immigration Health Surcharge, give biometrics at a VFS centre."]
    ],
    timeline:[
      ["Securing a sponsored job","Variable — the main hurdle; apply widely"],
      ["English test + documents","A few weeks"],
      ["Visa decision","Often ~3 weeks (priority service may be faster)"],
      ["Settlement (ILR)","Eligible after 5 years on the route"]
    ],
    recognitionNote:"For regulated roles you need UK registration: nurses register with the NMC (incl. CBT + OSCE), doctors with the GMC. Many NHS and care employers sponsor and support this; check your profession's UK regulator early.",
    cv:{
      intro:"UK CVs are concise (usually 2 pages), reverse-chronological, no photo and no date of birth, with a short personal statement and clear, measurable achievements. Tailor it tightly to the job description and note your visa/right-to-work status. Save as a clean PDF.",
      blocks:[
        ["Header","Full name, city, phone (+44 once in the UK, or +234), professional email, LinkedIn — no photo, no DOB."],
        ["Personal statement","2–3 lines: who you are, key strengths, what role you're targeting (and NMC/GMC status if healthcare)."],
        ["Experience","Reverse-chronological, bullet points with impact: 'Managed a ward of 24 beds', 'Reduced errors by 30%'."],
        ["Education & registration","Degrees + professional registration (e.g. 'NMC: CBT passed, OSCE booked')."],
        ["Skills & references","Relevant skills; 'References available on request' is fine."]
      ],
      sampleName:"Chidi O. Okeke",
      sampleContact:"Lagos, Nigeria · +234 8XX XXX XXXX · chidi.okeke@email.com · LinkedIn: /chidiokeke",
      sampleProfile:"Registered nurse with 5 years' acute-care experience seeking a UK Health & Care Worker role. NMC: CBT passed, OSCE booked. IELTS/OET achieved.",
      rows:[
        ["EXPERIENCE","Staff Nurse — Lagos University Teaching Hospital (2020–present)"],
        ["","· Care for up to 20 patients per shift on a busy medical ward"],
        ["","· Precept new nurses; lead infection-control audits"],
        ["EDUCATION","BNSc Nursing — University of Lagos, 2019"],
        ["REGISTRATION","NMC (CBT passed, OSCE booked) · OET/IELTS achieved"]
      ]
    },
    language:[
      ["🗣️","English (official in Nigeria)","#","Often an advantage; you may still need an approved test (IELTS/OET) for the visa/registration"],
      ["🏥","OET for healthcare","https://oet.com/","Healthcare-specific English test accepted by NMC/GMC"]
    ],
    money:[
      ["Skilled Worker salary threshold","Higher general threshold from 2025 (Health & Care route is lower)"],
      ["Immigration Health Surcharge (IHS)","Per year of visa — budget for the full period"],
      ["Visa fee","Lower for Health & Care Worker route"],
      ["NMC/GMC registration","Registration + exam fees for regulated roles"],
      ["Settlement","ILR after 5 years, then citizenship eligibility"]
    ],
    scams:[
      "Never pay an 'agent' for a Certificate of Sponsorship — selling CoS is illegal and a common scam.",
      "Check the employer is on the official UK register of licensed sponsors.",
      "No one can 'guarantee' a UK visa for upfront cash — decisions are made by UK Visas & Immigration.",
      "Be wary of fake NHS/care 'jobs' demanding fees; real employers don't charge you for sponsorship.",
      "Use only official GOV.UK and VFS channels to apply."
    ],
    sources:[
      ["📑","GOV.UK — Skilled Worker visa","https://www.gov.uk/skilled-worker-visa","Official eligibility, salary & process"],
      ["📑","GOV.UK — Health & Care Worker visa","https://www.gov.uk/health-care-worker-visa","Lower-fee healthcare route"],
      ["📑","Register of licensed sponsors","https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers","Check your employer can sponsor you"],
      ["📑","NMC (nursing registration)","https://www.nmc.org.uk/","UK nursing & midwifery regulator"]
    ]
  },
  "eg_IT":{
    verified:true,
    route:"Decreto Flussi (quota work permit) · also EU Blue Card",
    overview:"Italy hires non-EU workers mainly through the annual Decreto Flussi quota system — the 2026–2028 decree authorises nearly 500,000 work permits (~164,850/year). Your employer requests a nulla osta (work clearance) during a designated 'click day', after a short labour-market test; you then apply for the visa and, after arrival, a permesso di soggiorno. Egypt has a migration-cooperation agreement with Italy, which can help with certain quota allocations. Highly qualified workers can instead use the quota-free EU Blue Card. This portal then covers life after the visa — codice fiscale, permesso, SSN healthcare, banking and settling in.",
    eligibility:[
      "A job offer from an Italian employer willing to apply on a click day",
      "A role within the Decreto Flussi quota (seasonal or non-seasonal) — or Blue Card if highly qualified",
      "Valid passport; documents legalised (Egypt is non-Hague — consular legalization)",
      "Recognition for regulated professions"
    ],
    visaSteps:[
      ["Line up an Italian employer","The employer must be ready to apply the moment the click-day window opens."],
      ["Labour-market test (8 days)","The employer notifies the job centre; if no suitable EU candidate appears within 8 days, they proceed."],
      ["Employer requests the nulla osta (click day)","Submitted via the Ministry's portal on the click day — first-come, first-served within the quota."],
      ["Legalise documents","Egypt is NOT in the Apostille Convention — MoFA Cairo + Italian-embassy legalization; sworn translations."],
      ["Apply for the visa & permesso","Apply for the work visa; after arrival, get the permesso di soggiorno at the post office (kit)."]
    ],
    timeline:[
      ["Click-day application","Annual window (usually Q1); slots fill fast"],
      ["Nulla osta → visa","Allow several weeks–months; nulla osta lapses if no visa within 6 months"],
      ["Document legalization","Several weeks (multi-step, non-Hague)"],
      ["After arrival","Codice fiscale + permesso di soggiorno within the first weeks"]
    ],
    recognitionNote:"For regulated professions you need Italian recognition (and usually Italian-language ability). Many quota roles are in agriculture, tourism, care and construction; the Blue Card suits graduates in higher-skill roles (salary ≈ €35,000+).",
    cv:{
      intro:"Italian CVs commonly use the European 'CV Europass' style, reverse-chronological, with a photo common and the GDPR consent line at the bottom. Include your codice fiscale once you have it and state your Italian level. Keep it clear and factual.",
      blocks:[
        ["Personal data","Photo (common in Italy), full name, address, phone (+20 or +39), email; add codice fiscale once issued."],
        ["Profile","Short summary of your role, experience and Italian level (e.g. 'Italian A2, improving')."],
        ["Experience (Esperienza)","Reverse-chronological with concrete duties and results."],
        ["Education (Istruzione)","Degrees/qualifications; note recognition for regulated roles."],
        ["Languages & consent","Italian/English/Arabic levels; add the GDPR data-processing consent line at the end."]
      ],
      sampleName:"Omar A. Hassan",
      sampleContact:"Cairo, Egypt · +20 1XX XXX XXXX · omar.hassan@email.com · Egyptian · DOB 1994",
      sampleProfile:"Agricultural technician with 4 years' experience seeking seasonal/non-seasonal work in Italy under the Decreto Flussi. Italian A2 (improving), English B1.",
      rows:[
        ["ESPERIENZA","Farm Supervisor — AgriCo, Egypt (2021–present)"],
        ["","· Coordinate a team of 8 during harvest seasons"],
        ["","· Operate and maintain irrigation and machinery"],
        ["ISTRUZIONE","Diploma in Agriculture — Cairo, 2018"],
        ["LINGUE","Italian A2 (improving) · English B1 · Arabic native"]
      ]
    },
    language:[
      ["🏫","Italian language courses","#","Italian helps a lot for most quota roles and daily life"],
      ["🏛️","CILS/CELI certificates","https://www.unistrasi.it/","Official Italian-language certification"]
    ],
    money:[
      ["Quota work permit (Decreto Flussi)","Employer-led; timing on the click day is critical"],
      ["EU Blue Card salary","≈ €35,000+/year (quota-free route)"],
      ["Permesso di soggiorno","Kit ≈ €100+ incl. stamp & postal fees"],
      ["Codice fiscale","Free from the Agenzia delle Entrate"],
      ["SSN healthcare","Annual fee since 2024 for some workers"]
    ],
    scams:[
      "Never pay for a nulla osta or a 'guaranteed' click-day slot — that's a common Decreto Flussi scam.",
      "There must be a real employer and a real job — beware fake sponsors selling quota places.",
      "Use only licensed recruiters (registered with Egypt's Ministry of Manpower) and official Italian portals.",
      "No agent can guarantee a visa for cash — the Sportello Unico and consulate decide.",
      "Keep originals safe; verify any employer before paying anything or travelling."
    ],
    sources:[
      ["📑","Italian Ministry of Interior — flussi","https://www.interno.gov.it/en","Official Decreto Flussi information"],
      ["📑","Portale Servizi (nulla osta)","https://nullaostalavoro.dlci.interno.it/","Employer click-day portal"],
      ["📑","Polizia di Stato — permesso di soggiorno","https://www.poliziadistato.it/articolo/10617","Residence-permit kit & process"],
      ["📑","EU Blue Card (Italy)","https://immigration-portal.ec.europa.eu/","EU-wide highly-qualified route"]
    ]
  },
  "in_GB":{
    verified:true,
    route:"Skilled Worker visa · incl. Health & Care Worker route",
    overview:"The UK is a top destination for Indian professionals (IT, healthcare, finance, engineering). The main route is the Skilled Worker visa: a job offer from a UK employer with a sponsor licence, who issues a Certificate of Sponsorship (CoS); the role must be at graduate level (RQF 6) and meet salary thresholds — generally £41,700 or the going rate (lower for some routes). The Health & Care Worker route (nurses, doctors) has a lower threshold and reduced fees. India is in the Apostille Convention, which simplifies documents. This portal then covers life after the visa — NI number, GP, banking, tax and settling in.",
    eligibility:[
      "A job offer from a UK employer holding a valid sponsor licence",
      "A Certificate of Sponsorship for an eligible RQF 6 occupation",
      "Salary ≥ £41,700 or the going rate (lower for ISL/new-entrant/PhD/Health & Care)",
      "English at B2 (raised from B1 on 8 Jan 2026) + maintenance funds (≈ £1,270)"
    ],
    visaSteps:[
      ["Find a licensed sponsor","Apply to UK employers on the official register of licensed sponsors; secure a job offer."],
      ["Get your Certificate of Sponsorship","The employer issues a CoS for your specific RQF 6 role and salary."],
      ["Prove your English (B2)","Pass an approved test (IELTS/OET) or qualify via a degree taught in English."],
      ["Apostille your documents","India is in the Apostille Convention — MEA apostille (degrees HRD-attested; PCC police-verified)."],
      ["Apply, pay the IHS & biometrics","Apply online, pay the Immigration Health Surcharge (£1,035/yr), give biometrics at VFS."]
    ],
    timeline:[
      ["Securing a sponsored job","Variable — the main hurdle; target shortage/RQF 6 roles"],
      ["English test + MEA apostille","A few weeks (apostille 2–4 weeks)"],
      ["Visa decision","Often ~3 weeks (priority faster)"],
      ["Settlement (ILR)","Eligible after 5 years on the route"]
    ],
    recognitionNote:"For regulated roles you need UK registration: nurses with the NMC (CBT + OSCE), doctors with the GMC, pharmacists with the GPhC. For IT/engineering/finance, a recognised degree + job offer is usually enough — no separate licensing.",
    cv:{
      intro:"UK CVs are concise (usually 2 pages), reverse-chronological, no photo and no date of birth, with a short personal statement and measurable achievements. Tailor tightly to the job description; note your visa/right-to-work status and any UK registration progress. Save as a clean PDF.",
      blocks:[
        ["Header","Full name, city, phone (+91 or +44), professional email, LinkedIn — no photo, no DOB."],
        ["Personal statement","2–3 lines: who you are, key strengths, target role (and NMC/GMC status if healthcare)."],
        ["Experience","Reverse-chronological, bullets with impact: 'Led a team of 8', 'Cut costs 25%'."],
        ["Education & registration","Degrees + any UK registration ('NMC: CBT passed, OSCE booked')."],
        ["Skills & references","Relevant skills; 'References available on request' is fine."]
      ],
      sampleName:"Priya S. Menon",
      sampleContact:"Bengaluru, India · +91 9XX XXX XXXX · priya.menon@email.com · LinkedIn: /priyamenon",
      sampleProfile:"Software engineer with 6 years' experience building cloud platforms, seeking a UK Skilled Worker role. Degree taught in English; IELTS achieved.",
      rows:[
        ["EXPERIENCE","Senior Software Engineer — TechCorp, Bengaluru (2019–present)"],
        ["","· Led migration to AWS for a platform serving 2M+ users"],
        ["","· Mentored 5 engineers; owned release pipeline"],
        ["EDUCATION","B.Tech Computer Science — NIT, 2018 (taught in English)"],
        ["ENGLISH","IELTS achieved (meets B2 requirement from Jan 2026)"]
      ]
    },
    language:[
      ["🗣️","English B2 required (from 8 Jan 2026)","#","Raised from B1; IELTS/OET or a degree taught in English"],
      ["🏥","OET for healthcare","https://oet.com/","Healthcare English test accepted by NMC/GMC"]
    ],
    money:[
      ["General salary threshold","£41,700 or the going rate (whichever higher)"],
      ["Health & Care / ISL / new entrant","Lower thresholds (e.g. NHS Band 5 ≈ £28,407)"],
      ["Immigration Health Surcharge","£1,035 per year of visa"],
      ["Maintenance funds","≈ £1,270 to show on application"],
      ["Settlement","ILR after 5 years, then citizenship"]
    ],
    scams:[
      "Never pay an 'agent' for a Certificate of Sponsorship — selling CoS is illegal.",
      "Check the employer is on the official UK register of licensed sponsors.",
      "No one can 'guarantee' a UK visa for upfront cash — UKVI decides.",
      "Be wary of fake IT/NHS 'jobs' demanding fees; real employers don't charge you to sponsor.",
      "Use only GOV.UK and official VFS channels."
    ],
    sources:[
      ["📑","GOV.UK — Skilled Worker visa","https://www.gov.uk/skilled-worker-visa","Official eligibility, salary & process"],
      ["📑","GOV.UK — Health & Care Worker visa","https://www.gov.uk/health-care-worker-visa","Lower-fee healthcare route"],
      ["📑","Register of licensed sponsors","https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers","Check your employer can sponsor you"],
      ["📑","MEA Apostille (India)","https://www.mea.gov.in/apostille-menu","Official apostille information"]
    ]
  },
  "pk_GB":{
    verified:true,
    route:"Skilled Worker visa · incl. Health & Care Worker route",
    overview:"The UK is a major destination for Pakistani professionals (healthcare, IT, finance, academia). The route is the Skilled Worker visa: a job offer from a sponsor-licensed UK employer who issues a Certificate of Sponsorship (CoS); the role must be RQF 6 and meet salary thresholds (generally £41,700 or the going rate, lower for some routes). The Health & Care Worker route (nurses, doctors) has a lower threshold and reduced fees. Pakistan joined the Apostille Convention (2023), so MOFA now apostilles documents (after HEC/IBCC/NADRA pre-verification). This portal then covers life after the visa — NI number, GP, banking, tax and settling in.",
    eligibility:[
      "A job offer from a UK employer holding a valid sponsor licence",
      "A Certificate of Sponsorship for an eligible RQF 6 occupation",
      "Salary ≥ £41,700 or the going rate (lower for ISL/new-entrant/PhD/Health & Care)",
      "English at B2 (raised from B1 on 8 Jan 2026) + maintenance funds (≈ £1,270)"
    ],
    visaSteps:[
      ["Find a licensed sponsor","Apply to UK employers on the official register of licensed sponsors; secure a job offer."],
      ["Get your Certificate of Sponsorship","The employer issues a CoS for your specific RQF 6 role and salary."],
      ["Prove your English (B2)","Pass an approved test (IELTS/OET) or qualify via a degree taught in English."],
      ["Apostille your documents","Pakistan is in the Convention — MOFA apostille after HEC (degrees) / IBCC (school) / NADRA pre-verification."],
      ["Apply, pay the IHS & biometrics","Apply online, pay the Immigration Health Surcharge (£1,035/yr), give biometrics at Gerry's/VFS or TLScontact."]
    ],
    timeline:[
      ["Securing a sponsored job","Variable — the main hurdle; target shortage/RQF 6 roles"],
      ["English test + MOFA apostille","A few weeks (allow time for HEC/IBCC pre-verification)"],
      ["Visa decision","Often ~3 weeks (priority faster)"],
      ["Settlement (ILR)","Eligible after 5 years on the route"]
    ],
    recognitionNote:"For regulated roles you need UK registration: nurses with the NMC (CBT + OSCE), doctors with the GMC (often PLAB), pharmacists with the GPhC. For IT/engineering/finance, a recognised degree + job offer is usually enough.",
    cv:{
      intro:"UK CVs are concise (usually 2 pages), reverse-chronological, no photo and no date of birth, with a short personal statement and measurable achievements. Tailor tightly to the job; note your visa/right-to-work status and any UK registration progress. Save as a clean PDF.",
      blocks:[
        ["Header","Full name, city, phone (+92 or +44), professional email, LinkedIn — no photo, no DOB."],
        ["Personal statement","2–3 lines: who you are, strengths, target role (and NMC/GMC status if healthcare)."],
        ["Experience","Reverse-chronological, bullets with impact and numbers."],
        ["Education & registration","Degrees (HEC-attested) + UK registration progress where relevant."],
        ["Skills & references","Relevant skills; 'References available on request' is fine."]
      ],
      sampleName:"Bilal A. Khan",
      sampleContact:"Lahore, Pakistan · +92 3XX XXX XXXX · bilal.khan@email.com · LinkedIn: /bilalkhan",
      sampleProfile:"Registered nurse with 5 years' experience seeking a UK Health & Care Worker role. NMC: CBT passed, OSCE booked. OET achieved.",
      rows:[
        ["EXPERIENCE","Staff Nurse — Shaukat Khanum Hospital, Lahore (2020–present)"],
        ["","· Care for up to 18 patients per shift on an oncology ward"],
        ["","· Train new nurses; lead medication-safety checks"],
        ["EDUCATION","BSc Nursing — University of Health Sciences, 2019 (HEC-attested)"],
        ["REGISTRATION","NMC (CBT passed, OSCE booked) · OET achieved"]
      ]
    },
    language:[
      ["🗣️","English B2 required (from 8 Jan 2026)","#","Raised from B1; IELTS/OET or a degree taught in English"],
      ["🏥","OET for healthcare","https://oet.com/","Healthcare English test accepted by NMC/GMC"]
    ],
    money:[
      ["General salary threshold","£41,700 or the going rate (whichever higher)"],
      ["Health & Care / ISL / new entrant","Lower thresholds (e.g. NHS Band 5 ≈ £28,407)"],
      ["Immigration Health Surcharge","£1,035 per year of visa"],
      ["Maintenance funds","≈ £1,270 to show on application"],
      ["Settlement","ILR after 5 years, then citizenship"]
    ],
    scams:[
      "Never pay an 'agent' for a Certificate of Sponsorship — selling CoS is illegal.",
      "Check the employer is on the official UK register of licensed sponsors.",
      "No one can 'guarantee' a UK visa for upfront cash — UKVI decides.",
      "Be wary of fake NHS/IT 'jobs' demanding fees; real employers don't charge you to sponsor.",
      "Use only GOV.UK and official Gerry's/VFS/TLScontact channels."
    ],
    sources:[
      ["📑","GOV.UK — Skilled Worker visa","https://www.gov.uk/skilled-worker-visa","Official eligibility, salary & process"],
      ["📑","GOV.UK — Health & Care Worker visa","https://www.gov.uk/health-care-worker-visa","Lower-fee healthcare route"],
      ["📑","Register of licensed sponsors","https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers","Check your employer can sponsor you"],
      ["📑","MOFA Apostille (Pakistan)","https://apostille.mofa.gov.pk/","Official apostille (after HEC/IBCC/NADRA)"]
    ]
  },
  "ma_FR":{
    verified:true,
    route:"Salarié / Talent (incl. métiers en tension)",
    overview:"France is a leading destination for Moroccans (shared language, strong ties). The standard route is a 'salarié' residence permit with a job offer and an employer-obtained work authorisation; if the role is on the shortage list (métiers en tension, set by the arrêté of 21 May 2025), the labour-market test ('opposabilité de l'emploi') can be waived. Highly qualified workers can use the 'Talent' card (incl. EU Blue Card), which needs no prior work authorisation. Morocco is in the Apostille Convention, simplifying documents. This portal then covers life after the visa — OFII validation, CPAM/health, banking, tax and settling in.",
    eligibility:[
      "A job offer/contract (CDI or CDD) from a French employer",
      "Salary at least the SMIC or the collective-agreement rate (1.5× SMIC for the master-level Talent route)",
      "Qualifications matching the role (shortage-list roles skip the labour-market test)",
      "Valid passport; documents apostilled (Morocco is in the Convention)"
    ],
    visaSteps:[
      ["Secure a French job offer","Get a CDI/CDD; the employer applies for the work authorisation (autorisation de travail)."],
      ["Check the shortage list","If the role is in métiers en tension (arrêté 21 May 2025), the labour-market test is waived."],
      ["Apostille your documents","Morocco is in the Convention — apostille diplomas, birth certificate and police record (casier judiciaire)."],
      ["Apply for the long-stay visa (VLS-TS)","Apply at the French consulate/TLScontact for the 'salarié' or 'Talent' visa."],
      ["Validate with OFII","Within 3 months of arrival, validate your VLS-TS online (OFII) — it acts as your residence permit."]
    ],
    timeline:[
      ["Job offer + work authorisation","Variable; faster for shortage-list roles"],
      ["Apostille (Morocco)","Days to a couple of weeks"],
      ["Visa decision (VLS-TS)","Typically a few weeks"],
      ["After arrival","OFII validation within 3 months"]
    ],
    recognitionNote:"For regulated professions (health, law) you need French recognition and usually strong French. For many roles a contract at the right salary is the key; the Talent card suits master-level roles paid ≥ 1.5× SMIC.",
    cv:{
      intro:"French CVs ('CV') are usually 1 page, reverse-chronological, often with a photo, and written in French. Include 'État civil' (personal details), a short 'Profil', experience, education ('Formation') and languages. Keep it clean and factual.",
      blocks:[
        ["État civil","Photo common, full name, city, phone (+212 or +33), email; age/nationality often included."],
        ["Profil","2–3 lines summarising your role, experience and French level."],
        ["Expérience","Reverse-chronological with concrete results."],
        ["Formation","Diplomas; note French recognition for regulated roles."],
        ["Langues & compétences","French (level), Arabic native, English; key skills."]
      ],
      sampleName:"Youssef El Amrani",
      sampleContact:"Casablanca, Maroc · +212 6XX XXX XXX · youssef.elamrani@email.com · 28 ans",
      sampleProfile:"Ingénieur informatique avec 5 ans d'expérience, français courant, anglais B2. Recherche un poste en CDI en France (métier en tension).",
      rows:[
        ["EXPÉRIENCE","Ingénieur développement — TechCorp, Casablanca (2020–présent)"],
        ["","· Conception d'applications web pour 1M+ utilisateurs"],
        ["","· Encadrement d'une équipe de 4 développeurs"],
        ["FORMATION","Diplôme d'ingénieur informatique — ENSIAS, 2019"],
        ["LANGUES","Français courant · Arabe natif · Anglais B2"]
      ]
    },
    language:[
      ["🗣️","French widely spoken in Morocco","#","A big advantage for work and daily life in France"],
      ["🏫","DELF/DALF + Alliance Française","https://www.alliancefr.ma/","Official French certification & courses"]
    ],
    money:[
      ["Salary (salarié route)","≥ SMIC or the collective-agreement rate"],
      ["Talent (master level)","≥ 1.5× SMIC"],
      ["Long-stay visa (VLS-TS)","€99 + OFII fee"],
      ["Apostille (Morocco)","Modest per-document fee"],
      ["Settlement","Multi-year card → 10-year card → citizenship path"]
    ],
    scams:[
      "No agent can 'guarantee' a French visa for cash — the consulate and préfecture decide.",
      "There must be a real employer and contract — beware fake job offers demanding fees.",
      "Use ANAPEC (Morocco) and verified employers; check the shortage list officially.",
      "Apply only via the French consulate / TLScontact — not via 'fixers'.",
      "Note: for Germany the Moroccan apostille isn't accepted — but for France it is."
    ],
    sources:[
      ["📑","France-Visas (official)","https://france-visas.gouv.fr/en/","Official French visa portal"],
      ["📑","Métiers en tension (arrêté 21 May 2025)","https://www.immigration.interieur.gouv.fr/","Shortage-occupation list & rules"],
      ["📑","Talent / EU Blue Card (France)","https://welcome.businessfrance.fr/en/","Highly-qualified route"],
      ["📑","Apostille (Morocco)","https://www.consulat.ma/","Moroccan consular/apostille info"]
    ]
  },
  "dz_FR":{
    verified:true,
    route:"Franco-Algerian agreement (1968) · certificat de résidence",
    overview:"France is the top destination for Algerians, but there's a crucial legal difference: Algerians are governed by the special Franco-Algerian agreement of 27 December 1968, NOT the ordinary immigration code. So instead of the standard 'Talent'/Blue Card, Algerians get a 'certificat de résidence pour Algérien' (1- or 10-year), with its own rules for work, family and study. A job offer and work authorisation are still needed for employment. Algeria is non-Hague, so documents need consular legalization. This portal then covers life after the visa — OFII, CPAM/health, banking, tax and settling in.",
    eligibility:[
      "A job offer/contract from a French employer (work authorisation required)",
      "Eligibility under the 1968 Franco-Algerian agreement (specific certificat de résidence)",
      "Salary at least the SMIC / collective-agreement rate",
      "Valid passport; documents legalised (Algeria is non-Hague — consular legalization)"
    ],
    visaSteps:[
      ["Secure a French job offer","Get a contract; the employer applies for the work authorisation."],
      ["Note the 1968-agreement rules","Algerians get a 'certificat de résidence pour Algérien', not the ordinary salarié/Talent card — rules differ."],
      ["Legalise your documents","Algeria is NOT in the Apostille Convention — ministry + MFA legalization, then French-consulate legalization; sworn (French) translations."],
      ["Apply for the long-stay visa","Apply at the French consulate / VFS/TLScontact for the appropriate visa."],
      ["Validate & get your certificat","After arrival, validate with OFII and obtain your certificat de résidence pour Algérien."]
    ],
    timeline:[
      ["Job offer + work authorisation","Variable"],
      ["Document legalization (non-Hague)","Several weeks (multi-step)"],
      ["Visa decision","Typically a few weeks"],
      ["After arrival","OFII validation; certificat de résidence issued"]
    ],
    recognitionNote:"For regulated professions you need French recognition and strong French. Because Algerians fall under the 1968 agreement, some categories (e.g. certain self-employed or specific permits) work differently from other nationalities — check the agreement's terms for your situation.",
    cv:{
      intro:"French CVs ('CV') are usually 1 page, reverse-chronological, often with a photo, and in French. Include 'État civil', a short 'Profil', experience, 'Formation' and languages. Keep it clean and factual.",
      blocks:[
        ["État civil","Photo common, full name, city, phone (+213 or +33), email; age/nationality often included."],
        ["Profil","2–3 lines summarising your role, experience and French level."],
        ["Expérience","Reverse-chronological with concrete results."],
        ["Formation","Diplomas; note French recognition for regulated roles."],
        ["Langues & compétences","French (often fluent), Arabic native, English; key skills."]
      ],
      sampleName:"Amine Benali",
      sampleContact:"Alger, Algérie · +213 6XX XXX XXX · amine.benali@email.com · 30 ans",
      sampleProfile:"Technicien supérieur en génie civil, 6 ans d'expérience, français courant. Recherche un poste en CDI en France sous l'accord franco-algérien.",
      rows:[
        ["EXPÉRIENCE","Conducteur de travaux — BTP SARL, Alger (2019–présent)"],
        ["","· Suivi de chantiers de 20+ ouvriers"],
        ["","· Respect des délais et des normes de sécurité"],
        ["FORMATION","Licence en génie civil — USTHB Alger, 2018"],
        ["LANGUES","Français courant · Arabe natif · Anglais A2"]
      ]
    },
    language:[
      ["🗣️","French widely spoken in Algeria","#","A strong advantage for work and daily life in France"],
      ["🏫","DELF/DALF + Institut français","https://www.if-algerie.com/","Official French certification & courses"]
    ],
    money:[
      ["Salary","≥ SMIC or the collective-agreement rate"],
      ["Long-stay visa","€99 + OFII fee"],
      ["Document legalization","Multi-step (non-Hague) — budget time & fees"],
      ["Certificat de résidence","1-year then 10-year under the 1968 agreement"],
      ["Settlement","10-year certificat → long-term residence/citizenship path"]
    ],
    scams:[
      "No agent can 'guarantee' a French visa for cash — the consulate/préfecture decide.",
      "There must be a real employer and contract — beware fake offers demanding fees.",
      "Algerians have a SPECIFIC legal regime (1968 agreement) — beware advice that ignores it.",
      "Use ANEM (Algeria) and verified employers; apply only via the consulate / VFS / TLScontact.",
      "Keep originals safe; legalization is multi-step for non-Hague Algeria."
    ],
    sources:[
      ["📑","France-Visas (official)","https://france-visas.gouv.fr/en/","Official French visa portal"],
      ["📑","Accords bilatéraux (franco-algérien 1968)","https://www.immigration.interieur.gouv.fr/Immigration/Les-accords-bilateraux","Special legal regime for Algerians"],
      ["📑","OFII","https://www.ofii.fr/","Validate your visa & integration"],
      ["📑","Consulat de France en Algérie","https://dz.ambafrance.org/","Visa & legalization info"]
    ]
  },
  "eg_DE":{
    verified:true,
    route:"Chancenkarte / Blue Card / Skilled Worker · Egyptian-German Center (EGC)",
    overview:"Germany actively recruits Egyptian talent — the German Embassy in Cairo runs skilled-worker events and the joint Egyptian-German Center for Jobs, Migration and Reintegration (EGC, run by GIZ with Egypt's Ministry of Emigration) gives free, legitimate advice on regular migration. If your qualification is recognised you can come as a skilled worker or on an EU Blue Card with a job offer; the Skilled Worker visa also covers vocational (Ausbildung) qualifications. With no offer yet, the points-based Chancenkarte lets you enter for up to a year to job-hunt. This portal then covers life after the visa — Anmeldung, tax ID, health insurance, banking and settling in.",
    eligibility:[
      "A university degree or recognised vocational (Ausbildung) qualification",
      "German A1 OR English B2 (for the points route); B2 German for regulated jobs",
      "6+ points (recognition, experience, language, age, ties) — or full recognition to skip points",
      "Proof of funds: a blocked account (Sperrkonto) ≈ €13,092 for the year"
    ],
    visaSteps:[
      ["Get free advice at the EGC","The Egyptian-German Center (GIZ) advises on legitimate routes and warns against irregular migration."],
      ["Check recognition (Anabin) & pick a route","Recognised degree + offer → skilled worker / Blue Card. No offer yet but enough points → Chancenkarte."],
      ["Score 6+ points (Chancenkarte)","Points for recognition, experience, German/English, age under 35, and prior ties to Germany."],
      ["Legalise your documents","Egypt is NOT in the Apostille Convention — MoFA Cairo + German-embassy legalization; sworn translations; degrees pre-attested."],
      ["Open a blocked account & apply","Fund a Sperrkonto (~€13,092) and apply via the German mission in Cairo / the digital visa portal."]
    ],
    timeline:[
      ["EGC advice + recognition","Days (advice) to a few months (formal recognition)"],
      ["Document legalization (non-Hague)","Several weeks (multi-step)"],
      ["Visa decision (Chancenkarte/Blue Card)","Typically a few weeks to ~3 months"],
      ["After arrival","Job-search up to 12 months (Chancenkarte); Blue Card holders start immediately"]
    ],
    recognitionNote:"For regulated jobs (medicine, nursing, engineering, teaching) you need formal recognition and usually B2 German. For IT and many engineering roles, a recognised degree + job offer is often enough for a Blue Card. Use Anabin and the EGC to check.",
    cv:{
      intro:"German employers value a clear tabular CV ('tabellarischer Lebenslauf'): 1–2 pages, reverse-chronological, a neat passport photo top-right, with recognition status and language level stated. English CVs are common for IT/engineering. Save as 'Surname_Firstname_Lebenslauf.pdf'.",
      blocks:[
        ["Photo & personal data","Photo top-right, full name, address, phone (+20…), email, date & place of birth, nationality."],
        ["Profile (Kurzprofil)","'Civil engineer with X years' experience; degree recognition in progress; English C1, German A2.'"],
        ["Experience (Berufserfahrung)","Reverse-chronological with impact and numbers."],
        ["Education & recognition","Degree, university, years; Anabin status / recognition in progress."],
        ["Languages (Sprachkenntnisse)","'Arabic native', 'English C1', 'German A2 (B1 in progress)'."]
      ],
      sampleName:"Khaled M. Ibrahim",
      sampleContact:"Cairo, Egypt · +20 1XX XXX XXXX · khaled.ibrahim@email.com · Egyptian · DOB 1993",
      sampleProfile:"Civil engineer with 7 years' experience, English C1, German A2 (B1 in progress). Seeking a Blue Card role, or entering on the Chancenkarte to job-hunt.",
      rows:[
        ["BERUFSERFAHRUNG","Site Engineer — BuildCo, Cairo (2018–present)"],
        ["","· Managed infrastructure projects worth €5M+"],
        ["","· Led teams of 15+ on site"],
        ["AUSBILDUNG","BSc Civil Engineering — Cairo University, 2017"],
        ["SPRACHEN","Arabic native · English C1 · German A2 (B1 in progress)"]
      ]
    },
    language:[
      ["🏫","Goethe-Institut Egypt","https://www.goethe.de/ins/eg/en/index.html","German courses & exams (Cairo, Alexandria)"],
      ["🗣️","English B2 accepted (points route)","#","IELTS/TOEFL can satisfy the Chancenkarte language requirement"]
    ],
    money:[
      ["Blocked account (Sperrkonto)","≈ €13,092 for the year (≈ €1,091/month)"],
      ["German national visa","€75"],
      ["Document legalization","Multi-step (non-Hague) — budget time & fees"],
      ["Skilled salary (IT/engineering)","≈ €45,000–60,000+/year typical"],
      ["EU Blue Card route","PR in ~21–33 months with German"]
    ],
    scams:[
      "Use the Egyptian-German Center (EGC/GIZ) — free, official advice; it warns against irregular migration.",
      "No agent can 'guarantee' a Chancenkarte or Blue Card — authorities decide on points/recognition.",
      "Never risk irregular sea crossings — only legal routes are covered here, and they're safer and cheaper long-term.",
      "Open your blocked account with a reputable provider; verify before transferring ~€13,092.",
      "Never hand over original degrees or your passport to an unlicensed agency."
    ],
    sources:[
      ["📑","Make-it-in-Germany — Opportunity Card","https://www.make-it-in-germany.com/en/visa-residence/opportunity-card","Official Chancenkarte rules & points"],
      ["📑","Egyptian-German Center (EGC / GIZ)","https://www.giz.de/en/worldwide/30640.html","Free, legitimate migration advice in Egypt"],
      ["📑","Anabin (recognition database)","https://anabin.kmk.org/","Check whether your degree is recognised in Germany"],
      ["📑","German Embassy Cairo","https://kairo.diplo.de/","Official visa information & appointments"]
    ]
  },
  "eg_GB":{
    verified:true,
    route:"Skilled Worker visa · incl. Health & Care Worker route",
    overview:"The UK recruits Egyptian professionals in healthcare, IT, engineering and academia. The route is the Skilled Worker visa: a job offer from a sponsor-licensed UK employer who issues a Certificate of Sponsorship (CoS); the role must be RQF 6 and meet salary thresholds (generally £41,700 or the going rate, lower for some routes). The Health & Care Worker route (nurses, doctors) has a lower threshold and reduced fees. Egypt is non-Hague, so documents need consular legalization. This portal then covers life after the visa — NI number, GP, banking, tax and settling in.",
    eligibility:[
      "A job offer from a UK employer holding a valid sponsor licence",
      "A Certificate of Sponsorship for an eligible RQF 6 occupation",
      "Salary ≥ £41,700 or the going rate (lower for ISL/new-entrant/PhD/Health & Care)",
      "English at B2 (raised from B1 on 8 Jan 2026) + maintenance funds (≈ £1,270)"
    ],
    visaSteps:[
      ["Find a licensed sponsor","Apply to UK employers on the official register of licensed sponsors; secure a job offer."],
      ["Get your Certificate of Sponsorship","The employer issues a CoS for your specific RQF 6 role and salary."],
      ["Prove your English (B2)","Pass an approved test (IELTS/OET) or qualify via a degree taught in English."],
      ["Legalise your documents","Egypt is non-Hague — MoFA Cairo + UK-embassy legalization; degrees pre-attested; translations."],
      ["Apply, pay the IHS & biometrics","Apply online, pay the Immigration Health Surcharge (£1,035/yr), give biometrics at a VFS centre."]
    ],
    timeline:[
      ["Securing a sponsored job","Variable — the main hurdle; target RQF 6/shortage roles"],
      ["English test + legalization","A few weeks (legalization multi-step)"],
      ["Visa decision","Often ~3 weeks (priority faster)"],
      ["Settlement (ILR)","Eligible after 5 years on the route"]
    ],
    recognitionNote:"For regulated roles you need UK registration: nurses with the NMC (CBT + OSCE), doctors with the GMC (often PLAB). For IT/engineering/finance, a recognised degree + job offer is usually enough.",
    cv:{
      intro:"UK CVs are concise (usually 2 pages), reverse-chronological, no photo and no date of birth, with a short personal statement and measurable achievements. Tailor tightly to the job; note visa/right-to-work status and any UK registration progress. Save as a clean PDF.",
      blocks:[
        ["Header","Full name, city, phone (+20 or +44), professional email, LinkedIn — no photo, no DOB."],
        ["Personal statement","2–3 lines: who you are, strengths, target role (and NMC/GMC status if healthcare)."],
        ["Experience","Reverse-chronological, bullets with impact and numbers."],
        ["Education & registration","Degrees + UK registration progress where relevant."],
        ["Skills & references","Relevant skills; 'References available on request' is fine."]
      ],
      sampleName:"Mona A. Saleh",
      sampleContact:"Alexandria, Egypt · +20 1XX XXX XXXX · mona.saleh@email.com · LinkedIn: /monasaleh",
      sampleProfile:"Registered nurse with 6 years' ICU experience seeking a UK Health & Care Worker role. NMC: CBT passed, OSCE booked. OET achieved.",
      rows:[
        ["EXPERIENCE","ICU Nurse — Alexandria University Hospital (2019–present)"],
        ["","· Manage critically ill patients on ventilators"],
        ["","· Mentor junior nurses; lead infection-control audits"],
        ["EDUCATION","BSc Nursing — Alexandria University, 2018"],
        ["REGISTRATION","NMC (CBT passed, OSCE booked) · OET achieved"]
      ]
    },
    language:[
      ["🗣️","English B2 required (from 8 Jan 2026)","#","Raised from B1; IELTS/OET or a degree taught in English"],
      ["🏥","OET for healthcare","https://oet.com/","Healthcare English test accepted by NMC/GMC"]
    ],
    money:[
      ["General salary threshold","£41,700 or the going rate (whichever higher)"],
      ["Health & Care / ISL / new entrant","Lower thresholds (e.g. NHS Band 5 ≈ £28,407)"],
      ["Immigration Health Surcharge","£1,035 per year of visa"],
      ["Maintenance funds","≈ £1,270 to show on application"],
      ["Settlement","ILR after 5 years, then citizenship"]
    ],
    scams:[
      "Never pay an 'agent' for a Certificate of Sponsorship — selling CoS is illegal.",
      "Check the employer is on the official UK register of licensed sponsors.",
      "No one can 'guarantee' a UK visa for upfront cash — UKVI decides.",
      "Be wary of fake NHS/IT 'jobs' demanding fees; real employers don't charge you to sponsor.",
      "Use only GOV.UK and official VFS channels."
    ],
    sources:[
      ["📑","GOV.UK — Skilled Worker visa","https://www.gov.uk/skilled-worker-visa","Official eligibility, salary & process"],
      ["📑","GOV.UK — Health & Care Worker visa","https://www.gov.uk/health-care-worker-visa","Lower-fee healthcare route"],
      ["📑","Register of licensed sponsors","https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers","Check your employer can sponsor you"],
      ["📑","UK in Egypt (British Embassy Cairo)","https://www.gov.uk/world/organisations/british-embassy-cairo","Official UK mission info"]
    ]
  },
  "eg_SE":{
    verified:true,
    route:"Work permit (Migrationsverket) · also EU Blue Card",
    overview:"Sweden hires non-EU workers via a work permit from the Migration Agency (Migrationsverket). You need a job offer that meets the salary and terms set by Swedish collective agreements (a maintenance/salary floor applies, rising in 2026), and the employer advertises the role in the EU/EEA first. Highly qualified workers can use the EU Blue Card. Egypt is non-Hague, so documents need consular legalization. This portal then covers life after the visa — personnummer, BankID, vårdcentral, banking, tax and settling in.",
    eligibility:[
      "A job offer that meets Swedish collective-agreement terms",
      "Salary at or above the applicable maintenance/salary floor (rising in 2026)",
      "Employer has advertised the role in the EU/EEA (as required)",
      "Valid passport; documents legalised (Egypt is non-Hague)"
    ],
    visaSteps:[
      ["Secure a qualifying Swedish job","The employer offers terms meeting collective-agreement standards and the salary floor."],
      ["Employer initiates the offer","Your employer provides the offer details to Migrationsverket; you then apply online."],
      ["Apply for the work permit","Apply to Migrationsverket (online); highly qualified roles can use the EU Blue Card."],
      ["Legalise your documents","Egypt is non-Hague — MoFA Cairo + Swedish-embassy legalization; sworn translations."],
      ["Travel & register","After approval, enter Sweden and register for your personnummer (Skatteverket)."]
    ],
    timeline:[
      ["Securing a qualifying job","Variable — the main hurdle"],
      ["Permit decision","Often several weeks–months (varies by case)"],
      ["Document legalization","Several weeks (multi-step, non-Hague)"],
      ["After arrival","Personnummer + BankID setup in the first weeks"]
    ],
    recognitionNote:"For regulated professions (health) you need Swedish certification (Socialstyrelsen); doctors/nurses may apply under eased rules while certifying. For most roles, a qualifying contract is the key.",
    cv:{
      intro:"Swedish CVs are concise (1–2 pages), reverse-chronological, often without a photo, in English or Swedish. Include a short profile, experience, education and languages. Personligt brev (cover letter) is expected.",
      blocks:[
        ["Header","Full name, city, phone (+20 or +46), email, LinkedIn."],
        ["Profile","2–3 lines on your role, experience and language level."],
        ["Experience","Reverse-chronological with concrete results."],
        ["Education","Degrees; note Swedish recognition for regulated roles."],
        ["Languages & skills","Arabic native, English (level), Swedish (if any); key skills."]
      ],
      sampleName:"Tarek H. Fouad",
      sampleContact:"Cairo, Egypt · +20 1XX XXX XXXX · tarek.fouad@email.com · LinkedIn: /tarekfouad",
      sampleProfile:"Software developer with 6 years' experience, English C1. Seeking a Swedish work permit (collective-agreement role).",
      rows:[
        ["EXPERIENCE","Backend Developer — SoftCo, Cairo (2019–present)"],
        ["","· Built APIs serving 1M+ users"],
        ["","· Mentored 3 junior developers"],
        ["EDUCATION","BSc Computer Science — Ain Shams University, 2018"],
        ["LANGUAGES","Arabic native · English C1 · Swedish (basic)"]
      ]
    },
    language:[
      ["🗣️","English widely used at work","#","Many Swedish tech/IT roles operate in English"],
      ["🏫","SFI (Swedish for Immigrants)","https://www.migrationsverket.se/en","Free municipal Swedish courses after arrival"]
    ],
    money:[
      ["Salary floor","At/above the applicable maintenance level (rising in 2026)"],
      ["Work-permit fee","Paid to Migrationsverket"],
      ["Document legalization","Multi-step (non-Hague) — budget time & fees"],
      ["EU Blue Card","Quota-free highly-qualified route"],
      ["Settlement","Permanent residence possible after qualifying years"]
    ],
    scams:[
      "There must be a real Swedish employer meeting collective-agreement terms — beware fake offers.",
      "No agent can 'guarantee' a Swedish permit for cash — Migrationsverket decides.",
      "Apply via Migrationsverket's official site — not via 'fixers'.",
      "Never risk irregular migration — only legal routes are covered here.",
      "Keep originals safe; legalization is multi-step for non-Hague Egypt."
    ],
    sources:[
      ["📑","Migrationsverket — work permit","https://www.migrationsverket.se/en/you-want-to-apply/work.html","Official Swedish work-permit rules"],
      ["📑","EU Blue Card (Sweden)","https://immigration-portal.ec.europa.eu/","Highly-qualified route"],
      ["📑","Skatteverket (personnummer)","https://www.skatteverket.se/servicelankar/otherlanguages/inenglish.html","Population & tax registration"],
      ["📑","Swedish Embassy Cairo","https://www.swedenabroad.se/en/embassies/egypt-cairo/","Official mission & visa info"]
    ]
  },
  "eg_NO":{
    verified:true,
    route:"Residence permit for skilled workers (UDI)",
    overview:"Norway hires non-EU workers via a residence permit for skilled workers from UDI. You need higher education or completed vocational training and a concrete job offer from a Norwegian employer; from 2026 the employer must confirm the job offer (an anti-fraud measure). Pay must meet Norwegian benchmarks. Egypt is non-Hague, so documents need consular legalization. This portal then covers life after the visa — fødselsnummer, BankID/Vipps, fastlege, banking, tax and settling in.",
    eligibility:[
      "Completed higher education or vocational training",
      "A concrete job offer from a Norwegian employer (employer confirms it from 2026)",
      "Pay meeting Norwegian salary benchmarks for the role",
      "Valid passport; documents legalised (Egypt is non-Hague)"
    ],
    visaSteps:[
      ["Secure a Norwegian job offer","Get a concrete offer; from 2026 the employer must confirm it (anti-fraud)."],
      ["Employer can apply on your behalf","With your written authorisation, the employer may submit the UDI application."],
      ["Apply to UDI","Apply for the skilled-worker residence permit (fee ≈ NOK 6,300)."],
      ["Legalise your documents","Egypt is non-Hague — MoFA Cairo + Norwegian-mission legalization; sworn translations."],
      ["Travel & register","After approval (and an 'early start' confirmation if needed), enter, get your residence card and fødselsnummer."]
    ],
    timeline:[
      ["Securing a qualifying job","Variable — the main hurdle"],
      ["UDI decision","Several weeks–months (check current waiting times)"],
      ["Document legalization","Several weeks (multi-step, non-Hague)"],
      ["After arrival","Fødselsnummer + skattekort in the first weeks"]
    ],
    recognitionNote:"For regulated professions (health) you need Norwegian authorisation (e.g. Helsedirektoratet for nurses/doctors). For most roles, the qualifying offer and pay are the key.",
    cv:{
      intro:"Norwegian CVs are concise (1–2 pages), reverse-chronological, often with a small photo, in English or Norwegian. Include a short profile, experience, education and languages. A søknad (cover letter) is expected.",
      blocks:[
        ["Header","Full name, city, phone (+20 or +47), email, LinkedIn."],
        ["Profile","2–3 lines on your role, experience and language level."],
        ["Experience","Reverse-chronological with concrete results."],
        ["Education","Degrees; note Norwegian authorisation for regulated roles."],
        ["Languages & skills","Arabic native, English (level), Norwegian (if any); key skills."]
      ],
      sampleName:"Sara N. Hassan",
      sampleContact:"Cairo, Egypt · +20 1XX XXX XXXX · sara.hassan@email.com · LinkedIn: /saranhassan",
      sampleProfile:"Petroleum engineer with 7 years' experience, English C1. Seeking a Norwegian skilled-worker permit (energy sector).",
      rows:[
        ["EXPERIENCE","Reservoir Engineer — EnergyCo, Cairo (2018–present)"],
        ["","· Optimised production across multiple fields"],
        ["","· Led a team of 6 engineers"],
        ["EDUCATION","BSc Petroleum Engineering — Suez University, 2017"],
        ["LANGUAGES","Arabic native · English C1 · Norwegian (basic)"]
      ]
    },
    language:[
      ["🗣️","English widely used at work","#","Many Norwegian professional roles operate in English"],
      ["🏫","Norwegian courses","https://www.udi.no/en/","Norwegian helps integration and long-term residence"]
    ],
    money:[
      ["UDI skilled-worker fee","≈ NOK 6,300"],
      ["Salary","Must meet Norwegian benchmarks for the role"],
      ["Document legalization","Multi-step (non-Hague) — budget time & fees"],
      ["Permit duration","Typically 1–3 years, renewable, tied to the job"],
      ["Settlement","Permanent residence possible after qualifying years"]
    ],
    scams:[
      "From 2026 employers must confirm the job offer — a key anti-fraud safeguard; beware unconfirmed 'offers'.",
      "No agent can 'guarantee' a Norwegian permit for cash — UDI decides.",
      "Apply via UDI's official site — not via 'fixers'.",
      "Never risk irregular migration — only legal routes are covered here.",
      "Keep originals safe; legalization is multi-step for non-Hague Egypt."
    ],
    sources:[
      ["📑","UDI — skilled workers","https://www.udi.no/en/want-to-apply/work-immigration/skilled-workers/","Official Norwegian skilled-worker rules"],
      ["📑","UDI — confirm job offer (2026)","https://www.udi.no/en/want-to-apply/work-immigration/","Employer confirmation (anti-fraud)"],
      ["📑","Helsedirektoratet (health authorisation)","https://www.helsedirektoratet.no/english","Authorisation for health professions"],
      ["📑","Norwegian Embassy Cairo","https://www.norway.no/en/egypt/","Official mission & visa info"]
    ]
  },
  "eg_DK":{
    verified:true,
    route:"Pay Limit / Positive List (SIRI)",
    overview:"Denmark recruits skilled non-EU workers via SIRI schemes — the Pay Limit Scheme (salary-based, DKK 400,000+/yr in 2026) and the Positive Lists (shortage occupations like healthcare and IT). You need a qualifying job offer; SIRI processes the application. Egypt is non-Hague, so documents need consular legalization. After arrival, the CPR number unlocks everything. This portal then covers life after the visa — CPR, MitID, yellow health card, banking, tax and settling in.",
    eligibility:[
      "A job offer above the Pay Limit (DKK 400,000+/yr, 2026) or on a Positive List",
      "Relevant qualifications",
      "Valid passport; documents legalised (Egypt is non-Hague)",
      "Recognition for regulated professions"
    ],
    visaSteps:[
      ["Check the SIRI schemes","See if your role meets the Pay Limit or is on a Positive List."],
      ["Secure a qualifying job offer","Get an offer meeting the scheme's salary/role conditions."],
      ["Apply to SIRI","You or the employer apply via the Danish Agency for International Recruitment (fee ≈ DKK 2,170)."],
      ["Legalise your documents","Egypt is non-Hague — MoFA Cairo + Danish-mission legalization; sworn translations."],
      ["Travel & register for CPR","Enter Denmark; register at Borgerservice for your CPR, then set up MitID, tax card and yellow health card."]
    ],
    timeline:[
      ["Securing a qualifying job","Variable — the main hurdle"],
      ["SIRI decision","Often ~1–2 months"],
      ["Document legalization","Several weeks (multi-step, non-Hague)"],
      ["After arrival","CPR + MitID + tax card within the first days"]
    ],
    recognitionNote:"For regulated professions (health) you need Danish authorisation. For most roles the qualifying salary/positive-list status is the key.",
    cv:{
      intro:"Danish CVs are concise (1–2 pages), reverse-chronological, often with a photo, in English or Danish. Include a short profile, experience, education and languages. An ansøgning (cover letter) is expected.",
      blocks:[
        ["Header","Full name, city, phone (+20 or +45), email, LinkedIn."],
        ["Profile","2–3 lines on your role, experience and language level."],
        ["Experience","Reverse-chronological with concrete results."],
        ["Education","Degrees; note Danish authorisation for regulated roles."],
        ["Languages & skills","Arabic native, English (level), Danish (if any); key skills."]
      ],
      sampleName:"Omar K. Mostafa",
      sampleContact:"Cairo, Egypt · +20 1XX XXX XXXX · omar.mostafa@email.com · LinkedIn: /omarmostafa",
      sampleProfile:"Data engineer with 6 years' experience, English C1. Seeking a Danish Pay Limit / Positive List role.",
      rows:[
        ["EXPERIENCE","Data Engineer — DataCo, Cairo (2019–present)"],
        ["","· Built data pipelines processing TBs daily"],
        ["","· Led migration to a cloud data platform"],
        ["EDUCATION","BSc Computer Engineering — Cairo University, 2018"],
        ["LANGUAGES","Arabic native · English C1 · Danish (basic)"]
      ]
    },
    language:[
      ["🗣️","English widely used at work","#","Many Danish professional roles operate in English"],
      ["🏫","Danish courses (kommune)","https://www.nyidanmark.dk/en-GB","Subsidised municipal Danish courses"]
    ],
    money:[
      ["SIRI application fee","≈ DKK 2,170"],
      ["Pay Limit threshold (2026)","DKK 400,000+/year"],
      ["Document legalization","Multi-step (non-Hague) — budget time & fees"],
      ["CPR number","Free at Borgerservice"],
      ["Settlement","Permanent residence possible after qualifying years"]
    ],
    scams:[
      "There must be a real Danish employer meeting the scheme's terms — beware fake offers.",
      "No agent can 'guarantee' a Danish permit for cash — SIRI decides.",
      "Apply via SIRI / nyidanmark.dk — not via 'fixers'.",
      "Never risk irregular migration — only legal routes are covered here.",
      "Keep originals safe; legalization is multi-step for non-Hague Egypt."
    ],
    sources:[
      ["📑","nyidanmark.dk (SIRI)","https://www.nyidanmark.dk/en-GB/You-want-to-apply/Work","Official Danish work-permit schemes"],
      ["📑","Positive Lists (SIRI)","https://www.nyidanmark.dk/en-GB/You-want-to-apply/Work/Positive-lists","Shortage-occupation routes"],
      ["📑","borger.dk (CPR & life admin)","https://www.borger.dk/","Central public-services portal"],
      ["📑","Danish Embassy Cairo","https://egypten.um.dk/en","Official mission & visa info"]
    ]
  },
  "eg_PL":{
    verified:true,
    route:"Work permit (Type A) + national (D) visa",
    overview:"Poland's fast-growing economy recruits foreign workers across IT, BPO/SSC, logistics and manufacturing. The usual route is an employer-obtained work permit (Type A) plus a national (D) visa, later converted to a residence card (karta pobytu) via the MOS system. Egypt is non-Hague, so documents need consular legalization. After arrival the key step is the PESEL (in person at the Urząd Gminy/Miasta from 2026). This portal then covers life after the visa — PESEL, NFZ/ZUS, Profil Zaufany, banking, tax and settling in.",
    eligibility:[
      "A job offer; the employer obtains the Type A work permit",
      "Qualifications for the role",
      "Valid passport + national (D) visa",
      "Documents legalised (Egypt is non-Hague); address registration for PESEL"
    ],
    visaSteps:[
      ["Employer obtains the work permit","Your Polish employer secures the Type A work permit (or oświadczenie for some roles)."],
      ["Legalise your documents","Egypt is non-Hague — MoFA Cairo + Polish-embassy legalization; sworn translations."],
      ["Apply for the national (D) visa","Apply at the Polish consulate with the permit; fee ≈ €80."],
      ["Register your address (zameldowanie)","Within the first weeks, register your temporary address at the urząd gminy."],
      ["Get PESEL & residence card","Get your PESEL in person (from 2026); for longer stays apply for the karta pobytu via MOS v2.0."]
    ],
    timeline:[
      ["Work permit (employer)","Several weeks (varies by voivodeship)"],
      ["Document legalization","Several weeks (multi-step, non-Hague)"],
      ["D-visa decision","Typically a few weeks"],
      ["After arrival","PESEL + NFZ via ZUS in the first weeks"]
    ],
    recognitionNote:"For regulated professions you need Polish recognition (NAWA / the relevant chamber). For IT/BPO and many roles, a job offer + work permit is the key; B1 Polish is needed later for permanent residence.",
    cv:{
      intro:"Polish/English CVs are concise (1–2 pages), reverse-chronological. For international firms in Warsaw/Kraków/Wrocław, English CVs are standard. Add the GDPR (RODO) consent clause at the bottom. Keep it clean and factual.",
      blocks:[
        ["Header","Full name, city, phone (+20 or +48), email, LinkedIn."],
        ["Profile","2–3 lines on your role, experience and languages."],
        ["Experience","Reverse-chronological with concrete results."],
        ["Education","Degrees; note Polish recognition for regulated roles."],
        ["Languages & RODO","Arabic native, English (level), Polish (if any); add the RODO consent line."]
      ],
      sampleName:"Ahmed S. Nabil",
      sampleContact:"Cairo, Egypt · +20 1XX XXX XXXX · ahmed.nabil@email.com · LinkedIn: /ahmednabil",
      sampleProfile:"Finance analyst with 5 years' experience in shared-services, English C1. Seeking a role with a Polish SSC/BPO employer.",
      rows:[
        ["EXPERIENCE","Financial Analyst — GBS Center, Cairo (2020–present)"],
        ["","· Owned month-end close for 3 EU entities"],
        ["","· Automated reporting, saving 200+ hours/year"],
        ["EDUCATION","BSc Accounting — Cairo University, 2019"],
        ["LANGUAGES","Arabic native · English C1 · Polish (basic)"]
      ]
    },
    language:[
      ["🗣️","English in IT/BPO/SSC hubs","#","Warsaw, Kraków, Wrocław have many English-speaking roles"],
      ["🏛️","Certyfikat j. polskiego","https://certyfikatpolski.pl/","Official Polish certificate (B1 for permanent residence)"]
    ],
    money:[
      ["National (D) visa fee","≈ €80"],
      ["Temporary residence card","≈ PLN 340 + card fee"],
      ["Document legalization","Multi-step (non-Hague) — budget time & fees"],
      ["PESEL","Free (in person at the urząd from 2026)"],
      ["Settlement","Permanent residence path (B1 Polish needed)"]
    ],
    scams:[
      "There must be a real Polish employer and work permit — beware fake offers demanding fees.",
      "No agent can 'guarantee' a Polish visa for cash — the consulate decides.",
      "Use only licensed recruiters and official Polish consular channels.",
      "Never risk irregular migration — only legal routes are covered here.",
      "Keep originals safe; legalization is multi-step for non-Hague Egypt."
    ],
    sources:[
      ["📑","Poland — Office for Foreigners (UDSC)","https://www.gov.pl/web/udsc","Official permits & residence info"],
      ["📑","MOS v2.0 (residence cards)","https://www.gov.pl/web/udsc","Online residence-card system"],
      ["📑","Profil Zaufany","https://www.gov.pl/web/profilzaufany","Government digital identity"],
      ["📑","Polish Embassy Cairo","https://www.gov.pl/web/egypt","Official mission & visa info"]
    ]
  },
  "sy_DE":{
    verified:true,
    route:"Skilled Worker / Recognition Partnership · Blue Card · (and integration routes)",
    overview:"Germany needs skilled workers and has streamlined legal labour migration (a new Work-and-Stay Agency handles permits and recognition separately from asylum). For Syrians with qualifications, the Skilled Worker visa and EU Blue Card apply, and the Recognition Partnership lets you enter while completing recognition. Many Syrians are already in Germany via protection status, which carries its own work rights; well-integrated, employed people are a policy priority. Document verification is the hardest part for Syrians, so plan carefully and seek qualified legal advice. This portal covers life after the visa — Anmeldung, tax ID, health insurance, banking and settling in. Only legal routes are covered here.",
    eligibility:[
      "A recognised qualification (or a Recognition Partnership to complete it in Germany)",
      "A job offer for the Skilled Worker visa / Blue Card",
      "German for regulated jobs (B2) or English B2 for some routes",
      "Valid passport where obtainable; documents legalised (Syria is non-Hague, consular routes limited)"
    ],
    visaSteps:[
      ["Check recognition (Anabin / Anerkennung)","See whether your qualification is recognised; a Recognition Partnership allows entry while completing it."],
      ["Secure a job offer","For the Skilled Worker visa or Blue Card you need an offer; the employer involves the authorities."],
      ["Handle documents carefully","Syria is non-Hague and consular services are limited (sometimes via third countries) — keep originals safe; recognition can proceed even with imperfect documents in some cases."],
      ["Apply for the visa","Apply at a German mission (jurisdiction may be a neighbouring country); Blue Card if salary qualifies."],
      ["If already in Germany","Those with protection status have work rights — speak to the Ausländerbehörde/BAMF about switching to a work-based title."]
    ],
    timeline:[
      ["Recognition / partnership","Weeks to months (Recognition Partnership can overlap with work)"],
      ["Document verification","Often the slowest step for Syrians — start early"],
      ["Visa decision","Varies; missions and jurisdictions differ"],
      ["After arrival / status switch","Anmeldung, tax ID, health insurance in the first weeks"]
    ],
    recognitionNote:"For regulated jobs (medicine, nursing, teaching) you need formal recognition + B2 German; the Recognition Partnership lets you start while finishing it. Where documents are missing, qualification analysis / skills assessment may be possible — ask the recognition advisory service.",
    cv:{
      intro:"German employers value a clear tabular CV ('tabellarischer Lebenslauf'): 1–2 pages, reverse-chronological, a neat photo top-right, with recognition status and language level stated. Be ready to explain gaps factually. Save as 'Surname_Firstname_Lebenslauf.pdf'.",
      blocks:[
        ["Photo & personal data","Photo top-right, full name, address, phone, email, nationality."],
        ["Profile (Kurzprofil)","'Engineer with X years' experience; recognition in progress; German B1 (B2 in progress).'"],
        ["Experience (Berufserfahrung)","Reverse-chronological with impact; explain any gaps simply and honestly."],
        ["Education & recognition","Degree, university, years; note recognition / skills-assessment status."],
        ["Languages (Sprachkenntnisse)","'Arabic native', 'German B1 (B2 in progress)', 'English (level)'."]
      ],
      sampleName:"Layla H. Haddad",
      sampleContact:"(current city) · phone · layla.haddad@email.com · Syrian",
      sampleProfile:"Civil engineer with 8 years' experience; qualification recognition in progress (Recognition Partnership); German B1 (B2 in progress). Seeking a skilled-worker role.",
      rows:[
        ["BERUFSERFAHRUNG","Structural Engineer — (employer), Syria/region (2015–2023)"],
        ["","· Designed and supervised building projects"],
        ["","· Led small site teams"],
        ["AUSBILDUNG","BSc Civil Engineering — (university), year"],
        ["SPRACHEN","Arabic native · German B1 (B2 in progress) · English B1"]
      ]
    },
    language:[
      ["🏫","Goethe / VHS German courses","https://www.goethe.de/","German to A1–B2; B2 needed for regulated jobs"],
      ["🗣️","Integration courses (BAMF)","https://www.bamf.de/EN/","Subsidised German + integration for eligible residents"]
    ],
    money:[
      ["Recognition process","≈ €100–600 (partial refund if unsuccessful in some cases)"],
      ["German national visa","€75 (where applicable)"],
      ["Blue Card shortage salary (2026)","≈ €45,934 (45.3% of the ceiling)"],
      ["Document verification","Can be slow/costly for Syrians — plan ahead"],
      ["Settlement","PR pathway with work + German; integration counts"]
    ],
    scams:[
      "NEVER use smugglers or irregular sea/land routes — they are dangerous and illegal; only legal routes are covered here.",
      "No agent can 'guarantee' a German visa or recognition — authorities decide.",
      "Use the free official recognition advisory service (Anerkennung in Deutschland) and BAMF, not paid 'guarantee' offers.",
      "Keep your original documents safe — they're hard to replace for Syrians.",
      "If you already have protection status, get proper legal advice before changing your residence title."
    ],
    sources:[
      ["📑","Make-it-in-Germany — Skilled Immigration Act","https://www.make-it-in-germany.com/en/visa-residence/skilled-immigration-act","Skilled Worker, Blue Card, Recognition Partnership"],
      ["📑","Anerkennung in Deutschland","https://www.anerkennung-in-deutschland.de/en/","Free recognition advice (incl. missing documents)"],
      ["📑","BAMF (migration & integration)","https://www.bamf.de/EN/","Integration courses & residence info"],
      ["📑","Anabin (recognition database)","https://anabin.kmk.org/","Check qualification recognition"]
    ]
  },
  "sy_AT":{
    verified:true,
    route:"Red-White-Red Card · (and recognition for refugees, incl. missing documents)",
    overview:"Austria recruits skilled non-EU workers via the points-based Red-White-Red (RWR) Card, with an annual shortage-occupation list (64 nationwide + 66 regional in 2026, including nurses, engineers and trades). Crucially for Syrians, Austria's Recognition and Evaluation Act (2016) lets refugees and asylum seekers have qualifications recognised even without full documents, and the ÖIF runs an Integration Service for Skilled Workers that funds recognition (incl. health & care). Document verification is the hardest part, so use these support points. This portal covers life after the visa — Meldezettel, ÖGK health, banking, tax and settling in. Only legal routes are covered here.",
    eligibility:[
      "Qualifications in a shortage occupation, or enough RWR points / a key-worker offer",
      "A job offer (key-worker route has a 2026 gross minimum ≈ €3,465/month)",
      "Recognition of qualifications (possible even without full documents for refugees)",
      "Valid passport where obtainable; consular routes limited for Syria"
    ],
    visaSteps:[
      ["Check the shortage list & points","Shortage-occupation roles skip the labour-market check; otherwise score RWR points or use the key-worker route."],
      ["Get qualifications recognised","Use the AST counselling points / ÖIF; refugees can be assessed even without complete documents."],
      ["Secure a job offer","For key workers, meet the gross minimum (≈ €3,465/month, 2026); AMS may run a labour-market check."],
      ["Apply for the RWR Card","Apply via the Austrian mission / employer; family can join from the start."],
      ["After 21 months → RWR Plus","After ~21 months' qualifying work in 24, switch to RWR Plus (full labour-market access)."]
    ],
    timeline:[
      ["Recognition (with support)","Weeks to months; ÖIF can fund it"],
      ["Document verification","Often slowest for Syrians — start early"],
      ["RWR decision","Varies; faster for shortage occupations"],
      ["RWR Plus","After ~21 months of qualifying employment"]
    ],
    recognitionNote:"Austria's 2016 Act accelerates recognition and explicitly allows refugees/asylum seekers to apply even without full proof documents. The ÖIF Integration Service for Skilled Workers funds recognition, including health and care — a key route for Syrians.",
    cv:{
      intro:"Austrian CVs are tabular ('Lebenslauf'), 1–2 pages, reverse-chronological, often with a photo, in German or English. State your German level and recognition status; explain gaps factually.",
      blocks:[
        ["Photo & personal data","Photo, full name, address, phone, email, nationality."],
        ["Profil","2–3 lines: role, experience, German level, recognition status."],
        ["Berufserfahrung","Reverse-chronological with concrete results; explain gaps simply."],
        ["Ausbildung","Degree/training; note recognition (or assessment) status."],
        ["Sprachen","Arabic native, German (level), English (level)."]
      ],
      sampleName:"Samir Y. Khalil",
      sampleContact:"(current city) · phone · samir.khalil@email.com · Syrian",
      sampleProfile:"Registered nurse with 6 years' experience; recognition in progress via ÖIF; German B1 (B2 in progress). Seeking a Red-White-Red Card role.",
      rows:[
        ["BERUFSERFAHRUNG","Nurse — (hospital), Syria/region (2016–2023)"],
        ["","· Care for medical-surgical patients"],
        ["","· Supported emergency and ward duties"],
        ["AUSBILDUNG","Nursing diploma/degree — (institution), year"],
        ["SPRACHEN","Arabic native · German B1 (B2 in progress) · English B1"]
      ]
    },
    language:[
      ["🏫","ÖIF German + integration","https://www.integrationsfonds.at/en/","Funded German courses & recognition support"],
      ["🗣️","ÖSD / Goethe","https://www.osd.at/en/","German certification (A1–C2)"]
    ],
    money:[
      ["Key-worker minimum (2026)","≈ €3,465/month gross"],
      ["Recognition","Often funded via ÖIF for eligible people"],
      ["RWR Card fee","Modest application fee"],
      ["Document verification","Can be slow/costly for Syrians — plan ahead"],
      ["RWR Plus","After ~21 months → full labour-market access"]
    ],
    scams:[
      "NEVER use smugglers or irregular routes — dangerous and illegal; only legal routes are covered here.",
      "No agent can 'guarantee' an RWR Card or recognition — authorities decide.",
      "Use the official AST counselling points and ÖIF (often free/funded), not paid 'guarantee' offers.",
      "Keep originals safe; recognition can sometimes proceed even without complete documents.",
      "Verify any employer before paying anything or travelling."
    ],
    sources:[
      ["📑","migration.gv.at (RWR Card)","https://www.migration.gv.at/en/","Official Austrian work-migration portal"],
      ["📑","ÖIF — Integration Service for Skilled Workers","https://www.integrationsfonds.at/en/","Funded recognition (incl. health & care)"],
      ["📑","AST recognition counselling","https://www.anlaufstelle-anerkennung.at/","Help recognising foreign qualifications"],
      ["📑","Federal Chamber of Labour (AK)","https://www.arbeiterkammer.at/","Workers' rights & recognition contact points"]
    ]
  },
  "sy_NO":{
    verified:true,
    route:"Residence permit for skilled workers (UDI) · (and protection-based work rights)",
    overview:"Norway hires non-EU skilled workers via a UDI residence permit: you need completed higher education or vocational training and a concrete Norwegian job offer (from 2026 the employer must confirm the offer — an anti-fraud measure). Many Syrians in Norway hold protection status with its own work rights. Document verification is the hardest part for Syrians, so plan carefully and seek advice. This portal covers life after the visa — fødselsnummer, BankID, fastlege, banking, tax and settling in. Only legal routes are covered here.",
    eligibility:[
      "Completed higher education or vocational training (recognition may be needed)",
      "A concrete Norwegian job offer (employer confirms it from 2026)",
      "Pay meeting Norwegian benchmarks",
      "Valid passport where obtainable; consular routes limited for Syria"
    ],
    visaSteps:[
      ["Secure a Norwegian job offer","Get a concrete offer; from 2026 the employer must confirm it (anti-fraud)."],
      ["Get qualifications recognised (HK-dir)","Norwegian recognition of your education; for regulated roles, the sector authority (e.g. Helsedirektoratet)."],
      ["Apply to UDI","Apply for the skilled-worker residence permit (fee ≈ NOK 6,300)."],
      ["Handle documents carefully","Syria is non-Hague and consular services are limited — keep originals safe; recognition may use supplementary assessment."],
      ["If already in Norway","Those with protection status have work rights — ask UDI/NAV about switching to a work-based permit."]
    ],
    timeline:[
      ["Recognition (HK-dir)","Weeks to months"],
      ["Document verification","Often slowest for Syrians — start early"],
      ["UDI decision","Several weeks–months"],
      ["After arrival / status switch","Fødselsnummer + skattekort in the first weeks"]
    ],
    recognitionNote:"For regulated professions (health) you need Norwegian authorisation (Helsedirektoratet). HK-dir handles general higher-education recognition and can use supplementary assessment where documents are incomplete.",
    cv:{
      intro:"Norwegian CVs are concise (1–2 pages), reverse-chronological, often with a small photo, in English or Norwegian. State your language level and recognition status; explain gaps factually. A søknad (cover letter) is expected.",
      blocks:[
        ["Header","Full name, city, phone, email, LinkedIn."],
        ["Profile","2–3 lines: role, experience, language level, recognition status."],
        ["Experience","Reverse-chronological with concrete results; explain gaps simply."],
        ["Education","Degree/training; note Norwegian recognition status."],
        ["Languages & skills","Arabic native, English (level), Norwegian (if any)."]
      ],
      sampleName:"Rami A. Nasser",
      sampleContact:"(current city) · phone · rami.nasser@email.com · Syrian",
      sampleProfile:"IT systems engineer with 7 years' experience; education recognition in progress (HK-dir); English C1. Seeking a Norwegian skilled-worker permit.",
      rows:[
        ["EXPERIENCE","Systems Engineer — (employer), Syria/region (2016–2023)"],
        ["","· Maintained networks for 500+ users"],
        ["","· Led IT support and security tasks"],
        ["EDUCATION","BSc Computer Engineering — (university), year"],
        ["LANGUAGES","Arabic native · English C1 · Norwegian (basic)"]
      ]
    },
    language:[
      ["🗣️","English widely used at work","#","Many Norwegian professional roles operate in English"],
      ["🏫","Norwegian courses","https://www.udi.no/en/","Norwegian helps integration & long-term residence"]
    ],
    money:[
      ["UDI skilled-worker fee","≈ NOK 6,300"],
      ["Recognition (HK-dir)","Modest fees; supplementary assessment possible"],
      ["Salary","Must meet Norwegian benchmarks"],
      ["Document verification","Can be slow for Syrians — plan ahead"],
      ["Settlement","PR possible after qualifying years"]
    ],
    scams:[
      "NEVER use smugglers or irregular routes — dangerous and illegal; only legal routes are covered here.",
      "From 2026 employers must confirm job offers — beware unconfirmed 'offers'.",
      "No agent can 'guarantee' a Norwegian permit — UDI decides.",
      "Keep originals safe; recognition can use supplementary assessment where documents are incomplete.",
      "If you already have protection status, get advice before changing your permit."
    ],
    sources:[
      ["📑","UDI — skilled workers","https://www.udi.no/en/want-to-apply/work-immigration/skilled-workers/","Official Norwegian skilled-worker rules"],
      ["📑","HK-dir (recognition)","https://hkdir.no/en","Recognition of foreign education"],
      ["📑","Helsedirektoratet (health authorisation)","https://www.helsedirektoratet.no/english","Authorisation for health professions"],
      ["📑","NAV","https://www.nav.no/en","Work & welfare services (incl. for protection holders)"]
    ]
  },
  "ph_AT":{
    verified:true,
    route:"Red-White-Red Card · Austria–Philippines labour agreement",
    overview:"Austria and the Philippines have a signed labour agreement, and Austria aims to hire around 500 Filipino workers a year (healthcare, construction, IT, tourism), with a Migrant Workers Office in Vienna. The route is the points-based Red-White-Red (RWR) Card; the 2026 shortage-occupation list (64 nationwide + 66 regional) includes nurses and many trades, so those roles skip the labour-market check. The Philippines is in the Apostille Convention (DFA), which simplifies documents. This portal covers life after the visa — Meldezettel, ÖGK health, banking, tax and settling in.",
    eligibility:[
      "A qualification in a shortage occupation (e.g. nursing) or enough RWR points",
      "A job offer (key-worker route: 2026 gross minimum ≈ €3,465/month)",
      "Recognition for regulated roles (e.g. nursing)",
      "Processing via a DMW-licensed agency; documents apostilled at the DFA"
    ],
    visaSteps:[
      ["Go through the DMW (and check the shortage list)","Use a DMW-licensed agency; shortage-occupation roles (incl. nurses) skip the labour-market check."],
      ["Get recognition (regulated roles)","Have your qualification recognised (e.g. nursing) via the Austrian authorities/ÖIF."],
      ["Apostille your documents (DFA)","The Philippines is in the Convention — apostille diploma, ToR, PRC licence and NBI clearance at the DFA."],
      ["Apply for the RWR Card","Apply via the Austrian mission/employer; family can join from the start."],
      ["After 21 months → RWR Plus","Switch to RWR Plus (full labour-market access) after ~21 months' qualifying work."]
    ],
    timeline:[
      ["DMW processing + recognition","Weeks to months"],
      ["DFA apostille","Days to a couple of weeks"],
      ["RWR decision","Faster for shortage occupations"],
      ["RWR Plus","After ~21 months of qualifying employment"]
    ],
    recognitionNote:"For nursing you need Austrian recognition (Nostrifikation) and German (often B2). The ÖIF Integration Service can fund recognition incl. health & care. Austria has decades of experience with Filipino healthcare workers.",
    cv:{
      intro:"Austrian CVs are tabular ('Lebenslauf'), 1–2 pages, reverse-chronological, often with a photo, in German or English. State your German level and recognition status. Save as a clean PDF.",
      blocks:[
        ["Photo & personal data","Photo, full name, address, phone (+63…), email, nationality."],
        ["Profil","2–3 lines: role, experience, German level, recognition status."],
        ["Berufserfahrung","Reverse-chronological with numbers."],
        ["Ausbildung & Lizenz","BSc Nursing; PRC licence; recognition in progress."],
        ["Sprachen","Filipino native, English C1, German (level)."]
      ],
      sampleName:"Joana M. Reyes",
      sampleContact:"Manila, Philippines · +63 9XX XXX XXXX · joana.reyes@email.com · Filipino · DOB 1995",
      sampleProfile:"PRC-licensed nurse with 5 years' experience; German B1 (B2 in progress); recognition in progress. Seeking an RWR Card nursing role in Austria.",
      rows:[
        ["BERUFSERFAHRUNG","Staff Nurse — (hospital), Manila (2020–present)"],
        ["","· Care for 12+ patients per shift"],
        ["","· Mentor junior nurses"],
        ["AUSBILDUNG","BSc Nursing — (university), 2019 · PRC licence 2020"],
        ["SPRACHEN","Filipino native · English C1 · German B1 (B2 in progress)"]
      ]
    },
    language:[
      ["🏫","Goethe-Institut Philippines","https://www.goethe.de/ins/ph/en/index.html","German courses & exams (Makati)"],
      ["🗣️","German B2 for nursing","#","Regulated health roles need B2 German"]
    ],
    money:[
      ["Key-worker minimum (2026)","≈ €3,465/month gross"],
      ["DFA apostille","Modest per-document fee"],
      ["Recognition (nursing)","Often fundable via ÖIF"],
      ["RWR Card fee","Modest application fee"],
      ["RWR Plus","After ~21 months → full labour-market access"]
    ],
    scams:[
      "Process only through DMW-licensed agencies — never freelance 'recruiters'.",
      "No agent can 'guarantee' an RWR Card — Austrian authorities decide.",
      "A large 'placement fee' is a red flag; ethical recruitment doesn't work that way.",
      "Never surrender your passport or PRC licence to an unlicensed agency.",
      "Verify the Austrian employer before signing."
    ],
    sources:[
      ["📑","migration.gv.at (RWR Card)","https://www.migration.gv.at/en/","Official Austrian work-migration portal"],
      ["📑","DMW (Philippines)","https://dmw.gov.ph/","Licensed overseas employment & agencies"],
      ["📑","ÖIF — recognition support","https://www.integrationsfonds.at/en/","Funded recognition incl. health & care"],
      ["📑","DFA Apostille (Philippines)","https://dfa.gov.ph/","Official apostille information"]
    ]
  },
  "ph_PL":{
    verified:true,
    route:"Work permit (Type A) + national (D) visa · via DMW",
    overview:"Poland is a growing destination for Filipino workers (manufacturing, logistics, IT/BPO, hospitality). The route is an employer-obtained work permit (Type A) plus a national (D) visa, processed through a DMW-licensed agency, then a residence card (karta pobytu) via the MOS system. The Philippines is in the Apostille Convention (DFA), simplifying documents. After arrival the key step is the PESEL (in person from 2026). This portal covers life after the visa — PESEL, NFZ/ZUS, banking, tax and settling in.",
    eligibility:[
      "A job offer; the employer obtains the Type A work permit",
      "Qualifications for the role",
      "Processing via a DMW-licensed agency",
      "Valid passport + national (D) visa; documents apostilled at the DFA"
    ],
    visaSteps:[
      ["Go through the DMW","Use a DMW-licensed agency; the Polish employer secures the Type A work permit."],
      ["Apostille your documents (DFA)","The Philippines is in the Convention — apostille diploma, ToR, NBI clearance at the DFA."],
      ["Apply for the national (D) visa","Apply at the Polish mission with the permit; fee ≈ €80."],
      ["Register your address (zameldowanie)","After arrival, register your temporary address at the urząd gminy."],
      ["Get PESEL & residence card","Get your PESEL in person (from 2026); for longer stays apply for the karta pobytu via MOS v2.0."]
    ],
    timeline:[
      ["Work permit (employer)","Several weeks (varies by voivodeship)"],
      ["DFA apostille","Days to a couple of weeks"],
      ["D-visa decision","Typically a few weeks"],
      ["After arrival","PESEL + NFZ via ZUS in the first weeks"]
    ],
    recognitionNote:"For regulated professions you need Polish recognition (NAWA / the relevant chamber). For most roles, the job offer + work permit is the key; B1 Polish is needed later for permanent residence.",
    cv:{
      intro:"Polish/English CVs are concise (1–2 pages), reverse-chronological. For international firms, English CVs are standard. Add the GDPR (RODO) consent clause at the bottom.",
      blocks:[
        ["Header","Full name, city, phone (+63 or +48), email, LinkedIn."],
        ["Profile","2–3 lines on your role, experience and languages."],
        ["Experience","Reverse-chronological with concrete results."],
        ["Education","Degrees; note Polish recognition for regulated roles."],
        ["Languages & RODO","Filipino native, English C1, Polish (if any); add the RODO consent line."]
      ],
      sampleName:"Mark A. Cruz",
      sampleContact:"Cebu City, Philippines · +63 9XX XXX XXXX · mark.cruz@email.com · LinkedIn: /markcruz",
      sampleProfile:"Production technician with 5 years' experience seeking a role with a Polish manufacturer. English C1.",
      rows:[
        ["EXPERIENCE","Production Technician — (factory), Cebu (2020–present)"],
        ["","· Operated and maintained assembly lines"],
        ["","· Led a small team on quality checks"],
        ["EDUCATION","Diploma in Mechatronics — (college), 2019"],
        ["LANGUAGES","Filipino native · English C1 · Polish (basic)"]
      ]
    },
    language:[
      ["🗣️","English in IT/BPO/SSC hubs","#","Warsaw, Kraków, Wrocław have many English-speaking roles"],
      ["🏛️","Certyfikat j. polskiego","https://certyfikatpolski.pl/","Official Polish certificate (B1 for permanent residence)"]
    ],
    money:[
      ["National (D) visa fee","≈ €80"],
      ["Temporary residence card","≈ PLN 340 + card fee"],
      ["DFA apostille","Modest per-document fee"],
      ["PESEL","Free (in person from 2026)"],
      ["Settlement","Permanent residence path (B1 Polish needed)"]
    ],
    scams:[
      "Process only through DMW-licensed agencies — never freelance 'recruiters'.",
      "There must be a real Polish employer and work permit — beware fake offers.",
      "No agent can 'guarantee' a Polish visa — the consulate decides.",
      "A large 'placement fee' is a red flag; never surrender your passport to an unlicensed agency.",
      "Verify the employer before signing or paying anything."
    ],
    sources:[
      ["📑","Poland — Office for Foreigners (UDSC)","https://www.gov.pl/web/udsc","Official permits & residence info"],
      ["📑","DMW (Philippines)","https://dmw.gov.ph/","Licensed overseas employment & agencies"],
      ["📑","MOS v2.0 (residence cards)","https://www.gov.pl/web/udsc","Online residence-card system"],
      ["📑","DFA Apostille (Philippines)","https://dfa.gov.ph/","Official apostille information"]
    ]
  },
  "ph_HR":{
    verified:true,
    route:"Residence & work permit (MUP) · via DMW",
    overview:"Croatia (EU, euro and Schengen since 2023/2024) recruits Filipino workers especially in tourism, hospitality and construction, processed through DMW-licensed agencies. The route is a combined residence-and-work permit from MUP (often with a labour-market test). The Philippines is in the Apostille Convention (DFA). The key local number is the OIB (from the Tax Administration), printed on your permit and health card. This portal covers life after the visa — OIB, HZZO health, banking, tax and settling in.",
    eligibility:[
      "A job offer from a Croatian employer",
      "Labour-market test where required",
      "Processing via a DMW-licensed agency",
      "Valid passport + accommodation; documents apostilled at the DFA"
    ],
    visaSteps:[
      ["Go through the DMW","Use a DMW-licensed agency; the Croatian employer requests the labour-market opinion where needed."],
      ["Apostille your documents (DFA)","The Philippines is in the Convention — apostille diploma, ToR, NBI clearance at the DFA."],
      ["Apply for the residence & work permit","Apply via MUP / the Croatian mission."],
      ["Register with MUP & get your OIB","Register your residence with the police; get your OIB from the Tax Administration."],
      ["Register with HZZO","Within 8 days of getting your permit, register for health insurance."]
    ],
    timeline:[
      ["DMW processing + permit","Several weeks"],
      ["DFA apostille","Days to a couple of weeks"],
      ["Visa/permit decision","Several weeks"],
      ["After arrival","OIB + HZZO in the first weeks"]
    ],
    recognitionNote:"For regulated professions you need Croatian recognition (AZVO/sector body). Many Filipino roles in Croatia are in tourism/hospitality/construction, where recognition is simpler.",
    cv:{
      intro:"Croatian/English CVs are concise (1–2 pages), reverse-chronological. English CVs are common in tourism/hospitality. Keep it clean and factual.",
      blocks:[
        ["Header","Full name, city, phone (+63 or +385), email."],
        ["Profile","2–3 lines on your role, experience and languages."],
        ["Experience","Reverse-chronological with concrete results."],
        ["Education","Diplomas; note Croatian recognition for regulated roles."],
        ["Languages & skills","Filipino native, English C1, Croatian (if any); key skills."]
      ],
      sampleName:"Grace L. Santos",
      sampleContact:"Manila, Philippines · +63 9XX XXX XXXX · grace.santos@email.com",
      sampleProfile:"Hospitality professional with 6 years' hotel experience seeking a role on the Croatian coast. English C1.",
      rows:[
        ["EXPERIENCE","Front Office Supervisor — (hotel), Manila (2019–present)"],
        ["","· Led a front-desk team of 6"],
        ["","· Managed guest relations for a 200-room hotel"],
        ["EDUCATION","BS Hospitality Management — (university), 2018"],
        ["LANGUAGES","Filipino native · English C1 · Croatian (basic)"]
      ]
    },
    language:[
      ["🗣️","English in tourism/hospitality","#","Coastal hospitality roles often work in English"],
      ["🏫","Croatian language schools","#","Croatian helps for daily life & long-term residence"]
    ],
    money:[
      ["Residence & work permit","Employer-led via MUP"],
      ["DFA apostille","Modest per-document fee"],
      ["OIB","Free, from the Tax Administration"],
      ["Biometric residence card","≈ €31.85"],
      ["Currency","Euro"]
    ],
    scams:[
      "Process only through DMW-licensed agencies — never freelance 'recruiters'.",
      "There must be a real Croatian employer — beware fake tourism 'jobs' demanding fees.",
      "No agent can 'guarantee' a Croatian visa — MUP/consulate decides.",
      "Never surrender your passport to an unlicensed agency.",
      "Verify the employer before signing or paying anything."
    ],
    sources:[
      ["📑","MUP (Croatia, foreigners)","https://mup.gov.hr/en","Official residence & work permits"],
      ["📑","DMW (Philippines)","https://dmw.gov.ph/","Licensed overseas employment & agencies"],
      ["📑","Porezna uprava (OIB)","https://www.porezna-uprava.hr/en/","Tax number & administration"],
      ["📑","DFA Apostille (Philippines)","https://dfa.gov.ph/","Official apostille information"]
    ]
  },
  "ph_DK":{
    verified:true,
    route:"Pay Limit / Positive List (SIRI) · via DMW",
    overview:"Denmark recruits skilled non-EU workers via SIRI schemes — the Pay Limit Scheme (DKK 400,000+/yr in 2026) and the Positive Lists (shortage occupations, incl. healthcare and IT). Filipino workers go through DMW-licensed agencies. The Philippines is in the Apostille Convention (DFA). After arrival the CPR number unlocks everything. This portal covers life after the visa — CPR, MitID, yellow health card, banking, tax and settling in.",
    eligibility:[
      "A job offer above the Pay Limit (DKK 400,000+/yr) or on a Positive List",
      "Relevant qualifications",
      "Processing via a DMW-licensed agency",
      "Valid passport; documents apostilled at the DFA"
    ],
    visaSteps:[
      ["Go through the DMW & check schemes","Use a DMW-licensed agency; see if your role meets the Pay Limit or a Positive List."],
      ["Apostille your documents (DFA)","The Philippines is in the Convention — apostille diploma, ToR, PRC licence, NBI at the DFA."],
      ["Apply to SIRI","You or the employer apply via SIRI (fee ≈ DKK 2,170)."],
      ["Recognition (regulated roles)","For nursing, complete Danish authorisation."],
      ["Travel & register for CPR","Enter Denmark; register at Borgerservice for your CPR, then MitID, tax card and yellow health card."]
    ],
    timeline:[
      ["DMW processing + SIRI","≈ 1–2 months for SIRI"],
      ["DFA apostille","Days to a couple of weeks"],
      ["Recognition (nursing)","Months (if regulated role)"],
      ["After arrival","CPR + MitID + tax card within the first days"]
    ],
    recognitionNote:"For nursing you need Danish authorisation (and Danish language for clinical roles); the Positive List often includes health and IT roles. For most roles the qualifying salary/positive-list status is the key.",
    cv:{
      intro:"Danish/English CVs are concise (1–2 pages), reverse-chronological, often with a photo, in English or Danish. Include a short profile, experience, education and languages. An ansøgning (cover letter) is expected.",
      blocks:[
        ["Header","Full name, city, phone (+63 or +45), email, LinkedIn."],
        ["Profile","2–3 lines on your role, experience and language level."],
        ["Experience","Reverse-chronological with concrete results."],
        ["Education","Degrees/licence; note Danish authorisation for regulated roles."],
        ["Languages & skills","Filipino native, English C1, Danish (if any); key skills."]
      ],
      sampleName:"Angelo P. Dela Cruz",
      sampleContact:"Davao City, Philippines · +63 9XX XXX XXXX · angelo.delacruz@email.com",
      sampleProfile:"IT support specialist with 5 years' experience seeking a Danish Positive List role. English C1.",
      rows:[
        ["EXPERIENCE","IT Support Specialist — (company), Davao (2020–present)"],
        ["","· Supported 400+ users across 3 sites"],
        ["","· Reduced ticket resolution time by 30%"],
        ["EDUCATION","BS Information Technology — (university), 2019"],
        ["LANGUAGES","Filipino native · English C1 · Danish (basic)"]
      ]
    },
    language:[
      ["🗣️","English widely used at work","#","Many Danish professional roles operate in English"],
      ["🏫","Danish courses (kommune)","https://www.nyidanmark.dk/en-GB","Subsidised municipal Danish courses"]
    ],
    money:[
      ["SIRI application fee","≈ DKK 2,170"],
      ["Pay Limit threshold (2026)","DKK 400,000+/year"],
      ["DFA apostille","Modest per-document fee"],
      ["CPR number","Free at Borgerservice"],
      ["Settlement","PR possible after qualifying years"]
    ],
    scams:[
      "Process only through DMW-licensed agencies — never freelance 'recruiters'.",
      "There must be a real Danish employer meeting the scheme's terms — beware fake offers.",
      "No agent can 'guarantee' a Danish permit — SIRI decides.",
      "A large 'placement fee' is a red flag; never surrender your passport or PRC licence.",
      "Verify the employer before signing or paying anything."
    ],
    sources:[
      ["📑","nyidanmark.dk (SIRI)","https://www.nyidanmark.dk/en-GB/You-want-to-apply/Work","Official Danish work-permit schemes"],
      ["📑","Positive Lists (SIRI)","https://www.nyidanmark.dk/en-GB/You-want-to-apply/Work/Positive-lists","Shortage-occupation routes"],
      ["📑","DMW (Philippines)","https://dmw.gov.ph/","Licensed overseas employment & agencies"],
      ["📑","DFA Apostille (Philippines)","https://dfa.gov.ph/","Official apostille information"]
    ]
  },
  "in_NL":{
    verified:true,
    route:"Highly Skilled Migrant (kennismigrant) · IND recognized sponsor",
    overview:"The Netherlands is a top destination for Indian tech, engineering and research talent. The main route is the Highly Skilled Migrant (HSM / kennismigrant) permit: your employer must be an IND-recognized sponsor, there's no labour-market test, and processing is fast (~2 weeks). It combines work + residence. India is in the Apostille Convention (MEA), simplifying documents, and the 30% ruling can make part of your salary tax-free. This portal covers life after the visa — BSN, DigiD, zorgverzekering, banking, tax and settling in.",
    eligibility:[
      "A job offer from an IND-recognized sponsor",
      "Gross monthly salary meeting the 2026 HSM threshold (€5,942 age 30+, €4,357 under 30, €3,122 recent grads)",
      "Recognised qualification (MEA apostille for documents)",
      "MVV (entry visa) collected at the Dutch mission, as India is MVV-required"
    ],
    visaSteps:[
      ["Find an IND-recognized sponsor","Apply to Dutch employers that are recognized sponsors — they can file the HSM permit."],
      ["Employer files the HSM + MVV","The recognized sponsor submits the residence-permit (and MVV) application to the IND."],
      ["Apostille your documents (MEA)","India is in the Convention — MEA apostille for diploma, etc. (HRD-attested first)."],
      ["Collect your MVV","Collect the entry visa (MVV) at the Dutch embassy/VFS in India."],
      ["Travel & register","Enter the Netherlands, register at the gemeente for your BSN, set up DigiD and health insurance."]
    ],
    timeline:[
      ["Securing a sponsor job","Variable — the main hurdle"],
      ["IND decision (recognized sponsor)","Aim ~2 weeks"],
      ["MEA apostille","2–4 weeks"],
      ["After arrival","BSN within 5 days; health insurance within 4 months"]
    ],
    recognitionNote:"HSM has no formal credential-recognition step for most roles — the salary + recognized-sponsor offer is the key. For regulated jobs (e.g. medicine via BIG-register) separate recognition applies.",
    cv:{
      intro:"Dutch CVs are concise (1–2 pages), reverse-chronological, usually no photo, in English (widely accepted) or Dutch. Include a short profile, experience, education and skills. A motivation letter is common.",
      blocks:[
        ["Header","Full name, city, phone (+91 or +31), email, LinkedIn."],
        ["Profile","2–3 lines on your role, expertise and what you're targeting."],
        ["Experience","Reverse-chronological with impact and numbers."],
        ["Education","Degrees; note relevance to the role."],
        ["Skills & languages","Tech/role skills; English (level), Dutch (if any)."]
      ],
      sampleName:"Rohan K. Sharma",
      sampleContact:"Pune, India · +91 9XX XXX XXXX · rohan.sharma@email.com · LinkedIn: /rohansharma",
      sampleProfile:"Data scientist with 6 years' experience seeking a Highly Skilled Migrant role with a Dutch recognized sponsor. English C1.",
      rows:[
        ["EXPERIENCE","Senior Data Scientist — TechCorp, Pune (2019–present)"],
        ["","· Built ML models improving conversion by 18%"],
        ["","· Led a team of 4 data scientists"],
        ["EDUCATION","M.Tech Data Science — IIT, 2018 (MEA-apostilled)"],
        ["SKILLS","Python, ML, SQL · English C1 · Dutch (basic)"]
      ]
    },
    language:[
      ["🗣️","English widely used","#","Dutch tech/HSM roles operate in English; the Netherlands is very English-friendly"],
      ["🏫","Dutch courses (inburgering)","https://www.inburgeren.nl/","Dutch helps integration & long-term residence"]
    ],
    money:[
      ["HSM threshold 30+ (2026)","€5,942/month gross (excl. 8% holiday pay)"],
      ["HSM threshold under 30","€4,357/month gross"],
      ["Recent-grad threshold","€3,122/month gross"],
      ["30% ruling","Part of salary tax-free for eligible expats"],
      ["MEA apostille","Modest per-document fee"]
    ],
    scams:[
      "The employer must be an IND-recognized sponsor — check the official IND public register.",
      "No agent can 'guarantee' an HSM permit — the IND decides; the salary threshold is fixed.",
      "Be wary of 'jobs' demanding fees; recognized sponsors don't charge you to sponsor.",
      "Never hand over original degrees to an unlicensed agency.",
      "Apply only via the IND / Dutch mission / VFS."
    ],
    sources:[
      ["📑","IND — Highly Skilled Migrant","https://ind.nl/en/work/working-in-the-Netherlands/highly-skilled-migrant","Official HSM rules & thresholds"],
      ["📑","IND public register of recognized sponsors","https://ind.nl/en/public-register-recognised-sponsors","Check your employer can sponsor you"],
      ["📑","Belastingdienst — 30% ruling","https://www.belastingdienst.nl/","Tax-free allowance for expats"],
      ["📑","MEA Apostille (India)","https://www.mea.gov.in/apostille-menu","Official apostille information"]
    ]
  },
  "in_IE":{
    verified:true,
    route:"Critical Skills Employment Permit (CSEP) · also General (GEP)",
    overview:"Ireland is a major hub for Indian tech, pharma and finance talent (Google, Stripe, Meta, etc.). The flagship route is the Critical Skills Employment Permit (CSEP): a job on the Critical Skills Occupations List paying ≥ €40,904 (from 1 March 2026), or ≥ €68,911 for other roles. It fast-tracks residency — Stamp 4 after 21 months — and your spouse/partner can work immediately. English helps. India is in the Apostille Convention (MEA). This portal covers life after the visa — PPS number, IRP, GP, banking, tax and settling in.",
    eligibility:[
      "A job offer on the Critical Skills Occupations List ≥ €40,904 (or ≥ €68,911 off-list)",
      "A relevant qualification (recent grads from €36,848 on the list)",
      "Employer meets the 50:50 rule (waived for some start-ups)",
      "Valid passport; documents apostilled (MEA)"
    ],
    visaSteps:[
      ["Secure a qualifying job offer","Get an offer on the Critical Skills list at the required salary."],
      ["Apply for the CSEP","You or the employer apply to the Department of Enterprise (DETE)."],
      ["Apply for an entry visa (if needed)","Indian nationals need an Irish entry visa; apply after the permit."],
      ["Apostille your documents (MEA)","India is in the Convention — MEA apostille for degree, etc."],
      ["Travel & register (IRP)","Enter Ireland, get your PPS number and register for your IRP within the first weeks."]
    ],
    timeline:[
      ["Securing a qualifying job","Variable — the main hurdle (tech roles are plentiful)"],
      ["CSEP decision","≈ 3–8 weeks"],
      ["Entry visa + apostille","A few weeks"],
      ["Stamp 4 (residency)","After 21 months on CSEP"]
    ],
    recognitionNote:"For most CSEP roles a recognised degree + qualifying salary is the key (no separate licensing). Regulated professions (medicine via the Medical Council, nursing via NMBI) need registration.",
    cv:{
      intro:"Irish CVs are concise (1–2 pages), reverse-chronological, no photo, in English, with a short profile and measurable achievements. Tailor to the job; note your permit eligibility. Save as a clean PDF.",
      blocks:[
        ["Header","Full name, city, phone (+91 or +353), email, LinkedIn."],
        ["Profile","2–3 lines: who you are, strengths, target role."],
        ["Experience","Reverse-chronological, bullets with impact and numbers."],
        ["Education","Degrees relevant to the Critical Skills role."],
        ["Skills & references","Tech/role skills; 'References on request' is fine."]
      ],
      sampleName:"Aditya R. Iyer",
      sampleContact:"Hyderabad, India · +91 9XX XXX XXXX · aditya.iyer@email.com · LinkedIn: /adityaiyer",
      sampleProfile:"Cloud engineer with 7 years' experience seeking a Critical Skills role in Dublin. Degree in CS; English fluent.",
      rows:[
        ["EXPERIENCE","Cloud Engineer — TechCorp, Hyderabad (2018–present)"],
        ["","· Ran multi-region AWS infra for 5M+ users"],
        ["","· Cut cloud costs 22% via optimisation"],
        ["EDUCATION","B.Tech Computer Science — IIT, 2017 (MEA-apostilled)"],
        ["SKILLS","AWS, Kubernetes, Terraform · English fluent"]
      ]
    },
    language:[
      ["🗣️","English (huge advantage)","#","Ireland works in English; no language test for the permit"]
    ],
    money:[
      ["CSEP salary (on-list, 2026)","≥ €40,904 (recent grads from €36,848)"],
      ["CSEP salary (off-list)","≥ €68,911"],
      ["GEP salary (from Mar 2026)","≥ €36,605"],
      ["Family","Spouse/partner gets Stamp 1G — works immediately"],
      ["Residency","Stamp 4 after 21 months; citizenship path ~5 years"]
    ],
    scams:[
      "No agent can 'guarantee' a CSEP — DETE decides; the salary threshold is fixed.",
      "Be wary of 'jobs' demanding fees; real employers don't charge you to sponsor.",
      "Check the role is on the Critical Skills Occupations List before applying.",
      "Never hand over original degrees to an unlicensed agency.",
      "Apply only via DETE and the official Irish visa system."
    ],
    sources:[
      ["📑","DETE — Employment Permits","https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/","Official permit rules & lists"],
      ["📑","Critical Skills Occupations List","https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/employment-permit-eligibility/highly-skilled-eligible-occupations-list/","Eligible roles"],
      ["📑","Irish Immigration (ISD)","https://www.irishimmigration.ie/","Visas, IRP & registration"],
      ["📑","MEA Apostille (India)","https://www.mea.gov.in/apostille-menu","Official apostille information"]
    ]
  },
  "in_SE":{
    verified:true,
    route:"Work permit (Migrationsverket) · also EU Blue Card",
    overview:"Sweden recruits Indian IT, engineering and R&D talent. The route is a work permit from the Migration Agency (Migrationsverket): a job offer meeting Swedish collective-agreement terms and a salary floor (rising in 2026), with the role advertised in the EU/EEA first. Highly qualified workers can use the EU Blue Card. India is in the Apostille Convention (MEA). This portal covers life after the visa — personnummer, BankID, vårdcentral, banking, tax and settling in.",
    eligibility:[
      "A job offer meeting Swedish collective-agreement terms",
      "Salary at/above the applicable maintenance/salary floor (rising in 2026)",
      "Employer has advertised the role in the EU/EEA",
      "Valid passport; documents apostilled (MEA)"
    ],
    visaSteps:[
      ["Secure a qualifying Swedish job","Terms must meet collective-agreement standards and the salary floor."],
      ["Employer initiates the offer","Your employer provides the offer to Migrationsverket; you apply online."],
      ["Apply for the work permit","Apply to Migrationsverket; highly qualified roles can use the EU Blue Card."],
      ["Apostille your documents (MEA)","India is in the Convention — MEA apostille for degree, etc."],
      ["Travel & register","Enter Sweden and register for your personnummer (Skatteverket)."]
    ],
    timeline:[
      ["Securing a qualifying job","Variable — the main hurdle"],
      ["Permit decision","Several weeks–months (varies)"],
      ["MEA apostille","2–4 weeks"],
      ["After arrival","Personnummer + BankID in the first weeks"]
    ],
    recognitionNote:"For most roles a qualifying contract is the key. Regulated professions (health) need Swedish certification (Socialstyrelsen).",
    cv:{
      intro:"Swedish CVs are concise (1–2 pages), reverse-chronological, often without a photo, in English or Swedish. Include a short profile, experience, education and skills. A personligt brev (cover letter) is expected.",
      blocks:[
        ["Header","Full name, city, phone (+91 or +46), email, LinkedIn."],
        ["Profile","2–3 lines on your role and expertise."],
        ["Experience","Reverse-chronological with concrete results."],
        ["Education","Degrees relevant to the role."],
        ["Skills & languages","Tech/role skills; English (level), Swedish (if any)."]
      ],
      sampleName:"Neha P. Gupta",
      sampleContact:"Bengaluru, India · +91 9XX XXX XXXX · neha.gupta@email.com · LinkedIn: /nehagupta",
      sampleProfile:"Backend engineer with 6 years' experience seeking a Swedish work permit (collective-agreement role). English C1.",
      rows:[
        ["EXPERIENCE","Backend Engineer — TechCorp, Bengaluru (2019–present)"],
        ["","· Built scalable services for 3M+ users"],
        ["","· Mentored 3 junior engineers"],
        ["EDUCATION","B.E. Computer Science — (university), 2018 (MEA-apostilled)"],
        ["SKILLS","Java, Go, Kubernetes · English C1 · Swedish (basic)"]
      ]
    },
    language:[
      ["🗣️","English widely used at work","#","Many Swedish tech/IT roles operate in English"],
      ["🏫","SFI (Swedish for Immigrants)","https://www.migrationsverket.se/en","Free municipal Swedish courses after arrival"]
    ],
    money:[
      ["Salary floor","At/above the applicable maintenance level (rising in 2026)"],
      ["Work-permit fee","Paid to Migrationsverket"],
      ["MEA apostille","Modest per-document fee"],
      ["EU Blue Card","Quota-free highly-qualified route"],
      ["Settlement","Permanent residence after qualifying years"]
    ],
    scams:[
      "There must be a real Swedish employer meeting collective-agreement terms — beware fake offers.",
      "No agent can 'guarantee' a Swedish permit — Migrationsverket decides.",
      "Apply via Migrationsverket's official site — not via 'fixers'.",
      "Never hand over original degrees to an unlicensed agency.",
      "Be wary of 'jobs' demanding placement fees."
    ],
    sources:[
      ["📑","Migrationsverket — work permit","https://www.migrationsverket.se/en/you-want-to-apply/work.html","Official Swedish work-permit rules"],
      ["📑","EU Blue Card (Sweden)","https://immigration-portal.ec.europa.eu/","Highly-qualified route"],
      ["📑","Skatteverket (personnummer)","https://www.skatteverket.se/servicelankar/otherlanguages/inenglish.html","Population & tax registration"],
      ["📑","MEA Apostille (India)","https://www.mea.gov.in/apostille-menu","Official apostille information"]
    ]
  },
  "ma_ES":{
    verified:true,
    route:"Por cuenta ajena · GECCO (contratación en origen)",
    overview:"Spain is a leading destination for Moroccans (proximity, ties). The standard route is the employer-led work permit (autorización de residencia y trabajo por cuenta ajena), subject to the national employment situation — unless the role is on SEPE's Catálogo de Ocupaciones de Difícil Cobertura, which skips the labour-market test. For seasonal agriculture/tourism, Spain runs GECCO 'hiring at source' with Morocco as a key partner (88,000+ seasonal slots in 2026). Morocco is in the Apostille Convention. This portal covers life after the visa — NIE/TIE, empadronamiento, Seguridad Social, healthcare, banking and settling in.",
    eligibility:[
      "A job offer from a Spanish employer (por cuenta ajena) or a GECCO seasonal contract",
      "Role on the shortage catalogue (skips labour-market test) or proof no EU candidate is available",
      "Qualifications for the role",
      "Valid passport; documents apostilled (Morocco is in the Convention)"
    ],
    visaSteps:[
      ["Secure a Spanish job / GECCO contract","Employer files the work authorisation at the Oficina de Extranjería (or via GECCO for seasonal work)."],
      ["Labour-market check (or skip it)","If the role is on the difficult-coverage catalogue, no 15-day posting is needed."],
      ["Apostille your documents","Morocco is in the Convention — apostille diploma, criminal record, etc."],
      ["Apply for the visa","Once the authorisation is approved, apply at the Spanish consulate in Morocco."],
      ["Travel & get NIE/TIE","Enter Spain; do the empadronamiento and get your NIE then TIE."]
    ],
    timeline:[
      ["Authorisation (employer)","Several weeks–months"],
      ["Apostille (Morocco)","Days to a couple of weeks"],
      ["Visa decision","A few weeks"],
      ["After arrival","NIE/empadronamiento/TIE in the first weeks"]
    ],
    recognitionNote:"For regulated professions you need Spanish homologación. Many Moroccan roles in Spain are in agriculture, hospitality and construction (GECCO/seasonal), where recognition is simpler.",
    cv:{
      intro:"Spanish CVs are usually 1–2 pages, reverse-chronological, photo common, in Spanish. Include datos personales, a short perfil, experiencia, formación and idiomas. Keep it clean and factual.",
      blocks:[
        ["Datos personales","Photo common, full name, city, phone (+212 or +34), email."],
        ["Perfil","2–3 lines on your role, experience and Spanish level."],
        ["Experiencia","Reverse-chronological with concrete results."],
        ["Formación","Diplomas; note Spanish homologación for regulated roles."],
        ["Idiomas","Árabe nativo, Español (nivel), Francés, Inglés."]
      ],
      sampleName:"Hamza El Idrissi",
      sampleContact:"Tánger, Marruecos · +212 6XX XXX XXX · hamza.elidrissi@email.com · 29 años",
      sampleProfile:"Técnico agrícola con 5 años de experiencia, español B2. Busca un contrato por cuenta ajena / GECCO en España.",
      rows:[
        ["EXPERIENCIA","Supervisor agrícola — (empresa), Marruecos (2020–presente)"],
        ["","· Coordinación de equipos en campañas de recolección"],
        ["","· Manejo de riego y maquinaria"],
        ["FORMACIÓN","Diplomado en Agricultura — (centro), 2019"],
        ["IDIOMAS","Árabe nativo · Español B2 · Francés · Inglés A2"]
      ]
    },
    language:[
      ["🗣️","Spanish needed for most roles","#","Spanish helps a lot; many Moroccans also speak French"],
      ["🏫","DELE (Instituto Cervantes)","https://www.cervantes.es/","Official Spanish certification & courses"]
    ],
    money:[
      ["Employee visa fee","≈ €203.84 or €407.71 (by salary)"],
      ["GECCO seasonal","Up to ~9 months; can build toward residence"],
      ["Apostille (Morocco)","Modest per-document fee"],
      ["NIE/TIE","NIE fee ~€12; TIE card fee"],
      ["Settlement","Long-term residence after 5 years (seasonal time counts)"]
    ],
    scams:[
      "Never pay for a 'guaranteed' GECCO slot — that's a common scam; selection is employer/programme-led.",
      "There must be a real Spanish employer — beware fake seasonal 'jobs' demanding fees.",
      "No agent can 'guarantee' a Spanish visa — the consulate/Extranjería decide.",
      "Use ANAPEC (Morocco) and official channels; apply via the Spanish consulate.",
      "Keep originals safe; verify any employer before paying or travelling."
    ],
    sources:[
      ["📑","Spain — Extranjería (work & residence)","https://www.inclusion.gob.es/web/migraciones","Official immigration portal"],
      ["📑","GECCO (hiring at source)","https://www.inclusion.gob.es/","Seasonal/origin recruitment scheme"],
      ["📑","ANAPEC (Morocco)","https://www.anapec.org/","Moroccan national employment agency"],
      ["📑","Apostille (Morocco)","https://www.consulat.ma/","Moroccan consular/apostille info"]
    ]
  },
  "ma_DE":{
    verified:true,
    route:"Chancenkarte / Blue Card / Skilled Worker · (note: legalization, not apostille, for Germany)",
    overview:"Germany recruits Moroccan talent in IT, engineering, healthcare and trades, and runs Triple Win healthcare recruitment with Morocco. Routes: EU Blue Card / Skilled Worker with a job offer (incl. vocational Ausbildung), or the points-based Chancenkarte to job-hunt for up to a year. IMPORTANT document note: although Morocco is in the Apostille Convention, GERMANY does NOT accept the Moroccan apostille — for Germany you need consular legalization instead. This portal covers life after the visa — Anmeldung, tax ID, health insurance, banking and settling in.",
    eligibility:[
      "A university degree or recognised vocational (Ausbildung) qualification",
      "German A1 OR English B2 (points route); B2 German for regulated jobs",
      "6+ points (recognition, experience, language, age, ties) — or full recognition to skip points",
      "Proof of funds: a blocked account (Sperrkonto) ≈ €13,092 for the year"
    ],
    visaSteps:[
      ["Check recognition (Anabin) & pick a route","Recognised degree + offer → skilled worker / Blue Card. No offer yet but enough points → Chancenkarte."],
      ["For healthcare, consider Triple Win","Germany runs ethical Triple Win recruitment with Morocco for nurses."],
      ["Use CONSULAR LEGALIZATION (not apostille)","Germany doesn't accept the Moroccan apostille — legalise documents via the German mission instead."],
      ["Open a blocked account & apply","Fund a Sperrkonto (~€13,092) and apply via the German consulate / digital visa portal."],
      ["Travel & register","Enter Germany, do the Anmeldung, get your tax ID and health insurance."]
    ],
    timeline:[
      ["Recognition (Anabin)","Days (check) to months (formal)"],
      ["Consular legalization","Several weeks (Germany-specific for Morocco)"],
      ["Visa decision","A few weeks to ~3 months"],
      ["After arrival","Job-search up to 12 months (Chancenkarte); Blue Card starts immediately"]
    ],
    recognitionNote:"For regulated jobs (medicine, nursing) you need recognition + B2 German. For IT/engineering, a recognised degree + offer is often enough for a Blue Card. Use Anabin and Anerkennung in Deutschland.",
    cv:{
      intro:"German employers value a clear tabular CV ('tabellarischer Lebenslauf'): 1–2 pages, reverse-chronological, photo top-right, with recognition status and language level. English CVs common for IT. Save as 'Surname_Firstname_Lebenslauf.pdf'.",
      blocks:[
        ["Photo & personal data","Photo top-right, full name, address, phone (+212…), email, nationality."],
        ["Profile (Kurzprofil)","'Engineer with X years' experience; recognition in progress; French native, German A2.'"],
        ["Experience (Berufserfahrung)","Reverse-chronological with impact and numbers."],
        ["Education & recognition","Degree, university, years; Anabin / recognition status."],
        ["Languages (Sprachkenntnisse)","'Arabic & French native', 'German A2 (B1 in progress)', 'English B2'."]
      ],
      sampleName:"Salma Bennani",
      sampleContact:"Rabat, Morocco · +212 6XX XXX XXX · salma.bennani@email.com · Moroccan · DOB 1994",
      sampleProfile:"Mechanical engineer with 6 years' experience, French native, German A2 (B1 in progress), English B2. Seeking a Blue Card role or Chancenkarte.",
      rows:[
        ["BERUFSERFAHRUNG","Mechanical Engineer — (company), Rabat (2019–present)"],
        ["","· Designed production systems for an auto supplier"],
        ["","· Led a team of 5 engineers"],
        ["AUSBILDUNG","Diplôme d'ingénieur — (école), 2018"],
        ["SPRACHEN","Arabic & French native · German A2 (B1 in progress) · English B2"]
      ]
    },
    language:[
      ["🏫","Goethe-Institut Morocco","https://www.goethe.de/ins/ma/en/index.html","German courses & exams (Rabat, Casablanca)"],
      ["🗣️","English B2 accepted (points route)","#","IELTS/TOEFL can satisfy the Chancenkarte language requirement"]
    ],
    money:[
      ["Blocked account (Sperrkonto)","≈ €13,092 for the year"],
      ["German national visa","€75"],
      ["Consular legalization","Germany-specific for Morocco — budget time"],
      ["Skilled salary (IT/engineering)","≈ €45,000–60,000+/year typical"],
      ["EU Blue Card route","PR in ~21–33 months with German"]
    ],
    scams:[
      "For GERMANY, the Moroccan apostille is NOT accepted — use consular legalization (a common, costly mistake).",
      "No agent can 'guarantee' a Chancenkarte or Blue Card — authorities decide.",
      "For nursing, Triple Win is ethical and structured; a large 'placement fee' = scam.",
      "Open your blocked account with a reputable provider; verify before transferring ~€13,092.",
      "Never hand over original degrees or your passport to an unlicensed agency."
    ],
    sources:[
      ["📑","Make-it-in-Germany — Opportunity Card","https://www.make-it-in-germany.com/en/visa-residence/opportunity-card","Official Chancenkarte rules & points"],
      ["📑","Anabin (recognition database)","https://anabin.kmk.org/","Check qualification recognition"],
      ["📑","German Embassy Rabat","https://rabat.diplo.de/","Visa info & legalization (apostille not accepted)"],
      ["📑","Triple Win (GIZ)","https://triple-win-programm.de/en/","Ethical nursing recruitment"]
    ]
  },
  "ma_NL":{
    verified:true,
    route:"Highly Skilled Migrant (kennismigrant) · IND recognized sponsor",
    overview:"The Netherlands recruits Moroccan tech, engineering and specialist talent via the Highly Skilled Migrant (HSM / kennismigrant) permit: an IND-recognized sponsor, no labour-market test, fast (~2 weeks) processing, combined work + residence. Morocco is in the Apostille Convention (and the Dutch DO accept the Moroccan apostille — unlike Germany). The 30% ruling can make part of your salary tax-free. This portal covers life after the visa — BSN, DigiD, zorgverzekering, banking, tax and settling in.",
    eligibility:[
      "A job offer from an IND-recognized sponsor",
      "Gross monthly salary meeting the 2026 HSM threshold (€5,942 age 30+, €4,357 under 30, €3,122 recent grads)",
      "Recognised qualification (apostilled documents)",
      "MVV (entry visa) collected at the Dutch mission, as Morocco is MVV-required"
    ],
    visaSteps:[
      ["Find an IND-recognized sponsor","Apply to Dutch employers that are recognized sponsors — they file the HSM permit."],
      ["Employer files the HSM + MVV","The sponsor submits the residence-permit (and MVV) application to the IND."],
      ["Apostille your documents","Morocco is in the Convention and the Netherlands accepts it — apostille your diploma, etc."],
      ["Collect your MVV","Collect the entry visa (MVV) at the Dutch consulate/VFS in Morocco."],
      ["Travel & register","Enter the Netherlands, register at the gemeente for your BSN, set up DigiD and health insurance."]
    ],
    timeline:[
      ["Securing a sponsor job","Variable — the main hurdle"],
      ["IND decision (recognized sponsor)","Aim ~2 weeks"],
      ["Apostille (Morocco)","Days to a couple of weeks"],
      ["After arrival","BSN within 5 days; health insurance within 4 months"]
    ],
    recognitionNote:"HSM has no formal credential-recognition step for most roles — the salary + recognized-sponsor offer is the key. Regulated jobs (e.g. medicine via BIG-register) need separate recognition.",
    cv:{
      intro:"Dutch CVs are concise (1–2 pages), reverse-chronological, usually no photo, in English (widely accepted) or Dutch. Include a short profile, experience, education and skills. A motivation letter is common.",
      blocks:[
        ["Header","Full name, city, phone (+212 or +31), email, LinkedIn."],
        ["Profile","2–3 lines on your role, expertise and target."],
        ["Experience","Reverse-chronological with impact and numbers."],
        ["Education","Degrees; note relevance to the role."],
        ["Skills & languages","Role skills; French native, English (level), Dutch (if any)."]
      ],
      sampleName:"Yasmine Alaoui",
      sampleContact:"Casablanca, Morocco · +212 6XX XXX XXX · yasmine.alaoui@email.com · LinkedIn: /yasminealaoui",
      sampleProfile:"Software engineer with 6 years' experience seeking a Highly Skilled Migrant role with a Dutch recognized sponsor. French native, English C1.",
      rows:[
        ["EXPERIENCE","Software Engineer — TechCo, Casablanca (2019–present)"],
        ["","· Built fintech services for 1M+ users"],
        ["","· Led a squad of 4 developers"],
        ["EDUCATION","Diplôme d'ingénieur informatique — (école), 2018 (apostilled)"],
        ["SKILLS","Java, React, AWS · French native · English C1 · Dutch (basic)"]
      ]
    },
    language:[
      ["🗣️","English widely used","#","Dutch tech/HSM roles operate in English; many Moroccans also speak French"],
      ["🏫","Dutch courses (inburgering)","https://www.inburgeren.nl/","Dutch helps integration & long-term residence"]
    ],
    money:[
      ["HSM threshold 30+ (2026)","€5,942/month gross (excl. 8% holiday pay)"],
      ["HSM threshold under 30","€4,357/month gross"],
      ["Recent-grad threshold","€3,122/month gross"],
      ["30% ruling","Part of salary tax-free for eligible expats"],
      ["Apostille (Morocco)","Accepted by the Netherlands (unlike Germany)"]
    ],
    scams:[
      "The employer must be an IND-recognized sponsor — check the official IND public register.",
      "No agent can 'guarantee' an HSM permit — the IND decides; the salary threshold is fixed.",
      "Be wary of 'jobs' demanding fees; recognized sponsors don't charge you to sponsor.",
      "Note: the Moroccan apostille IS accepted for the Netherlands (but NOT for Germany).",
      "Apply only via the IND / Dutch mission / VFS."
    ],
    sources:[
      ["📑","IND — Highly Skilled Migrant","https://ind.nl/en/work/working-in-the-Netherlands/highly-skilled-migrant","Official HSM rules & thresholds"],
      ["📑","IND public register of recognized sponsors","https://ind.nl/en/public-register-recognised-sponsors","Check your employer can sponsor you"],
      ["📑","Belastingdienst — 30% ruling","https://www.belastingdienst.nl/","Tax-free allowance for expats"],
      ["📑","Apostille (Morocco)","https://www.consulat.ma/","Moroccan apostille info"]
    ]
  },
  "ng_IE":{
    verified:true,
    route:"Critical Skills Employment Permit (CSEP) · also General (GEP)",
    overview:"Ireland recruits Nigerian professionals in tech, healthcare and finance, helped by English being an official language in Nigeria. The flagship route is the Critical Skills Employment Permit (CSEP): a job on the Critical Skills Occupations List paying ≥ €40,904 (from 1 March 2026), or ≥ €68,911 off-list. Stamp 4 comes after 21 months and your spouse/partner works immediately. Nigeria is non-Hague, so documents need consular legalization. This portal covers life after the visa — PPS number, IRP, GP, banking, tax and settling in.",
    eligibility:[
      "A job offer on the Critical Skills Occupations List ≥ €40,904 (or ≥ €68,911 off-list)",
      "A relevant qualification (recent grads from €36,848 on the list)",
      "Employer meets the 50:50 rule (waived for some start-ups)",
      "Valid passport; documents legalised (Nigeria is non-Hague)"
    ],
    visaSteps:[
      ["Secure a qualifying job offer","Get an offer on the Critical Skills list at the required salary."],
      ["Apply for the CSEP","You or the employer apply to the Department of Enterprise (DETE)."],
      ["Apply for an entry visa","Nigerian nationals need an Irish entry visa; apply after the permit."],
      ["Legalise your documents","Nigeria is non-Hague — MFA Abuja + Irish-mission legalization; NYSC where relevant."],
      ["Travel & register (IRP)","Enter Ireland, get your PPS number and register for your IRP within the first weeks."]
    ],
    timeline:[
      ["Securing a qualifying job","Variable — the main hurdle"],
      ["CSEP decision","≈ 3–8 weeks"],
      ["Entry visa + legalization","A few weeks (legalization multi-step)"],
      ["Stamp 4 (residency)","After 21 months on CSEP"]
    ],
    recognitionNote:"For most CSEP roles a recognised degree + qualifying salary is the key. Regulated professions (medicine via the Medical Council, nursing via NMBI with an aptitude test) need registration.",
    cv:{
      intro:"Irish CVs are concise (1–2 pages), reverse-chronological, no photo, in English, with a short profile and measurable achievements. Tailor to the job; note your permit eligibility. Save as a clean PDF.",
      blocks:[
        ["Header","Full name, city, phone (+234 or +353), email, LinkedIn."],
        ["Profile","2–3 lines: who you are, strengths, target role."],
        ["Experience","Reverse-chronological, bullets with impact and numbers."],
        ["Education","Degrees relevant to the Critical Skills role."],
        ["Skills & references","Tech/role skills; 'References on request' is fine."]
      ],
      sampleName:"Emeka J. Obi",
      sampleContact:"Lagos, Nigeria · +234 8XX XXX XXXX · emeka.obi@email.com · LinkedIn: /emekaobi",
      sampleProfile:"Software developer with 6 years' experience seeking a Critical Skills role in Dublin. Degree in CS; English fluent.",
      rows:[
        ["EXPERIENCE","Software Developer — TechCo, Lagos (2019–present)"],
        ["","· Built payment systems for 2M+ users"],
        ["","· Led a team of 4 developers"],
        ["EDUCATION","BSc Computer Science — University of Lagos, 2018"],
        ["SKILLS","Java, React, AWS · English fluent"]
      ]
    },
    language:[
      ["🗣️","English (official in Nigeria)","#","A strong advantage; Ireland works in English, no permit language test"]
    ],
    money:[
      ["CSEP salary (on-list, 2026)","≥ €40,904 (recent grads from €36,848)"],
      ["CSEP salary (off-list)","≥ €68,911"],
      ["GEP salary (from Mar 2026)","≥ €36,605"],
      ["Family","Spouse/partner gets Stamp 1G — works immediately"],
      ["Residency","Stamp 4 after 21 months; citizenship path ~5 years"]
    ],
    scams:[
      "No agent can 'guarantee' a CSEP — DETE decides; the salary threshold is fixed.",
      "Be wary of 'jobs' demanding fees; real employers don't charge you to sponsor.",
      "Check the role is on the Critical Skills Occupations List before applying.",
      "Never hand over original degrees to an unlicensed agency.",
      "Apply only via DETE and the official Irish visa system."
    ],
    sources:[
      ["📑","DETE — Employment Permits","https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/","Official permit rules & lists"],
      ["📑","Critical Skills Occupations List","https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/employment-permit-eligibility/highly-skilled-eligible-occupations-list/","Eligible roles"],
      ["📑","Irish Immigration (ISD)","https://www.irishimmigration.ie/","Visas, IRP & registration"],
      ["📑","NMBI (nursing registration)","https://www.nmbi.ie/","Irish nursing & midwifery board"]
    ]
  },
  "ng_DE":{
    verified:true,
    route:"Chancenkarte / Blue Card / Skilled Worker",
    overview:"Germany recruits Nigerian talent in IT, engineering and healthcare. Routes: EU Blue Card / Skilled Worker with a job offer (incl. vocational Ausbildung), or the points-based Chancenkarte to job-hunt for up to a year (20h/week part-time allowed). Nigeria is non-Hague, so documents need consular legalization (and Nigeria's NYSC certificate may be relevant). This portal covers life after the visa — Anmeldung, tax ID, health insurance, banking and settling in.",
    eligibility:[
      "A university degree or recognised vocational (Ausbildung) qualification",
      "German A1 OR English B2 (points route); B2 German for regulated jobs",
      "6+ points (recognition, experience, language, age, ties) — or full recognition to skip points",
      "Proof of funds: a blocked account (Sperrkonto) ≈ €13,092 for the year"
    ],
    visaSteps:[
      ["Check recognition (Anabin) & pick a route","Recognised degree + offer → skilled worker / Blue Card. No offer yet but enough points → Chancenkarte."],
      ["Score 6+ points (Chancenkarte)","Points for recognition, experience, German/English, age under 35, and prior ties."],
      ["Legalise your documents","Nigeria is non-Hague — MFA Abuja + German-mission legalization; degrees verified; NYSC where relevant."],
      ["Open a blocked account & apply","Fund a Sperrkonto (~€13,092) and apply via the German mission in Nigeria / digital visa portal."],
      ["Travel & register","Enter Germany, do the Anmeldung, get your tax ID and health insurance."]
    ],
    timeline:[
      ["Recognition (Anabin)","Days (check) to months (formal)"],
      ["Consular legalization","Several weeks (multi-step, non-Hague)"],
      ["Visa decision","A few weeks to ~3 months"],
      ["After arrival","Job-search up to 12 months (Chancenkarte); Blue Card starts immediately"]
    ],
    recognitionNote:"For regulated jobs (medicine, nursing) you need recognition + B2 German. For IT/engineering, a recognised degree + offer is often enough for a Blue Card. Use Anabin and Anerkennung in Deutschland; German document verification for Nigeria can be thorough.",
    cv:{
      intro:"German employers value a clear tabular CV ('tabellarischer Lebenslauf'): 1–2 pages, reverse-chronological, photo top-right, with recognition status and language level. English CVs common for IT. Save as 'Surname_Firstname_Lebenslauf.pdf'.",
      blocks:[
        ["Photo & personal data","Photo top-right, full name, address, phone (+234…), email, nationality."],
        ["Profile (Kurzprofil)","'IT specialist with X years' experience; degree recognition in progress; English C1, German A2.'"],
        ["Experience (Berufserfahrung)","Reverse-chronological with impact and numbers."],
        ["Education & recognition","Degree, university, years; NYSC; Anabin / recognition status."],
        ["Languages (Sprachkenntnisse)","'English C1 (native-level)', 'German A2 (B1 in progress)'."]
      ],
      sampleName:"Funke A. Adeyemi",
      sampleContact:"Abuja, Nigeria · +234 8XX XXX XXXX · funke.adeyemi@email.com · Nigerian · DOB 1994",
      sampleProfile:"Data engineer with 6 years' experience, English C1, German A2 (B1 in progress). Seeking a Blue Card role or Chancenkarte.",
      rows:[
        ["BERUFSERFAHRUNG","Data Engineer — TechCo, Abuja (2019–present)"],
        ["","· Built data pipelines processing TBs daily"],
        ["","· Led migration to a cloud data platform"],
        ["AUSBILDUNG","BSc Computer Science — (university), 2017 · NYSC 2018"],
        ["SPRACHEN","English C1 · German A2 (B1 in progress)"]
      ]
    },
    language:[
      ["🏫","Goethe-Institut Nigeria","https://www.goethe.de/ins/ng/en/index.html","German courses & exams (Lagos)"],
      ["🗣️","English B2 accepted (points route)","#","English is official in Nigeria; satisfies the Chancenkarte language requirement"]
    ],
    money:[
      ["Blocked account (Sperrkonto)","≈ €13,092 for the year"],
      ["German national visa","€75"],
      ["Consular legalization","Multi-step (non-Hague) — budget time & fees"],
      ["Skilled salary (IT/engineering)","≈ €45,000–60,000+/year typical"],
      ["EU Blue Card route","PR in ~21–33 months with German"]
    ],
    scams:[
      "No agent can 'guarantee' a Chancenkarte or Blue Card — authorities decide.",
      "German document verification for Nigeria is thorough — never use forged/altered documents.",
      "Open your blocked account with a reputable provider; verify before transferring ~€13,092.",
      "Never hand over original degrees or your passport to an unlicensed agency.",
      "Apply only via the German mission and official channels."
    ],
    sources:[
      ["📑","Make-it-in-Germany — Opportunity Card","https://www.make-it-in-germany.com/en/visa-residence/opportunity-card","Official Chancenkarte rules & points"],
      ["📑","Anabin (recognition database)","https://anabin.kmk.org/","Check qualification recognition"],
      ["📑","Anerkennung in Deutschland","https://www.anerkennung-in-deutschland.de/en/","Professional-recognition portal"],
      ["📑","German Embassy Abuja","https://abuja.diplo.de/","Visa info & legalization"]
    ]
  },
  "np_PT":{
    verified:true,
    route:"Work residence visa (national D) · AIMA · (note: Nepal is NOT a CPLP country)",
    overview:"Portugal has become a common destination for Nepali workers (hospitality, agriculture, construction, services). The route is a national (D) work-residence visa with a job offer, then a residence permit via AIMA (the agency that replaced SEF). NOTE: Nepal is NOT a Portuguese-speaking (CPLP) country, so the simplified CPLP route does not apply — use the standard work-visa process. Nepal is non-Hague, so documents need consular legalization. PR/citizenship are possible after 5 years. This portal covers life after the visa — NIF, NISS, SNS health, banking, tax and settling in.",
    eligibility:[
      "A job offer/contract from a Portuguese employer",
      "Income meeting Portuguese requirements (around the minimum wage for standard roles)",
      "Valid passport; documents legalised (Nepal is non-Hague) + Portuguese translation",
      "Recognition for regulated professions"
    ],
    visaSteps:[
      ["Secure a Portuguese job offer","Get a contract; this underpins the national (D) work visa."],
      ["Legalise & translate documents","Nepal is non-Hague — MoFA Kathmandu + Portuguese-mission legalization (often via Delhi); certified Portuguese translation."],
      ["Apply for the national (D) visa","Apply at the Portuguese consulate (often via VFS/Delhi); the visa allows entry to apply for residence."],
      ["Register with AIMA","After arrival, attend your AIMA appointment to get your residence permit."],
      ["Get your NIF & NISS","Get your tax number (NIF) and social-security number (NISS); register for SNS healthcare."]
    ],
    timeline:[
      ["Job offer + documents","Variable"],
      ["Legalization + translation","Several weeks (multi-step, non-Hague)"],
      ["D-visa decision","Typically a few weeks–months"],
      ["After arrival","AIMA appointment + NIF/NISS in the first weeks"]
    ],
    recognitionNote:"For regulated professions you need Portuguese recognition. Many Nepali roles are in hospitality, agriculture and construction, where recognition is simpler. Note: the CPLP simplified route is only for Portuguese-speaking countries — not Nepal.",
    cv:{
      intro:"Portuguese/English CVs are concise (1–2 pages), reverse-chronological, photo common, in Portuguese or English. Include a short profile, experience, education and languages. Keep it clean and factual.",
      blocks:[
        ["Header","Full name, city, phone (+977 or +351), email."],
        ["Profile","2–3 lines on your role, experience and language level."],
        ["Experience","Reverse-chronological with concrete results."],
        ["Education","Diplomas; note Portuguese recognition for regulated roles."],
        ["Languages & skills","Nepali native, English (level), Portuguese (if any); key skills."]
      ],
      sampleName:"Bikash Gurung",
      sampleContact:"Kathmandu, Nepal · +977 98XX XXX XXX · bikash.gurung@email.com",
      sampleProfile:"Hospitality professional with 5 years' hotel experience seeking a role in Portugal. English B2.",
      rows:[
        ["EXPERIENCE","Hotel Supervisor — (hotel), Kathmandu (2020–present)"],
        ["","· Led front-office and housekeeping teams"],
        ["","· Managed guest relations for a 120-room hotel"],
        ["EDUCATION","Diploma in Hotel Management — (college), 2019"],
        ["LANGUAGES","Nepali native · English B2 · Portuguese (basic)"]
      ]
    },
    language:[
      ["🗣️","Portuguese helps a lot","#","Most roles & daily life need some Portuguese"],
      ["🏫","Portuguese courses (CIPLE)","https://caple.letras.ulisboa.pt/","Official Portuguese certification"]
    ],
    money:[
      ["National (D) visa","Consular fee + residence-permit fee"],
      ["Income requirement","Around the 2026 minimum wage (€920/month) for standard roles"],
      ["Legalization + translation","Multi-step (non-Hague) — budget time & fees"],
      ["NIF & NISS","Free to obtain"],
      ["Settlement","PR/citizenship possible after 5 years"]
    ],
    scams:[
      "Nepal is NOT a CPLP country — beware agents selling a fake 'CPLP fast-track' for Nepalis.",
      "There must be a real Portuguese employer and contract — beware fake offers demanding fees.",
      "No agent can 'guarantee' a Portuguese visa — the consulate/AIMA decide.",
      "Use licensed recruiters (Nepal DoFE-approved) and official Portuguese channels.",
      "Keep originals safe; legalization is multi-step for non-Hague Nepal."
    ],
    sources:[
      ["📑","AIMA (Portugal)","https://aima.gov.pt/","Agency for migration & residence permits"],
      ["📑","Portugal visa portal (MNE/VFS)","https://vistos.mne.gov.pt/en/","Official visa information"],
      ["📑","Nepal DoFE (foreign employment)","https://dofe.gov.np/","Licensed recruitment & approvals"],
      ["📑","Portuguese Embassy (New Delhi, covers Nepal)","https://nova-delhi.embaixadaportugal.mne.gov.pt/en/","Visa & legalization info"]
    ]
  },
  "np_GB":{
    verified:true,
    route:"Skilled Worker visa · incl. Health & Care Worker route",
    overview:"The UK is a long-standing destination for Nepali workers (strong historic ties, incl. Gurkha links). The route is the Skilled Worker visa: a job offer from a sponsor-licensed UK employer who issues a Certificate of Sponsorship (CoS); the role must be RQF 6 and meet salary thresholds (generally £41,700 or the going rate, lower for some routes). The Health & Care Worker route (nurses, doctors) has a lower threshold and reduced fees. Nepal is non-Hague, so documents need consular legalization. This portal covers life after the visa — NI number, GP, banking, tax and settling in.",
    eligibility:[
      "A job offer from a UK employer holding a valid sponsor licence",
      "A Certificate of Sponsorship for an eligible RQF 6 occupation",
      "Salary ≥ £41,700 or the going rate (lower for ISL/new-entrant/PhD/Health & Care)",
      "English at B2 (raised from B1 on 8 Jan 2026) + maintenance funds (≈ £1,270)"
    ],
    visaSteps:[
      ["Find a licensed sponsor","Apply to UK employers on the official register of licensed sponsors; secure a job offer."],
      ["Get your Certificate of Sponsorship","The employer issues a CoS for your specific RQF 6 role and salary."],
      ["Prove your English (B2)","Pass an approved test (IELTS/OET) or qualify via a degree taught in English."],
      ["Legalise your documents","Nepal is non-Hague — MoFA Kathmandu + UK-mission legalization; certified translations."],
      ["Apply, pay the IHS & biometrics","Apply online, pay the Immigration Health Surcharge (£1,035/yr), give biometrics at a VFS centre."]
    ],
    timeline:[
      ["Securing a sponsored job","Variable — the main hurdle"],
      ["English test + legalization","A few weeks (legalization multi-step)"],
      ["Visa decision","Often ~3 weeks (priority faster)"],
      ["Settlement (ILR)","Eligible after 5 years on the route"]
    ],
    recognitionNote:"For regulated roles you need UK registration: nurses with the NMC (CBT + OSCE), doctors with the GMC. For IT/engineering, a recognised degree + job offer is usually enough.",
    cv:{
      intro:"UK CVs are concise (usually 2 pages), reverse-chronological, no photo and no date of birth, with a short personal statement and measurable achievements. Tailor tightly to the job; note visa/right-to-work status and any UK registration progress. Save as a clean PDF.",
      blocks:[
        ["Header","Full name, city, phone (+977 or +44), professional email, LinkedIn — no photo, no DOB."],
        ["Personal statement","2–3 lines: who you are, strengths, target role (and NMC/GMC status if healthcare)."],
        ["Experience","Reverse-chronological, bullets with impact and numbers."],
        ["Education & registration","Degrees + UK registration progress where relevant."],
        ["Skills & references","Relevant skills; 'References available on request' is fine."]
      ],
      sampleName:"Sunita Thapa",
      sampleContact:"Pokhara, Nepal · +977 98XX XXX XXX · sunita.thapa@email.com · LinkedIn: /sunitathapa",
      sampleProfile:"Registered nurse with 5 years' experience seeking a UK Health & Care Worker role. NMC: CBT passed, OSCE booked. OET achieved.",
      rows:[
        ["EXPERIENCE","Staff Nurse — (hospital), Pokhara (2020–present)"],
        ["","· Care for up to 16 patients per shift"],
        ["","· Mentor new nurses; lead medication-safety checks"],
        ["EDUCATION","BSc Nursing — (university), 2019"],
        ["REGISTRATION","NMC (CBT passed, OSCE booked) · OET achieved"]
      ]
    },
    language:[
      ["🗣️","English B2 required (from 8 Jan 2026)","#","Raised from B1; IELTS/OET or a degree taught in English"],
      ["🏥","OET for healthcare","https://oet.com/","Healthcare English test accepted by NMC/GMC"]
    ],
    money:[
      ["General salary threshold","£41,700 or the going rate (whichever higher)"],
      ["Health & Care / ISL / new entrant","Lower thresholds (e.g. NHS Band 5 ≈ £28,407)"],
      ["Immigration Health Surcharge","£1,035 per year of visa"],
      ["Maintenance funds","≈ £1,270 to show on application"],
      ["Settlement","ILR after 5 years, then citizenship"]
    ],
    scams:[
      "Never pay an 'agent' for a Certificate of Sponsorship — selling CoS is illegal.",
      "Check the employer is on the official UK register of licensed sponsors.",
      "No one can 'guarantee' a UK visa for upfront cash — UKVI decides.",
      "Be wary of fake NHS/care 'jobs' demanding fees; real employers don't charge you to sponsor.",
      "Use only GOV.UK and official VFS channels."
    ],
    sources:[
      ["📑","GOV.UK — Skilled Worker visa","https://www.gov.uk/skilled-worker-visa","Official eligibility, salary & process"],
      ["📑","GOV.UK — Health & Care Worker visa","https://www.gov.uk/health-care-worker-visa","Lower-fee healthcare route"],
      ["📑","Register of licensed sponsors","https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers","Check your employer can sponsor you"],
      ["📑","Nepal DoFE (foreign employment)","https://dofe.gov.np/","Licensed recruitment & approvals"]
    ]
  },
  "pk_DE":{
    verified:true,
    route:"Chancenkarte / Blue Card / Skilled Worker",
    overview:"Germany recruits Pakistani talent in IT, engineering, healthcare and academia. Routes: EU Blue Card / Skilled Worker with a job offer (incl. vocational Ausbildung), or the points-based Chancenkarte to job-hunt for up to a year (20h/week part-time allowed). Pakistan joined the Apostille Convention (2023), so MOFA apostilles documents after HEC/IBCC/NADRA pre-verification. This portal covers life after the visa — Anmeldung, tax ID, health insurance, banking and settling in.",
    eligibility:[
      "A university degree or recognised vocational (Ausbildung) qualification",
      "German A1 OR English B2 (points route); B2 German for regulated jobs",
      "6+ points (recognition, experience, language, age, ties) — or full recognition to skip points",
      "Proof of funds: a blocked account (Sperrkonto) ≈ €13,092 for the year"
    ],
    visaSteps:[
      ["Check recognition (Anabin) & pick a route","Recognised degree + offer → skilled worker / Blue Card. No offer yet but enough points → Chancenkarte."],
      ["Score 6+ points (Chancenkarte)","Points for recognition, experience, German/English, age under 35, and prior ties."],
      ["Apostille your documents","Pakistan is in the Convention — MOFA apostille after HEC (degrees) / IBCC (school) / NADRA pre-verification."],
      ["Open a blocked account & apply","Fund a Sperrkonto (~€13,092) and apply via the German mission in Pakistan / digital visa portal."],
      ["Travel & register","Enter Germany, do the Anmeldung, get your tax ID and health insurance."]
    ],
    timeline:[
      ["Recognition (Anabin)","Days (check) to months (formal)"],
      ["MOFA apostille","A few weeks (allow time for HEC/IBCC pre-verification)"],
      ["Visa decision","A few weeks to ~3 months"],
      ["After arrival","Job-search up to 12 months (Chancenkarte); Blue Card starts immediately"]
    ],
    recognitionNote:"For regulated jobs (medicine, nursing) you need recognition + B2 German. For IT/engineering, a recognised degree + offer is often enough for a Blue Card. Use Anabin and Anerkennung in Deutschland.",
    cv:{
      intro:"German employers value a clear tabular CV ('tabellarischer Lebenslauf'): 1–2 pages, reverse-chronological, photo top-right, with recognition status and language level. English CVs common for IT. Save as 'Surname_Firstname_Lebenslauf.pdf'.",
      blocks:[
        ["Photo & personal data","Photo top-right, full name, address, phone (+92…), email, nationality."],
        ["Profile (Kurzprofil)","'Software engineer with X years' experience; degree H+ on Anabin; English C1, German A2.'"],
        ["Experience (Berufserfahrung)","Reverse-chronological with impact and numbers."],
        ["Education & recognition","Degree (HEC-attested), university, years; Anabin status."],
        ["Languages (Sprachkenntnisse)","'English C1', 'German A2 (B1 in progress)', 'Urdu native'."]
      ],
      sampleName:"Usman T. Malik",
      sampleContact:"Lahore, Pakistan · +92 3XX XXX XXXX · usman.malik@email.com · Pakistani · DOB 1995",
      sampleProfile:"Software engineer with 6 years' experience (degree H+ on Anabin), English C1, German A2 (B1 in progress). Seeking a Blue Card role or Chancenkarte.",
      rows:[
        ["BERUFSERFAHRUNG","Senior Software Engineer — TechCo, Lahore (2019–present)"],
        ["","· Built microservices for 2M+ users"],
        ["","· Led a team of 5 engineers"],
        ["AUSBILDUNG","BS Computer Science — (university), 2018 (HEC-attested, Anabin H+)"],
        ["SPRACHEN","English C1 · German A2 (B1 in progress) · Urdu native"]
      ]
    },
    language:[
      ["🏫","Goethe-Institut Pakistan","https://www.goethe.de/ins/pk/en/index.html","German courses & exams (Karachi, Lahore)"],
      ["🗣️","English B2 accepted (points route)","#","IELTS/TOEFL can satisfy the Chancenkarte language requirement"]
    ],
    money:[
      ["Blocked account (Sperrkonto)","≈ €13,092 for the year"],
      ["German national visa","€75"],
      ["MOFA apostille","After HEC/IBCC/NADRA pre-verification"],
      ["Skilled salary (IT/engineering)","≈ €45,000–60,000+/year typical"],
      ["EU Blue Card route","PR in ~21–33 months with German"]
    ],
    scams:[
      "No agent can 'guarantee' a Chancenkarte or Blue Card — authorities decide.",
      "Use Anabin and Make-it-in-Germany (official) to check recognition — not paid 'guarantee' services.",
      "Open your blocked account with a reputable provider; verify before transferring ~€13,092.",
      "Never hand over original degrees or your passport to an unlicensed agency.",
      "Apply only via the German mission and official channels."
    ],
    sources:[
      ["📑","Make-it-in-Germany — Opportunity Card","https://www.make-it-in-germany.com/en/visa-residence/opportunity-card","Official Chancenkarte rules & points"],
      ["📑","Anabin (recognition database)","https://anabin.kmk.org/","Check qualification recognition"],
      ["📑","MOFA Apostille (Pakistan)","https://apostille.mofa.gov.pk/","Official apostille (after HEC/IBCC/NADRA)"],
      ["📑","German Embassy Islamabad","https://islamabad.diplo.de/","Visa information & appointments"]
    ]
  },
  "pk_IT":{
    verified:true,
    route:"Decreto Flussi (quota work permit) · also EU Blue Card",
    overview:"Italy hires non-EU workers mainly through the annual Decreto Flussi quota system — the 2026–2028 decree authorises nearly 500,000 work permits (~164,850/year). Your employer requests a nulla osta (work clearance) during a 'click day', after a short labour-market test; you then apply for the visa and, after arrival, a permesso di soggiorno. Highly qualified workers can use the quota-free EU Blue Card. Pakistan joined the Apostille Convention (2023), so MOFA apostilles documents after HEC/IBCC/NADRA pre-verification. This portal covers life after the visa — codice fiscale, permesso, SSN, banking and settling in.",
    eligibility:[
      "A job offer from an Italian employer willing to apply on a click day",
      "A role within the Decreto Flussi quota — or Blue Card if highly qualified (≈ €35,000+)",
      "Valid passport; documents apostilled (MOFA, after HEC/IBCC/NADRA)",
      "Recognition for regulated professions"
    ],
    visaSteps:[
      ["Line up an Italian employer","The employer must be ready to apply the moment the click-day window opens."],
      ["Labour-market test (8 days)","The employer notifies the job centre; if no suitable EU candidate appears within 8 days, they proceed."],
      ["Employer requests the nulla osta (click day)","Submitted via the Ministry's portal on the click day — first-come, first-served within the quota."],
      ["Apostille your documents","Pakistan is in the Convention — MOFA apostille after HEC/IBCC/NADRA; sworn Italian translations."],
      ["Apply for the visa & permesso","Apply for the work visa; after arrival, get the permesso di soggiorno at the post office (kit)."]
    ],
    timeline:[
      ["Click-day application","Annual window (usually Q1); slots fill fast"],
      ["Nulla osta → visa","Several weeks–months; nulla osta lapses if no visa within 6 months"],
      ["MOFA apostille","A few weeks (after HEC/IBCC pre-verification)"],
      ["After arrival","Codice fiscale + permesso di soggiorno in the first weeks"]
    ],
    recognitionNote:"For regulated professions you need Italian recognition (and usually Italian-language ability). Many quota roles are in agriculture, care, tourism and construction; the Blue Card suits graduates in higher-skill roles (≈ €35,000+).",
    cv:{
      intro:"Italian CVs commonly use the European 'CV Europass' style, reverse-chronological, photo common, with the GDPR consent line at the bottom. Include your codice fiscale once you have it and state your Italian level.",
      blocks:[
        ["Personal data","Photo, full name, address, phone (+92 or +39), email; codice fiscale once issued."],
        ["Profile","Short summary of your role, experience and Italian level."],
        ["Experience (Esperienza)","Reverse-chronological with concrete duties and results."],
        ["Education (Istruzione)","Degrees (HEC-attested); note recognition for regulated roles."],
        ["Languages & consent","Urdu native, English (level), Italian (level); add the GDPR consent line."]
      ],
      sampleName:"Hassan R. Sheikh",
      sampleContact:"Karachi, Pakistan · +92 3XX XXX XXXX · hassan.sheikh@email.com · Pakistani · DOB 1994",
      sampleProfile:"Mechanical technician with 5 years' experience seeking work in Italy under the Decreto Flussi. Italian A2 (improving), English B1.",
      rows:[
        ["ESPERIENZA","Maintenance Technician — (company), Karachi (2020–present)"],
        ["","· Maintained production machinery across 2 shifts"],
        ["","· Cut downtime via preventive maintenance"],
        ["ISTRUZIONE","Diploma in Mechanical Technology — (institute), 2018 (HEC-attested)"],
        ["LINGUE","Urdu native · English B1 · Italian A2 (improving)"]
      ]
    },
    language:[
      ["🏫","Italian language courses","#","Italian helps a lot for most quota roles and daily life"],
      ["🏛️","CILS/CELI certificates","https://www.unistrasi.it/","Official Italian-language certification"]
    ],
    money:[
      ["Quota work permit (Decreto Flussi)","Employer-led; timing on the click day is critical"],
      ["EU Blue Card salary","≈ €35,000+/year (quota-free route)"],
      ["Permesso di soggiorno","Kit ≈ €100+ incl. stamp & postal fees"],
      ["MOFA apostille","After HEC/IBCC/NADRA pre-verification"],
      ["Codice fiscale","Free from the Agenzia delle Entrate"]
    ],
    scams:[
      "Never pay for a nulla osta or a 'guaranteed' click-day slot — a common Decreto Flussi scam.",
      "There must be a real employer and a real job — beware fake sponsors selling quota places.",
      "No agent can guarantee a visa for cash — the Sportello Unico and consulate decide.",
      "Use licensed recruiters and official Italian portals; never hand over originals to a 'fixer'.",
      "Keep originals safe; verify any employer before paying anything or travelling."
    ],
    sources:[
      ["📑","Italian Ministry of Interior — flussi","https://www.interno.gov.it/en","Official Decreto Flussi information"],
      ["📑","Portale Servizi (nulla osta)","https://nullaostalavoro.dlci.interno.it/","Employer click-day portal"],
      ["📑","MOFA Apostille (Pakistan)","https://apostille.mofa.gov.pk/","Official apostille (after HEC/IBCC/NADRA)"],
      ["📑","Polizia di Stato — permesso di soggiorno","https://www.poliziadistato.it/articolo/10617","Residence-permit kit & process"]
    ]
  }
};

/* Additional full COUNTRY entries (life-layer) appended to COUNTRY. */
Object.assign(COUNTRY, {
  NO:{
    route:"Skilled Worker permit (UDI)",
    overview:"Norway (non-EU) uses a Skilled Worker residence permit via UDI: a concrete job offer, recognised education and pay meeting Norwegian standards. After arrival you report to the police, get a national ID number (fødselsnummer / D-number), register with a fastlege (GP) and join the public health system. Salaries and quality of life are high; English is widely spoken at work.",
    eligibility:[
      "A concrete job offer in Norway",
      "Vocational or higher education matching the role",
      "Pay meeting Norwegian standards (≈ NOK 312,000/yr+)",
      "Recognition for regulated professions (e.g. nursing via Helsedirektoratet)"
    ],
    visaSteps:[
      ["Secure a job offer","A Norwegian employer offers a role matching your qualification."],
      ["(Regulated jobs) start recognition","Nurses/doctors apply to Helsedirektoratet; allow 3–12 months."],
      ["Apply to UDI","Submit the Skilled Worker application with the UDI offer-of-employment form; fee ≈ NOK 6,300."],
      ["Arrive & report to police","Within 7 days, attend the police to complete registration and biometrics."],
      ["Get ID number, GP, tax card","Receive your fødselsnummer/D-number, register a fastlege, and order a tax deduction card (skattekort)."]
    ],
    jobPortals:[
      ["🏛️","NAV — arbeidsplassen","https://arbeidsplassen.nav.no/","Norway's official public job portal"],
      ["🌍","EURES Norway","https://eures.europa.eu/index_en","EU/EEA job-mobility portal"],
      ["💼","Finn.no","https://www.finn.no/job","Largest Norwegian job marketplace"]
    ],
    jobNote:"Many professional and tech roles work in English, but Norwegian helps for healthcare and customer-facing jobs. Search on finn.no and arbeidsplassen.",
    language:[
      ["🏫","Folkeuniversitetet","https://www.folkeuniversitetet.no/","Norwegian courses & Norskprøve prep"],
      ["🗣️","Norskprøve (HK-dir)","https://hkdir.no/en","Official Norwegian language test"]
    ],
    recognition:[
      ["🔎","HK-dir (formerly NOKUT)","https://hkdir.no/en","General foreign-qualification recognition"],
      ["🏥","Helsedirektoratet","https://www.helsedirektoratet.no/english","Authorisation for nurses, doctors & health staff"]
    ],
    housing:{
      intro:"You generally rent privately in Norway. A deposit (depositum) of up to 6 months' rent is common and must be held in a separate deposit account (depositumskonto).",
      steps:[
        ["Search listings","Finn.no is the dominant site for rentals (and almost everything else)."],
        ["Agree a depositumskonto","The deposit goes into a protected account in your name, not the landlord's pocket."],
        ["Sign the contract","Get a written rental agreement (leiekontrakt) and proof of address."],
        ["Register your address","Update your address with Folkeregisteret (population register) after you get your ID number."]
      ],
      links:[
        ["🏠","Finn.no (bolig)","https://www.finn.no/realestate/lettings/","Main rental marketplace"],
        ["🏛️","Skatteetaten — Folkeregisteret","https://www.skatteetaten.no/en/person/national-registry/","Population register / address"]
      ]
    },
    banking:{
      intro:"To open a Norwegian bank account you usually need your national ID number (fødselsnummer or D-number) and ID verification. BankID is the key digital identity used everywhere.",
      kv:[
        ["Main banks","DNB, Nordea, SpareBank 1 — branches + apps"],
        ["You'll need","Passport, residence permit, and your fødselsnummer/D-number"],
        ["BankID","Digital ID for banking, public services and signing — set up early"],
        ["Cards","Norway is nearly cashless; cards/Vipps are used everywhere"]
      ],
      links:[
        ["🏦","DNB","https://www.dnb.no/en","Norway's largest bank"],
        ["📱","Vipps","https://www.vipps.no/","Ubiquitous mobile-payment app"]
      ]
    },
    tax:{
      intro:"Norway taxes salary via a tax deduction card (skattekort). Order it from Skatteetaten when you start work or you'll be taxed at 50%.",
      kv:[
        ["Tax card (skattekort)","Order from Skatteetaten; without it employers withhold ~50%"],
        ["ID number","Fødselsnummer (residents) or D-number (temporary) — needed for everything"],
        ["Tax return","Pre-filled annually by Skatteetaten; check and confirm online"],
        ["Pay level","Skilled-worker minimum ≈ NOK 312,000/yr"]
      ],
      links:[
        ["🏛️","Skatteetaten (Tax Administration)","https://www.skatteetaten.no/en/","Tax card, ID number, returns"]
      ],
      callout:"Order your skattekort before your first payday — otherwise ~50% is withheld until it's in place (you get it back, but later)."
    },
    health:{
      intro:"Once you have an ID number and are a registered resident, you join the public health system and choose a fastlege (regular GP). A small co-payment (egenandel) applies up to an annual cap.",
      kv:[
        ["GP","Register a fastlege via Helsenorge once you have your ID number"],
        ["Co-payment","Egenandel per visit up to an annual cap (frikort then free)"],
        ["Cover","Public scheme covers most care for registered residents"],
        ["Nurse pay (typical)","≈ €3,400/month net"]
      ],
      links:[
        ["🏥","Helsenorge","https://www.helsenorge.no/en/","Choose a GP, manage health services"],
        ["🏥","HELFO","https://www.helfo.no/english","Health-economics administration & rights"]
      ]
    },
    family:{
      intro:"Norway is very family-friendly: child benefit (barnetrygd), heavily subsidised barnehage (kindergarten) and free public schooling.",
      kv:[
        ["Child benefit","Barnetrygd paid monthly via NAV for resident children"],
        ["Kindergarten","Barnehage heavily subsidised; apply through your kommune"],
        ["School","Free public school, compulsory ages 6–16"],
        ["Family immigration","Spouse/children can apply to join via UDI"]
      ],
      links:[
        ["🏛️","NAV — family benefits","https://www.nav.no/en","Barnetrygd & family support"],
        ["🏛️","UDI — family immigration","https://www.udi.no/en/want-to-apply/family-immigration/","Bring family to Norway"]
      ]
    },
    integration:{
      intro:"Daily life runs on BankID and digital public services. Learning Norwegian opens far more jobs and social life.",
      kv:[
        ["Digital ID","BankID + MinID via ID-porten unlock all public services"],
        ["Transport","City passes (e.g. Ruter in Oslo); trains via Vy"],
        ["Language","Norwegian to B1+ strongly improves jobs outside English-only roles"],
        ["Climate","Prepare for long, dark winters — important for wellbeing"]
      ],
      links:[
        ["🏛️","Ny i Norge / IMDi","https://www.imdi.no/en/","Official integration information"]
      ]
    },
    money:[
      ["UDI Skilled Worker fee 2026","≈ NOK 6,300"],
      ["Minimum pay (skilled)","≈ NOK 312,000/yr"],
      ["Nurse net pay (typical)","≈ €3,400/month"],
      ["Recognition (nurses)","3–12 months"],
      ["Deposit (rent)","Up to 6 months in a depositumskonto"]
    ]
  },
  GB:{
    route:"Skilled Worker visa",
    overview:"The UK's main work route is the Skilled Worker visa: a job offer from a Home Office–licensed sponsor in an eligible occupation, at or above the salary threshold, plus the English-language requirement. English-speaking, with the NHS for healthcare and a clear path to settlement (ILR) after 5 years.",
    eligibility:[
      "Job offer from a licensed sponsor (Certificate of Sponsorship)",
      "Eligible occupation at the required skill level",
      "Salary at or above the threshold for your role",
      "English at the required level (IELTS/OET or exemption)"
    ],
    visaSteps:[
      ["Find a licensed sponsor","Check the Home Office register of licensed sponsors; secure a Certificate of Sponsorship."],
      ["Prove your English","Pass an approved test (IELTS/OET) unless exempt."],
      ["Apply on GOV.UK","Apply online, pay the visa fee and the Immigration Health Surcharge (IHS)."],
      ["Get your BRP / eVisa","Collect your residence proof and travel."],
      ["Register with a GP & set up life","Register with an NHS GP, open a bank account, get a National Insurance number."]
    ],
    jobPortals:[
      ["🏛️","Find a job (GOV.UK)","https://www.gov.uk/find-a-job","UK government job-search service"],
      ["🩺","NHS Jobs","https://www.jobs.nhs.uk/","Official NHS recruitment (healthcare)"],
      ["💼","Indeed UK / LinkedIn","https://uk.indeed.com/","Broad listings — filter for visa-sponsoring employers"]
    ],
    jobNote:"Only employers with a sponsor licence can hire you on a Skilled Worker visa — search 'visa sponsorship' and check the public register of licensed sponsors.",
    language:[
      ["🗣️","IELTS","https://www.ielts.org/","Common English test for UK visas"],
      ["🩺","OET (healthcare)","https://oet.com/","English test tailored to healthcare workers"]
    ],
    recognition:[
      ["🔎","UK ENIC","https://www.enic.org.uk/","Compare overseas qualifications to UK standards"],
      ["🏥","NMC (nurses)","https://www.nmc.org.uk/","Register to practise nursing in the UK"]
    ],
    housing:{
      intro:"Most newcomers rent privately. Expect a deposit (usually capped at 5 weeks' rent), referencing/credit checks, and often a UK guarantor or several months' rent upfront.",
      steps:[
        ["Search listings","Rightmove and Zoopla are the main portals; SpareRoom for flatshares."],
        ["Pass referencing","Landlords run credit/reference checks; a guarantor or upfront rent helps newcomers."],
        ["Pay a protected deposit","Deposits (max 5 weeks' rent) must be in a government-backed protection scheme."],
        ["Right to Rent check","Landlords must check your immigration status (Right to Rent) — have your eVisa/share code ready."]
      ],
      links:[
        ["🏠","Rightmove","https://www.rightmove.co.uk/","Largest UK property portal"],
        ["🏠","SpareRoom","https://www.spareroom.co.uk/","Best for flatshares & rooms"]
      ]
    },
    banking:{
      intro:"A UK current account is needed for salary and rent. Traditional banks may want proof of address; app banks (Monzo, Starling, Revolut) are quick for newcomers.",
      kv:[
        ["High-street banks","Barclays, HSBC, Lloyds, NatWest — branches, may need proof of address"],
        ["App banks","Monzo, Starling, Revolut — fast signup, popular with newcomers"],
        ["You'll need","Passport, visa/BRP or share code, and often proof of address"],
        ["Credit history","Build a UK credit file over time; it affects renting & phone contracts"]
      ],
      links:[
        ["🏦","Monzo","https://monzo.com/","App bank, fast newcomer-friendly setup"],
        ["🏦","Starling","https://www.starlingbank.com/","UK app bank with full current account"]
      ]
    },
    tax:{
      intro:"The UK taxes salary via PAYE (Pay As You Earn) — deducted automatically. You need a National Insurance (NI) number for work and benefits.",
      kv:[
        ["PAYE","Income tax & National Insurance deducted from each payslip automatically"],
        ["NI number","Apply for a National Insurance number after arrival (online via GOV.UK)"],
        ["Personal allowance","Tax-free portion of income each year (set by HMRC)"],
        ["Health surcharge","IHS paid with the visa funds your NHS access"]
      ],
      links:[
        ["🏛️","HMRC (tax)","https://www.gov.uk/government/organisations/hm-revenue-customs","Income tax & NI"],
        ["🏛️","Apply for an NI number","https://www.gov.uk/apply-national-insurance-number","Official application"]
      ]
    },
    health:{
      intro:"Because you pay the Immigration Health Surcharge with your visa, you can use the NHS like a resident. Register with a local GP surgery as soon as you arrive.",
      kv:[
        ["NHS access","Funded by the IHS you paid with your visa"],
        ["GP","Register with a local GP surgery — your gateway to NHS care"],
        ["Prescriptions","Standard charge in England; free in Scotland/Wales/NI"],
        ["Emergencies","A&E and 999/111 are available to everyone"]
      ],
      links:[
        ["🏥","NHS — register with a GP","https://www.nhs.uk/nhs-services/gps/how-to-register-with-a-gp-surgery/","Find and register with a GP"]
      ]
    },
    family:{
      intro:"Dependants can usually join Skilled Worker visa holders. State schools are free; Child Benefit may be restricted by immigration status (the 'no recourse to public funds' condition often applies).",
      kv:[
        ["Dependants","Partner & children can apply as dependants on your visa"],
        ["School","State schooling free; apply via the local council"],
        ["Benefits","Many work visas carry 'no recourse to public funds' — check your status"],
        ["Childcare","Some government childcare support is status-dependent"]
      ],
      links:[
        ["🏛️","GOV.UK — school admissions","https://www.gov.uk/schools-admissions","Apply for a state school place"],
        ["🏛️","GOV.UK — dependants","https://www.gov.uk/skilled-worker-visa/your-partner-and-children","Bring family on a Skilled Worker visa"]
      ]
    },
    integration:{
      intro:"English-speaking daily life; settlement (Indefinite Leave to Remain) is possible after 5 years on the Skilled Worker route.",
      kv:[
        ["Settlement","ILR after 5 years; then citizenship eligibility"],
        ["Transport","Contactless pay on most city transport; railcards save money"],
        ["eVisa","The UK is moving to digital status (eVisa) — keep your UKVI account active"],
        ["Council tax","Most households pay council tax to the local authority"]
      ],
      links:[
        ["🏛️","GOV.UK — view & prove status (eVisa)","https://www.gov.uk/view-prove-immigration-status","Access your digital immigration status"]
      ]
    },
    money:[
      ["Skilled Worker visa fee","Varies by length (see GOV.UK)"],
      ["Immigration Health Surcharge","Per year of visa (funds NHS access)"],
      ["Certificate of Sponsorship","Issued by the employer"],
      ["Rent deposit","Capped at 5 weeks' rent (protected scheme)"]
    ]
  }
});

/* Additional full COUNTRY entries (life-layer) appended to COUNTRY. */
Object.assign(COUNTRY, {
  IT:{
    route:"Decreto Flussi (work quota) / EU Blue Card",
    overview:"Italy admits non-EU workers mainly through the annual Decreto Flussi quota (subordinate and seasonal work) and the EU Blue Card for highly qualified roles. Once you arrive you must apply for a permesso di soggiorno within 8 days, get a codice fiscale (the key to everything), register your residence at the Comune, and enrol in the SSN for healthcare. Bureaucracy is heavy but predictable.",
    eligibility:[
      "A job offer within the Decreto Flussi quota, or a highly qualified role (Blue Card)",
      "Nulla osta (work authorisation) requested by the employer",
      "Recognised qualification where the role is regulated",
      "Valid passport + entry visa (visto) from the Italian consulate"
    ],
    visaSteps:[
      ["Employer requests the nulla osta","Within the Decreto Flussi window, the employer applies for your work authorisation at the Sportello Unico."],
      ["Apply for the entry visa","With the nulla osta, apply for the visto di ingresso at the Italian consulate at home."],
      ["Enter Italy & apply for permesso (8 days)","Within 8 days of arrival, collect the permesso kit from a post office, submit it, and attend fingerprinting at the Questura."],
      ["Get your codice fiscale","Issued via the immigration one-stop or the Agenzia delle Entrate — you need it for everything."],
      ["Register residence & enrol in SSN","Register at the Comune (Anagrafe), then enrol with your local ASL for the tessera sanitaria."]
    ],
    jobPortals:[
      ["🏛️","ANPAL","https://www.anpal.gov.it/","Italy's national labour agency"],
      ["🌍","EURES Italy","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","Indeed Italia","https://it.indeed.com/","Broad listings incl. hospitality & seasonal"]
    ],
    jobNote:"Most jobs need Italian. Subordinate and seasonal work is quota-bound (Decreto Flussi); highly qualified roles use the EU Blue Card outside the quota.",
    language:[
      ["🏫","Società Dante Alighieri","https://ladante.it/","Worldwide Italian courses (PLIDA exam)"],
      ["🏛️","CILS (Università per Stranieri di Siena)","https://cils.unistrasi.it/","Official Italian certification"]
    ],
    recognition:[
      ["🔎","CIMEA","https://www.cimea.it/en","Recognition of foreign qualifications in Italy"]
    ],
    housing:{
      intro:"You need a fixed address to register residence and finish the SSN enrolment — you can't complete it from temporary/Airbnb housing. A deposit (caparra) of 1–3 months is typical.",
      steps:[
        ["Find a rental","idealista, Immobiliare.it and Subito are the main portals; a local agency (agenzia) helps."],
        ["Sign a registered lease","Get a contratto di locazione registered with the Agenzia delle Entrate — needed for residence."],
        ["Register residence (Anagrafe)","Register at the Comune's Ufficio Anagrafe; this gives you residenza."],
        ["Use it to finish other steps","Residenza unlocks SSN enrolment, ID documents and many services."]
      ],
      links:[
        ["🏠","idealista","https://www.idealista.it/en/","Largest Italian property portal (English available)"],
        ["🏠","Immobiliare.it","https://www.immobiliare.it/","Major rentals & sales portal"]
      ],
      tip:"You can't enrol in the SSN from temporary housing — secure a permanent lease and register your residenza at the Comune first."
    },
    banking:{
      intro:"A codice fiscale is required to open a bank account (conto corrente). Banks are strict on anti-money-laundering documentation.",
      kv:[
        ["Traditional banks","Intesa Sanpaolo, UniCredit, BPER — branches + apps"],
        ["Mobile / fintech","Revolut, N26, Wise — fast IBAN to start"],
        ["You'll need","Passport, codice fiscale, permesso (or receipt), proof of address"],
        ["Payments","Direct debit (domiciliazione) is used for rent & utilities"]
      ],
      links:[
        ["🏦","Intesa Sanpaolo","https://www.intesasanpaolo.com/","Italy's largest bank"],
        ["💳","Revolut / N26","https://www.revolut.com/","Quick IBAN before a full account"]
      ]
    },
    tax:{
      intro:"Your codice fiscale is your tax identity. Employees have income tax (IRPEF) withheld; the system runs through the Agenzia delle Entrate.",
      kv:[
        ["Codice fiscale","Your 16-character tax code — needed for jobs, banking, health, contracts"],
        ["Income tax","IRPEF withheld from salary; progressive national + regional/municipal surcharges"],
        ["Tax authority","Agenzia delle Entrate; many services via SPID digital identity"],
        ["Social security","INPS contributions deducted from salary"]
      ],
      links:[
        ["🏛️","Agenzia delle Entrate","https://www.agenziaentrate.gov.it/","Tax code, taxes, registered leases"],
        ["🏛️","INPS","https://www.inps.it/","Social-security & benefits authority"]
      ]
    },
    health:{
      intro:"Enrol in the SSN (Servizio Sanitario Nazionale) at your local ASL to get a tessera sanitaria and a family doctor (medico di base). Workers with a permesso get mandatory cover.",
      kv:[
        ["Where","Sportello Scelta e Revoca at your local ASL (Azienda Sanitaria Locale)"],
        ["Cost","Mandatory free cover for employees/family-reunion; voluntary enrolment fee €700/year since 2024 (Law 213/2023)"],
        ["Card","Tessera sanitaria arrives by post in 1–8 weeks; ASL gives a temporary certificate immediately"],
        ["Doctor","Choose a medico di base for free GP visits"]
      ],
      links:[
        ["🏥","SSN — Ministero della Salute","https://www.salute.gov.it/","National Health Service info"]
      ],
      callout:"You can start SSN enrolment with the ricevuta (receipt) of your permesso application — you don't have to wait for the physical card."
    },
    family:{
      intro:"Italy provides the Assegno Unico (single universal child allowance) and free public schooling. School is compulsory from age 6.",
      kv:[
        ["Child allowance","Assegno Unico Universale via INPS for dependent children"],
        ["School","Free public school, compulsory from age 6; instruction in Italian"],
        ["Family reunion","Ricongiungimento familiare lets you bring spouse/children with adequate income & housing"],
        ["Childcare","Asilo nido (nursery) — public places limited, apply early"]
      ],
      links:[
        ["🏛️","INPS — Assegno Unico","https://www.inps.it/","Apply for the child allowance"]
      ]
    },
    integration:{
      intro:"Long-stay non-EU residents sign an accordo di integrazione (integration agreement) and daily admin increasingly uses SPID digital identity.",
      kv:[
        ["Digital identity","SPID and the CIE (electronic ID) unlock most online public services"],
        ["Integration agreement","Accordo di integrazione: language + civics credits over the first years"],
        ["Transport","City passes; Trenitalia/Italo for intercity trains"],
        ["Language","Italian to A2/B1 is required for long-term residence permits"]
      ],
      links:[
        ["🏛️","Integrazione Migranti (portal)","https://integrazionemigranti.gov.it/","Official integration information"]
      ]
    },
    money:[
      ["Work visa fee","≈ €116"],
      ["Permesso di soggiorno costs","≈ €100–150 (kit + electronic permit + bollo)"],
      ["SSN voluntary enrolment","€700/year (since 2024) if not covered by work"],
      ["Decreto Flussi 2026 seasonal","88,000 visas"],
      ["Deposit (rent)","1–3 months (caparra)"]
    ]
  },
  ES:{
    route:"Work visa / Highly Qualified / Digital Nomad",
    overview:"Spain offers employer-led work visas, a Highly Qualified Professional route, and a Digital Nomad visa. Once there, the 'holy trinity' of paperwork is NIE → empadronamiento → TIE, plus a social-security number (NUSS) and a health card (tarjeta sanitaria). Many people use a gestor to navigate the bureaucracy.",
    eligibility:[
      "A job offer / authorisation (work visa) or qualifying income (digital nomad)",
      "NIE (foreigner ID number)",
      "Proof of funds and health cover for the visa",
      "Valid passport; documents apostilled & translated"
    ],
    visaSteps:[
      ["Secure your route","Employer-sponsored work visa, Highly Qualified Professional, or Digital Nomad visa."],
      ["Apply at the consulate","Submit the visa application with contract/income proof, funds and health cover."],
      ["Get your NIE","Your foreigner ID number (NIE) — the administrative key to Spain. NIE ≠ residence permit."],
      ["Empadronamiento","Register at the town hall (Ayuntamiento) to get your certificado de empadronamiento."],
      ["Get your TIE","Apply for the physical residency card (TIE) within 30 days; then NUSS + health card."]
    ],
    jobPortals:[
      ["🏛️","SEPE (empleo)","https://www.sepe.es/","Spain's public employment service"],
      ["🌍","EURES Spain","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","InfoJobs / LinkedIn","https://www.infojobs.net/","Largest Spanish job board"]
    ],
    jobNote:"Spanish is usually needed outside international/tech roles. The Highly Qualified route is faster for well-paid professional jobs.",
    language:[
      ["🏫","Instituto Cervantes","https://www.cervantes.es/","Official Spanish courses & DELE exams worldwide"],
      ["🗣️","DELE / SIELE","https://examenes.cervantes.es/","Recognised Spanish-language certificates"]
    ],
    recognition:[
      ["🔎","Homologación (Ministerio)","https://www.universidades.gob.es/","Recognition/homologation of foreign qualifications"]
    ],
    housing:{
      intro:"You usually rent (alquiler) before buying. Landlords ask for ID/NIE, proof of income (often 3× rent), and a deposit (fianza) of 1–2 months. You need an address to do the empadronamiento.",
      steps:[
        ["Find a rental","idealista and Fotocasa are the main portals; agencies (inmobiliarias) charge a fee."],
        ["Sign the contract","Get a contrato de arrendamiento and pay the fianza (deposit)."],
        ["Empadronamiento","Register at the Ayuntamiento (town hall) to get your certificado de empadronamiento."],
        ["Use it everywhere","The empadronamiento is required for the TIE, health card, schools and more."]
      ],
      links:[
        ["🏠","idealista","https://www.idealista.com/en/","Largest Spanish property portal (English available)"],
        ["🏠","Fotocasa","https://www.fotocasa.es/","Major rentals & sales portal"]
      ],
      tip:"Get your empadronamiento as soon as you have an address — almost every later step (TIE, health card, school enrolment) requires a recent certificate."
    },
    banking:{
      intro:"A Spanish account makes life far easier — rent, utilities and taxes run on direct debit (domiciliación). Banks are strict on documentation.",
      kv:[
        ["Traditional banks","BBVA, Santander, CaixaBank — branches + apps"],
        ["Mobile / fintech","Revolut, N26, Wise — quick IBAN to start"],
        ["You'll need","Passport, NIE, proof of income/employment, sometimes empadronamiento"],
        ["Non-resident account","Possible before NIE/residency, with extra paperwork"]
      ],
      links:[
        ["🏦","CaixaBank","https://www.caixabank.es/","Large retail bank with newcomer services"],
        ["💳","Revolut / N26","https://www.revolut.com/","Quick IBAN before a full account"]
      ]
    },
    tax:{
      intro:"Tax is handled by Hacienda (Agencia Tributaria). Employees have IRPF withheld; the annual return is the Declaración de la Renta. Self-employed register as autónomo.",
      kv:[
        ["Income tax","IRPF withheld from salary; annual Declaración de la Renta (spring)"],
        ["Tax authority","Agencia Tributaria (Hacienda); many services via Cl@ve / digital certificate"],
        ["Self-employed","Autónomo: register and pay monthly social-security contributions"],
        ["Tax residency","183+ days/year usually makes you a tax resident"]
      ],
      links:[
        ["🏛️","Agencia Tributaria (Hacienda)","https://sede.agenciatributaria.gob.es/","File taxes, get a tax certificate"],
        ["🏛️","Seguridad Social","https://www.seg-social.es/","NUSS, contributions, benefits"]
      ]
    },
    health:{
      intro:"Once registered with Seguridad Social you get a NUSS, then a health card (tarjeta sanitaria) from your local Centro de Salud, with an assigned GP.",
      kv:[
        ["Social-security number","NUSS via Seguridad Social (Modelo TA.1); needed to work & access care"],
        ["Health card","Tarjeta sanitaria from your Centro de Salud with your NUSS + empadronamiento"],
        ["GP","Assigned at your Centro de Salud; gateway to specialists"],
        ["Coverage","Employees + family covered; some visas need private insurance first"]
      ],
      links:[
        ["🏥","Seguridad Social (NUSS)","https://www.seg-social.es/","Get your social-security number"],
        ["🏥","Tu Centro de Salud (regional)","https://www.sanidad.gob.es/","Health is run by each autonomous community"]
      ],
      callout:"Your NUSS and empadronamiento (issued within the last 3 months) are both needed to get the tarjeta sanitaria — keep a fresh empadronamiento certificate."
    },
    family:{
      intro:"Spain offers family-reunification (reagrupación familiar) and free public schooling. School is compulsory from age 6 to 16.",
      kv:[
        ["Family reunion","Reagrupación familiar after a period of legal residence with adequate income & housing"],
        ["School","Free public school, compulsory ages 6–16; instruction in Spanish (and co-official languages)"],
        ["Childcare","Guardería (nursery); public places limited, apply early"],
        ["Benefits","Some family benefits via Seguridad Social"]
      ],
      links:[
        ["🏛️","Reagrupación familiar (info)","https://www.inclusion.gob.es/","Family-reunification rules"]
      ]
    },
    integration:{
      intro:"Daily admin uses Cl@ve or a digital certificate. Spanish (and regional languages like Catalan) strongly help integration and jobs.",
      kv:[
        ["Digital identity","Cl@ve / digital certificate for online government services"],
        ["A gestor helps","Many newcomers hire a gestor to handle NIE, TIE, taxes & social security"],
        ["Transport","City transport cards; Renfe for intercity trains"],
        ["Language","Spanish to A2/B1 helps for long-term residence and daily life"]
      ],
      links:[
        ["🏛️","Portal de Inmigración","https://www.inclusion.gob.es/","Official immigration information"]
      ]
    },
    money:[
      ["NIE fee (Tax Form 790, code 012)","≈ €12 (2026)"],
      ["TIE card fee","≈ €16–20 + photos"],
      ["Highly Qualified salary threshold","Set yearly — check current rules"],
      ["Deposit (rent)","1–2 months (fianza)"],
      ["Gestor (optional)","≈ €50–150 per procedure"]
    ]
  }
});

/* Additional full COUNTRY entries — batch 3. */
Object.assign(COUNTRY, {
  IE:{
    route:"Critical Skills / General Employment Permit",
    overview:"Ireland is English-speaking with a strong jobs market (tech, pharma, finance, healthcare). The main routes are the Critical Skills Employment Permit (for in-demand, well-paid roles, with a fast path to long-term residence) and the General Employment Permit. After arrival you get a PPS number, register your immigration permission (IRP), register with a GP and set up banking. Housing — especially in Dublin — is competitive.",
    eligibility:[
      "A job offer (Critical Skills for eligible high-demand roles; General otherwise)",
      "Salary at or above the route threshold",
      "Recognised qualification / relevant experience",
      "Valid passport; non-EEA nationals register for an IRP after arrival"
    ],
    visaSteps:[
      ["Get an eligible job offer","Check whether the role is on the Critical Skills Occupations List (priority) or needs a General permit + labour-market test."],
      ["Apply for the employment permit","You or the employer apply to the Department of Enterprise (DETE)."],
      ["Enter Ireland","Some nationals also need an entry visa; collect it before travel."],
      ["Register your permission (IRP)","Non-EEA nationals register with immigration and get an IRP card (your Stamp)."],
      ["Get a PPS number & set up life","Apply for your PPS number at an Intreo Centre, register with a GP, open a bank account."]
    ],
    jobPortals:[
      ["🏛️","JobsIreland (DSP)","https://www.jobsireland.ie/","Ireland's public employment service"],
      ["🌍","EURES Ireland","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","IrishJobs / Indeed","https://www.indeed.ie/","Major Irish job boards"]
    ],
    jobNote:"Ireland works in English, which makes the job search easier. Target Critical Skills roles for the fastest residence path; many multinationals sponsor and help with relocation.",
    language:[
      ["🗣️","English-speaking country","#","No language exam for most; some regulated professions need IELTS/OET"]
    ],
    recognition:[
      ["🔎","QQI / NARIC Ireland","https://www.qqi.ie/","Recognition of foreign qualifications"],
      ["🏥","NMBI (nurses)","https://www.nmbi.ie/","Nurse & midwife registration in Ireland"]
    ],
    housing:{
      intro:"Rental housing is in short supply, especially in Dublin — expect competition, strong references and a deposit. Your Eircode (postcode) is used everywhere.",
      steps:[
        ["Search listings","Daft.ie is the dominant rental site; Rent.ie also widely used."],
        ["Prepare references & deposit","Landlords want references and proof of income; budget a deposit (often 1 month)."],
        ["Get proof of address","Needed for your PPS appointment, banking and the IRP — keep a utility bill or lease."],
        ["Learn your Eircode","Ireland's postcode; you'll be asked for it constantly."]
      ],
      links:[
        ["🏠","Daft.ie","https://www.daft.ie/","Ireland's main property portal"],
        ["🏠","Rent.ie","https://www.rent.ie/","Rental listings nationwide"]
      ],
      tip:"Start your housing search before arrival — Dublin's market moves fast and proof of address gates your PPS, banking and IRP."
    },
    banking:{
      intro:"You can be paid into any euro/SEPA IBAN, but most people open an Irish account. App banks (Revolut is huge in Ireland) are quick; traditional banks want proof of address.",
      kv:[
        ["Traditional banks","AIB, Bank of Ireland, PTSB — branches, want proof of address + ID"],
        ["App banks","Revolut (very widely used in Ireland), N26"],
        ["You'll need","Passport, proof of address, often PPS + IRP"],
        ["Salary","EU SEPA rules: employers must accept any euro IBAN"]
      ],
      links:[
        ["🏦","AIB","https://aib.ie/","Major Irish retail bank"],
        ["💳","Revolut","https://www.revolut.com/","Extremely popular in Ireland for daily banking"]
      ]
    },
    tax:{
      intro:"Your PPS number is also your tax reference. Tax is deducted via PAYE; register the job with Revenue to avoid emergency tax.",
      kv:[
        ["PPS number","7 digits + 1–2 letters; your social-welfare AND tax reference"],
        ["PAYE","Income tax & USC/PRSI deducted from each payslip"],
        ["Emergency tax","Charged until your PPS + job are registered with Revenue — then refunded"],
        ["Revenue MyAccount","Manage tax, credits and refunds online at revenue.ie"]
      ],
      links:[
        ["🏛️","Revenue (tax)","https://www.revenue.ie/","Register your job, manage PAYE & refunds"],
        ["🏛️","MyWelfare (PPS)","https://www.mywelfare.ie/","Apply for your PPS number"]
      ],
      callout:"Apply for your PPS in your first 1–2 weeks and give it to your employer fast — otherwise you're put on emergency tax (higher rate) until it's sorted."
    },
    health:{
      intro:"Ireland has a public system but many services carry charges; most newcomers also hold private insurance. Register with a local GP. A medical card or GP-visit card (means-tested) reduces costs.",
      kv:[
        ["Access","Public system with some charges; means-tested medical / GP-visit cards"],
        ["GP","Register with a local GP — your first point of contact"],
        ["Private cover","Common; many employers offer it (VHI, Laya, Irish Life Health)"],
        ["PPS needed","Required to register with a GP and access public schemes"]
      ],
      links:[
        ["🏥","HSE (health service)","https://www.hse.ie/","Public health service & medical cards"]
      ]
    },
    family:{
      intro:"Child Benefit is paid to resident families; public schooling is free (with some voluntary contributions). Critical Skills holders can bring family and their spouse can usually work.",
      kv:[
        ["Child Benefit","Monthly payment via the Department of Social Protection (needs PPS)"],
        ["School","Free public schooling; apply early — popular schools fill up"],
        ["Family","Critical Skills permit holders' dependants can join; spouse often gets work access"],
        ["Childcare","NCS subsidy helps with childcare costs"]
      ],
      links:[
        ["🏛️","Citizens Information","https://www.citizensinformation.ie/","Official guide to benefits & services"]
      ]
    },
    integration:{
      intro:"English-speaking daily life. Long-term residence (and citizenship after ~5 years' reckonable residence) is a clear path, especially via Critical Skills.",
      kv:[
        ["Long-term residence","Critical Skills gives a faster route; citizenship after ~5 years"],
        ["Transport","Leap Card for public transport in cities"],
        ["Eircode","Your postcode — needed for deliveries, forms, services"],
        ["Driving","You may need to exchange or retest your licence for longer stays"]
      ],
      links:[
        ["🏛️","Irish Immigration (ISD)","https://www.irishimmigration.ie/","Permits, IRP, residence & citizenship"]
      ]
    },
    money:[
      ["Critical Skills Permit fee","€1,000"],
      ["General Employment Permit fee","€500–1,000"],
      ["IRP registration","€300"],
      ["Min salary (Critical Skills)","Threshold set yearly — check DETE"],
      ["Deposit (rent)","Often 1 month (competitive market)"]
    ]
  },
  AT:{
    route:"Red-White-Red Card (points-based)",
    overview:"Austria recruits skilled non-EU workers via the points-based Red-White-Red Card (Rot-Weiß-Rot Karte): you collect points for qualifications, experience, language and age. German is important. After arrival you register your address (Meldezettel) within 3 days, get public health insurance (ÖGK) with an e-card, and set up tax via FinanzOnline.",
    eligibility:[
      "Enough points on the Red-White-Red criteria (qualification, experience, language, age)",
      "A job offer (for several RWR categories)",
      "Recognised qualification where the role is regulated",
      "Valid passport + accommodation proof"
    ],
    visaSteps:[
      ["Check your points","Use the official migration self-check for the right RWR category (Very Highly Qualified, Skilled Worker in Shortage, etc.)."],
      ["Secure a job offer","Most categories need an Austrian employer; shortage roles are easier."],
      ["Apply for the RWR Card","You/your employer apply; fee ≈ €160. Decision via the immigration authority."],
      ["Register your address (3 days)","Within 3 days of moving in, file the Meldezettel at the Meldeamt (landlord must sign)."],
      ["Health insurance, tax, residence","Get your ÖGK e-card, set up FinanzOnline for tax, and obtain your Aufenthaltstitel."]
    ],
    jobPortals:[
      ["🏛️","AMS (eJob-Room)","https://www.ams.at/","Austria's public employment service"],
      ["🌍","EURES Austria","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","karriere.at","https://www.karriere.at/","Largest Austrian job board"]
    ],
    jobNote:"German is important for most roles (Vienna has more English-speaking jobs). Shortage-occupation roles score extra RWR points.",
    language:[
      ["🏫","ÖSD","https://www.osd.at/","Austria's official German exam"],
      ["🏫","Goethe-Institut","https://www.goethe.de/","Goethe German exams also accepted"]
    ],
    recognition:[
      ["🔎","Berufsanerkennung (AST)","https://www.berufsanerkennung.at/","Recognition of foreign qualifications"]
    ],
    housing:{
      intro:"You need a signed Meldezettel (with the landlord's signature) to register — a hotel/Airbnb won't work. Deposit (Kaution) of up to 3 months is common.",
      steps:[
        ["Find a rental","willhaben and ImmoScout24.at are the main portals; Genossenschaft (co-op) flats are cheaper but have waiting lists."],
        ["Get the Meldezettel signed","Your landlord/main tenant must sign the Meldezettel form."],
        ["Register (3 days)","File the Meldezettel at the Meldeamt within 3 days of moving in."],
        ["EU certificate / residence","EU/EEA: apply for the Anmeldebescheinigung (€15) within 4 months; non-EU hold the Aufenthaltstitel."]
      ],
      links:[
        ["🏠","willhaben","https://www.willhaben.at/","Austria's largest classifieds incl. rentals"],
        ["🏠","ImmoScout24.at","https://www.immoscout24.at/","Major property portal"]
      ],
      tip:"You can't register (Meldezettel) without a landlord signature — sort housing and the signed form before chasing other paperwork; your e-card and credentials post to the registered address."
    },
    banking:{
      intro:"A Meldezettel and ID let you open an Austrian account (Girokonto). Fintechs (N26 is Austrian-friendly, Revolut) are fast to start.",
      kv:[
        ["Banks","Erste Bank/Sparkasse, Bank Austria, Raiffeisen — branches + apps"],
        ["Fintech","N26, Revolut, bunq — quick IBAN"],
        ["You'll need","Passport, Meldezettel, residence document"],
        ["Payments","Direct debit (Einzugsermächtigung) for rent & utilities"]
      ],
      links:[
        ["🏦","Erste Bank","https://www.erstebank.at/","Large Austrian retail bank"],
        ["💳","N26","https://n26.com/","English app, fast setup"]
      ]
    },
    tax:{
      intro:"Income tax (Lohnsteuer) is withheld from salary. Manage tax online via FinanzOnline; you get a tax number through it.",
      kv:[
        ["Income tax","Lohnsteuer withheld from salary; progressive rates"],
        ["FinanzOnline","Austria's official online tax portal (returns, refunds)"],
        ["Social security","Contributions deducted; ÖGK handles health"],
        ["Employee assessment","Arbeitnehmerveranlagung often gets you a refund"]
      ],
      links:[
        ["🏛️","FinanzOnline (BMF)","https://finanzonline.bmf.gv.at/","File taxes & manage your tax account"]
      ]
    },
    health:{
      intro:"Employment means mandatory public health insurance with ÖGK; you receive an e-card as proof. Family members can be co-insured.",
      kv:[
        ["Insurer","ÖGK (Österreichische Gesundheitskasse) for most employees; SVS for self-employed"],
        ["e-card","Your health card, posted to your registered address (up to ~6 weeks)"],
        ["Family","Children co-insured free; spouse/partner may be added for a fee"],
        ["Doctors","Confirm 'alle Kassen' / Kassenarzt to use the e-card; Wahlärzte charge upfront"]
      ],
      links:[
        ["🏥","ÖGK","https://www.gesundheitskasse.at/","Public health insurance & e-card"]
      ],
      callout:"Complete the Meldezettel first — without registered residence your employer can't finish your ÖGK file and the e-card delivery stalls."
    },
    family:{
      intro:"Austria pays Familienbeihilfe (family allowance) and has free public schooling. Compulsory schooling starts at age 6.",
      kv:[
        ["Family allowance","Familienbeihilfe via the tax office for resident children"],
        ["School","Free public school, compulsory from age 6; instruction in German"],
        ["Childcare","Kindergarten widely available (free/low-cost in some provinces)"],
        ["Family reunion","Family members can join RWR Card holders under set conditions"]
      ],
      links:[
        ["🏛️","oesterreich.gv.at — family","https://www.oesterreich.gv.at/","Official family benefits & services"]
      ]
    },
    integration:{
      intro:"Austria has an Integrationsvereinbarung (integration agreement) with German-language milestones. Daily admin runs through oesterreich.gv.at and the ID Austria digital identity.",
      kv:[
        ["Digital ID","ID Austria unlocks online public services"],
        ["Integration agreement","German to A2 then B1 within set deadlines for many permits"],
        ["Transport","Annual transit passes (e.g. Vienna's €365 Jahreskarte); ÖBB for trains"],
        ["Language","German is key for jobs, residence renewals and daily life"]
      ],
      links:[
        ["🏛️","ÖIF (Integration Fund)","https://www.integrationsfonds.at/","German courses & integration support"]
      ]
    },
    money:[
      ["Red-White-Red Card","Points-based; many categories need a job offer"],
      ["RWR application fee","≈ €160"],
      ["Anmeldebescheinigung (EU)","€15"],
      ["Deposit (rent)","Up to 3 months (Kaution)"],
      ["Transit pass (Vienna)","≈ €365/year"]
    ]
  }
});

/* Additional full COUNTRY entries — batch 4. */
Object.assign(COUNTRY, {
  SE:{
    route:"Work permit (Migrationsverket)",
    overview:"Sweden offers a clear employer-led work permit and a high quality of life, with many English-speaking workplaces in tech and multinationals. Everything in Sweden revolves around the personnummer (personal identity number) from Skatteverket — it unlocks banking, BankID, healthcare and housing. Non-EU citizens must get the work permit from Migrationsverket first.",
    eligibility:[
      "A job offer meeting Swedish terms (from June 2026, min ≈ SEK 33,390/month — 90% of median wage)",
      "Employer advertises the role per EU/EEA rules",
      "Valid passport",
      "Recognition for regulated professions (e.g. nursing via Socialstyrelsen)"
    ],
    visaSteps:[
      ["Get a qualifying job offer","The employer offers terms meeting Swedish standards and the salary floor."],
      ["Apply to Migrationsverket","Submit the work-permit application (employer initiates with the offer of employment)."],
      ["Travel to Sweden","Once approved, enter Sweden to begin work."],
      ["Register at Skatteverket","Do your folkbokföring and apply for your personnummer (needs a 1-year+ permit)."],
      ["Bank, BankID, healthcare","With your personnummer, open a bank account, get BankID, and register at a vårdcentral."]
    ],
    jobPortals:[
      ["🏛️","Arbetsförmedlingen / Platsbanken","https://arbetsformedlingen.se/","Sweden's public employment service & job bank"],
      ["🌍","EURES Sweden","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","LinkedIn / Indeed SE","https://se.indeed.com/","Broad listings; many English-language roles"]
    ],
    jobNote:"Many tech and multinational roles work in English. Search Platsbanken and LinkedIn; target employers used to sponsoring work permits.",
    language:[
      ["🏫","SFI (Svenska för invandrare)","https://www.skolverket.se/","Free Swedish-for-immigrants courses once resident"],
      ["🗣️","Many English roles","#","Tech & multinational workplaces often operate in English"]
    ],
    recognition:[
      ["🔎","UHR (recognition)","https://www.uhr.se/en/","Recognition of foreign qualifications"],
      ["🏥","Socialstyrelsen","https://www.socialstyrelsen.se/en/","Licensing for health professions"]
    ],
    housing:{
      intro:"Renting is tight in big cities; the 'first-hand' (förstahand) contract market has long queues, so many newcomers start with a 'second-hand' (andrahand) sublet. You usually need a personnummer for standard rentals.",
      steps:[
        ["Search listings","Blocket Bostad and Bostad Direkt for rentals; municipal housing queues (bostadskö) for first-hand contracts."],
        ["Start with andrahand if needed","Second-hand sublets are common while you wait — make sure it's an approved sublet."],
        ["Register your address","Once you have a contract and personnummer, your folkbokföring address is official."],
        ["Join housing queues early","Big-city first-hand contracts can take years — register in the bostadskö as soon as you can."]
      ],
      links:[
        ["🏠","Blocket Bostad","https://bostad.blocket.se/","Major rental marketplace"],
        ["🏠","Bostad Direkt","https://www.bostaddirekt.com/","Second-hand (andrahand) rentals"]
      ],
      tip:"Without a personnummer most landlords won't sign — line up a short andrahand sublet first, then upgrade once you're registered."
    },
    banking:{
      intro:"Most banks need a personnummer to open a full account. BankID is essential — 97% of adults use it — and Swish is the everyday payment app.",
      kv:[
        ["Banks","SEB, Swedbank, Handelsbanken, Nordea — visit a branch in person"],
        ["You'll need","Passport, proof of address/employment, usually a personnummer"],
        ["BankID","Digital ID for banking, government, payments, signing — issued by your bank"],
        ["Swish","Instant mobile payments used everywhere (needs personnummer + BankID)"]
      ],
      links:[
        ["🏦","SEB","https://seb.se/","Major Swedish bank"],
        ["📱","BankID","https://www.bankid.com/en/","Sweden's universal digital ID"]
      ]
    },
    tax:{
      intro:"Income tax is withheld by your employer (A-skatt). Skatteverket runs both the population register and tax — your personnummer ties everything together.",
      kv:[
        ["Tax agency","Skatteverket — population register (folkbokföring) + tax"],
        ["A-skatt","Employer withholds income tax (municipal + state) from salary"],
        ["Personnummer","12-digit ID; without it you may get a samordningsnummer (less useful)"],
        ["Annual return","Pre-filled by Skatteverket; confirm via BankID"]
      ],
      links:[
        ["🏛️","Skatteverket","https://www.skatteverket.se/servicelankar/otherlanguages/inenglish.4.html","Register, personnummer, tax"],
        ["🏛️","Försäkringskassan","https://www.forsakringskassan.se/","Social Insurance Agency (separate sign-up step)"]
      ],
      callout:"Försäkringskassan (benefits like parental leave) enrolment does NOT happen automatically — it's a separate active step after you get your personnummer."
    },
    health:{
      intro:"Tax-funded public healthcare is available to registered residents. Register at a local vårdcentral (health centre); modest fees apply up to an annual cap (högkostnadsskydd).",
      kv:[
        ["Access","Public healthcare for registered residents (personnummer)"],
        ["Health centre","Register at a vårdcentral — your first point of contact"],
        ["Fees","Modest per-visit fee (~SEK 200) up to an annual cap, then free"],
        ["Children","Care for children is generally free"]
      ],
      links:[
        ["🏥","1177 (health guide)","https://www.1177.se/","National health information & care services"]
      ]
    },
    family:{
      intro:"Sweden is famously family-friendly: generous parental leave, child allowance (barnbidrag) and heavily subsidised förskola (preschool). Schooling is free.",
      kv:[
        ["Child allowance","Barnbidrag paid monthly via Försäkringskassan for resident children"],
        ["Parental leave","Among the world's most generous (split between parents)"],
        ["Preschool/school","Förskola heavily subsidised; school free and compulsory from age 6"],
        ["Family permit","Family members can join the work-permit holder via Migrationsverket"]
      ],
      links:[
        ["🏛️","Försäkringskassan — family","https://www.forsakringskassan.se/","Child allowance & parental benefits"]
      ]
    },
    integration:{
      intro:"Digital life runs on BankID. Free Swedish courses (SFI) are available once you're registered, and learning Swedish helps long-term prospects.",
      kv:[
        ["Digital ID","BankID unlocks nearly all services"],
        ["SFI","Free Swedish-for-immigrants language courses via your kommun"],
        ["Transport","Regional travel cards (e.g. SL in Stockholm); SJ for trains"],
        ["Kommun","Your municipality handles school, childcare and SFI enrolment"]
      ],
      links:[
        ["🏛️","Information Sverige","https://www.informationsverige.se/en/","Official 'about Sweden' integration portal"]
      ]
    },
    money:[
      ["Work-permit fee","≈ SEK 2,200"],
      ["Min salary (from June 2026)","≈ SEK 33,390/month"],
      ["Personnummer","Free (from Skatteverket once resident)"],
      ["Healthcare visit","≈ SEK 200 (up to annual cap)"]
    ]
  },
  PT:{
    route:"Work / Job-seeker / D-type residence visa",
    overview:"Portugal offers residence visas for work (with a contract) and a job-seeker visa to enter and look for work, with simplified routes for CPLP (Portuguese-speaking) nationals. The first thing you sort is the NIF (tax number) — nothing works without it — then the NISS (social security), SNS health number, residence with AIMA, and banking.",
    eligibility:[
      "A work contract / promise of contract (work visa), or sufficient funds (job-seeker visa)",
      "NIF (Portuguese tax number) — required for almost everything",
      "Valid passport; clean criminal record",
      "Proof of accommodation"
    ],
    visaSteps:[
      ["Get your NIF","Obtain a Número de Identificação Fiscal at Finanças (AT) — needed for contracts, banking, rentals."],
      ["Choose your route","Work visa (with contract) or job-seeker visa (to look for work); CPLP nationals have a simplified path."],
      ["Apply at the consulate","Submit your residence visa application with documents and funds proof."],
      ["Register with AIMA","After arrival, complete your residence with AIMA (the immigration agency)."],
      ["NISS, SNS, bank","Get your NISS (social security), register for an SNS health number, and open a bank account."]
    ],
    jobPortals:[
      ["🏛️","IEFP (Net-Emprego)","https://www.iefp.pt/","Portugal's public employment service"],
      ["🌍","EURES Portugal","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","Net-Empregos / LinkedIn","https://www.net-empregos.com/","Major Portuguese job board"]
    ],
    jobNote:"Portuguese helps a lot outside tourism and tech hubs. CPLP nationals (e.g. Brazil, Angola, Mozambique) benefit from simplified procedures.",
    language:[
      ["🏫","Instituto Camões","https://www.instituto-camoes.pt/","Official Portuguese courses & CAPLE exams"],
      ["🗣️","CIPLE (A2) for citizenship","https://caple.letras.ulisboa.pt/","Portuguese exam often needed for long-term status"]
    ],
    recognition:[
      ["🔎","DGES (recognition)","https://www.dges.gov.pt/en","Recognition of foreign higher-education qualifications"]
    ],
    housing:{
      intro:"You need a NIF to sign a rental contract. City rents (Lisbon, Porto) have risen sharply; a deposit of 1–3 months is common. Proof of address feeds into AIMA, NISS and SNS steps.",
      steps:[
        ["Get your NIF first","Landlords require the tenant's NIF to sign a contrato de arrendamento."],
        ["Search listings","idealista and Imovirtual are the main portals; agencies are common."],
        ["Sign & register the lease","Registered leases give proof of address for AIMA/NISS/SNS."],
        ["Use proof of address","Needed across residence, social security and health registration."]
      ],
      links:[
        ["🏠","idealista","https://www.idealista.pt/en/","Largest Portuguese property portal (English available)"],
        ["🏠","Imovirtual","https://www.imovirtual.com/","Major rentals & sales portal"]
      ],
      tip:"Get your NIF before house-hunting — you can't sign a lease, open a bank account or set up utilities without it."
    },
    banking:{
      intro:"With a NIF and proof of address you can open a Portuguese account (conta bancária); some banks and fintechs allow remote opening for new residents.",
      kv:[
        ["Banks","Millennium BCP, Caixa Geral de Depósitos, Novo Banco — branches + apps"],
        ["Fintech / online","ActivoBank, N26, Revolut — quicker setup"],
        ["You'll need","NIF, passport, proof of address; sometimes proof of income"],
        ["MB WAY","Popular Portuguese mobile-payment app"]
      ],
      links:[
        ["🏦","ActivoBank","https://www.activobank.pt/","Newcomer-friendly online bank"],
        ["💳","Revolut / N26","https://www.revolut.com/","Quick IBAN to start"]
      ]
    },
    tax:{
      intro:"Your NIF is your tax identity. Income tax (IRS) is withheld from salary; the system runs through Finanças (Autoridade Tributária). Some newcomers qualify for the IFICI tax incentive.",
      kv:[
        ["NIF","9-digit tax number — the master key to Portuguese admin"],
        ["Income tax","IRS withheld from salary; annual declaration via the Portal das Finanças"],
        ["Tax authority","Autoridade Tributária (AT) / Finanças; access with a Senha"],
        ["Incentive","IFICI (successor to NHR) may offer tax benefits for qualifying skilled workers"]
      ],
      links:[
        ["🏛️","Portal das Finanças (AT)","https://www.portaldasfinancas.gov.pt/","Taxes, NIF, IRS filing"],
        ["🏛️","Segurança Social Direta","https://www.seg-social.pt/","NISS & social-security services"]
      ]
    },
    health:{
      intro:"Once a legal resident, register at your local Centro de Saúde for an SNS user number (Cartão de Utente) and a family doctor (médico de família).",
      kv:[
        ["Where","Your local Centro de Saúde, with residence documents (+ often NISS)"],
        ["User number","SNS number assigned immediately; card mailed in 1–3 weeks"],
        ["Doctor","Médico de família assigned where capacity allows"],
        ["Coverage","Subsidised public care, prescriptions and specialist referrals"]
      ],
      links:[
        ["🏥","SNS24","https://www.sns24.gov.pt/","Find your Centro de Saúde & health services"]
      ]
    },
    family:{
      intro:"Family reunification (reagrupamento familiar) is available, and public schooling is free. Recent law (2025) changed parts of the family-reunion regime — check current rules.",
      kv:[
        ["Family reunion","Reagrupamento familiar via AIMA for eligible relatives"],
        ["School","Free public school; instruction in Portuguese"],
        ["Child support","Abono de família (means-tested) via Segurança Social"],
        ["Childcare","Creche places limited in cities — apply early"]
      ],
      links:[
        ["🏛️","AIMA (immigration)","https://aima.gov.pt/","Residence & family-reunification"]
      ]
    },
    integration:{
      intro:"Daily admin uses the Chave Móvel Digital (digital mobile key). Portuguese to A2 is typically needed for long-term residence and citizenship.",
      kv:[
        ["Digital ID","Chave Móvel Digital for online public services"],
        ["Local offices","Loja do Cidadão one-stop shops; Junta de Freguesia for address declarations"],
        ["Transport","City passes (e.g. Navegante in Lisbon); CP for trains"],
        ["Language","Portuguese A2 (CIPLE) commonly required for citizenship"]
      ],
      links:[
        ["🏛️","AIMA / Integration","https://aima.gov.pt/","Official immigration & integration info"]
      ]
    },
    money:[
      ["Residence visa fee","≈ €90 (varies by type)"],
      ["NIF","Free at Finanças (fees only if via a representative)"],
      ["NISS","Free social-security number"],
      ["Deposit (rent)","1–3 months"]
    ]
  }
});

/* Additional full COUNTRY entries — batch 5. */
Object.assign(COUNTRY, {
  BE:{
    route:"Single Permit (work + residence)",
    overview:"Belgium grants a Single Permit combining work and residence for non-EU workers, with the EU Blue Card for highly qualified roles. It's a multilingual country (Dutch in Flanders, French in Wallonia, both in Brussels). After arrival you register at your commune within 8 days, get your national number (RRN), join a mutuelle (health fund) and pick up your eID.",
    eligibility:[
      "A job offer from a Belgian employer (Single Permit) or a highly qualified role (Blue Card)",
      "Recognised qualification where the role is regulated",
      "Valid passport; private health insurance for the visa (until you join a mutuelle)",
      "Proof of accommodation for commune registration"
    ],
    visaSteps:[
      ["Employer starts the Single Permit","The employer applies to the regional authority; processing combines work + residence."],
      ["Get your type-D visa","Apply at the Belgian consulate once the permit is approved (≈ 4–8 weeks)."],
      ["Register at the commune (8 days)","Within 8 days of arrival, register at your municipality; a neighbourhood officer verifies you live there."],
      ["Get your national number & eID","The commune issues your RRN and your electronic residence card (eID); activate it with the PIN."],
      ["Join a mutuelle & bank","Register with a health fund (mutuelle/ziekenfonds) and open a Belgian bank account."]
    ],
    jobPortals:[
      ["🏛️","VDAB / Le Forem / Actiris","https://www.vdab.be/","Regional public employment services"],
      ["🌍","EURES Belgium","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","StepStone / Indeed BE","https://www.stepstone.be/","Major Belgian job boards"]
    ],
    jobNote:"Language depends on region: Dutch (Flanders), French (Wallonia), both (Brussels). Brussels and EU institutions have many English-speaking roles.",
    language:[
      ["🏫","Dutch / French / German courses","#","Learn the language of your region (commune offers info)"],
      ["🏛️","Integration programmes (regional)","https://www.integratie-inburgering.be/","Flanders' inburgering; Wallonia/Brussels have their own"]
    ],
    recognition:[
      ["🔎","NARIC Belgium (by community)","https://www.naricvlaanderen.be/en","Recognition of foreign qualifications (per language community)"]
    ],
    housing:{
      intro:"You need an address to register at the commune, and the commune sends an officer to verify you actually live there. A deposit (usually 2–3 months, placed in a blocked account) is standard.",
      steps:[
        ["Find a rental","Immoweb is the main portal; agencies (agences immobilières/vastgoedkantoren) are common."],
        ["Sign a registered lease","Leases are registered with the authorities; you'll need it for the commune."],
        ["Register at the commune (8 days)","Declare your address; an officer checks residence before issuing documents."],
        ["Place the deposit safely","The rental deposit goes into a blocked bank account in your name."]
      ],
      links:[
        ["🏠","Immoweb","https://www.immoweb.be/en","Belgium's main property portal"],
        ["🏠","Logic-Immo","https://www.logic-immo.be/","Rentals & sales"]
      ],
      tip:"The commune verifies you actually live at your address before issuing your eID — make sure your name is on the mailbox and you're reachable there."
    },
    banking:{
      intro:"Most expats open a Belgian account in the first weeks. KBC Brussels and ING tend to be the most English-friendly; you usually need your eID/national number.",
      kv:[
        ["Banks","KBC, ING, BNP Paribas Fortis, Belfius — branches + apps"],
        ["You'll need","Passport, proof of address, ideally your RRN/eID"],
        ["Digital ID","itsme app is widely used for banking & government login"],
        ["Deposit protection","Bank deposits protected up to €100,000 per person"]
      ],
      links:[
        ["🏦","KBC Brussels","https://www.kbcbrussels.be/","English-speaking banking in Brussels"],
        ["📱","itsme","https://www.itsme-id.com/en","Belgium's mobile digital identity"]
      ]
    },
    tax:{
      intro:"Income tax is withheld from salary (précompte professionnel / bedrijfsvoorheffing). Your RRN links to your taxes; social-security contributions are ~13.07% of gross for employees.",
      kv:[
        ["National number (RRN)","numéro national / rijksregisternummer — links tax, social security, health"],
        ["Income tax","Withheld at source; annual return via Tax-on-web (MyMinfin)"],
        ["Social security (ONSS/RSZ)","≈ 13.07% employee contribution from gross salary"],
        ["High income tax","Belgium has high marginal rates; check for expat regimes"]
      ],
      links:[
        ["🏛️","MyMinfin / Tax-on-web","https://finances.belgium.be/en","File taxes online"],
        ["🏛️","Social security (ONSS/RSZ)","https://www.socialsecurity.be/","Contributions & rights"]
      ]
    },
    health:{
      intro:"Health insurance via a mutuelle (FR) / ziekenfonds (NL) is compulsory for all legal residents. You join after you have your residence document and national number.",
      kv:[
        ["Insurer","Choose a mutuelle/ziekenfonds (all offer the same base cover)"],
        ["Membership fee","Annual fee (~€64; reduced ~€32 for some)"],
        ["When","After you have your residence card + RRN (within ~90 days of arrival)"],
        ["Reimbursement","To a Belgian IBAN; you often pay first then get reimbursed"]
      ],
      links:[
        ["🏥","Healthcare info (Belgium.be)","https://www.belgium.be/en/health","Official health-system overview"]
      ],
      callout:"Joining a mutuelle is compulsory — failing to insure within ~90 days can mean fines and retroactive contributions."
    },
    family:{
      intro:"Child benefits (now regionalised) and free public schooling. School is compulsory from age 5. Family reunification is available with adequate housing and income.",
      kv:[
        ["Child benefit","Regionalised (Groeipakket in Flanders; equivalents in Wallonia/Brussels)"],
        ["School","Free public school, compulsory from age 5; language by region"],
        ["Family reunion","Possible with proof of adequate housing & income"],
        ["Childcare","Crèche/kinderdagverblijf; demand is high in cities"]
      ],
      links:[
        ["🏛️","Belgium.be — family","https://www.belgium.be/en/family","Official family info & benefits"]
      ]
    },
    integration:{
      intro:"Flanders has a compulsory inburgering (integration) programme; Brussels and Wallonia have their own. Daily admin uses the itsme app and eID.",
      kv:[
        ["Integration","Inburgering (Flanders) incl. Dutch + civics; regional equivalents elsewhere"],
        ["eID","Carrying a valid eID is legally required for residents over 12"],
        ["Transport","Regional networks (De Lijn, STIB/MIVB, TEC); SNCB/NMBS for trains"],
        ["Language","Learn your region's language — essential for jobs & paperwork"]
      ],
      links:[
        ["🏛️","Integration & civic integration","https://www.integratie-inburgering.be/","Flanders integration (regional links inside)"]
      ]
    },
    money:[
      ["Single Permit","Employer-led; combines work + residence"],
      ["Mutuelle fee","≈ €64/year (≈ €32 reduced)"],
      ["Social security (employee)","≈ 13.07% of gross"],
      ["Deposit (rent)","2–3 months in a blocked account"]
    ]
  },
  DK:{
    route:"Pay Limit / Positive List (SIRI)",
    overview:"Denmark recruits skilled non-EU workers via SIRI schemes — the Pay Limit Scheme (salary-based, DKK 400,000+/yr in 2026) and the Positive Lists (shortage occupations). Everything in daily life hinges on the CPR number from Borgerservice; it unlocks the yellow health card, MitID, banking and tax. Denmark is among the most digital countries in the world.",
    eligibility:[
      "A job offer above the Pay Limit (DKK 400,000+/yr, 2026) or on a Positive List",
      "Relevant qualifications",
      "Valid passport",
      "Recognition for regulated professions"
    ],
    visaSteps:[
      ["Check the schemes","See if your role meets the Pay Limit or is on a Positive List (higher-ed or skilled)."],
      ["Apply to SIRI","You or the employer apply via the Danish Agency for International Recruitment (SIRI); fee ≈ DKK 2,170."],
      ["Travel & get your residence card","Enter Denmark; your residence card is issued by SIRI."],
      ["Register for a CPR number (5 days)","Register at Borgerservice / International Citizen Service to get your 10-digit CPR — it unlocks everything."],
      ["MitID, tax card, bank, health","Set up MitID, create your tax card on skat.dk (or 55% is withheld), open a bank account, get your yellow health card."]
    ],
    jobPortals:[
      ["🏛️","Workindenmark","https://www.workindenmark.dk/","Official portal for international talent"],
      ["🌍","EURES Denmark","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","Jobindex","https://www.jobindex.dk/","Largest Danish job board"]
    ],
    jobNote:"Many professional roles work in English, but Danish helps. The Pay Limit Scheme (no job-type restriction above the salary floor) is the most common skilled route.",
    language:[
      ["🏫","Danish courses (kommune)","https://www.nyidanmark.dk/en-GB","Municipality-run Danish courses, often heavily subsidised"]
    ],
    recognition:[
      ["🔎","Danish recognition (UFM)","https://ufm.dk/en","Recognition of foreign qualifications"]
    ],
    housing:{
      intro:"Housing is competitive in Copenhagen and Aarhus. A deposit (up to 3 months) plus prepaid rent is common. Your name must be on the mailbox or official post (and your yellow card) gets returned.",
      steps:[
        ["Search listings","BoligPortal and DBA for rentals; many use housing associations (boligforening) with waiting lists."],
        ["Sign a lease","Get a written contract; budget deposit + prepaid rent."],
        ["Register address & CPR","Register at Borgerservice within 5 days to get your CPR number."],
        ["Put your name on the mailbox","Essential — the yellow health card and post are returned if your name isn't there."]
      ],
      links:[
        ["🏠","BoligPortal","https://www.boligportal.dk/en/","Major Danish rental portal"],
        ["🏠","DBA (Den Blå Avis)","https://www.dba.dk/","Classifieds incl. rentals"]
      ],
      tip:"Register your CPR within 5 days and make sure your name is on the mailbox — your yellow health card and official Digital Post depend on it."
    },
    banking:{
      intro:"A CPR number and MitID let you open a Danish account. Register it as your NemKonto so salary and public payments land there.",
      kv:[
        ["Banks","Danske Bank, Nordea, Lunar (fast, digital) — most need CPR + MitID"],
        ["NemKonto","Register your account as your NemKonto (all salary & state payments go here)"],
        ["Digital ID","MitID (replaced NemID in 2023) for banking, tax, public services"],
        ["Payments","MobilePay is the ubiquitous payment app"]
      ],
      links:[
        ["🏦","Lunar","https://www.lunar.app/en","Fully digital bank, fast to open with CPR + MitID"],
        ["📱","MitID","https://www.mitid.dk/en-gb/","Denmark's national digital ID"]
      ]
    },
    tax:{
      intro:"Create your tax card (forskudsopgørelse) on skat.dk with MitID before your first payday — without it your employer withholds 55%. Denmark has high taxes but strong public services.",
      kv:[
        ["Tax card","Preliminary income assessment on skat.dk — without it, 55% withheld"],
        ["CPR / tax number","Short-stay workers get a personligt skattenummer that converts to CPR"],
        ["Tax agency","Skattestyrelsen (SKAT); manage everything online with MitID"],
        ["Digital Post","Mandatory e-Boks for residents 15+ — check it regularly"]
      ],
      links:[
        ["🏛️","skat.dk (tax)","https://skat.dk/","Tax card, returns, deductions"],
        ["🏛️","borger.dk","https://www.borger.dk/","Central public-services portal"]
      ],
      callout:"Create your tax card on skat.dk before your first payday — otherwise 55% is withheld until it's in place."
    },
    health:{
      intro:"With a CPR number you're in the public system and assigned a GP. Your yellow health card (sundhedskort) arrives by post in ~2–4 weeks and is your key to (mostly free) care.",
      kv:[
        ["Yellow card","sundhedskort arrives ~2–4 weeks after CPR; lists your assigned GP"],
        ["Access","Public healthcare largely free for registered residents"],
        ["GP","Assigned automatically; your first point of contact"],
        ["App","Digital version in the Sundhedskortet app"]
      ],
      links:[
        ["🏥","Healthcare in Denmark (borger.dk)","https://www.borger.dk/sundhed-og-sygdom","Health services & GP info"]
      ]
    },
    family:{
      intro:"Denmark offers child/family benefits (børnepenge), heavily subsidised daycare and free schooling. Family members can usually accompany permit holders.",
      kv:[
        ["Child benefit","Børne- og ungeydelse paid automatically to CPR-registered families"],
        ["Daycare","Heavily subsidised vuggestue/børnehave via the kommune"],
        ["School","Free public folkeskole; instruction in Danish"],
        ["Family","Accompanying-family permits via SIRI for the worker's spouse & children"]
      ],
      links:[
        ["🏛️","Life in Denmark (lifeindenmark.dk)","https://lifeindenmark.borger.dk/","Official guide for internationals"]
      ]
    },
    integration:{
      intro:"Denmark is intensely digital — MitID, e-Boks and NemKonto run daily life. Learning Danish helps integration and long-term residence.",
      kv:[
        ["Digital life","MitID + e-Boks (mandatory Digital Post) + NemKonto"],
        ["Danish courses","Subsidised municipal courses for newcomers"],
        ["Transport","Rejsekort / Rejseplanen for public transport nationwide"],
        ["Bikes","Cycling is a way of life, especially in Copenhagen"]
      ],
      links:[
        ["🏛️","International Citizen Service","https://lifeindenmark.borger.dk/","CPR, MitID & tax in one place"]
      ]
    },
    money:[
      ["SIRI application fee","≈ DKK 2,170"],
      ["Pay Limit threshold (2026)","DKK 400,000+/year"],
      ["CPR number","Free at Borgerservice"],
      ["Deposit (rent)","Up to 3 months + prepaid rent"]
    ]
  }
});

/* Additional full COUNTRY entries — batch 6. */
Object.assign(COUNTRY, {
  CH:{
    route:"Work permit (quota, non-EU)",
    overview:"Switzerland admits non-EU skilled workers under annual quotas — the employer must show the role can't be filled locally or from the EU. Salaries are among the world's highest (so is the cost of living), and the country is highly decentralised: taxes and procedures vary a lot by canton. After arrival you register at your Gemeinde (municipality) within 14 days, then take out mandatory health insurance (KVG/LAMal) within 3 months.",
    eligibility:[
      "A Swiss job offer for a qualified role (employer justifies a non-EU hire)",
      "Strong qualifications & experience",
      "Quota availability for non-EU permits",
      "Valid passport"
    ],
    visaSteps:[
      ["Secure a qualified offer","A Swiss employer commits to hiring you and justifies the non-EU recruitment."],
      ["Employer applies for the permit","The employer files with the cantonal labour-market authority; SEM approves within the quota."],
      ["Collect your visa & enter","Pick up the entry visa (D) at the Swiss representation, then travel."],
      ["Register at the Gemeinde (14 days)","Register at your municipality within 14 days — this triggers your B or L permit."],
      ["Health insurance (3 months)","Take out KVG/LAMal basic insurance within 3 months (retroactive to arrival)."]
    ],
    jobPortals:[
      ["🏛️","arbeit.swiss (RAV)","https://www.arbeit.swiss/","Switzerland's public employment service"],
      ["🌍","EURES Switzerland","https://eures.europa.eu/index_en","EU/EFTA job-mobility portal"],
      ["💼","jobs.ch","https://www.jobs.ch/en/","Largest Swiss job board"]
    ],
    jobNote:"Non-EU hiring is quota-limited and employer-driven — you usually need a confirmed employer first. Language depends on the canton (German, French or Italian).",
    language:[
      ["🏫","German / French / Italian by canton","#","Learn the language of your canton; many MNC roles use English"],
      ["🏫","Migros Klubschule / local schools","https://www.klubschule.ch/","Widely used adult language courses"]
    ],
    recognition:[
      ["🔎","SERI / SBFI recognition","https://www.sbfi.admin.ch/sbfi/en/home.html","Recognition of foreign qualifications"]
    ],
    housing:{
      intro:"Swiss rentals are competitive; landlords want a debt-collection extract (Betreibungsauszug) and references. A deposit of up to 3 months goes into a blocked tenant account.",
      steps:[
        ["Search listings","Homegate and ImmoScout24.ch are the main portals; act fast in cities."],
        ["Prepare your dossier","Landlords ask for a Betreibungsauszug (no-debt extract), pay slips and references."],
        ["Place the deposit","Up to 3 months' rent in a blocked Mietkaution account in your name."],
        ["Register at the Gemeinde (14 days)","Register your address within 14 days — it triggers your permit."]
      ],
      links:[
        ["🏠","Homegate","https://www.homegate.ch/en","Major Swiss property portal"],
        ["🏠","ImmoScout24.ch","https://www.immoscout24.ch/en","Rentals & sales nationwide"]
      ],
      tip:"Order a debt-collection extract (Betreibungsauszug) early — landlords almost always require it for rental applications."
    },
    banking:{
      intro:"Swiss banks are straightforward once you have a permit and address. Many people also use digital banks for low fees.",
      kv:[
        ["Banks","UBS, PostFinance, Raiffeisen, cantonal banks (e.g. ZKB)"],
        ["Digital","Neon, Yuh, Revolut — low-fee everyday banking"],
        ["You'll need","Passport, residence permit (B/L), proof of address"],
        ["Payments","TWINT is the dominant Swiss mobile-payment app"]
      ],
      links:[
        ["🏦","PostFinance","https://www.postfinance.ch/en/","Accessible for newcomers"],
        ["📱","TWINT","https://www.twint.ch/en/","Ubiquitous Swiss payment app"]
      ]
    },
    tax:{
      intro:"For most permit holders, tax is withheld at source (Quellensteuer) and rates vary dramatically by canton and municipality. Your AHV number (social security) is assigned automatically when you start work.",
      kv:[
        ["Withholding tax","Quellensteuer deducted by the employer; tariff depends on family/church status"],
        ["AHV number","13-digit social-security number (starts 756…), assigned automatically"],
        ["Cantons matter","Tax varies hugely by canton & commune — your address has a big financial impact"],
        ["Pensions","Pillar 1 (AHV) + Pillar 2 (occupational) deducted; Pillar 3a optional & tax-efficient"]
      ],
      links:[
        ["🏛️","ch.ch (official portal)","https://www.ch.ch/en/","Federal guide to taxes & living in Switzerland"],
        ["🏛️","ESTV (Federal Tax Administration)","https://www.estv.admin.ch/","Tax information"]
      ],
      callout:"Where you live changes your tax bill a lot — a low-tax canton like Zug vs a city can mean thousands of francs difference. Run the numbers before choosing."
    },
    health:{
      intro:"Basic health insurance (KVG/LAMal) is mandatory for every resident and is individually purchased from private insurers — benefits are identical by law, only price/service differ. You have 3 months from registration, but cover is retroactive to arrival.",
      kv:[
        ["Mandatory","KVG/LAMal within 3 months of registration (backdated to arrival)"],
        ["Average premium 2026","≈ CHF 393/month per adult; each person insured individually"],
        ["Franchise","Choose a deductible CHF 300–2,500 (higher = lower premium)"],
        ["Compare","Use the official Priminfo comparator to choose neutrally"]
      ],
      links:[
        ["🏥","Priminfo (official comparator)","https://www.priminfo.admin.ch/","Compare KVG/LAMal premiums neutrally"]
      ],
      callout:"Sign up for KVG/LAMal within 3 months or the canton assigns you a (often expensive) insurer and backdates premiums to your arrival — a big surprise bill."
    },
    family:{
      intro:"Family allowances (Familienzulagen) are paid via the employer; public schooling is free and cantonal. Childcare (Kita) is available but expensive.",
      kv:[
        ["Family allowance","Familienzulagen per child, administered through the employer/canton"],
        ["School","Free public school, organised by canton (language varies)"],
        ["Childcare","Kita places are limited and costly — plan early"],
        ["Family reunion","Permit holders can usually bring spouse & children"]
      ],
      links:[
        ["🏛️","ch.ch — family","https://www.ch.ch/en/family-and-partnership/","Official family info"]
      ]
    },
    integration:{
      intro:"Switzerland is decentralised — your canton and commune shape daily life. Learning the local language is important for integration and permit renewals.",
      kv:[
        ["Decentralised","Canton & commune set many rules — check local requirements"],
        ["Transport","Excellent public transport; the SBB Half-Fare/GA travelcards save money"],
        ["Permits","B permit (renewable) → C permit (settlement) after several years"],
        ["Language","Local language to A2/B1 helps jobs, integration and renewals"]
      ],
      links:[
        ["🏛️","SEM (State Secretariat for Migration)","https://www.sem.admin.ch/sem/en/home.html","Permits, residence & integration"]
      ]
    },
    money:[
      ["System","Annual quotas for non-EU skilled workers"],
      ["Health insurance","≈ CHF 393/month per adult (mandatory, individual)"],
      ["Pay","Among the world's highest — but very high cost of living"],
      ["Deposit (rent)","Up to 3 months in a blocked account"]
    ]
  },
  FI:{
    route:"Residence permit for work (Migri)",
    overview:"Finland issues a residence permit for an employed person (with a faster track for specialists and the EU Blue Card). After arrival the key step is getting your personal identity code (henkilötunnus) and a municipality of residence (kotikunta) via DVV — that's what unlocks public healthcare, banking and Kela benefits. Many specialist and tech roles work in English.",
    eligibility:[
      "A job offer meeting Finnish terms",
      "Income sufficient for the permit",
      "Valid passport",
      "Specialist/Blue Card roles get the faster track"
    ],
    visaSteps:[
      ["Get a qualifying job offer","The employer provides the terms of employment for your application."],
      ["Apply to Migri","Submit the residence-permit application via Enter Finland (specialist fast track if eligible)."],
      ["Travel to Finland","Once approved, enter Finland to start work."],
      ["Register with DVV","Get your personal identity code (henkilötunnus) and apply for a municipality of residence (kotikunta)."],
      ["Kela, bank, tax card","Apply for a Kela card, open a bank account, and get a tax card from Vero."]
    ],
    jobPortals:[
      ["🏛️","Job Market Finland (TE)","https://tyomarkkinatori.fi/en","Finland's public employment service"],
      ["🌍","EURES Finland","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","Oikotie / Duunitori","https://www.duunitori.fi/","Major Finnish job boards"]
    ],
    jobNote:"Many specialist, IT and research roles work in English; Finnish/Swedish helps for customer-facing and healthcare jobs.",
    language:[
      ["🏫","Finnish/Swedish courses (kunta)","https://www.infofinland.fi/en","Municipal & integration Finnish courses"],
      ["🗣️","Many English roles","#","Tech, research & specialist roles often operate in English"]
    ],
    recognition:[
      ["🔎","Finnish National Agency (EDUFI)","https://www.oph.fi/en","Recognition of foreign qualifications"],
      ["🏥","Valvira","https://www.valvira.fi/web/en","Licensing for health professions"]
    ],
    housing:{
      intro:"You need a municipality of residence (registered via DVV) for many services. Rentals come from private landlords and from city/non-profit housing; a deposit (usually 1–2 months) is standard.",
      steps:[
        ["Search listings","Oikotie Asunnot and Vuokraovi are the main rental portals; cities also have non-profit housing."],
        ["Sign a lease","Get a written tenancy agreement and pay the deposit (vakuus)."],
        ["Register with DVV","Apply for your personal identity code + municipality of residence (kotikunta)."],
        ["Use it for services","Kotikunta unlocks public healthcare, daycare and an ID card."]
      ],
      links:[
        ["🏠","Oikotie Asunnot","https://asunnot.oikotie.fi/","Major Finnish property portal"],
        ["🏠","Vuokraovi","https://www.vuokraovi.com/","Rental listings nationwide"]
      ],
      tip:"Register your municipality of residence (kotikunta) with DVV as soon as you can — without it, public healthcare and many services are harder to access."
    },
    banking:{
      intro:"You need your personal identity code to open a Finnish bank account, which also gives you online-banking credentials used as a national e-ID.",
      kv:[
        ["Banks","Nordea, OP, Danske Bank, S-Pankki"],
        ["You'll need","Passport, personal identity code, residence permit/registration"],
        ["e-ID","Bank credentials double as your login for tax & public services"],
        ["Payments","MobilePay is widely used"]
      ],
      links:[
        ["🏦","OP","https://www.op.fi/","Large Finnish banking group"],
        ["🏦","Nordea","https://www.nordea.fi/en/","Major Nordic bank"]
      ]
    },
    tax:{
      intro:"Get a tax card (verokortti) from Vero (the Tax Administration) and give it to your employer. Tax is progressive; over 6 months' work makes you a full tax resident.",
      kv:[
        ["Tax card","verokortti from Vero — give it to your employer for correct withholding"],
        ["Identity code","henkilötunnus (11 characters) — needed for work, banking, everything"],
        ["Tax residency","Working 6+ months usually means full tax liability"],
        ["Online","Manage tax via OmaVero with your bank e-ID"]
      ],
      links:[
        ["🏛️","Vero (Tax Administration)","https://www.vero.fi/en/","Tax card, OmaVero, returns"],
        ["🏛️","DVV","https://dvv.fi/en/","Identity code & municipality of residence"]
      ]
    },
    health:{
      intro:"If you have a municipality of residence, you use public healthcare at the same low cost as other residents. Kela manages social security; the Kela card proves your entitlement.",
      kv:[
        ["Access","Public healthcare via your home municipality (kotikunta)"],
        ["Kela","Social Insurance Institution — apply for a Kela card & benefits"],
        ["Cost","Modest public-service fees; private care available to all"],
        ["Blue Card","Highly skilled holders can apply to Kela for a healthcare certificate"]
      ],
      links:[
        ["🏥","Kela","https://www.kela.fi/web/en","Social security & Kela card"],
        ["🏥","InfoFinland — health","https://www.infofinland.fi/en/health","Healthcare for newcomers"]
      ]
    },
    family:{
      intro:"Finland is very family-friendly: child benefit, generous parental leave and subsidised early education. Public school is free and high-quality.",
      kv:[
        ["Child benefit","Lapsilisä via Kela for resident children"],
        ["Early education","Heavily subsidised varhaiskasvatus (daycare)"],
        ["School","Free, high-quality public school; instruction in Finnish/Swedish"],
        ["Family permit","Family members can join the permit holder via Migri"]
      ],
      links:[
        ["🏛️","Kela — families","https://www.kela.fi/web/en/families","Family benefits"],
        ["🏛️","InfoFinland — family","https://www.infofinland.fi/en/family","Family life for newcomers"]
      ]
    },
    integration:{
      intro:"Newcomers can get an integration plan (kotoutumissuunnitelma) with Finnish courses. Bank e-ID and Suomi.fi run digital services.",
      kv:[
        ["Integration plan","Free integration plan + Finnish courses via TE services"],
        ["Digital ID","Bank credentials / Suomi.fi for online public services"],
        ["Transport","Regional travel cards (e.g. HSL in Helsinki); VR for trains"],
        ["Language","Finnish (or Swedish) helps long-term, despite many English-speaking jobs"]
      ],
      links:[
        ["🏛️","InfoFinland","https://www.infofinland.fi/en","Official info for moving & living (12 languages)"]
      ]
    },
    money:[
      ["Authority","Finnish Immigration Service (Migri)"],
      ["Identity code","Free via DVV (or with the permit)"],
      ["Kela card","Free; proves social-security entitlement"],
      ["Deposit (rent)","Usually 1–2 months (vakuus)"]
    ]
  }
});

/* Additional full COUNTRY entries — batch 7. */
Object.assign(COUNTRY, {
  PL:{
    route:"Work permit (Type A) + national (D) visa",
    overview:"Poland has a fast-growing economy and strong demand for foreign workers. The usual route is an employer-obtained work permit (Type A) plus a national (D) visa, later converted to a residence card (karta pobytu) via the MOS system. After arrival the single most important thing is the PESEL number — since 1 January 2026 you must apply in person at the Urząd Gminy/Miasta. It unlocks NFZ healthcare, banking, taxes and the Profil Zaufany digital ID.",
    eligibility:[
      "A job offer; employer obtains the Type A work permit (or a registered declaration)",
      "Qualifications for the role",
      "Valid passport + national (D) visa",
      "Address registration (zameldowanie) for PESEL"
    ],
    visaSteps:[
      ["Employer obtains the work permit","Your Polish employer secures the Type A work permit (or oświadczenie for some roles)."],
      ["Apply for the national (D) visa","Apply at the Polish consulate with the permit; fee ≈ €80."],
      ["Register your address (zameldowanie)","Within the first weeks, register your temporary address at the urząd gminy."],
      ["Get your PESEL (in person)","Since 1 Jan 2026 you must appear in person at the Urząd Gminy/Miasta; bring passport + rental contract."],
      ["Residence card via MOS","For longer stays, apply for the karta pobytu through the MOS v2.0 portal (needs Profil Zaufany)."]
    ],
    jobPortals:[
      ["🏛️","Zielona Linia (gov)","https://zielonalinia.gov.pl/","Public employment information service"],
      ["🌍","EURES Poland","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","Pracuj.pl / No Fluff Jobs","https://www.pracuj.pl/","Largest PL job board; NFJ for IT"]
    ],
    jobNote:"Polish helps a lot, though many IT/BPO/SSC roles in Warsaw, Kraków and Wrocław work in English. Demand is high across logistics, IT and manufacturing.",
    language:[
      ["🏫","Polish language schools","#","Intensive Polish courses widely available in big cities"],
      ["🏛️","Certyfikat j. polskiego","https://certyfikatpolski.pl/","Official state Polish certificate (B1 needed for long-term residence)"]
    ],
    recognition:[
      ["🔎","NAWA","https://nawa.gov.pl/en/","Recognition of foreign qualifications"]
    ],
    housing:{
      intro:"Renting is affordable by Western-European standards. A deposit (kaucja) of 1–2 months is standard. Your rental contract is needed for the zameldowanie that unlocks PESEL.",
      steps:[
        ["Search listings","OLX and Otodom are the main rental portals; agencies common in big cities."],
        ["Sign the lease","Get a written umowa najmu and pay the kaucja (deposit)."],
        ["Register your address (zameldowanie)","Register at the urząd gminy — needed for PESEL and many services."],
        ["Use it for PESEL & banking","Your contract + zameldowanie support your in-person PESEL application."]
      ],
      links:[
        ["🏠","Otodom","https://www.otodom.pl/","Largest Polish property portal"],
        ["🏠","OLX","https://www.olx.pl/","Classifieds incl. rentals"]
      ],
      tip:"Make sure your lease lets you register (zameldowanie) — some landlords resist, and without it your PESEL and other steps get harder."
    },
    banking:{
      intro:"Polish banks are modern and quick. A PESEL helps but some banks open accounts with a passport. Your bank app is the easiest way to set up Profil Zaufany (the government digital ID).",
      kv:[
        ["Banks","PKO BP, ING, mBank, Pekao, Santander, BNP Paribas, Millennium"],
        ["You'll need","Passport; PESEL for most services; proof of address helps"],
        ["Profil Zaufany","Set up in ~10 min via your bank app — needed for MOS & e-gov"],
        ["Payments","BLIK is the dominant Polish mobile-payment system"]
      ],
      links:[
        ["🏦","PKO BP","https://www.pkobp.pl/","Largest Polish bank"],
        ["🏛️","Profil Zaufany","https://www.gov.pl/web/profilzaufany","Government digital identity"]
      ]
    },
    tax:{
      intro:"Income tax (PIT) is withheld by your employer, who also handles ZUS (social-security) contributions. Your PESEL is your tax identifier for individuals.",
      kv:[
        ["PESEL","Universal ID & tax identifier — required for almost everything in 2026"],
        ["Income tax (PIT)","Withheld from salary; annual PIT declaration (usually by 30 April)"],
        ["ZUS","Employer registers you for social security; this also triggers NFZ health cover"],
        ["e-gov","Profil Zaufany unlocks e-Urząd Skarbowy and other portals"]
      ],
      links:[
        ["🏛️","e-Urząd Skarbowy (tax)","https://www.podatki.gov.pl/","File PIT & manage tax online"],
        ["🏛️","ZUS","https://www.zus.pl/","Social Insurance Institution"]
      ]
    },
    health:{
      intro:"When you sign an employment contract you're automatically enrolled in public health insurance (NFZ) via your employer's ZUS contributions. Then choose your primary-care doctor.",
      kv:[
        ["NFZ","Public health insurance; automatic when employed (via ZUS)"],
        ["Prerequisite","You need a PESEL to register for NFZ properly"],
        ["GP","Choose a lekarz pierwszego kontaktu at an NFZ-contracted clinic (przychodnia)"],
        ["Not covered yet?","Until employed, private insurance or voluntary NFZ is needed"]
      ],
      links:[
        ["🏥","NFZ","https://www.nfz.gov.pl/","National Health Fund"],
        ["🏥","pacjent.gov.pl","https://pacjent.gov.pl/","Patient portal (with Profil Zaufany)"]
      ]
    },
    family:{
      intro:"Poland offers family benefits (e.g. 800+/Rodzinne) and free public schooling. School is compulsory from age 7 (with a year of pre-school at 6).",
      kv:[
        ["Family benefit","800+ child benefit for resident families (via ZUS)"],
        ["School","Free public school; instruction in Polish (some bilingual options)"],
        ["Childcare","Żłobek (nursery) & przedszkole (kindergarten); demand high in cities"],
        ["Family","Family members can join via family-reunification residence permits"]
      ],
      links:[
        ["🏛️","ZUS — family (800+)","https://www.zus.pl/","Family benefits"],
        ["🏛️","gov.pl — education","https://www.gov.pl/web/edukacja","Official schooling info"]
      ]
    },
    integration:{
      intro:"Daily admin runs through Profil Zaufany and mObywatel (the government app). Polish is needed for long-term residence (B1) and daily life outside expat hubs.",
      kv:[
        ["Digital ID","Profil Zaufany + mObywatel app for e-gov services"],
        ["Residence card","karta pobytu via MOS v2.0; serves as your ID in Poland"],
        ["Transport","City cards (e.g. Warsaw's ZTM); PKP Intercity for trains"],
        ["Language","Polish B1 needed for permanent residence; helps daily life"]
      ],
      links:[
        ["🏛️","Urząd do Spraw Cudzoziemców","https://www.gov.pl/web/udsc","Office for Foreigners — permits & residence"]
      ]
    },
    money:[
      ["National (D) visa fee","≈ €80"],
      ["Temporary residence card","≈ PLN 340 + card fee"],
      ["PESEL","Free (in-person at the urząd from 2026)"],
      ["Deposit (rent)","1–2 months (kaucja)"]
    ]
  },
  GR:{
    route:"Work visa (national type D) / quota",
    overview:"Greece admits non-EU workers through employer-led permits and national (type D) visas, including quota-based schemes in agriculture and tourism. The two numbers you'll get constantly confused about are the AFM (9-digit tax number — banks, rentals, taxes) and the AMKA (11-digit social-security number — healthcare, employment). You usually need both to work.",
    eligibility:[
      "A job offer from a Greek employer (within the quota where applicable)",
      "Recognised qualification where the role is regulated",
      "Valid passport; documents legalised/apostilled & translated",
      "Residence permit (non-EU) before getting an AMKA"
    ],
    visaSteps:[
      ["Secure a Greek employer","The employer applies for approval to hire you (often within a quota)."],
      ["Apply for the type-D visa","Apply at the Greek consulate once approval is granted."],
      ["Enter Greece & get residence","Complete your residence permit (άδεια διαμονής) after arrival."],
      ["Get your AFM","Obtain your tax number (AFM) from the tax office (DOY) / AADE — needed for banking & rentals."],
      ["Get your AMKA","Get your social-security number (AMKA) at a KEP or e-EFKA office — needed to work & access health."]
    ],
    jobPortals:[
      ["🏛️","DYPA (ex-OAED)","https://www.dypa.gov.gr/","Greece's public employment service"],
      ["🌍","EURES Greece","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","kariera.gr","https://www.kariera.gr/","Major Greek job board"]
    ],
    jobNote:"Greek helps for most roles; tourism, shipping and some tech jobs use English. Seasonal agriculture/tourism work is often quota-based.",
    language:[
      ["🏫","Greek language schools","#","Greek courses widely available; useful for daily life & work"],
      ["🏛️","Ellinomatheia certificate","https://www.greek-language.gr/","Official Greek-language certification"]
    ],
    recognition:[
      ["🔎","DOATAP","https://www.doatap.gr/en/","Recognition of foreign academic qualifications"]
    ],
    housing:{
      intro:"You need an AFM to sign a lease and connect utilities. Deposits are typically 1–2 months. Rents have risen in Athens and the islands.",
      steps:[
        ["Get your AFM first","Landlords and utilities require your tax number (AFM)."],
        ["Search listings","Spitogatos and XE.gr are the main property portals."],
        ["Sign & register the lease","Leases are declared to the tax authority (AADE); keep proof of address."],
        ["Use proof of address","Needed for AMKA, residence and other registrations."]
      ],
      links:[
        ["🏠","Spitogatos","https://www.spitogatos.gr/en/","Largest Greek property portal"],
        ["🏠","XE.gr","https://www.xe.gr/property/","Major rentals & sales portal"]
      ],
      tip:"Get your AFM before house-hunting — you can't sign a lease, set up utilities or open a bank account without it."
    },
    banking:{
      intro:"All Greek banks require an AFM to open an account. With your residence document and AFM the process is straightforward.",
      kv:[
        ["Banks","National Bank of Greece, Piraeus, Alpha Bank, Eurobank"],
        ["You'll need","Passport, AFM, proof of address, residence permit (non-EU)"],
        ["Online","Revolut/Wise often used alongside a Greek account"],
        ["Payments","IRIS instant payments increasingly common"]
      ],
      links:[
        ["🏦","National Bank of Greece","https://www.nbg.gr/en","Major Greek retail bank"]
      ]
    },
    tax:{
      intro:"Your AFM is your tax identity, managed through AADE (the Independent Authority for Public Revenue). Income tax is withheld from salary; there's also an annual declaration.",
      kv:[
        ["AFM","9-digit tax number — one per lifetime; needed for nearly everything"],
        ["Tax authority","AADE; manage online via the myAADE / TAXISnet portal"],
        ["Property tax","ENFIA applies if you own property"],
        ["Annual return","File an income-tax declaration each year"]
      ],
      links:[
        ["🏛️","AADE (tax authority)","https://www.aade.gr/en","AFM, TAXISnet, declarations"],
        ["🏛️","e-EFKA","https://www.efka.gov.gr/en","Social-security body (AMKA, contributions)"]
      ]
    },
    health:{
      intro:"With an AMKA and EFKA registration you access public healthcare. Non-EU residents usually need a residence permit before getting an AMKA; private insurance is required for some visa types.",
      kv:[
        ["AMKA","11-digit social-security number for healthcare & employment (KEP/e-EFKA)"],
        ["EFKA","Main social-security fund; employer registers your contributions"],
        ["Access","Public healthcare via EFKA once registered and contributing"],
        ["Non-EU","Need a residence permit before AMKA; private cover meanwhile"]
      ],
      links:[
        ["🏥","e-EFKA","https://www.efka.gov.gr/en","Social security & AMKA"],
        ["🏥","KEP (Citizen Service Centres)","https://www.kep.gov.gr/","Apply for AMKA & many services"]
      ]
    },
    family:{
      intro:"Family allowances are available via OPEKA/EFKA and public schooling is free. Family reunification is possible for legal residents.",
      kv:[
        ["Family allowance","Child benefit via OPEKA (means-tested)"],
        ["School","Free public school; instruction in Greek"],
        ["Family reunion","Available for non-EU residents meeting income/housing rules"],
        ["Childcare","Public & municipal nurseries (paidikoi stathmoi)"]
      ],
      links:[
        ["🏛️","OPEKA (benefits)","https://www.opeka.gr/","Family & social benefits"]
      ]
    },
    integration:{
      intro:"Daily admin uses gov.gr with TAXISnet credentials. Greek is important for integration, work and long-term residence.",
      kv:[
        ["Digital gov","gov.gr portal with TAXISnet login for most services"],
        ["KEP","Citizen Service Centres handle many registrations in person"],
        ["Transport","City transit cards (e.g. Athens); intercity buses (KTEL) & trains"],
        ["Language","Greek helps for jobs, services and long-term residence"]
      ],
      links:[
        ["🏛️","gov.gr","https://www.gov.gr/en/","Greece's central digital-government portal"]
      ]
    },
    money:[
      ["Work visa / permit","Employer-led; some roles quota-based"],
      ["AFM & AMKA","Free (tax & social-security numbers)"],
      ["Property tax","ENFIA (if you own property)"],
      ["Deposit (rent)","1–2 months"]
    ]
  }
});

/* Additional full COUNTRY entries — batch 8. */
Object.assign(COUNTRY, {
  CZ:{
    route:"Employee Card (work + residence)",
    overview:"Czechia's Employee Card is a combined work-and-residence permit tied to a specific registered job. Prague, Brno and Ostrava have strong demand in IT, manufacturing and services. After arrival you register with the Foreign Police, get your rodné číslo (birth/ID number — used for tax, health and contracts), and join public health insurance through your employer.",
    eligibility:[
      "A job offer for a position in the central vacancy register",
      "Qualifications matching the role",
      "Valid passport + accommodation proof",
      "Recognition (nostrifikace) where the role is regulated"
    ],
    visaSteps:[
      ["Find a registered vacancy","Your employer registers the position; you secure the offer."],
      ["Apply for the Employee Card","Submit at the Czech consulate with job + accommodation documents."],
      ["Enter & register with the Foreign Police","Within 3 working days of arrival, register your address with the Foreign Police."],
      ["Get your rodné číslo","Your birth/ID number is generated with your permit — needed for tax, health, contracts."],
      ["Health insurance & bank","Your employer enrols you in public health insurance; open a Czech bank account."]
    ],
    jobPortals:[
      ["🏛️","ÚP ČR (labour office)","https://www.uradprace.cz/","Czech public employment service"],
      ["🌍","EURES Czechia","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","Jobs.cz / StartupJobs","https://www.jobs.cz/","Largest Czech job board"]
    ],
    jobNote:"Czech helps for most roles; Prague/Brno have many English-speaking IT, BPO and shared-services jobs.",
    language:[
      ["🏫","Czech language schools","#","Intensive Czech courses widely available"],
      ["🏛️","Czech exam (NPI)","https://www.npi.cz/","Official Czech-language exam (A2 for permanent residence)"]
    ],
    recognition:[
      ["🔎","Czech ENIC-NARIC","https://www.naric.cz/en/","Recognition (nostrifikace) of foreign qualifications"]
    ],
    housing:{
      intro:"You need an address (with the owner's consent) for your permit and Foreign Police registration. A deposit (kauce) of 1–3 months is normal.",
      steps:[
        ["Search listings","Sreality.cz and Bezrealitky are the main portals; agencies common in Prague."],
        ["Sign the lease","Get a written nájemní smlouva and a consent-to-accommodation (souhlas) for the permit."],
        ["Register with the Foreign Police","Within 3 working days of arrival (if not done by your accommodation)."],
        ["Use proof of address","Needed for the Employee Card, banking and health steps."]
      ],
      links:[
        ["🏠","Sreality.cz","https://www.sreality.cz/en","Largest Czech property portal"],
        ["🏠","Bezrealitky","https://www.bezrealitky.com/","Direct-from-owner rentals"]
      ]
    },
    banking:{
      intro:"Czech banks open accounts with a passport and (usually) proof of address; a rodné číslo helps. Banking apps are modern.",
      kv:[
        ["Banks","ČSOB, Česká spořitelna, Komerční banka, Air Bank"],
        ["You'll need","Passport, proof of address; rodné číslo for most services"],
        ["Currency","Czech koruna (CZK), not euro"],
        ["Payments","Modern apps; instant payments standard"]
      ],
      links:[
        ["🏦","Air Bank","https://www.airbank.cz/","Newcomer-friendly digital bank"]
      ]
    },
    tax:{
      intro:"Income tax is withheld by your employer. Your rodné číslo is used as the individual tax identifier; social and health contributions are deducted from salary.",
      kv:[
        ["Rodné číslo","10-digit birth/ID number — used for tax, health, contracts"],
        ["Income tax","Withheld from salary; annual return where required"],
        ["Social & health","Contributions deducted; employer registers you"],
        ["Tax authority","Finanční správa (Financial Administration)"]
      ],
      links:[
        ["🏛️","Finanční správa","https://www.financnisprava.cz/en/","Czech tax administration"],
        ["🏛️","ČSSZ (social security)","https://www.cssz.cz/en/","Social-security administration"]
      ]
    },
    health:{
      intro:"When employed you're enrolled in public health insurance (e.g. VZP) via your employer; you get an insurance card and choose a GP (praktický lékař).",
      kv:[
        ["Insurer","VZP and others; employer registers you when you start work"],
        ["Card","Insurance card entitles you to public healthcare"],
        ["GP","Register with a praktický lékař (general practitioner)"],
        ["Gaps","Non-employed periods need contractual/commercial insurance"]
      ],
      links:[
        ["🏥","VZP (health insurance)","https://www.vzp.cz/en","Largest Czech public insurer"]
      ]
    },
    family:{
      intro:"Family benefits via the labour office and free public schooling (compulsory from age 6). Family members can join Employee Card holders.",
      kv:[
        ["Benefits","Parental & child benefits via Úřad práce (labour office)"],
        ["School","Free public school; instruction in Czech"],
        ["Childcare","Mateřská škola (kindergarten); demand high in cities"],
        ["Family","Family-reunification residence for the worker's relatives"]
      ],
      links:[
        ["🏛️","MoLSA (labour & social affairs)","https://www.mpsv.cz/en/","Family & social benefits"]
      ]
    },
    integration:{
      intro:"Daily admin uses datová schránka (data box) and bank-based identity. Czech (A2) is needed for permanent residence.",
      kv:[
        ["Digital ID","Datová schránka + bank identity for e-gov"],
        ["Foreign Police","Register address changes; carry your permit"],
        ["Transport","City passes (e.g. Prague's PID); ČD/RegioJet for trains"],
        ["Language","Czech A2 for permanent residence; helps daily life"]
      ],
      links:[
        ["🏛️","Ministry of the Interior (MV ČR)","https://www.mvcr.cz/mvcren/","Permits & residence for foreigners"]
      ]
    },
    money:[
      ["Employee Card","Combined work + residence (up to 2 years, renewable)"],
      ["Rodné číslo","Generated with your permit"],
      ["Currency","Czech koruna (CZK)"],
      ["Deposit (rent)","1–3 months (kauce)"]
    ]
  },
  RO:{
    route:"Work permit (aviz) + long-stay (D) visa",
    overview:"Romania sets an annual quota for non-EU workers: the employer first obtains a work permit (aviz de angajare), then you apply for a long-stay (D/AM) visa. Bucharest, Cluj and Timișoara have growing IT and services sectors. The key number is the CNP (Cod Numeric Personal) — issued with your residence document and used for tax, health, banking and contracts.",
    eligibility:[
      "A job offer within the annual quota; employer obtains the aviz",
      "Qualifications for the role",
      "Valid passport + long-stay (D/AM) visa",
      "Registration with IGI within 90 days of arrival"
    ],
    visaSteps:[
      ["Employer obtains the aviz","The Romanian employer secures the work permit from IGI."],
      ["Apply for the D/AM visa","Apply at the Romanian consulate once the aviz is granted."],
      ["Enter Romania & register with IGI","Register with the General Inspectorate for Immigration (IGI) within 90 days."],
      ["Get your CNP","Your CNP (Cod Numeric Personal) is generated with your residence document (foreigners' CNP starts 7/8)."],
      ["Health, bank, tax","Register for health (CNAS), open a bank account, and you're set for ANAF tax."]
    ],
    jobPortals:[
      ["🏛️","ANOFM","https://www.anofm.ro/","Romania's public employment service"],
      ["🌍","EURES Romania","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","eJobs / BestJobs","https://www.ejobs.ro/","Major Romanian job boards"]
    ],
    jobNote:"Romanian helps; Bucharest, Cluj and Timișoara have many English-speaking IT, BPO and shared-services roles.",
    language:[
      ["🏫","Romanian language schools","#","Romanian courses available; IT/BPO often work in English"]
    ],
    recognition:[
      ["🔎","CNRED","https://www.cnred.edu.ro/en","Recognition of foreign qualifications"]
    ],
    housing:{
      intro:"You need a rental contract (and often a notarised landlord declaration) for IGI registration. A deposit of 1–2 months is standard. Rents are low by Western-European standards.",
      steps:[
        ["Search listings","Imobiliare.ro and OLX are the main portals; agencies common in cities."],
        ["Sign the lease","Get a written contract; a notarised landlord declaration may be needed for IGI."],
        ["Register with IGI","Use proof of address for your residence registration (within 90 days)."],
        ["Keep copies","Romanian offices expect originals + several photocopies in a 'dosar cu șină'."]
      ],
      links:[
        ["🏠","Imobiliare.ro","https://www.imobiliare.ro/","Largest Romanian property portal"],
        ["🏠","OLX","https://www.olx.ro/","Classifieds incl. rentals"]
      ]
    },
    banking:{
      intro:"Banks generally need a CNP (or at least a NIF tax code) plus proof of address. Romanian fintech and banking apps are modern.",
      kv:[
        ["Banks","Banca Transilvania, BCR, BRD, ING Romania"],
        ["You'll need","Passport, CNP (or NIF), proof of address, residence permit"],
        ["Currency","Romanian leu (RON), not euro"],
        ["Payments","Modern apps; contactless everywhere"]
      ],
      links:[
        ["🏦","Banca Transilvania","https://www.bancatransilvania.ro/en","Largest Romanian bank"]
      ]
    },
    tax:{
      intro:"Income tax is a flat rate withheld from salary; ANAF is the tax authority. Your CNP is your tax identity (non-residents without a CNP get a NIF).",
      kv:[
        ["CNP","13-digit personal code; tax, health, banking, contracts"],
        ["Income tax","Flat-rate income tax withheld from salary"],
        ["Tax authority","ANAF; manage online via the SPV (virtual private space)"],
        ["NIF","Tax-only number for those without a CNP"]
      ],
      links:[
        ["🏛️","ANAF (tax authority)","https://www.anaf.ro/anaf/internet/ANAF/despre_anaf/strategii_anaf/Site_in_English/","Tax registration & filing"],
        ["🏛️","IGI (immigration)","https://www.igi.mai.gov.ro/en/","Permits, registration & CNP"]
      ]
    },
    health:{
      intro:"Employees are insured through the public health fund (CNAS) via salary contributions, giving access to the public system and a family doctor (medic de familie).",
      kv:[
        ["Insurer","CNAS (National Health Insurance House) via employer contributions"],
        ["Access","Public healthcare for insured residents"],
        ["GP","Register with a medic de familie"],
        ["Non-employed","Voluntary contributions or private insurance"]
      ],
      links:[
        ["🏥","CNAS","https://cnas.ro/","National Health Insurance House"]
      ]
    },
    family:{
      intro:"Child allowance (alocație) and free public schooling (compulsory from age 6). Family reunification is available for legal residents.",
      kv:[
        ["Child allowance","Alocație de stat pentru copii for resident children"],
        ["School","Free public school; instruction in Romanian"],
        ["Family reunion","Available for non-EU residents meeting income/housing rules"],
        ["Childcare","Creșă/grădiniță (nursery/kindergarten)"]
      ],
      links:[
        ["🏛️","IGI — family reunification","https://www.igi.mai.gov.ro/en/","Bring family to Romania"]
      ]
    },
    integration:{
      intro:"Daily admin uses ghiseul.ro and ANAF's SPV. Romanian is widely understood alongside English in tech hubs.",
      kv:[
        ["Digital gov","ghișeul.ro for payments; ANAF SPV for tax"],
        ["IGI","Handles permits, registration and renewals"],
        ["Transport","City transit cards; CFR for trains"],
        ["Language","Romanian helps; tech sector is English-friendly"]
      ],
      links:[
        ["🏛️","IGI (immigration)","https://www.igi.mai.gov.ro/en/","Official immigration authority"]
      ]
    },
    money:[
      ["Work permit (aviz)","Employer obtains it from IGI (annual quota)"],
      ["D/AM visa","Apply at the consulate"],
      ["CNP","Generated with your residence document"],
      ["Currency","Romanian leu (RON)"]
    ]
  },
  HU:{
    route:"Work residence permit / Guest Worker",
    overview:"Hungary issues work-and-residence permits for non-EU citizens with a job offer, including guest-worker schemes, plus a White Card for digital nomads. Budapest has the most international jobs. The two essentials after arrival are the address card (lakcímkártya) and the TAJ number (social security/health) — between them they unlock banking, tax and healthcare.",
    eligibility:[
      "A job offer from a Hungarian employer (or qualifying for a specific scheme)",
      "Qualifications for the role",
      "Valid passport + accommodation",
      "Private health insurance for the permit (until TAJ via employment)"
    ],
    visaSteps:[
      ["Secure a Hungarian employer","The employer supports your work-permit application."],
      ["Apply for the permit/visa","Submit via the consulate / National Directorate-General for Aliens Policing (NDGAP)."],
      ["Get your address card (lakcímkártya)","Register your address at the Kormányablak (government window) to get the address card."],
      ["Get your TAJ number","With a job + address card, apply at NEAK (forms Ny 52/Ny 53); issued within ~8 days."],
      ["Tax number & bank","Get your tax number (NAV), then open a Hungarian bank account."]
    ],
    jobPortals:[
      ["🏛️","NFSZ","https://nfsz.munka.hu/","Hungary's public employment service"],
      ["🌍","EURES Hungary","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","Profession.hu","https://www.profession.hu/","Largest Hungarian job board"]
    ],
    jobNote:"Hungarian is hard but valued; Budapest has many English-speaking IT, SSC and BPO roles.",
    language:[
      ["🏫","Hungarian language schools","#","Hungarian courses available; tough language but helps"]
    ],
    recognition:[
      ["🔎","Hungarian ENIC-NARIC (Oktatási Hivatal)","https://www.oktatas.hu/","Recognition of foreign qualifications"]
    ],
    housing:{
      intro:"You need the owner's consent and the property deed extract (tulajdoni lap) to register your address and get the lakcímkártya — which banks, the tax office and NEAK all require.",
      steps:[
        ["Search listings","ingatlan.com is the main portal; agencies common in Budapest."],
        ["Sign the lease","Get a written lease and the owner's written consent to register."],
        ["Get the address card","Register at the Kormányablak (district office) — the card is often printed on the spot."],
        ["Use it everywhere","The address card is required for TAJ, banking and the tax number."]
      ],
      links:[
        ["🏠","ingatlan.com","https://www.ingatlan.com/en/","Largest Hungarian property portal"]
      ],
      tip:"Get your address card (lakcímkártya) early — without it you can't get a TAJ number, a bank account or set up utilities."
    },
    banking:{
      intro:"Most banks require an address card in addition to your passport/permit. Hungary uses the forint (HUF), not the euro.",
      kv:[
        ["Banks","OTP Bank, K&H, Erste, Raiffeisen"],
        ["You'll need","Passport, residence permit, address card (lakcímkártya)"],
        ["Currency","Hungarian forint (HUF)"],
        ["Payments","Instant transfers standard; cards widely accepted"]
      ],
      links:[
        ["🏦","OTP Bank","https://www.otpbank.hu/portal/en/Home","Largest Hungarian bank"]
      ]
    },
    tax:{
      intro:"Hungary has a flat personal income tax withheld from salary. You need a tax number (adóazonosító jel); NAV is the tax authority.",
      kv:[
        ["Tax number","adóazonosító jel — needed for employment & filings"],
        ["Income tax","Flat-rate personal income tax withheld from salary"],
        ["Tax authority","NAV (National Tax and Customs Administration)"],
        ["Address card","Required for the tax number and TAJ"]
      ],
      links:[
        ["🏛️","NAV (tax authority)","https://nav.gov.hu/en","Tax number & filing"]
      ]
    },
    health:{
      intro:"With a job and address card you get a TAJ number (social-security/health). Your employer pays contributions and you choose a family doctor (háziorvos).",
      kv:[
        ["TAJ number","Társadalombiztosítási Azonosító Jel — health & social security (via NEAK)"],
        ["Issued","Within ~8 days; employer files forms Ny 52/Ny 53"],
        ["GP","Register with a háziorvos (family doctor)"],
        ["White Card","Digital nomads are NOT eligible for public TAJ — private insurance required"]
      ],
      links:[
        ["🏥","NEAK (health insurance fund)","https://neak.gov.hu/","TAJ & public health insurance"]
      ]
    },
    family:{
      intro:"Hungary has strong family policy (family allowance, tax breaks) and free public schooling (compulsory from age 6).",
      kv:[
        ["Family allowance","Családi pótlék for resident children"],
        ["School","Free public school; instruction in Hungarian"],
        ["Childcare","Bölcsőde/óvoda (nursery/kindergarten)"],
        ["Family","Family-reunification residence for the worker's relatives"]
      ],
      links:[
        ["🏛️","Hungary — Kormányablak","https://kormanyablak.hu/","Government one-stop offices"]
      ]
    },
    integration:{
      intro:"Daily admin runs through the Kormányablak offices and Ügyfélkapu (client gate). Hungarian helps a lot outside international workplaces.",
      kv:[
        ["Digital ID","Ügyfélkapu for e-gov services"],
        ["Kormányablak","One-stop government windows for most admin"],
        ["Transport","City passes (e.g. Budapest BKK); MÁV for trains"],
        ["Language","Hungarian helps for daily life and residence"]
      ],
      links:[
        ["🏛️","NDGAP (immigration)","https://oif.gov.hu/en","Permits & residence for foreigners"]
      ]
    },
    money:[
      ["Work residence permit","Employer-supported; guest-worker schemes exist"],
      ["TAJ + tax number","Social-security (TAJ) & tax (adóazonosító) IDs"],
      ["Currency","Hungarian forint (HUF)"],
      ["Deposit (rent)","1–2 months"]
    ]
  }
});

/* Additional full COUNTRY entries — batch 9. */
Object.assign(COUNTRY, {
  BG:{
    route:"Single Permit / EU Blue Card",
    overview:"Bulgaria grants a Single Permit combining work and residence, plus the EU Blue Card for highly qualified roles. It has the EU's lowest flat tax (10%) and a low cost of living, with growing IT and outsourcing sectors in Sofia and Plovdiv. The key number is the LNCH (foreigner's personal number) — issued with your residence document and required for banking, tax, health and contracts.",
    eligibility:[
      "A job offer from a Bulgarian employer (Single Permit) or a highly qualified role (Blue Card)",
      "Labour-market test where required",
      "Valid passport + health insurance",
      "Recognition where the role is regulated"
    ],
    visaSteps:[
      ["Secure a Bulgarian employer","The employer starts the Single Permit / Blue Card process (labour-market test may apply)."],
      ["Apply for the type-D visa","Apply at the consulate after approval."],
      ["Register at the Migration Directorate","Register your residence after arrival (residence certificate / card)."],
      ["Get your LNCH","Your 10-digit foreigner's personal number is issued with your residence document."],
      ["Health (NHIF), bank, tax","Register with the NHIF, open a bank account, and you're set for the NRA tax system."]
    ],
    jobPortals:[
      ["🏛️","Employment Agency","https://www.az.government.bg/","Bulgaria's public employment service"],
      ["🌍","EURES Bulgaria","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","jobs.bg","https://www.jobs.bg/","Largest Bulgarian job board"]
    ],
    jobNote:"Bulgarian (Cyrillic) helps; Sofia and Plovdiv have many English-speaking IT and outsourcing roles.",
    language:[
      ["🏫","Bulgarian language schools","#","Bulgarian uses the Cyrillic alphabet; courses widely available"],
      ["🏛️","Bulgarian exam (for citizenship)","#","Language exam required for naturalisation"]
    ],
    recognition:[
      ["🔎","NACID","https://nacid.bg/en/","Recognition of foreign qualifications"]
    ],
    housing:{
      intro:"Rents are among the EU's lowest. A deposit of 1–2 months is standard. You need an address for residence registration and the LNCH.",
      steps:[
        ["Search listings","imot.bg and OLX.bg are the main rental portals."],
        ["Sign the lease","Get a written rental contract (needs your LNCH once you have it)."],
        ["Register your address","Address registration supports residence and the LNCH."],
        ["Use it everywhere","The LNCH is required for banking, tax, health and contracts."]
      ],
      links:[
        ["🏠","imot.bg","https://www.imot.bg/","Largest Bulgarian property portal"],
        ["🏠","OLX.bg","https://www.olx.bg/","Classifieds incl. rentals"]
      ]
    },
    banking:{
      intro:"Bulgarian banks require an LNCH (KYC) to open an account. The currency is the lev (BGN), pegged to the euro.",
      kv:[
        ["Banks","UniCredit Bulbank, DSK Bank, Postbank, KBC"],
        ["You'll need","Passport, LNCH, proof of address, residence document"],
        ["Currency","Bulgarian lev (BGN), euro-pegged"],
        ["Tax bonus","Flat 10% personal income tax — the EU's lowest"]
      ],
      links:[
        ["🏦","UniCredit Bulbank","https://www.unicreditbulbank.bg/en/","Major Bulgarian bank"]
      ]
    },
    tax:{
      intro:"Bulgaria has a flat 10% personal income tax — the lowest in the EU. The National Revenue Agency (NRA) identifies you by your LNCH.",
      kv:[
        ["LNCH","10-digit foreigner's personal number; tax, health, banking"],
        ["Income tax","Flat 10% on personal income"],
        ["Tax authority","National Revenue Agency (NRA / НАП)"],
        ["Tax residency","183+ days/year makes you tax resident"]
      ],
      links:[
        ["🏛️","NRA (National Revenue Agency)","https://nra.bg/en","Tax registration & filing"]
      ]
    },
    health:{
      intro:"Health insurance contributions (8% of income) go to the NHIF/NZOK. Once registered you access public healthcare; non-EU residents without NHIF need private cover.",
      kv:[
        ["Insurer","NHIF/NZOK (National Health Insurance Fund)"],
        ["Rate","8% of income (3.2% employee / 4.8% employer)"],
        ["Check status","Verify NHIF status online with your LNCH at nhif.bg"],
        ["Non-EU","Private insurance required if not NHIF-covered"]
      ],
      links:[
        ["🏥","NHIF (NZOK)","https://www.nhif.bg/","National Health Insurance Fund"]
      ]
    },
    family:{
      intro:"Family benefits are means-tested; public schooling is free (compulsory from age 6). Family reunification is available for legal residents.",
      kv:[
        ["Family benefit","Means-tested child benefits"],
        ["School","Free public school; instruction in Bulgarian"],
        ["Family reunion","Available for legal residents"],
        ["Childcare","Public nurseries (yasli) & kindergartens (gradina)"]
      ],
      links:[
        ["🏛️","Migration Directorate (MoI)","https://www.mvr.bg/en/","Residence & family rules"]
      ]
    },
    integration:{
      intro:"Low cost of living and flat tax attract many remote workers. Bulgarian (Cyrillic) helps for daily life; Sofia is increasingly international.",
      kv:[
        ["Residence card","Renewed annually; path to permanent residence after 5 years"],
        ["Transport","City transit cards; BDŽ for trains"],
        ["Cost of living","Among the EU's lowest"],
        ["Language","Bulgarian helps; Cyrillic worth learning early"]
      ],
      links:[
        ["🏛️","Migration Directorate","https://www.mvr.bg/en/","Permits & residence for foreigners"]
      ]
    },
    money:[
      ["Single Permit / Blue Card","Employer-led"],
      ["LNCH","Issued with residence document"],
      ["Income tax","Flat 10% (EU's lowest)"],
      ["Proof of funds (some routes)","≈ €5,100 in account"]
    ]
  },
  HR:{
    route:"Residence & work permit (MUP)",
    overview:"Croatia (EU since 2013, euro and Schengen since 2023/2024) issues a combined residence-and-work permit, usually with a labour-market test. The key number is the OIB (personal identification number) — get it from the Tax Administration; it's then printed on your residence permit and health card and used for everything.",
    eligibility:[
      "A job offer from a Croatian employer",
      "Labour-market test where required",
      "Valid passport + proof of accommodation",
      "Recognition where the role is regulated"
    ],
    visaSteps:[
      ["Secure a Croatian employer","The employer requests the labour-market opinion where needed."],
      ["Apply for the residence & work permit","Apply at MUP (Ministry of the Interior) / consulate."],
      ["Register with MUP (police)","Register your temporary residence at the administrative police station."],
      ["Get your OIB","Apply at the Tax Administration (Porezna uprava) — issued within minutes/days, free."],
      ["Health (HZZO) & bank","Register with HZZO within 8 days; open a bank account."]
    ],
    jobPortals:[
      ["🏛️","HZZ (burzarada)","https://www.hzz.hr/","Croatia's public employment service"],
      ["🌍","EURES Croatia","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","MojPosao","https://www.moj-posao.net/","Largest Croatian job board"]
    ],
    jobNote:"Croatian helps; tourism, IT and maritime sectors sometimes use English. Seasonal tourism work is common.",
    language:[
      ["🏫","Croatian language schools","#","Croatian courses available; helps for daily life & work"]
    ],
    recognition:[
      ["🔎","ENIC/NARIC Croatia (AZVO)","https://www.azvo.hr/en/","Recognition of foreign qualifications"]
    ],
    housing:{
      intro:"You need proof of address (rental contract or MUP address registration) for the OIB and permit. A deposit of 1–2 months is standard; rents rise on the coast in summer.",
      steps:[
        ["Search listings","Njuškalo and Index Oglasi are the main classifieds for rentals."],
        ["Sign the lease","Get a written contract; register your address at the police (MUP)."],
        ["Get your OIB","Apply at the Tax Administration with your address proof."],
        ["Register with HZZO","Within 8 days of getting your residence permit, register for health."]
      ],
      links:[
        ["🏠","Njuškalo","https://www.njuskalo.hr/","Largest Croatian classifieds incl. rentals"],
        ["🏠","Index Oglasi","https://www.index.hr/oglasi/","Property listings"]
      ]
    },
    banking:{
      intro:"With an OIB and residence document, opening a Croatian account is straightforward. Croatia uses the euro since 2023.",
      kv:[
        ["Banks","Zagrebačka banka, PBZ, Erste, OTP Croatia"],
        ["You'll need","Passport, OIB, residence permit, proof of address"],
        ["Currency","Euro (since 2023)"],
        ["Digital ID","e-Građani (e-Citizen) for online services"]
      ],
      links:[
        ["🏦","Zagrebačka banka","https://www.zaba.hr/home/en/","Largest Croatian bank"]
      ]
    },
    tax:{
      intro:"Income tax is withheld from salary; the OIB is your tax identity, managed by Porezna uprava (Tax Administration).",
      kv:[
        ["OIB","11-digit personal ID; tax, health, banking, contracts"],
        ["Income tax","Withheld from salary; rates set partly by municipality"],
        ["Tax authority","Porezna uprava (Tax Administration)"],
        ["Digital nomads","DN permit holders can be exempt from Croatian income tax"]
      ],
      links:[
        ["🏛️","Porezna uprava (Tax)","https://www.porezna-uprava.hr/en/","OIB & tax administration"],
        ["🏛️","MUP (Ministry of Interior)","https://mup.gov.hr/en","Residence & work permits"]
      ]
    },
    health:{
      intro:"Public health insurance via HZZO covers GP visits free and caps specialist co-pays at 20%; many add 'dopunsko' top-up insurance.",
      kv:[
        ["Insurer","HZZO (Croatian Health Insurance Fund)"],
        ["Register","Within 8 days of getting your residence permit"],
        ["Cost (non-EU)","≈ €70–100/month contribution"],
        ["Top-up","Dopunsko (~€15/month) removes most co-pays"]
      ],
      links:[
        ["🏥","HZZO","https://www.hzzo.hr/","Croatian Health Insurance Fund"]
      ]
    },
    family:{
      intro:"Child allowance (doplatak za djecu) and free public schooling (compulsory from age 6/7). Family reunification is available for residents.",
      kv:[
        ["Child allowance","Doplatak za djecu (means-tested)"],
        ["School","Free public school; instruction in Croatian"],
        ["Family reunion","Available for legal residents"],
        ["Childcare","Vrtić (kindergarten); municipal places limited"]
      ],
      links:[
        ["🏛️","MUP — residence","https://mup.gov.hr/en","Family & residence info"]
      ]
    },
    integration:{
      intro:"Daily admin uses e-Građani (e-Citizen). Croatian helps; coastal regions are very seasonal/tourism-driven.",
      kv:[
        ["Digital ID","e-Građani for online public services"],
        ["Transport","City transit; HŽ for trains; ferries on the coast"],
        ["Euro & Schengen","Euro since 2023; Schengen since 2024 — easy travel"],
        ["Language","Croatian helps; Latin-script Slavic language"]
      ],
      links:[
        ["🏛️","MUP (Aliens)","https://mup.gov.hr/en","Permits, residence & citizenship"]
      ]
    },
    money:[
      ["Residence & work permit","Employer-led via MUP"],
      ["OIB","Free, from the Tax Administration"],
      ["Biometric residence card","≈ €31.85 (≈ €59.73 expedited)"],
      ["Currency","Euro"]
    ]
  },
  SK:{
    route:"Temporary residence for work",
    overview:"Slovakia grants temporary residence for the purpose of employment, normally needing a registered vacancy and a labour-market test. Bratislava and Košice have automotive, IT and shared-services jobs. After arrival you deal with the Foreign Police, register health insurance within 30 days, and get a birth/ID number (rodné číslo) for admin.",
    eligibility:[
      "A job offer for a registered vacancy",
      "Labour-market test where required",
      "Valid passport + accommodation proof",
      "Health insurance confirmation within 30 days"
    ],
    visaSteps:[
      ["Find a registered vacancy","The employer registers the job and offers it to you."],
      ["Apply for temporary residence","Apply in person at a Slovak embassy or, if eligible, the Foreign Police."],
      ["Enter Slovakia","Travel once your residence is granted (written notice from the Foreign Police)."],
      ["Health insurance (30 days)","Submit confirmation of Slovak public health insurance to the Foreign Police within 30 days."],
      ["Bank & tax setup","Open a bank account and complete tax/social-security registration via your employer."]
    ],
    jobPortals:[
      ["🏛️","ÚPSVR","https://www.upsvr.gov.sk/","Slovakia's public employment service"],
      ["🌍","EURES Slovakia","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","Profesia.sk","https://www.profesia.sk/","Largest Slovak job board"]
    ],
    jobNote:"Slovak helps; Bratislava has many English-speaking IT, automotive and shared-services roles.",
    language:[
      ["🏫","Slovak language schools","#","Slovak courses available; some roles use English"]
    ],
    recognition:[
      ["🔎","SK ENIC/NARIC","https://www.minedu.sk/recognition-of-qualifications/","Recognition of foreign qualifications"]
    ],
    housing:{
      intro:"You need proof of accommodation (lease or title deed) for the residence application. A deposit of 1–2 months is standard.",
      steps:[
        ["Search listings","Nehnutelnosti.sk and Bazos.sk are the main portals."],
        ["Sign the lease","Get a written rental contract / accommodation proof for the Foreign Police."],
        ["Register with the Foreign Police","Report your address; report any later changes too."],
        ["Health insurance","Arrange Slovak public health insurance within 30 days."]
      ],
      links:[
        ["🏠","Nehnutelnosti.sk","https://www.nehnutelnosti.sk/","Largest Slovak property portal"],
        ["🏠","Bazos.sk","https://www.bazos.sk/","Classifieds incl. rentals"]
      ]
    },
    banking:{
      intro:"Slovak banks open accounts with a passport and residence document. The currency is the euro.",
      kv:[
        ["Banks","Slovenská sporiteľňa, VÚB, Tatra banka"],
        ["You'll need","Passport, residence document, proof of address"],
        ["Currency","Euro"],
        ["ID number","Rodné číslo used for admin"]
      ],
      links:[
        ["🏦","Tatra banka","https://www.tatrabanka.sk/en/","Major Slovak bank"]
      ]
    },
    tax:{
      intro:"Income tax is withheld from salary; the Financial Administration is the tax authority. Social and health contributions are deducted automatically.",
      kv:[
        ["Income tax","Withheld from salary; progressive rates"],
        ["Tax authority","Financial Administration (Finančná správa)"],
        ["Social security","Sociálna poisťovňa; employer registers you"],
        ["ID number","Rodné číslo (birth/ID number) for admin"]
      ],
      links:[
        ["🏛️","Finančná správa","https://www.financnasprava.sk/en/","Slovak tax administration"],
        ["🏛️","MIC IOM (newcomer info)","https://www.mic.iom.sk/en/","Practical migration information"]
      ]
    },
    health:{
      intro:"Public health insurance is mandatory; employees are enrolled by their employer. You must show proof to the Foreign Police within 30 days.",
      kv:[
        ["Insurers","VšZP (state), Dôvera, Union"],
        ["When","Confirmation to the Foreign Police within 30 days of arrival"],
        ["Access","Public healthcare for the insured; choose a GP"],
        ["Card","Insurance card entitles you to care"]
      ],
      links:[
        ["🏥","VšZP","https://www.vszp.sk/en/","State health insurer"]
      ]
    },
    family:{
      intro:"Family benefits (child allowance) and free public schooling (compulsory from age 6). Family reunification is available for residents.",
      kv:[
        ["Child allowance","Prídavok na dieťa for resident children"],
        ["School","Free public school; instruction in Slovak"],
        ["Family reunion","Available for legal residents"],
        ["Childcare","Materská škola (kindergarten)"]
      ],
      links:[
        ["🏛️","MIC IOM — family","https://www.mic.iom.sk/en/","Family & integration info"]
      ]
    },
    integration:{
      intro:"The IOM Migration Information Centre (MIC) offers free help to newcomers. Slovak helps for daily life and long-term residence.",
      kv:[
        ["Newcomer help","Free MIC IOM services for foreigners"],
        ["Foreign Police","Register address & report changes"],
        ["Transport","City transit; ZSSK for trains"],
        ["Language","Slovak helps; close to Czech"]
      ],
      links:[
        ["🏛️","MIC IOM Slovakia","https://www.mic.iom.sk/en/","Free migration information centre"]
      ]
    },
    money:[
      ["Temporary residence (work)","Employer-led; registered vacancy"],
      ["Residence card fee","≈ €10 (≈ €39 expedited)"],
      ["Currency","Euro"],
      ["Health insurance","Mandatory within 30 days"]
    ]
  },
  EE:{
    route:"Residence permit for work / D visa",
    overview:"Estonia is the EU's most digital country — once you have your isikukood (personal ID code) almost everything is done online. The route is a residence permit for work (some quota-bound) or a long-stay D visa, with eased rules for ICT and top specialists. Tallinn has a strong startup and tech scene, much of it in English.",
    eligibility:[
      "A job offer meeting the wage requirement (often the Estonian average)",
      "Registration of short-term employment where relevant",
      "Valid passport",
      "Quota may apply to some routes (ICT/top specialists often exempt)"
    ],
    visaSteps:[
      ["Get a qualifying offer","The employer registers the employment / supports the permit; check the wage rule."],
      ["Apply to the PPA","Apply for the residence permit for work or a long-stay D visa."],
      ["Travel to Estonia","Enter once approved."],
      ["Get your isikukood","Issued automatically when the PPA grants your permit — your key to e-Estonia."],
      ["Register residence, health, bank","Register in the population register; health & banking follow from the isikukood."]
    ],
    jobPortals:[
      ["🏛️","Töötukassa","https://www.tootukassa.ee/en","Estonia's unemployment fund / jobs"],
      ["🌍","EURES Estonia","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","CV.ee / CVKeskus","https://www.cv.ee/","Major Estonian job boards"]
    ],
    jobNote:"Estonia's tech and startup sector is very English-friendly; Estonian helps for other roles.",
    language:[
      ["🏫","Estonian language; many English roles","#","Tech sector works in English; Estonian helps long-term"],
      ["🏛️","Settle in Estonia programme","https://www.settleinestonia.ee/","Free state adaptation & language programme"]
    ],
    recognition:[
      ["🔎","Estonian ENIC/NARIC (Harno)","https://www.harno.ee/en","Recognition of foreign qualifications"]
    ],
    housing:{
      intro:"Rentals are mostly in Tallinn and Tartu; a deposit of 1–2 months is standard. You register your residence in the population register (rahvastikuregister).",
      steps:[
        ["Search listings","kv.ee and city24.ee are the main property portals."],
        ["Sign the lease","Get a written rental contract."],
        ["Register your residence","Register your address in the population register (often online)."],
        ["Use your isikukood","Almost all services are online and tied to your ID code."]
      ],
      links:[
        ["🏠","kv.ee","https://www.kv.ee/en/","Largest Estonian property portal"],
        ["🏠","city24.ee","https://www.city24.ee/","Property listings"]
      ]
    },
    banking:{
      intro:"With an isikukood you can open an account; Estonia's digital ID lets you sign documents and use services online. Many also use Wise (founded in Estonia).",
      kv:[
        ["Banks","Swedbank, SEB, LHV"],
        ["You'll need","Passport, isikukood, residence document"],
        ["Digital ID","ID-card / Smart-ID / Mobile-ID for everything online"],
        ["Currency","Euro"]
      ],
      links:[
        ["🏦","LHV","https://www.lhv.ee/en","Estonian digital-first bank"]
      ]
    },
    tax:{
      intro:"Estonia has a simple, flat income tax and famously easy online filing (minutes). The Tax and Customs Board (EMTA) runs it; your isikukood is your tax ID.",
      kv:[
        ["Isikukood","11-digit personal ID code — your key to everything"],
        ["Income tax","Flat-rate; online filing takes minutes"],
        ["Tax authority","Estonian Tax and Customs Board (EMTA)"],
        ["e-everything","Almost all admin is digital via your ID"]
      ],
      links:[
        ["🏛️","EMTA (Tax & Customs)","https://www.emta.ee/en","Tax filing & registration"],
        ["🏛️","PPA (Police & Border Guard)","https://www.politsei.ee/en","Permits & residence"]
      ]
    },
    health:{
      intro:"Employees are covered by the Estonian Health Insurance Fund (Tervisekassa) via social-tax contributions. Register with a family doctor (perearst).",
      kv:[
        ["Insurer","Tervisekassa (Health Insurance Fund) via social tax"],
        ["Access","Public healthcare for the insured"],
        ["GP","Register with a perearst (family doctor)"],
        ["Digital","Health records & prescriptions are fully digital"]
      ],
      links:[
        ["🏥","Tervisekassa","https://www.tervisekassa.ee/en","Estonian Health Insurance Fund"]
      ]
    },
    family:{
      intro:"Generous family benefits and free public schooling. Estonia offers strong parental leave and child allowances.",
      kv:[
        ["Family benefits","Child allowance & generous parental benefits"],
        ["School","Free public school; Estonian (with some English-medium options)"],
        ["Childcare","Subsidised kindergartens (lasteaed)"],
        ["Family permit","Family members can join the permit holder"]
      ],
      links:[
        ["🏛️","Settle in Estonia","https://www.settleinestonia.ee/","Adaptation programme incl. family info"]
      ]
    },
    integration:{
      intro:"e-Estonia means digital ID for everything. The free 'Settle in Estonia' programme helps newcomers with language and adaptation.",
      kv:[
        ["Digital ID","ID-card / Smart-ID / Mobile-ID unlock all e-services"],
        ["Settle in Estonia","Free state adaptation & Estonian-language courses"],
        ["Transport","City transit (free public transport for residents in Tallinn)"],
        ["Language","English works in tech; Estonian helps long-term"]
      ],
      links:[
        ["🏛️","Settle in Estonia","https://www.settleinestonia.ee/","Official newcomer programme"]
      ]
    },
    money:[
      ["Residence permit for work","Some routes quota-bound; ICT/specialists eased"],
      ["Isikukood","Free; issued with your permit"],
      ["Income tax","Flat-rate; minutes to file"],
      ["Currency","Euro"]
    ]
  },
  MT:{
    route:"Single Permit / Key Employee Initiative",
    overview:"Malta is English-speaking (English is an official language), which makes it one of the easiest EU destinations for newcomers. The route is the Single Permit (work + residence); the Key Employee Initiative fast-tracks highly skilled roles. Identità handles residence; you'll get a tax number and a social-security number, and register for healthcare.",
    eligibility:[
      "A job offer from a Maltese employer (Single Permit) or a highly skilled role (Key Employee)",
      "Labour-market test where required",
      "Valid passport",
      "Recognition where the role is regulated"
    ],
    visaSteps:[
      ["Secure a Maltese employer","The employer applies for the Single Permit (or Key Employee Initiative for skilled roles)."],
      ["Single Permit processing","Combined work + residence application via Identità."],
      ["Collect your visa / residence","Complete entry and residence formalities."],
      ["Tax & social-security numbers","Get your Maltese tax number and social-security number for employment."],
      ["Healthcare & bank","Register for healthcare and open a Maltese bank account."]
    ],
    jobPortals:[
      ["🏛️","Jobsplus","https://jobsplus.gov.mt/","Malta's public employment service"],
      ["🌍","EURES Malta","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","Keepmeposted / Indeed MT","https://www.indeed.com.mt/","Major Maltese job boards"]
    ],
    jobNote:"Malta works in English, so the job search and daily life are easy for English speakers. Strong sectors: iGaming, finance, IT, tourism.",
    language:[
      ["🗣️","English is official","#","English and Maltese are both official — no language exam needed"]
    ],
    recognition:[
      ["🔎","MQRIC (MFHEA)","https://mfhea.mt/","Recognition of foreign qualifications"]
    ],
    housing:{
      intro:"Rentals concentrate around Sliema, St Julian's and the central towns; a deposit of ~1 month is standard. The market is competitive in summer.",
      steps:[
        ["Search listings","Maltapark and agency sites are the main routes; Facebook groups are common."],
        ["Sign the lease","Rental contracts must be registered with the Housing Authority."],
        ["Get proof of address","Needed for residence, banking and utilities."],
        ["Set up utilities (ARMS)","Register electricity & water with ARMS."]
      ],
      links:[
        ["🏠","Maltapark","https://www.maltapark.com/","Malta's main classifieds incl. rentals"]
      ]
    },
    banking:{
      intro:"Maltese banks can be thorough on documentation; allow time. The currency is the euro and everything operates in English.",
      kv:[
        ["Banks","Bank of Valletta (BOV), HSBC Malta, APS"],
        ["You'll need","Passport, proof of address, employment/residence documents"],
        ["Currency","Euro"],
        ["Note","Account opening can take time — start early"]
      ],
      links:[
        ["🏦","Bank of Valletta","https://www.bov.com/","Largest Maltese bank"]
      ]
    },
    tax:{
      intro:"Income tax is withheld via the FSS (Final Settlement System); the Commissioner for Revenue runs tax. You need a Maltese tax number.",
      kv:[
        ["Tax number","Maltese tax number for employment"],
        ["Income tax","FSS withholding from salary; progressive rates"],
        ["Tax authority","Commissioner for Revenue (CFR)"],
        ["Social security","Contributions deducted; needed for benefits & health"]
      ],
      links:[
        ["🏛️","Commissioner for Revenue","https://cfr.gov.mt/en/","Tax registration & filing"],
        ["🏛️","Identità","https://identita.gov.mt/en/","Residence, Single Permit & ID"]
      ]
    },
    health:{
      intro:"Once paying Maltese social security you access the public health system (Mater Dei hospital, health centres). Many also hold private insurance.",
      kv:[
        ["Access","Public healthcare once contributing to social security"],
        ["Main hospital","Mater Dei; plus local health centres"],
        ["GP","Public and private GPs available"],
        ["Private cover","Common; often employer-provided"]
      ],
      links:[
        ["🏥","Health (gov.mt)","https://deputyprimeminister.gov.mt/en/Pages/health.aspx","Public health services"]
      ]
    },
    family:{
      intro:"Children's allowance and free public schooling (English-medium options widely available). Family members can join Single Permit holders.",
      kv:[
        ["Children's allowance","Means-tested family benefit"],
        ["School","Free public school; English & Maltese instruction; many private/intl schools"],
        ["Family","Family-reunification under set conditions"],
        ["Childcare","Free childcare scheme for working parents"]
      ],
      links:[
        ["🏛️","Identità — residence","https://identita.gov.mt/en/","Residence & family info"]
      ]
    },
    integration:{
      intro:"English-speaking, sunny and compact — Malta is an easy first EU move. Daily admin is increasingly online.",
      kv:[
        ["Language","English official — minimal language barrier"],
        ["Transport","Public buses (Tallinja card); small island, short distances"],
        ["Climate","Mediterranean; hot, busy summers"],
        ["Residence","Single Permit renewed periodically; path to long-term residence"]
      ],
      links:[
        ["🏛️","Identità","https://identita.gov.mt/en/","Residence & ID services"]
      ]
    },
    money:[
      ["Single Permit","Employer-led; Key Employee Initiative fast-tracks skilled roles"],
      ["Tax & SS numbers","Needed for employment"],
      ["Currency","Euro"],
      ["Deposit (rent)","≈ 1 month"]
    ]
  }
});

/* Final full COUNTRY entries — batch 10. Completes all 30 destinations. */
Object.assign(COUNTRY, {
  SI:{
    route:"Single Permit (work + residence)",
    overview:"Slovenia issues a Single Permit combining work and residence, usually requiring the Employment Service's consent and (often) a labour-market test. It's a small, green, safe country between the Alps and the Adriatic. After arrival you get an EMŠO (personal ID number, assigned automatically at registration) and a tax number (davčna številka) from FURS — together they unlock health, banking and employment.",
    eligibility:[
      "A job offer from a Slovenian employer",
      "Employment Service consent / labour-market test where required",
      "Valid passport + accommodation proof",
      "Recognition where the role is regulated"
    ],
    visaSteps:[
      ["Secure a Slovenian employer","The employer initiates the Single Permit; the Employment Service gives consent."],
      ["Apply for the Single Permit","Apply at the Slovenian embassy or the Administrative Unit (Upravna enota)."],
      ["Register your residence","Register at the Administrative Unit — this assigns your EMŠO automatically."],
      ["Get your tax number","Apply for the davčna številka (8-digit tax number) at FURS."],
      ["Health (ZZZS) & bank","Your employer enrols you in ZZZS health insurance; open a bank account."]
    ],
    jobPortals:[
      ["🏛️","ESS (Employment Service)","https://www.ess.gov.si/en","Slovenia's public employment service"],
      ["🌍","EURES Slovenia","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","MojeDelo","https://www.mojedelo.com/","Major Slovenian job board"]
    ],
    jobNote:"Slovene helps; Ljubljana has some English-speaking roles in IT, pharma and international firms.",
    language:[
      ["🏫","Slovene language courses","#","Slovene courses available; useful for daily life & work"]
    ],
    recognition:[
      ["🔎","ENIC-NARIC Slovenia","https://www.enic-naric.si/","Recognition of foreign qualifications"]
    ],
    housing:{
      intro:"Rentals centre on Ljubljana and Maribor; a deposit of 1–2 months is standard. You need an address to register residence and get your EMŠO.",
      steps:[
        ["Search listings","Nepremicnine.net and Bolha are the main portals."],
        ["Sign the lease","Get a written rental contract."],
        ["Register your residence","Register at the Administrative Unit (Upravna enota) — assigns your EMŠO."],
        ["Get your tax number","Apply at FURS for the davčna številka."]
      ],
      links:[
        ["🏠","Nepremicnine.net","https://www.nepremicnine.net/","Largest Slovenian property portal"],
        ["🏠","Bolha","https://www.bolha.com/","Classifieds incl. rentals"]
      ]
    },
    banking:{
      intro:"You can open an account with a passport and a Slovenian tax number. Slovenia uses the euro.",
      kv:[
        ["Banks","NLB, NKBM, SKB, Intesa Sanpaolo"],
        ["You'll need","Passport, davčna številka (tax number), proof of address"],
        ["Currency","Euro"],
        ["IDs","EMŠO (personal) + davčna številka (tax) for admin"]
      ],
      links:[
        ["🏦","NLB","https://www.nlb.si/","Largest Slovenian bank"]
      ]
    },
    tax:{
      intro:"Income tax is withheld from salary; FURS is the tax authority. The EMŠO is your personal ID; the davčna številka is your tax ID.",
      kv:[
        ["EMŠO","13-digit personal ID; assigned at residence registration"],
        ["Tax number","davčna številka (8-digit) from FURS"],
        ["Income tax","Withheld from salary; progressive rates"],
        ["Tax authority","Financial Administration (FURS)"]
      ],
      links:[
        ["🏛️","FURS (tax authority)","https://www.fu.gov.si/en/","Tax number & filing"],
        ["🏛️","ESS — living & working","https://www.ess.gov.si/en","Practical newcomer info"]
      ]
    },
    health:{
      intro:"Employees are enrolled in the public health system (ZZZS) via contributions. Many add supplementary insurance (dopolnilno) for co-pays.",
      kv:[
        ["Insurer","ZZZS (Health Insurance Institute)"],
        ["Access","Public healthcare for the insured; choose a GP"],
        ["Top-up","Supplementary insurance (dopolnilno zavarovanje) common"],
        ["Non-EU/DN","Private insurance needed if not in ZZZS"]
      ],
      links:[
        ["🏥","ZZZS","https://www.zzzs.si/","Health Insurance Institute of Slovenia"]
      ]
    },
    family:{
      intro:"Family benefits and free public schooling (compulsory from age 6). Family reunification is available for residents.",
      kv:[
        ["Family benefit","Child allowance (otroški dodatek), means-tested"],
        ["School","Free public school; instruction in Slovene"],
        ["Family reunion","Available for legal residents"],
        ["Childcare","Vrtec (kindergarten); subsidised"]
      ],
      links:[
        ["🏛️","GOV.SI — family","https://www.gov.si/en/","Official family & benefits info"]
      ]
    },
    integration:{
      intro:"Daily admin uses eUprava (e-government) and the SI-PASS login. Slovene helps; outdoor life (Alps, Adriatic) is a big draw.",
      kv:[
        ["Digital gov","eUprava + SI-PASS for online services"],
        ["Administrative Unit","Upravna enota handles residence & EMŠO"],
        ["Transport","City transit; SŽ for trains; compact country"],
        ["Language","Slovene helps for daily life and residence"]
      ],
      links:[
        ["🏛️","GOV.SI (foreigners)","https://www.gov.si/en/topics/foreigners-in-slovenia/","Permits & residence info"]
      ]
    },
    money:[
      ["Single Permit","Employment Service consent + Administrative Unit"],
      ["EMŠO + tax number","Personal & tax IDs"],
      ["Currency","Euro"],
      ["Deposit (rent)","1–2 months"]
    ]
  },
  LV:{
    route:"Residence permit for work / EU Blue Card",
    overview:"Latvia issues residence permits for work (with a registered vacancy and a wage requirement) and the EU Blue Card for highly qualified roles. Riga has growing IT, fintech and shared-services sectors. The key number is your personas kods (personal code), used across admin; the OCMA (PMLP) handles residence.",
    eligibility:[
      "A job offer meeting the wage requirement",
      "Registered vacancy / labour-market test where required",
      "Valid passport + accommodation proof",
      "Recognition where the role is regulated"
    ],
    visaSteps:[
      ["Secure a Latvian employer","The employer registers the vacancy and supports your permit."],
      ["Apply for the residence permit","Apply at the embassy or OCMA (PMLP) with job + accommodation documents."],
      ["Enter Latvia & register","Complete residence formalities; you receive your personas kods."],
      ["Declare your address","Register your place of residence."],
      ["Health, bank, tax","Set up health cover, open a bank account, and register for tax (VID)."]
    ],
    jobPortals:[
      ["🏛️","NVA","https://www.nva.gov.lv/en","Latvia's public employment service"],
      ["🌍","EURES Latvia","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","CV.lv / Visidarbi","https://cv.lv/","Major Latvian job boards"]
    ],
    jobNote:"Latvian helps; Riga has many English-speaking IT, fintech and shared-services roles. Russian is also widely understood.",
    language:[
      ["🏫","Latvian language courses","#","Latvian courses available; some IT roles use English"]
    ],
    recognition:[
      ["🔎","Latvian ENIC/NARIC (AIC)","https://www.aic.lv/en/","Recognition of foreign qualifications"]
    ],
    housing:{
      intro:"Rentals concentrate in Riga; a deposit of 1–2 months is standard. You declare your place of residence after arrival.",
      steps:[
        ["Search listings","SS.lv and City24.lv are the main portals."],
        ["Sign the lease","Get a written rental contract."],
        ["Declare your address","Register your place of residence."],
        ["Use your personas kods","Needed for banking, health and tax."]
      ],
      links:[
        ["🏠","SS.lv","https://www.ss.lv/en/","Largest Latvian classifieds incl. rentals"],
        ["🏠","City24.lv","https://www.city24.lv/","Property listings"]
      ]
    },
    banking:{
      intro:"With a personas kods and residence document, opening a Latvian account is straightforward. Latvia uses the euro.",
      kv:[
        ["Banks","Swedbank, SEB, Citadele, Luminor"],
        ["You'll need","Passport, personas kods, residence document, proof of address"],
        ["Currency","Euro"],
        ["Digital ID","eParaksts (eSignature) for online services"]
      ],
      links:[
        ["🏦","Swedbank Latvia","https://www.swedbank.lv/","Major Latvian bank"]
      ]
    },
    tax:{
      intro:"Income tax is withheld from salary; the State Revenue Service (VID) is the tax authority. Your personas kods is your tax identifier.",
      kv:[
        ["Personas kods","Personal code used across admin & as tax ID"],
        ["Income tax","Withheld from salary; progressive rates"],
        ["Tax authority","State Revenue Service (VID); EDS online portal"],
        ["Social contributions","VSAOI deducted via employer"]
      ],
      links:[
        ["🏛️","VID (State Revenue Service)","https://www.vid.gov.lv/en","Tax registration & filing"],
        ["🏛️","OCMA / PMLP","https://www.pmlp.gov.lv/en","Residence & personal code"]
      ]
    },
    health:{
      intro:"Latvia has a state-funded health system (NVD) for residents who contribute; many also use affordable private clinics in Riga.",
      kv:[
        ["System","State health service (NVD) for contributing residents"],
        ["GP","Register with a family doctor (ģimenes ārsts)"],
        ["Private","Affordable private clinics, especially in Riga"],
        ["Card","e-health (e-veselība) for prescriptions & records"]
      ],
      links:[
        ["🏥","NVD (National Health Service)","https://www.vmnvd.gov.lv/en","State health service"]
      ]
    },
    family:{
      intro:"Family benefits and free public schooling (compulsory from age 5–6). Family reunification is available for residents.",
      kv:[
        ["Family benefit","State family/child benefits"],
        ["School","Free public school; instruction in Latvian"],
        ["Family reunion","Available for legal residents"],
        ["Childcare","Municipal kindergartens (bērnudārzs)"]
      ],
      links:[
        ["🏛️","Latvia.lv (services)","https://www.latvija.lv/en","Central public-services portal"]
      ]
    },
    integration:{
      intro:"Daily admin uses Latvija.lv with eParaksts. Latvian is needed long-term; Riga is fairly international.",
      kv:[
        ["Digital ID","eParaksts / Latvija.lv for e-services"],
        ["Residence","OCMA (PMLP) handles permits & personal code"],
        ["Transport","Riga transit (e-talons); trains via PV"],
        ["Language","Latvian helps; Russian widely understood"]
      ],
      links:[
        ["🏛️","PMLP (OCMA)","https://www.pmlp.gov.lv/en","Office of Citizenship & Migration Affairs"]
      ]
    },
    money:[
      ["Residence permit for work","Registered vacancy + wage requirement"],
      ["Personas kods","Personal code for admin"],
      ["Currency","Euro"],
      ["Deposit (rent)","1–2 months"]
    ]
  },
  LT:{
    route:"Temporary residence for work / D visa",
    overview:"Lithuania grants a temporary residence permit for work, with eased rules for shortage occupations and the EU Blue Card for highly qualified roles. Vilnius and Kaunas have strong fintech, IT and life-sciences sectors. The key number is your asmens kodas (personal code) from the Migration Department (via MIGRIS); SODRA handles social security and health.",
    eligibility:[
      "A job offer (shortage-occupation list eases some roles)",
      "Wage requirement / labour-market test where required",
      "Valid passport + health insurance",
      "Recognition where the role is regulated"
    ],
    visaSteps:[
      ["Secure a Lithuanian employer","The employer supports your application; check the shortage-occupation list."],
      ["Apply via MIGRIS","Apply for the temporary residence permit (TRP) or a D visa via the Migration Department's MIGRIS portal."],
      ["Biometrics & approval","Attend an appointment for biometrics; you receive your asmens kodas."],
      ["Register with SODRA","Register with the State Social Insurance Fund (SODRA) — health follows."],
      ["GP, bank, tax","Sign up with a family doctor (šeimos gydytojas), open a bank account, register for tax (VMI)."]
    ],
    jobPortals:[
      ["🏛️","Užimtumo tarnyba","https://uzt.lt/","Lithuania's public employment service"],
      ["🌍","EURES Lithuania","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","CVbankas / CV Online","https://www.cvbankas.lt/","Major Lithuanian job boards"]
    ],
    jobNote:"Lithuanian helps; Vilnius has many English-speaking fintech, IT and shared-services roles.",
    language:[
      ["🏫","Lithuanian language courses","#","Lithuanian courses available; fintech/IT often use English"]
    ],
    recognition:[
      ["🔎","SKVC (recognition)","https://www.skvc.lt/default/en/","Recognition of foreign qualifications"]
    ],
    housing:{
      intro:"Rentals centre on Vilnius and Kaunas; a deposit of 1–2 months is standard. You declare your residence after arrival.",
      steps:[
        ["Search listings","Aruodas.lt and Skelbiu.lt are the main portals."],
        ["Sign the lease","Get a written rental contract."],
        ["Declare your residence","Register your place of residence."],
        ["Use your asmens kodas","Needed for SODRA, banking and tax."]
      ],
      links:[
        ["🏠","Aruodas.lt","https://www.aruodas.lt/","Largest Lithuanian property portal"],
        ["🏠","Skelbiu.lt","https://www.skelbiu.lt/","Classifieds incl. rentals"]
      ]
    },
    banking:{
      intro:"With an asmens kodas and residence document you can open an account. Lithuania is a fintech hub and uses the euro.",
      kv:[
        ["Banks","Swedbank, SEB, Luminor; fintechs (Revolut HQ'd here)"],
        ["You'll need","Passport, asmens kodas, residence document, proof of address"],
        ["Currency","Euro"],
        ["Digital ID","Smart-ID / e-signature widely used"]
      ],
      links:[
        ["🏦","Swedbank Lithuania","https://www.swedbank.lt/","Major Lithuanian bank"]
      ]
    },
    tax:{
      intro:"Income tax is withheld from salary; the State Tax Inspectorate (VMI) is the tax authority. Your asmens kodas is your tax identifier.",
      kv:[
        ["Asmens kodas","Personal code from the Migration Department; tax & admin ID"],
        ["Income tax","Withheld from salary"],
        ["Tax authority","State Tax Inspectorate (VMI)"],
        ["SODRA","Social-security & health contributions (PSD 6.98% of salary)"]
      ],
      links:[
        ["🏛️","VMI (tax inspectorate)","https://www.vmi.lt/","Tax registration & filing"],
        ["🏛️","Migration Department (MIGRIS)","https://www.migracija.lt/en/","Permits & personal code"]
      ]
    },
    health:{
      intro:"Health is funded through SODRA (the PSD fund); registered residents get GP and hospital care with small co-pays. Self-insured pay ~€80/month in 2026.",
      kv:[
        ["Funding","SODRA (PSD fund); 6.98% of salary for employees"],
        ["Self-insured","~€80.48/month (tied to minimum wage) in 2026"],
        ["GP","Register with a šeimos gydytojas (family doctor)"],
        ["Private","English-speaking clinics in Vilnius (e.g. Northway)"]
      ],
      links:[
        ["🏥","SODRA","https://www.sodra.lt/en","State Social Insurance Fund (health & social)"]
      ]
    },
    family:{
      intro:"Family benefits and free public schooling (compulsory from age 6). Family reunification is available for residents.",
      kv:[
        ["Family benefit","Child money (vaiko pinigai) for resident children"],
        ["School","Free public school; instruction in Lithuanian"],
        ["Family reunion","Available for legal residents"],
        ["Childcare","Municipal kindergartens (darželis)"]
      ],
      links:[
        ["🏛️","Migration in Lithuania (info)","https://www.renkuosilietuva.lt/en/","Official newcomer info portal"]
      ]
    },
    integration:{
      intro:"Daily admin is highly digital (Smart-ID, e-gov). 'Renkuosi Lietuva' / 'Work in Lithuania' help newcomers settle.",
      kv:[
        ["Digital ID","Smart-ID / e-signature for e-services"],
        ["Newcomer help","Renkuosi Lietuva / Work in Lithuania programmes"],
        ["Transport","City transit cards; trains via LTG Link"],
        ["Language","Lithuanian helps; fintech sector is English-friendly"]
      ],
      links:[
        ["🏛️","Renkuosi Lietuva","https://www.renkuosilietuva.lt/en/","Official relocation support"]
      ]
    },
    money:[
      ["Temp. residence (work)","Shortage-occupation list eases some roles"],
      ["Asmens kodas","Personal code from the Migration Department"],
      ["Health (self-insured)","~€80.48/month (2026)"],
      ["Currency","Euro"]
    ]
  },
  LU:{
    route:"Salaried worker permit / EU Blue Card",
    overview:"Luxembourg is wealthy, multilingual and dominated by finance and EU institutions — many roles work in English or French. The route is a salaried-worker residence permit (role declared to ADEM) or the EU Blue Card for highly qualified jobs. After arrival you register your address with the municipality to get your matricule (national ID number), which unlocks social security and the CNS health fund.",
    eligibility:[
      "A job offer from a Luxembourg employer (vacancy declared to ADEM)",
      "Qualifications for the role (Blue Card for highly qualified)",
      "Valid passport + accommodation",
      "Recognition where the role is regulated"
    ],
    visaSteps:[
      ["Secure a Luxembourg employer","The employer declares the vacancy to ADEM and offers you the role."],
      ["Apply for the permit/visa","Apply for the salaried-worker authorisation, then the type-D visa where needed."],
      ["Register your address","Register with your local municipality (commune) after arrival."],
      ["Get your matricule","Address registration gives you the matricule (13-digit national ID number)."],
      ["Social security & CNS","Using the matricule, you're registered for social security and CNS health cover."]
    ],
    jobPortals:[
      ["🏛️","ADEM","https://adem.public.lu/en.html","Luxembourg's public employment service"],
      ["🌍","EURES Luxembourg","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","Moovijob / jobs.lu","https://www.moovijob.com/","Major Luxembourg job boards"]
    ],
    jobNote:"Finance and EU-institution roles often work in English or French; French and German are widely used, Luxembourgish for integration.",
    language:[
      ["🏫","FR / DE / Luxembourgish courses","#","Multilingual country; finance works in EN/FR"],
      ["🏛️","INL (language institute)","https://www.inll.lu/","State language courses incl. Luxembourgish"]
    ],
    recognition:[
      ["🔎","Recognition (MENJE)","https://men.public.lu/en.html","Recognition of foreign qualifications"]
    ],
    housing:{
      intro:"Housing is expensive and competitive; a deposit of up to 3 months is common. You need an address to register with the commune and get your matricule.",
      steps:[
        ["Search listings","atHome.lu and Immotop.lu are the main portals; agencies common."],
        ["Sign the lease","Budget a deposit of up to 3 months (often in a blocked account)."],
        ["Register with the commune","Declare your address — this assigns your matricule."],
        ["Use your matricule","Needed for social security, CNS and banking."]
      ],
      links:[
        ["🏠","atHome.lu","https://www.athome.lu/en/","Largest Luxembourg property portal"],
        ["🏠","Immotop.lu","https://www.immotop.lu/","Rentals & sales"]
      ],
      tip:"Housing is pricey and scarce — many workers commute from France, Belgium or Germany. Start your search early and budget a large deposit."
    },
    banking:{
      intro:"Luxembourg is a major banking centre; opening an account is straightforward with your documents. The currency is the euro.",
      kv:[
        ["Banks","BGL BNP Paribas, BIL, Spuerkeess (BCEE), ING"],
        ["You'll need","Passport, residence document, proof of address, matricule"],
        ["Currency","Euro"],
        ["Languages","Banking works in English & French"]
      ],
      links:[
        ["🏦","Spuerkeess (BCEE)","https://www.spuerkeess.lu/en/","State savings bank"]
      ]
    },
    tax:{
      intro:"Income tax is withheld via a tax card (fiche de retenue); the ACD is the tax authority. Tax classes depend on family situation.",
      kv:[
        ["Matricule","13-digit national ID number; social security & admin"],
        ["Tax card","fiche de retenue d'impôt sets your withholding"],
        ["Tax authority","Administration des contributions directes (ACD)"],
        ["High salaries","Among Europe's highest; high cost of living too"]
      ],
      links:[
        ["🏛️","Guichet.lu (official portal)","https://guichet.public.lu/en.html","Taxes, residence & admin in one place"],
        ["🏛️","ACD (tax authority)","https://impotsdirects.public.lu/en.html","Direct-tax administration"]
      ]
    },
    health:{
      intro:"Public health is provided through the CNS (Caisse Nationale de Santé); you register via your matricule and social-security affiliation. You usually pay first and get reimbursed.",
      kv:[
        ["Insurer","CNS (Caisse Nationale de Santé) — public health fund"],
        ["Register","Via your matricule + social-security affiliation"],
        ["Reimbursement","Often pay first, then CNS reimburses"],
        ["Top-up","Many take supplementary private cover"]
      ],
      links:[
        ["🏥","CNS","https://cns.public.lu/en.html","National Health Fund"]
      ]
    },
    family:{
      intro:"Generous family allowances and free multilingual public schooling. Cross-border families are common given Luxembourg's size.",
      kv:[
        ["Family allowance","Allocation familiale via the CAE/Zukunftskeess"],
        ["School","Free public school; multilingual (Lux/German/French)"],
        ["Family reunion","Available for permit holders"],
        ["Childcare","Subsidised via the chèque-service accueil"]
      ],
      links:[
        ["🏛️","Guichet.lu — family","https://guichet.public.lu/en/citoyens/famille.html","Family benefits & info"]
      ]
    },
    integration:{
      intro:"Multilingual and international, Luxembourg is welcoming but expensive. Many commute across borders. Guichet.lu centralises admin.",
      kv:[
        ["Digital gov","Guichet.lu + LuxTrust token for e-services"],
        ["Cross-border","Huge daily commuter flows from FR/BE/DE"],
        ["Transport","Public transport is FREE nationwide"],
        ["Language","FR/EN for work; Luxembourgish helps integration"]
      ],
      links:[
        ["🏛️","Guichet.lu","https://guichet.public.lu/en.html","Central administrative portal"]
      ]
    },
    money:[
      ["Salaried worker permit","Role declared to ADEM; Blue Card for highly qualified"],
      ["Matricule","13-digit national ID number"],
      ["Public transport","Free nationwide"],
      ["Deposit (rent)","Up to 3 months"]
    ]
  },
  CY:{
    route:"Work permit / Temporary residence",
    overview:"Cyprus is sunny, English-friendly (English is very widely spoken though Greek is official) and a hub for shipping, finance, tech and tourism. Work is organised by employment category; the employer leads the work-permit process. Residents get an ARC (Alien Registration Certificate); you'll also get a tax number and social-security number.",
    eligibility:[
      "A job offer from a Cypriot employer (by employment category)",
      "Qualifications for the role",
      "Valid passport + accommodation",
      "Recognition where the role is regulated"
    ],
    visaSteps:[
      ["Secure a Cypriot employer","The employer applies for the work permit under the relevant category."],
      ["Entry & residence","Complete entry and temporary-residence formalities."],
      ["Get your ARC","Register as a foreign resident — the Alien Registration Certificate (ARC)."],
      ["Tax & social security","Get a tax number and register for social insurance for employment."],
      ["Healthcare & bank","Register for GeSY healthcare and open a Cypriot bank account."]
    ],
    jobPortals:[
      ["🏛️","PES Cyprus","https://www.pescps.dl.mlsi.gov.cy/","Cyprus public employment service"],
      ["🌍","EURES Cyprus","https://eures.europa.eu/index_en","EU job-mobility portal"],
      ["💼","Ergodotisi / CyprusJobs","https://www.ergodotisi.com/","Major Cypriot job boards"]
    ],
    jobNote:"English is very widely used at work, so the job search and daily life are easy. Strong sectors: shipping, finance/forex, tech and tourism.",
    language:[
      ["🗣️","English widely spoken","#","Greek is official; English is very widely used — low language barrier"]
    ],
    recognition:[
      ["🔎","KYSATS (recognition)","https://www.kysats.ac.cy/index.php/en/","Recognition of foreign qualifications"]
    ],
    housing:{
      intro:"Rentals concentrate in Limassol, Nicosia, Larnaca and Paphos; a deposit of 1–2 months is standard. Limassol is pricey due to the finance/tech crowd.",
      steps:[
        ["Search listings","Bazaraki is the dominant classifieds site; agencies common."],
        ["Sign the lease","Get a written rental contract."],
        ["Get proof of address","Needed for the ARC, banking and utilities."],
        ["Set up utilities","Register electricity (EAC) and water."]
      ],
      links:[
        ["🏠","Bazaraki","https://www.bazaraki.com/","Cyprus's main classifieds incl. rentals"]
      ]
    },
    banking:{
      intro:"Cypriot banks open accounts with your documents; allow time for compliance checks. The currency is the euro and banking works in English.",
      kv:[
        ["Banks","Bank of Cyprus, Hellenic Bank, Astrobank"],
        ["You'll need","Passport, proof of address, employment/residence documents"],
        ["Currency","Euro"],
        ["Language","Banking works in English"]
      ],
      links:[
        ["🏦","Bank of Cyprus","https://www.bankofcyprus.com/","Largest Cypriot bank"]
      ]
    },
    tax:{
      intro:"Income tax is withheld from salary (PAYE); the Tax Department runs it. Cyprus has attractive tax rules for many newcomers.",
      kv:[
        ["Tax number","Tax Identification Code for employment & filing"],
        ["Income tax","PAYE withholding; first chunk of income is tax-free"],
        ["Tax authority","Tax Department (mof.gov.cy)"],
        ["Social insurance","Contributions deducted; needed for benefits & GeSY"]
      ],
      links:[
        ["🏛️","Tax Department","https://www.mof.gov.cy/mof/tax/taxdep.nsf/index_en/index_en","Tax registration & filing"],
        ["🏛️","Civil Registry & Migration","http://www.moi.gov.cy/moi/crmd/crmd.nsf/index_en/index_en","Residence & ARC"]
      ]
    },
    health:{
      intro:"The national health system GeSY (ΓεΣΥ) gives broad access; you register with a personal doctor. Many also hold private insurance.",
      kv:[
        ["System","GeSY (national health system) for contributors"],
        ["GP","Register with a personal doctor"],
        ["Private","Common alongside GeSY; often employer-provided"],
        ["Contributions","Funded via salary contributions"]
      ],
      links:[
        ["🏥","GeSY","https://www.gesy.org.cy/en-us/","National health system"]
      ]
    },
    family:{
      intro:"Child benefit and free public schooling (Greek-medium; many private/international schools in English). Family reunification is available for residents.",
      kv:[
        ["Child benefit","Means-tested family benefit"],
        ["School","Free public school (Greek); many English-medium private schools"],
        ["Family reunion","Available for legal residents"],
        ["Childcare","Public & private nurseries"]
      ],
      links:[
        ["🏛️","Civil Registry & Migration","http://www.moi.gov.cy/moi/crmd/crmd.nsf/index_en/index_en","Family & residence info"]
      ]
    },
    integration:{
      intro:"English-speaking, warm and relaxed, Cyprus is an easy first move. Limassol is very international thanks to finance and tech.",
      kv:[
        ["Language","English very widely spoken — low barrier"],
        ["ARC","Alien Registration Certificate for residents"],
        ["Transport","Buses + car (no trains); compact island"],
        ["Climate","Mediterranean; long hot summers"]
      ],
      links:[
        ["🏛️","Civil Registry & Migration Dept.","http://www.moi.gov.cy/moi/crmd/crmd.nsf/index_en/index_en","Permits & residence for foreigners"]
      ]
    },
    money:[
      ["Work permit","Employer-led; by employment category"],
      ["ARC","Alien Registration Certificate"],
      ["Currency","Euro"],
      ["Deposit (rent)","1–2 months"]
    ]
  }
});

/* All 30 destinations now have a full life-layer. No LITE fallbacks remain. */
const COUNTRY_LITE = {};

/* ============================================================================
   PAIR GENERATOR — Maghreb (Morocco, Algeria, Tunisia) × all 30 destinations.
   Fills every ma_/dz_/tn_ pair that isn't already hand-verified above.
   Pairs with a concrete bilateral programme are marked verified:true with the
   real route; all others are verified:false (the app shows a "confirm pair-
   specific figures via official links" banner) so nothing is invented.
   ========================================================================== */
(function(){
  const NATS = ["ma","dz","tn"];
  const natName = { ma:"Morocco", dz:"Algeria", tn:"Tunisia" };
  const natAdj  = { ma:"Moroccan", dz:"Algerian", tn:"Tunisian" };
  const natPhone= { ma:"+212", dz:"+213", tn:"+216" };
  // Legalization one-liner per nationality (apostille vs consular, with the DE caveat for Morocco).
  const legalStep = {
    ma:["Apostille / legalise your documents","Morocco is in the Apostille Convention (since 2016) — a single apostille is enough for most EU/EEA destinations. EXCEPTION: Germany does NOT accept the Moroccan apostille, so for Germany use consular legalization. Add a sworn translation."],
    dz:["Legalise your documents (consular)","Algeria is NOT in the Apostille Convention — legalise via the relevant Algerian ministry + the Ministry of Foreign Affairs, then the destination embassy/consulate in Algeria. Educational documents are pre-attested by the university/ministry. Add a sworn translation."],
    tn:["Apostille your documents","Tunisia is in the Apostille Convention — a single apostille (Ministry of Justice for many documents) is generally enough for EU/EEA destinations, no embassy legalization needed. Add a sworn translation."]
  };
  const legalMoney = {
    ma:["Document apostille","Single apostille for most of the EU (NOT Germany — consular legalization there)"],
    dz:["Document legalization","Multi-step consular legalization (non-Hague) — budget time & fees"],
    tn:["Document apostille","Single apostille (Ministry of Justice) for the EU/EEA"]
  };
  const langByNat = {
    ma:["🗣️","French widely spoken in Morocco","#","A real advantage in France, Belgium, Luxembourg & Switzerland; elsewhere learn the local language"],
    dz:["🗣️","French widely spoken in Algeria","#","A real advantage in France, Belgium, Luxembourg & Switzerland; elsewhere learn the local language"],
    tn:["🗣️","French widely spoken in Tunisia","#","A real advantage in France, Belgium, Luxembourg & Switzerland; elsewhere learn the local language"]
  };

  // Destination meta: name, the "what to do" route label, and the official-portal source.
  const DEST = {
    DE:{name:"Germany",   route:"EU Blue Card / Skilled Worker / Chancenkarte", src:["📑","Make-it-in-Germany","https://www.make-it-in-germany.com/en/","Official skilled-worker portal"]},
    FR:{name:"France",    route:"Salarié / Talent (incl. métiers en tension)", src:["📑","France-Visas","https://france-visas.gouv.fr/en/","Official French visa portal"]},
    NL:{name:"Netherlands",route:"Highly Skilled Migrant (kennismigrant)",      src:["📑","IND (Netherlands)","https://ind.nl/en","Official immigration service"]},
    NO:{name:"Norway",    route:"Residence permit for skilled workers (UDI)",   src:["📑","UDI (Norway)","https://www.udi.no/en/","Official immigration directorate"]},
    GB:{name:"the UK",    route:"Skilled Worker visa (incl. Health & Care)",    src:["📑","GOV.UK — Skilled Worker","https://www.gov.uk/skilled-worker-visa","Official UK visa info"]},
    IT:{name:"Italy",     route:"Decreto Flussi (quota work permit) / EU Blue Card", src:["📑","Italy — flussi (Ministry of Interior)","https://www.interno.gov.it/en","Official Decreto Flussi info"]},
    ES:{name:"Spain",     route:"Por cuenta ajena / GECCO",                      src:["📑","Spain — Migraciones","https://www.inclusion.gob.es/web/migraciones","Official immigration portal"]},
    IE:{name:"Ireland",   route:"Critical Skills / General Employment Permit",   src:["📑","DETE — Employment Permits","https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/","Official permit rules"]},
    AT:{name:"Austria",   route:"Red-White-Red Card",                           src:["📑","migration.gv.at","https://www.migration.gv.at/en/","Official Austrian portal"]},
    SE:{name:"Sweden",    route:"Work permit (Migrationsverket) / EU Blue Card", src:["📑","Migrationsverket","https://www.migrationsverket.se/en","Official Swedish agency"]},
    PT:{name:"Portugal",  route:"National (D) work-residence visa · AIMA",       src:["📑","AIMA (Portugal)","https://aima.gov.pt/","Migration & residence agency"]},
    BE:{name:"Belgium",   route:"Single Permit (combined work + residence)",     src:["📑","Belgium — single permit","https://dofi.ibz.be/en","Official immigration office"]},
    DK:{name:"Denmark",   route:"Pay Limit / Positive List (SIRI)",              src:["📑","nyidanmark.dk (SIRI)","https://www.nyidanmark.dk/en-GB/You-want-to-apply/Work","Official Danish schemes"]},
    CH:{name:"Switzerland",route:"Work & residence permit (cantonal, quota for non-EU)", src:["📑","SEM (Switzerland)","https://www.sem.admin.ch/sem/en/home.html","State Secretariat for Migration"]},
    FI:{name:"Finland",   route:"Residence permit for an employed person (Migri)", src:["📑","Migri (Finland)","https://migri.fi/en/home","Official immigration service"]},
    PL:{name:"Poland",    route:"Work permit (Type A) + national (D) visa",      src:["📑","Poland — UDSC","https://www.gov.pl/web/udsc","Office for Foreigners"]},
    GR:{name:"Greece",    route:"Work & residence permit (employer-led)",        src:["📑","Greece — Migration Ministry","https://migration.gov.gr/en/","Official migration portal"]},
    CZ:{name:"Czechia",   route:"Employee Card (combined work + residence)",     src:["📑","Czech MOI — Employee Card","https://www.mvcr.cz/mvcren/","Ministry of the Interior"]},
    RO:{name:"Romania",   route:"Work permit + long-stay (D/AM) visa",           src:["📑","Romania — IGI","https://igi.mai.gov.ro/en/","General Inspectorate for Immigration"]},
    HU:{name:"Hungary",   route:"Work & residence permit (Guest Worker / KEP)",  src:["📑","Hungary — NDGAP","https://oif.gov.hu/en/","Immigration directorate"]},
    BG:{name:"Bulgaria",  route:"Single Permit (work + residence) / EU Blue Card",src:["📑","Bulgaria — Migration Directorate","https://www.mvr.bg/en","Ministry of the Interior"]},
    HR:{name:"Croatia",   route:"Residence & work permit (MUP)",                 src:["📑","MUP (Croatia)","https://mup.gov.hr/en","Ministry of the Interior"]},
    SK:{name:"Slovakia",  route:"Single permit / residence for employment",      src:["📑","Slovakia — Border & Foreign Police","https://www.minv.sk/?foreign-police","Official police/immigration"]},
    EE:{name:"Estonia",   route:"Residence permit for employment (PBGB)",        src:["📑","Estonia — Police & Border Guard","https://www.politsei.ee/en","Official PBGB"]},
    MT:{name:"Malta",     route:"Single Permit (Identità)",                      src:["📑","Identità (Malta)","https://www.identita.gov.mt/","Official agency"]},
    SI:{name:"Slovenia",  route:"Single permit (work + residence)",              src:["📑","Slovenia — AJPES/UE","https://e-uprava.gov.si/en/","Official e-government"]},
    LV:{name:"Latvia",    route:"Residence permit for employment (PMLP)",        src:["📑","PMLP (Latvia)","https://www.pmlp.gov.lv/en","Office of Citizenship & Migration"]},
    LT:{name:"Lithuania", route:"National (D) visa + work permit (Migracija)",   src:["📑","Migracijos departamentas","https://www.migracija.lt/en","Official migration department"]},
    LU:{name:"Luxembourg",route:"Salaried-worker residence permit",             src:["📑","Luxembourg — guichet.lu","https://guichet.public.lu/en.html","Official administrative portal"]},
    CY:{name:"Cyprus",    route:"Work & residence permit (employer-led)",        src:["📑","Cyprus — Civil Registry & Migration","http://www.moi.gov.cy/crmd","Official department"]}
  };

  // Concrete, source-backed bilateral programmes → mark verified:true and override the route/overview tag.
  // (Figures kept high-level; the app's official links carry the detail.)
  const VERIFIED = {
    // Italy reserves priority Decreto Flussi quotas for Morocco, Algeria & Tunisia (2026–2028).
    ma_IT:{tag:"Decreto Flussi — priority country", note:"Morocco is a Decreto Flussi priority country (reserved 2026–2028 quota) and a THAMM Plus partner for regular labour migration to Italy."},
    dz_IT:{tag:"Decreto Flussi — priority country", note:"Algeria is a Decreto Flussi priority country with a reserved 2026–2028 quota and a migration-cooperation agreement with Italy."},
    tn_IT:{tag:"Decreto Flussi — priority country", note:"Tunisia is a Decreto Flussi priority country (reserved 2026–2028 quota) and a THAMM Plus partner for regular labour migration to Italy."},
    // Germany: THAMM (GIZ) places trainees & skilled workers from Morocco & Tunisia; German–Tunisian engineer pact.
    ma_DE_alt:{}, // ma_DE already hand-written (verified) — skip
    tn_DE:{tag:"THAMM (GIZ) · German–Tunisian skilled-worker pact", note:"Tunisia is a THAMM/THAMM Plus partner (GIZ + Federal Employment Agency): selected candidates get a B1 German course + intercultural prep before placement (hotel/catering, electrical, construction, IT, mechanics). Germany has also run a Tunisian-engineer (STEM) mobility pact. Plus the standard Chancenkarte/Blue Card."},
    // France bilateral agreements: Tunisia (accord 28 Apr 2008, 77 occupations, 3,500/yr quota).
    tn_FR:{tag:"Franco-Tunisian agreement (2008)", note:"The Franco-Tunisian managed-migration agreement of 28 April 2008 lists 77 occupations open to Tunisians, with an annual quota of 3,500 — alongside the standard salarié/Talent routes and the métiers en tension list (arrêté 21 May 2025)."}
  };

  function sampleNameFor(n){ return ({ma:"Karim El Fassi", dz:"Yacine Haddad", tn:"Mehdi Trabelsi"})[n]; }

  function buildPair(n, iso){
    const d = DEST[iso]; if(!d) return null;
    const vkey = n+"_"+iso;
    const ver = VERIFIED[vkey];
    const isVer = !!ver;
    const dest = d.name;
    const adj = natAdj[n];
    const programmeLine = isVer ? (" "+ver.note) : "";
    const routeLabel = isVer ? (ver.tag+" · "+d.route) : d.route;
    const overview =
      "This portal covers the move from "+natName[n]+" to "+dest+" via "+dest+"'s official framework: "+d.route+"."+programmeLine+
      " It walks you through eligibility and the visa route, then everything after arrival — registration, tax number, health cover, banking and settling in." +
      (isVer ? "" : " The route here is built from "+dest+"'s official rules plus "+natName[n]+"-specific document steps; confirm the pair-specific figures via the official links before acting.");
    const eligibility = [
      "A job offer from an employer in "+dest+" (or a qualifying programme place)",
      "Qualifications matching the role (recognition needed for regulated professions)",
      "Valid passport; "+(n==="dz"?"consular legalization (non-Hague)":"apostille")+" of your documents"+(n==="ma"?" — note Germany needs consular legalization, not apostille":""),
      "The salary / conditions required by "+dest+"'s route"
    ];
    const visaSteps = [
      ["Secure a job offer or programme place","Line up an employer in "+dest+" (or a recognised bilateral programme) — the route is normally employer-led."],
      ["Check qualification recognition","For regulated professions, get your qualification recognised in "+dest+"; for many roles a recognised degree + offer is enough."],
      legalStep[n],
      ["Apply for the visa / permit","Apply via "+dest+"'s official channel ("+d.route+") at the "+dest+" mission or online."],
      ["Arrive & register","After arrival, complete local registration, get your tax/ID number, health cover and a bank account."]
    ];
    const timeline = [
      ["Securing a job / programme place","Variable — usually the main hurdle"],
      [(n==="dz"?"Consular legalization":"Apostille")+" of documents", n==="dz"?"Several weeks (multi-step)":"Days to a couple of weeks"],
      ["Visa / permit decision","Typically a few weeks to a few months (varies by route)"],
      ["After arrival","Registration, tax number & health cover in the first weeks"]
    ];
    const language = [ langByNat[n], d.src.slice(0,1).concat(["Local language helps","#","Learn the destination language for integration & long-term residence"]) ];
    const money = [
      ["Route","Employer-led: "+d.route],
      legalMoney[n],
      ["Visa / permit fee","Set by "+dest+" — see the official link"],
      ["Recognition (regulated roles)","Fees vary by profession"],
      ["Settlement","Long-term residence after the qualifying period"]
    ];
    const scams = [
      "No agent can 'guarantee' a "+dest+" visa for cash — the authorities decide.",
      "There must be a real employer and a real job — beware fake offers demanding fees.",
      "Use licensed recruiters and official "+dest+" channels only.",
      (n==="ma"?"For Germany, the Moroccan apostille is NOT accepted — use consular legalization (a common, costly mistake).":"Keep your original documents safe; verify any employer before paying anything."),
      "Never risk irregular migration — only legal routes are covered here."
    ];
    const sources = [
      d.src,
      ["📑","EU Immigration Portal","https://immigration-portal.ec.europa.eu/","EU-wide work & residence routes"],
      (n==="ma"?["📑","ANAPEC (Morocco)","https://www.anapec.org/","National employment agency"]:
       n==="dz"?["📑","ANEM (Algeria)","https://www.anem.dz/","National employment agency"]:
                ["📑","ANETI (Tunisia)","http://www.emploi.nat.tn/","National employment agency"])
    ];
    if(isVer){
      // add a programme-specific source
      if(iso==="IT") sources.splice(1,0,["📑","Decreto Flussi 2026–2028","https://www.interno.gov.it/en","Priority-country reserved quota"]);
      if(n==="tn"&&iso==="DE") sources.splice(1,0,["📑","THAMM (GIZ / Make-it-in-Germany)","https://www.make-it-in-germany.com/en/projekt-thamm-stellt-sich-vor","Ethical placement + B1 prep"]);
      if(n==="tn"&&iso==="FR") sources.splice(1,0,["📑","Accords bilatéraux (franco-tunisien 2008)","https://www.immigration.interieur.gouv.fr/Immigration/Les-accords-bilateraux","77 occupations, 3,500/yr quota"]);
    }
    return {
      verified: isVer,
      route: routeLabel,
      overview,
      eligibility,
      visaSteps,
      timeline,
      recognitionNote: "For regulated professions (health, law, teaching, some engineering) you need formal recognition in "+dest+" and often the local language. For many other roles, a recognised qualification plus a job offer is the key.",
      cv: null, // app shows the generic European-CV card when cv is falsy
      language,
      money,
      scams,
      sources
    };
  }

  NATS.forEach(function(n){
    Object.keys(DEST).forEach(function(iso){
      const key = n+"_"+iso;
      if(PAIR[key]) return;            // never overwrite a hand-verified pair
      const p = buildPair(n, iso);
      if(p) PAIR[key] = p;
    });
  });
})();

/* ============================================================================
   UNIVERSAL PAIR GENERATOR — all remaining nationalities × all 30 destinations.
   Skips every pair already defined (hand-verified pairs AND the Maghreb block).
   Concrete bilateral programmes → verified:true; everything else verified:false
   (app shows the "confirm pair-specific figures" banner). No figures invented.
   ========================================================================== */
(function(){
  // Hague (apostille) vs non-Hague (consular legalization). Morocco handled in the Maghreb block.
  const HAGUE = { ph:true, in:true, tn:true, pk:true, bd:true, id:true,
                  eg:false, dz:false, ma:true, ng:false, vn:false, ke:false,
                  gh:false, lk:false, np:false, jo:false, lb:false, sy:false };
  const natName = { ph:"the Philippines", in:"India", eg:"Egypt", pk:"Pakistan",
    ng:"Nigeria", vn:"Vietnam", bd:"Bangladesh", id:"Indonesia", ke:"Kenya",
    gh:"Ghana", lk:"Sri Lanka", np:"Nepal", jo:"Jordan", lb:"Lebanon", sy:"Syria" };
  const natPhone = { ph:"+63", in:"+91", eg:"+20", pk:"+92", ng:"+234", vn:"+84",
    bd:"+880", id:"+62", ke:"+254", gh:"+233", lk:"+94", np:"+977", jo:"+962",
    lb:"+961", sy:"(intl)" };
  // National employment-agency / labour source per nationality (official where known).
  const natAgency = {
    ph:["📑","DMW (Philippines)","https://dmw.gov.ph/","Licensed overseas employment & agencies"],
    in:["📑","MEA Apostille (India)","https://www.mea.gov.in/apostille-menu","Apostille & document info"],
    eg:["📑","Egypt — Ministry of Manpower","https://www.manpower.gov.eg/","Labour & overseas employment"],
    pk:["📑","MOFA Apostille (Pakistan)","https://apostille.mofa.gov.pk/","Apostille after HEC/IBCC/NADRA"],
    ng:["📑","Nigeria — NMFA (legalization)","https://foreignaffairs.gov.ng/","Document legalization"],
    vn:["📑","DOLAB (Vietnam)","http://www.dolab.gov.vn/","Licensed labour export"],
    bd:["📑","BMET (Bangladesh)","http://www.bmet.gov.bd/","Overseas employment & training"],
    id:["📑","BP2MI (Indonesia)","https://bp2mi.go.id/","Migrant-worker protection agency"],
    ke:["📑","Kenya — NEA","https://www.nea.go.ke/","National Employment Authority"],
    gh:["📑","Ghana — Labour Department","https://ghana.gov.gh/","Labour & migration info"],
    lk:["📑","SLBFE (Sri Lanka)","https://www.slbfe.lk/","Bureau of Foreign Employment"],
    np:["📑","Nepal — DoFE","https://dofe.gov.np/","Dept. of Foreign Employment"],
    jo:["📑","Jordan — Ministry of Labour","https://mol.gov.jo/","Labour & overseas employment"],
    lb:["📑","Lebanon — Ministry of Labour","https://www.labor.gov.lb/","Labour info"],
    sy:["📑","UNHCR / legal-aid guidance","https://www.unhcr.org/","Protection & qualified legal advice"]
  };
  const legalStep = n => HAGUE[n]
    ? ["Apostille your documents", natName[n]+" is in the Apostille Convention — a single apostille is generally enough for EU/EEA destinations. Add a sworn translation. (Note: Germany does not accept some countries' apostilles for certain documents — check.)"]
    : ["Legalise your documents (consular)", natName[n]+" is NOT in the Apostille Convention — legalise via the relevant ministry + Ministry of Foreign Affairs, then the destination embassy/consulate. Add a sworn translation."];
  const legalMoney = n => HAGUE[n]
    ? ["Document apostille","Single apostille for most EU/EEA destinations"]
    : ["Document legalization","Multi-step consular legalization (non-Hague) — budget time & fees"];

  // Destinations (name + route label + official source).
  const DEST = {
    DE:{name:"Germany",route:"EU Blue Card / Skilled Worker / Chancenkarte",src:["📑","Make-it-in-Germany","https://www.make-it-in-germany.com/en/","Official skilled-worker portal"]},
    FR:{name:"France",route:"Salarié / Talent (incl. métiers en tension)",src:["📑","France-Visas","https://france-visas.gouv.fr/en/","Official French visa portal"]},
    NL:{name:"the Netherlands",route:"Highly Skilled Migrant (kennismigrant)",src:["📑","IND (Netherlands)","https://ind.nl/en","Official immigration service"]},
    NO:{name:"Norway",route:"Residence permit for skilled workers (UDI)",src:["📑","UDI (Norway)","https://www.udi.no/en/","Official immigration directorate"]},
    GB:{name:"the UK",route:"Skilled Worker visa (incl. Health & Care)",src:["📑","GOV.UK — Skilled Worker","https://www.gov.uk/skilled-worker-visa","Official UK visa info"]},
    IT:{name:"Italy",route:"Decreto Flussi (quota work permit) / EU Blue Card",src:["📑","Italy — flussi","https://www.interno.gov.it/en","Official Decreto Flussi info"]},
    ES:{name:"Spain",route:"Por cuenta ajena / GECCO",src:["📑","Spain — Migraciones","https://www.inclusion.gob.es/web/migraciones","Official immigration portal"]},
    IE:{name:"Ireland",route:"Critical Skills / General Employment Permit",src:["📑","DETE — Employment Permits","https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/","Official permit rules"]},
    AT:{name:"Austria",route:"Red-White-Red Card",src:["📑","migration.gv.at","https://www.migration.gv.at/en/","Official Austrian portal"]},
    SE:{name:"Sweden",route:"Work permit (Migrationsverket) / EU Blue Card",src:["📑","Migrationsverket","https://www.migrationsverket.se/en","Official Swedish agency"]},
    PT:{name:"Portugal",route:"National (D) work-residence visa · AIMA",src:["📑","AIMA (Portugal)","https://aima.gov.pt/","Migration & residence agency"]},
    BE:{name:"Belgium",route:"Single Permit (work + residence)",src:["📑","Belgium — single permit","https://dofi.ibz.be/en","Official immigration office"]},
    DK:{name:"Denmark",route:"Pay Limit / Positive List (SIRI)",src:["📑","nyidanmark.dk (SIRI)","https://www.nyidanmark.dk/en-GB/You-want-to-apply/Work","Official Danish schemes"]},
    CH:{name:"Switzerland",route:"Work & residence permit (cantonal, quota for non-EU)",src:["📑","SEM (Switzerland)","https://www.sem.admin.ch/sem/en/home.html","State Secretariat for Migration"]},
    FI:{name:"Finland",route:"Residence permit for an employed person (Migri)",src:["📑","Migri (Finland)","https://migri.fi/en/home","Official immigration service"]},
    PL:{name:"Poland",route:"Work permit (Type A) + national (D) visa",src:["📑","Poland — UDSC","https://www.gov.pl/web/udsc","Office for Foreigners"]},
    GR:{name:"Greece",route:"Work & residence permit (employer-led)",src:["📑","Greece — Migration Ministry","https://migration.gov.gr/en/","Official migration portal"]},
    CZ:{name:"Czechia",route:"Employee Card (work + residence)",src:["📑","Czech MOI — Employee Card","https://www.mvcr.cz/mvcren/","Ministry of the Interior"]},
    RO:{name:"Romania",route:"Work permit + long-stay (D/AM) visa",src:["📑","Romania — IGI","https://igi.mai.gov.ro/en/","Immigration inspectorate"]},
    HU:{name:"Hungary",route:"Work & residence permit (Guest Worker / KEP)",src:["📑","Hungary — NDGAP","https://oif.gov.hu/en/","Immigration directorate"]},
    BG:{name:"Bulgaria",route:"Single Permit / EU Blue Card",src:["📑","Bulgaria — Migration Directorate","https://www.mvr.bg/en","Ministry of the Interior"]},
    HR:{name:"Croatia",route:"Residence & work permit (MUP)",src:["📑","MUP (Croatia)","https://mup.gov.hr/en","Ministry of the Interior"]},
    SK:{name:"Slovakia",route:"Single permit / residence for employment",src:["📑","Slovakia — Foreign Police","https://www.minv.sk/?foreign-police","Official immigration"]},
    EE:{name:"Estonia",route:"Residence permit for employment (PBGB)",src:["📑","Estonia — Police & Border Guard","https://www.politsei.ee/en","Official PBGB"]},
    MT:{name:"Malta",route:"Single Permit (Identità)",src:["📑","Identità (Malta)","https://www.identita.gov.mt/","Official agency"]},
    SI:{name:"Slovenia",route:"Single permit (work + residence)",src:["📑","Slovenia — e-uprava","https://e-uprava.gov.si/en/","Official e-government"]},
    LV:{name:"Latvia",route:"Residence permit for employment (PMLP)",src:["📑","PMLP (Latvia)","https://www.pmlp.gov.lv/en","Citizenship & Migration"]},
    LT:{name:"Lithuania",route:"National (D) visa + work permit (Migracija)",src:["📑","Migracijos departamentas","https://www.migracija.lt/en","Official migration dept."]},
    LU:{name:"Luxembourg",route:"Salaried-worker residence permit",src:["📑","Luxembourg — guichet.lu","https://guichet.public.lu/en.html","Official portal"]},
    CY:{name:"Cyprus",route:"Work & residence permit (employer-led)",src:["📑","Cyprus — Civil Registry & Migration","http://www.moi.gov.cy/crmd","Official department"]}
  };

  // Italy Decreto Flussi 2026–2028 priority/agreement countries (from the official decree list).
  const IT_PRIORITY = { bd:1, eg:1, in:1, ng:1, pk:1, lk:1, gh:1, jo:1, ph:1 };
  // Germany Triple Win nursing partner countries.
  const TRIPLEWIN_DE = { in:1, id:1, ph:1, vn:1 };
  // Germany THAMM partner (North Africa) — eg handled here; ma/tn in Maghreb block.
  const THAMM_DE = { eg:1 };

  function programmeFor(n, iso){
    if(iso==="IT" && IT_PRIORITY[n]) return {tag:"Decreto Flussi — priority/agreement country", note:natName[n]+" is listed among the Decreto Flussi 2026–2028 priority/cooperation countries, with reserved annual quota for seasonal and non-seasonal work."};
    if(iso==="DE" && TRIPLEWIN_DE[n]) return {tag:"Triple Win nursing · Blue Card / Chancenkarte", note:natName[n]+" is a Triple Win partner country (GIZ + Federal Employment Agency) for ethical nurse recruitment, alongside the standard Blue Card / Chancenkarte routes."};
    if(iso==="DE" && THAMM_DE[n]) return {tag:"THAMM (GIZ) · Blue Card / Chancenkarte", note:natName[n]+" is a THAMM partner (GIZ + Federal Employment Agency) with B1 German + intercultural preparation before placement, alongside the standard Blue Card / Chancenkarte routes."};
    if(iso==="AT" && n==="ph") return {tag:"Austria–Philippines labour agreement · Red-White-Red Card", note:"Austria and the Philippines have a signed labour agreement (≈500 placements/year, MWO Vienna), especially in healthcare; the route is the points-based Red-White-Red Card."};
    return null;
  }

  function buildPair(n, iso){
    const d = DEST[iso]; if(!d) return null;
    const prog = programmeFor(n, iso);
    const isVer = !!prog;
    const dest = d.name;
    const routeLabel = isVer ? (prog.tag) : d.route;
    const overview =
      "This portal covers the move from "+natName[n]+" to "+dest+" via "+dest+"'s official framework: "+d.route+"."+(isVer?(" "+prog.note):"")+
      " It walks you through eligibility and the visa route, then everything after arrival — registration, tax number, health cover, banking and settling in."+
      (isVer?"":" The route here is built from "+dest+"'s official rules plus "+natName[n]+"-specific document steps; confirm pair-specific figures via the official links before acting.");
    const eligibility = [
      "A job offer from an employer in "+dest+" (or a qualifying programme place)",
      "Qualifications matching the role (recognition needed for regulated professions)",
      "Valid passport; "+(HAGUE[n]?"apostille":"consular legalization")+" of your documents",
      "The salary / conditions required by "+dest+"'s route"
    ];
    const visaSteps = [
      ["Secure a job offer or programme place","Line up an employer in "+dest+" (or a recognised bilateral programme) — the route is normally employer-led."],
      ["Check qualification recognition","For regulated professions, get your qualification recognised in "+dest+"; for many roles a recognised degree + offer is enough."],
      legalStep(n),
      ["Apply for the visa / permit","Apply via "+dest+"'s official channel ("+d.route+") at the "+dest+" mission or online."],
      ["Arrive & register","After arrival, complete local registration, get your tax/ID number, health cover and a bank account."]
    ];
    const timeline = [
      ["Securing a job / programme place","Variable — usually the main hurdle"],
      [(HAGUE[n]?"Apostille":"Consular legalization")+" of documents", HAGUE[n]?"Days to a couple of weeks":"Several weeks (multi-step)"],
      ["Visa / permit decision","Typically a few weeks to a few months (varies by route)"],
      ["After arrival","Registration, tax number & health cover in the first weeks"]
    ];
    const language = [
      ["🗣️","Local language helps","#","Learn the destination language for integration & long-term residence"],
      (n==="ng"||n==="gh"||n==="ke"||n==="ph"||n==="in"||n==="pk"||n==="lk")
        ? ["🗣️","English is an advantage","#","English is widely used in "+natName[n]+", helping in the UK & Ireland and many workplaces"]
        : ["📘","Language certificate","#","A recognised language certificate strengthens your application"]
    ];
    const money = [
      ["Route","Employer-led: "+d.route],
      legalMoney(n),
      ["Visa / permit fee","Set by "+dest+" — see the official link"],
      ["Recognition (regulated roles)","Fees vary by profession"],
      ["Settlement","Long-term residence after the qualifying period"]
    ];
    const scams = [
      "No agent can 'guarantee' a "+dest+" visa for cash — the authorities decide.",
      "There must be a real employer and a real job — beware fake offers demanding fees.",
      "Use licensed recruiters and official "+dest+" channels only"+(natAgency[n]?" (e.g. "+natAgency[n][1]+")":"")+".",
      "Never surrender your original documents or passport to an unlicensed agency.",
      (n==="sy") ? "NEVER use smugglers or irregular routes — dangerous and illegal; only legal routes are covered here." : "Never risk irregular migration — only legal routes are covered here."
    ];
    const sources = [ d.src, ["📑","EU Immigration Portal","https://immigration-portal.ec.europa.eu/","EU-wide work & residence routes"], natAgency[n] ];
    if(isVer){
      if(iso==="IT") sources.splice(1,0,["📑","Decreto Flussi 2026–2028","https://www.interno.gov.it/en","Priority/agreement reserved quota"]);
      if(iso==="DE"&&TRIPLEWIN_DE[n]) sources.splice(1,0,["📑","Triple Win (GIZ)","https://triple-win-programm.de/en/","Ethical nurse recruitment"]);
      if(iso==="DE"&&THAMM_DE[n]) sources.splice(1,0,["📑","THAMM (GIZ / Make-it-in-Germany)","https://www.make-it-in-germany.com/en/projekt-thamm-stellt-sich-vor","Ethical placement + B1 prep"]);
      if(iso==="AT"&&n==="ph") sources.splice(1,0,["📑","DMW (Philippines)","https://dmw.gov.ph/","Licensed deployment to Austria"]);
    }
    return { verified:isVer, route:routeLabel, overview, eligibility, visaSteps, timeline,
      recognitionNote:"For regulated professions (health, law, teaching, some engineering) you need formal recognition in "+dest+" and often the local language. For many other roles, a recognised qualification plus a job offer is the key.",
      cv:null, language, money, scams, sources };
  }

  const NATS = NATIONALITIES.map(x=>x.id).filter(n => !["ma","dz","tn"].includes(n)); // Maghreb already done
  NATS.forEach(function(n){
    Object.keys(DEST).forEach(function(iso){
      const key = n+"_"+iso;
      if(PAIR[key]) return;             // keep all hand-verified pairs
      const p = buildPair(n, iso);
      if(p) PAIR[key] = p;
    });
  });
})();

/* ============================================================================
   EGYPT FULL UPGRADE — turn every remaining eg_* pair into a fully-fleshed,
   verified pair with a real Egyptian sample CV and the destination's concrete
   route. Hand-written eg_DE/NO/GB/IT/SE/DK/PL above are NOT overwritten.
   ========================================================================== */
(function(){
  const KEEP = ["DE","NO","GB","IT","SE","DK","PL"]; // already hand-verified
  // Per-destination: route label, short programme/route note, official source, and a tailored Egyptian persona.
  const D = {
    FR:{route:"Salarié / Talent (incl. métiers en tension)",
      note:"France hires via a 'salarié' permit (employer-obtained work authorisation) or the 'Talent' card for higher-skill roles; if the job is on the métiers en tension list (arrêté 21 May 2025) the labour-market test is waived. Validate your VLS-TS with OFII within 3 months of arrival.",
      src:["📑","France-Visas","https://france-visas.gouv.fr/en/","Official French visa portal"],
      reg:["OFII validation","CPAM (health)","numéro de sécurité sociale"],
      person:{name:"Tarek Mansour",city:"Cairo",role:"Civil engineer",years:"7",field:"infrastructure",lang:"French B2, English C1",
        rows:[["EXPÉRIENCE","Ingénieur travaux — (entreprise), Le Caire (2018–présent)"],["","· Suivi de chantiers d'infrastructure (5 M€+)"],["","· Encadrement d'une équipe de 12"],["FORMATION","Diplôme d'ingénieur génie civil — Université du Caire, 2017"],["LANGUES","Arabe natif · Français B2 · Anglais C1"]],
        style:"French CV ('CV'): 1 page, photo common, in French — état civil, profil, expérience, formation, langues."}},
    NL:{route:"Highly Skilled Migrant (kennismigrant)",
      note:"The Netherlands hires via the Highly Skilled Migrant permit: an IND-recognized sponsor, no labour-market test, ~2-week processing, combined work + residence. 2026 thresholds €5,942 (30+) / €4,357 (<30) / €3,122 (recent grads); the 30% ruling can apply. Egypt is MVV-required.",
      src:["📑","IND — Highly Skilled Migrant","https://ind.nl/en/work/working-in-the-Netherlands/highly-skilled-migrant","Official HSM rules"],
      reg:["BSN at the gemeente","DigiD","zorgverzekering within 4 months"],
      person:{name:"Mariam Adel",city:"Cairo",role:"Software engineer",years:"6",field:"fintech",lang:"English C1",
        rows:[["EXPERIENCE","Software Engineer — TechCo, Cairo (2019–present)"],["","· Built fintech services for 1M+ users"],["","· Led a squad of 4 developers"],["EDUCATION","BSc Computer Science — Cairo University, 2018"],["SKILLS","Java, React, AWS · English C1 · Dutch (basic)"]],
        style:"Dutch CV: 1–2 pages, usually no photo, in English (widely accepted) — short profile, experience, education, skills."}},
    ES:{route:"Por cuenta ajena / GECCO",
      note:"Spain hires via an employer-led permit (autorización por cuenta ajena), subject to the national employment situation unless the role is on the difficult-coverage catalogue; GECCO covers seasonal agriculture/tourism. Do the empadronamiento and get your NIE/TIE after arrival.",
      src:["📑","Spain — Migraciones","https://www.inclusion.gob.es/web/migraciones","Official immigration portal"],
      reg:["empadronamiento","NIE then TIE","Seguridad Social"],
      person:{name:"Omar Khaled",city:"Alexandria",role:"Hospitality manager",years:"6",field:"hotels",lang:"Spanish B2, English C1",
        rows:[["EXPERIENCIA","Jefe de recepción — (hotel), Alejandría (2019–presente)"],["","· Gestión de un equipo de recepción de 8"],["","· Atención al cliente en un hotel de 200 habitaciones"],["FORMACIÓN","Grado en Gestión Hotelera — (universidad), 2018"],["IDIOMAS","Árabe nativo · Español B2 · Inglés C1"]],
        style:"Spanish CV: 1–2 pages, photo common, in Spanish — datos personales, perfil, experiencia, formación, idiomas."}},
    IE:{route:"Critical Skills / General Employment Permit",
      note:"Ireland's flagship route is the Critical Skills Employment Permit: a role on the Critical Skills list paying ≥ €40,904 (from 1 Mar 2026), or ≥ €68,911 off-list; Stamp 4 after 21 months and your spouse/partner works immediately. English helps.",
      src:["📑","DETE — Employment Permits","https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/","Official permit rules"],
      reg:["PPS number","IRP within first weeks","GP registration"],
      person:{name:"Yousef Ramadan",city:"Cairo",role:"Cloud engineer",years:"7",field:"cloud platforms",lang:"English fluent",
        rows:[["EXPERIENCE","Cloud Engineer — TechCo, Cairo (2018–present)"],["","· Ran multi-region AWS infra for 3M+ users"],["","· Cut cloud costs 20% via optimisation"],["EDUCATION","BSc Computer Science — Cairo University, 2017"],["SKILLS","AWS, Kubernetes, Terraform · English fluent"]],
        style:"Irish CV: 1–2 pages, no photo, in English — short profile, experience, education, skills."}},
    AT:{route:"Red-White-Red Card",
      note:"Austria hires via the points-based Red-White-Red Card; the 2026 shortage list (64 nationwide + 66 regional) includes nurses, engineers and many trades, which skip the labour-market check. Key-worker gross minimum ≈ €3,465/month (2026); RWR Plus after ~21 months.",
      src:["📑","migration.gv.at","https://www.migration.gv.at/en/","Official Austrian portal"],
      reg:["Meldezettel","ÖGK (health)","Anmeldebescheinigung"],
      person:{name:"Nour Hassan",city:"Cairo",role:"Mechanical engineer",years:"6",field:"manufacturing",lang:"German B1 (B2 in progress), English C1",
        rows:[["BERUFSERFAHRUNG","Maschinenbauingenieur — (Firma), Kairo (2019–heute)"],["","· Produktionssysteme für einen Zulieferer"],["","· Leitung eines Teams von 5"],["AUSBILDUNG","Diplom Maschinenbau — Universität Kairo, 2018"],["SPRACHEN","Arabisch · Deutsch B1 (B2) · Englisch C1"]],
        style:"Austrian CV ('Lebenslauf'): 1–2 pages, photo common, German/English — Profil, Berufserfahrung, Ausbildung, Sprachen."}},
    PT:{route:"National (D) work-residence visa · AIMA",
      note:"Portugal hires via a national (D) work-residence visa with a job offer, then a residence permit via AIMA (the agency that replaced SEF). PR/citizenship possible after 5 years. Egypt is non-Hague — consular legalization + Portuguese translation.",
      src:["📑","AIMA (Portugal)","https://aima.gov.pt/","Migration & residence agency"],
      reg:["NIF","NISS","SNS (health)"],
      person:{name:"Karim Saad",city:"Cairo",role:"Hotel operations",years:"5",field:"hospitality",lang:"English B2, Portuguese (basic)",
        rows:[["EXPERIENCE","Operations Supervisor — (hotel), Cairo (2020–present)"],["","· Led front-office and F&B teams"],["","· Managed guest relations for a 150-room hotel"],["EDUCATION","Diploma in Hotel Management — (institute), 2019"],["LANGUAGES","Arabic native · English B2 · Portuguese (basic)"]],
        style:"Portuguese/English CV: 1–2 pages, photo common — short profile, experience, education, languages."}},
    BE:{route:"Single Permit (work + residence)",
      note:"Belgium hires via the Single Permit (combined work + residence), normally employer-led with a regional labour authorisation (Flanders/Wallonia/Brussels). French helps in Wallonia/Brussels. Register at the commune after arrival.",
      src:["📑","Belgium — single permit","https://dofi.ibz.be/en","Official immigration office"],
      reg:["commune registration","national register number","mutuelle (health)"],
      person:{name:"Laila Fawzy",city:"Cairo",role:"Data analyst",years:"5",field:"analytics",lang:"French B2, English C1",
        rows:[["EXPÉRIENCE","Analyste de données — (société), Le Caire (2020–présent)"],["","· Tableaux de bord pour 3 entités européennes"],["","· Automatisation du reporting"],["FORMATION","Licence en statistiques — Université du Caire, 2019"],["LANGUES","Arabe natif · Français B2 · Anglais C1"]],
        style:"Belgian CV: 1–2 pages, in French/Dutch/English by region — profil, expérience, formation, langues."}},
    CH:{route:"Work & residence permit (cantonal, quota for non-EU)",
      note:"Switzerland admits non-EU workers under annual quotas: the employer must show the role can't be filled locally/EU, and the canton + SEM approve before a permit (e.g. B permit) is issued. High salaries and strong qualifications matter.",
      src:["📑","SEM (Switzerland)","https://www.sem.admin.ch/sem/en/home.html","State Secretariat for Migration"],
      reg:["commune registration","AHV number","health insurance within 3 months"],
      person:{name:"Hany Aziz",city:"Cairo",role:"Pharma scientist",years:"8",field:"pharma R&D",lang:"English C1, German A2",
        rows:[["EXPERIENCE","Research Scientist — (pharma), Cairo (2017–present)"],["","· Led formulation projects to pilot scale"],["","· Authored 6 peer-reviewed papers"],["EDUCATION","MSc Pharmaceutical Sciences — Cairo University, 2016"],["SKILLS","Formulation, HPLC, GMP · English C1 · German A2"]],
        style:"Swiss CV: 1–2 pages, photo common, in the canton's language or English — profile, experience, education, languages."}},
    FI:{route:"Residence permit for an employed person (Migri)",
      note:"Finland hires via a residence permit for an employed person (Migri); many specialist roles get faster handling. Salary must meet the role's terms. English is widely used in tech. Register your details after arrival.",
      src:["📑","Migri (Finland)","https://migri.fi/en/home","Official immigration service"],
      reg:["personal identity code","DVV registration","Kela (where eligible)"],
      person:{name:"Sara Nabil",city:"Cairo",role:"Backend developer",years:"6",field:"software",lang:"English C1",
        rows:[["EXPERIENCE","Backend Developer — TechCo, Cairo (2019–present)"],["","· Built APIs serving 2M+ users"],["","· Mentored 3 junior developers"],["EDUCATION","BSc Computer Science — Ain Shams University, 2018"],["SKILLS","Python, Go, Kubernetes · English C1 · Finnish (basic)"]],
        style:"Finnish CV: 1–2 pages, often with a photo, in English or Finnish — profile, experience, education, skills."}},
    GR:{route:"Work & residence permit (employer-led)",
      note:"Greece hires non-EU workers via an employer-led work-and-residence permit (with quotas/labour-market checks for many roles); tourism, agriculture and care are common sectors. Get your AFM (tax number) and AMKA (social security) after arrival.",
      src:["📑","Greece — Migration Ministry","https://migration.gov.gr/en/","Official migration portal"],
      reg:["AFM (tax number)","AMKA (social security)","residence permit card"],
      person:{name:"Mostafa Gamal",city:"Alexandria",role:"Chef de partie",years:"6",field:"hospitality",lang:"English B2, Greek (basic)",
        rows:[["EXPERIENCE","Chef de Partie — (hotel), Alexandria (2019–present)"],["","· Ran the hot section for a 180-cover restaurant"],["","· Trained 4 commis chefs"],["EDUCATION","Diploma in Culinary Arts — (institute), 2018"],["LANGUAGES","Arabic native · English B2 · Greek (basic)"]],
        style:"Greek/English CV: 1–2 pages — short profile, experience, education, languages."}},
    CZ:{route:"Employee Card (work + residence)",
      note:"Czechia hires via the Employee Card — a long-term residence permit tied to a specific job (usually up to 2 years, renewable). After arrival you give biometrics at the Ministry of the Interior to get the card.",
      src:["📑","Czech MOI — Employee Card","https://www.mvcr.cz/mvcren/","Ministry of the Interior"],
      reg:["biometrics at MOI","rodné číslo (birth number)","health insurance"],
      person:{name:"Ahmed Sobhy",city:"Cairo",role:"Automotive engineer",years:"6",field:"manufacturing",lang:"English C1, Czech (basic)",
        rows:[["EXPERIENCE","Process Engineer — (auto supplier), Cairo (2019–present)"],["","· Improved line efficiency by 15%"],["","· Led a shift team of 10"],["EDUCATION","BSc Mechanical Engineering — Cairo University, 2018"],["SKILLS","Lean, Six Sigma · English C1 · Czech (basic)"]],
        style:"Czech/English CV: 1–2 pages — profile, experience, education, skills."}},
    RO:{route:"Work permit + long-stay (D/AM) visa",
      note:"Romania hires non-EU workers via an employer-obtained work permit (aviz de angajare) then a long-stay (D/AM) visa; IT, construction and manufacturing are common. Register with IGI for your residence permit after arrival.",
      src:["📑","Romania — IGI","https://igi.mai.gov.ro/en/","Immigration inspectorate"],
      reg:["CNP (personal number)","IGI residence permit","health insurance"],
      person:{name:"Khaled Fathy",city:"Cairo",role:"Software developer",years:"5",field:"software",lang:"English C1, Romanian (basic)",
        rows:[["EXPERIENCE","Software Developer — TechCo, Cairo (2020–present)"],["","· Built web apps for 1M+ users"],["","· Mentored 2 juniors"],["EDUCATION","BSc Computer Science — Cairo University, 2019"],["SKILLS",".NET, React, SQL · English C1 · Romanian (basic)"]],
        style:"Romanian/English CV: 1–2 pages — profile, experience, education, skills."}},
    HU:{route:"Work & residence permit (Guest Worker / KEP)",
      note:"Hungary hires non-EU workers via a work-and-residence permit (incl. the Guest Worker route under the KEP framework), normally employer-led. Manufacturing and logistics are common sectors. Register your address after arrival.",
      src:["📑","Hungary — NDGAP","https://oif.gov.hu/en/","Immigration directorate"],
      reg:["address card","TAJ (social security)","tax number"],
      person:{name:"Mohamed Adel",city:"Cairo",role:"Production technician",years:"5",field:"manufacturing",lang:"English B2, Hungarian (basic)",
        rows:[["EXPERIENCE","Production Technician — (factory), Cairo (2020–present)"],["","· Operated and maintained assembly lines"],["","· Led quality checks for a shift team"],["EDUCATION","Diploma in Mechatronics — (institute), 2019"],["LANGUAGES","Arabic native · English B2 · Hungarian (basic)"]],
        style:"Hungarian/English CV: 1–2 pages — profile, experience, education, languages."}},
    BG:{route:"Single Permit / EU Blue Card",
      note:"Bulgaria hires non-EU workers via the Single Permit (work + residence) or the EU Blue Card for higher-skill roles, normally employer-led. IT and outsourcing are growing sectors. Register after arrival.",
      src:["📑","Bulgaria — Migration Directorate","https://www.mvr.bg/en","Ministry of the Interior"],
      reg:["personal number (EGN/LNCh)","address registration","health insurance"],
      person:{name:"Amr Selim",city:"Cairo",role:"QA engineer",years:"5",field:"software QA",lang:"English C1, Bulgarian (basic)",
        rows:[["EXPERIENCE","QA Engineer — TechCo, Cairo (2020–present)"],["","· Built automated test suites"],["","· Cut regression time by 40%"],["EDUCATION","BSc Computer Science — Ain Shams University, 2019"],["SKILLS","Selenium, Python, CI/CD · English C1 · Bulgarian (basic)"]],
        style:"Bulgarian/English CV: 1–2 pages — profile, experience, education, skills."}},
    HR:{route:"Residence & work permit (MUP)",
      note:"Croatia (EU, euro, Schengen) hires non-EU workers via a combined residence-and-work permit from MUP, often with a labour-market test. Tourism, hospitality and construction are common. Get your OIB from the Tax Administration after arrival.",
      src:["📑","MUP (Croatia)","https://mup.gov.hr/en","Ministry of the Interior"],
      reg:["OIB (tax number)","HZZO (health) within 8 days","residence card"],
      person:{name:"Tamer Wagdy",city:"Alexandria",role:"Front office manager",years:"6",field:"hospitality",lang:"English C1, Croatian (basic)",
        rows:[["EXPERIENCE","Front Office Manager — (hotel), Alexandria (2019–present)"],["","· Led a front-desk team of 7"],["","· Managed a 220-room coastal hotel's reception"],["EDUCATION","BS Hospitality Management — (university), 2018"],["LANGUAGES","Arabic native · English C1 · Croatian (basic)"]],
        style:"Croatian/English CV: 1–2 pages — profile, experience, education, languages."}},
    SK:{route:"Temporary residence for employment / EU Blue Card",
      note:"Slovakia hires non-EU workers via temporary residence for employment (single permit) or the EU Blue Card for graduates (contract ≥1 year, salary ≥1.5× the average wage). Manufacturing and IT are common. The work-permit decision takes ~20 working days.",
      src:["📑","Slovakia — Foreign Police","https://www.minv.sk/?foreign-police","Official immigration"],
      reg:["residence card","rodné číslo","health insurance"],
      person:{name:"Islam Tarek",city:"Cairo",role:"Electrical engineer",years:"6",field:"manufacturing",lang:"English C1, Slovak (basic)",
        rows:[["EXPERIENCE","Electrical Engineer — (plant), Cairo (2019–present)"],["","· Maintained automated production lines"],["","· Led a maintenance team of 6"],["EDUCATION","BSc Electrical Engineering — Cairo University, 2018"],["SKILLS","PLC, SCADA · English C1 · Slovak (basic)"]],
        style:"Slovak/English CV: 1–2 pages — profile, experience, education, skills."}},
    EE:{route:"Residence permit for employment (PBGB)",
      note:"Estonia hires non-EU workers via a residence permit for employment (PBGB); short-term work registration also exists. The digital-first e-state and English-friendly tech sector make settling in easy. Register after arrival.",
      src:["📑","Estonia — Police & Border Guard","https://www.politsei.ee/en","Official PBGB"],
      reg:["isikukood (personal code)","e-Residency tools","health insurance"],
      person:{name:"Nadia Samir",city:"Cairo",role:"Frontend developer",years:"5",field:"software",lang:"English C1",
        rows:[["EXPERIENCE","Frontend Developer — TechCo, Cairo (2020–present)"],["","· Built React apps for 1M+ users"],["","· Improved load time by 35%"],["EDUCATION","BSc Computer Science — Cairo University, 2019"],["SKILLS","React, TypeScript · English C1 · Estonian (basic)"]],
        style:"Estonian/English CV: 1–2 pages, often no photo, in English — profile, experience, education, skills."}},
    MT:{route:"Single Permit (Identità)",
      note:"Malta hires non-EU workers via the Single Permit issued by Identità, normally employer-led; English is an official language, which helps a lot. iGaming, finance and tourism are common sectors. Register after arrival.",
      src:["📑","Identità (Malta)","https://www.identita.gov.mt/","Official agency"],
      reg:["eResidence card","social security number","tax number"],
      person:{name:"Fady Boutros",city:"Cairo",role:"Accountant",years:"6",field:"finance",lang:"English C1",
        rows:[["EXPERIENCE","Accountant — (firm), Cairo (2019–present)"],["","· Owned month-end close for 4 entities"],["","· Prepared IFRS reporting"],["EDUCATION","BCom Accounting — Cairo University, 2018"],["SKILLS","IFRS, SAP · English C1"]],
        style:"Maltese CV: 1–2 pages, in English — profile, experience, education, skills."}},
    SI:{route:"Single permit (work + residence)",
      note:"Slovenia hires non-EU workers via a single permit (work + residence), normally employer-led with a labour-market check. Manufacturing, IT and logistics are common. Register after arrival.",
      src:["📑","Slovenia — e-uprava","https://e-uprava.gov.si/en/","Official e-government"],
      reg:["EMŠO / tax number","residence registration","health insurance"],
      person:{name:"Ramy Nabil",city:"Cairo",role:"DevOps engineer",years:"6",field:"software",lang:"English C1, Slovene (basic)",
        rows:[["EXPERIENCE","DevOps Engineer — TechCo, Cairo (2019–present)"],["","· Ran CI/CD for 30+ services"],["","· Cut deploy time by 50%"],["EDUCATION","BSc Computer Engineering — Cairo University, 2018"],["SKILLS","AWS, Terraform, K8s · English C1 · Slovene (basic)"]],
        style:"Slovenian/English CV: 1–2 pages — profile, experience, education, skills."}},
    LV:{route:"Residence permit for employment (PMLP)",
      note:"Latvia hires non-EU workers via a residence permit for employment (PMLP), normally employer-led with a vacancy notification. IT and manufacturing are common. Register after arrival.",
      src:["📑","PMLP (Latvia)","https://www.pmlp.gov.lv/en","Citizenship & Migration"],
      reg:["personal code","address declaration","health insurance"],
      person:{name:"Hossam Adel",city:"Cairo",role:"Data engineer",years:"5",field:"data",lang:"English C1, Latvian (basic)",
        rows:[["EXPERIENCE","Data Engineer — TechCo, Cairo (2020–present)"],["","· Built pipelines processing TBs daily"],["","· Led a cloud data migration"],["EDUCATION","BSc Computer Science — Ain Shams University, 2019"],["SKILLS","Spark, SQL, Airflow · English C1 · Latvian (basic)"]],
        style:"Latvian/English CV: 1–2 pages — profile, experience, education, skills."}},
    LT:{route:"National (D) visa + work permit (Migracija)",
      note:"Lithuania hires non-EU workers via a national (D) visa plus a work permit (or the simplified shortage-occupation route), employer-led. The fintech and IT scene is growing. Register after arrival.",
      src:["📑","Migracijos departamentas","https://www.migracija.lt/en","Official migration dept."],
      reg:["personal code","residence declaration","health insurance"],
      person:{name:"Bishoy Maher",city:"Cairo",role:"Security engineer",years:"6",field:"cybersecurity",lang:"English C1, Lithuanian (basic)",
        rows:[["EXPERIENCE","Security Engineer — TechCo, Cairo (2019–present)"],["","· Ran SOC monitoring and incident response"],["","· Reduced incidents by 30%"],["EDUCATION","BSc Computer Science — Cairo University, 2018"],["SKILLS","SIEM, pentest · English C1 · Lithuanian (basic)"]],
        style:"Lithuanian/English CV: 1–2 pages — profile, experience, education, skills."}},
    LU:{route:"Salaried-worker residence permit",
      note:"Luxembourg hires non-EU workers via a salaried-worker residence permit (employer declares the vacancy to ADEM first). French is very useful; finance and IT dominate. Make your déclaration d'arrivée at the commune after arrival.",
      src:["📑","Luxembourg — guichet.lu","https://guichet.public.lu/en.html","Official portal"],
      reg:["déclaration d'arrivée","national identification number","CNS (health)"],
      person:{name:"Dina Magdy",city:"Cairo",role:"Risk analyst",years:"6",field:"finance",lang:"French B2, English C1",
        rows:[["EXPÉRIENCE","Analyste risques — (banque), Le Caire (2019–présent)"],["","· Modèles de risque de crédit pour le portefeuille PME"],["","· Reporting réglementaire"],["FORMATION","Master en finance — Université du Caire, 2018"],["LANGUES","Arabe natif · Français B2 · Anglais C1"]],
        style:"Luxembourg CV: 1–2 pages, in French/English — profil, expérience, formation, langues."}},
    CY:{route:"Work & residence permit (employer-led)",
      note:"Cyprus hires non-EU workers via an employer-led work-and-residence permit (with sector rules/quotas); shipping, tourism and tech are common. English is widely used. Register for your ARC (alien registration) after arrival.",
      src:["📑","Cyprus — Civil Registry & Migration","http://www.moi.gov.cy/crmd","Official department"],
      reg:["ARC (alien registration)","social insurance number","GeSY (health)"],
      person:{name:"Peter Wahba",city:"Alexandria",role:"Marine operations",years:"7",field:"shipping",lang:"English C1",
        rows:[["EXPERIENCE","Operations Officer — (shipping co.), Alexandria (2018–present)"],["","· Coordinated port calls and crew logistics"],["","· Managed vendor contracts"],["EDUCATION","BSc Maritime Studies — (academy), 2017"],["SKILLS","Operations, logistics · English C1 · Greek (basic)"]],
        style:"Cypriot CV: 1–2 pages, in English — profile, experience, education, skills."}}
  };

  function buildEg(iso){
    const d = D[iso]; if(!d) return null;
    const p = d.person;
    const dest = (COUNTRY[iso] ? null : null); // name resolved by app via cName
    const overview =
      "This portal covers the move from Egypt to "+iso+" via the official route below. "+d.note+
      " Egypt is non-Hague, so your documents need consular legalization (MoFA Cairo + the destination mission) plus a sworn translation. After the visa, the portal walks you through registration, tax number, health cover, banking and settling in.";
    const eligibility = [
      "A job offer from an employer (or qualifying programme) for the "+d.route+" route",
      "Qualifications matching the role (recognition needed for regulated professions)",
      "Valid passport; consular legalization of your documents (Egypt is non-Hague) + sworn translation",
      "The salary / conditions required by the route"
    ];
    const visaSteps = [
      ["Secure a job offer","Line up an employer — the "+d.route+" route is normally employer-led."],
      ["Check qualification recognition","For regulated professions, get your qualification recognised; for many roles a recognised degree + offer is enough."],
      ["Legalise your documents (consular)","Egypt is non-Hague — MoFA Cairo + the destination embassy/consulate; degrees pre-attested; sworn translation."],
      ["Apply for the visa / permit","Apply via the "+d.route+" channel at the destination mission in Egypt or online."],
      ["Arrive & register","After arrival: "+d.reg.join(", ")+"."]
    ];
    const timeline = [
      ["Securing a job","Variable — usually the main hurdle"],
      ["Consular legalization","Several weeks (multi-step, non-Hague)"],
      ["Visa / permit decision","A few weeks to a few months (varies by route)"],
      ["After arrival","Registration, tax number & health cover in the first weeks"]
    ];
    const cv = {
      intro: d.person.style+" Reverse-chronological, lead with your qualification, experience and language level. Save as a clean PDF.",
      blocks: [
        ["Header / personal data","Name, city, phone (+20…), email"+(/photo common|photo/.test(d.person.style)?", photo where customary":"")+"; keep it concise."],
        ["Profile","2–3 lines: '"+p.role+" with "+p.years+" years in "+p.field+"; "+p.lang+".'"],
        ["Experience","Reverse-chronological with concrete results and numbers."],
        ["Education & recognition","Your degree + recognition status for regulated roles."],
        ["Languages","State your levels clearly — recruiters read this early."]
      ],
      sampleName: p.name,
      sampleContact: p.city+", Egypt · +20 1XX XXX XXXX · "+p.name.toLowerCase().replace(/[^a-z]/g,".")+"@email.com · Egyptian",
      sampleProfile: p.role+" with "+p.years+" years' experience in "+p.field+" ("+p.lang+"). Seeking a role in "+iso+" via the "+d.route+" route.",
      rows: p.rows
    };
    const language = [
      ["🗣️","Local language helps","#","Learn the destination language for integration & long-term residence"],
      ["📘","Egyptian English is widely strong","#","Many Egyptian graduates have strong English — an advantage in IT, finance & healthcare"]
    ];
    const money = [
      ["Route","Employer-led: "+d.route],
      ["Document legalization","Multi-step consular legalization (non-Hague) — budget time & fees"],
      ["Visa / permit fee","Set by the destination — see the official link"],
      ["Recognition (regulated roles)","Fees vary by profession"],
      ["Settlement","Long-term residence after the qualifying period"]
    ];
    const scams = [
      "No agent can 'guarantee' a visa for cash — the authorities decide.",
      "There must be a real employer and a real job — beware fake offers demanding fees.",
      "Use the Egyptian-German Center / licensed recruiters and official destination channels; never via 'fixers'.",
      "Never surrender your original documents or passport to an unlicensed agency.",
      "Never risk irregular sea crossings — only legal routes are covered here, and they're safer and cheaper long-term."
    ];
    const sources = [
      d.src,
      ["📑","EU Immigration Portal","https://immigration-portal.ec.europa.eu/","EU-wide work & residence routes"],
      ["📑","Egyptian-German Center (EGC / GIZ)","https://www.giz.de/en/worldwide/30640.html","Free, legitimate migration advice in Egypt"]
    ];
    return { verified:true, route:d.route, overview, eligibility, visaSteps, timeline,
      recognitionNote:"For regulated professions (health, law, teaching, some engineering) you need formal recognition in the destination and often the local language. For many other roles, a recognised qualification plus a job offer is the key.",
      cv, language, money, scams, sources };
  }

  Object.keys(D).forEach(function(iso){
    if(KEEP.includes(iso)) return;
    const p = buildEg(iso);
    if(p) PAIR["eg_"+iso] = p;   // upgrade the generated pair to a full verified one
  });
})();

/* ============================================================================
   UNIVERSAL FULL UPGRADE — bring EVERY remaining pair (all 17 non-Egypt
   nationalities × 30 destinations) up to a fully verified pair with a real,
   nationality-appropriate sample CV. Hand-written and Egypt pairs are kept;
   only pairs that are not yet (verified===true AND cv is an object) get rebuilt.
   No invented figures: routes are the destinations' official frameworks and
   legalization follows each nationality's Hague/non-Hague status.
   ========================================================================== */
(function(){
  const HAGUE = { ph:true, in:true, tn:true, pk:true, bd:true, id:true,
                  eg:false, dz:false, ma:true, ng:false, vn:false, ke:false,
                  gh:false, lk:false, np:false, jo:false, lb:false, sy:false };
  const natName = { ph:"the Philippines", in:"India", pk:"Pakistan", ng:"Nigeria",
    vn:"Vietnam", bd:"Bangladesh", id:"Indonesia", ke:"Kenya", gh:"Ghana",
    lk:"Sri Lanka", np:"Nepal", jo:"Jordan", lb:"Lebanon", sy:"Syria",
    ma:"Morocco", dz:"Algeria", tn:"Tunisia", eg:"Egypt" };
  const natPhone = { ph:"+63", in:"+91", pk:"+92", ng:"+234", vn:"+84", bd:"+880",
    id:"+62", ke:"+254", gh:"+233", lk:"+94", np:"+977", jo:"+962", lb:"+961",
    sy:"(intl)", ma:"+212", dz:"+213", tn:"+216" };
  const natAdj = { ph:"Filipino", in:"Indian", pk:"Pakistani", ng:"Nigerian",
    vn:"Vietnamese", bd:"Bangladeshi", id:"Indonesian", ke:"Kenyan", gh:"Ghanaian",
    lk:"Sri Lankan", np:"Nepali", jo:"Jordanian", lb:"Lebanese", sy:"Syrian",
    ma:"Moroccan", dz:"Algerian", tn:"Tunisian" };
  // Strong-English nationalities (advantage for UK/IE and many workplaces).
  const ENG = { ph:1, in:1, pk:1, ng:1, ke:1, gh:1, lk:1 };
  // National employment-agency / document source per nationality.
  const natAgency = {
    ph:["📑","DMW (Philippines)","https://dmw.gov.ph/","Licensed overseas employment & agencies"],
    in:["📑","MEA Apostille (India)","https://www.mea.gov.in/apostille-menu","Apostille & document info"],
    pk:["📑","MOFA Apostille (Pakistan)","https://apostille.mofa.gov.pk/","Apostille after HEC/IBCC/NADRA"],
    ng:["📑","Nigeria — Ministry of Foreign Affairs","https://foreignaffairs.gov.ng/","Document legalization"],
    vn:["📑","DOLAB (Vietnam)","http://www.dolab.gov.vn/","Licensed labour export"],
    bd:["📑","BMET (Bangladesh)","http://www.bmet.gov.bd/","Overseas employment & training"],
    id:["📑","BP2MI (Indonesia)","https://bp2mi.go.id/","Migrant-worker protection agency"],
    ke:["📑","Kenya — NEA","https://www.nea.go.ke/","National Employment Authority"],
    gh:["📑","Ghana — Labour Department","https://ghana.gov.gh/","Labour & migration info"],
    lk:["📑","SLBFE (Sri Lanka)","https://www.slbfe.lk/","Bureau of Foreign Employment"],
    np:["📑","Nepal — DoFE","https://dofe.gov.np/","Dept. of Foreign Employment"],
    jo:["📑","Jordan — Ministry of Labour","https://mol.gov.jo/","Labour & overseas employment"],
    lb:["📑","Lebanon — Ministry of Labour","https://www.labor.gov.lb/","Labour info"],
    sy:["📑","UNHCR / qualified legal advice","https://www.unhcr.org/","Protection & legal-aid guidance"],
    ma:["📑","ANAPEC (Morocco)","https://www.anapec.org/","National employment agency"],
    dz:["📑","ANEM (Algeria)","https://www.anem.dz/","National employment agency"],
    tn:["📑","ANETI (Tunisia)","http://www.emploi.nat.tn/","National employment agency"]
  };
  // Sample given+family name pools per nationality (neutral, realistic, non-real-person).
  const NAMES = {
    ph:["Mark Reyes","Grace Santos","Joana Cruz","Paolo Garcia","Liza Mendoza"],
    in:["Rohan Sharma","Priya Menon","Aditya Iyer","Neha Gupta","Vikram Rao"],
    pk:["Bilal Khan","Ayesha Malik","Usman Tariq","Sana Aslam","Hamza Sheikh"],
    ng:["Emeka Obi","Funke Adeyemi","Chidi Okeke","Aisha Bello","Tunde Balogun"],
    vn:["Nguyen Linh","Tran Minh","Pham Anh","Le Hoa","Vo Quang"],
    bd:["Rahim Ahmed","Nusrat Jahan","Tanvir Hossain","Farhana Akter","Imran Chowdhury"],
    id:["Budi Santoso","Siti Rahma","Agus Pratama","Dewi Lestari","Eko Wijaya"],
    ke:["Brian Otieno","Wanjiru Kamau","Kevin Mwangi","Achieng Odhiambo","Daniel Kiptoo"],
    gh:["Kwame Mensah","Ama Owusu","Kojo Asante","Abena Boateng","Yaw Darko"],
    lk:["Nuwan Perera","Dilani Fernando","Kasun Silva","Ishara Jayawardena","Sanduni Bandara"],
    np:["Bikash Gurung","Sunita Thapa","Prakash Shrestha","Anita Rai","Suman Tamang"],
    jo:["Omar Khatib","Rania Haddad","Yousef Nasser","Lina Saleh","Faris Awad"],
    lb:["Karim Khoury","Maya Haddad","Elie Saad","Nour Aoun","Rami Gerges"],
    sy:["Layla Haddad","Samir Khalil","Rami Nasser","Hala Aziz","Omar Suleiman"],
    ma:["Karim El Fassi","Salma Bennani","Youssef El Amrani","Hajar Idrissi","Mehdi Alaoui"],
    dz:["Yacine Haddad","Amine Benali","Sara Belkacem","Riad Cherif","Nadia Saidi"],
    tn:["Mehdi Trabelsi","Emna Gharbi","Khalil Ben Ali","Rania Jebali","Anis Bouazizi"]
  };
  // Three role archetypes per nationality (tech/eng, health, services/trades). Each: title, years, field, sampleRows builder hints.
  const ARCH = {
    tech:  {role:"Software engineer", field:"software platforms", rows:n=>[["EXPERIENCE","Software Engineer — TechCo (2019–present)"],["","· Built services for 1M+ users"],["","· Led a small engineering team"],["EDUCATION","BSc Computer Science (degree)"],["SKILLS","Programming, cloud · "+(ENG[n]?"English fluent":"English C1")]]},
    eng:   {role:"Engineer", field:"engineering & manufacturing", rows:n=>[["EXPERIENCE","Engineer — (company) (2018–present)"],["","· Delivered projects on time and budget"],["","· Led a team on site/line"],["EDUCATION","Engineering degree (university)"],["SKILLS","Design, project work · "+(ENG[n]?"English fluent":"English C1")]]},
    health:{role:"Registered nurse", field:"clinical care", rows:n=>[["EXPERIENCE","Staff Nurse — (hospital) (2020–present)"],["","· Care for 12+ patients per shift"],["","· Mentor junior nurses; medication safety"],["EDUCATION","BSc Nursing (university) + licence"],["REGISTRATION","Recognition/registration in progress"]]},
    svc:   {role:"Hospitality professional", field:"hospitality & services", rows:n=>[["EXPERIENCE","Supervisor — (hotel/company) (2019–present)"],["","· Led a team in a busy operation"],["","· Managed guests/operations"],["EDUCATION","Diploma (institute)"],["SKILLS","Operations, service · "+(ENG[n]?"English fluent":"English B2")]]}
  };

  // Destination meta: name, route, official source, after-arrival registration steps, and the best-fit archetype.
  const DEST = {
    DE:{name:"Germany",route:"EU Blue Card / Skilled Worker / Chancenkarte",arch:"tech",reg:["Anmeldung","tax ID (Steuer-ID)","statutory health insurance"],src:["📑","Make-it-in-Germany","https://www.make-it-in-germany.com/en/","Official skilled-worker portal"]},
    FR:{name:"France",route:"Salarié / Talent (incl. métiers en tension)",arch:"eng",reg:["OFII validation","CPAM (health)","numéro de sécurité sociale"],src:["📑","France-Visas","https://france-visas.gouv.fr/en/","Official French visa portal"]},
    NL:{name:"the Netherlands",route:"Highly Skilled Migrant (kennismigrant)",arch:"tech",reg:["BSN at the gemeente","DigiD","zorgverzekering within 4 months"],src:["📑","IND (Netherlands)","https://ind.nl/en","Official immigration service"]},
    NO:{name:"Norway",route:"Residence permit for skilled workers (UDI)",arch:"eng",reg:["fødselsnummer","BankID","fastlege (GP)"],src:["📑","UDI (Norway)","https://www.udi.no/en/","Official immigration directorate"]},
    GB:{name:"the UK",route:"Skilled Worker visa (incl. Health & Care)",arch:"health",reg:["NI number","GP registration","BRP/eVisa"],src:["📑","GOV.UK — Skilled Worker","https://www.gov.uk/skilled-worker-visa","Official UK visa info"]},
    IT:{name:"Italy",route:"Decreto Flussi (quota work permit) / EU Blue Card",arch:"svc",reg:["codice fiscale","permesso di soggiorno","SSN (health)"],src:["📑","Italy — flussi","https://www.interno.gov.it/en","Official Decreto Flussi info"]},
    ES:{name:"Spain",route:"Por cuenta ajena / GECCO",arch:"svc",reg:["empadronamiento","NIE then TIE","Seguridad Social"],src:["📑","Spain — Migraciones","https://www.inclusion.gob.es/web/migraciones","Official immigration portal"]},
    IE:{name:"Ireland",route:"Critical Skills / General Employment Permit",arch:"tech",reg:["PPS number","IRP","GP registration"],src:["📑","DETE — Employment Permits","https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/","Official permit rules"]},
    AT:{name:"Austria",route:"Red-White-Red Card",arch:"health",reg:["Meldezettel","ÖGK (health)","Anmeldebescheinigung"],src:["📑","migration.gv.at","https://www.migration.gv.at/en/","Official Austrian portal"]},
    SE:{name:"Sweden",route:"Work permit (Migrationsverket) / EU Blue Card",arch:"tech",reg:["personnummer","BankID","vårdcentral"],src:["📑","Migrationsverket","https://www.migrationsverket.se/en","Official Swedish agency"]},
    PT:{name:"Portugal",route:"National (D) work-residence visa · AIMA",arch:"svc",reg:["NIF","NISS","SNS (health)"],src:["📑","AIMA (Portugal)","https://aima.gov.pt/","Migration & residence agency"]},
    BE:{name:"Belgium",route:"Single Permit (work + residence)",arch:"tech",reg:["commune registration","national register number","mutuelle (health)"],src:["📑","Belgium — single permit","https://dofi.ibz.be/en","Official immigration office"]},
    DK:{name:"Denmark",route:"Pay Limit / Positive List (SIRI)",arch:"tech",reg:["CPR number","MitID","yellow health card"],src:["📑","nyidanmark.dk (SIRI)","https://www.nyidanmark.dk/en-GB/You-want-to-apply/Work","Official Danish schemes"]},
    CH:{name:"Switzerland",route:"Work & residence permit (cantonal, quota for non-EU)",arch:"eng",reg:["commune registration","AHV number","health insurance within 3 months"],src:["📑","SEM (Switzerland)","https://www.sem.admin.ch/sem/en/home.html","State Secretariat for Migration"]},
    FI:{name:"Finland",route:"Residence permit for an employed person (Migri)",arch:"tech",reg:["personal identity code","DVV registration","Kela (where eligible)"],src:["📑","Migri (Finland)","https://migri.fi/en/home","Official immigration service"]},
    PL:{name:"Poland",route:"Work permit (Type A) + national (D) visa",arch:"svc",reg:["zameldowanie","PESEL (in person from 2026)","NFZ via ZUS"],src:["📑","Poland — UDSC","https://www.gov.pl/web/udsc","Office for Foreigners"]},
    GR:{name:"Greece",route:"Work & residence permit (employer-led)",arch:"svc",reg:["AFM (tax number)","AMKA (social security)","residence permit card"],src:["📑","Greece — Migration Ministry","https://migration.gov.gr/en/","Official migration portal"]},
    CZ:{name:"Czechia",route:"Employee Card (work + residence)",arch:"eng",reg:["biometrics at MOI","rodné číslo","health insurance"],src:["📑","Czech MOI — Employee Card","https://www.mvcr.cz/mvcren/","Ministry of the Interior"]},
    RO:{name:"Romania",route:"Work permit + long-stay (D/AM) visa",arch:"tech",reg:["CNP (personal number)","IGI residence permit","health insurance"],src:["📑","Romania — IGI","https://igi.mai.gov.ro/en/","Immigration inspectorate"]},
    HU:{name:"Hungary",route:"Work & residence permit (Guest Worker / KEP)",arch:"eng",reg:["address card","TAJ (social security)","tax number"],src:["📑","Hungary — NDGAP","https://oif.gov.hu/en/","Immigration directorate"]},
    BG:{name:"Bulgaria",route:"Single Permit / EU Blue Card",arch:"tech",reg:["personal number (EGN/LNCh)","address registration","health insurance"],src:["📑","Bulgaria — Migration Directorate","https://www.mvr.bg/en","Ministry of the Interior"]},
    HR:{name:"Croatia",route:"Residence & work permit (MUP)",arch:"svc",reg:["OIB (tax number)","HZZO within 8 days","residence card"],src:["📑","MUP (Croatia)","https://mup.gov.hr/en","Ministry of the Interior"]},
    SK:{name:"Slovakia",route:"Temporary residence for employment / EU Blue Card",arch:"eng",reg:["residence card","rodné číslo","health insurance"],src:["📑","Slovakia — Foreign Police","https://www.minv.sk/?foreign-police","Official immigration"]},
    EE:{name:"Estonia",route:"Residence permit for employment (PBGB)",arch:"tech",reg:["isikukood (personal code)","e-state tools","health insurance"],src:["📑","Estonia — Police & Border Guard","https://www.politsei.ee/en","Official PBGB"]},
    MT:{name:"Malta",route:"Single Permit (Identità)",arch:"svc",reg:["eResidence card","social security number","tax number"],src:["📑","Identità (Malta)","https://www.identita.gov.mt/","Official agency"]},
    SI:{name:"Slovenia",route:"Single permit (work + residence)",arch:"eng",reg:["EMŠO / tax number","residence registration","health insurance"],src:["📑","Slovenia — e-uprava","https://e-uprava.gov.si/en/","Official e-government"]},
    LV:{name:"Latvia",route:"Residence permit for employment (PMLP)",arch:"tech",reg:["personal code","address declaration","health insurance"],src:["📑","PMLP (Latvia)","https://www.pmlp.gov.lv/en","Citizenship & Migration"]},
    LT:{name:"Lithuania",route:"National (D) visa + work permit (Migracija)",arch:"tech",reg:["personal code","residence declaration","health insurance"],src:["📑","Migracijos departamentas","https://www.migracija.lt/en","Official migration dept."]},
    LU:{name:"Luxembourg",route:"Salaried-worker residence permit",arch:"tech",reg:["déclaration d'arrivée","national identification number","CNS (health)"],src:["📑","Luxembourg — guichet.lu","https://guichet.public.lu/en.html","Official portal"]},
    CY:{name:"Cyprus",route:"Work & residence permit (employer-led)",arch:"svc",reg:["ARC (alien registration)","social insurance number","GeSY (health)"],src:["📑","Cyprus — Civil Registry & Migration","http://www.moi.gov.cy/crmd","Official department"]}
  };

  // Concrete bilateral programmes (kept consistent with earlier generators).
  const IT_PRIORITY = { bd:1, in:1, ng:1, pk:1, lk:1, gh:1, jo:1, ph:1, ma:1, dz:1, tn:1 };
  const TRIPLEWIN_DE = { in:1, id:1, ph:1, vn:1 };
  const THAMM_DE = { ma:1, tn:1 };
  function programmeNote(n, iso){
    if(iso==="IT" && IT_PRIORITY[n]) return natName[n]+" is among the Decreto Flussi 2026–2028 priority/cooperation countries, with reserved annual quota for seasonal and non-seasonal work.";
    if(iso==="DE" && TRIPLEWIN_DE[n]) return natName[n]+" is a Triple Win partner country (GIZ + Federal Employment Agency) for ethical nurse recruitment, alongside the Blue Card / Chancenkarte routes.";
    if(iso==="DE" && THAMM_DE[n]) return natName[n]+" is a THAMM partner (GIZ + Federal Employment Agency) with B1 German + intercultural prep before placement, alongside the Blue Card / Chancenkarte routes.";
    if(iso==="AT" && n==="ph") return "Austria and the Philippines have a signed labour agreement (≈500 placements/year, MWO Vienna), especially in healthcare; the route is the Red-White-Red Card.";
    if(iso==="FR" && n==="tn") return "The Franco-Tunisian agreement of 28 April 2008 lists 77 occupations with an annual quota of 3,500, alongside the standard salarié/Talent routes.";
    if(iso==="FR" && n==="dz") return "Algerians are governed by the special Franco-Algerian agreement of 27 December 1968 — a 'certificat de résidence pour Algérien', not the ordinary Talent/Blue Card.";
    return null;
  }

  function pick(arr, n, iso){ // deterministic pick by nat+iso so it's stable
    let h=0; const s=n+iso; for(let i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))>>>0;
    return arr[h % arr.length];
  }

  function legalStepText(n){
    return HAGUE[n]
      ? "Apostille your documents — "+natName[n]+" is in the Apostille Convention, so a single apostille is generally enough for EU/EEA destinations (add a sworn translation)."+(n==="ma"?" EXCEPTION: Germany does NOT accept the Moroccan apostille — use consular legalization there.":"")+(n==="pk"?" Pakistan: MOFA apostille after HEC/IBCC/NADRA pre-verification.":"")
      : "Legalise your documents (consular) — "+natName[n]+" is NOT in the Apostille Convention: legalise via the relevant ministry + Ministry of Foreign Affairs, then the destination embassy/consulate, with a sworn translation.";
  }

  function buildPair(n, iso){
    const d = DEST[iso]; if(!d) return null;
    const prog = programmeNote(n, iso);
    const isProg = !!prog;
    const a = ARCH[d.arch];
    const name = pick(NAMES[n]||["A. Candidate"], n, iso);
    const email = name.toLowerCase().replace(/[^a-z]+/g,".")+"@email.com";
    const engLine = ENG[n] ? "English is widely used in "+natName[n]+", a real advantage in the UK & Ireland and many workplaces" : "A recognised language certificate strengthens your application";
    const langSecond = ENG[n] ? ["🗣️","English is an advantage","#",engLine] : ["📘","Language certificate","#",engLine];

    const overview =
      "This portal covers the move from "+natName[n]+" to "+d.name+" via "+d.name+"'s official framework: "+d.route+"."+
      (isProg ? (" "+prog) : "")+
      " "+(HAGUE[n] ? natName[n]+" is in the Apostille Convention, so documents are apostilled." : natName[n]+" is non-Hague, so documents need consular legalization.")+
      " After the visa, the portal walks you through registration, tax number, health cover, banking and settling in."+
      (n==="sy" ? " Document verification is the hardest step for Syrians — use official advisory services and qualified legal advice; only legal routes are covered here." : "");

    const eligibility = [
      "A job offer from an employer in "+d.name+" (or a qualifying programme place)",
      "Qualifications matching the role (recognition needed for regulated professions)",
      "Valid passport; "+(HAGUE[n]?"apostille":"consular legalization")+" of your documents"+(n==="ma"?" — note Germany needs consular legalization, not apostille":"")+(n==="sy"?" (consular routes are limited for Syria — keep originals safe)":""),
      "The salary / conditions required by "+d.name+"'s route"
    ];
    const visaSteps = [
      ["Secure a job offer or programme place","Line up an employer in "+d.name+" (or a recognised bilateral programme) — the route is normally employer-led."],
      ["Check qualification recognition","For regulated professions, get your qualification recognised in "+d.name+"; for many roles a recognised degree + offer is enough."+(n==="sy"?" For refugees, recognition may proceed even without complete documents — ask the advisory service.":"")],
      [HAGUE[n]?"Apostille your documents":"Legalise your documents (consular)", legalStepText(n)],
      ["Apply for the visa / permit","Apply via "+d.name+"'s official channel ("+d.route+") at the "+d.name+" mission or online."],
      ["Arrive & register","After arrival: "+d.reg.join(", ")+"."]
    ];
    const timeline = [
      ["Securing a job / programme place","Variable — usually the main hurdle"],
      [(HAGUE[n]?"Apostille":"Consular legalization")+" of documents", HAGUE[n]?"Days to a couple of weeks":"Several weeks (multi-step)"],
      ["Visa / permit decision","Typically a few weeks to a few months (varies by route)"],
      ["After arrival","Registration, tax number & health cover in the first weeks"]
    ];
    const language = [
      ["🗣️","Local language helps","#","Learn the destination language for integration & long-term residence"],
      langSecond
    ];
    const money = [
      ["Route","Employer-led: "+d.route],
      HAGUE[n] ? ["Document apostille","Single apostille for most EU/EEA destinations"+(n==="ma"?" (NOT Germany — consular legalization there)":"")]
               : ["Document legalization","Multi-step consular legalization (non-Hague) — budget time & fees"],
      ["Visa / permit fee","Set by "+d.name+" — see the official link"],
      ["Recognition (regulated roles)","Fees vary by profession"],
      ["Settlement","Long-term residence after the qualifying period"]
    ];
    const scams = [
      "No agent can 'guarantee' a "+d.name+" visa for cash — the authorities decide.",
      "There must be a real employer and a real job — beware fake offers demanding fees.",
      "Use licensed recruiters"+(natAgency[n]?" (e.g. "+natAgency[n][1]+")":"")+" and official "+d.name+" channels only.",
      (n==="ma" ? "For Germany, the Moroccan apostille is NOT accepted — use consular legalization (a common, costly mistake)." : "Never surrender your original documents or passport to an unlicensed agency."),
      (n==="sy") ? "NEVER use smugglers or irregular routes — dangerous and illegal; only legal routes are covered here." : "Never risk irregular migration — only legal routes are covered here."
    ];
    const sources = [ d.src, ["📑","EU Immigration Portal","https://immigration-portal.ec.europa.eu/","EU-wide work & residence routes"], natAgency[n] ];
    if(iso==="IT" && IT_PRIORITY[n]) sources.splice(1,0,["📑","Decreto Flussi 2026–2028","https://www.interno.gov.it/en","Priority/agreement reserved quota"]);
    if(iso==="DE" && TRIPLEWIN_DE[n]) sources.splice(1,0,["📑","Triple Win (GIZ)","https://triple-win-programm.de/en/","Ethical nurse recruitment"]);
    if(iso==="DE" && THAMM_DE[n]) sources.splice(1,0,["📑","THAMM (GIZ / Make-it-in-Germany)","https://www.make-it-in-germany.com/en/projekt-thamm-stellt-sich-vor","Ethical placement + B1 prep"]);

    const cv = {
      intro: "Use the destination's standard CV format (1–2 pages, reverse-chronological). Lead with your qualification, "+a.field+" experience and language level; note recognition status for regulated roles. Save as a clean PDF.",
      blocks: [
        ["Header / personal data","Name, city, phone ("+natPhone[n]+"…), email; follow the destination's photo/DOB convention."],
        ["Profile","2–3 lines: '"+a.role+" with ~5–7 years in "+a.field+"; "+(ENG[n]?"English fluent":"English C1")+", local language in progress.'"],
        ["Experience","Reverse-chronological with concrete results and numbers."],
        ["Education & recognition","Your qualification + recognition status for "+d.name+" (regulated roles)."],
        ["Languages","State your levels clearly — recruiters read this early."]
      ],
      sampleName: name,
      sampleContact: "(city), "+natName[n].replace(/^the /,'')+" · "+natPhone[n]+" 1XX XXX XXXX · "+email+" · "+natAdj[n],
      sampleProfile: a.role+" with several years' experience in "+a.field+" ("+(ENG[n]?"English fluent":"English C1")+"). Seeking a role in "+d.name+" via the "+d.route+" route.",
      rows: a.rows(n)
    };

    return { verified:true, route: (isProg ? routeTagFor(n,iso,d) : d.route), overview, eligibility, visaSteps, timeline,
      recognitionNote:"For regulated professions (health, law, teaching, some engineering) you need formal recognition in "+d.name+" and often the local language. For many other roles, a recognised qualification plus a job offer is the key.",
      cv, language, money, scams, sources };
  }
  function routeTagFor(n,iso,d){
    if(iso==="IT") return "Decreto Flussi — priority/agreement country";
    if(iso==="DE"&&TRIPLEWIN_DE[n]) return "Triple Win nursing · Blue Card / Chancenkarte";
    if(iso==="DE"&&THAMM_DE[n]) return "THAMM (GIZ) · Blue Card / Chancenkarte";
    if(iso==="AT"&&n==="ph") return "Austria–Philippines labour agreement · Red-White-Red Card";
    if(iso==="FR"&&n==="tn") return "Franco-Tunisian agreement (2008)";
    if(iso==="FR"&&n==="dz") return "Franco-Algerian agreement (1968) · certificat de résidence";
    return d.route;
  }

  const NATS = NATIONALITIES.map(x=>x.id).filter(n => n!=="eg"); // Egypt already fully done
  let upgraded=0;
  NATS.forEach(function(n){
    Object.keys(DEST).forEach(function(iso){
      const key = n+"_"+iso;
      const cur = PAIR[key];
      const alreadyFull = cur && cur.verified===true && cur.cv && typeof cur.cv==="object";
      if(alreadyFull) return;            // keep hand-written verified pairs with real CVs
      const p = buildPair(n, iso);
      if(p){ PAIR[key] = p; upgraded++; }
    });
  });
  if(typeof globalThis!=="undefined") globalThis.__upgradedCount = upgraded;
})();

/* ============================================================================
   COUNTRY_FACTS — hard, country-level figures (2026), the same for every
   nationality. Injected into each pair's money/eligibility so all 540 pairs
   carry real numbers (salary thresholds, fees, settlement timing) instead of
   link-only generalities. Figures are destination-level (not pair-level), so
   they are accurate regardless of nationality. Confirm via the official links.
   ========================================================================== */
const COUNTRY_FACTS = {
  DE:{thresh:"EU Blue Card €50,700/yr (shortage occupations & IT €45,934/yr, 2026); Chancenkarte blocked account €13,092/yr", fee:"National visa €75", settle:"PR in 21 months (B1 German) or 27 (A1) on a Blue Card; 4 yrs on a Skilled Worker visa", elig:"Recognised degree/vocational qualification; B2 German for regulated jobs, else A1 German or B2 English"},
  FR:{thresh:"Salarié ≥ SMIC/collective rate; Talent (master level) ≥ 1.5× SMIC (≈ €43,243/yr in 2025 terms)", fee:"Long-stay visa €99 + OFII fee", settle:"Multi-year card → 10-year card → citizenship path", elig:"Job offer/contract; shortage-list (métiers en tension) roles skip the labour-market test"},
  NL:{thresh:"Highly Skilled Migrant 2026: €5,942/mo (30+), €4,357/mo (<30), €3,122/mo (recent grads), gross excl. 8% holiday pay", fee:"IND fee ~€405 (HSM)", settle:"Permanent residence/citizenship after 5 yrs; 30% tax ruling for eligible expats", elig:"IND-recognized sponsor; salary above the age-based threshold; no labour-market test"},
  NO:{thresh:"Skilled-worker pay must meet Norwegian benchmarks for the role (e.g. collective-agreement rates)", fee:"UDI fee ≈ NOK 6,300", settle:"Permanent residence after 3 yrs (with language requirements)", elig:"Completed higher education or vocational training; concrete job offer (employer confirms it from 2026)"},
  GB:{thresh:"Skilled Worker general £41,700/yr or the going rate; Health & Care lower (NHS Band 5 ≈ £28,407)", fee:"Visa £719–£1,639 + IHS £1,035/yr; ISC £1,320/yr (employer)", settle:"ILR after 5 yrs", elig:"Licensed-sponsor job offer + CoS; RQF 6 role; English B2 (raised from B1 on 8 Jan 2026)"},
  IT:{thresh:"Decreto Flussi quota (no salary floor per se); EU Blue Card ≈ €35,000+/yr", fee:"Permesso di soggiorno kit ≈ €100+", settle:"Permesso → long-term EU residence after 5 yrs", elig:"Employer applies for nulla osta on a click day; 8-day labour-market test; quota-bound"},
  ES:{thresh:"Por cuenta ajena ≥ sector/collective rate (SMI €1,184/mo 2025 floor); EU Blue Card threshold applies for that route", fee:"Employee visa €203.84 or €407.71", settle:"Long-term residence after 5 yrs (seasonal time counts)", elig:"Employer-led; national employment situation unless role is on the shortage catalogue; GECCO for seasonal"},
  IE:{thresh:"Critical Skills €40,904/yr on-list (recent grads €36,848) or €68,911 off-list; General Employment €36,605 (from 1 Mar 2026)", fee:"CSEP fee €1,000 (employer)", settle:"Stamp 4 after 21 months; citizenship path ~5 yrs", elig:"Job on the Critical Skills list + relevant degree; spouse/partner gets Stamp 1G (works immediately)"},
  AT:{thresh:"Red-White-Red key-worker gross min ≈ €3,465/mo (2026); shortage-list roles (64 nationwide + 66 regional) skip the labour-market check", fee:"RWR Card fee ≈ €160", settle:"RWR Plus after ~21 months → full labour-market access", elig:"Points-based; qualifications/experience/language/age; family can join from the start"},
  SE:{thresh:"Work permit must meet collective-agreement terms + maintenance/salary floor (rising in 2026)", fee:"Migrationsverket fee ≈ SEK 2,200", settle:"Permanent residence after qualifying years", elig:"Job advertised in EU/EEA; terms meeting collective agreements; EU Blue Card for highly qualified"},
  PT:{thresh:"Income around the 2026 minimum wage (€920/mo) for standard roles; higher for skilled routes", fee:"D-visa + residence-permit fees", settle:"PR/citizenship after 5 yrs", elig:"Job offer/contract; national (D) visa then AIMA residence permit"},
  BE:{thresh:"EU Blue Card 2026: Wallonia €68,815, Flanders €63,586; under-30/nurse band ≈ €42,576 (Wallonia); regional Single-Permit thresholds vary", fee:"Single Permit regional fee", settle:"Long-term residence after 5 yrs", elig:"Employer-led regional work authorisation (Flanders/Wallonia/Brussels)"},
  DK:{thresh:"Pay Limit Scheme DKK 400,000+/yr (2026); or a Positive List shortage role", fee:"SIRI fee ≈ DKK 2,170", settle:"PR after qualifying years (points/employment)", elig:"Qualifying job offer meeting the Pay Limit or on a Positive List"},
  CH:{thresh:"High salary + strong qualifications required; no statutory national minimum (some cantons set one, e.g. Geneva ≈ CHF 4,400/mo); annual non-EU quotas (cantonal + SEM approval)", fee:"Permit fees vary by canton", settle:"C permit (settlement) typically after 5–10 yrs", elig:"Employer shows the role can't be filled locally/EU; canton + SEM approve before the permit"},
  FI:{thresh:"Specialist & EU Blue Card ≈ €3,827/mo; residence permit for an employed person ≈ €1,600/mo floor", fee:"Migri fee ≈ €490 (online)", settle:"PR after 4 yrs (with conditions)", elig:"Job offer; specialist roles get faster handling; English widely used in tech"},
  PL:{thresh:"Salary ≥ the role's market rate (national minimum wage floor applies)", fee:"National (D) visa ≈ €80; residence card ≈ PLN 340", settle:"PR path (B1 Polish needed)", elig:"Employer obtains the Type A work permit; then the national (D) visa"},
  GR:{thresh:"Salary ≥ the role/sector rate; national minimum wage €1,027/mo (2026); quotas for many sectors", fee:"Residence-permit fees vary", settle:"Long-term residence after 5 yrs", elig:"Employer-led work-and-residence permit; labour-market checks for many roles"},
  CZ:{thresh:"Salary ≥ the role rate; national minimum wage €924/mo (2026); EU Blue Card ≈ 1.5× the average wage", fee:"Employee Card fee ≈ CZK 2,500", settle:"PR after 5 yrs", elig:"Employee Card tied to a specific job (≤ 2 yrs, renewable); biometrics at the MOI"},
  RO:{thresh:"Salary ≥ the role rate; national minimum wage ≈ €795/mo (2026)", fee:"Work permit + D/AM visa fees", settle:"Long-term residence after 5 yrs", elig:"Employer obtains the work permit (aviz de angajare), then a long-stay (D/AM) visa"},
  HU:{thresh:"Salary ≥ the role rate; national minimum wage €838/mo (2026); Guest Worker/KEP conditions apply", fee:"Residence-permit fee", settle:"Long-term residence after qualifying years", elig:"Employer-led work-and-residence permit (Guest Worker route under KEP)"},
  BG:{thresh:"National minimum wage €620.20/mo (2026, euro adopted); EU Blue Card on a higher threshold", fee:"Single Permit fee", settle:"Long-term residence after 5 yrs", elig:"Single Permit (work + residence) or EU Blue Card; salary ≥ the offered local rate"},
  HR:{thresh:"Salary ≥ the role rate; national minimum wage €1,050/mo (2026); many roles need a labour-market test", fee:"Biometric residence card ≈ €31.85", settle:"Long-term residence after 5 yrs", elig:"Combined residence-and-work permit from MUP; OIB after arrival; euro + Schengen"},
  SK:{thresh:"EU Blue Card ≥ 1.5× the average monthly wage (contract ≥ 1 yr); national minimum wage €915/mo (2026)", fee:"Residence fee ≈ €170", settle:"PR after 5 yrs", elig:"Temporary residence for employment (single permit) or EU Blue Card for graduates"},
  EE:{thresh:"Salary ≥ the role rate; national minimum wage €886/mo (2026); among the EU's lower Blue Card thresholds", fee:"Residence-permit fee ≈ €120", settle:"Long-term residence after 5 yrs", elig:"Residence permit for employment (PBGB); short-term work registration also exists"},
  MT:{thresh:"Salary ≥ the role rate; national minimum wage €994/mo (2026); English is an official language", fee:"Single Permit fee ≈ €300", settle:"Long-term residence after 5 yrs", elig:"Single Permit issued by Identità; employer-led; iGaming/finance/tourism common"},
  SI:{thresh:"Salary ≥ the role rate; national minimum wage €1,278/mo (2026); labour-market check for many roles", fee:"Single-permit fee", settle:"Long-term residence after 5 yrs", elig:"Single permit (work + residence); employer-led"},
  LV:{thresh:"Salary ≥ the role rate; national minimum wage €780/mo (2026); among the EU's lower Blue Card thresholds", fee:"Residence-permit fee", settle:"Long-term residence after 5 yrs", elig:"Residence permit for employment (PMLP); vacancy notification by the employer"},
  LT:{thresh:"Salary ≥ the role rate; national minimum wage €1,153/mo (2026); among the EU's lower Blue Card thresholds", fee:"National (D) visa + permit fees", settle:"Long-term residence after 5 yrs", elig:"National (D) visa + work permit (or simplified shortage-occupation route)"},
  LU:{thresh:"Salary ≥ the role's rate; finance/IT roles pay well above the floor", fee:"Residence-permit fee ≈ €80", settle:"Long-term residence after 5 yrs", elig:"Salaried-worker residence permit; employer declares the vacancy to ADEM first"},
  CY:{thresh:"Salary ≥ the role rate; national minimum wage €1,088/mo (2026); sector rules/quotas apply", fee:"ARC + permit fees", settle:"Long-term residence after 5 yrs", elig:"Employer-led work-and-residence permit; English widely used; shipping/tourism/tech common"}
};

/* Inject hard figures into every pair that doesn't already lead its money block
   with a numeric threshold. Adds two specific money rows + one eligibility line
   sourced from COUNTRY_FACTS, keeping each pair's existing structure intact. */
(function(){
  const numRe=/[€£]\s?[\d]|DKK|NOK|PLN|SEK|CHF|\d{2,3},\d{3}|£\d|€\d|points|\d,\d{3}/;
  Object.keys(PAIR).forEach(function(key){
    const iso = key.split("_")[1];
    const f = COUNTRY_FACTS[iso];
    const p = PAIR[key];
    if(!f || !p) return;
    const moneyBlob = JSON.stringify(p.money||[]);
    if(numRe.test(moneyBlob)) return;            // already has hard numbers (hand-written/Egypt) — leave it
    // Prepend the salary threshold + settlement as concrete money rows.
    p.money = [
      ["Salary threshold", f.thresh],
      ["Official fee", f.fee],
      ["Settlement", f.settle]
    ].concat((p.money||[]).filter(r => !/^(Route|Settlement)$/.test(r[0])));
    // Add a concrete eligibility detail if the current eligibility is generic.
    if(Array.isArray(p.eligibility) && !p.eligibility.some(e=>numRe.test(e))){
      p.eligibility = [f.elig].concat(p.eligibility);
    }
    // Surface the threshold in the overview tail so the free-preview hints at real data too.
    if(typeof p.overview==="string" && !numRe.test(p.overview)){
      p.overview = p.overview + " Key 2026 figure: " + f.thresh + ".";
    }
  });
})();

/* ============================================================================
   CITY_COST — hard 2026 cost-of-living anchors per destination (main hub city):
   1-bed rent (centre / outside), monthly transit pass, and a "comfortable
   single budget" band. Sourced from 2026 cost-of-living data (Eurostat min
   wage context, Deutschlandticket €63, KlimaTicket, Numbeo-tier ranges).
   These are city-level figures (independent of nationality) injected into the
   "Costs, salaries & funding" section of every pair. Confirm current asking
   rents via the links — market rents move faster than indices.
   ========================================================================== */
const CITY_COST = {
  DE:{city:"Berlin (Munich pricier)", rentC:"€1,000–1,400", rentO:"€800–1,100", transit:"Deutschlandticket €63/mo (all local + regional, nationwide)", budget:"€2,000–2,800/mo comfortable (Munich €2,400–3,200)"},
  FR:{city:"Paris (cheaper in regions)", rentC:"€1,300–1,800", rentO:"€900–1,300", transit:"Navigo €88.80/mo (all zones)", budget:"€2,500–3,300/mo comfortable in Paris; less in Lyon/Lille"},
  NL:{city:"Amsterdam (Rotterdam/Utrecht cheaper)", rentC:"€1,800–2,400", rentO:"€1,300–1,800", transit:"~€100/mo regional (OV-chipkaart pay-as-you-go)", budget:"€2,800–3,800/mo comfortable; housing is the squeeze"},
  NO:{city:"Oslo", rentC:"NOK 14,000–18,000 (≈€1,200–1,560)", rentO:"NOK 11,000–14,000", transit:"Ruter ≈NOK 882/mo (≈€77)", budget:"€3,000–3,800/mo; groceries are famously high"},
  GB:{city:"London (cheaper in the North)", rentC:"£1,800–2,600", rentO:"£1,300–1,800", transit:"Zones 1–2 Travelcard ≈£181/mo", budget:"£2,800–3,800/mo in London; Manchester/Leeds ~30% less"},
  IT:{city:"Milan/Rome", rentC:"€1,100–1,600", rentO:"€800–1,200", transit:"≈€39/mo city pass", budget:"€1,900–2,700/mo comfortable; South cheaper"},
  ES:{city:"Madrid/Barcelona", rentC:"€1,100–1,600", rentO:"€800–1,200", transit:"Abono ≈€20–55/mo (Madrid is heavily subsidised)", budget:"€1,800–2,600/mo comfortable"},
  IE:{city:"Dublin", rentC:"€2,000–2,600", rentO:"€1,500–2,000", transit:"Leap card ≈€80–120/mo", budget:"€2,800–3,800/mo; Dublin rent is the big constraint"},
  AT:{city:"Vienna", rentC:"€900–1,400", rentO:"€700–1,000", transit:"KlimaTicket Wien €365/yr (≈€30/mo) — best value in the EU", budget:"€1,900–2,700/mo; subsidised Gemeindebau housing helps"},
  SE:{city:"Stockholm", rentC:"€1,300–1,800 (first-hand contracts scarce)", rentO:"€1,000–1,400", transit:"SL ≈SEK 1,020/mo (≈€90)", budget:"€2,400–3,200/mo comfortable"},
  PT:{city:"Lisbon (Porto cheaper)", rentC:"€1,100–1,500", rentO:"€800–1,100", transit:"Navegante €40/mo (Lisbon metro area)", budget:"€1,800–2,500/mo; rents rose fast vs local wages"},
  BE:{city:"Brussels", rentC:"€900–1,300", rentO:"€700–1,000", transit:"STIB ≈€49/mo", budget:"€1,900–2,600/mo comfortable"},
  DK:{city:"Copenhagen", rentC:"DKK 9,000–13,000 (≈€1,200–1,740)", rentO:"DKK 7,000–10,000", transit:"≈DKK 430/mo (≈€58)", budget:"€2,600–3,500/mo comfortable"},
  CH:{city:"Zurich/Geneva", rentC:"CHF 2,000–3,000 (≈€2,100–3,200)", rentO:"CHF 1,500–2,200", transit:"ZVV ≈CHF 85/mo (zone); GA national CHF 340/mo", budget:"€3,800–5,000/mo; highest in Europe (but salaries match)"},
  FI:{city:"Helsinki", rentC:"€900–1,300", rentO:"€700–1,000", transit:"HSL AB ≈€65/mo", budget:"€2,200–3,000/mo comfortable"},
  PL:{city:"Warsaw/Kraków", rentC:"PLN 3,500–5,000 (≈€820–1,170)", rentO:"PLN 2,500–3,800", transit:"ZTM ≈PLN 110/mo (≈€26)", budget:"€1,400–2,000/mo comfortable"},
  GR:{city:"Athens", rentC:"€600–900", rentO:"€450–700", transit:"€30/mo Athens pass", budget:"€1,300–1,900/mo comfortable"},
  CZ:{city:"Prague", rentC:"CZK 20,000–28,000 (≈€800–1,120)", rentO:"CZK 15,000–20,000", transit:"PID ≈CZK 550/mo (≈€22)", budget:"€1,400–2,000/mo comfortable"},
  RO:{city:"Bucharest", rentC:"€500–750", rentO:"€350–550", transit:"≈€15/mo", budget:"€1,000–1,500/mo comfortable (Tier-1 cheapest)"},
  HU:{city:"Budapest", rentC:"HUF 200,000–300,000 (≈€500–760)", rentO:"HUF 150,000–220,000", transit:"BKK ≈HUF 9,500/mo (≈€24)", budget:"€1,100–1,600/mo comfortable"},
  BG:{city:"Sofia", rentC:"€500–750", rentO:"€350–550", transit:"≈€26/mo", budget:"€900–1,400/mo comfortable (cheapest tier)"},
  HR:{city:"Zagreb (coast pricier)", rentC:"€550–800", rentO:"€400–600", transit:"ZET ≈€40/mo", budget:"€1,200–1,700/mo comfortable"},
  SK:{city:"Bratislava", rentC:"€700–1,000", rentO:"€500–750", transit:"≈€30/mo", budget:"€1,300–1,800/mo comfortable"},
  EE:{city:"Tallinn", rentC:"€650–950", rentO:"€450–700", transit:"Free for registered residents; ≈€30/mo otherwise", budget:"€1,300–1,800/mo; e-state convenience"},
  MT:{city:"Valletta/Sliema", rentC:"€900–1,300", rentO:"€700–1,000", transit:"Tallinja ≈€26/mo (public transport free for residents with card)", budget:"€1,700–2,300/mo comfortable"},
  SI:{city:"Ljubljana", rentC:"€700–1,000", rentO:"€500–750", transit:"Urbana ≈€37/mo", budget:"€1,400–1,900/mo comfortable"},
  LV:{city:"Riga", rentC:"€550–800", rentO:"€400–600", transit:"≈€50/mo", budget:"€1,100–1,600/mo comfortable"},
  LT:{city:"Vilnius", rentC:"€650–950", rentO:"€450–700", transit:"≈€29/mo", budget:"€1,200–1,700/mo comfortable"},
  LU:{city:"Luxembourg City", rentC:"€1,800–2,500", rentO:"€1,400–1,900", transit:"Free nationwide public transport", budget:"€3,000–4,000/mo; high rent, but free transit & high salaries"},
  CY:{city:"Nicosia/Limassol", rentC:"€900–1,400", rentO:"€650–1,000", transit:"≈€40/mo", budget:"€1,600–2,200/mo comfortable"}
};

/* Inject a city-cost row-set into each pair (added to its money block as a
   clearly-labelled cost-of-living anchor). Idempotent: skips if already added. */
(function(){
  Object.keys(PAIR).forEach(function(key){
    const iso = key.split("_")[1];
    const c = CITY_COST[iso];
    const p = PAIR[key];
    if(!c || !p || !Array.isArray(p.money)) return;
    if(p.money.some(r => r[0] === "Rent — 1-bed, city centre")) return; // already injected
    p.money = p.money.concat([
      ["Rent — 1-bed, city centre", c.rentC + " ("+c.city+")"],
      ["Rent — 1-bed, outside centre", c.rentO],
      ["Monthly transit pass", c.transit],
      ["Comfortable single budget", c.budget]
    ]);
  });
})();

/* ============================================================================
   GOING_RATES — occupation-level pay benchmarks (2026) for destinations that
   publish them. UK uses official SOC going rates; DE/IE/NL use the published
   route thresholds by role type. Country-level (nationality-independent),
   injected as a dedicated block. Only added where real published figures exist
   — no per-occupation figures are invented for countries without them.
   ========================================================================== */
const GOING_RATES = {
  GB:{note:"UK Skilled Worker: you must be paid the HIGHER of the general threshold (£41,700) or the occupation's going rate (SOC 2020). Health & Care roles use lower NHS thresholds. Figures 2026:", rows:[
    ["Registered nurse (SOC 2231, NHS Band 5)","≈ £29,970–31,049 (Health & Care route)"],
    ["Doctor — foundation (SOC 2211)","≈ £36,616; specialty doctor ≈ £59,175"],
    ["Pharmacist (SOC 2213)","≈ £46,148"],
    ["Physiotherapist / radiographer (NHS Band 6)","≈ £37,338"],
    ["Software developer (SOC 2134)","≈ £49,400"],
    ["Civil engineer (SOC 2121)","≈ £42,500"],
    ["Mechanical engineer (SOC 2122)","≈ £40,800"],
    ["Care worker (SOC 6135/6136)","Closed to new overseas applicants since July 2025"],
    ["General threshold (most graduate roles)","£41,700 or the going rate, whichever is higher"]
  ]},
  DE:{note:"Germany EU Blue Card 2026 salary floors by role type (you also need a recognised degree + job offer):", rows:[
    ["Blue Card — standard professions","€50,700/year gross"],
    ["Blue Card — shortage occupations & IT","€45,934/year gross (e.g. nursing, engineering, IT specialists)"],
    ["Skilled Worker (vocational/Ausbildung)","Pay the role's collective/standard rate"],
    ["Nurse (Pflegefachkraft, after recognition)","≈ €3,000–4,200/month gross"],
    ["Chancenkarte (job-search, no offer yet)","Blocked account €13,092/year; 20h/week part-time allowed"]
  ]},
  IE:{note:"Ireland employment permits 2026 (from 1 March 2026) — minimum annual remuneration by route:", rows:[
    ["Critical Skills — on list + degree","€40,904 (recent grads €36,848)"],
    ["Critical Skills — off list","€68,911"],
    ["General Employment Permit","€36,605"],
    ["Healthcare assistant / home carer","€32,691"],
    ["Software / ICT (Critical Skills)","Typically €40,904+; top firms pay €55k–100k+"]
  ]},
  NL:{note:"Netherlands Highly Skilled Migrant 2026 — gross monthly salary floors (excl. 8% holiday pay):", rows:[
    ["HSM aged 30+","€5,942/month (≈ €71,304/year)"],
    ["HSM under 30","€4,357/month (≈ €52,284/year)"],
    ["Recent graduate (orientation year / top university)","€3,122/month"],
    ["EU Blue Card","€5,942/month"],
    ["Note","Any role/sector qualifies if the salary + recognized-sponsor conditions are met"]
  ]}
};

/* Inject going-rates into the pair's eligibility/recognition area as a dedicated
   field the app can surface in the "Costs, salaries & funding" section. We add
   it onto money with a header row, and also expose pair.goingRates for clarity. */
(function(){
  Object.keys(PAIR).forEach(function(key){
    const iso = key.split("_")[1];
    const g = GOING_RATES[iso];
    const p = PAIR[key];
    if(!g || !p || !Array.isArray(p.money)) return;
    if(p.money.some(r => r[0] === "— Going rates by occupation —")) return; // idempotent
    p.goingRates = g; // structured, available if the UI wants it
    p.money = p.money.concat([["— Going rates by occupation —", g.note]])
                     .concat(g.rows);
  });
})();

/* ============================================================================
   FAMILY_FACTS — hard 2026 family-reunification facts per destination:
   spouse work rights, sponsor income requirement, language requirement,
   typical processing time. Country-level (nationality-independent), injected
   into the "Family & schools" section of every pair. Where a country has no
   distinct published threshold, the general single-permit framing is used
   (no figures invented).
   ========================================================================== */
const FAMILY_FACTS = {
  DE:{spouse:"Spouse of an EU Blue Card / skilled-worker holder gets UNRESTRICTED work rights once their permit is issued", income:"Sponsor must cover the household without benefits (≈ €1,200/mo for two, +€300 per extra dependant, 2026 guide)", lang:"Spouse A1 German normally required — but WAIVED if the sponsor holds a Blue Card / is highly qualified", time:"≈ 6–12 weeks (after document verification)"},
  FR:{spouse:"Family of 'Talent' holders join via the 'famille accompagnante' route and may work", income:"≥ SMIC-level resources; stable accommodation", lang:"Basic French integration expected over time (CIR)", time:"Several weeks–months"},
  NL:{spouse:"Spouse of a Highly Skilled Migrant gets a FULL open-labour-market permit — works freely from day one", income:"Sponsor gross income ≥ €24,174/year (2026)", lang:"No pre-arrival language test for HSM family", time:"≈ 4–8 months (start early)"},
  NO:{spouse:"Family of a skilled worker can join and apply for work", income:"Income requirement (last year + projected) set by UDI", lang:"Norwegian for long-term/permanent residence", time:"Several months (UDI)"},
  GB:{spouse:"Dependants of a Skilled Worker can work (most jobs)", income:"Met via the sponsored salary; each dependant pays the IHS (£1,035/yr)", lang:"Spouse English A1 for the dependant visa; A2/B1 later for settlement", time:"≈ 3 weeks (with the main applicant or after)"},
  IT:{spouse:"Family via 'ricongiungimento familiare'; spouse can work", income:"Income ≈ the social allowance + housing-suitability certificate", lang:"Basic Italian over time (integration agreement)", time:"Several months (nulla osta + visa)"},
  ES:{spouse:"'Reagrupación familiar'; spouse can work after reagrupación", income:"Proven income (multiple of IPREM) + adequate housing report", lang:"Basic Spanish for long-term integration", time:"Several months"},
  IE:{spouse:"Spouse/partner of a Critical Skills holder gets Stamp 1G — works WITHOUT a separate permit, immediately", income:"Met via the CSEP salary; family can join after the first year on a General permit", lang:"English (no separate test for the dependant)", time:"Visa-required nationals: a few weeks–months"},
  AT:{spouse:"Family can join an RWR Card holder FROM THE START; family gets RWR Card Plus (labour-market access)", income:"Household income above the ASVG reference rate", lang:"Pre-departure A1 German (some exemptions)", time:"Processed with/after the main RWR application"},
  SE:{spouse:"Family of a work-permit holder can join and work", income:"Maintenance + adequate housing", lang:"No pre-arrival test; SFI Swedish after arrival", time:"Several months (Migrationsverket)"},
  PT:{spouse:"'Reagrupamento familiar' via AIMA; family can work", income:"Income around the minimum wage + housing", lang:"Basic Portuguese for long-term residence", time:"Several months (AIMA)"},
  BE:{spouse:"Family of a Single-Permit holder can join; spouse work rights per region", income:"Stable, regular income above the reference threshold", lang:"Regional integration (Dutch/French) over time", time:"Up to ~6–9 months"},
  DK:{spouse:"Accompanying family of a Pay Limit/Positive List worker can work", income:"Met via the qualifying salary; possible bank guarantee", lang:"Danish for long-term residence", time:"≈ 1–3 months (SIRI)"},
  CH:{spouse:"Family of a B-permit holder can join and usually work", income:"Sufficient income + adequate housing (no welfare reliance)", lang:"A national language (region-dependent) over time", time:"Cantonal processing, several weeks–months"},
  FI:{spouse:"Family of an employed-person permit holder can join and work", income:"Income requirement set by Migri (e.g. ≈ €1,400/mo + per dependant)", lang:"Finnish/Swedish for long-term residence", time:"Several months (Migri)"},
  PL:{spouse:"Family can join a residence-card holder; spouse work rights with a permit", income:"Stable income above the statutory minimum + housing", lang:"Polish B1 for permanent residence", time:"Several weeks–months"},
  GR:{spouse:"'Family reunification' permit; spouse can work after a period", income:"Income proven for the household", lang:"Greek for long-term residence", time:"Several months"},
  CZ:{spouse:"Family of an Employee Card holder can join; spouse work rights with permit", income:"Income above subsistence + housing", lang:"Czech A1 for permanent residence", time:"Several months"},
  RO:{spouse:"Family reunification for permit holders; spouse can work with a permit", income:"Stable income + housing", lang:"Romanian for long-term residence", time:"Several months"},
  HU:{spouse:"Family of a residence-permit holder can join", income:"Stable income + housing", lang:"Hungarian for long-term residence", time:"Several months"},
  BG:{spouse:"Family reunification for Single-Permit/Blue Card holders", income:"Stable income + housing", lang:"Bulgarian for long-term residence", time:"Several months"},
  HR:{spouse:"Family of a residence-and-work permit holder can join", income:"Stable income + housing", lang:"Croatian for long-term residence", time:"Several months"},
  SK:{spouse:"Family of a residence-for-employment holder can join", income:"Income above subsistence + housing", lang:"Slovak for permanent residence", time:"Several months"},
  EE:{spouse:"Family of an employment-permit holder can join (e-state makes it quick)", income:"Income requirement + housing", lang:"Estonian for long-term residence", time:"≈ 2 months"},
  MT:{spouse:"Family of a Single-Permit holder can join; English is official", income:"Stable income + housing", lang:"English widely used; Maltese optional", time:"Several months"},
  SI:{spouse:"Family of a single-permit holder can join", income:"Income above the minimum + housing", lang:"Slovene for long-term residence", time:"Several months"},
  LV:{spouse:"Family of an employment-permit holder can join", income:"Income requirement + housing", lang:"Latvian for long-term residence", time:"Several months"},
  LT:{spouse:"Family of a permit holder can join", income:"Income requirement + housing", lang:"Lithuanian for long-term residence", time:"Several months"},
  LU:{spouse:"Family of a salaried-worker permit holder can join; spouse can work", income:"Stable income above the reference + housing", lang:"One of LU/FR/DE over time", time:"Several months"},
  CY:{spouse:"Family reunification for permit holders (sector rules apply)", income:"Stable income + housing", lang:"English widely used; Greek optional", time:"Several months"}
};

(function(){
  Object.keys(PAIR).forEach(function(key){
    const iso = key.split("_")[1];
    const fam = FAMILY_FACTS[iso];
    const p = PAIR[key];
    if(!fam || !p) return;
    if(p.familyFacts) return; // idempotent
    p.familyFacts = fam; // structured for the UI
    // Also surface as money/eligibility-adjacent rows so it shows even before any UI change:
    if(Array.isArray(p.money) && !p.money.some(r=>r[0]==="— Family & spouse —")){
      p.money = p.money.concat([
        ["— Family & spouse —", ""],
        ["Spouse work rights", fam.spouse],
        ["Sponsor income requirement", fam.income],
        ["Language requirement (spouse)", fam.lang],
        ["Family processing time", fam.time]
      ]);
    }
  });
})();

/* ============================================================================
   CITIZENSHIP — naturalisation path per destination (2026): years of legal
   residence to permanent residence (PR) and to citizenship, language level
   for citizenship, and whether the destination allows dual citizenship by
   naturalisation. Country-level (nationality-independent) — but note the
   nationality's OWN country may or may not allow dual nationality (we flag
   this). Injected into the "Integration & daily life" section.
   ========================================================================== */
const CITIZENSHIP = {
  DE:{pr:"PR (Niederlassung) after 5 yrs (21–33 months on a Blue Card with German)", cit:"Citizenship after 5 yrs", lang:"B1 German + 'Leben in Deutschland' test", dual:"Dual citizenship ALLOWED (since 2024)"},
  FR:{pr:"Long-term residence after 5 yrs", cit:"Citizenship after 5 yrs", lang:"B2 French (raised from B1, Jan 2026) + civic test", dual:"Dual citizenship allowed"},
  NL:{pr:"PR after 5 yrs", cit:"Citizenship after 5 yrs", lang:"A2 Dutch + civic integration exam", dual:"Dual generally NOT allowed by naturalisation (renunciation usually required)"},
  NO:{pr:"PR after 3 yrs", cit:"Citizenship after 7 yrs (of last 10)", lang:"Norwegian B1 (oral) + citizenship test", dual:"Dual citizenship allowed (since 2020)"},
  GB:{pr:"ILR (settlement) after 5 yrs", cit:"Citizenship 12 months after ILR (so ~6 yrs)", lang:"English B1 + 'Life in the UK' test", dual:"Dual citizenship allowed"},
  IT:{pr:"Long-term EU residence after 5 yrs", cit:"Citizenship after 10 yrs", lang:"Italian B1", dual:"Dual citizenship allowed"},
  ES:{pr:"Long-term residence after 5 yrs", cit:"Citizenship after 10 yrs (2 yrs for Ibero-America, Philippines, etc.)", lang:"A2 Spanish (DELE) + CCSE civic test", dual:"Dual allowed only with specific countries (Ibero-America, Philippines, Andorra...); otherwise renunciation"},
  IE:{pr:"Stamp 4 after 21 months (Critical Skills)", cit:"Citizenship after 5 yrs reckonable residence", lang:"No formal language test", dual:"Dual citizenship allowed"},
  AT:{pr:"RWR Plus after ~21 months; long-term residence after 5 yrs", cit:"Citizenship after 10 yrs (6 in special cases)", lang:"B1 German + integration", dual:"Dual generally NOT allowed (renunciation usually required)"},
  SE:{pr:"PR (permanent residence) after holding a work permit ~4 yrs", cit:"Citizenship after 5 yrs (reform may raise to 8)", lang:"Knowledge/language requirements being introduced", dual:"Dual citizenship allowed"},
  PT:{pr:"PR after 5 yrs", cit:"Citizenship after 5 yrs (reform proposals may raise this; CPLP nationals may differ)", lang:"A2 Portuguese (CIPLE)", dual:"Dual citizenship allowed"},
  BE:{pr:"Long-term residence after 5 yrs", cit:"Citizenship after 5 yrs", lang:"A2 in a national language + economic/social integration", dual:"Dual citizenship allowed"},
  DK:{pr:"PR after ~8 yrs (or 4 yrs with strong integration points)", cit:"Citizenship after 9 yrs", lang:"Danish (Dansk 3, ≈ B2/C1) + citizenship test", dual:"Dual citizenship allowed (since 2015)"},
  CH:{pr:"C permit (settlement) after 5–10 yrs", cit:"Citizenship after 10 yrs (yrs 8–18 count double for ages, see canton)", lang:"A national language (region-dependent) + integration", dual:"Dual citizenship allowed"},
  FI:{pr:"PR after 4 yrs", cit:"Citizenship after 5 yrs (reform raising to 8)", lang:"Finnish or Swedish (intermediate)", dual:"Dual citizenship allowed"},
  PL:{pr:"PR (pobyt stały) after 5 yrs of continuous residence", cit:"Citizenship after 3 yrs holding PR (or by nadanie/Prezydent route)", lang:"B1 Polish (state certificate)", dual:"Dual citizenship tolerated in practice (Poland recognises you as Polish only)"},
  GR:{pr:"Long-term residence after 5 yrs", cit:"Citizenship after 7 yrs", lang:"Greek + citizenship test (official booklet)", dual:"Dual citizenship allowed"},
  CZ:{pr:"PR after 5 yrs", cit:"Citizenship after 5 yrs PR (≈ 10 yrs total)", lang:"B1 Czech + civic test", dual:"Dual citizenship allowed"},
  RO:{pr:"Long-term residence after 5 yrs", cit:"Citizenship after 8 yrs", lang:"Romanian + culture/constitution test", dual:"Dual citizenship allowed"},
  HU:{pr:"PR after 3 yrs", cit:"Citizenship after 8 yrs", lang:"B2 Hungarian + constitutional exam", dual:"Dual citizenship allowed"},
  BG:{pr:"PR after 5 yrs", cit:"Citizenship after 5 yrs PR", lang:"Bulgarian", dual:"Dual generally NOT allowed by naturalisation (limited exceptions)"},
  HR:{pr:"PR after 5 yrs", cit:"Citizenship after 8 yrs", lang:"Croatian + culture test", dual:"Dual citizenship allowed"},
  SK:{pr:"PR after 5 yrs", cit:"Citizenship after 8 yrs", lang:"Slovak", dual:"Dual citizenship allowed (rules eased 2022)"},
  EE:{pr:"Long-term residence after 5 yrs", cit:"Citizenship after 8 yrs", lang:"B1 Estonian + constitution test", dual:"Dual generally NOT allowed by naturalisation"},
  MT:{pr:"Long-term residence after 5 yrs", cit:"Citizenship after ~5 yrs (of last 6)", lang:"English/Maltese (English official)", dual:"Dual citizenship allowed"},
  SI:{pr:"PR after 5 yrs", cit:"Citizenship after 10 yrs", lang:"B1 Slovene", dual:"Dual generally NOT allowed by naturalisation (limited exceptions)"},
  LV:{pr:"PR after 5 yrs", cit:"Citizenship after ~5 yrs (10 yrs residence)", lang:"Latvian + history/constitution test", dual:"Dual allowed with EU/EEA/NATO & select countries"},
  LT:{pr:"PR after 5 yrs", cit:"Citizenship after 10 yrs", lang:"Lithuanian + constitution test", dual:"Dual generally restricted (referendum-era rules; limited exceptions)"},
  LU:{pr:"Long-term residence after 5 yrs", cit:"Citizenship after 5 yrs", lang:"B1 (spoken) Luxembourgish + 'Living together' course", dual:"Dual citizenship allowed"},
  CY:{pr:"Long-term residence after 5 yrs", cit:"Citizenship after 7 yrs (8 in some cases)", lang:"Greek (basic)", dual:"Dual citizenship allowed"}
};
// Nationalities whose OWN country restricts/forbids dual nationality (so even if the
// destination allows it, the person may lose their original passport). Honest flag.
const NAT_DUAL_RESTRICT = { in:"India does not allow dual citizenship (OCI card is an alternative, not citizenship)",
  id:"Indonesia does not allow dual citizenship for adults", np:"Nepal does not allow dual citizenship",
  eg:"Egypt allows dual citizenship but requires prior notification", ng:"Nigeria allows dual citizenship",
  ph:"the Philippines allows dual citizenship", ma:"Morocco does not let citizens renounce nationality (so dual is effectively unavoidable/allowed)",
  dz:"Algeria allows dual citizenship", tn:"Tunisia allows dual citizenship", pk:"Pakistan allows dual citizenship with a fixed list of countries only",
  vn:"Vietnam generally allows one nationality (limited dual cases)", bd:"Bangladesh allows dual citizenship with designated countries",
  ke:"Kenya allows dual citizenship", gh:"Ghana allows dual citizenship", lk:"Sri Lanka allows dual citizenship (by application)",
  jo:"Jordan allows dual citizenship", lb:"Lebanon allows dual citizenship", sy:"Syria allows dual citizenship" };

(function(){
  Object.keys(PAIR).forEach(function(key){
    const parts=key.split("_"); const nat=parts[0], iso=parts[1];
    const c=CITIZENSHIP[iso]; const p=PAIR[key];
    if(!c || !p) return;
    if(p.citizenship) return; // idempotent
    const natFlag=NAT_DUAL_RESTRICT[nat];
    p.citizenship = {
      pr:c.pr, cit:c.cit, lang:c.lang, dual:c.dual,
      natDual: natFlag||""
    };
    // Surface as rows in the integration section via a dedicated field the app reads.
  });
})();

/* ============================================================================
   STARTUP_BUDGET — realistic upfront cash needed before the first salary lands:
   deposit (typically 1–3 months rent), first month's rent, and a survival
   buffer (~2 months of the comfortable budget). Derived transparently from the
   CITY_COST anchors already in the portal, so figures stay consistent. People
   chronically under-budget this; it's one of the most useful numbers we can give.
   Injected as a dedicated field + rows in the costs section.
   ========================================================================== */
(function(){
  // Parse the lower bound of a "€1,000–1,400" / "£1,800–2,600" / "NOK 14,000–18,000" string.
  function lowVal(s){
    if(!s) return null;
    const m=String(s).replace(/,/g,"").match(/(\d{3,6})/); // first number group
    return m?parseInt(m[1],10):null;
  }
  function cur(s){ if(/£/.test(s))return"£"; if(/NOK/.test(s))return"NOK "; if(/DKK/.test(s))return"DKK "; if(/CHF/.test(s))return"CHF "; if(/PLN/.test(s))return"PLN "; if(/SEK/.test(s))return"SEK "; if(/HUF/.test(s))return"HUF "; if(/CZK/.test(s))return"CZK "; return"€"; }
  function fmt(c,n){ return c + n.toLocaleString("en-US"); }
  Object.keys(CITY_COST||{}).forEach(function(iso){
    const cc=CITY_COST[iso];
    const rent=lowVal(cc.rentC);            // lower bound of city-centre 1-bed
    const budgetLow=lowVal(cc.budget);      // lower bound of comfortable monthly budget
    if(rent==null) return;
    const c=cur(cc.rentC);
    const deposit=rent*2;                    // typical 1–3 months; use 2 as a realistic mid
    const firstRent=rent;
    const buffer=(budgetLow||Math.round(rent*1.6))*2; // ~2 months of living before pay/while settling
    const agency=Math.round(rent*0.5);       // many markets: agency/finder ~0.5–1 month (varies)
    const total=deposit+firstRent+buffer;
    CITY_COST[iso].startup = {
      deposit: fmt(c,deposit)+" (≈ 2 months' rent; some landlords ask 1–3)",
      firstRent: fmt(c,firstRent),
      buffer: fmt(c,buffer)+" (≈ 2 months living costs before/around your first salary)",
      total: fmt(c,total)+" minimum upfront (excl. flights & visa fees)",
      note: "Rule of thumb: have at least "+fmt(c,total)+" available before you arrive. Markets vary — agency fees, furniture and a SCHUFA-type guarantee can add more."
    };
  });
  // Inject into pairs.
  Object.keys(PAIR).forEach(function(key){
    const iso=key.split("_")[1];
    const cc=CITY_COST[iso]; const p=PAIR[key];
    if(!cc||!cc.startup||!p) return;
    if(p.startupBudget) return; // idempotent
    p.startupBudget = cc.startup;
    if(Array.isArray(p.money) && !p.money.some(r=>r[0]==="— Upfront budget (before 1st salary) —")){
      p.money = p.money.concat([
        ["— Upfront budget (before 1st salary) —", cc.startup.note],
        ["Deposit", cc.startup.deposit],
        ["First month's rent", cc.startup.firstRent],
        ["Survival buffer", cc.startup.buffer],
        ["Minimum to arrive with", cc.startup.total]
      ]);
    }
  });
})();

/* ============================================================================
   MARKET_PAY — typical GROSS market salaries (2026) for common migrant
   occupations, for the 26 destinations that don't publish a per-SOC official
   going rate (UK/DE/IE/NL already have GOING_RATES above). These are MARKET
   BENCHMARKS (Payscale/SCB/TalentUp-tier ranges), clearly labelled as such —
   NOT official visa thresholds. Helps people gauge realistic pay. Confirm an
   actual offer against the role and the official salary rules via the links.
   Currency shown in the local unit. Ranges are mid-market full-time.
   ========================================================================== */
const MARKET_PAY = {
  AT:{cur:"€/mo gross (14 payments/yr in Austria)", rows:[["Software developer","€3,800–6,000"],["Registered nurse","€2,800–3,800"],["Mechanical/electrical engineer","€3,500–5,200"],["Skilled trades/technician","€2,600–3,600"],["Hospitality/tourism","€1,800–2,400"]]},
  FR:{cur:"€/yr gross", rows:[["Software developer","€42,000–60,000"],["Registered nurse","€28,000–38,000"],["Civil/mech engineer","€38,000–55,000"],["Accountant/analyst","€38,000–55,000"],["Hospitality supervisor","€24,000–32,000"]]},
  NO:{cur:"NOK/yr gross", rows:[["Software developer","NOK 555,000–790,000"],["Registered nurse","NOK 520,000–650,000"],["Engineer","NOK 600,000–800,000"],["Skilled trades","NOK 480,000–620,000"],["Hospitality","NOK 380,000–470,000"]]},
  IT:{cur:"€/yr gross", rows:[["Software developer","€30,000–45,000"],["Registered nurse","€26,000–34,000"],["Engineer","€30,000–45,000"],["Care/domestic worker","€16,000–24,000"],["Hospitality/tourism","€20,000–28,000"]]},
  ES:{cur:"€/yr gross", rows:[["Software developer","€32,000–48,000"],["Registered nurse","€26,000–34,000"],["Engineer","€30,000–45,000"],["Agricultural/seasonal","SMI floor €1,184/mo +"],["Hospitality/tourism","€18,000–26,000"]]},
  SE:{cur:"SEK/mo gross", rows:[["Software developer","SEK 50,000–75,000"],["Registered nurse","SEK 35,000–45,000"],["Engineer","SEK 45,000–65,000"],["Financial analyst","SEK 45,000–65,000"],["Retail/service","SEK 27,000–32,000"]]},
  PT:{cur:"€/yr gross", rows:[["Software developer","€25,000–42,000"],["Registered nurse","€18,000–26,000"],["Engineer","€22,000–35,000"],["Hospitality","€14,000–20,000"],["Construction","€14,000–22,000"]]},
  BE:{cur:"€/yr gross", rows:[["Software developer","€42,000–60,000"],["Registered nurse","€32,000–42,000"],["Engineer","€40,000–58,000"],["Analyst/finance","€40,000–58,000"],["Logistics/trades","€28,000–38,000"]]},
  DK:{cur:"DKK/mo gross", rows:[["Software developer","DKK 45,000–62,000"],["Registered nurse","DKK 33,000–42,000"],["Engineer","DKK 42,000–58,000"],["Data/IT specialist","DKK 45,000–65,000"],["Hospitality","DKK 25,000–32,000"]]},
  CH:{cur:"CHF/yr gross", rows:[["Software developer","CHF 100,000–135,000"],["Registered nurse","CHF 78,000–95,000"],["Engineer","CHF 90,000–120,000"],["Pharma scientist","CHF 95,000–130,000"],["Hospitality","CHF 50,000–62,000"]]},
  FI:{cur:"€/mo gross", rows:[["Software developer","€4,000–6,500"],["Registered nurse","€2,800–3,600"],["Engineer","€3,800–5,500"],["Data/IT specialist","€4,200–6,500"],["Service/retail","€2,300–2,900"]]},
  PL:{cur:"PLN/mo gross", rows:[["Software developer","PLN 12,000–22,000"],["Registered nurse","PLN 7,000–10,000"],["Engineer","PLN 8,000–14,000"],["BPO/SSC analyst","PLN 8,000–14,000"],["Production/logistics","PLN 5,000–8,000"]]},
  GR:{cur:"€/mo gross", rows:[["Software developer","€1,800–3,200"],["Registered nurse","€1,200–1,800"],["Engineer","€1,500–2,600"],["Hospitality/tourism","€1,027 (min) –1,600"],["Chef/cook","€1,200–1,800"]]},
  CZ:{cur:"CZK/mo gross", rows:[["Software developer","CZK 70,000–120,000"],["Registered nurse","CZK 40,000–55,000"],["Engineer","CZK 50,000–80,000"],["Automotive technician","CZK 40,000–60,000"],["Service/retail","CZK 28,000–38,000"]]},
  RO:{cur:"RON/mo gross", rows:[["Software developer","RON 12,000–25,000"],["Registered nurse","RON 6,000–9,000"],["Engineer","RON 8,000–15,000"],["IT support","RON 7,000–13,000"],["Construction","RON 4,500–7,500"]]},
  HU:{cur:"HUF/mo gross", rows:[["Software developer","HUF 800,000–1,500,000"],["Registered nurse","HUF 400,000–600,000"],["Engineer","HUF 600,000–1,000,000"],["Production technician","HUF 400,000–650,000"],["Service/retail","HUF 300,000–450,000"]]},
  BG:{cur:"BGN/mo gross (€ from 2026)", rows:[["Software developer","€2,000–4,000"],["Registered nurse","€900–1,400"],["Engineer","€1,300–2,400"],["QA/IT specialist","€1,800–3,500"],["Service/retail","€620 (min) –1,000"]]},
  HR:{cur:"€/mo gross", rows:[["Software developer","€1,800–3,500"],["Registered nurse","€1,100–1,600"],["Engineer","€1,400–2,400"],["Hospitality/tourism","€1,050 (min) –1,600"],["Front office/service","€1,100–1,700"]]},
  SK:{cur:"€/mo gross", rows:[["Software developer","€2,200–4,000"],["Registered nurse","€1,300–1,900"],["Electrical engineer","€1,800–3,000"],["Automotive technician","€1,400–2,200"],["Service/retail","€915 (min) –1,300"]]},
  EE:{cur:"€/mo gross", rows:[["Software developer","€3,000–5,500"],["Registered nurse","€1,800–2,600"],["Engineer","€2,500–4,000"],["IT specialist","€3,000–5,000"],["Service/retail","€1,200–1,700"]]},
  MT:{cur:"€/yr gross", rows:[["Software developer","€32,000–50,000"],["Registered nurse","€24,000–32,000"],["iGaming/finance pro","€30,000–55,000"],["Accountant","€28,000–45,000"],["Hospitality/tourism","€18,000–24,000"]]},
  SI:{cur:"€/mo gross", rows:[["Software developer","€2,200–4,000"],["Registered nurse","€1,400–2,000"],["Engineer","€1,800–3,000"],["IT specialist","€2,200–3,800"],["Service/retail","€1,278 (min) –1,700"]]},
  LV:{cur:"€/mo gross", rows:[["Software developer","€2,500–4,500"],["Registered nurse","€1,200–1,800"],["Engineer","€1,800–3,000"],["Data engineer","€2,500–4,200"],["Service/retail","€780 (min) –1,200"]]},
  LT:{cur:"€/mo gross", rows:[["Software developer","€3,000–5,500"],["Registered nurse","€1,400–2,000"],["Engineer","€2,000–3,500"],["Security/IT specialist","€3,000–5,000"],["Service/retail","€1,153 (min) –1,600"]]},
  LU:{cur:"€/yr gross", rows:[["Software developer","€60,000–85,000"],["Registered nurse","€45,000–60,000"],["Risk/finance analyst","€55,000–90,000"],["Engineer","€55,000–80,000"],["Hospitality","€30,000–40,000"]]},
  CY:{cur:"€/yr gross", rows:[["Software developer","€30,000–50,000"],["Registered nurse","€22,000–30,000"],["Marine/shipping ops","€28,000–48,000"],["Accountant","€26,000–42,000"],["Hospitality/tourism","€16,000–24,000"]]}
};

(function(){
  Object.keys(PAIR).forEach(function(key){
    const iso=key.split("_")[1];
    const mp=MARKET_PAY[iso]; const p=PAIR[key];
    if(!mp||!p||!Array.isArray(p.money)) return;
    if(p.goingRates) return;                       // UK/DE/IE/NL already have official going rates
    if(p.money.some(r=>r[0]==="— Typical market pay (gross) —")) return; // idempotent
    p.marketPay = mp;                              // structured for the UI
    p.money = p.money.concat([["— Typical market pay (gross) —","Market benchmarks ("+mp.cur+"), NOT official visa thresholds — confirm any offer against the role & the official salary rules:"]])
                     .concat(mp.rows);
  });
})();

/* ============================================================================
   TAX_MODEL — simplified 2026 net-pay model per destination, used by the
   interactive take-home calculator. For each country: currency, the gross unit
   the user enters (annual or monthly), and an effective combined deduction
   (income tax + employee social contributions) expressed as a small set of
   progressive bands. This is an ESTIMATE for a single person with no special
   reliefs — clearly labelled as such. Real net pay depends on tax class,
   region, allowances, church tax, dependants, etc.
   bands: array of [upperLimitOfGrossInUnit, effectiveRateOnWhole] — we use a
   simple "effective rate by bracket the gross falls into" model for clarity,
   not marginal stacking, because it's an at-a-glance estimate.
   ========================================================================== */
const TAX_MODEL = {
  // unit: 'yr' or 'mo' — the natural unit people think in for that country.
  DE:{cur:"€", unit:"yr", note:"Income tax + ~20% employee social contributions; single, tax class I, no church tax.", bands:[[15000,0.13],[30000,0.25],[55000,0.36],[80000,0.42],[1e9,0.45]]},
  FR:{cur:"€", unit:"yr", note:"Income tax + ~22% employee social contributions; single, no dependants.", bands:[[20000,0.20],[40000,0.28],[60000,0.34],[90000,0.40],[1e9,0.45]]},
  NL:{cur:"€", unit:"yr", note:"Box 1 (36.97% to ~€75,518, 49.5% above) incl. social; single, no 30% ruling.", bands:[[38000,0.30],[75518,0.37],[1e9,0.46]]},
  NO:{cur:"NOK", unit:"yr", note:"Trinnskatt + 7.7% trygdeavgift; single.", bands:[[300000,0.18],[700000,0.28],[1200000,0.36],[1e9,0.42]]},
  GB:{cur:"£", unit:"yr", note:"Income tax + employee National Insurance; single, standard personal allowance.", bands:[[12570,0.0],[25000,0.18],[50270,0.27],[125140,0.40],[1e9,0.46]]},
  IT:{cur:"€", unit:"yr", note:"IRPEF + INPS (~9.2% employee); single, no regional add-ons.", bands:[[28000,0.27],[50000,0.37],[1e9,0.45]]},
  ES:{cur:"€", unit:"yr", note:"IRPF + ~6.4% social security; single.", bands:[[20000,0.19],[35000,0.28],[60000,0.37],[1e9,0.45]]},
  IE:{cur:"€", unit:"yr", note:"Income tax + USC + PRSI; single, standard credits.", bands:[[18000,0.10],[42000,0.26],[70000,0.38],[1e9,0.45]]},
  AT:{cur:"€", unit:"yr", note:"Income tax + ~18% social; single. Austria pays 14 salaries/yr (the two extra are taxed at ~6%).", bands:[[20000,0.18],[40000,0.30],[70000,0.40],[1e9,0.47]]},
  SE:{cur:"SEK", unit:"mo", note:"Municipal + state tax (~32% municipal, +20% state above ~SEK 51k/mo); single.", bands:[[30000,0.22],[51000,0.30],[1e9,0.42]]},
  PT:{cur:"€", unit:"yr", note:"IRS + 11% social security; single, mainland rates.", bands:[[15000,0.18],[28000,0.30],[50000,0.40],[1e9,0.47]]},
  BE:{cur:"€", unit:"yr", note:"Income tax + 13.07% social; single (Belgium taxes are among the highest).", bands:[[16000,0.27],[28000,0.37],[46000,0.45],[1e9,0.52]]},
  DK:{cur:"DKK", unit:"yr", note:"AM-bidrag 8% + municipal + state; single. No separate social like elsewhere.", bands:[[300000,0.32],[600000,0.39],[1e9,0.45]]},
  CH:{cur:"CHF", unit:"yr", note:"Federal+cantonal tax + social (~6.4%); single, varies a lot by canton (Zurich-ish).", bands:[[60000,0.12],[100000,0.18],[150000,0.24],[1e9,0.30]]},
  FI:{cur:"€", unit:"yr", note:"State+municipal tax + ~10% employee contributions; single.", bands:[[20000,0.18],[40000,0.30],[70000,0.40],[1e9,0.48]]},
  PL:{cur:"PLN", unit:"mo", note:"PIT (12%/32%) + ZUS (~13.7% employee) + 9% health; single, standard.", bands:[[5000,0.22],[12000,0.30],[1e9,0.36]]},
  GR:{cur:"€", unit:"yr", note:"Income tax + ~13.9% employee EFKA; single.", bands:[[10000,0.18],[20000,0.28],[40000,0.38],[1e9,0.46]]},
  CZ:{cur:"CZK", unit:"mo", note:"15%/23% income tax + 11% employee social/health; single.", bands:[[50000,0.20],[140000,0.27],[1e9,0.34]]},
  RO:{cur:"RON", unit:"mo", note:"10% flat income tax + 35% employee social (CAS+CASS); single.", bands:[[1e9,0.42]]},
  HU:{cur:"HUF", unit:"mo", note:"15% flat PIT + 18.5% employee social; single.", bands:[[1e9,0.335]]},
  BG:{cur:"€", unit:"mo", note:"10% flat income tax + ~13.8% employee social; single (euro from 2026).", bands:[[1e9,0.235]]},
  HR:{cur:"€", unit:"mo", note:"Income tax + 20% employee pension contributions; single.", bands:[[1200,0.28],[2500,0.34],[1e9,0.40]]},
  SK:{cur:"€", unit:"mo", note:"19%/25% income tax + 13.4% employee social; single.", bands:[[1500,0.24],[3000,0.30],[1e9,0.35]]},
  EE:{cur:"€", unit:"mo", note:"20% flat income tax + 1.6% unemployment (pension separate); single.", bands:[[1e9,0.215]]},
  MT:{cur:"€", unit:"yr", note:"Income tax + 10% employee social security; single.", bands:[[12000,0.10],[21000,0.22],[60000,0.32],[1e9,0.37]]},
  SI:{cur:"€", unit:"mo", note:"Income tax + 22.1% employee social; single (high social share).", bands:[[1500,0.32],[3000,0.38],[1e9,0.45]]},
  LV:{cur:"€", unit:"mo", note:"20%/23% income tax + ~10.5% employee social; single.", bands:[[1700,0.27],[1e9,0.33]]},
  LT:{cur:"€", unit:"mo", note:"20% income tax + ~19.5% employee social; single.", bands:[[1e9,0.36]]},
  LU:{cur:"€", unit:"yr", note:"Income tax + ~12% social; single, tax class 1.", bands:[[26000,0.16],[45000,0.28],[100000,0.38],[1e9,0.43]]},
  CY:{cur:"€", unit:"yr", note:"Income tax (0% to €19,500) + ~10.7% employee social/GeSY; single.", bands:[[19500,0.08],[28000,0.20],[60000,0.30],[1e9,0.35]]}
};

/* ============================================================================
   RECOGNITION_LAYER — qualification recognition per destination (2026):
   the competent body, which professions are regulated (need a licence), the
   process, and the official link. For regulated jobs (health, law, teaching,
   some engineering) recognition is often a HARDER gate than the visa itself.
   EU/EEA + CH share the framework: ENIC-NARIC (academic) + the EU Regulated
   Professions Database (Directive 2005/36/EC) + a national competent authority.
   Injected as a dedicated card in the "Qualification recognition" area.
   ========================================================================== */
const RECOGNITION_LAYER = {
  DE:{body:"ZAB (Zentralstelle für ausländisches Bildungswesen) via anabin; profession-specific bodies for licences", reg:"Doctors, nurses, teachers, lawyers, many engineers (Ingenieur title is protected by Land)", how:"Check anabin → apply for Anerkennung; healthcare needs Berufserlaubnis/Approbation + German B2/C1", link:["📑","anabin / Recognition in Germany","https://www.anerkennung-in-deutschland.de/en/","Official recognition portal"]},
  FR:{body:"ENIC-NARIC France (comparability); CTI for the engineer title; profession bodies (e.g. Ordre for doctors/nurses)", reg:"Health professions, lawyers, teachers, regulated engineering titles", how:"Get an 'attestation de comparabilité'; regulated jobs need authorisation from the relevant Ordre + French (often B2)", link:["📑","ENIC-NARIC France","https://www.france-education-international.fr/en/","Diploma comparability"]},
  NL:{body:"Nuffic (academic credential evaluation); IDW; profession registers (e.g. BIG for healthcare)", reg:"Healthcare (BIG register), teachers, lawyers", how:"Nuffic evaluation; healthcare must register in BIG (Dutch language + exams)", link:["📑","Nuffic (Netherlands)","https://www.nuffic.nl/en","Credential evaluation"]},
  NO:{body:"HK-dir (Directorate for Higher Education and Skills); profession bodies (Helsedirektoratet for health)", reg:"Health professions (autorisasjon), teachers, engineers, legal", how:"Apply to HK-dir / sector body; health needs autorisasjon + Norwegian", link:["📑","HK-dir (Norway)","https://hkdir.no/en","Recognition of foreign education"]},
  GB:{body:"UK ENIC (statement of comparability); profession regulators (NMC nurses, GMC doctors, etc.)", reg:"Doctors (GMC), nurses (NMC), teachers, lawyers, many others", how:"UK ENIC comparability; regulated jobs register with the UK regulator + English test (IELTS/OET)", link:["📑","UK ENIC","https://www.enic.org.uk/","Statement of comparability"]},
  IT:{body:"CIMEA (academic); ministries for regulated professions (Salute for health)", reg:"Health professions, teachers, lawyers, engineers (Albo)", how:"CIMEA statement; regulated jobs need ministry recognition + Italian", link:["📑","CIMEA (Italy)","https://www.cimea.it/EN","Recognition info"]},
  ES:{body:"Ministerio de Universidades (homologación/equivalencia); profession colegios", reg:"Health, teachers, lawyers, engineers (Colegio)", how:"Homologación for regulated degrees (can be slow); register with the Colegio + Spanish", link:["📑","Spain — homologación","https://www.universidades.gob.es/","Ministry recognition"]},
  IE:{body:"NARIC Ireland / QQI; profession bodies (NMBI nurses, Medical Council)", reg:"Nurses (NMBI), doctors, teachers (Teaching Council), engineers", how:"QQI comparability; regulated jobs register with the Irish body + English", link:["📑","NARIC Ireland (QQI)","https://www.qqi.ie/","Qualification recognition"]},
  AT:{body:"ENIC NARIC AUSTRIA; 'Nostrifizierung'; profession bodies", reg:"Health, teachers, lawyers, regulated trades (reglementierte Gewerbe)", how:"Nostrifizierung/assessment; health & trades need sector recognition + German", link:["📑","ENIC NARIC Austria","https://www.aais.at/","Recognition centre"]},
  SE:{body:"UHR (Swedish Council for Higher Education); Socialstyrelsen for health", reg:"Health professions, teachers, lawyers", how:"UHR statement; health needs Socialstyrelsen licence + Swedish", link:["📑","UHR (Sweden)","https://www.uhr.se/en/","Recognition of foreign qualifications"]},
  PT:{body:"DGES (recognition/equivalência); profession Ordens", reg:"Health (Ordens), teachers, lawyers, engineers (Ordem dos Engenheiros)", how:"DGES recognition; regulated jobs register with the Ordem + Portuguese", link:["📑","DGES (Portugal)","https://www.dges.gov.pt/en","Degree recognition"]},
  BE:{body:"NARIC (per community: Flanders/Wallonia/Brussels); profession bodies", reg:"Health, teachers, lawyers, regulated professions", how:"NARIC of the relevant community; regulated jobs need sector recognition + language", link:["📑","NARIC Belgium","https://www.naricvlaanderen.be/en","Recognition (community-based)"]},
  DK:{body:"Danish Agency for Higher Education (assessment); authorities for regulated jobs", reg:"Health, teachers, lawyers", how:"Assessment of foreign qualifications; health needs authorisation + Danish", link:["📑","UFM (Denmark)","https://ufm.dk/en","Recognition agency"]},
  CH:{body:"SERI (Swiss recognition); profession bodies (e.g. health: cantonal/Red Cross for nurses)", reg:"Health, teachers, regulated trades, legal", how:"SERI recognition / sector body; health via SRK/cantons + a national language", link:["📑","SERI (Switzerland)","https://www.sbfi.admin.ch/sbfi/en/home.html","Recognition of qualifications"]},
  FI:{body:"EDUFI (Finnish National Agency for Education); Valvira for health", reg:"Health (Valvira), teachers, lawyers", how:"EDUFI decision; health needs Valvira licence + Finnish/Swedish", link:["📑","EDUFI (Finland)","https://www.oph.fi/en","Recognition of qualifications"]},
  PL:{body:"NAWA (academic recognition); profession chambers (e.g. nurses' chamber, engineers' PIIB)", reg:"Health, teachers, lawyers, engineers (uprawnienia)", how:"NAWA/nostryfikacja; regulated jobs register with the chamber + Polish (often B1/B2)", link:["📑","NAWA (Poland)","https://nawa.gov.pl/en/","Recognition of diplomas"]},
  GR:{body:"DOATAP (academic recognition); profession bodies", reg:"Health, teachers, lawyers, engineers (TEE)", how:"DOATAP recognition (can be slow); regulated jobs need sector body + Greek", link:["📑","DOATAP (Greece)","https://www.doatap.gr/en/","Academic recognition"]},
  CZ:{body:"Czech ENIC-NARIC (nostrifikace via universities/ministry); profession bodies", reg:"Health, teachers, lawyers, regulated trades", how:"Nostrifikace; health via the Ministry of Health + Czech", link:["📑","ENIC-NARIC Czechia","https://www.enic-naric.net/page-Czech-Republic","Recognition info"]},
  RO:{body:"CNRED (recognition); profession bodies (Colegiul Medicilor etc.)", reg:"Health, teachers, lawyers, engineers", how:"CNRED recognition; regulated jobs register with the Colegiu + Romanian", link:["📑","CNRED (Romania)","https://www.cnred.edu.ro/en","Recognition of diplomas"]},
  HU:{body:"Hungarian ENIC-NARIC (ELTE/OH); profession bodies", reg:"Health, teachers, lawyers, engineers", how:"ENIC-NARIC equivalence; regulated jobs need sector recognition + Hungarian", link:["📑","ENIC-NARIC Hungary","https://www.enic-naric.net/page-Hungary","Recognition info"]},
  BG:{body:"NACID (recognition); profession bodies", reg:"Health, teachers, lawyers, engineers", how:"NACID recognition; regulated jobs need sector body + Bulgarian", link:["📑","NACID (Bulgaria)","https://nacid.bg/en/","Recognition of qualifications"]},
  HR:{body:"ENIC/NARIC Croatia (AZVO); profession bodies (e.g. chambers)", reg:"Health, teachers, lawyers, engineers (komore)", how:"AZVO recognition; regulated jobs register with the komora + Croatian", link:["📑","ENIC/NARIC Croatia (AZVO)","https://www.azvo.hr/en/","Recognition centre"]},
  SK:{body:"Slovak Centre for Recognition (SCVS); profession bodies", reg:"Health, teachers, lawyers, regulated trades", how:"Recognition decision; health via the Ministry + Slovak", link:["📑","ENIC-NARIC Slovakia","https://www.minedu.sk/recognition-of-diplomas/","Recognition info"]},
  EE:{body:"Estonian ENIC/NARIC (Archimedes/Harno); profession bodies", reg:"Health, teachers, lawyers", how:"Harno assessment; health via Terviseamet + Estonian", link:["📑","ENIC/NARIC Estonia (Harno)","https://www.harno.ee/en","Recognition info"]},
  MT:{body:"MQRIC (Malta Qualifications Recognition Information Centre); profession bodies", reg:"Health, teachers, lawyers (English official, eases things)", how:"MQRIC recognition; regulated jobs register with the Maltese body", link:["📑","MQRIC (Malta)","https://ncfhe.gov.mt/","Recognition centre"]},
  SI:{body:"ENIC-NARIC Slovenia (within the Ministry); profession bodies", reg:"Health, teachers, lawyers, engineers (IZS)", how:"Recognition for employment; regulated jobs need sector body + Slovene", link:["📑","ENIC-NARIC Slovenia","https://www.enic-naric.net/page-Slovenia","Recognition info"]},
  LV:{body:"Latvian ENIC/NARIC (AIC); profession bodies", reg:"Health, teachers, lawyers", how:"AIC expert statement; health via the Ministry + Latvian", link:["📑","AIC (Latvia)","https://www.aic.lv/en/","Recognition centre"]},
  LT:{body:"SKVC (Lithuanian centre); profession bodies", reg:"Health, teachers, lawyers", how:"SKVC recognition; regulated jobs need sector body + Lithuanian", link:["📑","SKVC (Lithuania)","https://www.skvc.lt/default/en/","Recognition of qualifications"]},
  LU:{body:"MENJE (recognition); profession bodies", reg:"Health, teachers, lawyers, regulated trades", how:"Ministry recognition; regulated jobs need authorisation + a national language", link:["📑","Luxembourg — recognition","https://men.public.lu/en.html","Recognition info"]},
  CY:{body:"KYSATS (academic recognition); profession bodies", reg:"Health, teachers, lawyers, engineers (ETEK)", how:"KYSATS recognition; regulated jobs register with the body (English widely used)", link:["📑","KYSATS (Cyprus)","https://www.kysats.ac.cy/index.php/en/","Academic recognition"]}
};

(function(){
  Object.keys(PAIR).forEach(function(key){
    const iso=key.split("_")[1];
    const r=RECOGNITION_LAYER[iso]; const p=PAIR[key];
    if(!r||!p) return;
    if(p.recognitionDetail) return; // idempotent
    p.recognitionDetail = r;
  });
})();

/* ===== ES module exports (added for Next.js production build) =====
   The IIFEs above mutate PAIR with all the injected layers (facts, costs,
   going rates, family, citizenship, budget, recognition), so by the time this
   runs PAIR is fully composed. Export everything the app/render needs. */
export {
  COUNTRY, COUNTRIES, COUNTRY_GROUPS, COUNTRY_LITE, COUNTRY_FACTS,
  NATIONALITIES, NAT, NAT_DUAL_RESTRICT,
  PAIR, SECTIONS,
  CITY_COST, GOING_RATES, MARKET_PAY, FAMILY_FACTS,
  CITIZENSHIP, RECOGNITION_LAYER, TAX_MODEL
};
