// EDIT THIS FILE to change text, links and results on the site.
import oct from './assets/oct.jpg'
import aug from './assets/aug.jpg'
import sep from './assets/sep.jpg'
import feb from './assets/feb.jpg'
import jan from './assets/jan.jpg'
import nov from './assets/nov.jpg'

export const me = {
  name: 'Anik Mahmood',
  role: 'Google Ads for local service businesses',
  email: 'anikgrowthpartner@gmail.com',
  reply: 'I reply within 1 hour', // shown on Services and Contact
  phoneShown: '+880 1871-763804',
  whatsapp: 'https://wa.me/8801871763804',
  linkedin: 'https://www.linkedin.com/in/anik-mahmood04/',
  facebook: 'https://www.facebook.com/anikmahmood21',
  instagram: 'https://www.instagram.com/gwanik04/',
}

// Words that type themselves one after another in the main headline
export const rotating = ['phone calls.', 'booked jobs.', 'quality leads.', 'local customers.']

// Text under the main headline
export const hero = {
  hook: 'Stop paying for clicks that never call.',
  text: 'I build Google Ads campaigns that get homeowners near you to pick up the phone, and I show you what each lead costs.',
  points: ['Every lead tracked', 'Less wasted spend', 'Built for local jobs'],
}

// White card in the first screen. Only put in numbers you can prove if a client asks.
export const facts = [
  ['2+', 'Years of experience'],
  ['50+', 'Projects completed'],
  ['1:1', 'Direct contact with me'],
  ['100%', 'Google Ads focus'],
]

// Big yellow numbers on the home page: career totals and how you work. Campaign results belong on the Case Studies page
export const highlights = [
  ['$300K+', 'Ad spend managed', 'Across Google Ads accounts'],
  ['50+', 'Accounts audited', 'Checked for waste and missing tracking'],
  ['5-step', 'Clear process', 'Tracking is ready before ads go live'],
  ['$0', 'For your first call', 'Tell me your trade and your area'],
]

export const pages = [
  ['home', 'Home'],
  ['about', 'About Me'],
  ['google-ads', 'Services'],
  ['case-studies', 'Case Studies'],
  ['reviews', 'Client Reviews'],
  ['blog', 'Blog'],
  ['contact', 'Contact Us'],
]

// Add real client reviews here, with the client's permission. Each one becomes a card.
// { quote: 'What the client wrote', name: 'Client name', business: 'Plumbing, Dublin', link: 'https://... (optional, where the review was posted)' },
// While this list is empty, the Client Reviews page stays hidden. It comes back by itself with the first review.
export const reviews = []

// Free audit section on the home page
export const audit = {
  title: 'Get a free audit of your Google Ads',
  text: "I'll go through your account and show you where the money is leaking. You get a short list of what to fix first, in plain words.",
  terms: ['Costs nothing', 'View-only access is enough', 'Keep the list, even if we never work together'],
  checks: [
    ['Searches', 'Which ones you pay for that never turn into a job'],
    ['Call tracking', 'Whether every call and form is being counted'],
    ['Service area', 'Whether ads show in places you do not cover'],
    ['Ad text', 'Whether it says what a caller needs to hear'],
    ['Budget', 'Whether it goes to the jobs you want most'],
  ],
}

