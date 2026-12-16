import { useEffect, useState } from 'react'
import { Menu as MenuIcon, X, Leaf } from 'lucide-react'

const links = [
  { label: 'Home', href: '#/home', page: 'home' },
  { label: 'About us', href: '#/about', page: 'about' },
  { label: 'Our produce', href: '#/produce', page: 'produce' },
  { label: 'Our promise', href: '#/promise', page: 'promise' },
  { label: 'Contact', href: '#/contact', page: 'contact' },
]

export default function Menu() {
  const [open, setOpen] = useState(false)
  const [page, setPage] = useState(() => window.location.hash.replace('#/', '') || 'home')

  useEffect(() => {
    const updatePage = () => {
      setPage(window.location.hash.replace('#/', '') || 'home')
      window.scrollTo(0, 0)
      setOpen(false)
    }
    window.addEventListener('hashchange', updatePage)
    return () => window.removeEventListener('hashchange', updatePage)
  }, [])

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <a className="brand" href="#/home" aria-label="David Tombe Vegetables home" onClick={() => setOpen(false)}>
          <span className="brand-mark"><Leaf size={27} strokeWidth={2.5} /></span>
          <span className="brand-copy"><strong>David Tombe <em>Vegetables</em></strong><small>Fresh · Local · Affordable</small></span>
        </a>
        <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
        <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {links.map((link) => <a key={link.href} className={page === link.page ? 'nav-link active' : 'nav-link'} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
          <a className="nav-cta" href="#/get-in-touch" onClick={() => setOpen(false)}>Get in touch <span>↗</span></a>
        </nav>
      </div>
    </header>
  )
}
