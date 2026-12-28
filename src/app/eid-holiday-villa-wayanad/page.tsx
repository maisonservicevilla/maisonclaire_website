import { site } from '@/content/site';
import { meta } from '@/lib/meta';
import { Landing } from '@/components/Landing';
import type { QA } from '@/components/Bits';

const qa = (q: string, text: string, a?: React.ReactNode): QA => ({ q, a: a ?? <p>{text}</p>, text });

const dates: [string, string, string][] = [
  ['Eid al-Fitr', 'Around Wednesday 10 March', 'Midweek. The weekend after is 12 to 14 March.'],
  ['Eid al-Adha (Bakrid)', 'Around Monday 17 May', 'A three-day weekend, 15 to 17 May, in the school holidays.'],
];

export const metadata = meta('/eid-holiday-villa-wayanad/', 'Eid Holiday Villa in Wayanad 2027 | Private Family Stay',
  'An Eid holiday villa in Wayanad for one family: private pool, 4 bedrooms and your own kitchen in Meppadi. 2027 Eid dates and routes from Malabar.', { image: 'living-warm' });

export default function Page() {
  return (
    <Landing path="/eid-holiday-villa-wayanad/" crumb="Eid holidays" heroImg="living-warm" heroAlt="Sitting room with two beige sofas, a round rug and soft ceiling lights"
      title={<>An Eid holiday villa in Wayanad, <em>for the whole family</em></>}
      facts={['Whole villa', 'Private pool', 'Full kitchen', `Up to ${site.maxGuests} guests`]}
      lead={<>Once the prayers and family visits are done, take everyone up to the hills. Maison Claire is one private house in Meppadi with four bedrooms, a kitchen and a pool <em>that no other family uses</em>.</>}
      module={
        <section className="section--tight band-mist">
          <div className="wrap g12">
            <div className="c-1-4 stack"><p className="cap cap--pool">Eid 2027</p><h2 className="d2">The dates, <em>moon permitting</em></h2></div>
            <div className="c-6-7">
              <ol className="plan">{dates.map(([n, w, d]) => <li key={n}><span className="plan__n">{n}</span><span className="cap cap--muted">{w}</span><span className="plan__d">{d}</span></li>)}</ol>
              <p className="small" style={{ marginTop: 20 }}>From the provisional <a href="https://www.greythr.com/wiki/acts/st-kerala/holidays/2027/" target="_blank" rel="noopener">2027 Kerala holiday list</a>. Eid follows the sighting of the moon, so the day can move.</p>
            </div>
          </div>
        </section>
      }
      points={[
        { h: 'Your own kitchen for Eid food', t: <p>Bring your large biriyani pot and cook the Eid meal yourselves. The kitchen has a hob with a chimney, a fridge and a microwave, and your family is the only one cooking in it. The <a href="/kitchen-dining/">kitchen page</a> shows the layout.</p>, img: 'kitchen-evening', alt: 'Kitchen in the evening with a black fridge, washing machine and microwave' },
        { h: 'Swim without strangers', t: <p>The villa takes one group at a time, so there are no other guests at the pool or in the garden. If you want to know what can be seen from outside, ask us on WhatsApp before you book.</p>, img: 'pool-view-portrait', alt: 'The pool edge with the mountains beyond' },
        { h: 'Space for three generations', t: <p>Four king bedrooms, each with its own bathroom, two of them on the ground floor for grandparents. Three lounges mean the elders can talk in one while the cousins take over another.</p>, img: 'living-teal-light', alt: 'Bright lounge with a teal sofa and tall windows' },
      ]}
      plan={{ title: <>Driving up <em>from Malabar</em></>, body: <><p><b>From Malappuram,</b> the road through Nilambur and the Nadukani ghat reaches the Meppadi side of Wayanad and avoids the Thamarassery ghat. Allow about 3 to 3.5 hours, and cross the ghat in daylight. The <a href="/malappuram-to-wayanad/">Malappuram route guide</a> has each turn.</p><p><b>From Kozhikode,</b> it is about 76 km up the Thamarassery ghat. Festival traffic there can stand still for hours, so leave early. See the <a href="/calicut-to-wayanad/">Calicut route guide</a>.</p><p><b>Flying in from the Gulf?</b> Calicut airport is about 87 to 92 km from the villa. Our <a href="/nri-family-holiday-wayanad/">page for families home on leave</a> covers arrivals.</p></> }}
      faqs={[
        qa('When is Eid in 2027?', 'In Kerala, the provisional list has Eid al-Fitr on Wednesday 10 March 2027 and Bakrid on Monday 17 May 2027. Both depend on the moon and can move by a day.'),
        qa('Can we change our dates if Eid moves by a day?', 'Message us as soon as the date is announced. We will tell you whether the nights you need are free. The villa takes one group per night, so we cannot promise a date that is already booked.'),
        qa('Can we cook our own food at the villa?', 'Yes. There is a full kitchen with a hob, chimney, fridge and microwave, and a dining table for eight. No other guests use it during your stay.'),
        qa('Is the pool only for our family?', 'Yes. The whole villa, including the pool and garden, is rented to one group at a time.'),
        qa('How many family members can stay?', `The villa sleeps ${site.sleeps}, or up to ${site.maxGuests} with one extra guest in each of the four bedrooms. Count children in the total. Send a request with your dates and headcount: we confirm it ourselves, and you pay at the villa.`),
      ]}
      next={{ href: '/family-holiday-villa-wayanad/', title: 'Family holidays', img: 'dining' }} />
  );
}
