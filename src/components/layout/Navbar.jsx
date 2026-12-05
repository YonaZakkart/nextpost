import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from '../ui/LanguageSwitcher.jsx'

const links = [
  { to: '/', key: 'nav.home', end: true },
  { to: '/users', key: 'nav.users' },
  { to: '/posts', key: 'nav.posts' },
]

export default function Navbar() {
  const { t } = useTranslation()

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ink/80 backdrop-blur-md">
      <div className="shell flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
        <NavLink
          to="/"
          aria-label={t('brand.home')}
          className="mr-auto flex items-center gap-2.5"
        >
          <span className="grid size-8 place-items-center rounded-lg border border-accent/30 bg-accent/10 font-display text-sm font-semibold text-accent">
            N
          </span>
          <span className="font-display text-lg tracking-tight">
            {t('brand.name')}
          </span>
        </NavLink>

        <nav
          aria-label={t('nav.label')}
          className="order-3 w-full sm:order-none sm:w-auto"
        >
          <ul className="flex items-center gap-1">
            {links.map(({ to, key, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `block rounded-full px-3 py-1.5 text-sm transition-colors ${
                      isActive
                        ? 'border border-line bg-surface text-fg'
                        : 'text-muted hover:text-fg'
                    }`
                  }
                >
                  {t(key)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <LanguageSwitcher />
      </div>
    </header>
  )
}
