import type { ProjectPageContent } from '@/types';

const BLOB = 'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/etsy-listing-connector';

export const etsyListingConnectorPage: ProjectPageContent = {
  slug: 'etsy-listing-connector',
  headline: 'Turning a digital download PDF into a draft Etsy listing',
  intro:
    "I built a Claude connector for my Etsy shop. I upload the PDF, Claude writes the listing, and it's saved to my shop as a draft with the photos and file attached.",
  headerImages: [
    {
      src: `${BLOB}/EtsyConnectorOne.jpg`,
      width: 1585,
      height: 992,
      alt: 'The Etsy Connector upload page, with download files and listing photos',
    },
    {
      src: `${BLOB}/EtsyConnectorTwo.jpg`,
      width: 1585,
      height: 992,
      alt: 'The Etsy Connector upload page next to the resulting Etsy listing preview',
    },
  ],
  facts: [
    { label: 'Role', value: 'Solo developer, 2026' },
    { label: 'Status', value: 'Deployed, used for my own shop' },
    {
      label: 'Running cost',
      value: "$0 on Cloudflare's free tier, no AI API bill",
    },
  ],
  builtWith: [
    'TypeScript',
    'Hono',
    'Cloudflare Workers',
    'MCP',
    'Etsy API',
    'OAuth 2.0',
    'Durable Objects',
    'Cloudflare R2',
    'Cloudflare KV',
    'HTML Canvas',
    'Vitest',
    'GitHub Actions',
  ],
  sections: [
    {
      heading: 'The problem',
      paragraphs: [
        'Every digital download needs a title, a description, up to 13 tags, the right category, a set of mockup photos and the files themselves. Etsy has its own length and character rules for the text.',
        'I wanted to hand that over without handing over control. So I set three constraints: **nothing goes live without me, no extra bills,** and **it runs from the chat I already use.**',
      ],
    },
    {
      heading: 'How it works',
      paragraphs: [
        'The connector is an MCP server running on a Cloudflare Worker. Claude calls its tools during the chat, so there is no separate app to learn.',
      ],
      layout: 'split',
      images: [
        {
          src: `${BLOB}/EtsyConnectorUploadFiles.jpg`,
          width: 2058,
          height: 790,
          alt: 'The Etsy Connector upload page, where you add the files buyers will download',
        },
        {
          src: `${BLOB}/EtsyConnectorListingPhotos.jpg`,
          width: 1998,
          height: 1344,
          alt: 'Listing photos made in the browser from the design: framed on a wall, printed on a desk, and on a tablet',
        },
      ],
      bullets: [
        {
          title: '1. Ask Claude',
          description:
            'Say "Let\'s make a new Etsy listing." Claude gives you a signed upload link.',
        },
        {
          title: '2. Upload your files',
          description:
            'On the upload page you add up to five download files, choose the design used for the photos, and pick which listing photos to include. The mockups are drawn in your browser.',
        },
        {
          title: '3. Review the listing',
          description:
            'Claude looks at the design, writes the title, description and tags, picks a category, and shows you everything to approve.',
        },
        {
          title: '4. Publish on Etsy',
          description:
            'Claude creates the draft with the photos and files attached and gives you the Etsy editor link. You click Publish yourself.',
        },
      ],
    },
    {
      heading: 'Key decisions',
      paragraphs: [
        'A model writes the listing, so most of the design is about keeping its output safe and keeping the system consistent.',
      ],
      bullets: [
        {
          title: 'Drafts only',
          description:
            'Nothing goes live or costs anything until a person publishes. Updates and deletes also check that the listing is still a draft in your shop.',
        },
        {
          title: 'Rules checked in code',
          description:
            "Claude is told Etsy's title and tag rules, and the Worker checks the length and character limits again before anything is sent.",
        },
        {
          title: 'Mockups render in the browser',
          description:
            'Canvas does the drawing, so the Worker needs no image library and stays small.',
        },
        {
          title: 'Durable Objects for changing state',
          description:
            'Etsy replaces the refresh token every time it is used, and KV can serve a stale copy for a minute. One object per user keeps the token and shares a single in-progress refresh between overlapping requests, and one object per upload stops two requests from creating two listings.',
        },
        {
          title: 'No half-made listings',
          description:
            'If adding a photo or file fails, the new draft is deleted so a retry starts clean.',
        },
        {
          title: 'Signed upload links',
          description:
            'The upload page only accepts writes with an HMAC-signed link that expires after 24 hours. Access is locked to the first Etsy account that signs in.',
        },
      ],
    },
    {
      heading: 'Under the hood',
      paragraphs: [
        'Claude talks to the Worker over MCP with OAuth, and the Worker talks to Etsy over OAuth 2.0 with PKCE. State is split by how it changes: R2 holds the download files and photos, Durable Objects hold Etsy tokens, upload records and MCP sessions, and KV holds OAuth grants, the category cache and which Etsy account owns the connector.',
        'Claude gets eight tools: make an upload link, read an upload, search categories, get the shop, and create, update, list and delete drafts.',
        'Tests run inside the Workers runtime with Etsy faked, and GitHub Actions runs them on pushes to main and on pull requests.',
      ],
      images: [
        {
          src: `${BLOB}/EtsyConnectorArchitectureCropped.jpg`,
          width: 2400,
          height: 911,
          alt: 'Architecture diagram: Claude and the upload page connect to a Cloudflare Worker, which talks to the Etsy API, Durable Objects, R2 and KV',
        },
      ],
    },
    {
      heading: 'What I learned',
      paragraphs: [],
      bullets: [
        {
          title: 'How an MCP server is set up',
          description:
            'An MCP server is a set of tools Claude can call, each with a name and a typed input. The server exposes them at one URL, you add that URL in Claude as a custom connector, and you sign in once through OAuth.',
        },
        {
          title: 'Instructions are not enforcement',
          description:
            'Claude can get limits wrong, so the Worker checks the same rules again before anything is sent.',
        },
        {
          title: 'Cloudflare Workers',
          description:
            'The whole connector is one Worker. Deploying is a single command, secrets are set with Wrangler, and a personal tool stays within the free tier.',
        },
        {
          title: 'Durable Objects',
          description:
            "For state that changes, like Etsy's rotating refresh token and upload records. Each user or upload has one consistent copy. Requests can still overlap while waiting on Etsy, so the refresh is shared between them.",
        },
        {
          title: 'R2',
          description:
            'Stores the uploaded download files and listing photos. Cloudflare asks for a payment method before turning it on, even on the free tier.',
        },
        {
          title: 'KV',
          description:
            "Good for data that is read often and rarely changes, like OAuth grants, the category cache and which Etsy account owns the connector. It can serve a stale copy for a minute, so it isn't the place for tokens.",
        },
      ],
    },
  ],
  columns: [
    {
      heading: 'Where it landed',
      paragraphs: [
        "It's deployed and I keep maintaining it. All three constraints held: every listing starts as a draft, it runs on a free tier, and I only leave the chat to upload files and to review and publish on Etsy.",
      ],
    },
    {
      heading: "What I'd change next",
      items: [
        {
          title: 'Close the setup gap.',
          description:
            'The first Etsy account to sign in owns the connection, so a fresh deploy is open until I connect.',
        },
        {
          title: 'Clean up old files.',
          description:
            'Uploads stay in storage after the listing is made unless a deletion rule is added by hand.',
        },
      ],
    },
  ],
};
