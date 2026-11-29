import { useEffect, useState } from 'react'
import { ExternalLink, Layout, WHATSAPP_DESK_URL } from '../components/Chrome.jsx'
import { Photo } from '../components/Photo.jsx'
import { TeeMock } from '../components/TeeMock.jsx'
import { CAMPAIGN, timeLeft } from '../data/campaign.js'
import { lookbook, lookbookHref } from '../data/lookbook.js'
import { calculatePrintsPrice, formatPrice, getDesignById, getGarmentById, getMinArtworkPrice, getPlacementConfig } from '../data/catalogue.js'
import { FAMILY_TIERS, percent } from '../services/family.js'

const PLACEMENTS = ['front-center', 'front-small', 'back-center', 'left-sleeve']

function Countdown() {
  const [left, setLeft] = useState(() => timeLeft())
  useEffect(() => {
    const timer = setInterval(() => setLeft(timeLeft()), 1000)
    return () => clearInterval(timer)
  }, [])
  if (!left) return null
  const parts = [['days', left.days], ['hours', left.hours], ['minutes', left.minutes], ['seconds', left.seconds]]
  return (
    <div className="bf-countdown" role="timer" aria-label={`${CAMPAIGN.countdown.label} ${left.days} days and ${left.hours} hours`}>
      <p className="bf-countdown-label">{CAMPAIGN.countdown.label}</p>
      <ol className="bf-countdown-units" aria-hidden="true">
        {parts.map(([unit, value]) => (
          <li key={unit}><strong>{String(value).padStart(2, '0')}</strong><span>{unit}</span></li>
        ))}
      </ol>
    </div>
  )
}

