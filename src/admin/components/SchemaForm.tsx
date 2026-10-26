/**
 * The page editor form, built from a page's schema (src/cms/pages.ts): one panel per section, one input per
 * field. Lists of entries (services, projects, roles…) can be added to, reordered and deleted.
 */
import { useEffect, useId, useRef, useState } from 'react'
import { defaultImages } from '../../assets'
import { photoSlots } from '../../cms/photoSlots'
import { emptyEntry, type Entry, type Field, type LinesField, type ListField, type PageSchema, type PhotoField, type TextField } from '../../cms/schema'
import { cx } from '../format'
import s from '../admin.module.css'
import f from './SchemaForm.module.css'
import { api } from '../api'
import { preparePhoto } from '../images'
import { IconChevron, IconDown, IconPhoto, IconPlus, IconTrash, IconUp, IconUpload } from './icons'
import { ConfirmDialog, Spinner } from './ui'
import { useAdmin } from '../adminContext'

const pad = (n: number) => String(n).padStart(2, '0')

type Change<T> = (v: T) => void

export function SchemaForm({ schema, value, onChange }: { schema: PageSchema; value: Entry; onChange: Change<Entry> }) {
  const base = useId()
  return (
    <div className={f.form}>
      {schema.sections.map((sec, i) => (
        <section key={sec.title} className={s.panel} aria-labelledby={`${base}-s${i}`}>
          <div className={s.panelHead}>
            <h2 className={s.panelTitle} id={`${base}-s${i}`}>
              {pad(i + 1)} · {sec.title}
            </h2>
          </div>
          <div className={cx(s.panelBody, f.sectionBody)}>
            {sec.intro && <p className={s.hint}>{sec.intro}</p>}
            <Fields fields={sec.fields} value={value} onChange={onChange} id={`${base}-s${i}`} />
          </div>
        </section>
      ))}
    </div>
  )
}

function Fields({ fields, value, onChange, id }: { fields: Field[]; value: Entry; onChange: Change<Entry>; id: string }) {
  return (
    <div className={f.grid}>
      {fields.map((field) => (
        <div key={field.key} className={cx(f.cell, !field.short && f.wide)}>
          <FieldInput
            field={field}
            value={value[field.key]}
            onChange={(v) => onChange({ ...value, [field.key]: v })}
            id={`${id}-${field.key}`}
          />
        </div>
      ))}
    </div>
  )
}

