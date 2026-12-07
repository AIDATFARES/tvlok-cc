/**
 * Support centre: topics and short articles. Each topic has a page (/support/<id>/);
 * articles are anchored sections (#<slug>). Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'TVLok | Getting Started Guide for New Users',
    metaDescription: 'TVLok getting started: pick a plan, receive an Xtream, M3U or MAG login, install a player and watch 50,000+ channels in 4K. Free trial, 24/7 WhatsApp help.',
    intro: 'Day one made simple, from picking a plan to the first live channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and length on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with your choice already typed, so all you do is press send.',
          'A team member answers, confirms the total and the payment method, then switches your line on. This website itself never takes a payment.',
        ],
      },
      {
        slug: 'login-details',
        title: 'The login you will get',
        body: [
          'There are three login types: **Xtream Codes** (a server address, a username and a password), an **M3U link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes suits most current players because groups, the guide and the VOD library load together. An M3U link opens in almost any player, VLC included. A MAG portal belongs to MAG boxes only and is tied to the box’s MAC address.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'TVLok plays inside third-party player apps. Which one is best depends on your device, so the team suggests one that currently runs well on your model.',
          'Install it, then open the [guide for your device](/installation/). The player can go on several devices; your plan sets how many play at once.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Type the details exactly as we sent them. Logins are case-sensitive and a stray space at the end causes an error. The first sync fetches the channel list and the guide, which can take a minute or two.',
          'When it is done, star the channels you watch most so they sit at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and the channels you want to test. WhatsApp opens with your answers ready to send.',
          'The team replies with test access. It costs nothing, and you only pick a plan if you are happy. The [plan guide](/blog/pick-the-right-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'TVLok | IPTV Troubleshooting and Quick Fixes',
    metaDescription: 'TVLok troubleshooting: fast fixes for buffering, a refused login, a blank EPG, a dead channel or a crashing app, with 24/7 WhatsApp help from real people.',
    intro: 'Fast fixes for the faults we meet most. If they fail, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels buffer or freeze',
        body: [
          'Restart the device and the router, then swap Wi-Fi for a network cable. Pause downloads, game updates and any other streams in the house.',
          'Count your screens too: a phone or a second TV left playing uses one of them. The [buffering guide](/blog/stop-iptv-buffering/) walks through each check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player refuses my login',
        body: [
          'Type the details again by hand. Look for capital letters, the digit 0 against the letter O, and a missing “http://” or port number in the server address.',
          'Still refused? Send a photo of the error through the [contact page](/contact/) and we will check the line and resend the details.',
        ],
      },
      {
        slug: 'blank-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'Guide data often lands a few minutes after the first sign-in. Find “Refresh EPG” or “Update guide” in the player settings and run it once.',
          'Some players only load the guide with an Xtream Codes login. On an M3U link, ask us whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Only one channel fails',
        body: [
          'Open two or three other channels. If they play, only that one is affected, so send us its exact name and group.',
          'If nothing plays, restart the player and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free up storage. On a Firestick, a nearly full stick is the usual culprit.',
          'If it still crashes, reinstall the player or ask us for another app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'TVLok | Billing, Renewals & Refund Help',
    metaDescription: 'TVLok billing help: how renewals, extra screens and the 5-day refund window work. Plans from $35 for 1 to 3 screens, never renewed without your say-so.',
    intro: 'Renewals, extra screens, refunds and how to keep your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Plans never renew on their own because this site holds no card details. Message the team before your plan ends and pick the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding another screen',
        body: [
          'Want one more screen? Send your current plan details through the [contact page](/contact/) and we will tell you how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault stops you watching and support cannot solve it within 5 days of purchase, you may ask for your money back. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or pass it on: shared lines can be suspended, and extra viewers take up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
