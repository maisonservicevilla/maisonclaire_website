import { meta } from '@/lib/meta';
import { Guide, FactBox } from '@/components/Guide';

const d = '900 Kandi glass bridge near Meppadi, Wayanad: how to get there by jeep, tickets, what to expect, when to go and where to stay 9 km away.';
export const metadata = meta('/900-kandi-glass-bridge/', '900 Kandi Glass Bridge, Wayanad: Guide & Stay Nearby', d, { image: 'terrace-view', type: 'article' });

export default function Page() {
  return (
    <Guide path="/900-kandi-glass-bridge/" crumbs={[['/things-to-do-near-meppadi/', 'Things to do'], ['/900-kandi-glass-bridge/', '900 Kandi glass bridge']]}
      title={<>900 Kandi <em>glass bridge</em></>} headline="900 Kandi glass bridge, Wayanad: how to visit and where to stay" description={d}
      intro={<p>A forest estate above Meppadi with off-road tracks and a glass bridge over the trees. It is 9 km from Maison Claire.</p>}
      img="place-kandi" imgAlt="Forested hills and mountains seen from 900 Kandi" imgCaption={<>The view from 900 Kandi, 9 km from the villa. Photo: <a href="https://commons.wikimedia.org/wiki/File:View_from_900_kandi_IMG20260126154406.jpg" target="_blank" rel="noopener">SijiR</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener license">CC BY-SA 4.0</a></>}
      aside={<FactBox rows={[['From the villa', '9 km'], ['Getting there', 'Jeep from Meppadi'], ['Tickets', 'Bought at the site'], ['Best season', 'October to May']]} />}
      sources={[['Wikipedia: 900 Kandi', 'https://en.wikipedia.org/wiki/900_Kandi'], ['Housing.com: Wayanad glass bridge guide', 'https://housing.com/news/travellers-guide-to-wayanad-glass-bridge']]}
      offer={{ before: 'Bringing the family? Maison Claire, 9 km away, is a', href: '/family-holiday-villa-wayanad/', link: 'family villa with a private pool', after: ' in Meppadi.' }}
      next={{ href: '/kanthanpara-waterfalls/', title: 'Kanthanpara Falls', img: 'exterior-path' }}
      about={{ '@type': 'TouristAttraction', name: '900 Kandi', address: { '@type': 'PostalAddress', addressLocality: 'Meppadi', addressRegion: 'Wayanad, Kerala', addressCountry: 'IN' } }}>
      <h2>What 900 Kandi is</h2>
      <p>900 Kandi is an estate inside the forest above Meppadi. The name comes from a 900-acre farm owned by an early settler; the land has grown since, but the name stuck. The area became better known after the 2015 Malayalam film <em>Lord Livingstone 7000 Kandi</em> was shot there.</p>
      <p>Today people come for two things: the off-road jeep ride through the forest, and the glass bridge, a see-through walkway built out over the treetops.</p>

      <h2>How to get there</h2>
      <p>The route leaves the Meppadi to Soochipara Falls road beyond Kalladi. The last stretch is rough, so most visitors take one of the private jeeps that run from Meppadi rather than drive their own car. From Maison Claire it is about 9 km to the area.</p>

      <h2>Tickets and timings</h2>
      <p>The glass bridge is a paid attraction, with tickets sold at the site. Opening hours have been reported as daytime only, and they can change with the season or close at short notice in heavy rain. Ask your jeep driver the day before, or ask us when you arrive.</p>

      <h2>When to go</h2>
      <p>October to May is the most comfortable season. Go in the morning for clearer views over the forest; afternoons in the hills often bring cloud. In the monsoon, check whether the area is open before setting out.</p>

      <h2>Make a day of it</h2>
      <p>Soochipara Falls is on the same road out of Meppadi, so the two pair well. Kanthanpara Falls (10 km from the villa) is a gentler stop for an afternoon. See all <a href="/things-to-do-near-meppadi/">things to do near Meppadi</a>.</p>

      <h2>Where to stay near 900 Kandi with family</h2>
      <p>Stays inside the 900 Kandi forest are mostly camps, hostels and small resorts at the end of a rough jeep track. They suit young groups who want to be in the forest at night. With children or grandparents, it is easier to sleep near Meppadi and take the jeep up for the morning.</p>
      <p>Maison Claire is 9 km away: a <a href="/family-holiday-villa-wayanad/">family villa with a private pool</a>, two ground-floor bedrooms and a kitchen, rented to one group of up to 12.</p>
    </Guide>
  );
}
