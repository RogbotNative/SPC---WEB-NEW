/**
 * Page content edited in the admin panel is described by a schema: its fields, their limits and how the editor
 * shows them. One schema drives the editor form, the server's validation and the website's reading of saved
 * content, so the three can't drift apart. No imports: the server functions in /api use this file too.
 */

interface FieldBase {
  key: string
  label: string
  hint?: string
  /** Short fields share a row in the editor (up to three on wide screens). */
  short?: boolean
}

export interface TextField extends FieldBase {
  kind: 'text'
  max: number
  required?: boolean
  /** Shown as a box of several lines. */
  multiline?: boolean
  rows?: number
  placeholder?: string
  /**
   * A web-address segment such as "structural-audit": lower-case letters, numbers and hyphens.
   * Left empty, it is made from the field named here (usually the title).
   */
  slugFrom?: string
  /** Must differ from the same field on every other entry in the list. */
  unique?: boolean
}

/** A list of short texts (or paragraphs), one per entry. Empty entries are dropped on save. */
export interface LinesField extends FieldBase {
  kind: 'lines'
  /** Maximum length of each entry. */
  max: number
  maxItems: number
  /** Each entry is a paragraph rather than a single line. */
  multiline?: boolean
  addLabel?: string
}

/** The name of a photo in the website's photo registry, or the address of an uploaded photo. */
export interface PhotoField extends FieldBase {
  kind: 'photo'
  /** May be left without a photo. */
  optional?: boolean
}

export interface SelectField extends FieldBase {
  kind: 'select'
  options: { value: string; label: string }[]
}

export interface ToggleField extends FieldBase {
  kind: 'toggle'
}

/** A list of entries that each have the same fields — services, projects, roles. */
export interface ListField extends FieldBase {
  kind: 'list'
  /** Name of one entry, e.g. "Service". */
  itemLabel: string
  /** Field whose value heads each entry in the editor. */
  titleKey: string
  /** Field shown beside the heading, to tell similar entries apart (a sheet code, a building type). */
  subtitleKey?: string
  fields: Field[]
  minItems?: number
  maxItems: number
}

export type Field = TextField | LinesField | PhotoField | SelectField | ToggleField | ListField

/** A group of fields shown together in the editor. Sections are only visual: the content itself is flat. */
export interface Section {
  title: string
  intro?: string
  fields: Field[]
}

export interface PageSchema {
  sections: Section[]
}

export type Entry = Record<string, unknown>

export const allFields = (schema: PageSchema): Field[] => schema.sections.flatMap((s) => s.fields)

const isObject = (v: unknown): v is Entry => typeof v === 'object' && v !== null && !Array.isArray(v)

export function emptyValue(f: Field): unknown {
  switch (f.kind) {
    case 'toggle':
      return false
    case 'lines':
    case 'list':
      return []
    case 'select':
      return f.options[0]?.value ?? ''
    default:
      return ''
  }
}

/** A new, blank list entry. */
export const emptyEntry = (fields: Field[]): Entry => Object.fromEntries(fields.map((f) => [f.key, emptyValue(f)]))

/**
 * Brings saved content into the shape the fields describe. Anything missing or of the wrong type — a field
 * added after the content was saved, say — takes the fallback's value, or an empty one.
 */
export function conform(fields: Field[], value: unknown, fallback?: object): Entry {
  const v = isObject(value) ? value : {}
  const fb = fallback as Entry | undefined
  const out: Entry = {}
  for (const f of fields) out[f.key] = conformField(f, v[f.key], fb?.[f.key])
  return out
}

function conformField(f: Field, v: unknown, fallback: unknown): unknown {
  switch (f.kind) {
    case 'toggle':
      return typeof v === 'boolean' ? v : typeof fallback === 'boolean' ? fallback : false
    case 'lines':
      if (Array.isArray(v)) return v.filter((x) => typeof x === 'string')
      return Array.isArray(fallback) ? fallback : []
    case 'list':
      // Entries can be reordered, so a saved entry is never matched up with a default one.
      if (Array.isArray(v)) return v.map((item) => conform(f.fields, item))
      return Array.isArray(fallback) ? fallback.map((item) => conform(f.fields, item)) : []
    case 'select':
      if (typeof v === 'string' && f.options.some((o) => o.value === v)) return v
      return typeof fallback === 'string' ? fallback : emptyValue(f)
    default:
      return typeof v === 'string' ? v : typeof fallback === 'string' ? fallback : ''
  }
}

