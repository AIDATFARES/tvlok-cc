import { devices } from './devices';

/**
 * Install guides, one per supported device. Steps stay app-neutral: the TVLok
 * team tells each customer which login type applies (Xtream Codes, M3U link or
 * MAG portal) and which player works best on their hardware.
 */

const loginStep = {
  title: 'Type in your login',
  body: 'Use the [login type](/support/getting-started/#login-details) we sent: Xtream Codes (server address, username, password) or an M3U link. Enter it slowly, because logins are case-sensitive and a single space after the password is the classic cause of “login failed”.',
};

const firstLoadStep = {
  title: 'Wait for the sync, then add favourites',
  body: 'The first sign-in downloads the channel list and the guide, which may take a minute or two. Open a group, play a channel and star the ones you watch every day so they stay at the top.',
};

const sharedRequirements = [
  'An active TVLok plan or free trial, with the login we sent on WhatsApp',
  'A steady internet connection (on a TV a cable beats Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app says the login is wrong',
    a: 'Type the details by hand rather than pasting. Check capitals, the digit 0 against the letter O, and that the server address starts with “http://” and ends with its port. Still no luck? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels stall or buffer',
    a: 'Restart the device and the router, plug in a cable if you can and pause big downloads. Also make sure you stay within the screens on [your plan](/pricing/). Our [buffering guide](/blog/stop-iptv-buffering/) covers every check.',
  },
  {
    q: 'The TV guide shows nothing',
    a: 'Guide data can arrive a few minutes after the first login. If it stays empty, look for “Refresh EPG” or “Update guide” in the app settings, or read the [blank guide fix](/support/troubleshooting/#blank-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick turns almost any HDMI television into a TVLok screen. You install one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-details) once, and the channel list is there every time you switch on.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Open Find and Search', body: 'On the Fire TV home screen, highlight Find and choose Search. Or hold the microphone button on the remote and say the name of the player our team suggested.' },
      { title: 'Download the player', body: 'Open the app page, press Get or Download and wait until the button reads Open. Not sure which player to choose? [Ask us](/contact/) before you install anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts itself', a: 'Go to Settings, Applications, Manage Installed Applications, pick the player, then Clear cache and Force stop. Restart from Settings, My Fire TV, Restart. A nearly full stick is the usual reason, so remove apps you no longer use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield all install players straight from Google Play. After sign-in it feels like a built-in TV app, and the same login works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Open Google Play', body: 'On Google TV, open the Apps tab and choose Search for apps. On older Android TV models, start the Play Store from the row of apps.' },
      { title: 'Install the player', body: 'Search for the player our team named (see [getting started](/support/getting-started/)), press Install and then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its logo screen', a: 'Open Settings, Apps, choose the player and clear its cache and storage. Restart from Settings, System, Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and have an app store with several IPTV players. Some take your TVLok login on the TV; others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow almost the same path.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the magnifier to look for the player our team named.' },
      { title: 'Install and start it', body: 'Choose Install, then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or PC, enter the code and add your M3U link or Xtream details there. Other apps let you sign in on the TV itself. You can also send the code to the [team](/contact/) to check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'App lists vary by country and model year. Ask us for an alternative that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and the LG Content Store. Install a player there and TVLok streams on the TV itself, with no extra box. The steps are close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store (just called Apps on some models).' },
      { title: 'Get the player', body: 'Search for the player we suggested, choose Install and open it from the home bar once it has finished.' },
      { title: 'Register the TV or sign in', body: 'If the app shows a MAC address or device key, register it on the player’s website together with your playlist. Otherwise type your login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture menu and use a network cable if you can. The [buffering guide](/blog/stop-iptv-buffering/) explains why wired is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, TVLok plays in an App Store player controlled with the Siri Remote, one of the neatest living-room setups. Other screens are covered in the [install guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS'],
    steps: [
      { title: 'Open the App Store', body: 'From the home screen, open the App Store and choose Search.' },
      { title: 'Download the player', body: 'Find the player we named, choose Get and open it when the download is complete.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and choose Restart, or go to Settings, System, Restart. If that does not help, delete and reinstall the app and [tell us](/contact/) if it happens again.' },
    ],
  },
  mag: {
    intro:
      'MAG boxes need no apps. They load TVLok from a portal that recognises the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#login-details) to type into the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the sticker under the box (usually starting 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the sticker [on WhatsApp](/contact/). We attach it to your plan and reply with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, go to Settings, System settings, Servers, Portals.' },
      { title: 'Add the portal', body: 'Name Portal 1 “TVLok”, type the portal URL exactly as sent and press OK.' },
      { title: 'Restart the box', body: 'Choose Restart portal or unplug the box for ten seconds. The channel list loads while it starts.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears at start-up', a: 'Compare the MAC address you sent with the sticker one character at a time, check the portal URL for typos and restart. The [login help](/support/getting-started/#login-details) explains how portals work.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, TVLok goes wherever your iPhone or iPad goes: the kitchen, the garden, a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings, Mobile Data (Cellular) and let the player use data. Live TV uses a lot, so see the [buffering guide](/blog/stop-iptv-buffering/) for ways to cut it.' },
    ],
  },
  android: {
    intro: 'Google Play offers plenty of IPTV players for Android phones and tablets, so TVLok can come along wherever you have a [steady connection](/blog/stop-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon during playback to send the channel to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen goes dark', a: 'Open Settings, Apps, your player, Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC, use an IPTV player from the Microsoft Store or load your playlist into a media player such as VLC. The [Mac guide](/installation/mac/) is almost the same.',
    requirements: ['A PC running Windows 10 or 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media, Open Network Stream, paste your [M3U link](/support/getting-started/#login-details) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to show the whole playlist. A dedicated IPTV player adds groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View, Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch TVLok in a native Mac App Store player or open the playlist in VLC, exactly as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or get VLC from its official site.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your login. In VLC, choose File, Open Network, paste your [M3U link](/support/getting-started/#login-details) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window, Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval under System Settings, Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which app should I use on ${d.short}?`,
          a: 'Player apps come and go, so the [TVLok team](/contact/) names one that works well on your exact model today. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Will one plan cover ${d.short} and my other screens?`,
          a: 'Yes. Install the player on every device you own. How many may stream together is set by the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
