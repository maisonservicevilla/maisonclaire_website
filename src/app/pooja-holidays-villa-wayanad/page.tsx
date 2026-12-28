import { site } from '@/content/site';
import { meta } from '@/lib/meta';
import { Landing } from '@/components/Landing';
import type { QA } from '@/components/Bits';

const qa = (q: string, text: string, a?: React.ReactNode): QA => ({ q, a: a ?? <p>{text}</p>, text });

const dates: [string, string, string][] = [
  ['Mahanavami', 'Saturday 9 October', 'Ayudha Pooja. Books stay in pooja until Vijayadashami morning'],
  ['Vijayadashami', 'Sunday 10 October', 'Vidyarambham in Kerala. Some calendars show Dasara on Saturday 9 October, so confirm the Mysuru procession date'],
  ['Deepavali', 'Thursday 28 October', 'Take the Friday off for four days'],
  ['Kannada Rajyotsava', 'Monday 1 November', 'A long weekend for Karnataka, 30 October to 1 November'],
];

export const metadata = meta('/pooja-holidays-villa-wayanad/', 'Pooja Holidays Villa in Wayanad | Dasara 2027 Stay',
  'A villa in Wayanad for the Pooja and Dasara holidays: private pool, four king bedrooms, one group. October 2027 dates and a Mysuru Dasara plan.', { image: 'balcony-view' });

export default function Page() {
  return (
    <Landing path="/pooja-holidays-villa-wayanad/" crumb="Pooja & Dasara" heroImg="balcony-view" heroAlt="Two chairs on a bedroom balcony facing the mountains"
      title={<>A Pooja holidays villa in Wayanad, <em>as the hills clear</em></>}
      facts={['October 2027', 'Whole villa', 'Private pool', '145 km from Mysuru']}
      lead={<>October is when the monsoon eases and the trekking season opens. For the Pooja holidays, or the Dasara break if you are coming from Karnataka, Maison Claire gives one group a whole house in Wayanad, <em>with a private pool and Chembra Peak in view</em>.</>}
      module={
        <section className="section--tight band-mist">
          <div className="wrap g12">
            <div className="c-1-4 stack"><p className="cap cap--pool">October 2027</p><h2 className="d2">Four dates <em>to plan around</em></h2></div>
            <div className="c-6-7">
              <ol className="plan">{dates.map(([n, w, d]) => <li key={n}><span className="plan__n">{n}</span><span className="cap cap--muted">{w}</span><span className="plan__d">{d}</span></li>)}</ol>
              <p className="small" style={{ marginTop: 20 }}>From the provisional <a href="https://www.greythr.com/wiki/acts/st-kerala/holidays/2027/" target="_blank" rel="noopener">2027 Kerala holiday list</a> and the <a href="https://www.drikpanchang.com/dasara/mysore/mysore-dasara-date-time.html?year=2027" target="_blank" rel="noopener">Dasara calendar for Mysuru</a>. Check the official dates before you book leave.</p>
            </div>
          </div>
        </section>
      }
      points={[
        { h: 'Trekking weather returns', t: <p>October to March is the forest department's trekking season. The <a href="/chembra-peak-trek/">Chembra Peak trek</a> starts 12 km from the villa, and the grass is at its greenest just after the rains.</p>, img: 'place-chembra', alt: 'The heart-shaped lake on the Chembra Peak trek' },
        { h: 'Cool evenings, lit pool', t: <p>Evenings turn cooler through October. Sit out on the terrace with the pool lit up below. All four bedrooms have their own bathroom, so nobody queues before the trek.</p>, img: 'villa-night-pool', alt: 'The villa and pool lit up at night' },
        { h: 'A quiet corner for pooja', t: <p>With three lounges, you can keep one for the books and use the other two for everyone else. Ask us before you light a lamp indoors.</p>, img: 'living-chesterfield', alt: 'Sitting room with two beige sofas' },
      ]}
      plan={{ title: <>Mysuru Dasara <em>and Wayanad together</em></>, body: <><p>The two fit into one trip. Mysuru is about 145 km from the villa, roughly 3.5 to 4 hours by road.</p><ul><li><b>See the procession first.</b> Watch it in Mysuru on Vijayadashami, listed as Sunday 10 October (confirm the day with the Dasara committee), sleep there, and drive to Wayanad on Monday morning when the weekend crowd is going home.</li><li><b>Or come to the hills first.</b> Two nights here from Thursday, then back to Mysuru by Saturday evening.</li></ul><p>Either way, the Bandipur forest road is closed to private vehicles from 9 PM to 6 AM. The <a href="/mysore-to-wayanad/">Mysore to Wayanad guide</a> has the timings, and the <a href="/bangalore-to-wayanad/">Bangalore guide</a> covers the full drive.</p></> }}
      faqs={[
        qa('When are the Pooja holidays in 2027?', 'The provisional Kerala list has Mahanavami on Saturday 9 October and Vijayadashami on Sunday 10 October 2027. Deepavali is on Thursday 28 October.'),
        qa('Is October a good time to visit Wayanad?', 'Yes. The monsoon is easing, the hills are green and the trekking season runs from October to March. Some rain is still possible, so carry a light jacket and check for alerts.'),
        qa('How far is the villa from Mysuru?', 'About 145 km by road through Gundlupet and Bandipur, roughly 3.5 to 4 hours. The forest road closes to private vehicles from 9 PM to 6 AM.'),
        qa('How many people can stay?', `The villa sleeps ${site.sleeps} in four king bedrooms, or up to ${site.maxGuests} with one extra guest in each room. It is rented to one group at a time.`),
        qa('Can we book for the Karnataka Dasara holidays?', 'Yes. Pick your dates in the booking window. School holiday dates for Karnataka are announced each year, so confirm yours before you book.'),
      ]}
      next={{ href: '/mysore-to-wayanad/', title: 'Mysore to Wayanad', img: 'pool-dusk' }} />
  );
}