function FieldInput({ field, value, onChange, id }: { field: Field; value: unknown; onChange: Change<unknown>; id: string }) {
  switch (field.kind) {
    case 'text':
      return <TextInput field={field} value={typeof value === 'string' ? value : ''} onChange={onChange} />
    case 'lines':
      return <LinesInput field={field} value={Array.isArray(value) ? (value as string[]) : []} onChange={onChange} />
    case 'photo':
      return <PhotoInput field={field} value={typeof value === 'string' ? value : ''} onChange={onChange} id={id} />
    case 'select':
      return (
        <label className={s.field}>
          <span className={s.label}>{field.label}</span>
          <select className={s.select} value={String(value ?? '')} onChange={(e) => onChange(e.target.value)}>
            {field.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {field.hint && <span className={s.hint}>{field.hint}</span>}
        </label>
      )
    case 'toggle':
      return (
        <label className={s.switch}>
          <input type="checkbox" role="switch" checked={value === true} onChange={(e) => onChange(e.target.checked)} />
          {field.label}
        </label>
      )
    case 'list':
      return <ListInput field={field} value={Array.isArray(value) ? (value as Entry[]) : []} onChange={onChange} id={id} />
  }
}

/* ---------------- Text ---------------- */

function TextInput({ field, value, onChange }: { field: TextField; value: string; onChange: Change<string> }) {
  const showCount = field.max >= 300
  return (
    <label className={s.field}>
      <span className={s.label}>
        {field.label}
        {field.required && <span aria-hidden="true"> *</span>}
      </span>
      {field.multiline ? (
        <textarea
          className={cx(s.textarea, (field.rows ?? 3) <= 2 && f.compact)}
          value={value}
          rows={field.rows ?? 3}
          maxLength={field.max}
          required={field.required}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          className={s.input}
          value={value}
          maxLength={field.max}
          required={field.required}
          placeholder={field.placeholder}
          spellCheck={!field.slugFrom}
          onChange={(e) => onChange(field.slugFrom ? e.target.value.toLowerCase().replace(/\s+/g, '-') : e.target.value)}
        />
      )}
      {(field.hint || showCount) && (
        <span className={f.foot}>
          <span className={s.hint}>{field.hint}</span>
          {showCount && (
            <span className={s.counter}>
              {value.length} / {field.max}
            </span>
          )}
        </span>
      )}
    </label>
  )
}

/* ---------------- Lines: one entry per line (or paragraphs separated by an empty line) ---------------- */

const splitLines = (text: string, paragraphs?: boolean) =>
  (paragraphs ? text.split(/\n\s*\n/).map((p) => p.replace(/\s*\n\s*/g, ' ')) : text.split('\n'))
    .map((l) => l.trim())
    .filter(Boolean)

const sameList = (a: string[], b: string[]) => a.length === b.length && a.every((x, i) => x === b[i])

function LinesInput({ field, value, onChange }: { field: LinesField; value: string[]; onChange: Change<string[]> }) {
  const sep = field.multiline ? '\n\n' : '\n'
  // The box keeps what was typed (empty lines included) while the content holds the cleaned-up list.
  const [text, setText] = useState(() => value.join(sep))
  const [seen, setSeen] = useState(value)
  if (value !== seen) {
    setSeen(value)
    if (!sameList(splitLines(text, field.multiline), value)) setText(value.join(sep))
  }
  const count = value.length
  const tooMany = count > field.maxItems

  return (
    <label className={s.field}>
      <span className={s.label}>{field.label}</span>
      <textarea
        className={s.textarea}
        value={text}
        rows={Math.min(Math.max(count + 1, field.multiline ? 6 : 3), 14)}
        onChange={(e) => {
          const lines = splitLines(e.target.value, field.multiline)
          setText(e.target.value)
          setSeen(lines)
          onChange(lines)
        }}
      />
      <span className={f.foot}>
        <span className={s.hint}>
          {field.multiline ? 'Leave an empty line between paragraphs.' : 'One per line.'} {field.hint}
        </span>
        <span className={cx(s.counter, tooMany && f.over)}>
          {count} / {field.maxItems}
        </span>
      </span>
    </label>
  )
}

/* ---------------- Photo ---------------- */

/** Address to preview a photo reference with: a library photo (as replaced on the Photos page) or an upload. */
function usePreview(ref: string) {
  const { content } = useAdmin()
  if (!ref) return ''
  if (Object.hasOwn(defaultImages, ref)) return content.images[ref] ?? defaultImages[ref as keyof typeof defaultImages]
  return ref
}

function PhotoInput({ field, value, onChange, id }: { field: PhotoField; value: string; onChange: Change<string>; id: string }) {
  const { notify } = useAdmin()
  const src = usePreview(value)
  const slot = photoSlots.find((sl) => sl.key === value)
  const [busy, setBusy] = useState(false)
  const [picking, setPicking] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  const upload = async (file: File | undefined) => {
    if (!file) return
    setBusy(true)
    try {
      const { url } = await api.upload(await preparePhoto(file))
      onChange(url)
    } catch (e) {
      notify(e instanceof Error ? e.message : 'The photo could not be uploaded.', 'error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={f.photo} role="group" aria-labelledby={`${id}-label`} aria-busy={busy}>
      <span className={s.label} id={`${id}-label`}>
        {field.label}
      </span>
      <div className={f.photoRow}>
        <div className={f.photoFrame}>
          {src ? <img src={src} alt="" /> : <span>No photo</span>}
          {busy && (
            <span className={f.photoBusy}>
              <Spinner /> Uploading…
            </span>
          )}
        </div>
        <div className={f.photoSide}>
          <p className={s.small}>
            {slot ? `Library photo: ${slot.label}` : value ? 'Your uploaded photo' : field.optional ? 'No photo chosen.' : 'Choose a photo.'}
          </p>
          <input
            ref={input}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            hidden
            onChange={(e) => {
              void upload(e.target.files?.[0])
              e.target.value = ''
            }}
          />
          <div className={s.btnRow}>
            <button type="button" className={s.smallBtn} onClick={() => input.current?.click()} disabled={busy}>
              <IconUpload size={16} />
              Upload photo
            </button>
            <button type="button" className={s.smallBtn} onClick={() => setPicking(true)} disabled={busy}>
              <IconPhoto size={16} />
              Choose from library
            </button>
            {field.optional && value && (
              <button type="button" className={s.smallBtn} onClick={() => onChange('')} disabled={busy}>
                Remove
              </button>
            )}
          </div>
          {field.hint && <p className={s.hint}>{field.hint}</p>}
        </div>
      </div>
      <PhotoLibrary
        open={picking}
        current={value}
        onPick={(key) => {
          onChange(key)
          setPicking(false)
        }}
        onClose={() => setPicking(false)}
      />
    </div>
  )
}

/** The website's own photos (as replaced on the Photos page), to reuse one without uploading it again. */
function PhotoLibrary({ open, current, onPick, onClose }: { open: boolean; current: string; onPick: Change<string>; onClose: () => void }) {
  const { content } = useAdmin()
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <dialog ref={ref} className={cx(s.dialog, f.library)} onCancel={(e) => (e.preventDefault(), onClose())} aria-labelledby={titleId}>
      <div className={s.dialogBody}>
        <h2 id={titleId} className={s.dialogTitle}>
          Choose a photo
        </h2>
        {open && (
          <ul className={f.libraryGrid}>
            {photoSlots.map((sl) => (
              <li key={sl.key}>
                <button
                  type="button"
                  className={cx(f.libraryItem, sl.key === current && f.libraryCurrent)}
                  aria-pressed={sl.key === current}
                  onClick={() => onPick(sl.key)}
                >
                  <img src={content.images[sl.key] ?? defaultImages[sl.key]} alt="" loading="lazy" decoding="async" />
                  {sl.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className={s.dialogActions}>
        <button type="button" className={s.smallBtn} onClick={onClose}>
          Cancel
        </button>
      </div>
    </dialog>
  )
}

/* ---------------- Lists of entries ---------------- */

function ListInput({ field, value, onChange, id }: { field: ListField; value: Entry[]; onChange: Change<Entry[]>; id: string }) {
  // Entries with more than a few fields fold away, so a long list stays easy to scan.
  const foldable = field.fields.length > 3
  const [open, setOpen] = useState<number[]>([])
  const [removing, setRemoving] = useState<number | null>(null)
  const noun = field.itemLabel.toLowerCase()
  const min = field.minItems ?? 0
  const titleOf = (item: Entry | undefined) => String(item?.[field.titleKey] ?? '').trim()

  const toggle = (i: number) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]))
  const move = (i: number, d: number) => {
    const next = [...value]
    ;[next[i], next[i + d]] = [next[i + d], next[i]]
    onChange(next)
    setOpen((o) => o.map((x) => (x === i ? i + d : x === i + d ? i : x)))
  }
  const add = () => {
    onChange([...value, emptyEntry(field.fields)])
    setOpen((o) => [...o, value.length])
  }
  const remove = (i: number) => {
    onChange(value.filter((_, j) => j !== i))
    setOpen((o) => o.filter((x) => x !== i).map((x) => (x > i ? x - 1 : x)))
  }

  return (
    <div className={f.list}>
      <div className={f.listHead}>
        <span className={s.label}>{field.label}</span>
        <span className={f.listTools}>
          {foldable && value.length > 1 && (
            <button
              type="button"
              className={f.textBtn}
              onClick={() => setOpen(open.length === value.length ? [] : value.map((_, i) => i))}
            >
              {open.length === value.length ? 'Close all' : 'Open all'}
            </button>
          )}
          <span className={s.counter}>
            {value.length} / {field.maxItems}
          </span>
        </span>
      </div>
      {field.hint && <p className={s.hint}>{field.hint}</p>}

      {value.length > 0 && (
        <ol className={f.items}>
          {value.map((item, i) => {
            const isOpen = !foldable || open.includes(i)
            const title = titleOf(item)
            const subtitle = field.subtitleKey ? String(item[field.subtitleKey] ?? '').trim() : ''
            return (
              <li key={i} className={cx(f.item, isOpen && f.itemOpen)}>
                <div className={f.itemHead}>
                  {foldable ? (
                    <button
                      type="button"
                      className={f.itemToggle}
                      aria-expanded={isOpen}
                      aria-controls={`${id}-${i}`}
                      onClick={() => toggle(i)}
                    >
                      <IconChevron size={18} className={f.chevron} />
                      <span className={f.itemNum}>{pad(i + 1)}</span>
                      <span className={f.itemTitle}>{title || `New ${noun}`}</span>
                      {subtitle && <span className={f.itemSub}>{subtitle}</span>}
                    </button>
                  ) : (
                    <span className={f.itemToggle}>
                      <span className={f.itemNum}>
                        {field.itemLabel} {pad(i + 1)}
                      </span>
                    </span>
                  )}
                  <span className={f.itemActions}>
                    <button
                      type="button"
                      className={cx(s.smallBtn, s.iconBtn)}
                      onClick={() => move(i, -1)}
                      disabled={i === 0}
                      aria-label={`Move ${noun} ${i + 1} up`}
                    >
                      <IconUp size={16} />
                    </button>
                    <button
                      type="button"
                      className={cx(s.smallBtn, s.iconBtn)}
                      onClick={() => move(i, 1)}
                      disabled={i === value.length - 1}
                      aria-label={`Move ${noun} ${i + 1} down`}
                    >
                      <IconDown size={16} />
                    </button>
                    <button
                      type="button"
                      className={cx(s.smallBtn, s.iconBtn, s.danger)}
                      onClick={() => (foldable ? setRemoving(i) : remove(i))}
                      disabled={value.length <= min}
                      aria-label={`Delete ${noun} ${i + 1}${title ? `, ${title}` : ''}`}
                      title={value.length <= min ? `Keep at least ${min}` : undefined}
                    >
                      <IconTrash size={16} />
                    </button>
                  </span>
                </div>
                {isOpen && (
                  <div id={`${id}-${i}`} className={f.itemBody}>
                    <Fields fields={field.fields} value={item} onChange={(v) => onChange(value.map((x, j) => (j === i ? v : x)))} id={`${id}-${i}`} />
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      )}

      <button type="button" className={cx(s.smallBtn, f.add)} onClick={add} disabled={value.length >= field.maxItems}>
        <IconPlus size={16} />
        Add {noun}
      </button>

      <ConfirmDialog
        open={removing !== null}
        title={`Delete this ${noun}?`}
        confirmLabel="Delete"
        danger
        onConfirm={() => {
          if (removing !== null) remove(removing)
          setRemoving(null)
        }}
        onCancel={() => setRemoving(null)}
      >
        “{titleOf(removing === null ? undefined : value[removing]) || `New ${noun}`}” will be removed from the website when you
        click “Save changes”. Until then, “Undo changes” brings it back.
      </ConfirmDialog>
    </div>
  )
}
