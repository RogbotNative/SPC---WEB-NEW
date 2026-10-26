import { useId, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { img } from '../assets'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Figure } from '../components/ui/Figure'
import { ArrowDown, Minus, Plus } from '../components/ui/Icons'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Seo } from '../components/ui/Seo'
import { TitleLines } from '../components/ui/TitleLines'
import type { FaqEntry } from '../cms/pages'
import { site } from '../config/site'
import { serviceCategories, servicesPage as page, type ServiceCategory } from '../data/services'
import s from './Services.module.css'

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties
const pad = (n: number) => String(n).padStart(2, '0')
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')
/** Keep each "·" separator on the line of the word before it, so wrapped scope lines never start with a dot. */
const keepDots = (text: string) => text.replaceAll(' · ', ' · ')

/* ------------------------------------------------------------------ */

/**
 * One of the three categories: photo tagged with its sheet code, title linking to the
 * category's own page, summary, and the services it contains listed underneath.
 */
function CategoryCard({ category, style }: { category: ServiceCategory; style?: CSSProperties }) {
  const to = `/services/${category.id}`
  return (
    <article className={s.catCard} aria-labelledby={`${category.id}-title`}>
      <div className={s.catCardInner} data-reveal style={style}>
        <Link to={to} className={s.cardMedia} tabIndex={-1} aria-hidden="true">
          <Figure src={category.image} alt={category.imageAlt} tag={category.code} className={s.cardFigure} />
        </Link>
        <h3 className={s.catCardTitle} id={`${category.id}-title`}>
          <Link to={to} className={s.cardTitleLink}>
            {category.title}
          </Link>
        </h3>
        <p className={s.cardText}>{category.summary}</p>
        <ul className={s.catCardList}>
          {category.services.map((sv) => (
            <li key={sv.id}>
              <span className={s.cardNum}>{sv.code}</span>
              {sv.shortTitle}
            </li>
          ))}
        </ul>
        <ButtonLink to={to} variant="text" arrow className={s.catCardCta}>
          {category.linkLabel}
        </ButtonLink>
      </div>
    </article>
  )
}

