/**
 * The website pages whose wording, lists and photos can be edited in the admin panel: what each page's content
 * looks like, and the schema the editor, the server and the website read it with (see schema.ts).
 * The content the website launched with lives next to each page's data, in src/data/.
 * No runtime imports: the server functions in /api use this file too.
 */
import type { Field, LinesField, ListField, PageSchema, PhotoField, SelectField, TextField, ToggleField } from './schema.ts'

export type PageId = 'services' | 'about' | 'projects' | 'careers' | 'insights'

/* ---------------- Content shapes ---------------- */

/** Hero titles: each line of `heroTitle` is a line on the page; `heroAccent` is the coloured line after them. */

export interface ServiceEntry {
  /** Web address of the service's own page: /services/<category>/<id>. */
  id: string
  /** Sheet code drawn on the photo, e.g. "A-110". */
  code: string
  title: string
  /** Shorter name for compact lists (home-page cards, contact form). */
  shortTitle: string
  summary: string
  /** Longer description on the service's own page. */
  body: string
  /** Scope lines under the summary (three read best). */
  items: string[]
  /** Fuller scope in the "Full scope" panel, introduced by `detailIntro`. Empty: no panel. */
  detailIntro: string
  detailPoints: string[]
  image: string
  imageAlt: string
  /** CSS object-position for the photo crop; empty for centred. */
  imagePosition: string
}

export interface ServiceCategoryEntry {
  /** Web address: /services/<id>. */
  id: string
  code: string
  title: string
  /** One-sentence summary on the home-page and Services cards. */
  summary: string
  /** Scope line under the title in the Services sheet index. */
  scope: string
  headingLine1: string
  headingLine2: string
  intro: string
  /** Enquiry link on the category page. */
  cta: string
  /** Link label on the cards. */
  linkLabel: string
  image: string
  imageAlt: string
  services: ServiceEntry[]
}

export interface EngagementEntry {
  /** e.g. "Option A". */
  option: string
  /** Sheets covered, e.g. "B-200 · C-300". */
  scope: string
  title: string
  audience: string
  included: string[]
  cta: string
  /** Highlighted (dark) card. */
  featured: boolean
}

export interface FaqEntry {
  question: string
  answer: string
}

export interface ServicesContent {
  heroTitle: string
  heroAccent: string
  heroLead: string
  divisionsTitle: string
  divisionsIntro: string
  categories: ServiceCategoryEntry[]
  showEngagement: boolean
  engagementTitle: string
  engagementIntro: string
  engagement: EngagementEntry[]
  showFaq: boolean
  faqTitle: string
  faqIntro: string
  faqs: FaqEntry[]
}

export interface AboutContent {
  heroTitle: string
  heroAccent: string
  heroLead: string
  facts: { label: string; value: string }[]
  heroImage: string
  heroImageAlt: string
  heroCaption: string
  storyTitle: string
  calloutLabel: string
  calloutText: string
  story: string[]
  teamTitle: string
  teamSubtitle: string
  team: { name: string; role: string; bio: string; photo: string }[]
  principlesTitle: string
  principles: { title: string; text: string }[]
  credentialsTitle: string
  codesMeta: string
  codes: string[]
  codesText: string
  softwareMeta: string
  software: { name: string; use: string }[]
  memberships: string[]
  studioImage: string
  studioImageAlt: string
  studioCaption: string
  ctaTitle: string
  ctaAccent: string
  ctaText: string
}

export type Sector = 'residential' | 'commercial' | 'institutional' | 'industrial'

export interface GalleryEntry {
  image: string
  alt: string
  caption: string
}

export interface ProjectEntry {
  code: string
  /** Web address: /projects/<slug>. */
  slug: string
  name: string
  sector: Sector
  sectorLabel: string
  /** e.g. "Structural + MEP + Supervision" — also decides which scope cards the project page shows. */
  scope: string
  city: string
  image: string
  imageAlt: string
  imagePosition: string
  client: string
  area: string
  storeys: string
  structuralSystem: string
  status: string
  codes: string
  software: string
  duration: string
  headline: string
  brief: string
  approach: string
  outcome: string
  scopeStructural: string[]
  scopeMep: string[]
  scopeSupervision: string[]
  gallery: GalleryEntry[]
}

