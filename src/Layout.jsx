import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { LANGS, useI18n } from './i18n.jsx'

export default function Layout({ pages, children }) {
  const { lang, setLang, t } = useI18n()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const mainRef = useRef(null)
  const firstRender = useRef(true)

  const path = pathname.replace(/\/+$/, '') || '/'
  const pageKey = pages.find((p) => p.path === path)?.key ?? 'notFound'

  const title = t(`meta.${pageKey}.title`)
  const description = t(`meta.${pageKey}.description`)

  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]').setAttribute('content', description)
  }, [title, description])

  // After navigation move focus to the new page, so keyboard and screen-reader users start there
  useEffect(() => {
    window.scrollTo(0, 0)
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    mainRef.current.focus()
  }, [pathname])

  return (
    <>
      <a className="skip-link" href="#main">{t('skip')}</a>

      <header className="header">
        <div className="container header-inner" onKeyDown={(e) => e.key === 'Escape' && setMenuOpen(false)}>
          <NavLink to="/" className="brand" onClick={() => setMenuOpen(false)}>
            <span className="brand-full">{t('home.name')}</span>
            <span className="brand-short" aria-hidden="true">RP</span>
          </NavLink>

          <button
            className="menu-button"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {t('nav.menu')}
          </button>

          <nav id="main-nav" className={menuOpen ? 'nav open' : 'nav'} aria-label={t('nav.main')}>
            <ul>
              {pages.map((p) => (
                <li key={p.key}>
                  <NavLink to={p.path} end onClick={() => setMenuOpen(false)}>{t(`nav.${p.key}`)}</NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lang-switch" role="group" aria-label={t('nav.language')}>
            {Object.entries(LANGS).map(([code, name]) => (
              <button
                key={code}
                lang={code}
                aria-pressed={lang === code}
                title={name}
                onClick={() => setLang(code)}
              >
                {code === 'kk' ? 'KZ' : code.toUpperCase()}
                <span className="visually-hidden"> {name}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      <main id="main" className="container" key={pathname} ref={mainRef} tabIndex={-1}>
        {children}
      </main>

      <footer className="footer">
        <div className="container">{t('footer.text')}</div>
      </footer>
    </>
  )
}
