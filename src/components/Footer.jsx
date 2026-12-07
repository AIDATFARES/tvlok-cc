import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
            <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-top__title">Which plan fits your home best?</p>
            <p>Send us your device and the channels you care about. Someone answers on WhatsApp at any hour.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.footer}>Chat on WhatsApp</WhatsAppButton>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">TVLok</Link> (also typed TV Lok or TVLok IPTV) brings <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series to your Smart TV, stick, phone or computer. <Link href="/pricing/">Plans start at $35</Link>, and the <Link href="/support/">help team</Link> is awake day and night.
            </p>
            <ul className="footer-region" aria-label="Regions served">
              <li>USA</li>
              <li>Canada</li>
              <li>Europe</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`${col.title} links`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} TVLok. All rights reserved.</p>
          <p>Device, app and channel names belong to their owners and appear only to describe compatibility.</p>
        </div>
      </div>
    </footer>
  );
}
