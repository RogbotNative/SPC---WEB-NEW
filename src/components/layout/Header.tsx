import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { nav, secondaryNav, site } from '../../config/site'
import { CloseIcon, MailIcon, MenuIcon, PhoneIcon } from '../ui/Icons'
import s from './Header.module.css'
import { Logo } from './Logo'

/** Company email and phone, in the blue strip and the mobile menu. */
function ContactLinks() {
  return (
    <>
      <a href={site.contact.emailHref}>
        <MailIcon />
        {site.contact.email}
      </a>
      <a href={site.contact.phoneHref}>
        <PhoneIcon />
        {site.contact.phoneDisplay}
      </a>
    </>
  )
}

/** Blue contact strip, then a white bar with the logo and navigation. The strip scrolls away; the bar stays. */
export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  // Lock scroll, handle Escape and move focus while the menu is open.
  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
    }
  }, [open])

  const closeMenu = () => {
    setOpen(false)
    toggleRef.current?.focus()
  }

  const linkClass =
    (base: string, active: string) =>
    ({ isActive }: { isActive: boolean }) =>
      isActive ? `${base} ${active}` : base

  return (
    <>
      <header className={s.header}>
        <div className={s.utility}>
          <div className={`container ${s.utilityInner}`}>
            <ContactLinks />
          </div>
        </div>
        <div className={`container ${s.bar}`}>
          <Logo className={s.logo} imgClassName={s.logoImg} />

          <nav aria-label="Primary" className={s.nav}>
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass(s.navLink, s.active)}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className={s.toggle}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <MenuIcon size={28} />
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={[s.menu, open && s.menuOpen].filter(Boolean).join(' ')}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
      >
        <div className={`container ${s.menuBar}`}>
          <Logo className={s.logo} imgClassName={s.logoImg} />
          <button ref={closeRef} type="button" className={s.toggle} aria-label="Close menu" onClick={closeMenu}>
            <CloseIcon size={28} />
          </button>
        </div>
        <div className={`container ${s.menuBody}`}>
          <nav aria-label="Mobile">
            <ul>
              {nav.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.to === '/'} className={linkClass(s.menuLink, s.menuActive)}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <ul className={s.menuSecondary}>
              {secondaryNav.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} className={linkClass(s.menuSmallLink, s.menuActive)}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className={s.menuContact}>
            <ContactLinks />
          </div>
        </div>
      </div>
    </>
  )
}
