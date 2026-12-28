import { site } from '@/content/site';
import { meta, lodgingSchema } from '@/lib/meta';
import { Header } from '@/components/Chrome';
import { Img } from '@/components/Img';
import { Crumbs, Faq, JsonLd, NextChapter, type QA } from '@/components/Bits';
import { BookingBand, TitleBlock } from '@/components/Sections';
import { InShort } from '@/components/Sections';

export const metadata = meta('/the-villa/', '4 Bedroom Villa in Wayanad with Private Pool | Maison Claire',
  'A two-storey, 4-bedroom holiday home in Meppadi, Wayanad: king beds, attached baths, three lounges, a full kitchen and a private pool.', { image: 'exterior-day' });

const faqs: QA[] = [
  { q: 'What is a service villa in Wayanad?', text: 'A service villa is a furnished house rented whole to guests, rather than a room in a hotel or in the owner\u2019s home. At Maison Claire, one group has all four bedrooms, the kitchen, the lounges and the private pool. Check-in is by door keypad, and the owner is on WhatsApp.', a: <p>A service villa is a furnished house rented whole to guests, rather than a room in a hotel or in the owner’s home. At Maison Claire, one group has all four bedrooms, the kitchen, the lounges and the private pool. Check-in is by door keypad, and the owner is on WhatsApp.</p> },
  { q: 'Is Maison Claire a homestay?', text: 'No. In a homestay the owner\u2019s family lives in the house. Maison Claire is rented whole, so your group has the house, the private pool and the kitchen to itself.', a: <p>No. In a homestay the owner’s family lives in the house. Maison Claire is rented whole, so your group has the house, the private pool and the kitchen to itself. Our <a href="/villa-vs-resort-wayanad/">villa or resort guide</a> explains the difference.</p> },
  { q: 'Can we rent the entire villa?', text: 'Yes. The entire villa is rented to one group at a time, including the pool, garden, kitchen and lounges.', a: <p>Yes. The entire villa is rented to one group at a time, including the pool, garden, kitchen and lounges. <a href="/rates-booking/">See dates and the price</a>.</p> },
];

