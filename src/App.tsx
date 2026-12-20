import { useState } from 'react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X, Instagram,
  MessageCircle, Shirt, Layers3, PencilRuler, MessagesSquare,
  ChevronRight, Plus, MoveUpRight
} from 'lucide-react'

const WA = 'https://wa.me/923177329450'
const IG = 'https://www.instagram.com/krafit_sports/'
const message = 'Hello Krafit Sports! I am interested in your custom sportswear collection. Please share more details.'
const waLink = `${WA}?text=${encodeURIComponent(message)}`

const categories = [
  { name: 'Custom Hoodies', desc: 'Everyday layers with room for your own identity.', tag: '01', image: 'photo-1556821840-3a63f95609a7' },
  { name: 'Custom Jackets', desc: 'Statement outerwear made personal.', tag: '02', image: 'photo-1544923246-77307dd654cb' },
  { name: 'T-Shirts', desc: 'A versatile canvas for your next idea.', tag: '03', image: 'photo-1521572163474-6864f9cf17ab' },
  { name: 'Tracksuits', desc: 'Coordinated looks for movement and downtime.', tag: '04', image: 'photo-1551488831-00ddcb6c6bd3' },
  { name: 'Gym Wear', desc: 'Training-inspired pieces with a clean look.', tag: '05', image: 'photo-1534438327276-14e5300c3a48' },
  { name: 'Sportswear', desc: 'Sport-led apparel for your everyday rotation.', tag: '06', image: 'photo-1517836357463-d25dfeac3438' },
  { name: 'Shorts', desc: 'Easy essentials for active days.', tag: '07', image: 'photo-1591195853828-11db59a44f6b' },
  { name: 'Team Uniforms', desc: 'Bring a shared team identity together.', tag: '08', image: 'photo-1574629810360-7efbbe195018' },
  { name: 'Training Wear', desc: 'A focused look for practice and preparation.', tag: '09', image: 'photo-1517838277536-fc6c9e7f5b4a' },
  { name: 'Sweatshirts', desc: 'Comfort-led staples with custom potential.', tag: '10', image: 'photo-1578681994506-b8f463449011' },
  { name: 'Custom Apparel', desc: 'Start with an idea. Make it your own.', tag: '11', image: 'photo-1523398002811-999ca8dec234' },
]
const gallery = [
  ['photo-1556821840-3a63f95609a7', 'Hoodie details'],
  ['photo-1544923246-77307dd654cb', 'Outerwear'],
  ['photo-1521572163474-6864f9cf17ab', 'Everyday tee'],
  ['photo-1551488831-00ddcb6c6bd3', 'Coordinated layers'],
  ['photo-1534438327276-14e5300c3a48', 'Training space'],
  ['photo-1517836357463-d25dfeac3438', 'Active moments'],
  ['photo-1591195853828-11db59a44f6b', 'Shorts'],
  ['photo-1578681994506-b8f463449011', 'Soft layers'],
]
const img = (id: string, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [form, setForm] = useState({ name: '', phone: '', email: '', category: 'Custom Apparel', details: '' })

  const nav = [
    ['Home', '#home'], ['Shop All', '#shop'], ['Collections', '#collections'],
    ['About Us', '#about'], ['Gallery', '#gallery'], ['Contact Us', '#contact'],
  ]
  const go = () => setMenuOpen(false)
  const submitEnquiry = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const body = [
      'Hello Krafit Sports! I would like to make an enquiry.',
      `Name: ${form.name}`, `WhatsApp: ${form.phone}`,
      form.email ? `Email: ${form.email}` : '',
      `Product category: ${form.category}`, `Message: ${form.details}`,
    ].filter(Boolean).join('\n')
    window.open(`${WA}?text=${encodeURIComponent(body)}`, '_blank', 'noopener,noreferrer')
  }

  return <div className="site-shell">
    <div className="announcement">CUSTOM SPORTSWEAR · YOUR STYLE · YOUR IDENTITY <span>—</span> MADE TO EXPRESS YOUR VISION</div>
    <header className="header">
      <a className="brand" href="#home" onClick={go} aria-label="Krafit Sports home">
        <span className="brand-mark">K<span>.</span></span>
        <span className="brand-name">KRAFIT <b>SPORTS</b><small>WEAR YOUR OWN VISION</small></span>
      </a>
      <nav className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
        {nav.map(([label, href]) => <a key={label} href={href} onClick={go}>{label}</a>)}
        <a className="mobile-wa" href={waLink} target="_blank" rel="noreferrer">Talk to us <ArrowUpRight size={15}/></a>
      </nav>
      <a className="header-cta" href={waLink} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Let's talk <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <img className="hero-image" src={img('photo-1530549387789-4c1017266635', 2200)} alt="Athlete in motion in a modern training environment" />
        <div className="hero-shade"/>
        <div className="hero-content">
          <p className="eyebrow light"><span/> CUSTOM APPAREL / EST. FOR YOUR EXPRESSION</p>
          <h1>WEAR YOUR<br/><em>OWN VISION.</em></h1>
          <p className="hero-sub">Premium Custom Sportswear<br/>Designed Around Your Style.</p>
          <p className="hero-copy">Explore custom apparel and sportswear made to represent your identity, your team and your vision.</p>
          <div className="hero-actions">
            <a className="btn btn-lime" href="#shop">Explore collection <ArrowUpRight size={17}/></a>
            <a className="btn btn-outline" href="#contact">Contact us <ArrowUpRight size={17}/></a>
          </div>
        </div>
        <div className="hero-side-note">MOVE WITH INTENTION <span>—</span> MAKE IT YOURS</div>
        <a className="scroll-cue" href="#shop"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={18}/></a>
        <div className="hero-index">01 <i/> 04</div>
      </section>

      <section className="ticker" aria-label="Brand message"><div className="ticker-track">
        {Array.from({length: 4}).map((_, i) => <span key={i}>CUSTOM IS THE STANDARD <b>✳</b> BUILT AROUND YOUR IDEA <b>✳</b> KRAFIT SPORTS <b>✳</b></span>)}
      </div></section>

      <section className="section shop-section" id="shop">
        <div className="section-top">
          <div><p className="eyebrow"><span/> THE KRAFIT EDIT / 001</p><h2>OUR CUSTOM<br/><em>SPORTSWEAR</em> COLLECTION</h2></div>
          <div className="section-intro"><p>One collection. Endless ways to make it yours. Explore apparel styles and start shaping something that feels like you.</p><a className="text-link" href="#contact">Have a custom idea? <ArrowUpRight size={16}/></a></div>
        </div>
        <div className="category-grid">
          {categories.map((item, i) => <a className={`category-card ${i === 0 || i === 5 ? 'category-wide' : ''}`} href="#contact" key={item.name}>
            <img src={img(item.image, 900)} alt={`${item.name} apparel inspiration`} loading="lazy"/>
            <div className="card-overlay"/>
            <span className="card-number">{item.tag} / 11</span>
            <div className="category-info"><div><h3>{item.name}</h3><p>{item.desc}</p></div><span className="circle-arrow"><ArrowUpRight size={19}/></span></div>
          </a>)}
        </div>
        <div className="collection-foot"><span>11 APPAREL DIRECTIONS</span><span>ALL STYLES / ONE COLLECTION</span><a href="#contact">Start a custom enquiry <ArrowRight size={16}/></a></div>
      </section>

      <section className="feature-section" id="collections">
        <div className="feature-image"><img src={img('photo-1523398002811-999ca8dec234', 1300)} alt="Modern sportswear styling and apparel" loading="lazy"/><span className="image-stamp">K / S<br/>CUSTOM<br/>CULTURE</span></div>
        <div className="feature-copy">
          <p className="eyebrow"><span/> THE KRAFIT POINT OF VIEW</p>
          <h2>BUILT FOR<br/><em>YOUR STYLE.</em></h2>
          <p className="feature-lead">Your look is your language. Find the pieces that speak it.</p>
          <div className="feature-list">
            {['Everyday Sportswear','Performance Inspired Apparel','Custom Teamwear','Streetwear Essentials'].map((x,i)=><a href="#contact" key={x}><span>0{i+1}</span>{x}<ArrowUpRight size={17}/></a>)}
          </div>
          <a className="btn btn-dark" href="#shop">Explore all apparel <ArrowUpRight size={17}/></a>
        </div>
      </section>

      <section className="about-section section" id="about">
        <div className="about-copy">
          <p className="eyebrow"><span/> A LITTLE ABOUT US</p>
          <h2>MADE TO<br/><em>MEAN MORE.</em></h2>
          <p>Krafit Sports is a custom apparel and sportswear brand focused on bringing your clothing ideas to life. From hoodies and jackets to T-shirts, tracksuits and teamwear, explore apparel options that reflect your personal style, brand identity and team spirit.</p>
          <p>Our goal is to make discovering custom apparel simple, creative and convenient.</p>
          <a className="text-link" href="#contact">Get to know the possibilities <ArrowUpRight size={16}/></a>
        </div>
        <div className="about-visual"><img src={img('photo-1517836357463-d25dfeac3438', 1100)} alt="Athlete preparing for a workout" loading="lazy"/><div className="about-caption"><b>YOUR IDEA.</b><br/>YOUR IDENTITY.</div><span className="vertical-label">KRAFIT SPORTS / CUSTOM APPAREL</span></div>
      </section>

      <section className="values-section">
        <div className="section values-inner">
          <div className="values-heading"><p className="eyebrow light"><span/> THE KRAFIT DIFFERENCE</p><h2>WHY KRAFIT<br/><em>SPORTS?</em></h2><p>Apparel is personal. The process of exploring it should be too.</p></div>
          <div className="values-grid">
            {[
              [Shirt,'Custom Apparel Options','Explore apparel styles that leave room for your own direction.'],
              [Layers3,'Multiple Sportswear Styles','From everyday staples to team-inspired looks, all in one place.'],
              [PencilRuler,'Personalised Design Enquiries','Share the details of the look you have in mind.'],
              [MessagesSquare,'Direct Customer Communication','Talk through your enquiry with Krafit Sports directly.'],
            ].map(([Icon,title,desc]: any,i)=><div className="value-card" key={title}><span className="value-no">0{i+1}</span><Icon size={27} strokeWidth={1.4}/><h3>{title}</h3><p>{desc}</p></div>)}
          </div>
        </div>
      </section>

      <section className="custom-banner">
        <img src={img('photo-1558618666-fcd25c85cd64', 1900)} alt="Athletic apparel and training inspired scene" loading="lazy"/>
        <div className="custom-overlay"/>
        <div className="custom-content"><p className="eyebrow light"><span/> YOUR NEXT IDEA STARTS HERE</p><h2>YOUR STYLE.<br/>YOUR IDEA.<br/><em>YOUR APPAREL.</em></h2><p>Have an idea for custom sportswear? Contact Krafit Sports and share the apparel style you are looking for.</p>
          <div className="custom-actions"><a className="btn btn-lime" href={waLink} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Contact on WhatsApp</a><a className="btn btn-outline" href={IG} target="_blank" rel="noreferrer"><Instagram size={17}/> Follow on Instagram</a></div>
        </div>
      </section>

      <section className="process-section section">
        <div className="process-heading"><p className="eyebrow"><span/> SIMPLE BY DESIGN</p><h2>FROM IDEA<br/>TO <em>ENQUIRY.</em></h2><p>A straightforward way to start a conversation about your custom apparel.</p></div>
        <div className="steps">
          {[
            ['01','EXPLORE','Browse the available apparel collections.'],
            ['02','SHARE YOUR IDEA','Tell us about the apparel you want.'],
            ['03','DISCUSS YOUR REQUIREMENTS','Contact our team to discuss your design and requirements.'],
            ['04','GET IN TOUCH','Continue your enquiry directly through WhatsApp.'],
          ].map(([n,title,desc])=><div className="step" key={n}><div className="step-top"><span>{n}</span><ArrowUpRight size={18}/></div><h3>{title}</h3><p>{desc}</p></div>)}
        </div>
      </section>

      <section className="gallery-section section" id="gallery">
        <div className="section-top gallery-head"><div><p className="eyebrow"><span/> VISUAL INSPIRATION / 002</p><h2>THE DETAILS.<br/><em>THE ENERGY.</em></h2></div><p>A visual moodboard of apparel, movement and everyday sportswear style. Tap an image to take a closer look.</p></div>
        <div className="gallery-grid">
          {gallery.map(([id,label],i)=><button className={`gallery-tile tile-${i+1}`} key={id} onClick={()=>setLightbox(i)} aria-label={`View ${label}`}><img src={img(id, 900)} alt={label} loading="lazy"/><span>{label}<MoveUpRight size={16}/></span></button>)}
        </div>
        <a className="instagram-link" href={IG} target="_blank" rel="noreferrer"><Instagram size={18}/> Follow @krafit_sports <ArrowUpRight size={16}/></a>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-left"><p className="eyebrow light"><span/> LET'S TALK / 003</p><h2>LET'S CREATE<br/>SOMETHING<br/><em>TOGETHER.</em></h2><p>Tell us what you're imagining. Share your apparel idea and start a direct conversation with Krafit Sports.</p>
          <div className="contact-method"><span>DIRECT LINE</span><a href={waLink} target="_blank" rel="noreferrer">+92 317 7329450 <ArrowUpRight size={16}/></a></div>
          <div className="contact-method"><span>SOCIAL</span><a href={IG} target="_blank" rel="noreferrer">@krafit_sports <ArrowUpRight size={16}/></a></div>
        </div>
        <form className="contact-form" onSubmit={submitEnquiry}>
          <div className="form-head"><span>START A CONVERSATION</span><span>FORM / 01</span></div>
          <label>FULL NAME<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name"/></label>
          <div className="form-row">
            <label>WHATSAPP NUMBER<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+ country code"/></label>
            <label>EMAIL <i>(OPTIONAL)</i><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label>
          </div>
          <label>PRODUCT CATEGORY<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.map(c=><option key={c.name}>{c.name}</option>)}</select></label>
          <label>YOUR MESSAGE<textarea required rows={4} value={form.details} onChange={e=>setForm({...form,details:e.target.value})} placeholder="Tell us a little about the apparel you're looking for..."/></label>
          <button className="btn btn-lime form-submit" type="submit">Send enquiry via WhatsApp <ArrowUpRight size={17}/></button>
          <p className="form-note">Your message will open in WhatsApp for you to review and send. This form does not store submissions.</p>
        </form>
      </section>
    </main>

    <footer className="footer">
      <div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark">K<span>.</span></span><span className="brand-name">KRAFIT <b>SPORTS</b><small>WEAR YOUR OWN VISION</small></span></a><p>Custom Sportswear.<br/>Your Style. Your Identity.</p><a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={16}/></a></div>
      <div className="footer-bottom"><span>© 2026 Krafit Sports. All Rights Reserved.</span><div>{nav.filter(([x])=>x!=='Collections').map(([x,y])=><a href={y} key={x}>{x}</a>)}</div><div className="footer-social"><a href={WA} target="_blank" rel="noreferrer">WHATSAPP</a><a href={IG} target="_blank" rel="noreferrer">INSTAGRAM</a></div></div>
    </footer>

    <a className="floating-wa" href={waLink} target="_blank" rel="noreferrer" aria-label="Chat with Krafit Sports on WhatsApp"><MessageCircle size={22}/><span>LET'S CHAT</span></a>

    {lightbox !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image" onClick={()=>setLightbox(null)}><button className="lightbox-close" onClick={()=>setLightbox(null)} aria-label="Close image"><X/></button><img src={img(gallery[lightbox][0], 1600)} alt={gallery[lightbox][1]}/><p>{gallery[lightbox][1]}</p></div>}
  </div>
}

export default App
