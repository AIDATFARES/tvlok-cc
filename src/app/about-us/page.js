import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVLok: About Our Simple 4K IPTV Provider';
const description =
  'TVLok (also searched as TV Lok IPTV) is a simple 4K IPTV provider for the USA, Canada and Europe: 50,000+ channels, a free trial and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Plain information', text: 'Prices, install guides and [policies](/terms-of-service/) are all public, so you choose with the facts in front of you.' },
  { icon: 'devices', title: 'Hardware you own', text: 'The service works on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [install guide](/installation/) deals with one device, so you read only the steps that concern you.' },
  { icon: 'chat', title: 'Replies from people', text: 'Your message reaches a team member who looks at your own setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="Who is behind TVLok"
        lead="TVLok, which many people type as TV Lok or TVLok IPTV, is a [4K IPTV service](/features/) for viewers who want live TV, sport and movies without a cable contract, a dish or any technical know-how."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/tl-world-reel.webp" alt="Drawing of a globe tying the USA, Canada and Europe to channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What TVLok does</h2>
            <p>
              TVLok delivers live channels and a VOD library through your home internet, in up to 4K. You put a player app on a <Link href="/devices/">device you already own</Link>, type the login we send, and the line-up appears sorted by type and country.
            </p>
            <h2>Why it is built this way</h2>
            <p>
              Most homes now watch on several screens at the same time, and nobody wants to read a manual to do it. So we keep the <Link href="/pricing/">plans easy to read</Link>, offer a <Link href="/free-trial/">free trial</Link> before you commit and explain every step in plain words.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="TVLok at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four things we stick to" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Built for the USA, Canada and Europe</h2>
          <p>
            Our viewers live in the USA, Canada and Europe, so national and local channels from those regions sit beside packages from the rest of the world. After something specific? See the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>For independent sellers</h2>
          <p>
            Resellers can offer the service to their own customers through the <Link href="/reseller/">reseller program</Link>, which brings a personal panel and credit packs priced by volume.
          </p>
          <h2>Respect for rights holders</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">Compare plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Prefer to talk to someone first?" text="Write to the TVLok team on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
