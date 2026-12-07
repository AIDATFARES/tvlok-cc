import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVLok Reseller Program: IPTV Credits & Panel';
const description =
  'TVLok reseller program: credit packs from $399, a personal panel and your own prices. Resell the best IPTV subscription: 50,000+ channels in 4K, 24/7 backup.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Create client lines', text: 'Add a client in a few clicks, set the length and screens, then hand over the login.' },
  { icon: 'clock', title: 'Renew early', text: 'Extend running lines before they end so clients never lose a channel.' },
  { icon: 'doc', title: 'Every login type', text: 'Issue Xtream Codes, an M3U link or a MAG portal, whatever the client’s device needs.' },
  { icon: 'coins', title: 'Credit balance', text: 'See your remaining credits and the cost of a new line before you open it.' },
  { icon: 'gift', title: 'Test lines', text: 'Give prospects a short test before they pay, as we do for direct customers.' },
  { icon: 'chat', title: 'Team backup', text: 'Write to the TVLok team on WhatsApp 24/7 about anything the panel does not cover.' },
];

const creditCards = [
  { months: 3, label: '3-month line' },
  { months: 6, label: '6-month line' },
  { months: 12, label: '12-month line' },
];

const startSteps = [
  { title: 'Ask for a demo', text: 'Watch the panel at work and ask your questions before you spend anything.' },
  { title: 'Choose a credit pack', text: 'Choose a pack below and send the request on WhatsApp.' },
  { title: 'Get panel access', text: 'We confirm the payment and send your reseller login.' },
  { title: 'Open the first line', text: 'Create a client line, pass on the details and point the client to the free install guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller program', path }];
  const packs = resellerConfig.packages;
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Become a TVLok reseller"
        lead="A TVLok reseller gets a personal panel and a credit balance. You open client lines, renew them and decide what you charge. Your clients receive the same 50,000+ channels, 4K streams and [install guides](/installation/) as direct customers."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">View credit packs <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">See the panel first</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="How a credit turns into a client line" id="how-title">
            {resellerConfig.creditMeaning}. Credits leave your balance when you open or renew a line, so your cost is known before every sale.
          </SectionHead>
          <div className="grid grid--3">
            {creditCards.map((r) => (
              <div key={r.months} className="card">
                <h3>{r.label}</h3>
                <ul className="check-list">
                  {[1, 2, 3].map((n) => (
                    <li key={n}><Icon name="check" /> <span><strong>{r.months * n} credits</strong> for {n} screen{n > 1 ? 's' : ''}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packs" title="Pick your opening balance" id="packs-title">
            Bigger packs mean a lower price per credit. Each pack is confirmed and paid for in the WhatsApp chat.
          </SectionHead>
          <PackPicker />
          <div className="grid grid--5 pack-cards" style={{ marginTop: 32 }}>
            {packs.map((p) => (
              <div key={p.credits} className="card pack-card">
                <h3>{p.credits} credits</h3>
                <p className="pack-card__price">{formatMoney(p.price)}</p>
                <p className="muted">{formatMoney(Math.round((p.price / p.credits) * 100) / 100)} per credit</p>
                <a className="text-link" href={whatsappUrl(whatsappMessages.reseller(p.credits, formatMoney(p.price)))} target="_blank" rel="noopener noreferrer">
                  Buy on WhatsApp<span className="sr-only">: {p.credits} credits (opens in a new tab)</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Profit calculator" title="Work out your margin" id="calc-title">
            Enter the number of one-screen clients you expect and the monthly price you want to charge. The figures change as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What you can do inside the panel" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="Four steps from demo to first client" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your clients may use the public <Link href="/installation/">install guides</Link> and the <Link href="/support/">support centre</Link> at no cost. Buying only for your own home? The <Link href="/pricing/">standard plans</Link> fit better.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="Questions resellers ask" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Open your own IPTV business"
        text="Ask for a demo or buy your first credit pack on WhatsApp. Someone answers day and night."
        primary={{ href: '#packs', label: 'Pick a credit pack' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Speak to the reseller team"
      />
    </>
  );
}
