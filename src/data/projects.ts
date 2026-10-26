import { photo } from '../assets'
import type { ProjectEntry, ProjectsContent, Sector } from '../cms/pages'
import { getPage } from '../cms/runtime'
import type { DisciplineId } from './services'

export type { Sector }
/** One project, as the website shows it (photos resolved to addresses). */
export type Project = ProjectEntry

/** Display names for the sector filter and labels. */
export const sectorNames: Record<Sector, string> = {
  residential: 'Residential',
  commercial: 'Commercial',
  institutional: 'Institutional',
  industrial: 'Industrial',
}

export const sectorOrder: Sector[] = ['residential', 'commercial', 'institutional', 'industrial']

/** Placeholder case study every launch project starts with — replace it per project in the admin panel. */
const placeholderCaseStudy = {
  client: '[Client name]',
  area: '[000,000] sq ft',
  storeys: '[G + 00]',
  structuralSystem: '[e.g. RCC flat slab — confirm]',
  status: '[Completed YEAR]',
  codes: 'IS 456 · IS 875 · IS 1893 · IS 13920 · NBC 2016 [confirm]',
  software: 'ETABS · SAFE · Revit [confirm]',
  duration: '[00] months',
  headline: '[Headline: the engineering problem this project solved.]',
  brief: '[Two or three sentences on what the client needed: building use, site constraints, programme.]',
  approach: '[Two or three sentences on the structural system chosen, how the MEP was routed around it, and why.]',
  outcome:
    '[Two or three sentences on what was delivered and what it meant on site — only results the client has approved.]',
  scopeStructural: [
    '[Key structural decision, e.g. transfer girders at podium level]',
    '[Foundation system, e.g. raft or piles, per the soil report]',
    '[Lateral system, e.g. shear walls checked to IS 1893]',
  ],
  scopeMep: [
    '[HVAC approach, e.g. VRF for homes, jet fans in basements]',
    '[Public health, e.g. STP with treated water reused for flushing]',
    '[Fire protection, e.g. wet risers and sprinklers to NBC]',
  ],
  scopeSupervision: [
    '[Supervision mode, e.g. periodic visits at each slab pour]',
    '[Checks, e.g. reinforcement and shuttering sign-off before pours]',
    '[Handover, e.g. MEP testing and commissioning witnessed]',
  ],
  gallery: [
    { image: 'siteColumns', alt: 'Site with cast RCC columns and workers', caption: '[Caption]' },
    { image: 'rebarColumns', alt: 'Column reinforcement cages being fixed on site', caption: '[Caption]' },
    { image: 'aerialRebar', alt: 'Aerial view of slab reinforcement with workers', caption: '[Caption]' },
  ],
}

type ProjectBasics = Pick<ProjectEntry, 'code' | 'slug' | 'name' | 'sector' | 'sectorLabel' | 'scope' | 'city' | 'image' | 'imageAlt'>

const project = (p: ProjectBasics & { imagePosition?: string }): ProjectEntry => ({
  imagePosition: '',
  ...placeholderCaseStudy,
  ...p,
})

/**
 * Projects page — editable from the admin panel (/admin → Projects). This is the content the site launched with,
 * used until the page is first saved there. Names, cities and photos are placeholders — replace with real
 * projects. The slug becomes the URL: /projects/<slug>.
 */
