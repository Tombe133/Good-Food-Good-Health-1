import { useState } from 'react'
import { Menu as MenuIcon, X, Leaf } from 'lucide-react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About us', href: '#about' },
  { label: 'Our produce', href: '#produce' },
  { label: 'Our promise', href: '#promise' },
  { label: 'Contact', href: '#contact' },
]

export default function Menu() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <a className="brand" href="#home" aria-label="David Tombe Vegetables home" onClick={() => setOpen(false)}>
          <span className="brand-mark"><Leaf size={27} strokeWidth={2.5} /></span>
          <span className="brand-copy"><strong>David Tombe <em>Vegetables</em></strong><small>Fresh · Local · Affordable</small></span>
        </a>
        <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
        <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {links.map((link, index) => <a key={link.href} className={index === 0 ? 'nav-link active' : 'nav-link'} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Get in touch <span>↗</span></a>
        </nav>
      </div>
    </header>
  )
}