export interface ProjectsContent {
  heroTitle: string
  heroLead: string
  projects: ProjectEntry[]
  sectorsTitle: string
  sectors: { title: string; text: string; items: string[] }[]
}

export type RoleDiscipline = 'structural' | 'mep' | 'site' | 'bim'

export interface RoleEntry {
  /** Schedule reference, e.g. "R-01". */
  ref: string
  title: string
  discipline: RoleDiscipline
  experience: string
  location: string
  type: string
}

export interface CareersContent {
  heroTitle: string
  heroAccent: string
  heroLead: string
  heroImage: string
  heroImageAlt: string
  heroCaption: string
  whyTitle: string
  whyIntro: string
  whyJoin: { title: string; text: string }[]
  rolesTitle: string
  roles: RoleEntry[]
  noRolesText: string
  hiringTitle: string
  hiringIntro: string
  hiringSteps: { title: string; text: string }[]
  openTitle: string
  openText: string
  openImage: string
}

export interface InsightsContent {
  heroTitle: string
  heroSub: string
  heroText: string
  showNewsletter: boolean
  newsletterTitle: string
  newsletterText: string
}

export interface PageContent {
  services: ServicesContent
  about: AboutContent
  projects: ProjectsContent
  careers: CareersContent
  insights: InsightsContent
}

/* ---------------- Field helpers ---------------- */

type Opts<F> = Partial<Omit<F, 'kind' | 'key' | 'label'>>

const text = (key: string, label: string, max: number, o: Opts<TextField> = {}): TextField => ({ kind: 'text', key, label, max, ...o })
const area = (key: string, label: string, max: number, o: Opts<TextField> = {}): TextField =>
  text(key, label, max, { multiline: true, rows: 3, ...o })
const lines = (key: string, label: string, max: number, maxItems: number, o: Opts<LinesField> = {}): LinesField => ({
  kind: 'lines',
  key,
  label,
  max,
  maxItems,
  ...o,
})
const photo = (key: string, label: string, o: Opts<PhotoField> = {}): PhotoField => ({ kind: 'photo', key, label, ...o })
const toggle = (key: string, label: string, o: Opts<ToggleField> = {}): ToggleField => ({ kind: 'toggle', key, label, ...o })
const select = (key: string, label: string, options: SelectField['options'], o: Opts<SelectField> = {}): SelectField => ({
  kind: 'select',
  key,
  label,
  options,
  ...o,
})
const list = (key: string, label: string, itemLabel: string, titleKey: string, maxItems: number, fields: Field[], o: Opts<ListField> = {}): ListField => ({
  kind: 'list',
  key,
  label,
  itemLabel,
  titleKey,
  maxItems,
  fields,
  ...o,
})

const heroTitle = (example: string) =>
  area('heroTitle', 'Page title', 120, { rows: 2, required: true, hint: `Each line here is a line on the page, e.g. “${example}”.` })
const heroAccent = () => text('heroAccent', 'Coloured last line of the title', 60)
const altText = (key: string, label = 'Describe the photo') =>
  text(key, label, 200, { hint: 'Read aloud to visitors who can’t see the photo, and used by Google.' })

const cropOptions = [
  { value: '', label: 'Centre' },
  { value: 'center 20%', label: 'Top' },
  { value: 'center 35%', label: 'Upper middle' },
  { value: 'center 65%', label: 'Lower middle' },
  { value: 'center 80%', label: 'Bottom' },
]
const crop = (key = 'imagePosition') =>
  select(key, 'Photo crop', cropOptions, { short: true, hint: 'Which part of the photo stays in view when it is cropped.' })

/* ---------------- Services ---------------- */