// Biggest result first
export const results = [
  {
    id: 'jan', type: 'Conversions', img: jan, when: '1 January to 2 March 2026',
    big: '590', unit: 'conversions', title: '590 conversions in two months',
    text: 'Conversions came in steadily from the first week of January to the start of March.',
    facts: [['Clicks', '1.81K'], ['Conversion rate', '31.62%'], ['Click-through rate', '7.80%']],
  },
  {
    id: 'feb', type: 'Conversions', img: feb, when: '31 January to 1 March 2026',
    big: '258', unit: 'conversions', title: '258 conversions from 634 clicks',
    text: 'About four in every ten clicks turned into a conversion.',
    facts: [['Clicks', '634'], ['Conversion rate', '40.69%'], ['Click-through rate', '12.10%']],
  },
  {
    id: 'nov', type: 'Conversions', img: nov, when: '28 October to 8 December 2026',
    big: '166', unit: 'conversions', title: '166 conversions in six weeks',
    text: 'Clicks to WhatsApp were tracked too, not only visits to the site.',
    facts: [['Ad spend', '2.18K riyal'], ['WhatsApp clicks', '96'], ['Clicks', '1.33K']],
  },
  {
    id: 'oct', type: 'Conversions', img: oct, when: '1 to 27 October 2026',
    big: '114', unit: 'conversions', title: '114 conversions at $7.36 each',
    text: 'Nearly one in four ad views led to a click.',
    facts: [['Ad spend', '$842'], ['Cost per conversion', '$7.36'], ['Click-through rate', '24.27%']],
  },
  {
    id: 'sep', type: 'Phone calls', img: sep, when: '1 to 30 September 2026',
    big: '84', unit: 'phone call leads', title: '84 phone call leads in one month',
    text: 'Each lead cost €9.05, with an average click price of €1.18.',
    facts: [['Ad spend', '€760'], ['Cost per lead', '€9.05'], ['Average click', '€1.18']],
  },
  {
    id: 'aug', type: 'Phone calls', img: aug, when: '1 to 31 August 2026',
    big: '52', unit: 'phone call leads', title: '52 phone call leads for €626',
    text: 'The ads did not run for part of the month, so this is less than a full month of delivery.',
    facts: [['Ad spend', '€626'], ['Cost per lead', '€12.04'], ['Average click', '€1.19']],
  },
]

// The trades in the moving yellow band and the phone demo
export const trades = {
  Plumbing: { q: 'emergency plumber near me', ad: 'Burst pipe? Plumber on the way', d: 'Local plumbers for leaks, drains and water heaters. Call for a quote.', need: 'Leaking pipe under the kitchen sink' },
  HVAC: { q: 'ac repair near me', ad: 'AC not cooling? Same-day repair', d: 'Heating and cooling repairs by local technicians. Call to book a visit.', need: 'AC running but not cooling' },
  Roofing: { q: 'roof leak repair', ad: 'Roof leak? Get it checked today', d: 'Storm damage, leaks and full replacements. Call for an inspection.', need: 'Roof leaking after the storm' },
  Electrical: { q: 'electrician near me', ad: 'Local electrician, ready to help', d: 'Panels, wiring and outlets done safely. Call for a quote.', need: 'Breaker keeps tripping' },
  Cleaning: { q: 'house cleaning service', ad: 'A clean home, booked in minutes', d: 'One-time and weekly cleaning. Call to pick a day.', need: 'Deep clean before moving out' },
  'Appliance Repair': { q: 'washing machine repair near me', ad: 'Washer broken? Book a repair', d: 'Washers, fridges, ovens and dishwashers fixed at home. Call to book a visit.', need: 'Washing machine will not drain' },
  'Pest Control': { q: 'pest control near me', ad: 'Pests at home? Get help today', d: 'Ants, roaches, rodents and termites. Call for an inspection.', need: 'Ants all over the kitchen' },
}

export const steps = [
  ['Learn your business', 'Which jobs you want, which areas you cover, and what a new customer is worth to you.'],
  ['Research your market', 'What people near you search for, what competitors promise, and where the budget should go first.'],
  ['Set up tracking', 'Calls and forms get tracked before the ads start, so we can see what the money brings in.'],
  ['Launch the ads', 'Campaigns split by service and area, with ads that say exactly what the caller needs to hear.'],
  ['Cut waste, add calls', 'I check search terms and costs, block the clicks that never call, and move budget to what works.'],
]

// Page behind "How I run Google Ads". One entry for each step above, in the same order.
export const stepDetails = [
  { does: ['List the services you want more of, and the ones you would rather skip', 'Map the areas you serve and the places you will not drive to', 'Work out what a new customer is worth to you'], get: 'A short plan we both agree on before any money is spent.' },
  { does: ['Find what people near you type when they need your service', 'Read the ads your competitors are running', 'Choose which services should get the budget first'], get: 'A keyword list, grouped by service.' },
  { does: ['Track calls from the ads and from your website', 'Track quote forms that were really sent, not just opened', 'Test each one before the ads start'], get: 'A clear count of the leads your ads bring in.' },
  { does: ['Build a separate campaign for each main service', 'Write ads with call buttons, your areas and your real services', 'Block job seekers and do-it-yourself searches from the start'], get: 'Ads that match what the customer typed.' },
  { does: ['Read the actual searches that triggered your ads', 'Block the ones that cost money and never call', 'Move budget towards the services and areas that bring leads'], get: 'A budget that follows the calls, explained in plain words.' },
]

