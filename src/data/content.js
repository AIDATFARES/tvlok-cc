/** Marketing content blocks. Every claim here must stay accurate for TVLok. */

export const categoryTabs = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'screen', label: 'Films & shows' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football week after week', text: 'League games, cup ties and international breaks. Kick-off times sit in the guide, so you know what starts when.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NHL, MLB and NFL', text: 'Sports networks and one-channel-per-game packages, which keeps a busy Saturday night easy to follow.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Grand prix weekends, boxing cards and MMA nights are grouped together and appear on the days they air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Films for every mood', text: 'Recent releases and old favourites across 200,000+ VOD titles, each with a poster, a score and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series from the first episode', text: 'Shows are split into seasons and episodes, so you can binge from the pilot or pick up where you paused.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'An Ultra HD corner', text: '4K channels and titles are collected in one place, with Full HD alternatives next to them for slower connections.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News on all day', text: 'National and international bulletins plus rolling coverage, from the morning round-up to late breaking stories.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Big networks and their local stations listed by city, with what is on now and what comes next.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentary, food and music', text: 'Travel, cooking, nature, reality and music channels for the evenings when nothing sporting is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Cartoons and kids’ TV', text: 'Children’s channels have their own group, and many player apps can lock them behind a PIN.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for a family evening', text: 'Animated features and family-friendly movies in the VOD library, ready for a weekend afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Home-language TV', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia for households that watch in more than one language.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 3, 6 or 12 months and 1 to 3 screens on the [pricing page](/pricing/), or ask for a [free trial](/free-trial/) before you decide.', href: '/pricing/', cta: 'Compare plans' },
  { n: 2, title: 'Say yes on WhatsApp', text: 'Your choice arrives as a ready-typed message. When payment is agreed, your [login details](/support/getting-started/#login-details) come back in the same chat.', href: '/order/', cta: 'Go to the order form' },
  { n: 3, title: 'Install and press play', text: 'Open the [guide for your device](/installation/), add the login, and the channel list loads. Real people are on hand if a step looks different.', href: '/installation/', cta: 'Find your device' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'All' }];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'tvl-01': [1920, 952], 'tvl-02': [1920, 951], 'tvl-03': [1920, 951], 'tvl-04': [1920, 951], 'tvl-05': [1920, 946],
  'tvl-06': [1920, 946], 'tvl-08': [1920, 950], 'tvl-09': [1920, 946], 'tvl-10': [1920, 946], 'tvl-11': [1920, 952],
  'tvl-12': [1920, 950], 'tvl-13': [1920, 918], 'tvl-14': [1920, 980], 'tvl-16': [1920, 968], 'tvl-17': [1920, 974],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures. Captions say only what is visible; channels come from all over the world. */
export const screens = [
  { id: 'ucl-replay', tag: 'Football', image: S('tvl-12'), title: 'Club football replays', text: 'A replay channel running a European club match, with the replay list open on the left.' },
  { id: 'series-4k', tag: '4K series', image: S('tvl-01'), title: 'Ultra HD series poster wall', text: 'Poster tiles in a 4K series category, each showing its year and score, beside the group list.' },
  { id: 'nba', tag: 'Basketball', image: S('tvl-05'), title: 'A channel for every NBA game', text: 'Basketball channels named after each fixture, with the player on a full-time screen.' },
  { id: 'hockey', tag: 'Hockey', image: S('tvl-16'), title: 'Hockey above the schedule', text: 'A live hockey game in the player, the sports group on the left and the timeline guide below.' },
  { id: 'anime', tag: 'Anime', image: S('tvl-02'), title: 'Anime shelf', text: 'A grid of anime posters that mixes long-running shows with new seasons.' },
  { id: 'cfb', tag: 'Football', image: S('tvl-04'), title: 'College football Saturday', text: 'A match under way on a sports network, with the other games in the same group.' },
  { id: 'mlb', tag: 'Baseball', image: S('tvl-06'), title: 'Baseball, one channel per game', text: 'A baseball package where each game has its own channel; a batter is at the plate.' },
  { id: 'f1', tag: 'Motorsport', image: S('tvl-10'), title: 'Race weekend feeds', text: 'A motorsport group in several languages, here showing a paddock interview.' },
  { id: 'disney', tag: 'Family', image: S('tvl-03'), title: 'Family and animated series', text: 'A family series category sorted by newest first, mixing live action and animation.' },
  { id: 'vip', tag: 'Sports TV', image: S('tvl-09'), title: 'Numbered premium sports channels', text: 'A premium sports package listed channel by channel, with a studio programme on air.' },
  { id: 'ucl-replay-2', tag: 'Football', image: S('tvl-11'), title: 'An evening match replay', text: 'A second replay channel, this one with the scoreline in the corner of the picture.' },
  { id: 'news-us', tag: 'News', image: S('tvl-17'), title: 'Local news by city', text: 'A local news category with stations listed by city and the current show on the right.' },
  { id: 'drama', tag: 'Premium', image: S('tvl-13'), title: 'Premium drama channels', text: 'A premium entertainment group, with a period drama playing in the preview window.' },
  { id: 'morning', tag: 'Networks', image: S('tvl-14'), title: 'Network stations by city', text: 'Local stations of one major network, a morning show on screen and the guide showing what follows.' },
  { id: 'world-news', tag: 'World news', image: S('tvl-08'), title: 'International news channels', text: 'A news category of round-the-clock channels, with the programme on air beside the picture.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home regions' },
];

export const features = [
  { icon: 'spark', title: '4K where it exists', text: 'Many channels and titles stream in 4K and the rest in Full HD. What you see also depends on your device and [your connection speed](/blog/stop-iptv-buffering/).' },
  { icon: 'epg', title: 'A TV guide that fills in', text: 'The [EPG](/support/troubleshooting/#blank-guide) shows now and next in supported apps, so tonight’s schedule is a scroll away.' },
  { icon: 'devices', title: 'No extra hardware', text: 'Add a player app to a [screen you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three ways to log in', text: 'Xtream Codes, an M3U link or a MAG portal. The [login help](/support/getting-started/#login-details) shows which suits your app.' },
  { icon: 'grid', title: 'Groups that make sense', text: 'Sport, news, films, kids and world TV are sorted by type and country, which keeps the [channel list](/channels/) browsable.' },
  { icon: 'screens', title: 'Up to 3 screens at once', text: 'Install the app on as many devices as you like. The [screens in your plan](/pricing/) is how many can play together.' },
  { icon: 'chat', title: 'A person on the other end', text: 'Write to the [support team](/support/) at any hour and someone looks at your actual setup.' },
  { icon: 'gift', title: 'Try it before paying', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and line.' },
];

/** Short reassurances shown near the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial first', text: 'Run TVLok on your own screen with a [free trial](/free-trial/) before any money changes hands.' },
  { icon: 'plans', title: 'Clear prices', text: '[Every plan](/pricing/) lists its length, screens and total. No contract and no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot solve it, the [refund policy](/refund-policy/) covers you for 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for homes in the USA, Canada and Europe, with channels from every corner of the world.' },
];