const serviceFields: Field[] = [
  text('title', 'Service name', 120, { required: true }),
  text('shortTitle', 'Short name', 60, { short: true, hint: 'For short lists: home page and contact form. Leave empty to use the full name.' }),
  text('code', 'Sheet code', 16, { short: true, placeholder: 'e.g. A-130', hint: 'Drawn on the photo.' }),
  text('id', 'Web address', 80, {
    short: true,
    slugFrom: 'title',
    unique: true,
    hint: 'The end of the page address. Left empty, it is made from the name. Changing it breaks old links.',
  }),
  area('summary', 'Summary', 400, { required: true, hint: 'Shown on the service card and at the top of its page.' }),
  area('body', 'Description', 2000, { rows: 6, hint: 'The main text on the service’s own page.' }),
  lines('items', 'Scope lines', 120, 6, { hint: 'Listed under the summary. Three read best.', addLabel: 'Add scope line' }),
  area('detailIntro', '“Full scope” introduction', 300, { rows: 2, hint: 'Optional. Introduces the full scope list below.' }),
  lines('detailPoints', 'Full scope', 300, 20, {
    hint: 'Optional. Opens from a “Full scope” button on the card. Leave empty for no button.',
    addLabel: 'Add scope point',
  }),
  photo('image', 'Photo'),
  altText('imageAlt'),
  crop(),
]

const categoryFields: Field[] = [
  text('title', 'Category name', 60, { required: true }),
  text('code', 'Sheet code', 16, { short: true, placeholder: 'e.g. A-100' }),
  text('id', 'Web address', 60, {
    short: true,
    slugFrom: 'title',
    unique: true,
    hint: 'The end of the page address, e.g. “audit” → /services/audit. Changing it breaks old links.',
  }),
  text('scope', 'Scope line', 120, { short: true, hint: 'Under the name in the services index, e.g. “Structural audit · NDT”.' }),
  area('summary', 'Summary', 400, { required: true, hint: 'On the home page and the Services page cards.' }),
  text('headingLine1', 'Category page heading — line 1', 80),
  text('headingLine2', 'Category page heading — line 2', 80),
  area('intro', 'Category page introduction', 600),
  text('cta', 'Enquiry link text', 60, { short: true, placeholder: 'e.g. Request an audit' }),
  text('linkLabel', 'Card link text', 60, { short: true, placeholder: 'e.g. Explore audit' }),
  photo('image', 'Category photo'),
  altText('imageAlt'),
  list('services', 'Services', 'Service', 'title', 20, serviceFields, { minItems: 1, subtitleKey: 'code' }),
]

const servicesSchema: PageSchema = {
  sections: [
    {
      title: 'Top of the page',
      fields: [heroTitle('Design, audit / and construction — under'), heroAccent(), area('heroLead', 'Introduction', 400)],
    },
    {
      title: 'Service categories',
      intro:
        'Each category has its own page listing its services, and each service has a page of its own. Design, Audit and Construction always come first on the website, in that order; categories you add follow in the order here.',
      fields: [
        text('divisionsTitle', 'Section title', 80),
        area('divisionsIntro', 'Section introduction', 300, { rows: 2 }),
        list('categories', 'Categories', 'Category', 'title', 8, categoryFields, { minItems: 1, subtitleKey: 'code' }),
      ],
    },
    {
      title: 'Ways to engage us',
      fields: [
        toggle('showEngagement', 'Show this section on the Services page'),
        text('engagementTitle', 'Section title', 80),
        area('engagementIntro', 'Section introduction', 300, { rows: 2 }),
        list('engagement', 'Options', 'Option', 'title', 4, [
          text('title', 'Title', 60, { required: true }),
          text('option', 'Label', 30, { short: true, placeholder: 'e.g. Option A' }),
          text('scope', 'Sheets covered', 60, { short: true, placeholder: 'e.g. B-200 · C-300' }),
          text('cta', 'Link text', 60, { short: true }),
          area('audience', 'Who it’s for', 300),
          lines('included', 'Included', 120, 8, { addLabel: 'Add item' }),
          toggle('featured', 'Highlight this option (dark card)'),
        ]),
      ],
    },
    {
      title: 'Questions and answers',
      fields: [
        toggle('showFaq', 'Show this section on the Services page'),
        area('faqTitle', 'Section title', 80, { rows: 2, hint: 'Each line here is a line on the page.' }),
        area('faqIntro', 'Section introduction', 300, { rows: 2 }),
        list('faqs', 'Questions', 'Question', 'question', 20, [
          text('question', 'Question', 200, { required: true }),
          area('answer', 'Answer', 1200, { required: true, rows: 4 }),
        ]),
      ],
    },
  ],
}

