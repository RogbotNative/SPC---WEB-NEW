import { photo } from '../assets'
import type { ServiceCategoryEntry, ServiceEntry, ServicesContent } from '../cms/pages'
import { getPage } from '../cms/runtime'

/* ------------------------------------------------------------------
   Services — the three core categories, always shown in this order: Design, Audit, Construction
   (see CATEGORY_ORDER below). Sheet codes: B-200 Design, A-100 Audit, C-300 Construction.
   Categories, services and their descriptions follow SPC's previous website (spcservices.in/service);
   the summaries and scope lines are written for this design.
   Everything here can be edited, and services added, from the admin panel (/admin → Services):
   this is the content the site launched with, used until the page is first saved there.
   Photos are names from the image registry (src/assets/index.ts) or uploaded photo addresses.
   ------------------------------------------------------------------ */

export const defaultServicesContent: ServicesContent = {
  heroTitle: 'Design, audit\nand construction — under',
  heroAccent: 'one roof.',
  heroLead:
    'Three divisions, one consultancy: from designing and engineering a new building to auditing and testing one that already stands.',

  divisionsTitle: 'Three divisions',
  divisionsIntro:
    'Each division runs its own team and its own drawings — and they work from the same model when a project needs more than one.',

  categories: [
    {
      id: 'design',
      code: 'B-200',
      title: 'Design',
      summary:
        'Fire and life safety, electrical, and gas and utility systems — designed by our in-house design division and coordinated in one BIM model.',
      scope: 'Fire · Electrical · Gas & utility · BIM',
      headingLine1: 'Designed together.',
      headingLine2: 'Coordinated in one model.',
      intro:
        'We cater for all three sectors — residential, commercial and industrial. Fire and life safety, electrical, and gas and utility systems from our design division are built into one BIM model, so services are coordinated with each other and with the frame before anything reaches site.',
      cta: 'Discuss a design scope',
      linkLabel: 'Explore design',
      image: 'drafting',
      imageAlt: 'Engineer marking up a drawing at a desk',
      services: [
        {
          id: 'fire-life-safety',
          code: 'B-210',
          title: 'Fire and life safety system',
          shortTitle: 'Fire & life safety',
          summary:
            'Detection, protection and life-safety systems laid out with the building — from sprinkler and hydrant networks to fire alarms and pump rooms.',
          body: 'Our fire and life safety solutions are designed to safeguard lives and property. We carry out comprehensive risk assessments, design fire suppression systems, and develop emergency response plans. The approach is built around full compliance with national and international safety regulations, so that buildings meet the standards expected of them and keep meeting them in use.',
          items: ['Sprinkler & hydrant systems', 'Fire alarm & detection', 'Pump room & tank sizing'],
          detailIntro: '',
          detailPoints: [],
          image: 'fireCeiling',
          imageAlt: 'Concrete soffit with red fire sprinkler mains and cable trays',
          imagePosition: '',
        },
        {
          id: 'electrical-engineering',
          code: 'B-220',
          title: 'Electrical engineering',
          shortTitle: 'Electrical engineering',
          summary:
            'Power, lighting and low-voltage systems, from load calculations and single-line diagrams to coordinated layouts.',
          body: 'Our electrical engineering work covers the design and execution of reliable, energy-efficient electrical systems: power distribution, lighting design, electrical automation and safety compliance. We prioritise sustainability, integrating smart energy solutions that improve efficiency while meeting regulatory standards.',
          items: ['Load calculations & SLDs', 'Lighting & small power layouts', 'ELV: CCTV, access control & data'],
          detailIntro: '',
          detailPoints: [],
          image: 'panelTesting',
          imageAlt: 'Electrician testing breakers in a distribution panel',
          imagePosition: '',
        },
        {
          id: 'gas-utility-distribution',
          code: 'B-230',
          title: 'Gas & utility distribution system',
          shortTitle: 'Gas & utility distribution',
          summary:
            'Gas and utility piping networks, sized for demand and routed with the structure and the other services in mind.',
          body: 'Our gas and utility distribution work focuses on designing efficient gas supply and utility distribution networks, and on integrating pipelines, safety mechanisms and distribution systems cleanly into residential, commercial and industrial projects. Compliance with safety regulations is the starting point, not an afterthought.',
          items: ['Gas piping & distribution', 'Utility piping networks', 'Pipe sizing & routing'],
          detailIntro: '',
          detailPoints: [],
          image: 'officeServices',
          imageAlt: 'Office floor with exposed pipes and ducts below the slab',
          imagePosition: '',
        },
        {
          id: 'bim-modeling',
          code: 'B-240',
          title: 'BIM modeling',
          shortTitle: 'BIM modeling',
          summary:
            'Building information models that bring the structure and every service into one coordinated 3D model — for clash detection, quantities and drawings.',
          body: 'We use Building Information Modeling to deliver 3D models that support every phase of construction. The models are detailed and data-rich, integrating architectural, structural and MEP components so that everyone involved works from the same picture. Better visualisation means fewer design errors and smoother workflows, which shows up as efficiency, cost savings and quality — on projects from single residential developments to complex commercial structures.',
          items: ['3D models of structure & services', 'Clash detection & coordination', 'Drawings & quantities from the model'],
          detailIntro: '',
          detailPoints: [],
          image: 'drawingsDesk',
          imageAlt: 'Engineer working on technical drawings at a desk, seen from above',
          imagePosition: '',
        },
        {
          id: 'design-division',
          code: 'B-250',
          title: 'SP Consulting Services – Design Division',
          shortTitle: 'Design division',
          summary:
            'Our in-house design team — taking projects from concept to construction drawings, with every discipline coordinated in one place.',
          body: 'The design division specialises in structural design and MEP system design, for residential, commercial, industrial and institutional projects alike. By bringing current technology together with established best practice, we make sure every design meets the standards expected of it for safety, efficiency and function.',
          items: ['Concept & scheme design', 'Multi-disciplinary coordination', 'Construction drawing sets'],
          detailIntro:
            'Structural and MEP design for residential, commercial, industrial and institutional projects, which also covers:',
          detailPoints: [
            'Recording and documenting the MEP systems of an existing building',
            'Geotechnical investigation to inform foundation and structural decisions',
            'Pile load and plate load testing in support of the design',
          ],
          image: 'modernBuilding',
          imageAlt: 'Contemporary building with an angular glass facade',
          imagePosition: '',
        },
      ],
    },
    {
      id: 'audit',
      code: 'A-100',
      title: 'Audit',
      summary:
        'Structural audits, stability certificates and non-destructive tests — an independent check on how a building is really performing, and on the ground under it.',
      scope: 'Structural audit · Certification · NDT',
      headingLine1: 'Tested on site.',
      headingLine2: 'Certified on paper.',
      intro:
        'Independent structural audits of existing buildings, backed by non-destructive tests, geotechnical investigation and measured surveys on site — so decisions on repair, strengthening and certification rest on evidence, not guesswork.',
      cta: 'Request an audit',
      linkLabel: 'Explore audit',
      image: 'siteEngineers',
      imageAlt: 'Engineers in hard hats walking a construction site',
      services: [
        {
          id: 'structural-audit',
          code: 'A-110',
          title: 'Structural audit & structural certification',
          shortTitle: 'Structural audit & certification',
          summary:
            'A structured assessment of an existing building — inspection, testing and analysis — to establish its condition and safety, leading to a structural stability certificate and clear repair recommendations.',
          body: 'SP Consulting Services is run by a team of experienced engineers with extensive knowledge of non-destructive testing on RC and steel structures, geotechnical investigation, pile load and plate load testing, and the other allied services of civil engineering. We provide professional engineering testing and consultancy services for all kinds of infrastructure projects.',
          items: [
            'Non-destructive & semi-destructive testing',
            'Geotechnical investigation & load tests',
            'Topographical & as-built surveys',
          ],
          detailIntro: 'Testing and consultancy services for all kinds of infrastructure projects:',
          detailPoints: [
            'Non-destructive testing (NDT) of RC and steel structures',
            'Semi-destructive testing (SD) of RC and steel structures',
            'Geotechnical investigation: soil test with foundation recommendation, by manual auger or by rig (calyx) boring',
            'Plate load test',
            'Pile load test',
            'Topographical land survey and as-built survey of the building',
          ],
          image: 'apartments',
          imageAlt: 'Facade of an occupied concrete apartment block',
          imagePosition: 'center 35%',
        },
        {
          id: 'non-destructive-tests',
          code: 'A-120',
          title: 'Non-destructive tests',
          shortTitle: 'Non-destructive tests',
          summary:
            'On-site tests that gauge the strength and quality of concrete and locate its reinforcement — without cutting into or damaging the structure.',
          body: 'Non-destructive and semi-destructive testing establishes the condition of concrete and steel without taking a structure apart, which matters most in a building that is still occupied and in use. Several tests are read alongside one another — strength, cover, corrosion potential and carbonation depth — so that an assessment never rests on a single reading.',
          items: ['Rebound hammer test', 'Cover meter test', 'Ultrasonic pulse velocity test'],
          detailIntro: 'Due diligence for structural stability includes:',
          detailPoints: [
            'Study of the structural system of the existing building and its present loading condition',
            'Extraction of concrete core samples from identified RC members, to assess the compressive strength and density of in-situ concrete',
            'Ultrasonic Pulse Velocity Test (UPVT) on typical RC columns and beams, to assess the quality of in-situ concrete',
            'Rebound Hammer Test (RHT) on typical RC slabs, to assess the surface hardness and strength of the concrete near the surface',
            'Cover Meter Study (CMT) on typical RC members, to map the peripheral reinforcement and the cover provided',
            'Half-Cell Potential Test, to evaluate the corrosion potential of reinforcement in slabs, beams and columns',
            'Carbonation test on RC members, to assess the depth of carbonation in the cover concrete',
            'Ultrasonic thickness gauge test on structural steel members, to assess their remaining thickness',
            'Dye Penetration Test (DPT) on welded joints, to assess the quality of the weld',
            'Restoration, rehabilitation and strengthening measures where the assessment finds a deficiency',
          ],
          image: 'concreteFrame',
          imageAlt: 'Bare concrete columns and slabs of a building frame',
          imagePosition: 'center 35%',
        },
      ],
    },
    {
      id: 'construction',
      code: 'C-300',
      title: 'Construction',
      summary:
        'Public health and HVAC & mechanical engineering — sized from first principles and routed around the structure, not through it.',
      scope: 'Public health · HVAC · Mechanical',
      headingLine1: 'Sized to the load.',
      headingLine2: 'Routed around the frame.',
      intro:
        'Public health and HVAC & mechanical systems designed alongside the structure — so shafts, plant rooms and ceiling voids are sized for what has to fit in them.',
      cta: 'Discuss a services scope',
      linkLabel: 'Explore construction',
      image: 'craneFrame',
      imageAlt: 'Building frame under construction with tower cranes overhead',
      services: [
        {
          id: 'public-health-engineering',
          code: 'C-310',
          title: 'Public health engineering',
          shortTitle: 'Public health engineering',
          summary:
            'Water supply, drainage and treatment systems sized for how the building will be used, and routed in step with the structure.',
          body: 'We specialise in public health engineering, making sure buildings are equipped with efficient and sustainable water supply, drainage and sanitation systems. Our solutions focus on hygiene, on optimising water use, and on maintaining safety standards across every type of building project — with high-quality engineering tailored to what each project actually needs.',
          items: ['Water supply & storage', 'Drainage & rainwater systems', 'STP & WTP sizing'],
          detailIntro: '',
          detailPoints: [],
          image: 'plantRoom',
          imageAlt: 'Pump room with a motor and stainless-steel pipework',
          imagePosition: '',
        },
        {
          id: 'hvac-mechanical-engineering',
          code: 'C-320',
          title: 'HVAC and mechanical engineering',
          shortTitle: 'HVAC & mechanical',
          summary:
            'Air-conditioning and ventilation designed from heat-load calculations up, with ducts, plant and equipment coordinated with the frame.',
          body: 'Our HVAC and mechanical engineering services focus on creating energy-efficient heating, ventilation and air-conditioning systems. We cover system design, implementation and maintenance, to deliver sound indoor air quality, climate control and sustainability in residential, commercial and industrial buildings.',
          items: ['Heat load calculations', 'System selection & duct design', 'Car park & kitchen ventilation'],
          detailIntro: '',
          detailPoints: [],
          image: 'hvacUnit',
          imageAlt: 'Air-handling unit and ductwork suspended under a glazed roof',
          imagePosition: '',
        },
      ],
    },
  ],

  /* Copy from the approved Services design; [bracketed] text is a placeholder. */
  showEngagement: true,
  engagementTitle: 'Three ways to engage us',
  engagementIntro: 'Every engagement is scoped in writing before work starts — for structure, MEP or both.',
  engagement: [
    {
      option: 'Option A',
      scope: 'B-200 · C-300',
      title: 'Design',
      audience:
        'Developers and architects with a contractor or PMC already on site, who need a complete, coordinated drawing set.',
      included: [
        'Design basis & scheme options',
        'Detailed structural and/or MEP design',
        'GFC drawings, specifications & BOQ',
        'Site queries answered from the studio',
      ],
      cta: 'Discuss a design scope',
      featured: false,
    },
    {
      option: 'Option B',
      scope: 'B-200 · C-300 · Site',
      title: 'Design + supervision',
      audience:
        'Owners who want one consultant accountable for the design and its execution, from first sketch to handover.',
      included: [
        'Everything in Design',
        'Stage inspections & pour approvals',
        'Shop drawing & RFI review',
        'Testing, commissioning & handover',
      ],
      cta: 'Discuss a full scope',
      featured: true,
    },
    {
      option: 'Option C',
      scope: 'A-100 · Proof check',
      title: 'Review & audit',
      audience:
        'Owners, developers and apartment associations who need an independent check of a design or an existing building.',
      included: [
        'Proof checking & design vetting',
        'Structural audit of existing buildings',
        'Non-destructive tests & condition reports',
        'Retrofit & strengthening design',
      ],
      cta: 'Request a review',
      featured: false,
    },
  ],

  showFaq: true,
  faqTitle: 'Questions,\nanswered.',
  faqIntro:
    'Short answers to what clients ask before appointing a structural and MEP consultant. For anything else, write to us.',
  faqs: [
    {
      question: 'Can you work from our architect’s drawings?',
      answer:
        'Yes. Most projects begin with the architect’s plans, sections and elevations, along with the soil investigation report. We review them at the brief stage and flag anything that affects the structure or services before scheme design begins.',
    },
    {
      question: 'Can we appoint you for only structure or only MEP?',
      answer:
        'Yes. Each discipline can be appointed on its own. Where another consultant handles the other discipline, we share our drawings and design assumptions with them and coordinate through the architect.',
    },
    {
      question: 'Do you prepare BOQs and tender documents?',
      answer:
        'Yes. BOQs and specifications are issued with the good-for-construction drawings, so contractors price the same scope on the same basis. Technical tender documents for structural and MEP packages can be included in the scope.',
    },
    {
      question: 'How often will your engineers visit site?',
      answer:
        'Visits are tied to agreed construction stages — reinforcement before each pour, for example, and MEP installations before they are closed in. Frequency is [as agreed in scope]: periodic visits, or a full-time engineer on site.',
    },
    {
      question: 'Do you support statutory approvals?',
      answer:
        'We prepare the structural and MEP drawings, calculations and certificates that approval authorities typically ask for, and respond to their queries. The extent of this support depends on the project and the authority [confirm scope].',
    },
  ],
}