export default function Page() {
  return (
    <>
      <Header current="/the-villa/" />
      <main id="main">
        <TitleBlock
          crumbs={<Crumbs items={[['/the-villa/', 'The villa']]} />}
          title={<>A four-bedroom villa with a private pool, <em>in Meppadi, Wayanad</em></>}
          intro={<p>Two floors. Four king bedrooms, each with its own bathroom, two on each floor. Three lounges, a full kitchen and the pool. All of it is for your group alone.</p>}
        />
        <div className="wrap"><div className="ph ratio-wide"><Img name="exterior-day" alt="The two-storey white villa with a stone path through the garden" priority sizes="(min-width: 1320px) 1272px, 100vw" /></div></div>

        <section className="wrap section--tight" aria-label="At a glance">
          <dl className="glance">
            <div><dt className="cap cap--muted">Bedrooms</dt><dd>{site.bedrooms}, king beds</dd></div>
            <div><dt className="cap cap--muted">Bathrooms</dt><dd>{site.bathrooms}, attached</dd></div>
            <div><dt className="cap cap--muted">Sleeps</dt><dd>{site.sleeps}–{site.maxGuests} guests</dd></div>
            <div><dt className="cap cap--muted">Pool</dt><dd>Private, infinity edge</dd></div>
            <div><dt className="cap cap--muted">Check-out</dt><dd>{site.checkOut}</dd></div>
          </dl>
        </section>

        <section className="section--tight wrap">
          <div className="g12">
            <div className="c-1-5 stack">
              <p className="cap cap--pool">The idea</p>
              <h2 className="d2">The whole house, <em>for your group</em></h2>
            </div>
            <div className="c-7-6 body lead">
              <p>Maison Claire is a service villa: you rent the whole house rather than a room in it. When you arrive, nobody else is staying. The pool, the lawn, the kitchen and all four bedrooms are yours until check-out.</p>
              <p>That is the difference from a resort. You eat when you like, swim when you like, and the children can be as loud as children are.</p>
            </div>
          </div>
        </section>

        <section className="section--tight wrap">
          <div className="cards cards--4 cards--stagger cards--2m">
            <a className="card" href="/bedrooms/"><div className="ph ratio-34"><Img name="bedroom-mountain-view" alt="Bedroom with a king bed and glass doors facing the hills" sizes="(min-width: 1000px) 24vw, (min-width: 640px) 45vw, 100vw" /></div><h3 className="d4">Bedrooms →</h3><p>Four king rooms with their own bathrooms. Two face Chembra Peak.</p></a>
            <a className="card" href="/private-pool/"><div className="ph ratio-34"><Img name="exterior-pool" alt="The private pool beside the villa" sizes="(min-width: 1000px) 24vw, (min-width: 640px) 45vw, 100vw" /></div><h3 className="d4">The pool →</h3><p>Private, with an infinity edge facing the hills.</p></a>
            <a className="card" href="/kitchen-dining/"><div className="ph ratio-34"><Img name="kitchen-evening" alt="The kitchen in the evening" sizes="(min-width: 1000px) 24vw, (min-width: 640px) 45vw, 100vw" /></div><h3 className="d4">Kitchen &amp; dining →</h3><p>Cook your own meals and eat at a table for eight.</p></a>
            <a className="card" href="/living-spaces/"><div className="ph ratio-34"><Img name="living-grey" alt="Lounge with grey sofas" sizes="(min-width: 1000px) 24vw, (min-width: 640px) 45vw, 100vw" /></div><h3 className="d4">Living spaces →</h3><p>Three lounges and balconies for when the group splits up.</p></a>
          </div>
        </section>

        <InShort>
          <p>A 4 bedroom villa for rent in Meppadi, Wayanad, with a private pool, a full kitchen and a dining table for eight. It gives a large family, or a group of friends, a whole house to themselves instead of a row of hotel rooms.</p>
        </InShort>

        <section className="section band-mist">
          <div className="wrap g12">
            <div className="c-1-6 stack">
              <p className="cap cap--pool">Included in every stay</p>
              <ul className="ticks">
                <li>The entire villa</li>
                <li>Private infinity pool</li>
                <li>Full kitchen</li>
                <li>Washing machine</li>
                {site.ac && <li>Air-conditioned bedrooms</li>}
                <li>Chembra Peak views from two bedrooms</li>
                <li>Three lounges and a TV</li>
                <li>Keypad self check-in</li>
                {site.wifi && <li>Wi-Fi</li>}
                {site.parking && <li>{site.parking}</li>}
              </ul>
            </div>
            <div className="c-8-5 stack">
              <p className="cap cap--pool">Good to know</p>
              <p className="body">Check-out is by {site.checkOut}{site.checkIn ? `, check-in from ${site.checkIn}` : ''}. Every guest needs a photo ID, and the main guest must be 18 or over. <a href="/house-rules/">Read the house rules</a>.</p>
            </div>
          </div>
        </section>

        <section className="section wrap" id="three-bedrooms">
          <div className="g12">
            <div className="c-1-4 stack"><p className="cap cap--pool">Smaller groups</p><h2 className="d2">Only need <em>three bedrooms?</em></h2></div>
            <div className="c-6-7 prose">
              <p>Six of you? Take Maison Claire as a 3 BHK villa: three bedrooms instead of four, with the same private pool. It sleeps 6, or up to 9 with one extra guest in each room.</p>
              <p>You still have the villa to yourselves. No other guests stay in the house, and the pool, kitchen, lounges and garden are yours. Ask for the three-bedroom option on WhatsApp, or see it on <a href={site.threeBedroomListing} target="_blank" rel="noopener">Airbnb<span className="sr-only"> (opens in a new tab)</span></a>.</p>
              <table>
                <thead><tr><th scope="col">Your group</th><th scope="col">Bedrooms</th><th scope="col">How you sleep</th></tr></thead>
                <tbody>
                  <tr><th scope="row">6 people</th><td>3</td><td>Two to a room</td></tr>
                  <tr><th scope="row">8 people</th><td>4</td><td>Two to a room</td></tr>
                  <tr><th scope="row">10 to {site.maxGuests} people</th><td>4</td><td>Two to a room, plus one extra guest where needed. See the <a href="/villa-for-12-guests-wayanad/">sleeping plan</a></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section--tight wrap">
          <div className="g12">
            <div className="c-1-4"><h2 className="d2">Questions <em>about the villa</em></h2></div>
            <div className="c-6-7"><Faq items={faqs} /></div>
          </div>
        </section>

        <BookingBand title="See if your dates are free" />
        <NextChapter href="/private-pool/" title="The Pool" img="pool-dusk-portrait" />
      </main>
      <JsonLd data={lodgingSchema()} />
    </>
  );
}