/* ---------------- About ---------------- */

const aboutSchema: PageSchema = {
  sections: [
    {
      title: 'Top of the page',
      fields: [
        heroTitle('We engineer / buildings to be'),
        heroAccent(),
        area('heroLead', 'Introduction', 400),
        list('facts', 'Facts under the introduction', 'Fact', 'label', 4, [
          text('label', 'Label', 30, { short: true, required: true, placeholder: 'e.g. Established' }),
          text('value', 'Value', 60, { short: true }),
        ]),
        photo('heroImage', 'Photo'),
        altText('heroImageAlt'),
        text('heroCaption', 'Photo caption', 120),
      ],
    },
    {
      title: 'Our story',
      fields: [
        text('storyTitle', 'Title', 120),
        text('calloutLabel', 'Callout label', 60, { short: true }),
        area('calloutText', 'Callout text', 300, { rows: 2 }),
        lines('story', 'Story', 1200, 6, { multiline: true, addLabel: 'Add paragraph' }),
      ],
    },
    {
      title: 'Our team',
      intro: 'Each person has a tab; the first one is open when the page loads.',
      // New keys, not the former “leadershipTitle” and “leaders”: an About page saved before this section
      // changed shows the new team, and keeps everything else that was saved (see conform in schema.ts).
      fields: [
        text('teamTitle', 'Section title', 120),
        text('teamSubtitle', 'Line under the title', 160),
        list('team', 'People', 'Person', 'name', 12, [
          text('name', 'Name', 80, { short: true, required: true }),
          text('role', 'Role', 80, { short: true, required: true }),
          area('bio', 'About this person', 1200, { hint: 'Optional. Use only text this person has approved.' }),
          photo('photo', 'Portrait', { optional: true, hint: 'Optional. Use only a confirmed photo of this person. Upright photos crop best.' }),
        ], { subtitleKey: 'role' }),
      ],
    },
    {
      title: 'Principles',
      fields: [
        text('principlesTitle', 'Section title', 80),
        list('principles', 'Principles', 'Principle', 'title', 8, [
          text('title', 'Title', 80, { required: true }),
          area('text', 'Text', 400),
        ]),
      ],
    },
    {
      title: 'Credentials',
      fields: [
        text('credentialsTitle', 'Section title', 120),
        text('codesMeta', 'Codes — label', 40, { short: true, placeholder: 'e.g. IS · NBC · ECBC' }),
        lines('codes', 'Design codes', 30, 16, { addLabel: 'Add code' }),
        area('codesText', 'Codes — text', 400),
        text('softwareMeta', 'Software — label', 40, { short: true }),
        list('software', 'Software', 'Program', 'name', 12, [
          text('name', 'Name', 40, { short: true, required: true }),
          text('use', 'Used for', 60, { short: true }),
        ]),
        lines('memberships', 'Memberships', 120, 6, {
          hint: 'Professional bodies. While empty, two placeholder boxes are shown.',
          addLabel: 'Add membership',
        }),
      ],
    },
    {
      title: 'Studio photo and closing section',
      fields: [
        photo('studioImage', 'Studio photo'),
        altText('studioImageAlt'),
        text('studioCaption', 'Photo caption', 120),
        text('ctaTitle', 'Closing title', 80),
        text('ctaAccent', 'Closing title — coloured part', 60),
        area('ctaText', 'Closing text', 400),
      ],
    },
  ],
}