export const services = {
  'google-ads': {
    name: 'Google Ads',
    short: 'Calls from people searching now',
    head: 'Be the first call when something breaks.',
    intro: 'When a pipe bursts or the AC dies, people search and call. Google Ads puts your business in front of them at that moment.',
    // Picker on the Services page. "way" is the matching card in "options": 0, 1 or 2
    cases: [
      { q: "I've never run Google Ads", why: 'When people nearby search for your service, they see other businesses in the ads, not yours.', does: ['Open the ad account with you, in your name', 'Set up call and form tracking', 'Build campaigns for the jobs you want most'], get: 'Your first campaigns, ready to run and easy to measure.', way: 0 },
      { q: 'I get clicks, but no calls', why: 'Often the ads show for the wrong searches, or the ad and the page make it hard to call.', does: ['Read the searches you are paying for', 'Block the ones that will never become a job', 'Rewrite the ads so calling is the easy next step'], get: 'A list of what was wasting money, and the fixes already made.', way: 2 },
      { q: 'People call, but for the wrong jobs', why: 'The ads are too broad. They reach people outside your area, or people who need something you do not do.', does: ['Limit the ads to the areas you serve', 'Split the campaigns by service', 'Block services you do not offer'], get: 'Ads that say clearly what you do and where you do it.', way: 2 },
      { q: "I don't know what my ads bring in", why: 'Calls and forms are not being tracked, so nobody can say which ad works.', does: ['Check what is tracked today, and what is missing', 'Set up tracking for calls and quote forms', 'Test every one of them'], get: 'A clear count of leads, and what each one cost you.', way: 2 },
      { q: 'Each lead costs too much', why: 'Usually the budget is spread over everything, so weak searches eat the money the good ones need.', does: ['Find which services and areas bring leads', 'Move the budget towards them', 'Keep testing new ads against the old ones'], get: 'Regular optimization, with the reason behind every change.', way: 1 },
      { q: "I don't have time for this", why: 'Ads need regular checks. Left alone, they keep paying for searches you do not want.', does: ['Look after bids, budget and search terms', 'Write and test new ads', 'Tell you what I changed, in plain words'], get: 'Your ads looked after, while you do the jobs.', way: 1 },
    ],
    // From the first message to live ads: [step, what the client does, what Anik does]
    start: [
      ['Send me a message', 'Tell me your trade and your area.', 'I reply within 1 hour and we pick a time to talk.'],
      ['We have a free call', 'Tell me which jobs you want more of.', 'I tell you honestly if Google Ads makes sense for you.'],
      ['You get a plan and a price', 'Read it, ask anything, then say yes or no.', 'I write down the services, the areas, the ad budget and my fee.'],
      ['I build everything', 'Give me access to the ad account. Never send a password.', 'I set up the tracking, the campaigns and the ads.'],
      ['Your ads go live', 'Answer the phone.', 'I check searches and costs, improve the ads and keep you updated.'],
    ],
    startNote: ['No ad account yet?', 'I open it with you, in your name.', 'No website?', "Tell me on the call and we'll work out what you need.", 'Who pays Google?', 'You do, directly. My fee is separate.'],
    // Ways to work together: [name, who it is for, what is included, WhatsApp message]
    options: [
      ['Start from zero', 'You have never run Google Ads, or you stopped a while ago.', ['Campaigns built for your services and area', 'Call and form tracking', 'Ads written for each service', 'Unwanted searches blocked from day one'], "Hi Anik, I'd like to start Google Ads from zero."],
      ['Run it for me', 'You want someone looking after the ads while you do the jobs.', ['Regular work on bids and budget', 'Search terms checked and cleaned', 'New ads tested against the old ones', 'Updates in plain words, straight from me'], "Hi Anik, I'd like you to run my Google Ads."],
      ['Fix my account', 'Your ads are running, but the phone is quiet.', ['Full audit of the account', 'Wasted searches and areas cut', 'Tracking checked and repaired', 'A clear list of what changed and why'], "Hi Anik, I'd like you to fix my Google Ads account."],
    ],
    optionsNote: 'The price depends on your area and how many services you want to promote. You will know it before any work starts.',
    included: [
      ['Build', ['Keyword research for your services and area', 'Search campaigns split by service', 'Ads with call buttons and locations']],
      ['Track', ['Calls from your ads and your website', 'Quote forms that were really sent', 'Every lead tied to the ad behind it']],
      ['Improve', ['Account optimization: bids, budget and areas', 'Negative keyword lists that keep growing', 'Regular search term and budget checks']],
    ],
    fit: [
      ['We will get on well if', ['You run a local service business', 'Someone can answer when the phone rings', 'You want to know what each lead costs', 'You can give the ads time to collect real data']],
      ['I am not the right person if', ['You need a guaranteed number of jobs', 'Nobody can pick up calls during the day', 'You only sell products online', 'You would rather skip tracking']],
    ],
    gets: ['Keyword research for your services and area', 'Search campaigns split by service', 'Ads with call buttons and locations', 'Negative keyword lists', 'Call and form tracking', 'Regular search term and budget checks'],
    proof: 'oct',
  },
}

