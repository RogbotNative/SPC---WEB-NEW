import { useCallback, useEffect, useMemo, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { isPageId, pages, pageSchemas, type PageId } from '../../cms/pages'
import { allFields, conform, ContentError, validate, type Entry } from '../../cms/schema'
import { cx, LIVE_SOON } from '../format'
import s from '../admin.module.css'
import { api } from '../api'
import { IconExternal, IconReset } from '../components/icons'
import { SchemaForm } from '../components/SchemaForm'
import { UnsavedGuard } from '../components/UnsavedGuard'
import { ConfirmDialog, PageHeader } from '../components/ui'
import { useAdmin } from '../adminContext'
import { pageDefaults } from '../pageDefaults'

/** /admin/pages/:page — one editor per page, remounted when the page changes. */
export default function PageEditorRoute() {
  const { page } = useParams()
  if (!isPageId(page)) return <Navigate to="/admin" replace />
  return <PageEditor key={page} id={page} />
}

const same = (a: Entry, b: Entry) => JSON.stringify(a) === JSON.stringify(b)

function PageEditor({ id }: { id: PageId }) {
  const { content, setContent, notify } = useAdmin()
  const info = pages.find((p) => p.id === id)!
  const schema = pageSchemas[id]
  const defaults = pageDefaults[id]
  const stored = content.pages[id]
  // Always in the schema's shape (and key order), so "unsaved changes" compares like with like.
  const saved = useMemo(() => conform(allFields(schema), stored, defaults), [stored, schema, defaults])
  const [value, setValue] = useState<Entry>(saved)
  const [busy, setBusy] = useState<'save' | 'reset' | null>(null)
  const [error, setError] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)
  const dirty = !same(value, saved)

  const save = useCallback(async () => {
    if (busy) return
    try {
      // Same checks as the server, so problems show before anything is sent. Photos are checked there.
      validate(schema, value, () => true)
    } catch (e) {
      if (!(e instanceof ContentError)) throw e
      setError(e.message)
      return
    }
    setError('')
    setBusy('save')
    try {
      const next = await api.savePage(id, value)
      setContent(next)
      setValue(conform(allFields(schema), next.pages[id], defaults))
      notify(`${info.title} page saved. ${LIVE_SOON}`)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save.')
    } finally {
      setBusy(null)
    }
  }, [busy, defaults, id, info.title, notify, schema, setContent, value])

  // Ctrl/⌘+S saves
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault()
        if (dirty) void save()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [dirty, save])

  const reset = async () => {
    setBusy('reset')
    try {
      setContent(await api.resetPage(id))
      setValue(conform(allFields(schema), undefined, defaults))
      setError('')
      setConfirmReset(false)
      notify(`${info.title} page put back to its original content. ${LIVE_SOON}`)
    } catch (e) {
      notify(e instanceof Error ? e.message : 'Could not put the original back.', 'error')
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className={s.page}>
      <UnsavedGuard dirty={dirty && busy !== 'save'} />
      <PageHeader
        num={String(pages.indexOf(info) + 2).padStart(2, '0')}
        label="Website pages"
        title={info.title}
        intro={info.intro}
        actions={
          <>
            <a href={info.path} target="_blank" rel="noopener" className={s.smallBtn}>
              <IconExternal size={18} />
              View page
            </a>
            {stored && (
              <button type="button" className={s.smallBtn} onClick={() => setConfirmReset(true)} disabled={Boolean(busy)}>
                <IconReset size={18} />
                Put back original
              </button>
            )}
          </>
        }
      />

      {!stored && (
        <p className={s.notice}>
          The website is showing this page as it launched. Your first “Save changes” replaces it with what you see here.
        </p>
      )}

      <SchemaForm
        schema={schema}
        value={value}
        onChange={(v) => {
          setValue(v)
          setError('')
        }}
      />

      {(dirty || busy === 'save' || error) && (
        <div className={s.saveBar} role="region" aria-label="Unsaved changes">
          <span className={s.saveBarText} role={error ? 'alert' : undefined}>
            <span className={s.dot} aria-hidden="true" />
            {error || 'Unsaved changes'}
          </span>
          <div className={s.btnRow}>
            <button
              type="button"
              className={s.smallBtn}
              onClick={() => (setValue(saved), setError(''))}
              disabled={Boolean(busy) || !dirty}
            >
              Undo changes
            </button>
            <button type="button" className={cx(s.smallBtn, s.smallPrimary)} onClick={() => void save()} disabled={Boolean(busy) || !dirty}>
              {busy === 'save' ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmReset}
        title="Put back the original page?"
        confirmLabel="Put back original"
        danger
        busy={busy === 'reset'}
        onConfirm={() => void reset()}
        onCancel={() => setConfirmReset(false)}
      >
        Everything you changed on the {info.title} page — including services, projects or roles you added — goes back to
        how the website launched. Photos you uploaded for this page are no longer shown. This can’t be undone.
      </ConfirmDialog>
    </div>
  )
}
