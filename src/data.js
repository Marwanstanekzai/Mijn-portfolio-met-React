// ============================================================
//  AL JE GEGEVENS STAAN HIER.
//  Wil je iets veranderen? Pas het in dit bestand aan,
//  dan verandert de website automatisch mee.
//  Nieuw project toevoegen? Kijk bij "projecten" hieronder.
// ============================================================

export const profiel = {
  naam: 'M. Marwan Stanekzai',
  rol: 'Software Developer in opleiding',
  intro:
    'Ik ben een tweedejaars student Software Development (niveau 4) aan MBO Utrecht. ' +
    'Ik bouw graag websites en applicaties die er goed uitzien én goed werken. ' +
    'Volgend schooljaar ben ik op zoek naar een stageplek.',
  email: 'marwan.stanekzai1@gmail.com',
  github: 'https://github.com/Marwanstanekzai',
  linkedin: 'https://www.linkedin.com/in/marwan-stanekzai-1725913a6/',
  woonplaats: 'Maarssen',
  opZoekNaarStage: true,
  // Deze woorden worden één voor één "getypt" bovenaan de pagina
  rollen: ['Software Developer in opleiding', 'React Developer', 'Probleemoplosser'],
  // De cijfertjes onder de knoppen
  stats: [
    { waarde: 'Niv. 4', label: 'Software Dev' },
    { waarde: '3+', label: 'Projecten op GitHub' },
    { waarde: '3+', label: 'Werkervaringen' },
  ],
}

export const overMij = [
  'Mijn weg naar software development is begonnen met techniek: eerst Elektrotechniek (niveau 1), ' +
    'daarna ICT (niveau 2). Nu zit ik in het tweede jaar van de opleiding Software Development (niveau 4).',
  'Naast school werk ik in de horeca en heb ik mijn eigen e-commerce activiteiten. ' +
    'Bij Probello in Hilversum heb ik telefoons gerepareerd. Daar heb ik geleerd om ' +
    'problemen nauwkeurig op te lossen en klanten goed te helpen.',
  'Ik werk graag samen, leer snel en wil me verder ontwikkelen als developer.',
]

