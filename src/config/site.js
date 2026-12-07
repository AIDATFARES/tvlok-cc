/**
 * TVLok: central business configuration.
 * Every claim on the website is read from this file (or ./pricing.js).
 * `null` means "not confirmed": the UI hides it instead of guessing.
 */

export const site = {
  name: 'TVLok',
  shortName: 'TVLok',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['TV Lok', 'TVLok IPTV', 'TV Lok IPTV', 'tvlok tv', 'tv lok iptv', 'tvlok.cc'],
  contentUpdated: '2026-12-07',
  verification: { google: null, bing: null, yandex: null },
  legalName: null,
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.tvlok.cc',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'IPTV for the whole sofa: sport, movies and live TV.',
  description:
    'TVLok is a 4K IPTV provider for the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series, a TV guide, 1 to 3 screens, a free trial and 24/7 WhatsApp support.',
  ogImage: '/og/tvlok-share.png',
  themeColor: '#171618',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null,
  },

  social: [],
};

/** Confirmed business facts. `null` = unconfirmed, hidden on the site. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true,
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

const B = 'TVLok';

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: `Hi ${B}, could you tell me more about your IPTV plans?`,
  header: `Hello ${B}, I have a question before I order.`,
  support: `Hello ${B}, I am stuck with my setup and need a hand.`,
  help: (topic) => `Hello ${B}, I read "${topic}" in the help centre but it did not solve my problem.`,
  installation: (device) => `Hello ${B}, can you help me set up the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hi ${B}, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What is the next step?`,
  planPrice: (planLabel, devices, price) =>
    `Hi ${B}, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What is the next step?`,
  channels: `Hello ${B}, are the channels I follow part of your line-up?`,
  category: (name) => `Hello ${B}, I would like details about your ${name} section.`,
  freeTrial: `Hello ${B}, I would like to try the free trial.`,
  reseller: (credits, price) =>
    credits
      ? `Hello ${B}, I am considering the ${credits}-credit reseller pack (${price}).`
      : `Hello ${B}, I would like to know how reselling works.`,
  resellerDemo: `Hello ${B}, can you show me the reseller panel before I buy credits?`,
  footer: `Hello ${B}, I would like to ask the team something.`,
};
