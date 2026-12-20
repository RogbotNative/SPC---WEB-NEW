/* Image registry — every photo used on the site is imported here so Vite can fingerprint it.
   heroBanner is SPC's own photo, from the banner of its previous website (spcservices.in). The rest are
   free-licence images from Unsplash (unsplash.com/license) used as stand-ins.
   Replace them with SPC's own project photography before launch: drop the new file into
   src/assets/images/ with the same name, or add a new import below. */

import aerialRebar from './images/aerial-rebar.webp'
import apartments from './images/apartments.webp'
import concreteBldg from './images/concrete-bldg.webp'
import concreteFrame from './images/concrete-frame.webp'
import craneFrame from './images/crane-frame.webp'
import cranesDusk from './images/cranes-dusk.webp'
import drafting from './images/drafting.webp'
import drawingsDesk from './images/drawings-desk.webp'
import electrician from './images/electrician.webp'
import fireCeiling from './images/fire-ceiling.webp'
import glassTowers from './images/glass-towers.webp'
import hardhat from './images/hardhat.webp'
import heroBanner from './images/hero-banner.jpg'
import heroTower from './images/hero-tower.webp'
import highriseDusk from './images/highrise-dusk.webp'
import hvacUnit from './images/hvac-unit.webp'
import modernBuilding from './images/modern-building.webp'
import officeServices from './images/office-services.webp'
import panelTesting from './images/panel-testing.webp'
import plantRoom from './images/plant-room.webp'
import rebarColumns from './images/rebar-columns.webp'
import siteColumns from './images/site-columns.webp'
import siteEngineers from './images/site-engineers.webp'
import studio from './images/studio.webp'
import team from './images/team.webp'
import villa from './images/villa.webp'

import logoOfficial from './brand/logo-official.png'
import markColor from './brand/mark-color.svg'
import markReverse from './brand/mark-reverse.svg'
import wordmarkNavy from './brand/wordmark-navy.svg'
import wordmarkWhite from './brand/wordmark-white.svg'
import logoFullColor from './brand/logo-full-color.svg'
import logoFullWhite from './brand/logo-full-white.svg'
import type { ImageKey } from './keys'

export const img = {
  aerialRebar,
  apartments,
  concreteBldg,
  concreteFrame,
  craneFrame,
  cranesDusk,
  drafting,
  drawingsDesk,
  electrician,
  fireCeiling,
  glassTowers,
  hardhat,
  heroBanner,
  heroTower,
  highriseDusk,
  hvacUnit,
  modernBuilding,
  officeServices,
  panelTesting,
  plantRoom,
  rebarColumns,
  siteColumns,
  siteEngineers,
  studio,
  team,
  villa,
} satisfies Record<ImageKey, string>

export type { ImageKey }

/** Default (bundled) photo for each key — used by the admin panel's "Reset to original". */
export const defaultImages: Readonly<Record<ImageKey, string>> = { ...img }

/**
 * Swaps in photos replaced from the admin panel. main.tsx calls this before the app's data modules load,
 * so every page picks up the new photo. Only known keys and http(s)/same-site URLs are accepted.
 */
export function applyImageOverrides(overrides: Record<string, string> | undefined) {
  if (!overrides) return
  for (const [key, url] of Object.entries(overrides)) {
    if (key in img && typeof url === 'string' && /^(https:\/\/|\/(?!\/))/.test(url)) {
      img[key as ImageKey] = url
    }
  }
}

/**
 * A photo named in edited page content (see src/cms/pages.ts): either a key of the registry above — so a photo
 * replaced from the admin panel's Photos page shows here too — or the address of an uploaded photo.
 */
export function photo(ref: string): string {
  if (Object.hasOwn(img, ref)) return img[ref as ImageKey]
  return /^(https:\/\/|\/(?!\/))/.test(ref) ? ref : ''
}

export const brand = {
  /** The full lockup from SPC's previous website. It has a white ground: use it on white only. */
  logoOfficial,
  markColor,
  markReverse,
  wordmarkNavy,
  wordmarkWhite,
  logoFullColor,
  logoFullWhite,
} as const
