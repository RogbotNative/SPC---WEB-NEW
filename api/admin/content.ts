/**
 * GET /api/admin/content — everything, drafts included.
 * PUT /api/admin/content — { images }, { testimonials }, or { page, content } (content null puts the page back
 * to what the website launched with).
 */
import { isPageId, pages } from '../../src/cms/pages.js'
import { photoSlots } from '../../src/cms/photoSlots.js'
import { logActivity } from '../_lib/activity.js'
import { requireSession } from '../_lib/auth.js'
import { readSite, validateImages, validatePage, validateTestimonials, writeSite } from '../_lib/content.js'
import { assertSameOrigin, handle, HttpError, json, readBody } from '../_lib/http.js'

const labelOf = (key: string) => photoSlots.find((s) => s.key === key)?.label ?? key
const pageTitle = (id: string) => pages.find((p) => p.id === id)?.title ?? id

export const GET = handle(async (request) => {
  await requireSession(request)
  return json(await readSite())
})

export const PUT = handle(async (request) => {
  assertSameOrigin(request)
  await requireSession(request)
  const body = await readBody<{ images?: unknown; testimonials?: unknown; page?: unknown; content?: unknown }>(request, 800_000)
  const site = await readSite()

  if (body.images !== undefined) {
    const images = validateImages(body.images)
    const changes: [string, 'photo_replaced' | 'photo_reset', string][] = []
    for (const key of new Set([...Object.keys(site.images), ...Object.keys(images)])) {
      if (site.images[key] === images[key]) continue
      changes.push(
        images[key]
          ? [key, 'photo_replaced', `Replaced the photo “${labelOf(key)}”`]
          : [key, 'photo_reset', `Put back the original photo “${labelOf(key)}”`],
      )
    }
    const saved = await writeSite({ ...site, images })
    for (const [, type, detail] of changes) await logActivity(request, type, detail)
    return json(saved)
  }

  if (body.testimonials !== undefined) {
    const testimonials = validateTestimonials(body.testimonials)
    const saved = await writeSite({ ...site, testimonials })
    const shown = testimonials.filter((t) => t.visible).length
    await logActivity(request, 'testimonials_saved', `Saved testimonials (${testimonials.length} in total, ${shown} shown on the website)`)
    return json(saved)
  }

  if (body.page !== undefined) {
    if (body.content === null) {
      if (!isPageId(body.page)) throw new HttpError(400, 'Unknown page.')
      const { [body.page]: _removed, ...rest } = site.pages
      const saved = await writeSite({ ...site, pages: rest })
      await logActivity(request, 'page_reset', `Put the ${pageTitle(body.page)} page back to its original content`)
      return json(saved)
    }
    const { page, content } = validatePage(body.page, body.content)
    const saved = await writeSite({ ...site, pages: { ...site.pages, [page]: content } })
    await logActivity(request, 'page_saved', `Saved changes to the ${pageTitle(page)} page`)
    return json(saved)
  }

  throw new HttpError(400, 'Nothing to save.')
})