/* ---------------- Projects ---------------- */

const sectorOptions: { value: Sector; label: string }[] = [
  { value: 'residential', label: 'Residential' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'institutional', label: 'Institutional' },
  { value: 'industrial', label: 'Industrial' },
]

const projectFields: Field[] = [
  text('name', 'Project name', 120, { required: true }),
  text('code', 'Project number', 16, { short: true, placeholder: 'e.g. P-10' }),
  text('slug', 'Web address', 80, {
    short: true,
    slugFrom: 'name',
    unique: true,
    hint: 'The end of the page address. Left empty, it is made from the name.',
  }),
  text('city', 'City', 60, { short: true }),
  select('sector', 'Sector', sectorOptions, { short: true, hint: 'Used by the filter on the Projects page.' }),
  text('sectorLabel', 'Building type', 60, { short: true, placeholder: 'e.g. Residential high-rise' }),
  text('scope', 'SPC scope', 80, {
    short: true,
    placeholder: 'e.g. Structural + MEP + Supervision',
    hint: 'Mention “Structural”, “MEP” or “Supervision” to show those scope cards on the project page.',
  }),
  photo('image', 'Main photo'),
  altText('imageAlt'),
  crop(),
  text('client', 'Client', 120, { short: true }),
  text('status', 'Status', 60, { short: true, placeholder: 'e.g. Completed 2023' }),
  text('duration', 'Duration', 40, { short: true }),
  text('area', 'Built-up area', 60, { short: true }),
  text('storeys', 'Storeys', 40, { short: true }),
  text('structuralSystem', 'Structural system', 120, { short: true }),
  text('codes', 'Design codes', 200),
  text('software', 'Software', 120),
  area('headline', 'Case study headline', 200, { rows: 2, hint: 'The engineering problem the project solved.' }),
  area('brief', 'The brief', 1200),
  area('approach', 'Our approach', 1200),
  area('outcome', 'The outcome', 1200),
  lines('scopeStructural', 'Scope — structural design', 160, 6, { addLabel: 'Add point' }),
  lines('scopeMep', 'Scope — MEP design', 160, 6, { addLabel: 'Add point' }),
  lines('scopeSupervision', 'Scope — site supervision', 160, 6, { addLabel: 'Add point' }),
  list('gallery', 'Gallery', 'Photo', 'caption', 3, [
    photo('image', 'Photo'),
    altText('alt'),
    text('caption', 'Caption', 120),
  ], { hint: 'Three photos read best: one tall, two stacked.' }),
]

const projectsSchema: PageSchema = {
  sections: [
    {
      title: 'Top of the page',
      fields: [text('heroTitle', 'Page title', 60, { required: true }), area('heroLead', 'Introduction', 400)],
    },
    {
      title: 'Projects',
      intro:
        'Each project has a case-study page of its own. The first three also appear on the home page. Empty case-study details are left off the page.',
      fields: [list('projects', 'Projects', 'Project', 'name', 40, projectFields, { minItems: 1, subtitleKey: 'sectorLabel' })],
    },
    {
      title: 'Sectors',
      fields: [
        text('sectorsTitle', 'Section title', 120),
        list('sectors', 'Sectors', 'Sector', 'title', 6, [
          text('title', 'Title', 60, { required: true }),
          area('text', 'Text', 400),
          lines('items', 'Highlights', 120, 6, { addLabel: 'Add highlight' }),
        ]),
      ],
    },
  ],
}

/* ---------------- Careers ---------------- */

