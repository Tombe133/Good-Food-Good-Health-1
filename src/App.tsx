import { ArrowDown, ArrowRight, Check, Heart, Leaf, MapPin, Phone, Sprout, Truck } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import Menu from './Menu'

const vegetables = [
  { emoji: '🍅', name: 'Tomatoes', note: 'Juicy & sun-ripened', color: 'tomato' },
  { emoji: '🥬', name: 'Cabbage', note: 'Crisp & leafy', color: 'cabbage' },
  { emoji: '🥕', name: 'Carrots', note: 'Sweet & crunchy', color: 'carrot' },
  { emoji: '🧅', name: 'Onions', note: 'Full of flavour', color: 'onion' },
]

const promises = [
  { icon: <Leaf />, title: 'Fresh & natural', description: 'Vegetables selected for freshness, flavour and everyday meals.' },
  { icon: <Heart />, title: 'Good for you', description: 'Nutritious choices that make it easier to bring goodness to your table.' },
  { icon: <Sprout />, title: 'Support local growers', description: 'Choosing local produce helps our community and its growers thrive.' },
  { icon: <Truck />, title: 'Fair prices', description: 'Good food should be affordable and available to everyone.' },
]

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <span className={dark ? 'eyebrow eyebrow-dark' : 'eyebrow'}>{children}</span>
}

function HomePage() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow" />
      <div className="hero-inner">
        <div className="hero-copy">
          <Eyebrow><span className="eyebrow-line" /> GOOD FOOD, GROWN CLOSE TO HOME</Eyebrow>
          <h1>Good food.<br /><span>Good health.</span></h1>
          <p className="hero-subtitle">Fresh and nutritious vegetables<br className="desktop-break" /> for a healthy life.</p>
          <p className="hero-description">Bringing the best of our local harvest to your table, at a price that feels good.</p>
          <div className="hero-actions"><a className="button button-primary" href="#/produce">Explore our produce <ArrowRight size={18} /></a><a className="button button-quiet" href="#/about">Get to know us <ArrowDown size={16} /></a></div>
          <div className="hero-trust"><span className="trust-icon"><Check size={15} /></span><span>Fresh from local growers</span><span className="trust-dot">·</span><span>Always affordable</span></div>
        </div>
        <div className="hero-art" aria-label="A colourful basket of freshly harvested vegetables" role="img">
          <div className="sun-disc" />
          <div className="art-caption"><span className="caption-icon"><Leaf size={19} /></span><span><strong>Picked with care</strong><small>Grown for your table</small></span></div>
          <div className="floating-note note-top"><Sprout size={17} /> Locally grown</div>
          <div className="floating-note note-bottom"><Heart size={16} /> Goodness in every bite</div>
        </div>
        <div className="hero-counter"><strong>01</strong><span /> 03</div>
      </div>
      <div className="hero-bottom"><span>Fresh is a way of life</span><span className="bottom-line" /><span>Bidibidi · Uganda</span></div>
    </section>
  )
}

function PageHeading({ eyebrow, title, accent, description }: { eyebrow: string; title: string; accent?: string; description: string }) {
  return <div className="inner-page-heading"><Eyebrow dark>{eyebrow}</Eyebrow><h1>{title}{accent && <> <span>{accent}</span></>}</h1><p>{description}</p></div>
}

function AboutPage() {
  return (
    <div className="inner-page">
      <PageHeading eyebrow="ROOTED IN COMMUNITY" title="A little closer to" accent="home." description="Fresh vegetables, local roots, and a shared belief that good food can make every day better." />
      <section className="about-section inner-about" id="about"><div className="about-stamp"><Leaf size={29} /><span>Grown<br />with care</span></div><div className="about-copy"><Eyebrow>MEET DAVID TOMBE</Eyebrow><h2>Good food.<br /><span>Good neighbours.</span></h2><p>David Tombe Vegetables is proud to bring fresh, nutritious produce to families in Bidibidi. We believe healthy food should be close to home, fairly priced, and shared by everyone.</p><a className="button button-light" href="#/get-in-touch">Say hello <ArrowRight size={17} /></a></div><div className="about-side"><span className="about-big-leaf"><Leaf size={95} strokeWidth={1} /></span><p>“Fresh food brings a little more goodness to every day.”</p><span className="signature">David Tombe</span></div></section>
      <section className="inner-note"><Sprout size={24} /><p>Every basket is a chance to celebrate local food and the people who grow it.</p></section>
    </div>
  )
}

