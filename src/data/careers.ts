import { photo } from '../assets'
import type { CareersContent, RoleDiscipline, RoleEntry } from '../cms/pages'
import { getPage } from '../cms/runtime'
import { site } from '../config/site'

export type { RoleDiscipline }
export type Role = RoleEntry

export const roleDisciplines: { id: RoleDiscipline; label: string }[] = [
  { id: 'structural', label: 'Structural' },
  { id: 'mep', label: 'MEP' },
  { id: 'site', label: 'Site' },
  { id: 'bim', label: 'BIM' },
]

/**
 * Careers page — editable from the admin panel (/admin → Careers). This is the content the site launched with,
 * used until the page is first saved there. Keep the [placeholders] until the brief for each role is confirmed.
 */
export const defaultCareersContent: CareersContent = {
  heroTitle: 'Engineering\nthat gets',
  heroAccent: 'built.',
  heroLead: 'Engineers at SPC design the structure and services — then go to site and see their drawings built.',
  heroImage: 'hardhat',
  heroImageAlt: 'Red hard hat resting on the ground at a construction site',
  heroCaption: 'Fig. 01 — On site, [Project name]',

  whyTitle: 'Why engineers join us',
  whyIntro:
    'We are a consultancy that designs and supervises. The people who draw the building are also the people who check it on site.',
  whyJoin: [
    {
      title: 'Design and site, both',
      text: 'You design a building, then inspect the reinforcement and services that come out of your drawings. Few things teach detailing faster than seeing it built.',
    },
    {
      title: 'Structure and MEP side by side',
      text: 'Structural and MEP engineers work in the same office and review each other’s drawings. You learn why a beam is deep or a shaft is wide.',
    },
    {
      title: 'Responsibility early',
      text: 'You own a defined part of a project early, with a senior engineer checking your work. You explain your design decisions to architects and clients.',
    },
  ],

  rolesTitle: 'Open roles',
  roles: [
    { ref: 'R-01', title: 'Structural Design Engineer', discipline: 'structural' },
    { ref: 'R-02', title: 'MEP Design Engineer — HVAC', discipline: 'mep' },
    { ref: 'R-03', title: 'MEP Design Engineer — Electrical', discipline: 'mep' },
    { ref: 'R-04', title: 'Site Engineer — Supervision', discipline: 'site' },
    { ref: 'R-05', title: 'BIM / Revit Modeller', discipline: 'bim' },
  ].map((r) => ({ ...r, discipline: r.discipline as RoleDiscipline, experience: '[0–0] yrs', location: site.contact.city, type: 'Full-time' })),
  noRolesText: 'No open roles in this discipline right now — send us your CV anyway.',

  hiringTitle: 'From application to offer.',
  hiringIntro: 'We aim to reply to every application within [00] working days.',
  hiringSteps: [
    {
      title: 'Apply',
      text: 'Send your CV and, if you have one, a few drawings or calculations you worked on.',
    },
    {
      title: 'Technical conversation',
      text: 'A conversation with senior engineers about your projects and the decisions behind them.',
    },
    {
      title: 'Design exercise [confirm]',
      text: 'A short, practical exercise — sizing, detailing or checking a drawing — close to the work you would do here.',
    },
    {
      title: 'Offer',
      text: 'If it is a fit on both sides, we make an offer and agree a start date.',
    },
  ],

  openTitle: 'Don’t see your role?',
  openText:
    'Structural, MEP or site engineer who wants to design and build? Send your CV and a note on the work you want to do.',
  openImage: 'siteColumns',
}

const page = getPage('careers', defaultCareersContent)

/** The Careers page as edited in the admin panel (or as launched), with photos resolved to addresses. */
export const careersPage: CareersContent = {
  ...page,
  heroImage: photo(page.heroImage),
  openImage: photo(page.openImage),
}
