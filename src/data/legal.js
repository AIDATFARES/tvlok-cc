import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no accounts,
 * no tracking cookies, no payments on the site; forms only prepare a WhatsApp message).
 * Bracketed placeholders mark details the operator still has to supply.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“TVLok”, “we”, “us”)` : 'TVLok (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'TVLok | Terms of Service for IPTV Plans',
    metaDescription: 'TVLok terms of service in plain English: how orders and activation work, screen limits, household use, refunds and support. Know the rules before you subscribe.',
    description: 'The rules for using this website and buying a TVLok plan.',
    sections: [
      { h: '1. Scope', p: [`These terms cover every visitor to ${domain} and every subscription supplied by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What you are buying', p: ['TVLok provides access to an internet television service. Once your order is confirmed we send login details, which you type into a compatible player app made by someone else. We do not make, sell or control those apps.', 'Channels and VOD titles change from time to time. If one channel is a must for you, ask the [team](/contact/) first or start a [free trial](/free-trial/).'] },
      { h: '3. Ordering and paying', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. No payment is taken on this website.', facts.paymentMethods.length ? `Accepted methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Every plan lets a set number of screens play at the same time. The player may be installed on more devices, but no more than that number can stream together.', 'The login is for your own household. Passing it to people outside your home, reselling it or publishing it is not allowed and can lead to suspension. Reselling is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Lawful use', p: ['You agree not to use the service for anything illegal, not to interfere with it, not to record or redistribute the streams and not to get around technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service stable, yet what you experience also depends on your internet line, your device and third-party apps that are outside our control. Uninterrupted access cannot be guaranteed.'] },
      { h: '8. Copyright', p: ['We respect the people who make content. The [DMCA & Copyright Policy](/dmca/) explains how to report a concern.'] },
      { h: '9. Liability', p: ['To the extent the law allows, TVLok is not responsible for indirect or consequential loss arising from use of the service. Your statutory consumer rights stay as they are.'] },
      { h: '10. Updates to these terms', p: ['We may revise these terms. The date at the top of the page shows which version is current.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms follow the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Write to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'TVLok | Privacy Policy and Your Data Rights',
    metaDescription: 'TVLok privacy policy: no accounts or tracking cookies, forms that only open WhatsApp, which subscription details we keep and how you can use your data rights.',
    description: 'What this website and the TVLok team collect, why we collect it and what you can choose.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} treats personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The website itself', p: ['There are no customer accounts, and the site does not save what you type in forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a prepared message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data, such as IP address, browser type and the pages requested, in order to deliver the site safely.'] },
      { h: '3. Cookies and local storage', p: ['We set no advertising or analytics cookies. The site keeps one session flag in your browser so the WhatsApp tip stays closed once dismissed. If that changes, this policy will be updated and consent requested where the law requires.'] },
      { h: '4. WhatsApp conversations', p: ['When you write to us on WhatsApp we can see your number, profile name and messages. We use them to answer you, process your order and provide support. WhatsApp is run by WhatsApp LLC / Meta, and its own privacy policy governs how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept for as long as they are needed to run the service and meet legal duties, and are then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. It is shared only with providers needed to operate the service, or where the law demands it.'] },
      { h: '8. Your rights', p: [`To view, correct or delete your data, write to us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Changes', p: ['This policy may be revised. The “last updated” date marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'TVLok | 5-Day Refund Policy for IPTV Plans',
    metaDescription: 'TVLok refund policy: report a technical fault within 5 days of purchase and, if support cannot solve it, you can request a refund. Steps and conditions inside.',
    description: 'When a TVLok plan qualifies for a refund and how to ask for one.',
    sections: [
      { h: '1. Check before you buy', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or particular channels. A [free trial](/free-trial/) on request avoids most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault prevents you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it cannot be solved in that time, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask, send a message on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When no refund is due', p: ['Refunds cover faults on our side that support cannot resolve. They normally do not apply when the cause is a connection below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Give us a chance first', p: ['Most issues, such as a [login error](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/stop-iptv-buffering/), are solved fast. Please let the team help before a refund is processed.'] },
      { h: '5. How the money comes back', p: ['Approved refunds are returned by the original payment method where possible. How long it takes depends on that method.'] },
      { h: '6. Your legal rights', p: ['Nothing in this policy limits the rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'TVLok | DMCA & Copyright Policy',
    metaDescription: 'TVLok DMCA and copyright policy: how rights holders submit a notice, what it must contain, how counter-notices work and what happens to repeat infringers.',
    description: 'How rights holders can report a copyright concern to TVLok and how counter-notices are handled.',
    sections: [
      { h: '1. Where we stand', p: ['TVLok respects the owners of content and expects customers to do likewise. We review every copyright notice and act on valid ones, which may mean removing or disabling access to the material.'] },
      { h: '2. Submitting a notice', p: [`Send notices on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should contain:`], list: ['The physical or electronic signature of the rights holder or an authorised representative', 'The copyrighted work you believe has been infringed', 'The material or channel concerned, described clearly enough for us to find it', 'Your full name, postal address, phone number and email', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed by mistake, send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['Users who infringe copyright more than once may have their subscriptions suspended or ended.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this site belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply any endorsement.'] },
    ],
  },
};