// Pas deze lijst aan naar wat jij echt kunt
export const skills = [
  { categorie: 'Frontend', icoon: '🎨', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue', 'Tailwind CSS'] },
  { categorie: 'Backend', icoon: '⚙️', items: ['PHP', 'Laravel', 'MySQL', 'Blade', 'PHPUnit'] },
  { categorie: 'Tools', icoon: '🛠️', items: ['Git', 'GitHub', 'VS Code', 'Figma'] },
  { categorie: 'Overig', icoon: '💼', items: ['E-commerce', 'Hardware reparatie', 'Klantcontact'] },
]

// Vervang deze voorbeelden door je ECHTE projecten.
// Bij groepswerk: vul "mijnBijdrage" in (dat vraagt de opdracht!)
// Heb je een screenshot? Zet die in de map public/ en voeg toe:
//   afbeelding: '/mijn-screenshot.png',
export const projecten = [
  {
    titel: 'SmilePro – tandartspraktijk webapplicatie',
    beschrijving:
      'Webapplicatie voor tandartspraktijk SmilePro met een publieke website en aparte, beveiligde ' +
      'omgevingen voor patiënt, tandarts, assistent en praktijkmanager. Patiënten registreren zich, ' +
      'bekijken vrije tijdsloten en boeken online een afspraak; de admin beheert patiënten met zoeken, ' +
      'filteren en paginatie.',
    mijnBijdrage:
      'Ik heb de technische basis, de database (ERD + migraties) en het inloggen met rollen en ' +
      'server-side rol-middleware gebouwd. Daarnaast heb ik online afspraken boeken gemaakt, ' +
      'inclusief een controle die dubbele boekingen voorkomt, en het patiëntbeheer. Alles is getest met ' +
      'feature tests en gewerkt met Git-branches (main, dev, feature/*) in sprints.',
    tech: ['Laravel', 'PHP 8.4', 'MySQL', 'Tailwind CSS', 'PHPUnit', 'Git'],
    github: 'https://github.com/Marwanstanekzai/smilepro',
    live: '',
  },
  {
    titel: 'Sneakerness Rotterdam – VierkanteWielen',
    beschrijving:
      'Webapplicatie voor het sneaker-evenement Sneakerness Rotterdam. Bezoekers kopen online tickets ' +
      'en krijgen een bevestigingsmail; verkopers reserveren een stand. Organisatoren beheren evenementen, ' +
      'stands, verkopers en contactpersonen in een beveiligd dashboard.',
    mijnBijdrage:
      'Groepsproject met 3 studenten. Ik heb het Laravel-project opgezet, de database-migraties, ' +
      'de homepage en navigatie, het dashboard en de routes gebouwd. In sprint 2 maakte ik de ' +
      'ticketbevestigingsmail, de klantwebsite en de inlog/autorisatie (admin-rol), plus de feature tests.',
    tech: ['Laravel', 'PHP', 'MySQL', 'Blade', 'PHPUnit'],
    afbeelding: '/project-vierkantewielen.jpg',
    github: 'https://github.com/Marwanstanekzai/VierkanteWielen',
    live: '',
  },
  {
    titel: 'BuildIcon – bouwbedrijf website',
    beschrijving:
      'Responsive website voor een (fictief) bouwbedrijf, gebouwd met Vue 3. Met een hero, diensten, ' +
      'een projectenportfolio dat je kunt filteren op categorie en een mobiel menu.',
    mijnBijdrage: 'Solo project: ontwerp en volledige ontwikkeling.',
    tech: ['Vue 3', 'Vite', 'JavaScript', 'CSS'],
    afbeelding: '/project-buildicon.jpg',
    github: 'https://github.com/Marwanstanekzai/Builtconwebsite',
    live: '',
  },
  {
    titel: 'Portfolio website',
    beschrijving:
      'Deze website! Gebouwd met React en Vite: herbruikbare componenten, licht/donker thema, ' +
      'scroll-animaties en een responsive design voor mobiel en desktop.',
    mijnBijdrage: 'Solo project: ontwerp en ontwikkeling.',
    tech: ['React', 'Vite', 'CSS'],
    github: '',
    live: '',
  },
  // Nieuw project toevoegen? Kopieer een blok hierboven { ... }, plak het hier en pas het aan.
]

export const opleidingen = [
  {
    titel: 'Software Development – niveau 4',
    plek: 'MBO Utrecht',
    periode: '2025 – heden',
    beschrijving: 'Momenteel in jaar 2. Volgend schooljaar volg ik mijn stage.',
  },
  {
    titel: 'ICT – niveau 2',
    plek: 'MBO Utrecht',
    periode: '2024 – 2025',
    beschrijving: 'Basis van ICT: hardware, netwerken en software.',
  },
  {
    titel: 'Elektrotechniek – niveau 1',
    plek: 'ROC Midden Nederland',
    periode: '2023 – 2024',
    beschrijving: 'Mijn eerste stap in de techniek.',
  },
]

export const werkervaring = [
  {
    titel: 'E-commerce (eigen onderneming)',
    plek: 'Zelfstandig',
    periode: '2025 – heden',
    beschrijving: 'Online verkopen: productbeheer, webshop en klantcontact.',
  },
  {
    titel: 'Medewerker horeca',
    plek: 'Argentijns Restaurant, Maarssen',
    periode: '2022 – heden',
    beschrijving: 'Werken onder druk, samenwerken in een team en gastvrij met klanten omgaan.',
  },
  {
    titel: 'Telefoonreparateur',
    plek: 'Probello, Hilversum',
    periode: '2024 – 2025',
    beschrijving: 'Smartphones repareren, storingen opsporen en klanten adviseren.',
  },
]