export const defaultProjectsContent: ProjectsContent = {
  heroTitle: 'Selected work',
  heroLead:
    'A selection of structural, MEP and site supervision commissions across residential, commercial, institutional and industrial buildings.',
  projects: [
    project({
      code: 'P-01',
      slug: 'project-01',
      name: '[Project name]',
      sector: 'residential',
      sectorLabel: 'Residential high-rise',
      scope: 'Structural + MEP + Supervision',
      city: '[City]',
      image: 'highriseDusk',
      imageAlt: 'High-rise residential tower under construction at dusk',
    }),
    project({
      code: 'P-02',
      slug: 'project-02',
      name: '[Project name]',
      sector: 'residential',
      sectorLabel: 'Villa',
      scope: 'Structural + MEP',
      city: '[City]',
      image: 'villa',
      imageAlt: 'Contemporary villa with large glazed openings at dusk',
    }),
    project({
      code: 'P-03',
      slug: 'project-03',
      name: '[Project name]',
      sector: 'commercial',
      sectorLabel: 'Commercial',
      scope: 'MEP',
      city: '[City]',
      image: 'glassTowers',
      imageAlt: 'Glass office towers seen from street level',
    }),
    project({
      code: 'P-04',
      slug: 'project-04',
      name: '[Project name]',
      sector: 'institutional',
      sectorLabel: 'Institutional',
      scope: 'Structural + MEP',
      city: '[City]',
      image: 'modernBuilding',
      imageAlt: 'Modern white building with angular facade',
    }),
    project({
      code: 'P-05',
      slug: 'project-05',
      name: '[Project name]',
      sector: 'residential',
      sectorLabel: 'Residential',
      scope: 'Structural + Supervision',
      city: '[City]',
      image: 'apartments',
      imageAlt: 'Apartment tower against the sky',
      imagePosition: 'center 35%',
    }),
    project({
      code: 'P-06',
      slug: 'project-06',
      name: '[Project name]',
      sector: 'institutional',
      sectorLabel: 'Institutional',
      scope: 'Structural + Supervision',
      city: '[City]',
      image: 'concreteBldg',
      imageAlt: 'Minimal concrete building',
    }),
    project({
      code: 'P-07',
      slug: 'project-07',
      name: '[Project name]',
      sector: 'industrial',
      sectorLabel: 'Industrial',
      scope: 'MEP + Supervision',
      city: '[City]',
      image: 'plantRoom',
      imageAlt: 'Pump and stainless steel pipework in a plant room',
    }),
    project({
      code: 'P-08',
      slug: 'project-08',
      name: '[Project name]',
      sector: 'commercial',
      sectorLabel: 'Commercial',
      scope: 'Interior fit-out MEP',
      city: '[City]',
      image: 'studio',
      imageAlt: 'Open-plan office interior with glazing',
    }),
    project({
      code: 'P-09',
      slug: 'project-09',
      name: '[Project name]',
      sector: 'commercial',
      sectorLabel: 'Commercial',
      scope: 'Structural + Supervision',
      city: '[City]',
      image: 'craneFrame',
      imageAlt: 'Tower cranes over a steel frame under construction',
    }),
  ],

  sectorsTitle: 'Four sectors. One way of working.',
  sectors: [
    {
      title: 'Residential',
      text: 'Apartment towers, villas and gated communities — frames, basements and services planned into the layouts from day one.',
      items: ['Flat-slab & transfer structures', 'Water supply, drainage & STP', 'Fire hydrants & sprinklers'],
    },
    {
      title: 'Commercial',
      text: 'Offices, retail and fit-outs — long spans and clear ceiling zones, with HVAC and power sized for how the floors are used.',
      items: ['Long-span & post-tensioned floors', 'HVAC & ventilation', 'Electrical, lighting & ELV'],
    },
    {
      title: 'Institutional',
      text: 'Schools, campuses and public buildings — ductile detailing for seismic safety, and services that are easy to maintain.',
      items: ['Seismic design to IS 1893', 'Fire detection & alarms', 'Audits, retrofits & strengthening'],
    },
    {
      title: 'Industrial',
      text: 'Plants, warehouses and utility buildings — steel frames, machine foundations and plant rooms laid out around the equipment.',
      items: ['Structural steel & sheds', 'Equipment foundations', 'Pump rooms & pipework'],
    },
  ],
}

/** The Projects page as edited in the admin panel (or as launched). */
export const projectsPage = getPage('projects', defaultProjectsContent)

export const projects: Project[] = projectsPage.projects.map((p) => ({
  ...p,
  image: photo(p.image),
  gallery: p.gallery.map((g) => ({ ...g, image: photo(g.image) })).filter((g) => g.image),
}))

export const getProject = (slug: string | undefined) => projects.find((p) => p.slug === slug)

/** "Scope by discipline" bullets for a project. */
export const getScopeBullets = (p: Project): Record<DisciplineId, string[]> => ({
  structural: p.scopeStructural,
  mep: p.scopeMep,
  supervision: p.scopeSupervision,
})

/** Disciplines in SPC's scope on a project, in S → M → C order, read from its scope line. */
export function getProjectDisciplines(p: Project): DisciplineId[] {
  const scope = p.scope.toLowerCase()
  const ids: DisciplineId[] = []
  if (scope.includes('structural')) ids.push('structural')
  if (scope.includes('mep')) ids.push('mep')
  if (scope.includes('supervision')) ids.push('supervision')
  return ids
}

/** The project after `slug` in the list, wrapping round to the first. */
export function getNextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug)
  return projects[(i + 1) % projects.length]
}
