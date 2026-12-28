import { site } from '@/content/site';
import { meta } from '@/lib/meta';
import { Landing } from '@/components/Landing';
import type { QA } from '@/components/Bits';

const qa = (q: string, text: string, a?: React.ReactNode): QA => ({ q, a: a ?? <p>{text}</p>, text });

const near: [string, string, string][] = [
  ['Restaurants', '200 m', 'Close enough to walk to on a night off from cooking'],
  ['Medical college', '3 km', 'Useful to know with small children or older parents'],
  ['900 Kandi glass bridge', '9 km', 'Jeeps run from Meppadi'],
  ['Kanthanpara Falls', '10 km', 'A short walk from the road'],
  ['Kalpetta town', 'About 12 km', 'Shops, banks and buses'],
  ['Chembra Peak', '12 km', 'Permits at the base camp near Meppadi'],
  ['Soochipara Falls', '15 km', 'About 2 km on foot down to the water'],
];

export const metadata = meta('/private-pool-villa-meppadi/', 'Private Pool Villa in Meppadi, Wayanad | Maison Claire',
  'A private pool villa in Meppadi, Wayanad, booked whole by one group: 4 AC king bedrooms, an infinity pool and a kitchen, 12 km from Chembra Peak.', { image: 'exterior-pool' });

export default function Page() {
  return (
    <Landing path="/private-pool-villa-meppadi/" crumb="Pool villa in Meppadi" heroImg="exterior-pool" heroAlt="The two-storey villa in Meppadi behind its green-tiled infinity pool"
      title={<>A private pool villa in Meppadi, <em>for one group at a time</em></>}
      facts={['Kappamkolly, Meppadi', 'Private infinity pool', '4 AC bedrooms', `${site.sleeps} to ${site.maxGuests} guests`]}
      lead={<>Maison Claire is a private pool villa in Kappamkolly, Meppadi. You rent the whole house: four air-conditioned king bedrooms with their own bathrooms, three lounges, a kitchen and an infinity pool. It sleeps {site.sleeps}, or up to {site.maxGuests}, and <em>nobody else stays while you are here</em>.</>}
      module={
        <section className="section--tight band-mist">
          <div className="wrap g12">
            <div className="c-1-4 stack"><p className="cap cap--pool">Around the villa</p><h2 className="d2">What is close <em>in Meppadi</em></h2></div>
            <div className="c-6-7 prose">
              <table>
                <thead><tr><th scope="col">Place</th><th scope="col">By road</th><th scope="col">Good to know</th></tr></thead>
                <tbody>{near.map(([n, k, t]) => <tr key={n}><th scope="row">{n}</th><td>{k}</td><td>{t}</td></tr>)}</tbody>
              </table>
              <p className="small">Road distances from the villa. Hill roads are slow, so allow extra time.</p>
            </div>
          </div>
        </section>
      }
      points={[
        { h: 'A pool you do not share', t: <p>The infinity edge faces the hills and the underwater lights come on after dark. Your group is the only one that uses it. There is more about it on the <a href="/private-pool/">pool page</a>.</p>, img: 'pool-dusk', alt: 'Turquoise infinity pool at dusk with layered hills and a pink sky' },
        { h: 'Early starts made easy', t: <p>The Chembra Peak permit counter near Meppadi caps the number of trekkers each day, and the queue forms early. From here it is a 12 km drive, not a trip across the district. The <a href="/chembra-peak-trek/">Chembra trek guide</a> has the timings.</p>, img: 'bedroom-mountain-view', alt: 'Bedroom with a king bed and glass doors facing the hills' },
        { h: 'Two bedrooms without stairs', t: <p>Two of the four bedrooms are on the ground floor and two are upstairs, each with an attached bathroom. Two of them look towards Chembra Peak. See each one on the <a href="/bedrooms/">bedrooms page</a>.</p>, img: 'bedroom-garden', alt: 'Bedroom with glass doors onto a balcony, palms and hills beyond' },
      ]}
      plan={{ title: <>Looking for a <em>Meppadi resort</em> with a pool?</>, body: <><p>Maison Claire is a private villa, not a resort. There is no restaurant, reception or activity desk, and you let yourselves in with a door keypad. If you want meals and staff on hand, a resort will suit you better.</p><p>If you are six to twelve people who want one house, your own pool and a kitchen, a villa usually works out simpler than booking three or four resort rooms. Our <a href="/villa-vs-resort-wayanad/">villa or resort comparison</a> sets out both sides, and the <a href="/meppadi/">Meppadi area guide</a> covers the town itself.</p></> }}
      more={[{ id: 'getting-here', title: <>Getting to <em>the villa</em></>, body: <><p>From Kozhikode, take NH 766 up the Thamarassery ghat, pass Vythiri and turn off at Chundale for Meppadi: about 76 km in all. From Mysuru it is about 145 km through Bandipur, where the forest road closes to private vehicles from 9 PM to 6 AM. From Malappuram, the Nilambur and Nadukani road reaches the Meppadi side first.</p><p>Some booking sites list the villa under Vythiri. The address is Kappamkolly, Meppadi, Wayanad {site.postalCode}. Directions are on the <a href="/location/">location page</a>.</p></> }]}
      faqs={[
        qa('Is there a private pool villa in Meppadi?', `Yes. Maison Claire is a four-bedroom villa in Kappamkolly, Meppadi, with a private infinity pool. It is rented whole to one group of up to ${site.maxGuests}, so the pool is not shared.`),
        qa('How far is the villa from Kalpetta?', 'About 12 km by road. The villa is in Kappamkolly, in the hills around Meppadi, and restaurants are about 200 m away.'),
        qa('Is Maison Claire a resort?', 'No. It is a private villa with self check-in, a full kitchen and no other guests. There is no restaurant or reception.'),
        qa('Is Meppadi safe to visit?', 'Meppadi town and the sights around it are open to visitors. The July 2024 landslide struck Mundakkai and Chooralmala, villages in the hills of Meppadi panchayat. Tourist spots can close for a day on heavy-rain alerts, so check before you travel.',
          <p>Meppadi town and the sights around it are open to visitors. The July 2024 landslide struck Mundakkai and Chooralmala, villages in the hills of Meppadi panchayat. Tourist spots can close for a day on heavy-rain alerts. Read the latest in our <a href="/wayanad-travel-update/">travel update</a>.</p>),
        qa('How do we book?', 'Choose your dates in the booking window to see the price for the whole villa and send a request, or WhatsApp +91 80060 01367. We confirm every booking ourselves, and you pay at the villa.'),
      ]}
      next={{ href: '/things-to-do-near-meppadi/', title: 'Things to do near Meppadi', img: 'place-kanthanpara' }} />
  );
}