export const faqs = [
  ['Which businesses do you work with?', 'Local service businesses: plumbing, HVAC, roofing, electrical, cleaning, appliance repair, pest control and similar trades where a phone call or a quote request leads to a job.'],
  ['Are Google Ads right for my business?', 'They work best when people search for your service at the moment they need it, such as a repair, a leak or a quote. Tell me your trade and your area, and I will say honestly whether I think it fits.'],
  ['How much should I spend on ads?', 'It depends on click prices in your area and how many jobs you can take. We work it out together before anything goes live. The ad budget is paid directly to Google.'],
  ['Do you guarantee results?', 'No, and be careful with anyone who does. What I can promise is proper tracking, so you always see what you spent and what came back.'],
  ['What do you need from me to start?', 'Your services, the areas you cover, your website if you have one, and access to your ad account if it already exists. Never send me a password.'],
]

// Change false to true to bring the Blog page back
export const showBlog = false

// Blog posts. "body" is a list: a plain string is a paragraph, ['h', '...'] a heading, ['l', [...]] a list.
export const posts = [
  {
    id: 'blog-wasted-searches', topic: 'Google Ads', date: '24 December 2026', title: 'Five kinds of searches that waste a local service budget',
    intro: 'Your ad can show for searches that will never become a job. These are the first five I look for.',
    body: [
      'When you add a keyword such as "plumber", Google can match your ad to many searches you never typed in. Some are great. Others cost you a click and bring nothing.',
      'You can see the searches in your account, in the search terms report. Read it before you change anything else.',
      ['h', 'The five to look for'],
      ['l', ['Do it yourself: "how to fix a leaking tap". They want a video, not a visit.', 'Jobs and training: "plumber salary", "electrician course". They want to do the work, not buy it.', 'Parts and tools: "water heater valve price". They are shopping for a part.', 'Services you do not offer: "commercial roofing" when you only do houses.', 'Places you do not serve: a town that is two hours away.']],
      ['h', 'What to do with them'],
      'Add them as negative keywords, which tells Google not to show your ad for those words. Start with the obvious ones, such as "salary", "course", "jobs" and "how to".',
      'Be careful with words like "cheap" or "cost". Someone who searches "roof repair cost" may be ready to book. Check whether those searches bring calls before you block them.',
      ['h', 'How often to check'],
      'Look every few days when a campaign is new, then make it a regular habit. New searches keep turning up, so the list is never finished.',
    ],
  },
  {
    id: 'blog-before-you-start', topic: 'Getting started', date: '24 December 2026', title: 'What to have ready before you run Google Ads',
    intro: 'A little preparation saves money in the first weeks. Sort out these four things before you spend.',
    body: [
      'Ads bring people to your door. What they find there decides whether they call. These four checks take an afternoon and make every click work harder.',
      ['h', 'A short list of jobs you want'],
      'You do not have to advertise everything you do. Pick the two or three services that pay well and that you can start soon. It is easier to learn from a few clear campaigns than from one that covers everything.',
      ['h', 'A clear service area'],
      'Write down the towns or postcodes you are happy to drive to. Paying for a call from a place you will not visit is wasted money.',
      ['h', 'A page that matches the ad'],
      ['l', ['The service from the ad is named at the top.', 'The phone number is easy to tap on a mobile.', 'The areas you cover are listed.', 'There are real photos of your own work.']],
      ['h', 'Someone to answer the phone'],
      'People with an urgent problem often ring the next business if nobody picks up. Run the ads during the hours you can answer, and call back missed calls quickly.',
    ],
  },
  {
    id: 'blog-track-calls', topic: 'Tracking', date: '24 December 2026', title: 'How to know which ads make your phone ring',
    intro: 'If you only count clicks, you cannot tell a good ad from an expensive one. Track these three things first.',
    body: [
      'A click tells you someone was curious. A call tells you someone needs help. For a local service business, the second one pays the bills.',
      ['h', 'Track these three things'],
      ['l', ['Calls made straight from the ad, when someone taps the call button.', 'Calls from your website, after someone clicks the ad and then rings the number.', 'Quote and contact forms that were really sent, not just opened.']],
      ['h', 'Do not count every call the same'],
      'A ten-second wrong number is not a lead. Google Ads lets you set a minimum call length before a call counts. Choose one that fits how long a real enquiry takes in your business.',
      ['h', 'Look at cost per lead'],
      'Divide what you spent by the number of leads. If you spent 600 and got 50 calls, each call cost 12. Then ask how many of those calls became jobs, and what a job is worth to you.',
      ['h', 'Keep a simple note'],
      'Write down each caller, the service they wanted and whether they booked. No ad platform can see that part, and it is the number that tells you whether the ads are worth it.',
    ],
  },
]

