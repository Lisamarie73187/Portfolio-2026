import type { Project } from '@/types';

export const projects: Project[] = [
  {
    slug: 'wanderlist',
    title: 'WanderList 2.0',
    tagline: 'A trip planner where the list and the map stay in step, with an AI agent that checks its work.',
    description:
      'The second version of WanderList, rebuilt on Next.js. Add real places from Google, drag them into color-coded days with the map updating alongside, and ask Claude to reorder a day and suggest nearby places. The day planner is a small agent whose output is checked in code, with hard limits on turns, time and daily AI use.',
    year: 2026,
    role: 'Solo developer',
    projectType: 'Personal Project',
    tags: ['Next.js', 'TypeScript', 'Claude API', 'React', 'Supabase', 'Mapbox'],
    links: [
      { label: 'View code on GitHub', url: 'https://github.com/Lisamarie73187/wanderList2.0' },
    ],
    homeImage: 'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/wanderlist-2/thumbnail.jpg',
    coverImage: 'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/wanderlist-2/thumbnail.jpg',
    gallery: [],
    techStack: [
      {
        name: 'Next.js 16 (App Router) + React 19 + TypeScript',
        description: 'Server routes call Google Places and Claude, so those API keys never reach the browser.',
      },
      {
        name: 'Claude API (Claude Haiku)',
        description: 'Powers the day planner, a tool loop written directly on the API, plus place suggestions and short reasons.',
      },
      {
        name: 'Supabase (Postgres + Auth)',
        description: 'Stores trips and handles sign-in, including anonymous guest accounts that upgrade in place.',
      },
      {
        name: 'Mapbox GL JS',
        description: 'Draws the map and pins, and provides driving routes and drive times.',
      },
      {
        name: 'Google Places API',
        description: 'Source of every place, so suggestions are real and can be checked.',
      },
      {
        name: 'TanStack Query + dnd-kit',
        description: 'Server state with optimistic updates, and drag-and-drop by mouse, touch or keyboard.',
      },
      {
        name: 'Vitest + React Testing Library + Storybook',
        description: 'More than 800 tests, including the agent loop and the checks on its output, plus component stories.',
      },
    ],
    features: [
      {
        title: 'AI Day Planner',
        description: 'Claude checks opening hours, orders the stops and looks for nearby places to add. Each step streams to the screen, and nothing changes until you apply the plan.',
      },
      {
        title: 'Checked in Code',
        description: 'Suggested places must come from a Google search result, each stop must appear exactly once, and fixed stops cannot move. A failed check goes back to Claude to fix.',
      },
      {
        title: 'Explore',
        description: 'Claude suggests four kinds of things to do in the part of the map you are looking at, and Google finds the places.',
      },
      {
        title: 'Map and List in Step',
        description: 'Each day has its own color, and each stop has the same number on its card and its pin. Reordering updates instantly and rolls back if the save fails.',
      },
      {
        title: 'Guest Accounts',
        description: 'Start planning without signing up. A guest is an anonymous Supabase user, and signing up upgrades that same user.',
      },
      {
        title: 'Daily AI Allowance',
        description: 'Each user gets a daily allowance of AI points, and an unchanged day reuses its last plan instead of spending more.',
      },
    ],
  },
  {
  slug: 'etsy-listing-connector',
  title: 'Etsy Listing Connector',
  tagline: 'A Claude connector that turns your digital downloads into draft Etsy listings.',
  description:
    'A custom connector for Claude that creates draft Etsy listings from a chat. Claude hands you a signed upload link, you add your download files and pick listing photos, and Claude writes the title, description and tags, then creates the draft in your shop. Mockup photos are rendered in the browser from your design, and nothing goes live until you publish on Etsy.',
  year: 2026,
  role: 'Solo Developer',
  projectType: 'Personal Project',
  tags: ['TypeScript', 'Cloudflare Workers', 'MCP', 'Etsy API'],
  homeImage: 'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/etsy-listing-connector/EtsyConnectorOne.jpg',
  coverImage: 'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/etsy-listing-connector/EtsyConnectorOne.jpg',
  gallery: ['https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/etsy-listing-connector/EtsyConnectorTwo.jpg'],
  links: [{ label: 'View code on GitHub', url: 'https://github.com/Lisamarie73187/etsy-listing-connector' }],
  techStack: [
    { name: 'TypeScript + Hono' },
    { name: 'Cloudflare Workers' },
    { name: 'Model Context Protocol (MCP) server with OAuth' },
    { name: 'Cloudflare Durable Objects, KV and R2' },
    { name: 'Etsy Open API v3 (OAuth 2.0 + PKCE)' },
    { name: 'Canvas + pdf.js for in-browser mockups' },
    { name: 'Vitest in the Workers runtime + GitHub Actions CI' },
  ],
  features: [
    {
      title: 'Chat-Driven Listings',
      description:
        'Start a listing by asking Claude. Eight MCP tools cover upload links, category search, and creating, updating, listing and deleting drafts, all inside the conversation.',
    },
    {
      title: 'Browser Upload Page',
      description:
        'Add up to five download files, choose the design page used for photos, and pick which listing photos to include. Links are HMAC-signed and expire after 24 hours.',
    },
    {
      title: 'In-Browser Mockups',
      description:
        'Photos of your design framed on a wall, on a desk and on a tablet, plus a "what\'s included" card, are drawn with canvas in the browser, so the Worker needs no image library.',
    },
    {
      title: 'AI-Written Copy',
      description:
        'Claude looks at the design and writes the title, description and tags, picks a category, and shows everything for approval first. Etsy\'s length and character rules are checked again in code before anything is sent.',
    },
    {
      title: 'Safety',
      description:
        'Listings are created as drafts, and updates and deletes check that the listing is still a draft in your shop. If a photo or file fails to attach, the half-made draft is removed. Access is locked to the first account that signs in.',
    },
    {
      title: 'Durable State',
      description:
        'Durable Objects keep Etsy\'s rotating tokens in one place and share a single refresh between overlapping requests, and they stop two requests from creating duplicate listings.',
    },
    {
      title: 'Tested Worker',
      description:
        'Tests run inside the Workers runtime against local Durable Objects, KV and R2 with Etsy faked, and CI runs them on pushes to main and on pull requests.',
    },
  ],
},
{
    slug: 'golden-hour',
    title: 'Golden Hour Happy Hour App',
    tagline: 'Find Your Happy Hour',
    description:
      'Golden Hour is a mobile app for discovering local happy hours and events on a live map. Browse nearby venues, view current and upcoming deals, and filter by time, vibe, and specials. The app is currently in beta testing through TestFlight.',
    year: 2026,
    role: 'Solo Designer & Developer',
    projectType: 'Personal Project',
    tags: ['React Native', 'TypeScript', 'Supabase'],
    homeImage: 'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/Golden%2BHour/thumbnailGoldenHour.jpg',
    coverImage: 'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/Golden%2BHour/First.jpg',
    gallery: ['https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/Golden%2BHour/secondImage.jpg', 'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/Golden%2BHour/ThirdImage.jpg', 'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/Golden%2BHour/darkmode.jpg'],
    techStack: [
    {
      name: 'React Native + TypeScript',
    },
    {
      name: 'Supabase',
    },
    {
      name: 'React Navigation',
    },
    {
      name: 'Mapbox',
    },
    {
      name: 'Reanimated',
    },
    {
      name: 'Anthropic API',
    },
    {
      name: 'Google Places API',
    },
  ],
  features: [
    {
      title: 'Live Map Discovery',
      description:
        "Browse happy hours and events on an interactive map with color-coded pins for what's happening now, soon, or later tonight.",
    },
    {
      title: 'Smart Filtering',
      description:
        'Filter by day, time, deal type, price, vibe, and venue category to find exactly what you\'re looking for.',
    },
    {
      title: 'Favorites',
      description: 'Save your go-to spots and check their live happy-hour status anytime from a dedicated tab.',
    },
    {
      title: 'City & Location Search',
      description:
        'Search any city or zip code to explore deals and events beyond your current location.',
    },
    {
      title: 'Community Contributions',
      description:
        'Suggest new venues and submit menu photos to correct or verify happy-hour details, keeping listings fresh and trustworthy.',
    },
     {
      title: 'AI Website Scrubbing',
      description:
        "Claude reads a venue's own website to extract its description, vibe, price level, and hours, auto-filling the listing without manual entry.",
    },
    {
      title: 'AI Menu Photo Parsing',
      description:
        'A vision model reads photos of happy-hour menus and specials boards, turning them directly into structured deals, days, and times.',
    },
    {
      title: 'Moderated Submissions',
      description:
        'User-submitted photos, events, and venue suggestions all pass through admin review before going live.',
    },
  ],
  },
{
  slug: 'open-mind-chat',
  title: 'Open Mind Chat',
  tagline: 'A supportive space to reflect, chat, and check in with yourself.',
  description:
    'A mental wellness platform with a React Native mobile app, web chat bot, and a Next.js web companion that serves as its backend. Users talk through good and bad days with an AI companion ("AMI"), check in on their mood daily, and keep a private journal, wrapped in a warm, calming, non-judgmental design.',
  year: 2024,
  role: 'Solo Designer & Developer',
  projectType: 'Personal Project',
  tags: ['React Native', 'React','TypeScript', 'Next.js', 'OpenAI'],
  coverImage: 'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/OpenMindChat/PSMainImage.jpg',
  gallery: ['https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/OpenMindChat/charsupport.jpg', 'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/OpenMindChat/moodtrackingJournal.jpg'],
  techStack: [
    {
      name: 'React Native',
    },
     {
      name: 'React 19 + TypeScript',
    },
    {
      name: 'React Navigation',
    },
    {
      name: 'React Native Reanimated',
    },
    {
      name: 'Next.js',
    },
    {
      name: 'OpenAI API',
    },
    {
      name: 'MongoDB',
    },
    {
      name: 'Firebase Auth',
    },
    {
      name: 'React Query',
    },
    {
      name: 'Tailwind CSS',
    },
  ],
  features: [
    {
      title: 'AI Companion Chat',
      description:
        'Talk through good and bad days with "AMI," an AI friend that offers supportive, conversational mental-health check-ins.',
    },
    {
      title: 'Animated, Human Chat Experience',
      description:
        'Animated message bubbles and a typing indicator with an avatar make conversations feel warm and responsive.',
    },
    {
      title: 'Daily Mood Check-Ins',
      description:
        'Quick emotion buttons — Happy, Sad, Angry, Anxious — let users log how they feel each day from a personalized home space.',
    },
    {
      title: 'Private Journaling',
      description:
        'A simple space to write and revisit personal entries to document thoughts and track progress over time.',
    },
    {
      title: 'Companion Web App & Backend',
      description:
        'A Next.js web app that mirrors the chat experience in the browser and serves as the shared backend — exposing chat, user, and OpenAI endpoints backed by MongoDB and Firebase Auth.',
    },
    {
      title: 'Calming, Friendly Design',
      description:
        'Soft backgrounds, rounded cards, and a gentle color palette create a safe, non-judgmental feel.',
    },
  ],
},
{
  slug: 'petsmart',
  title: 'PetSmart',
  tagline: 'Shipping ecommerce, curbside, and loyalty features to millions of pet parents on PetSmart\'s mobile app.',
  description:
    'Cross-platform mobile work on PetSmart\'s consumer app across iOS and Android. Part of a small team building the React Native ecommerce experience, browsing, cart, and checkout, plus ongoing maintenance and testing of the in-store Services app. Delivered curbside and DoorDash integrations during 2020 to support contactless shopping, added Apple Pay checkout, and wired up the Treats loyalty program so points earn and redeem inline.',
  year: '2018–2022',
  projectType: 'Work',
  role: 'Software Engineer',
  tags: ['React Native', 'React', 'iOS', 'Swift', 'Kotlin', 'Redux'],
  links: [
    { label: 'PetSmart iOS app', url: 'https://apps.apple.com/us/app/petsmart/id1175467091' },
    { label: 'PetSmart Services', url: 'https://services.petsmart.com/' },
  ],
  homeImage: 'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/Petsmart/mobileAppThumbnail.jpg',
  coverImage: 'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/Petsmart/mobileAppThumbnail.jpg',
  gallery: [
    'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/Petsmart/PetsmartOneApp.jpg',
    'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/Petsmart/petsmartservices.jpg',
  ],
  techStack: [
    {
      name: 'React Native',
    },
    {
      name: 'React',
    },
    {
      name: 'iOS (Swift)',
    },
    {
      name: 'Android (Kotlin)',
    },
    {
      name: 'Redux',
    },
    {
      name: 'Native module bridging (Swift / Kotlin)',
    },
    {
      name: 'Apple Pay',
    },
  ],
  features: [
    {
      title: 'React Native Ecommerce',
      description: 'Part of a 3-person team building out the React Native ecommerce surface of the mobile app — product browsing, cart, and checkout flows shared across iOS and Android.',
    },
    {
      title: 'Services App Maintenance & Testing',
      description: 'Helped maintain the in-store Services app, with thorough testing across flows to keep grooming, vet, and boarding features stable through releases.',
    },
    {
      title: 'Curbside & DoorDash Integration',
      description: 'Connected the app to DoorDash and other curbside/delivery services during 2020 to enable contactless pickup and keep customers and staff safe.',
    },
    {
      title: 'Apple Pay Checkout',
      description: 'Integrated Apple Pay for fast, native one-tap checkout on iOS, reducing friction in the purchase flow.',
    },
    {
      title: 'Treats Loyalty Points',
      description: 'Wired up the Treats rewards program so members earn and redeem points inline during shopping and checkout.',
    },
    {
      title: 'Native Bridging & Shared State',
      description: 'Bridged React Native to native Swift and Kotlin modules where platform APIs were needed, with Redux managing cart, session, and checkout state across the app.',
    },
  ],
},
{
  slug: 'gyft',
  title: 'Gyft',
  tagline: 'Pregnancy tracking with a conversational AI chat and a Bluetooth-connected activity pendant.',
  description:
    'A pregnancy-tracking app pairing nutrition and wearable fitness data with a Bluetooth-connected pendant that encouraged daily activity, plus a Dialogflow-powered chat interface for logging data by text. Built from scratch with a four-person team and shipped to the App Store; no longer available.',
  year: '2018',
  projectType: 'Work',
  role: 'Software Engineer',
  tags: ['React Native', 'TypeScript', 'MobX', 'Node.js'],
  homeImage: 'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/gyft/Gyft%2Bthumn.jpg',
  coverImage: 'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/gyft/Gyft%2Bthumn.jpg',
  gallery: ['https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/gyft/GyftFetaures.jpg','https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/gyft/GyftChat.jpg'],
  techStack: [
    {
      name: 'React Native',
    },
    {
      name: 'TypeScript',
    },
    {
      name: 'MobX',
    },
    {
      name: 'Node.js',
    },
    {
      name: 'Google Dialogflow',
    },
    {
      name: 'Photoshop',
    },
    {
      name: 'Illustrator',
    },
  ],
  features: [
    {
      title: 'Conversational Interface',
      description: "Used Google's Dialogflow to let users track pregnancy and health data naturally through text chat.",
    },
    {
      title: 'Nutrition Tracking',
      description: 'Enabled easy logging of meals, water intake, and pregnancy cravings, and highlighted the essential nutrients needed during pregnancy.',
    },
    {
      title: 'Activity Monitoring',
      description: 'Synthesized data from a Bluetooth-connected pendant and wearable fitness trackers to monitor daily physical movement and encourage staying active.',
    },
    {
      title: 'Location Services',
      description: 'Helped users find healthy, nearby restaurant options that fit their nutritional needs.',
    },
  ],
},
];
