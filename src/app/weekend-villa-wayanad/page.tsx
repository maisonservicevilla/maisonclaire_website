import { meta } from '@/lib/meta';
import { Landing } from '@/components/Landing';
import { Img } from '@/components/Img';
import { BookButton } from '@/components/Book';

const weekend = [
  { t: 'Friday evening', img: 'villa-night-pool', alt: 'The villa and pool lit up at night', line: 'Let yourselves in with the door keypad, then a swim under the pool lights.' },
  { t: 'Saturday morning', img: 'balcony-view', alt: 'Two chairs on a balcony facing the mountains', line: 'Coffee on the balcony, a swim, then Kanthanpara Falls, 10 km away.' },
  { t: 'Saturday evening', img: 'kitchen-evening', alt: 'The villa kitchen in the evening', line: 'Cook together, or walk to the restaurants about 200 m away.' },
  { t: 'Sunday', img: 'exterior-path', alt: 'Stone path across the lawn to the pool', line: 'Check out by 11 AM. Heading to Kozhikode? Stop at Lakkidi Viewpoint.' },
];

export const metadata = meta('/weekend-villa-wayanad/', 'Weekend Villa in Wayanad from Bangalore & Calicut',
  'A private pool villa for a weekend getaway in Wayanad, for one night or two: drive times from Bangalore and Calicut, and the 2027 long weekends.', { image: 'bedroom-view-warm' });

export default function Page() {
  return (
    <Landing path="/weekend-villa-wayanad/" crumb="Weekend getaways" heroImg="terrace-view" heroAlt="The terrace looking over the trees to the hills"
      title={<>A weekend villa in Wayanad, <em>two slow days</em></>}
      facts={['Private pool', 'Hill views', 'Self check-in', 'Wayanad']}
      lead={<>Arrive on Friday evening, let yourselves in, and don't drive anywhere until Sunday. <em>That is the whole plan</em>, if you want it to be.</>}
      module={
        <section className="section wrap" style={{ paddingTop: 0 }}>
          <p className="cap cap--pool" style={{ marginBottom: 'clamp(40px,5vw,64px)' }}>The weekend, hour by hour</p>
          <ol className="day x">
            {weekend.map((m, i) => (
              <li key={m.t}>
                <p className="cap cap--pool" style={{ marginBottom: 16 }}>{m.t}</p>
                <div className={`ph ${i % 2 ? 'ratio-43' : 'ratio-45'}`}><Img name={m.img} alt={m.alt} sizes="(min-width: 900px) 25vw, 90vw" /></div>
                <p className="serif">{m.line}</p>
              </li>
            ))}
          </ol>
          <div className="mid-cta"><BookButton className="btn btn--dark">Check this weekend</BookButton><a className="textlink" href="/bangalore-to-wayanad/">Driving from Bangalore</a></div>
        </section>
      }
      more={[
        { id: 'this-weekend', title: <>Is it free <em>this weekend?</em></>, body: <p>The <a href="/rates-booking/">booking window</a> shows live availability, so you can see in a minute whether this weekend is open. If you are leaving in the next day or two, WhatsApp us as well, because we confirm each request ourselves. If Saturday is taken, try Sunday and Monday: the roads are quieter too.</p> },
        { id: 'one-night', title: <>Staying <em>one night</em></>, body: <><p>If you are coming from Kozhikode or Malappuram, a one day stay in Wayanad with the family can work well: arrive in the afternoon, swim, cook dinner, sleep, and leave after breakfast. Check-out is by 11 AM. The villa is booked by the night.</p><p>From further away, two nights give you a full day here.</p></> },
        { id: 'from-bangalore', title: <>From Bangalore <em>for the weekend</em></>, body: <><p>The drive is about 280 to 310 km, six to seven and a half hours. The Bandipur forest road is closed to private vehicles from 9 PM to 6 AM, so a Friday after-work start does not make it through. Leave early on Saturday and stay to Monday, or sleep in Mysuru on Friday and reach Wayanad by midday. We confirm your check-in time with the booking.</p><p>The full plan is in our <a href="/bangalore-to-wayanad/">Bangalore to Wayanad guide</a>. From Kozhikode it is about 76 km: see the <a href="/calicut-to-wayanad/">Calicut route</a>.</p></> },
        { id: 'long-weekends-2027', title: <>Long weekends <em>in 2027</em></>, body: <><table>
          <thead><tr><th scope="col">Holiday</th><th scope="col">Dates</th><th scope="col">Leave needed</th></tr></thead>
          <tbody>
            <tr><th scope="row">Republic Day</th><td>Sat 23 to Tue 26 January</td><td>Monday 25</td></tr>
            <tr><th scope="row">Good Friday and Easter</th><td>Fri 26 to Sun 28 March</td><td>None</td></tr>
            <tr><th scope="row">Vishu</th><td>Thu 15 to Sun 18 April</td><td>Friday 16</td></tr>
            <tr><th scope="row">Bakrid (moon permitting)</th><td>Sat 15 to Mon 17 May</td><td>None</td></tr>
            <tr><th scope="row">Onam</th><td>Sat 11 to Tue 14 September</td><td>None in Kerala</td></tr>
            <tr><th scope="row">Deepavali</th><td>Thu 28 to Sun 31 October</td><td>Friday 29</td></tr>
          </tbody></table>
          <p className="small">From the provisional <a href="https://www.greythr.com/wiki/acts/st-kerala/holidays/2027/" target="_blank" rel="noopener">2027 Kerala holiday list</a>. Check the official list before you book leave.</p></> },
      ]}
      plan2={<p>Kozhikode station is about 78 km away and Bangalore 280 to 310 km, so a private villa for a weekend trip works from either. From Kozhikode, arrive on Friday and leave by 11 AM on Sunday. From Bangalore, start early on Saturday and stay until Monday. A longer break may suit you better: see <a href="/onam-holiday-villa-wayanad/">Onam</a>, <a href="/pooja-holidays-villa-wayanad/">Pooja and Dasara</a> or a <a href="/friends-trip-villa-wayanad/">trip with friends</a>.</p>}
      faqs={[
        { q: 'Can we book just for a weekend?', a: <p>Yes. Pick your dates in the booking window to see if the weekend is free and the price for those nights.</p>, text: 'Yes. Pick your dates in the booking window to see if the weekend is free and the price.' },
        { q: 'Can we book the villa for one night?', a: <p>Choose a single night in the booking window. If it is open, it shows the price for the whole villa. Some holiday dates may need a longer stay, and the booking window will say so.</p>, text: 'Choose a single night in the booking window. If it is open, it shows the price for the whole villa. Some holiday dates may need a longer stay, and the booking window will say so.' },
        { q: 'How late can we arrive?', a: <p>Check-in is self check-in with a door keypad, which makes a late arrival easier. Tell us your arrival time when you book. Drivers from Bangalore should note the Bandipur forest road is closed from 9 PM to 6 AM.</p>, text: 'Check-in is self check-in with a door keypad, which makes a late arrival easier. Tell us your arrival time when you book. The Bandipur forest road from Bangalore is closed from 9 PM to 6 AM.' },
      ]}
      next={{ href: '/location/', title: 'Location', img: 'balcony-view' }} />
  );
}