export function BlackFridayPage() {
  const tee = getGarmentById('classic-tee')
  const kids = getGarmentById('kids-classic-tee')
  const colour = tee.colours.find((entry) => entry.name === CAMPAIGN.hero.colour) || tee.colours[0]
  const front = [{ placement: 'front-center', designId: CAMPAIGN.hero.front }, { placement: 'left-sleeve', designId: CAMPAIGN.hero.sleeve }]
  const back = [{ placement: 'back-center', designId: CAMPAIGN.hero.back }]
  const frontDesign = getDesignById(CAMPAIGN.hero.front)
  const backDesign = getDesignById(CAMPAIGN.hero.back)
  const sleeveDesign = getDesignById(CAMPAIGN.hero.sleeve)
  const heroPrice = calculatePrintsPrice('classic-tee', [...front, ...back])
  const heroHref = `product.html?garment=classic-tee&colour=${encodeURIComponent(colour.name)}&front=${frontDesign.code.replace('IS-', '')}c&back=${backDesign.code.replace('IS-', '')}&ls=${sleeveDesign.code.replace('IS-', '')}`
  const artwork = getMinArtworkPrice()
  const gallery = CAMPAIGN.gallery.map((id) => lookbook.find((entry) => entry.id === id)).filter(Boolean)

  return (
    <Layout current="black-friday">
      <div className="bf">
        <section className="bf-hero" aria-labelledby="bf-title">
          <div className="wrap bf-hero-grid">
            <div className="bf-hero-copy">
              <p className="bf-tag">{CAMPAIGN.name}</p>
              <p className="bf-hook">{CAMPAIGN.hook}</p>
              <h1 id="bf-title">{CAMPAIGN.headline.map((line) => <span key={line}>{line}</span>)}</h1>
              <p className="bf-lede">{CAMPAIGN.lede}</p>
              <div className="hero-actions">
                <a className="btn bf-btn" href={heroHref}>Start customising</a>
                <a className="btn btn-ghost" href="#bf-looks">See the looks</a>
              </div>
              <p className="bf-fine">{CAMPAIGN.fine}</p>
              <Countdown />
            </div>
            <figure className="bf-window">
              <div className="bf-window-bar" aria-hidden="true"><span /><span /><span /><em>intersacks · customiser</em></div>
              <div className="bf-window-body">
                <TeeMock colour={colour} view="front" prints={front} layout="hero" priority alt={`${frontDesign.name} on the front and ${sleeveDesign.name} on the sleeve of a ${colour.name.toLowerCase()} Classic Tee`} />
                <TeeMock colour={colour} view="back" prints={back} layout="card" alt={`${backDesign.name} on the back of the same tee`} className="bf-window-back" />
              </div>
              <figcaption>
                <span>{colour.name} Classic Tee · front, back and sleeve</span>
                <strong>{formatPrice(heroPrice)}</strong>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="band" aria-labelledby="bf-steps-title">
          <div className="wrap">
            <div className="section-head">
              <p className="kicker">How it works</p>
              <h2 id="bf-steps-title">Your tee in four steps.</h2>
            </div>
            <ol className="bf-steps">
              <li><h3>Pick the tee.</h3><p>The Classic Tee in {tee.colours.length} colours, sizes {tee.sizes[0]} to {tee.sizes.at(-1)}. Kids sizes too.</p></li>
              <li><h3>Choose the artwork.</h3><p>Original InterSacks designs, from {formatPrice(artwork)} a print.</p></li>
              <li><h3>Place it.</h3><p>Front, back or sleeve. The price updates as you add each print.</p></li>
              <li><h3>Send on WhatsApp.</h3><p>Your order is written out for you. We confirm it before anything is made.</p></li>
            </ol>
          </div>
        </section>

        <section className="band band-quiet" aria-labelledby="bf-detail-title">
          <div className="wrap">
            <div className="section-head">
              <p className="kicker">Every detail</p>
              <h2 id="bf-detail-title">Every detail. One tee.</h2>
            </div>
            <div className="bf-features">
              <article className="bf-feature bf-feature-wide">
                <div className="bf-pair">
                  <TeeMock colour={colour} view="front" prints={front} layout="card" alt="Front of the tee with the front and sleeve prints" />
                  <TeeMock colour={colour} view="back" prints={back} layout="card" alt="Back of the tee with the big back print" />
                </div>
                <h3>Design beyond the front.</h3>
                <p>Add artwork to the back and the sleeves as well. See every side before you order.</p>
              </article>
              <article className="bf-feature">
                <ul className="bf-price-list">
                  {PLACEMENTS.map((id) => {
                    const config = getPlacementConfig(id)
                    return <li key={id}><span>{config.name}</span><strong>+{formatPrice(config.price)}</strong></li>
                  })}
                </ul>
                <h3>Know your price.</h3>
                <p>Every print position has its own price, shown as you build. No surprises in the bag.</p>
              </article>
              <article className="bf-feature">
                <ul className="bf-swatches" aria-label="Classic Tee colours">
                  {tee.colours.map((entry) => <li key={entry.name}><span style={{ background: entry.value }} aria-hidden="true" />{entry.name}</li>)}
                </ul>
                <h3>Make it yours.</h3>
                <p>{tee.colours.length} fabric colours. Your print sits in the same spot on every one.</p>
              </article>
              <article className="bf-feature">
                <ul className="bf-sizes" aria-label="Sizes">
                  {tee.sizes.map((size) => <li key={size}>{size}</li>)}
                  {kids?.sizes.map((size) => <li key={size} className="is-kids">{size}</li>)}
                </ul>
                <h3>One design, every size.</h3>
                <p>Adult {tee.sizes[0]}–{tee.sizes.at(-1)} and kids {kids?.sizes[0]} to {kids?.sizes.at(-1)}, so the whole family can match.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="band" aria-labelledby="bf-real-title">
          <div className="wrap bf-real">
            <div className="section-head">
              <p className="kicker">Not just a picture</p>
              <h2 id="bf-real-title">Not just a picture. A real tee.</h2>
              <p>A mockup shows you a tee. Here the preview is the order: the same build goes to us on WhatsApp, with a link back to it.</p>
            </div>
            <div className="bf-docs">
              <article className="bf-doc">
                <p className="bf-doc-type">WhatsApp order</p>
                <ul className="bf-doc-lines">
                  <li><span>1 × Classic Tee · {colour.name} · L</span><em>{formatPrice(tee.basePrice)}</em></li>
                  <li><span>Front centre: {frontDesign.name} ({frontDesign.code})</span><em>print</em></li>
                  <li><span>Back: {backDesign.name} ({backDesign.code})</span><em>print</em></li>
                  <li><span>Left sleeve: {sleeveDesign.name} ({sleeveDesign.code})</span><em>print</em></li>
                  <li><span>Preview link to this exact tee</span><em>link</em></li>
                </ul>
                <h3>Your order, written out.</h3>
                <p>Every piece, colour, size and print with its design code, plus a reference number. Nothing to retype.</p>
              </article>
              <article className="bf-doc">
                <p className="bf-doc-type">Confirmed before it’s made</p>
                <ul className="bf-doc-lines">
                  <li><span>Sizing and delivery area</span><em>checked</em></li>
                  <li><span>50% deposit or pay in full</span><em>your pick</em></li>
                  <li><span>EFT details or a payment link</span><em>on WhatsApp</em></li>
                </ul>
                <h3>A person checks it.</h3>
                <p>The team confirms your order and delivery with you before anything is printed. Nothing is charged on the website.</p>
              </article>
            </div>
          </div>
        </section>

        {gallery.length ? (
          <section id="bf-looks" className="band bf-dark" aria-labelledby="bf-looks-title">
            <div className="wrap">
              <div className="section-head">
                <p className="kicker">Lookbook</p>
                <h2 id="bf-looks-title">Ready for your wardrobe.</h2>
                <p>Original InterSacks artwork. Tap a look to buy it or put it on your own tee.</p>
              </div>
              <ul className="bf-gallery" role="list">
                {gallery.map((entry) => (
                  <li key={entry.id}>
                    <a href={lookbookHref(entry)}>
                      <Photo layout="lookbook" src={entry.image} alt={entry.alt} />
                      <strong>{entry.name}</strong>
                      <span>{entry.tagline}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section className="band" aria-labelledby="bf-pick-title">
          <div className="wrap">
            <div className="section-head">
              <p className="kicker">Pick your piece</p>
              <h2 id="bf-pick-title">Start with one. Order for everyone.</h2>
            </div>
            <ul className="bf-plans" role="list">
              <li className="bf-plan">
                <h3>Kids Classic Tee</h3>
                <p>For the little ones.</p>
                <p className="bf-plan-price">{formatPrice(kids.basePrice)}<span> plain</span></p>
                <ul>
                  <li>Sizes {kids.sizes[0]} to {kids.sizes.at(-1)}</li>
                  <li>{kids.colours.length} colours</li>
                  <li>Any archive design, from +{formatPrice(artwork)}</li>
                </ul>
                <a className="btn btn-ghost" href="product.html?garment=kids-classic-tee">Customise kids tee</a>
              </li>
              <li className="bf-plan is-featured">
                <p className="bf-plan-badge">Most popular</p>
                <h3>Classic Tee</h3>
                <p>Your design, front to back.</p>
                <p className="bf-plan-price">{formatPrice(tee.basePrice)}<span> plain</span></p>
                <ul>
                  <li>Sizes {tee.sizes[0]} to {tee.sizes.at(-1)}</li>
                  <li>{tee.colours.length} colours</li>
                  <li>Front, back and sleeve prints</li>
                  <li>Preview link with your order</li>
                </ul>
                <a className="btn bf-btn" href="product.html?garment=classic-tee">Customise Classic Tee</a>
              </li>
              <li className="bf-plan">
                <h3>Family Kit</h3>
                <p>Matching tees, adults and kids.</p>
                <p className="bf-plan-price">{percent(FAMILY_TIERS[0].rate)}<span> off 6+ tees</span></p>
                <ul>
                  <li>{FAMILY_TIERS[1].min}+ matching tees: {percent(FAMILY_TIERS[1].rate)} off</li>
                  <li>{FAMILY_TIERS[0].min}+ matching tees: {percent(FAMILY_TIERS[0].rate)} off</li>
                  <li>Mix adult and kids sizes</li>
                </ul>
                <a className="btn btn-ghost" href="product.html?garment=classic-tee&kit=1">Build a Family Kit</a>
              </li>
              <li className="bf-plan">
                <h3>Custom order</h3>
                <p>Teams, schools, events, business.</p>
                <p className="bf-plan-price">Quote<span> on WhatsApp</span></p>
                <ul>
                  <li>Your own idea or text</li>
                  <li>Design proof to approve</li>
                  <li>Bulk quantities</li>
                </ul>
                <a className="btn btn-ghost" href="custom.html">Get a quote</a>
              </li>
            </ul>
            <p className="fine-print">Prices in rand. Pay a 50% deposit or in full once your order is confirmed. Custom prints can’t be refunded once printing starts.</p>
          </div>
        </section>

        <section className="band band-quiet" aria-labelledby="bf-faq-title">
          <div className="wrap bf-faq">
            <h2 id="bf-faq-title">FAQ</h2>
            <div>
              <details><summary>How do I order?</summary><p>Build your tee in the customiser, add it to your bag and tap Send on WhatsApp. Your order is written out for you, and we confirm it with you there.</p></details>
              <details><summary>How do I pay?</summary><p>Once your order is confirmed, pick a 50% deposit or pay in full. We send EFT details or a payment link on WhatsApp. The balance is due before dispatch or collection.</p></details>
              <details><summary>What does a print cost?</summary><p>The Classic Tee is {formatPrice(tee.basePrice)} plain. Each print adds to that: {PLACEMENTS.map((id) => `${getPlacementConfig(id).name.toLowerCase()} +${formatPrice(getPlacementConfig(id).price)}`).join(', ')}.</p></details>
              <details><summary>Which sizes do you have?</summary><p>Adult {tee.sizes.join(', ')}. Kids {kids?.sizes.join(', ')}.</p></details>
              <details><summary>How does delivery work?</summary><p>Tell us your delivery area when you send the order. We confirm delivery or collection with you on WhatsApp.</p></details>
              <details><summary>Can I return a custom tee?</summary><p>Custom prints are made for you, so they can’t be refunded once printing starts. That’s why we confirm everything first.</p></details>
              <details><summary>Can you print my own design or logo?</summary><p>Yes, as a custom order. For a school, club or company logo we need written permission from its owner. <a href="custom.html">Get a quote</a>.</p></details>
              <details><summary>Is the artwork original?</summary><p>Yes. Every design in the archive is original InterSacks artwork.</p></details>
            </div>
          </div>
        </section>

        <section className="bf-closing" aria-labelledby="bf-closing-title">
          <div className="wrap">
            <h2 id="bf-closing-title">{CAMPAIGN.closing.map((line) => <span key={line}>{line}</span>)}</h2>
            <div className="hero-actions">
              <a className="btn bf-btn" href="product.html?garment=classic-tee">Start customising</a>
              <ExternalLink className="btn btn-ghost" href={WHATSAPP_DESK_URL}>Ask us on WhatsApp</ExternalLink>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}
