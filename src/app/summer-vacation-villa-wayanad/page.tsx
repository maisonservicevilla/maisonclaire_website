import { site } from '@/content/site';
import { meta } from '@/lib/meta';
import { Landing } from '@/components/Landing';
import type { QA } from '@/components/Bits';

const qa = (q: string, text: string, a?: React.ReactNode): QA => ({ q, a: a ?? <p>{text}</p>, text });

const dates: [string, string, string][] = [
  ['Good Friday and Easter', '26 to 28 March', 'Friday to Sunday, just before the school holidays'],
  ['Vishu', 'Thursday 15 April', 'Four days if you take the Friday off'],
  ['May Day', 'Saturday 1 May', 'A normal weekend, but a busy one'],
  ['Bakrid', 'Around Monday 17 May', 'A three-day weekend; the date depends on the moon'],
];

export const metadata = meta('/summer-vacation-villa-wayanad/', 'Summer Vacation Villa in Wayanad for Families 2027',
  'A summer vacation villa in Wayanad for one family: private pool, 4 AC bedrooms and a kitchen in Meppadi. 2027 holiday dates, weather and a day plan.', { image: 'pool-infinity-mountain' });

export default function Page() {
  return (
    <Landing path="/summer-vacation-villa-wayanad/" crumb="Summer holidays" heroImg="pool-infinity-mountain" heroAlt="Infinity pool at Maison Claire facing the Wayanad hills in morning light"
      title={<>A summer vacation villa in Wayanad, <em>with a pool of your own</em></>}
      facts={['April and May', 'Private pool', '4 AC bedrooms', `Up to ${site.maxGuests} guests`]}
      lead={<>For the April and May school holidays, Maison Claire gives one family the whole house: a private infinity pool, four air-conditioned bedrooms and a kitchen in the hills of Meppadi. Go out early, <em>rest through the midday heat, swim later</em>, and eat dinner together.</>}
      module={
        <section className="section--tight band-mist">
          <div className="wrap g12">
            <div className="c-1-4 stack"><p className="cap cap--pool">2027 dates</p><h2 className="d2">The weekends <em>to book first</em></h2></div>
            <div className="c-6-7">
              <ol className="plan">{dates.map(([n, w, d]) => <li key={n}><span className="plan__n">{n}</span><span className="cap cap--muted">{w}</span><span className="plan__d">{d}</span></li>)}</ol>
              <p className="small" style={{ marginTop: 20 }}>From the provisional <a href="https://www.greythr.com/wiki/acts/st-kerala/holidays/2027/" target="_blank" rel="noopener">2027 Kerala holiday list</a>. Check the official list before you book leave.</p>
            </div>
          </div>
        </section>
      }
      points={[
        { h: 'A pool for the afternoons', t: <p>By late morning the children will want water, not another viewpoint. Here the pool is just across the lawn and only your family uses it. There is no lifeguard, so keep an adult with children near the water, and ask us about the depth before you book.</p>, img: 'exterior-pool', alt: 'The private pool beside the villa' },
        { h: 'Cool rooms for the afternoon', t: <p>All four bedrooms are air-conditioned, each with a king bed and its own bathroom. Two are on the ground floor, which suits grandparents and anyone carrying a sleeping toddler.</p>, img: 'bedroom-warm', alt: 'Bedroom with a king bed in warm light' },
        { h: 'Meals at your own time', t: <p>A week of restaurant meals is hard work with children. The kitchen has a fridge, hob and microwave, the table seats eight, and there are restaurants about 200 m away for the nights nobody wants to cook.</p>, img: 'kitchen', alt: 'Villa kitchen with fridge and hob' },
      ]}
      plan={{ title: <>What Wayanad is like <em>in April and May</em></>, body: <><p>March to May is warmer and drier than winter. Weekdays are quieter, while school-holiday weekends fill up. Waterfalls run low by late summer, so choose places that do not depend on the flow.</p><p>The roads are usually dry, which makes the ghat drive easier. Afternoon showers can arrive before the monsoon, so carry a light rain jacket. Our <a href="/best-time-to-visit-wayanad/">season guide</a> compares the whole year.</p></> }}
      more={[{ id: 'summer-day', title: <>A summer day <em>that works</em></>, body: <><ul>
        <li><b>7 to 11 AM: go out.</b> The <a href="/900-kandi-glass-bridge/">900 Kandi glass bridge</a> is 9 km away, and <a href="/edakkal-caves/">Edakkal Caves</a>, 24 km, is best reached early. The caves close on Mondays.</li>
        <li><b>Noon to 4 PM: stay in.</b> Lunch, a rest in the cool rooms, then the pool.</li>
        <li><b>After 4 PM: something easy.</b> <a href="/karapuzha-dam/">Karapuzha Dam</a> has gardens and open views, or sit on the terrace and watch the light change.</li>
      </ul><p>With children under ten, our <a href="/wayanad-with-kids/">Wayanad with kids</a> guide has shorter outings.</p></> }]}
      faqs={[
        qa('Is summer a good time to visit Wayanad with family?', 'Yes, if you plan around the heat. March to May is warmer and drier than winter, and weekdays are quieter. Go out in the morning, rest at midday and swim in the afternoon. Waterfalls carry less water in late summer.'),
        qa('Does the villa have air-conditioning?', 'Yes. All four bedrooms are air-conditioned, and each has its own bathroom.'),
        qa('How early should we book for April and May?', 'Book the Vishu and Bakrid weekends first, because the villa goes to one group per night. Weekdays are usually easier to find. Send a request with your dates and headcount. We confirm it ourselves, and you pay at the villa.'),
        qa('How many people can stay in the summer holidays?', `The villa sleeps ${site.sleeps} in four king bedrooms, or up to ${site.maxGuests} with one extra guest in each room.`),
        qa('Is the pool suitable for children?', 'The pool is private to your family, but there is no lifeguard. Keep an adult with children whenever they are near the water, and ask us for the depth before you book.'),
      ]}
      next={{ href: '/wayanad-with-kids/', title: 'Wayanad with kids', img: 'place-karapuzha' }} />
  );
}
