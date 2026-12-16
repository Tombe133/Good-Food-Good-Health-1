import { ArrowDown, ArrowRight, Check, Heart, Leaf, MapPin, Phone, Sprout, Truck } from 'lucide-react'
import Menu from './Menu'

const vegetables = [
  { emoji: '🍅', name: 'Tomatoes', note: 'Juicy & sun-ripened', color: 'tomato' },
  { emoji: '🥬', name: 'Cabbage', note: 'Crisp & leafy', color: 'cabbage' },
  { emoji: '🥕', name: 'Carrots', note: 'Sweet & crunchy', color: 'carrot' },
  { emoji: '🧅', name: 'Onions', note: 'Full of flavour', color: 'onion' },
]

function App() {
  return (
    <>
      <Menu />
      <main>
        <section className="hero" id="home">
          <div className="hero-glow" />
          <div className="hero-inner">
            <div className="hero-copy">
              <span className="eyebrow"><span className="eyebrow-line" /> GOOD FOOD, GROWN CLOSE TO HOME</span>
              <h1>Good food.<br /><span>Good health.</span></h1>
              <p className="hero-subtitle">Fresh and nutritious vegetables<br className="desktop-break" /> for a healthy life.</p>
              <p className="hero-description">Bringing the best of our local harvest to your table, at a price that feels good.</p>
              <div className="hero-actions"><a className="button button-primary" href="#produce">Explore our produce <ArrowRight size={18} /></a><a className="button button-quiet" href="#about">Get to know us <ArrowDown size={16} /></a></div>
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

        <section className="values-strip" id="promise" aria-label="Our promise">
          <div className="value"><span className="value-icon"><Leaf /></span><span><strong>Fresh & natural</strong><small>Picked at their best</small></span></div>
          <div className="value"><span className="value-icon"><Heart /></span><span><strong>Good for you</strong><small>Feel-good everyday food</small></span></div>
          <div className="value"><span className="value-icon"><Sprout /></span><span><strong>Local support</strong><small>Growing together</small></span></div>
          <div className="value"><span className="value-icon"><Truck /></span><span><strong>Fair prices</strong><small>Good food for all</small></span></div>
        </section>

        <section className="produce-section section-pad" id="produce">
          <div className="section-heading"><div><span className="eyebrow eyebrow-dark">STRAIGHT FROM THE GARDEN</span><h2>A little fresh<br /><span>goes a long way.</span></h2></div><p>Everyday vegetables, picked with care and ready to make your next meal a little more delicious.</p></div>
          <div className="produce-grid">{vegetables.map((item) => <article className={`produce-card ${item.color}`} key={item.name}><span className="produce-emoji">{item.emoji}</span><span className="produce-tag">FRESH PICK</span><h3>{item.name}</h3><p>{item.note}</p></article>)}</div>
          <a className="text-link" href="#contact">Ask us what’s fresh today <ArrowRight size={16} /></a>
        </section>

        <section className="about-section" id="about"><div className="about-stamp"><Leaf size={29} /><span>Grown<br />with care</span></div><div className="about-copy"><span className="eyebrow">ROOTED IN COMMUNITY</span><h2>Good food.<br /><span>Good neighbours.</span></h2><p>David Tombe Vegetables is proud to bring fresh, nutritious produce to families in Bidibidi. We believe that healthy food should be close to home, fairly priced, and shared by everyone.</p><a className="button button-light" href="#contact">Say hello <ArrowRight size={17} /></a></div><div className="about-side"><span className="about-big-leaf"><Leaf size={95} strokeWidth={1} /></span><p>“Fresh food brings a little more goodness to every day.”</p><span className="signature">David Tombe</span></div></section>

        <section className="contact-section section-pad" id="contact"><div><span className="eyebrow eyebrow-dark">COME SAY HELLO</span><h2>Fresh food is<br /><span>just around the corner.</span></h2><p>Call David or stop by in Bidibidi Zone 2. We’d love to help you find something fresh for the table.</p></div><div className="contact-card"><div className="contact-item"><span className="contact-icon"><Phone size={20} /></span><div><small>GIVE US A CALL</small><a href="tel:+256776025489">+256 776 025 489</a></div></div><div className="contact-item"><span className="contact-icon"><MapPin size={21} /></span><div><small>FIND US</small><strong>Bidibidi Zone 2, Uganda</strong></div></div><a className="button button-primary contact-button" href="tel:+256776025489">Let’s talk <ArrowRight size={17} /></a></div></section>
      </main>
      <footer className="site-footer"><a className="footer-brand" href="#home"><Leaf size={20} /> David Tombe <em>Vegetables</em></a><span>Good food, good health. Grown together in Bidibidi.</span><a className="back-top" href="#home">Back to top ↑</a></footer>
    </>
  )
}

export default App