/** FAQ accordion: one panel open at a time, first open by default. */
function FaqAccordion({ faqs }: { faqs: FaqEntry[] }) {
  const [open, setOpen] = useState(0)
  const base = useId()

  return (
    <div className={s.faqList}>
      {faqs.map((f, i) => {
        const isOpen = open === i
        const btnId = `${base}-q${i}`
        const panelId = `${base}-a${i}`
        return (
          <div key={i} className={cx(s.faqItem, isOpen && s.faqOpen)}>
            <h3 className={s.faqQ}>
              <button
                type="button"
                id={btnId}
                className={s.faqButton}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className={s.faqNum} aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <span className={s.faqText}>{f.question}</span>
                <span className={s.faqIcon} aria-hidden="true">
                  <Plus size={16} className={s.faqPlus} />
                  <Minus size={16} className={s.faqMinus} />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} className={s.faqPanel}>
              <div className={s.faqPanelInner}>
                <p>{f.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------------ */

export default function Services() {
  const serviceCount = serviceCategories.reduce((n, c) => n + c.services.length, 0)
  // Engagement and FAQ can be switched off in the admin panel, so the sections after them renumber.
  const showEngagement = page.showEngagement && page.engagement.length > 0
  const showFaq = page.showFaq && page.faqs.length > 0
  const faqNum = pad(2 + Number(showEngagement))
  const ctaNum = pad(2 + Number(showEngagement) + Number(showFaq))

  return (
    <>
      <Seo
        title="Services"
        description="Audit, design and construction services from one consultancy — structural audits and certification, non-destructive tests, geotechnical investigation and surveys, fire and life safety, electrical, gas and utility systems, BIM modeling, structural and MEP design, public health and HVAC engineering."
        path="/services"
      />

      {/* ---------------- Hero ---------------- */}
      <section className={`bg-grid-light hero-offset ${s.hero}`}>
        <div className={`container ${s.heroInner}`}>
          <div className={s.heroText}>
            <SectionLabel num="B" label="Services" rule={false} />
            <h1 className={`h1 ${s.heroTitle}`}>
              <TitleLines text={page.heroTitle} />
              {page.heroAccent && (
                <>
                  {' '}
                  <span className={s.steel}>{page.heroAccent}</span>
                </>
              )}
            </h1>
            {page.heroLead && <p className={`lead ${s.heroLead}`}>{page.heroLead}</p>}
          </div>

          <nav aria-label="Service categories" className={s.index}>
            <div className={s.indexHead}>
              <span>Sheet index</span>
              <span className={s.indexHeadCount}>{pad(serviceCount)} services</span>
            </div>
            <ul className={s.indexList}>
              {serviceCategories.map((c) => (
                <li key={c.id}>
                  <Link to={`/services/${c.id}`} className={s.indexLink}>
                    <span className={s.indexCode}>{c.code}</span>
                    <span className={s.indexText}>
                      <span className={s.indexTitle}>{c.title}</span>
                      <span className={s.indexScope}>{keepDots(c.scope)}</span>
                    </span>
                    <ArrowDown size={22} className={s.indexArrow} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* ---------------- 01 The divisions ---------------- */}
      <section className="section section--paper" aria-labelledby="divisions">
        <div className="container stack">
          <SectionLabel num="01" label="Divisions" />
          <div className={s.engHead}>
            <h2 className="h2" id="divisions">
              {page.divisionsTitle}
            </h2>
            {page.divisionsIntro && <p className={s.engIntro}>{page.divisionsIntro}</p>}
          </div>
          <div className={s.catCards}>
            {serviceCategories.map((c, i) => (
              <CategoryCard key={c.id} category={c} style={delay(i * 110)} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 02 Engagement ---------------- */}
      {showEngagement && (
        <section id="engagement" className="section section--paper">
          <div className="container stack">
            <SectionLabel num="02" label="Engagement" />
            <div className={s.engHead}>
              <h2 className="h2">{page.engagementTitle}</h2>
              {page.engagementIntro && <p className={s.engIntro}>{page.engagementIntro}</p>}
            </div>
            <div className={s.options}>
              {page.engagement.map((o, i) => (
                <article
                  key={i}
                  className={cx(s.option, o.featured && s.optionFeatured)}
                  data-reveal
                  style={delay(i * 110)}
                >
                  <div className={s.optTop}>
                    <div className={s.optMeta}>
                      <span className={s.optLetter}>{o.option}</span>
                      <span className={s.optScope}>{keepDots(o.scope)}</span>
                    </div>
                    <h3 className={s.optTitle}>{o.title}</h3>
                  </div>
                  <div className={s.optWho}>
                    <h4 className={s.optLabel}>Who it’s for</h4>
                    <p>{o.audience}</p>
                  </div>
                  <div className={s.optIncluded}>
                    <h4 className={s.optLabel}>Included</h4>
                    <ul>
                      {o.included.map((item) => (
                        <li key={item}>
                          <span aria-hidden="true">+</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {o.cta && (
                    <ButtonLink to="/contact" variant={o.featured ? 'text-light' : 'text'} arrow className={s.optCta}>
                      {o.cta}
                    </ButtonLink>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------------- 03 FAQ ---------------- */}
      {showFaq && (
        <section className="section section--white">
          <div className="container stack">
            <SectionLabel num={faqNum} label="FAQ" />
            <div className={s.faq}>
              <div className={s.faqIntro}>
                <h2 className={`h2 ${s.faqTitle}`}>
                  <TitleLines text={page.faqTitle} />
                </h2>
                {page.faqIntro && <p>{page.faqIntro}</p>}
                <ButtonLink to="/contact" variant="text" arrow className={s.faqLink}>
                  Ask us something else
                </ButtonLink>
              </div>
              <FaqAccordion faqs={page.faqs} />
            </div>
          </div>
        </section>
      )}

      <CtaBand
        num={ctaNum}
        title="Tell us what you’re building."
        text={`Send your architectural drawings and a few details about the site. We will reply with a scope, a fee and a timeline within ${site.contact.replyTime}.`}
        image={img.craneFrame}
      />
    </>
  )
}
