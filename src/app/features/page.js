import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVLok Features: 4K IPTV, TV Guide & VOD';
const description =
  'TVLok features: the best IPTV subscription, with 50,000+ channels and 200,000+ VOD movies & series, 4K streams, a TV guide, three login types and 24/7 support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV set out like a proper programme guide',
    text: 'Channels are grouped by type and country, each with its logo and the show on air. Jump from sport to news to entertainment with the remote, and pin your favourites to the top.',
    points: ['50,000+ live channels', 'Now and next in the TV guide', 'Favourites and recent channels in most apps'],
    image: '/images/player/tvl-14.webp',
    alt: 'TVLok in a player app: network stations listed by city, a morning show on screen and the guide timeline beneath',
    w: 1920,
    h: 980,
    raw: true,
  },
  {
    eyebrow: 'VOD',
    title: '200,000+ VOD movies and series for when live TV can wait',
    text: 'Films and series sit on their own shelves with posters and scores. Episodes are grouped by season, and most players pick up at the minute you stopped.',
    points: ['Movies and full series', 'Posters, scores and synopses', 'Resume where you stopped in most apps'],
    image: '/images/player/tvl-01.webp',
    alt: 'A TVLok 4K series category with rows of posters, years and scores',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login across the TV, the laptop and the phone',
    text: 'Put the player on every device at home. Your plan decides how many stream together, so a match, a drama and a cartoon can all run at the same time.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG boxes, phones and computers', 'A separate install guide for each device'],
    image: '/images/sections/tl-device-lineup.webp',
    alt: 'Drawing of a TV, a laptop, a phone and a streaming stick all running TVLok',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="TVLok features, explained one by one"
        lead="One TVLok subscription brings live TV, a VOD library, a programme guide and three ways to log in. Here is what each of them means in daily use, before you look at the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things every plan includes" id="all-features-title">
            They come with every [plan](/pricing/), whatever the length or the number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Xtream, M3U or portal: three ways in" id="login-title">
            We send the login that fits your device. The [getting started help](/support/getting-started/#login-details) explains each one further.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. Groups, the guide and the VOD library load in one go, so most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U link</h3><p>A single web address that nearly any player can open, <Link href="/installation/windows/">VLC on a computer</Link> included.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Test every feature on your own TV"
        text="Ask for a [free trial](/free-trial/) or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose your plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Start a free trial"
      />
    </>
  );
}