// About Me page
export const about = {
  job: 'Google Ads Specialist',
  jobNote: 'Local and home service businesses',
  title: 'I count phone calls, not clicks.',
  lead: "I'm Anik Mahmood. I run Google Ads for plumbers, roofers, cleaners and other home service businesses.",
  text: [
    'A click costs you money. A call can bring you a job. So the first thing I look for in any account is which ads made the phone ring, and which ones only spent the budget.',
    "I've worked on paid ads for more than two years, and I study Computer Science and Engineering at Daffodil International University. That is why I treat an ad account like a system: measure it properly, find what is broken, fix it, then check the numbers again.",
    "Outside client work, I'm interested in research and I'm working towards publication.",
  ],
}

// "My core expertise" on the About page: [name, what it means for the client]
export const expertise = [
  ['Google Search campaigns', 'Built around your services and area, so you show up when someone nearby needs help.'],
  ['Account optimization', 'Regular work on bids, budget and search terms, so more of your money goes to what brings calls.'],
  ['Call and form tracking', 'Every lead is tied to the ad and the search that brought it.'],
  ['Keyword strategy', 'I target people ready to book, and block job seekers and DIY searches.'],
  ['Ad copywriting', 'Clear headlines, call buttons and locations, written for each service.'],
  ['Account audits', 'I find where the budget leaks and tell you what to fix first.'],
]

// "What makes my strategy different": [topic, what often happens, what Anik does]
export const strategy = [
  ['What counts', 'Clicks and views', 'Calls, forms and the jobs they turn into'],
  ['Tracking', 'Added later, or never', 'Set up and tested before the first ad runs'],
  ['Campaigns', 'One campaign for every service', 'A separate one for each main service'],
  ['Searches', 'You pay for "plumber salary" too', 'I block searches that never turn into a job'],
  ['Updates', 'A long report full of ad terms', 'What you spent, who called and what I change next'],
  ['Your account', 'The agency holds it', 'It stays yours, and you talk to me directly'],
]

// Example on the About page. Made-up numbers, labelled as an example on the site
export const choice = [
  { name: 'Ad A', spent: '$300', clicks: '120', perClick: '$2.50', calls: '3', perCall: '$100' },
  { name: 'Ad B', spent: '$300', clicks: '50', perClick: '$6.00', calls: '10', perCall: '$30' },
]

// "The strategy behind the results" on the Case Studies page: [stage, headline, what Anik does, number to watch, where it shows in the reports]
export const behind = [
  ['Searches', 'Show up for the right ones', 'I choose searches from people ready to book, and block job seekers, DIY questions and places you do not serve.', 'Search terms', 'Checked again and again, not only once'],
  ['Clicks', 'Give them a reason to pick you', 'Each service gets its own ads, so the ad answers exactly what the person typed.', 'Click-through rate', '7.80%, 12.10% and 24.27% in these reports'],
  ['Leads', 'Make it easy to call', 'Call buttons, clear offers and no guessing about what happens next.', 'Conversion rate', '31.62% and 40.69% in these reports'],
  ['Cost', 'Feed what works', 'Budget moves to the services and areas that bring leads, and away from the ones that only bring clicks.', 'Cost per lead or conversion', '$7.36, €9.05 and €12.04 in these reports'],
]
