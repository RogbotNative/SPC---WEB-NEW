import { Link, Navigate, useParams } from 'react-router-dom'
import { img } from '../assets'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Figure } from '../components/ui/Figure'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Seo } from '../components/ui/Seo'
import { site } from '../config/site'
import { findService } from '../data/services'
/* Shares the services stylesheet so these pages sit in the same visual system. */
import s from './Services.module.css'

const pad = (n: number) => String(n).padStart(2, '0')

export default function ServiceDetail() {
  const { category: categorySlug, service: serviceSlug } = useParams()
  const found = findService(categorySlug, serviceSlug)

  // An unknown service sends the reader to the category index rather than a dead end.
  if (!found) return <Navigate to={categorySlug ? `/services/${categorySlug}` : '/services'} replace />

  const { category, service } = found
  const siblings = category.services.filter((sv) => sv.id !== service.id)

  return (
    <>
      <Seo title={service.title} description={service.summary} path={`/services/${category.id}/${service.id}`} />

      {/* ---------------- Hero ---------------- */}
      <section className={`bg-grid-dark hero-offset ${s.detHero}`}>
        <div className="container">
          <nav aria-label="Breadcrumb" className={s.crumbs}>
            <Link to="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/services/${category.id}`}>{category.title}</Link>
          </nav>
          <span className={s.detCode}>{service.code}</span>
          <h1 className={`h1 ${s.detTitle}`}>{service.title}</h1>
          <p className={`lead ${s.detLead}`}>{service.summary}</p>
        </div>
      </section>

      {/* ---------------- Photo + description + scope ---------------- */}
      <section className="section section--paper">
        <div className="container stack">
          <Figure
            src={service.image}
            alt={service.imageAlt}
            tag={service.code}
            objectPosition={service.imagePosition || undefined}
            className={s.detFigure}
          />

          <div className={s.detBody}>
            <div className={s.detProse}>
              {service.body && <p className={s.detPara}>{service.body}</p>}
              <ButtonLink to="/contact" variant="text" arrow className={s.detCta}>
                {category.cta || 'Get in touch'}
              </ButtonLink>
            </div>

            {service.items.length > 0 && (
              <div className={s.detScope}>
                <h2 className={s.detScopeTitle}>Scope</h2>
                <ul className={s.cardList}>
                  {service.items.map((item, i) => (
                    <li key={item}>
                      <span className={s.cardNum}>{pad(i + 1)}</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* On its own page the full scope is open: there is room for it, and nothing to balance against. */}
          {service.detailPoints.length > 0 && (
            <div className={s.detFull}>
              <h2 className={s.detScopeTitle}>Full scope</h2>
              {service.detailIntro && <p className={s.detPara}>{service.detailIntro}</p>}
              <ul className={s.detFullList}>
                {service.detailPoints.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* ---------------- The rest of the category ---------------- */}
      {siblings.length > 0 && (
        <section className="section section--white" aria-labelledby="also-in">
          <div className="container stack">
            <SectionLabel num="02" label={`Also in ${category.title}`} />
            <h2 className="h2" id="also-in">
              {category.headingLine1}
            </h2>
            <ul className={s.siblings}>
              {siblings.map((sv) => (
                <li key={sv.id}>
                  <Link to={`/services/${category.id}/${sv.id}`} className={s.sibling}>
                    <span className={s.siblingCode}>{sv.code}</span>
                    <span className={s.siblingText}>
                      <span className={s.siblingTitle}>{sv.title}</span>
                      <span className={s.siblingSummary}>{sv.summary}</span>
                    </span>
                    <span className={s.siblingArrow} aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand
        num="03"
        title="Tell us what you’re building."
        text={`Send your architectural drawings and a few details about the site. We will reply with a scope, a fee and a timeline within ${site.contact.replyTime}.`}
        image={img.craneFrame}
      />
    </>
  )
}
