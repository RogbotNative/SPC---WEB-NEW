import { photo } from '../assets'
import type { AboutContent } from '../cms/pages'
import { getPage } from '../cms/runtime'
import { site } from '../config/site'

/**
 * About page — editable from the admin panel (/admin → About). This is the content the site launched with,
 * used until the page is first saved there. [Bracketed] text is a placeholder to confirm with SPC.
 */
export const defaultAboutContent: AboutContent = {
  heroTitle: 'We engineer\nbuildings to be',
  heroAccent: 'simpler to build.',
  heroLead:
    'SP Consulting Services is a structural and MEP engineering consultancy. We design the frame and the services that run through it — then stay on site until both are built as drawn.',
  facts: [
    { label: 'Established', value: '[YEAR]' },
    { label: 'Office', value: site.contact.city },
    { label: 'Scope', value: 'Design + supervision' },
  ],
  heroImage: 'concreteFrame',
  heroImageAlt: 'Bare reinforced concrete frame of a building under construction',
  heroCaption: 'Fig. 01 — RCC frame, [Project name]',

  storyTitle: 'The drawing should make the site easier.',
  calloutLabel: 'Independent consultant',
  calloutText: 'We design and supervise. We do not build — so on site, our only interest is that the work matches the drawings.',
  story: [
    'SP Consulting Services was set up in [YEAR] by [Founder name] to fix a familiar problem: structure, building services and site supervision handled by three different firms, each working from its own assumptions — and the site left to reconcile them.',
    'We bring all three under one accountable consultant. The engineers who size the frame also route the services through it, and the same team checks the work on site — so questions are answered by people who know why the drawing says what it says.',
  ],

  principlesTitle: 'How we work',
  principles: [
    {
      title: 'Simple is engineered',
      text: 'Simplicity is the result of analysis, not the absence of it. We run the numbers until the most buildable answer is also the safe one.',
    },
    {
      title: 'One coordinated set',
      text: 'Structure and services are designed from one set of assumptions. Beam depths, shafts and sleeves are agreed before any sheet is issued.',
    },
    {
      title: 'On site, not only on paper',
      text: 'Our engineers inspect at every critical stage, from reinforcement to commissioning. What is built is checked against what was drawn.',
    },
    {
      title: 'Codes are the floor',
      text: 'IS codes are the minimum we design to, not the target. Every design basis report states its assumptions, so nothing is hidden.',
    },
  ],

  /* Names, roles and order confirmed by SPC. Add a bio or portrait only once SPC has approved it. */
  teamTitle: 'OUR TEAM',
  teamSubtitle: '(Key Associates in structure assessment)',
  team: [
    { name: 'Prakash NS', role: 'Business Associate', bio: '', photo: '' },
    { name: 'Jagadeesh', role: 'Technical Associate', bio: '', photo: '' },
    { name: 'Kamaladinni', role: 'Senior Associate / Advisor', bio: '', photo: '' },
    { name: 'Subhash Kale', role: 'Construction Associate', bio: '', photo: '' },
  ],

  credentialsTitle: 'The standards behind every sheet.',
  codesMeta: 'IS · NBC · ECBC',
  codes: ['IS 456', 'IS 800', 'IS 875', 'IS 1893', 'IS 13920', 'NBC 2016', 'ECBC 2017'],
  codesText:
    'Concrete, steel, loading, seismic design and ductile detailing to the Indian Standards — with fire, electrical, plumbing and energy provisions checked against NBC 2016 and ECBC 2017.',
  /* Analysis and drafting tools — confirm the list with the client. */
  softwareMeta: '[confirm]',
  software: [
    { name: 'ETABS', use: 'Building analysis' },
    { name: 'SAFE', use: 'Slabs & foundations' },
    { name: 'STAAD.Pro', use: 'Frame analysis' },
    { name: 'Revit', use: 'BIM & coordination' },
    { name: 'AutoCAD', use: 'Drafting & detailing' },
  ],
  memberships: [],

  studioImage: 'studio',
  studioImageAlt: 'Engineering studio interior with long desks and full-height glazing',
  studioCaption: `Fig. 02 — The studio, ${site.contact.city}`,

  ctaTitle: 'Work with us —',
  ctaAccent: 'or join us.',
  ctaText:
    'Bring us a site and a set of architectural drawings, and we will return a scope and a fee. If you are an engineer who wants to see your drawings built, we would like to hear from you.',
}

const page = getPage('about', defaultAboutContent)

/** The About page as edited in the admin panel (or as launched), with photos resolved to addresses. */
export const aboutPage: AboutContent = {
  ...page,
  heroImage: photo(page.heroImage),
  studioImage: photo(page.studioImage),
  team: page.team.map((m) => ({ ...m, photo: m.photo && photo(m.photo) })),
}
