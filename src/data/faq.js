export const faqCategories = [
  {
    id: 'basics',
    title: 'About TVLok',
    items: [
      { q: 'What is TVLok?', a: 'TVLok is an IPTV subscription: live TV channels and a VOD library that arrive over your home internet instead of a dish or cable. You add a player app to your TV, stick, phone or computer, type one login and the channel list appears. Every common device has an [install guide](/installation/).' },
      { q: 'Is it written TVLok, TV Lok or TVLok IPTV?', a: 'All three mean this service. The brand is written TVLok, and people also search for TV Lok, TVLok IPTV, TV Lok IPTV or tvlok tv. Any of those spellings brings you to this website.' },
      { q: 'What is included in a subscription?', a: 'Each plan has 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and an EPG guide, sorted by country and category. The [channels page](/channels/) explains the layout.' },
      { q: 'Do I need a satellite dish, an aerial or a cable box?', a: 'No. The service only needs an internet connection, a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Can I test it for free?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV before you pay.' },
      { q: 'Which regions is TVLok made for?', a: 'Homes in the USA, Canada and Europe, with channels from around the world in the line-up. Living elsewhere? [Ask the team](/contact/) first and you will get an honest answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long do the plans last?', a: 'Plans run for 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) shows every total and the cost per month.' },
      { q: 'What counts as a screen?', a: 'A screen is one device playing at the same moment. You may install the app on many devices; the plan decides how many play together.' },
      { q: 'Is a 2-screen plan cheaper than two single plans?', a: 'Yes, 10% cheaper for the same length, which suits a couple or a family sharing one subscription.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually, yes. [Message the team](/contact/) with your plan details and they will explain how to add a screen or renew.' },
      { q: 'Will my plan renew by itself?', a: 'No. This website stores no card details, so nothing renews automatically. You decide when to extend, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can I use?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. See the [devices page](/devices/).' },
      { q: 'Which player app is the right one?', a: 'That depends on your model. When you order, the team names a player that runs well on it, and the [login help](/support/getting-started/#login-details) explains what each app type needs.' },
      { q: 'Does TVLok work when I travel?', a: 'Yes. The login works on any internet connection, as long as you stay within the screens on your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How will I receive my login?', a: 'Once your order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address on WhatsApp. [This article](/support/getting-started/#login-details) compares them.' },
      { q: 'Is the setup hard?', a: 'No. Install a player, type in your details and wait for the first sync. Each [install guide](/installation/) takes a few minutes, and the team can walk you through it live.' },
      { q: 'Does it include a TV guide?', a: 'Yes, the EPG is part of every plan and shows in apps that support it. If it looks blank, try the [blank guide fix](/support/troubleshooting/#blank-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or order form](/order/). The team confirms the payment options and switches your line on in the WhatsApp chat. Nothing is charged on this website.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot fix it within 5 days of purchase, you can request a refund. The details are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How much internet speed do I need?', a: 'Plan on about 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/stop-iptv-buffering/) lists every check.' },
      { q: 'One channel will not play. What should I do?', a: 'Try two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More fixes are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'Any time. People answer WhatsApp messages 24/7 about installing, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the free trial really free?', a: 'Yes. No card is needed. The team sends your test access on WhatsApp.' },
  { q: 'What is worth checking during the trial?', a: 'The live channels you really watch, the TV guide and how the picture holds up on your own device and line. Write your must-have channels in the form; the [plan guide](/blog/pick-the-right-iptv-plan/) has more test ideas.' },
  { q: 'What happens when the trial is over?', a: 'You are not charged. If you like what you saw, choose a [plan](/pricing/) and the team activates it.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Pick “MAG portal” in the form and send the MAC address from the label under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'How much is one credit?', a: 'One credit is one month of service for one client connection. A 12-month single-screen line takes 12 credits; a 3-month two-screen line takes 6.' },
  { q: 'Who decides what my clients pay?', a: 'You do. The [profit calculator](/reseller/#calculator) gives a quick estimate of your margin.' },
  { q: 'How do I get into the panel?', a: 'Pick a credit pack and send the request on WhatsApp. When payment is confirmed, the team opens your panel.' },
  { q: 'Can I look at the panel first?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who helps my clients?', a: 'You are their first contact. The TVLok team backs you up 24/7 on WhatsApp, and your clients can read the free [install guides](/installation/).' },
];