const careersSchema: PageSchema = {
  sections: [
    {
      title: 'Top of the page',
      fields: [
        heroTitle('Engineering / that gets'),
        heroAccent(),
        area('heroLead', 'Introduction', 400),
        photo('heroImage', 'Photo'),
        altText('heroImageAlt'),
        text('heroCaption', 'Photo caption', 120),
      ],
    },
    {
      title: 'Why join',
      fields: [
        text('whyTitle', 'Section title', 80),
        area('whyIntro', 'Section introduction', 300, { rows: 2 }),
        list('whyJoin', 'Reasons', 'Reason', 'title', 6, [text('title', 'Title', 80, { required: true }), area('text', 'Text', 400)]),
      ],
    },
    {
      title: 'Open roles',
      intro: 'Visitors apply by email: the “Apply” link opens an email to the careers address with the role in the subject.',
      fields: [
        text('rolesTitle', 'Section title', 80),
        list('roles', 'Roles', 'Role', 'title', 30, [
          text('title', 'Role', 120, { required: true }),
          text('ref', 'Reference', 16, { short: true, placeholder: 'e.g. R-06' }),
          select('discipline', 'Discipline', [
            { value: 'structural', label: 'Structural' },
            { value: 'mep', label: 'MEP' },
            { value: 'site', label: 'Site' },
            { value: 'bim', label: 'BIM' },
          ], { short: true }),
          text('experience', 'Experience', 40, { short: true, placeholder: 'e.g. 3–5 yrs' }),
          text('location', 'Location', 60, { short: true }),
          text('type', 'Type', 40, { short: true, placeholder: 'e.g. Full-time' }),
        ], { subtitleKey: 'ref' }),
        area('noRolesText', 'Message when a discipline has no open roles', 200, { rows: 2 }),
      ],
    },
    {
      title: 'Hiring process',
      fields: [
        text('hiringTitle', 'Section title', 80),
        area('hiringIntro', 'Section introduction', 300, { rows: 2 }),
        list('hiringSteps', 'Steps', 'Step', 'title', 8, [text('title', 'Title', 80, { required: true }), area('text', 'Text', 400)]),
      ],
    },
    {
      title: 'Closing banner',
      fields: [text('openTitle', 'Title', 80), area('openText', 'Text', 400), photo('openImage', 'Photo')],
    },
  ],
}

/* ---------------- Insights ---------------- */

const insightsSchema: PageSchema = {
  sections: [
    {
      title: 'Top of the page',
      intro: 'Posts themselves are written and published under Blog.',
      fields: [
        text('heroTitle', 'Page title', 60, { required: true }),
        text('heroSub', 'Subtitle', 120),
        area('heroText', 'Introduction', 400),
      ],
    },
    {
      title: 'Newsletter sign-up',
      fields: [
        toggle('showNewsletter', 'Show the newsletter sign-up at the bottom of the page'),
        text('newsletterTitle', 'Title', 80),
        area('newsletterText', 'Text', 300, { rows: 2 }),
      ],
    },
  ],
}

export const pageSchemas: Record<PageId, PageSchema> = {
  services: servicesSchema,
  about: aboutSchema,
  projects: projectsSchema,
  careers: careersSchema,
  insights: insightsSchema,
}

/** Editor list in the admin panel, in menu order. */
export const pages: { id: PageId; title: string; path: string; intro: string }[] = [
  {
    id: 'services',
    title: 'Services',
    path: '/services',
    intro:
      'The service categories and every service in them, plus the rest of the Services page. Add a service with “Add service” under its category.',
  },
  { id: 'about', title: 'About', path: '/about', intro: 'The story, team, principles and credentials on the About page.' },
  {
    id: 'projects',
    title: 'Projects',
    path: '/projects',
    intro: 'The project list and each project’s case study. Add a project with “Add project” at the end of the list.',
  },
  { id: 'careers', title: 'Careers', path: '/careers', intro: 'Open roles, the hiring process and the rest of the Careers page.' },
  { id: 'insights', title: 'Insights', path: '/insights', intro: 'The wording around the blog posts on the Insights page.' },
]

export const isPageId = (v: unknown): v is PageId => typeof v === 'string' && Object.hasOwn(pageSchemas, v)