function ProducePage() {
  return (
    <div className="inner-page section-pad produce-page" id="produce">
      <PageHeading eyebrow="STRAIGHT FROM THE GARDEN" title="A little fresh" accent="goes a long way." description="Everyday vegetables, picked with care and ready to make your next meal a little more delicious." />
      <div className="produce-grid">{vegetables.map((item) => <article className={`produce-card ${item.color}`} key={item.name}><span className="produce-emoji">{item.emoji}</span><span className="produce-tag">FRESH PICK</span><h2>{item.name}</h2><p>{item.note}</p></article>)}</div>
      <div className="produce-callout"><span>Looking for something else?</span><a className="text-link" href="#/get-in-touch">Ask David what’s fresh today <ArrowRight size={16} /></a></div>
    </div>
  )
}

function PromisePage() {
  return (
    <div className="inner-page section-pad promise-page" id="promise">
      <PageHeading eyebrow="WHAT MATTERS TO US" title="Good food," accent="with good intentions." description="Our promise is simple: fresh local vegetables, fair prices, and a healthier community growing together." />
      <div className="promise-grid">{promises.map((promise) => <article className="promise-card" key={promise.title}><span className="value-icon">{promise.icon}</span><h2>{promise.title}</h2><p>{promise.description}</p></article>)}</div>
      <div className="promise-banner"><Check size={22} /><p>Fresh vegetables. Local support. Better health for all.</p></div>
    </div>
  )
}

function ContactPage() {
  return (
    <div className="inner-page section-pad contact-page" id="contact">
      <PageHeading eyebrow="FIND DAVID TOMBE VEGETABLES" title="Fresh from" accent="Bidibidi." description="We’re part of the Bidibidi community. Stop by or give us a call to find fresh vegetables for your table." />
      <div className="contact-layout"><div className="location-card"><span className="location-art"><MapPin size={48} /></span><span className="location-label">OUR LOCATION</span><h2>Bidibidi Zone 2</h2><p>Bidibidi, Uganda</p><span className="location-caption">Serving our local community with fresh produce.</span></div><div className="contact-card"><div className="contact-item"><span className="contact-icon"><Phone size={20} /></span><div><small>CALL DAVID</small><a href="tel:+256776025489">+256 776 025 489</a></div></div><div className="contact-item"><span className="contact-icon"><MapPin size={21} /></span><div><small>FIND US</small><strong>Bidibidi Zone 2, Uganda</strong></div></div><a className="button button-primary contact-button" href="#/get-in-touch">Get in touch <ArrowRight size={17} /></a></div></div>
    </div>
  )
}

function GetInTouchPage() {
  return (
    <div className="inner-page section-pad get-in-touch-page">
      <PageHeading eyebrow="WE’D LOVE TO HEAR FROM YOU" title="Let’s make" accent="something fresh." description="Have a question about today’s harvest, or planning your next meal? David is happy to help." />
      <div className="touch-card"><div className="touch-icon"><Phone size={29} /></div><span className="touch-kicker">GIVE DAVID A CALL</span><a className="touch-number" href="tel:+256776025489">+256 776 025 489</a><p>Ask what’s in season, check on vegetables, or simply say hello.</p><a className="button button-primary" href="tel:+256776025489">Call now <ArrowRight size={17} /></a></div>
      <p className="touch-location"><MapPin size={16} /> Based in Bidibidi Zone 2, Uganda <span>·</span> <a href="#/contact">View contact details</a></p>
    </div>
  )
}

const pages: Record<string, ReactNode> = {
  home: <HomePage />,
  about: <AboutPage />,
  produce: <ProducePage />,
  promise: <PromisePage />,
  contact: <ContactPage />,
  'get-in-touch': <GetInTouchPage />,
}

function App() {
  const [page, setPage] = useState(() => window.location.hash.replace('#/', '') || 'home')

  useEffect(() => {
    const updatePage = () => setPage(window.location.hash.replace('#/', '') || 'home')
    window.addEventListener('hashchange', updatePage)
    return () => window.removeEventListener('hashchange', updatePage)
  }, [])

  return <><Menu /><main key={page}>{pages[page] ?? pages.home}</main><footer className="site-footer"><a className="footer-brand" href="#/home"><Leaf size={20} /> David Tombe <em>Vegetables</em></a><span>Good food, good health. Grown together in Bidibidi.</span><a className="back-top" href="#/home">Back to home ↑</a></footer></>
}

export default App