/* ------------------------------------------------------------------ */

/** One service, as the website shows it: photo resolved to an address, short name filled in. */
export type Service = ServiceEntry
export type ServiceCategory = ServiceCategoryEntry

/** The core categories come first, in this order, however they were saved; any added in the admin panel follow. */
const CATEGORY_ORDER = ['design', 'audit', 'construction']
const rank = (id: string) => (CATEGORY_ORDER.includes(id) ? CATEGORY_ORDER.indexOf(id) : CATEGORY_ORDER.length)

/** The page title the site launched with. Saved unedited along with other changes, it still gets the new order. */
const FORMER_HERO_TITLE = 'Audit, design\nand construction\u00a0— under'

const saved = getPage('services', defaultServicesContent)

/** The Services page as edited in the admin panel (or as launched). */
export const servicesPage: ServicesContent = {
  ...saved,
  heroTitle: saved.heroTitle === FORMER_HERO_TITLE ? defaultServicesContent.heroTitle : saved.heroTitle,
  categories: [...saved.categories].sort((a, b) => rank(a.id) - rank(b.id)),
}

export const serviceCategories: ServiceCategory[] = servicesPage.categories.map((c) => ({
  ...c,
  image: photo(c.image),
  services: c.services.map((sv) => ({ ...sv, shortTitle: sv.shortTitle || sv.title, image: photo(sv.image) })),
}))

/** Every service in page order — used for the contact form's "Services needed" options. */
export const allServices: Service[] = serviceCategories.flatMap((c) => c.services)

/** Look up a category by its URL segment, e.g. /services/audit. */
export const findCategory = (id: string | undefined): ServiceCategory | undefined =>
  serviceCategories.find((c) => c.id === id)

/** Look up a service and its category by their URL segments, e.g. /services/audit/non-destructive-tests. */
export function findService(categoryId: string | undefined, serviceId: string | undefined) {
  const category = findCategory(categoryId)
  const service = category?.services.find((sv) => sv.id === serviceId)
  return service && category ? { category, service } : undefined
}

/* ------------------------------------------------------------------
   Engineering disciplines on project case studies ("Scope by discipline" and the hero tags).
   ------------------------------------------------------------------ */

export type DisciplineId = 'structural' | 'mep' | 'supervision'

export interface Discipline {
  id: DisciplineId
  code: string
  title: string
}

export const disciplines: Discipline[] = [
  { id: 'structural', code: 'S-100', title: 'Structural design' },
  { id: 'mep', code: 'M-200', title: 'MEP design' },
  { id: 'supervision', code: 'C-300', title: 'Site supervision' },
]
