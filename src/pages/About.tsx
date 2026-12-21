import { useId, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import { ButtonLink } from '../components/ui/Button'
import { Figure } from '../components/ui/Figure'
import { Placeholder } from '../components/ui/Placeholder'
import { Bubble, SectionLabel } from '../components/ui/SectionLabel'
import { Seo } from '../components/ui/Seo'
import { TitleLines } from '../components/ui/TitleLines'
import { aboutPage as page } from '../data/about'
import s from './About.module.css'

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties

/** Dashed boxes shown under "Memberships" until real ones are added in the admin panel. */
const membershipSlots = 2

/** Horizontal gridlines (A, B) drawn across the hero figure, as a share of its height. */
const rows = [
  { label: 'A', top: '33.333%' },
  { label: 'B', top: '66.667%' },
]

/** One tab per team member, opening their profile below. Arrow keys, Home and End move between tabs. */
function TeamTabs() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()
  const last = page.team.length - 1

  const onKeyDown = (e: KeyboardEvent) => {
    let next: number
    if (e.key === 'ArrowRight') next = active === last ? 0 : active + 1
    else if (e.key === 'ArrowLeft') next = active === 0 ? last : active - 1
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = last
    else return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div>
      <div role="tablist" aria-labelledby="team-title" className={s.tabs} onKeyDown={onKeyDown}>
        {page.team.map((m, i) => (
          <button
            key={i}
            ref={(el) => {
              tabs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel-${i}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            className={s.tab}
            onClick={() => setActive(i)}
          >
            <span className={s.tabName}>{m.name}</span>
            <span>{m.role}</span>
          </button>
        ))}
      </div>
      {page.team.map((m, i) => (
        <div
          key={i}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          tabIndex={0}
          hidden={i !== active}
          className={s.profile}
        >
          <div className={s.profileText}>
            <h3 className="h3">{m.name}</h3>
            <p className={s.profileRole}>{m.role}</p>
            {m.bio && <p className={s.profileBio}>{m.bio}</p>}
          </div>
          {m.photo && <img src={m.photo} alt={`Portrait of ${m.name}`} className={s.portrait} loading="lazy" decoding="async" />}
        </div>
      ))}
    </div>
  )
}

export default function About() {
  const total = String(page.principles.length).padStart(2, '0')

  return (
    <>
      <Seo
        title="About"
        description="SP Consulting Services is an independent structural and MEP engineering consultancy. We design the frame and the services that run through it — then stay on site until both are built as drawn."
        path="/about"
      />

      {/* ---------------- Hero ---------------- */}
      <section className={`bg-navy ${s.hero}`}>
        <div className={`container ${s.heroInner}`}>
          <div className={s.heroText}>
            <SectionLabel num="A" label="About the practice" tone="dark" rule={false} />
            <h1 className={`h1 ${s.heroTitle}`}>
              <TitleLines text={page.heroTitle} />
              {page.heroAccent && (
                <>
                  {' '}
                  <span className="accent">{page.heroAccent}</span>
                </>
              )}
            </h1>
            {page.heroLead && <p className={`lead ${s.heroLead}`}>{page.heroLead}</p>}
            {page.facts.length > 0 && (
              <dl className={s.titleBlock}>
                {page.facts.map((cell, i) => (
                  <div key={i} className={s.titleCell}>
                    <dt>{cell.label}</dt>
                    <dd>{cell.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <div className={s.heroFigure}>
            <Figure
              src={page.heroImage}
              alt={page.heroImageAlt}
              caption={page.heroCaption || undefined}
              gridlines={3}
              bubbles={['1', '2', '3']}
              priority
              className={s.heroImage}
            />
            {/* Drawing frame: gridline overruns, row gridlines with bubbles, and a dimension line */}
            <span className={s.overruns} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            {rows.map((r) => (
              <span key={r.label} className={s.row} style={{ top: r.top }} aria-hidden="true">
                <Bubble tone="white" size={28} className={s.rowBubble}>
                  {r.label}
                </Bubble>
              </span>
            ))}
            <span className={s.dimension} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </div>
        </div>
      </section>

      {/* ---------------- 01 Our story ---------------- */}
      <section className="section section--paper">
        <div className="container stack">
          <SectionLabel num="01" label="Our story" />
          <div className={s.story}>
            <div className={s.storyHead} data-reveal>
              <h2 className={`h2 ${s.storyTitle}`}>{page.storyTitle}</h2>
              {(page.calloutLabel || page.calloutText) && (
                <div className={s.callout}>
                  {page.calloutLabel && <span className={s.calloutLabel}>{page.calloutLabel}</span>}
                  {page.calloutText && <p>{page.calloutText}</p>}
                </div>
              )}
            </div>
            <div className={s.storyBody} data-reveal style={delay(120)}>
              {page.story.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Our team ---------------- */}
      {page.team.length > 0 && (
        <section className="section section--white" aria-labelledby="team-title">
          <div className={`container ${s.team}`}>
            <div className={s.teamHead}>
              <h2 className="h2" id="team-title">
                {page.teamTitle}
              </h2>
              {page.teamSubtitle && <p>{page.teamSubtitle}</p>}
            </div>
            <TeamTabs />
          </div>
        </section>
      )}

      {/* ---------------- 02 Principles ---------------- */}
      <section className="section section--paper">
        <div className="container stack">
          <SectionLabel num="02" label="Principles" />
          <div className={s.headRow}>
            <h2 className="h2">{page.principlesTitle}</h2>
            <ButtonLink to="/process" variant="text" arrow>
              See our process
            </ButtonLink>
          </div>
          <ol className={s.principles}>
            {page.principles.map((p, i) => (
              <li key={i} className={s.principle} data-reveal style={delay(i * 90)}>
                <div className={s.principleNum} aria-hidden="true">
                  <span className={s.bigNum}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={s.of}>/ {total}</span>
                </div>
                <div className={s.principleBody}>
                  <h3 className={s.principleTitle}>{p.title}</h3>
                  <p className="body">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------- 03 Credentials ---------------- */}
      <section className={`section bg-navy ${s.credentials}`}>
        <div className="container stack">
          <SectionLabel num="03" label="Credentials" tone="dark" />
          <h2 className="h2">{page.credentialsTitle}</h2>
          <div className={s.credGrid}>
            <div className={`${s.credCol} ${s.credCodes}`} data-reveal>
              <div className={s.credHead}>
                <h3 className={s.credLabel}>Designed to</h3>
                {page.codesMeta && <span className={s.credMeta}>{page.codesMeta}</span>}
              </div>
              <ul className={s.codes} aria-label="Design codes">
                {page.codes.map((code) => (
                  <li key={code}>{code}</li>
                ))}
              </ul>
              {page.codesText && <p className={s.credText}>{page.codesText}</p>}
            </div>

            <div className={s.credCol} data-reveal style={delay(100)}>
              <div className={s.credHead}>
                <h3 className={s.credLabel}>Software</h3>
                {page.softwareMeta && <span className={s.credMeta}>{page.softwareMeta}</span>}
              </div>
              <ul className={s.software}>
                {page.software.map((sw, i) => (
                  <li key={i}>
                    <span className={s.swName}>{sw.name}</span>
                    <span className={s.swUse}>{sw.use}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={s.credCol} data-reveal style={delay(200)}>
              <div className={s.credHead}>
                <h3 className={s.credLabel}>Memberships</h3>
              </div>
              {page.memberships.length > 0 ? (
                <ul className={s.memberships}>
                  {page.memberships.map((m) => (
                    <li key={m} className={s.membershipName}>
                      {m}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className={s.memberships}>
                  {Array.from({ length: membershipSlots }, (_, i) => (
                    <Placeholder
                      key={i}
                      label="[Professional body membership]"
                      variant="dashed"
                      className={s.membership}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Studio image band ---------------- */}
      <div className={s.studio}>
        <Figure
          src={page.studioImage}
          alt={page.studioImageAlt}
          caption={page.studioCaption || undefined}
          className={s.studioFigure}
        />
      </div>

      {/* ---------------- 04 Next step ---------------- */}
      <section className="section section--white">
        <div className={`container ${s.cta}`}>
          <SectionLabel num="04" label="Next step" />
          <h2 className={s.ctaTitle} data-reveal>
            {page.ctaTitle} {page.ctaAccent && <span>{page.ctaAccent}</span>}
          </h2>
          <div className={s.ctaRow} data-reveal style={delay(120)}>
            <p className={s.ctaText}>{page.ctaText}</p>
            <div className={s.ctaActions}>
              <ButtonLink to="/contact" arrow>
                Start a project
              </ButtonLink>
              <ButtonLink to="/careers" variant="outline-dark" arrow>
                See open roles
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
