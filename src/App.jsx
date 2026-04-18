import React, { useState, useEffect, useRef } from 'react';

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = ['Story', 'Architecture', 'Gallery', 'Visit'];
  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__logo">
        <span className="nav__logo-text">ಶ್ರೀ ವೇಣುಗೋಪಾಲ</span>
      </div>
      <button className="nav__hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        <span /><span /><span />
      </button>
      <ul className={`nav__links ${menuOpen ? 'nav__links--open' : ''}`}>
        {links.map(l => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{l}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg" style={{ backgroundImage: "url('/img1.png')" }} />
      <div className="hero__overlay" />
      <div className="hero__content">
        <p className="hero__eyebrow">12th Century · Hoysala Marvel · Karnataka</p>
        <h1 className="hero__title">
          <span className="hero__title-line">Sri Venugopala</span>
          <span className="hero__title-line hero__title-line--italic">Swamy Temple</span>
        </h1>
        <p className="hero__subtitle">Submerged for seven decades. Reborn in stone.</p>
        <a href="#story" className="hero__cta">Discover the Legend</a>
      </div>
      <div className="hero__scroll">
        <span>scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}

function StorySection() {
  const [ref, inView] = useInView();
  return (
    <section id="story" className="story section" ref={ref}>
      <div className={`story__inner ${inView ? 'fade-in' : ''}`}>
        <div className="section__label">The Story</div>
        <div className="story__grid">
          <div className="story__text-col">
            <h2 className="story__heading">A Temple<br /><em>Lost to the Waters</em></h2>
            <p>Built in the 12th century AD around the same time as the celebrated Chennakesava Temple at Somanathapura, the Venugopala Swamy Temple once stood proudly in the village of Kannambadi, Mandya district.</p>
            <p>When engineer M. Visvesvarayya conceived the Krishna Raja Sagara Dam project in 1909, Kannambadi and surrounding settlements were destined to be submerged. By 1930, the first phase of the dam was complete — and the ancient temple disappeared beneath the waters of the KRS reservoir.</p>
            <p>For over 70 years, it lay hidden underwater, reappearing only during drought years when reservoir levels dropped — a ghostly reminder of what once was.</p>
          </div>
          <div className="story__image-col">
            <div className="story__img-wrap">
              <img src="/img2.png" alt="Aerial view of the temple complex" />
              <div className="story__img-caption">Aerial view — surrounded by KRS backwaters</div>
            </div>
          </div>
        </div>

        <div className="story__timeline">
          {[
            { year: '12th C', event: 'Temple built during the Hoysala era' },
            { year: '1909', event: 'KRS Dam conceived by M. Visvesvarayya' },
            { year: '1930', event: 'Temple submerged under KRS reservoir' },
            { year: '2000', event: 'Temple re-emerges during severe drought' },
            { year: '2002', event: 'Khoday Foundation begins restoration' },
            { year: '2011', event: 'Temple fully restored at new Hosa Kannambadi site' },
          ].map((item, i) => (
            <div className="timeline-item" key={i}>
              <div className="timeline-item__year">{item.year}</div>
              <div className="timeline-item__dot" />
              <div className="timeline-item__event">{item.event}</div>
            </div>
          ))}
        </div>

        <div className="story__restoration">
          <div className="story__restoration-text">
            <h3>The Restoration</h3>
            <p>The Khoday Foundation undertook the monumental task of relocating and rebuilding the temple. Their architects documented the original structure with over <strong>16,000 photographs</strong> and video recordings, marking every single stone slab. Trained artisans and sculptors — including half a dozen experts from Tamil Nadu — meticulously reassembled each piece at the new site, approximately 1 km north of the original location.</p>
            <p>The restoration cost approximately <strong>₹2.5 crore</strong> and was completed in <strong>December 2011</strong>, returning this Hoysala jewel to its former glory beside the KRS backwaters.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArchSection() {
  const [ref, inView] = useInView();
  const features = [
    { icon: '🏛', title: 'Garbhagriha', desc: 'The sanctum sanctorum houses the presiding deity — Lord Krishna playing the flute as a cowherd (Venugopala).' },
    { icon: '🔲', title: 'Dual Prakaras', desc: 'The original complex featured two enclosure walls (prakaras) with grand gateway towers — akin to the Somanathapura temple.' },
    { icon: '🐘', title: 'Hoysala Friezes', desc: 'Characteristic Hoysala horizontal bands of elephants, horses, scrolling foliage, and deity figures adorn the outer walls.' },
    { icon: '🪔', title: 'Deepa Sthambha', desc: 'A grand lamp post flanks the entrance, illuminating the complex during festivals and evening aarti.' },
    { icon: '📐', title: 'Star-Shaped Plan', desc: 'Following classic Hoysala tradition, the temple platform follows a stellate (star-shaped) plan for dramatic shadow play.' },
    { icon: '🌊', title: 'Riverside Setting', desc: 'The new site places the temple at the edge of KRS backwaters — the reservoir laps at the outer walls at full capacity (124.80 ft).' },
  ];
  return (
    <section id="architecture" className="arch section" ref={ref}>
      <div className={`arch__inner ${inView ? 'fade-in' : ''}`}>
        <div className="section__label">Architecture</div>
        <h2 className="section__heading">Hoysala Craftsmanship<br /><em>in Every Stone</em></h2>
        <div className="arch__img-feature">
          <img src="/img4.jpg" alt="Hoysala architecture detail" />
          <div className="arch__img-overlay">
            <p>The temple's soapstone construction — a Hoysala hallmark — allowed sculptors to carve extraordinarily intricate details impossible in harder granite.</p>
          </div>
        </div>
        <div className="arch__grid">
          {features.map((f, i) => (
            <div className="arch__card" key={i}>
              <span className="arch__card-icon">{f.icon}</span>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  const [ref, inView] = useInView();
  const [active, setActive] = useState(null);
  const images = [
    { src: '/img1.png', caption: 'Stone chariot at sunset overlooking the KRS reservoir', label: 'Sunset at the Temple' },
    { src: '/img2.png', caption: 'Aerial view of the temple complex surrounded by KRS backwaters', label: "Bird's Eye View" },
    { src: '/img3.jpg', caption: 'The main temple structure under a dramatic monsoon sky', label: 'Monsoon Morning' },
    { src: '/img4.jpg', caption: 'Intricate Hoysala architecture — the inner temple structure', label: 'Hoysala Detail' },
  ];
  return (
    <section id="gallery" className="gallery section" ref={ref}>
      <div className={`gallery__inner ${inView ? 'fade-in' : ''}`}>
        <div className="section__label">Gallery</div>
        <h2 className="section__heading">Glimpses of<br /><em>Sacred Splendour</em></h2>
        <div className="gallery__grid">
          {images.map((img, i) => (
            <div className="gallery__item" key={i} onClick={() => setActive(img)}>
              <img src={img.src} alt={img.label} loading="lazy" />
              <div className="gallery__item-overlay">
                <span>{img.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {active && (
        <div className="lightbox" onClick={() => setActive(null)}>
          <div className="lightbox__content" onClick={e => e.stopPropagation()}>
            <button className="lightbox__close" onClick={() => setActive(null)}>✕</button>
            <img src={active.src} alt={active.label} />
            <p>{active.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}

function VisitSection() {
  const [ref, inView] = useInView();
  return (
    <section id="visit" className="visit section" ref={ref}>
      <div className={`visit__inner ${inView ? 'fade-in' : ''}`}>
        <div className="section__label">Plan Your Visit</div>
        <h2 className="section__heading">Find Your<br /><em>Way Here</em></h2>
        <div className="visit__grid">
          <div className="visit__card">
            <div className="visit__card-icon">📍</div>
            <h4>Location</h4>
            <p>Hosa Kannambadi, near Krishna Raja Sagara (KRS) Dam<br />Mandya District, Karnataka, India</p>
            <p className="visit__coords">12°26′40″N · 76°34′04″E</p>
            <a href="https://maps.google.com/?q=12.4444,76.5678" target="_blank" rel="noopener noreferrer" className="visit__link">Open in Maps →</a>
          </div>
          <div className="visit__card">
            <div className="visit__card-icon">🛣</div>
            <h4>How to Reach</h4>
            <p><strong>From Mysuru:</strong> ~35 km via KRS Road (approx. 45 min)</p>
            <p><strong>From Brindavan Gardens:</strong> ~9 km by road</p>
            <p><strong>From Bengaluru:</strong> ~140 km via Mysuru Expressway</p>
          </div>
          <div className="visit__card">
            <div className="visit__card-icon">🕰</div>
            <h4>Visiting Hours</h4>
            <p>Open daily for devotees and tourists</p>
            <p><strong>Morning:</strong> 6:00 AM – 1:00 PM</p>
            <p><strong>Evening:</strong> 4:00 PM – 8:00 PM</p>
            <p className="visit__note">Best time: Sunrise or sunset for golden light over KRS waters</p>
          </div>
          <div className="visit__card">
            <div className="visit__card-icon">💡</div>
            <h4>Tips</h4>
            <ul>
              <li>Visit Oct–Feb when the reservoir is full for the most dramatic views</li>
              <li>Combine with a visit to Brindavan Gardens & KRS Dam</li>
              <li>Dress modestly — it is an active place of worship</li>
              <li>Photography is permitted in the complex</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__title">ಶ್ರೀ ವೇಣುಗೋಪಾಲಸ್ವಾಮಿ ದೇವಸ್ಥಾನ</div>
        <p className="footer__sub">Sri Venugopala Swamy Temple · Hosa Kannambadi · Karnataka</p>
        <div className="footer__divider" />
        <p className="footer__credit">
          Restored by the Khoday Foundation · Completed December 2011<br />
          <span>A 12th-century Hoysala treasure, reborn from the depths of the KRS reservoir</span>
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="app">
      <Nav />
      <Hero />
      <StorySection />
      <ArchSection />
      <GallerySection />
      <VisitSection />
      <Footer />
    </div>
  );
}