/* ---------------- Validation ---------------- */

/** A problem with submitted content, worded for the person editing it. */
export class ContentError extends Error {}

export const toSlug = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/**
 * Checks submitted content against the schema and returns a clean copy: text trimmed, empty list lines
 * dropped, empty web addresses filled in from the title. Throws a ContentError naming the first problem.
 * `isPhoto` decides which photo references are allowed (registry names, our own uploads).
 */
export function validate(schema: PageSchema, input: unknown, isPhoto: (ref: string) => boolean): Entry {
  if (!isObject(input)) throw new ContentError('The page content is missing.')
  return validateFields(allFields(schema), input, '', isPhoto)
}

function validateFields(fields: Field[], input: Entry, where: string, isPhoto: (ref: string) => boolean): Entry {
  const out: Entry = {}
  for (const f of fields) out[f.key] = validateField(f, input[f.key], where, isPhoto)
  for (const f of fields) {
    if (f.kind === 'text' && f.slugFrom && !out[f.key]) out[f.key] = toSlug(String(out[f.slugFrom] ?? ''))
    if (f.kind === 'text' && f.slugFrom && !SLUG.test(String(out[f.key]))) {
      throw new ContentError(
        `${where}${f.label}: use lower-case letters, numbers and hyphens only (e.g. “structural-audit”).`,
      )
    }
  }
  return out
}

function validateField(f: Field, v: unknown, where: string, isPhoto: (ref: string) => boolean): unknown {
  const name = `${where}${f.label}`
  switch (f.kind) {
    case 'text': {
      if (v === undefined || v === null) v = ''
      if (typeof v !== 'string') throw new ContentError(`${name} must be text.`)
      const s = v.trim()
      if (f.required && !s) throw new ContentError(`${name} can’t be empty.`)
      if (s.length > f.max) throw new ContentError(`${name} is too long (maximum ${f.max} characters).`)
      return s
    }
    case 'lines': {
      if (v === undefined || v === null) v = []
      if (!Array.isArray(v)) throw new ContentError(`${name} must be a list.`)
      const lines = v.map((x) => (typeof x === 'string' ? x.trim() : '')).filter(Boolean)
      if (lines.length > f.maxItems) throw new ContentError(`${name}: keep it to ${f.maxItems} or fewer.`)
      const long = lines.findIndex((l) => l.length > f.max)
      if (long >= 0) throw new ContentError(`${name}, entry ${long + 1}, is too long (maximum ${f.max} characters).`)
      return lines
    }
    case 'photo': {
      const ref = typeof v === 'string' ? v.trim() : ''
      if (!ref) {
        if (f.optional) return ''
        throw new ContentError(`${name}: choose a photo.`)
      }
      if (!isPhoto(ref)) throw new ContentError(`${name}: that photo address is not allowed.`)
      return ref
    }
    case 'select':
      if (typeof v !== 'string' || !f.options.some((o) => o.value === v)) throw new ContentError(`${name}: pick one of the options.`)
      return v
    case 'toggle':
      return v === true
    case 'list': {
      if (v === undefined || v === null) v = []
      if (!Array.isArray(v)) throw new ContentError(`${name} must be a list.`)
      if (v.length > f.maxItems) throw new ContentError(`${name}: keep it to ${f.maxItems} or fewer.`)
      if (v.length < (f.minItems ?? 0)) throw new ContentError(`${name}: add at least ${f.minItems}.`)
      const items = v.map((item, i) => {
        const title = isObject(item) && typeof item[f.titleKey] === 'string' ? (item[f.titleKey] as string).trim() : ''
        const label = `${where}${f.itemLabel} ${i + 1}${title ? ` (“${title.slice(0, 40)}”)` : ''} › `
        return validateFields(f.fields, isObject(item) ? item : {}, label, isPhoto)
      })
      for (const sub of f.fields) {
        if (sub.kind !== 'text' || !sub.unique) continue
        const seen = new Set<string>()
        for (const item of items) {
          const value = String(item[sub.key])
          if (value && seen.has(value)) throw new ContentError(`${name}: two entries share the ${sub.label.toLowerCase()} “${value}”.`)
          seen.add(value)
        }
      }
      return items
    }
  }
}
