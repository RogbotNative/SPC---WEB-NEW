/** The content each editable page launched with — shown in the editor until the page is first saved. */
import type { PageContent, PageId } from '../cms/pages'
import { defaultAboutContent } from '../data/about'
import { defaultCareersContent } from '../data/careers'
import { defaultInsightsContent } from '../data/insights'
import { defaultProjectsContent } from '../data/projects'
import { defaultServicesContent } from '../data/services'

export const pageDefaults: { [K in PageId]: PageContent[K] } = {
  services: defaultServicesContent,
  about: defaultAboutContent,
  projects: defaultProjectsContent,
  careers: defaultCareersContent,
  insights: defaultInsightsContent,
}
