import { site } from '@/content/site';
import { meta } from '@/lib/meta';
import { Landing } from '@/components/Landing';
import type { QA } from '@/components/Bits';

const qa = (q: string, text: string, a?: React.ReactNode): QA => ({ q, a: a ?? <p>{text}</p>, text });

const days: [string, string, string][] = [
  ['First Onam (Uthradom)', 'Saturday 11 September', 'Drive up early, before the ghat fills. Buy the vegetables and flowers before you start.'],
  ['Thiruvonam', 'Sunday 12 September', 'Pookalam in the morning, sadya at noon, a swim in the evening.'],
  ['Third Onam', 'Monday 13 September', 'A short outing if the weather is kind, then leftovers.'],
  ['Fourth Onam', 'Tuesday 14 September', 'Home by daylight, or stay one more night if you have the leave.'],
];

export const metadata = meta('/onam-holiday-villa-wayanad/', 'Onam Holiday Villa in Wayanad 2027 | Family Stay, Pool',
  'An Onam holiday villa in Wayanad for one family: cook your own sadya and swim in a private pool in Meppadi. 2027 Onam dates, rain and road advice.', { image: 'dining-staircase' });

export default function Page() {
  return (
    <Landing path="/onam-holiday-villa-wayanad/" crumb="Onam holidays" heroImg="dining-staircase" heroAlt="Dining table for eight beside the glass staircase"
      title={<>An Onam holiday villa in Wayanad, <em>with a kitchen for your sadya</em></>}
      facts={['11 to 14 September 2027', 'Whole villa', 'Private pool', 'Full kitchen']}
      lead={<>Spend Onam at Maison Claire and one family has the whole house: a full kitchen for the sadya, a lawn outside the door, and a private pool for the afternoon. In 2027 Thiruvonam falls on a Sunday, so <em>four public holidays run together from Saturday to Tuesday</em>.</>}
      module={
        <section className="section--tight band-mist">
          <div className="wrap g12">
            <div className="c-1-4 stack"><p className="cap cap--pool">Onam 2027</p><h2 className="d2">Four days, <em>one house</em></h2></div>
            <div className="c-6-7">
              <ol className="plan">{days.map(([n, w, d]) => <li key={n}><span className="plan__n">{n}</span><span className="cap cap--muted">{w}</span><span className="plan__d">{d}</span></li>)}</ol>
              <p className="small" style={{ marginTop: 20 }}>From the provisional <a href="https://www.greythr.com/wiki/acts/st-kerala/holidays/2027/" target="_blank" rel="noopener">2027 Kerala holiday list</a>. Check the official list before you book leave.</p>
            </div>
          </div>
        </section>
      }
      points={[
        { h: 'Cooking a sadya here', t: <p>There is a hob with a chimney, a fridge and a microwave. For a full sadya, bring your own large vessels, a coconut grater and banana leaves, and cook the pickles and inji curry at home the day before. If you would rather order one, arrange it with a restaurant well ahead.</p>, img: 'kitchen', alt: 'Villa kitchen with fridge and hob' },
        { h: 'Eating together', t: <p>The dining table seats eight. If there are more of you, do it the old way: mats and banana leaves on the floor of a lounge, everyone in one row.</p>, img: 'living-grey', alt: 'Lounge with grey sofas' },
        { h: 'If it rains', t: <p>September is the end of the monsoon and some rain is likely. With three lounges, a wet afternoon is no loss. When it clears, the pool and the lawn are outside the door.</p>, img: 'exterior-path', alt: 'Stone path across the lawn to the pool, with chairs' },
      ]}
      plan={{ title: <>The road <em>at Onam</em></>, body: <><p>The Thamarassery ghat is the weak point of an Onam trip. In August 2026 holiday traffic on it <a href="https://www.onmanorama.com/news/kerala/2026/08/23/onam-holiday-rush-chokes-thamarassery-ghat-road-traffic-crawls-for-hours.html" target="_blank" rel="noopener">crawled for hours</a>. Start before 7 AM, or use another road:</p><ul><li><b>Nadukani ghat, via Nilambur:</b> best from Malappuram, Thrissur and Kochi, and it comes out near Meppadi.</li><li><b>Kuttiyadi ghat:</b> an alternative from Kozhikode and Vadakara. It is narrow, so go slowly.</li><li><b>Periya or Palchuram:</b> from Kannur. Palchuram is steep and is sometimes restricted in heavy rain.</li></ul><p>Our <a href="/how-to-reach-wayanad/">guide to reaching Wayanad</a> compares them all.</p></> }}
      more={[{ id: 'onam-outings', title: <>Outings <em>for September</em></>, body: <p>After the rains the waterfalls are full. <a href="/kanthanpara-waterfalls/">Kanthanpara</a>, 10 km away, is the easier walk for older relatives, and <a href="/soochipara-waterfalls/">Soochipara</a>, 15 km, is the bigger fall. Stay well back from the water after rain. The district can close tourist spots on heavy-rain alerts, so check our <a href="/wayanad-travel-update/">travel update</a> the evening before.</p> }]}
      faqs={[
        qa('When is Onam in 2027?', 'Thiruvonam is on Sunday 12 September 2027. The provisional Kerala list has holidays from Saturday 11 to Tuesday 14 September.'),
        qa('Is Onam a good time to visit Wayanad?', 'Yes for green hills, full waterfalls and a family house to yourselves. Expect some rain, holiday crowds and slow traffic on the Thamarassery ghat road.'),
        qa('Can we cook a sadya at the villa?', 'Yes. The villa has a full kitchen. Bring large vessels, a coconut grater and banana leaves for a full sadya. The dining table seats eight.'),
        qa('Do you serve an Onam sadya?', 'No, meals are not part of the booking. Restaurants are about 200 m away. If you want to order a sadya, check with local restaurants well ahead.'),
        qa('When should we book for Onam?', 'As soon as your family agrees on dates. The villa goes to one group per night, and there are only a few holiday nights. Send a request with your dates and headcount. We confirm it ourselves, and you pay at the villa.'),
      ]}
      next={{ href: '/monsoon-in-wayanad/', title: 'Wayanad in the monsoon', img: 'place-soochipara' }} />
  );
}
