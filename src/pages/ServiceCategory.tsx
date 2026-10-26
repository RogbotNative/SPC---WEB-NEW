import { useId, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { img } from '../assets'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Figure } from '../components/ui/Figure'
import { Minus, Plus } from '../components/ui/Icons'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Seo } from '../components/ui/Seo'
import { site } from '../config/site'
import { findCategory, type Service } from '../data/services'
/* Shares the services stylesheet so a service card looks the same wherever it is shown. */
import s from './Services.module.css'

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties
const pad = (n: number) => String(n).padStart(2, '0')
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

/**
 * "Full scope" panel under a service's scope lines, for the detail three lines can't carry.
 * Closed by default so cards keep an even rhythm; the list stays in the markup either way,
 * so it is found by search engines and by in-page search.
 */
function FullScope({ service }: { service: Service }) {
  const [open, setOpen] = useState(false)
  const base = useId()
  const panelId = `${base}-scope`
  const points = service.detailPoints
  if (!points.length) return null

  return (
    <div className={cx(s.scope, open && s.scopeOpen)}>
      <button
        type="button"
        className={s.scopeButton}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={s.scopeLabel}>Full scope</span>
        <span className={s.scopeCount} aria-hidden="true">
          {pad(points.length)}
        </span>
        <span className={s.scopeIcon} aria-hidden="true">
          <Plus size={14} className={s.scopePlus} />
          <Minus size={14} className={s.scopeMinus} />
        </span>
      </button>
      <div id={panelId} role="region" aria-label={`${service.title} — full scope`} className={s.scopePanel}>
        <div className={s.scopePanelInner}>
          {service.detailIntro && <p className={s.scopeIntro}>{service.detailIntro}</p>}
          <ul className={s.scopeList}>
            {points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

/** One service: photo tagged with its sheet code, title linking to its own page, and scope lines. */
function ServiceCard({
  service,
  to,
  style,
}: {
  service: Service
  to: string
  style?: CSSProperties
}) {
  return (
    <article id={service.id} className={s.card} aria-labelledby={`${service.id}-title`}>
      <div className={s.cardInner} data-reveal style={style}>
        <Link to={to} className={s.cardMedia} tabIndex={-1} aria-hidden="true">
          <Figure
            src={service.image}
            alt={service.imageAlt}
            tag={service.code}
            objectPosition={service.imagePosition || undefined}
            className={s.cardFigure}
          />
        </Link>
        <h3 className={s.cardTitle} id={`${service.id}-title`}>
          {/* The whole title is the link, so the accessible name is the service name. */}
          <Link to={to} className={s.cardTitleLink}>
            {service.title}
          </Link>
        </h3>
        <p className={s.cardText}>{service.summary}</p>
        {service.items.length > 0 && (
          <ul className={s.cardList}>
            {service.items.map((item, i) => (
              <li key={item}>
                <span className={s.cardNum}>{pad(i + 1)}</span>
                {item}
              </li>
            ))}
          </ul>
        )}
        <FullScope service={service} />
      </div>
    </article>
  )
}

export default function ServiceCategory() {
  const { category: slug } = useParams()
  const category = findCategory(slug)

  // An unknown category slug sends the reader back to the services index rather than a dead end.
  if (!category) return <Navigate to="/services" replace />

  const threeUp = category.services.length > 2

  return (
    <>
      <Seo
        title={category.title}
        description={category.summary}
        path={`/services/${category.id}`}
      />

      {/* ---------------- Hero ---------------- */}
      <section className={`bg-grid-dark hero-offset ${s.catHero}`}>
        <div className="container">
          <div className={s.catHeroTop}>
            <SectionLabel num={category.code} label={category.title} tone="dark" rule={false} />
            <ButtonLink to="/services" variant="text-light" className={s.catBack}>
              ← All services
            </ButtonLink>
          </div>
          <h1 className={`h1 ${s.catHeroTitle}`}>
            <span>{category.headingLine1}</span> <span>{category.headingLine2}</span>
          </h1>
          {category.intro && <p className={`lead ${s.catHeroLead}`}>{category.intro}</p>}
          {category.cta && (
            <ButtonLink to="/contact" variant="text-light" arrow className={s.catHeroCta}>
              {category.cta}
            </ButtonLink>
          )}
        </div>
      </section>

      {/* ---------------- Services in this category ---------------- */}
      <section className="section section--paper" aria-labelledby="category-services">
        <div className="container stack">
          <SectionLabel num="01" label={`${pad(category.services.length)} services`} />
          <h2 className="h2" id="category-services">
            What this covers.
          </h2>
          <div className={cx(s.cards, threeUp && s.cardsThree)}>
            {category.services.map((service, j) => (
              <ServiceCard
                key={service.id}
                service={service}
                to={`/services/${category.id}/${service.id}`}
                style={delay((j % (threeUp ? 3 : 2)) * 110)}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        num="02"
        title="Tell us what you’re building."
        text={`Send your architectural drawings and a few details about the site. We will reply with a scope, a fee and a timeline within ${site.contact.replyTime}.`}
        image={img.craneFrame}
      />
    </>
  )
}
