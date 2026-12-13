// Single source of truth for the "Experience & Projects" section.
// Also read at build time by scripts/postbuild.mjs to generate the static
// fallback HTML, sitemap.xml and llms.txt — keep it free of imports.
//
// Entry fields:
//   title, link (url slug), thumbnail (src/assets/images/thumbs/)
//   role, company, period      -> shown on the card and the detail page
//   description                -> one-line card text
//   summary                    -> 2–3 factual sentences (detail page intro + meta description)
//   labels                     -> tech tags
//   content[0].items[]         -> { title, description (HTML), image | video, alt?, url? }

export const portfolio = [
  {
    title: "Mable",
    link: "mable",
    thumbnail: "mable.jpg",
    role: "Website Lead",
    company: "Mable",
    period: "Oct 2023 – Present",
    description:
      "Leading a team of 3 developers through the migration of four WordPress sites (1,000+ pages) to Next.js and Contentful",
    summary:
      "Website Lead at Mable, an Australian platform connecting people with disability and older Australians to independent support workers. I lead a team of 3 junior, mid-level and senior developers, set the technical direction and planning, and led the migration of four WordPress sites (1,000+ pages) to a Next.js + Contentful headless stack — delivered on time, with accessibility (WCAG) and performance built in. The team also works with AI-assisted workflows built on Claude Code skills and plugins.",
    labels: [
      "Next.js",
      "React",
      "TypeScript",
      "Contentful",
      "Headless CMS",
      "Accessibility (WCAG)",
      "Web performance",
      "SEO",
      "Storybook",
      "Jest",
      "Playwright",
      "AWS",
      "GitHub Actions",
      "CI/CD",
      "Team leadership",
      "Claude Code",
      "AI-assisted development",
      "WordPress",
    ],
    content: [
      {
        items: [
          {
            title: "Leading the migration from WordPress to a headless CMS",
            description: `
              <p><strong>As Website Lead, I manage a team of 3 junior, mid-level and senior developers: I set the technical direction, plan the roadmap with stakeholders, and run code reviews and mentoring, from onboarding and coaching our junior developer to reviewing senior work.</strong></p>
              <p>Mable runs several websites connecting people with disability and older Australians to independent support workers. They all ran on WordPress — workable, but increasingly hard to maintain and scale as the business grew.</p>
              <p>I ran the evaluation process — research, proofs of concept with Storyblok and Contentful, and stakeholder sessions — before choosing Contentful. My team then migrated four WordPress sites to <b>Next.js</b> and <b>Contentful</b>. The biggest lift was the main Mable website: 1,000+ pages, years of accumulated WordPress content, and a migration that touched several teams across the business.</p>
              <p>We designed the Contentful content model and components around the producers who update the site every day, and built custom tooling for their workflow — such as a rich text editor extended with the formatting options editors actually reach for. To build the component set quickly and consistently, we used <b>Claude Code</b> skills and plugins that encode our conventions to generate new Contentful components.</p>
              <p>The stack is hosted on <b>AWS</b>, with CI/CD through <b>GitHub Actions</b> running <b>Jest</b> and <b>Playwright</b> tests on every change. The migration landed on time and was very well received internally — teams that had been frustrated by the old setup finally had something they could work with.</p>
            `,
            image: "mable1.png",
            alt: "Contentful page editor and reusable content blocks built for Mable's websites",
          },
          {
            title: "Accessibility and performance as first-class requirements",
            description: `
              <p><strong>Many of Mable's users live with disability, so accessibility is not optional — it is part of our definition of done.</strong></p>
              <p>I drive accessibility across the websites: regular audits with <b>WAVE</b>, manual testing with screen readers and keyboard-only navigation, and automated accessibility tests in <b>Playwright</b> running in CI so regressions are caught before they ship. Components in our shared library are built and reviewed against <b>WCAG</b> guidelines.</p>
              <p>The move to Next.js was also an opportunity to improve <b>performance</b> and <b>SEO</b>: leaner pages than the plugin-heavy WordPress sites, optimised images, better Core Web Vitals and Lighthouse scores, and structured, crawlable content across 1,000+ pages.</p>
            `,
          },
          {
            title: "Signup microservice, React apps and a shared component library",
            description: `
              <p><strong>Support workers and clients use Mable's main application (built in Angular by another team). My team owns the web experiences around it.</strong></p>
              <p>To improve the signup experience, we split the flow into a standalone <b>React</b> microservice. We also built several smaller React apps for the platform — a disability quiz, and a tool to search and filter support workers using live data from the app.</p>
              <p>All of them use our shared component library, documented in <b>Storybook</b> and tested with <b>Jest</b>. During the transition, the apps were embedded in the WordPress sites as plugins — and built to slot straight into the new headless setup when the time came.</p>
              <p>Everything is deployed to <b>AWS</b> through automated <b>GitHub Actions</b> pipelines.</p>
            `,
            image: "mable2.png",
            alt: "Mable's React component library documented in Storybook, with its Jest test report",
          },
          {
            title: "AI-assisted delivery with Claude Code skills",
            description: `
              <p><strong>We've brought AI into the team's day-to-day delivery with Claude Code — as part of the workflow, not just as autocomplete.</strong></p>
              <p>During the Contentful migration, we used <b>Claude Code skills and plugins</b> that encode our conventions to create new Contentful components quickly and consistently.</p>
              <p>We also use skills to run the flow from a <b>Jira ticket</b> to delivery for simple tasks — breaking the ticket down, implementing the change and running a review pass — while developers stay in control of what ships.</p>
            `,
          },
          {
            title: "Cleaning up and stabilising the WordPress estate",
            description: `
              <p><strong>When I joined, the websites had been built by several external contractors: disorganised codebases and sites bloated with unnecessary plugins.</strong></p>
              <p>One of my first tasks was to make them maintainable: cleaning up themes, removing redundant plugins, and consolidating features into reusable custom Elementor widgets.</p>
              <p>I introduced <b>Cypress</b> testing, put the themes under version control in GitHub, and set up deployment pipelines with GitHub Actions — fewer manual steps, fewer deployment surprises, and consistent environments across the team. This groundwork made the later headless migration possible.</p>
            `,
            image: "mable3.png",
            alt: "Mable WordPress website and its GitHub Actions deployment workflows",
          },
        ],
      },
    ],
  },
  {
    title: "Side Projects",
    link: "side-projects",
    thumbnail: "side-projects.jpg",
    role: "Founder & Full-Stack Developer",
    company: "StoryToDieFor · PALerte",
    period: "2025 – Present",
    description:
      "Two full-stack products I designed, built and run solo: a murder mystery marketplace and a book-deal alert service for French readers",
    summary:
      "Outside my day job, I design, build and run two live products on my own, from database to UI: StoryToDieFor, a marketplace for murder mystery party games, and PALerte, a book-deal alert service for French readers. Both run on Next.js, Supabase, Mailtrap and Vercel, built with an AI-assisted workflow (Claude Code).",
    labels: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Stripe",
      "Mailtrap",
      "Vercel",
      "Tailwind",
      "Playwright",
      "GitHub Actions",
      "i18n",
      "SEO",
      "Web scraping",
      "AI-assisted development",
    ],
    content: [
      {
        items: [
          {
            title: "StoryToDieFor — a marketplace for murder mystery party games",
            url: "https://storytodiefor.com",
            description: `
              <p><strong>StoryToDieFor lets authors write, publish and sell their own murder mystery party scenarios — and lets hosts find the perfect story for their next game night.</strong></p>
              <p>Authors get a dashboard with a 3-step story editor and game-file uploads. Every story is versioned and reviewed by an admin before it goes live. Buyers pay through <b>Stripe Checkout</b>, download their game files and leave reviews; the platform takes a commission (with a reduced rate for its first "Founding Creators", enforced in the database) and pays authors monthly.</p>
              <p>Built with <b>Next.js</b> (App Router) and <b>TypeScript</b> on <b>Supabase</b> (Postgres, auth, storage and row-level security), with idempotent Stripe webhooks, transactional emails through <b>Mailtrap</b>, and <b>Vercel</b> hosting and cron jobs. The site is bilingual (English/French with next-intl) and built for SEO: a blog of 20+ articles, JSON-LD structured data, hreflang and a dynamic sitemap.</p>
              <p>Unit tests with Jest, end-to-end tests with <b>Playwright</b>, and CI on GitHub Actions. I use an AI-assisted workflow (Claude Code) to move fast on my own without cutting corners on tests or code quality.</p>
            `,
            image: "storytodiefor.jpg",
            alt: "StoryToDieFor home page: murder mysteries to play, write and share",
          },
          {
            title: "PALerte — book-deal alerts for French readers",
            url: "https://palerte.fr",
            description: `
              <p><strong>PALerte watches your reading wishlist and emails you when a book becomes cheaper or available in the format you want. It is built for the French market — the name plays on "PAL", the French readers' "pile à lire" (to-be-read pile).</strong></p>
              <p>Readers import their wishlist from Goodreads, Babelio, Livraddict or Booknode, then receive a single email — only when there is news — when a book drops in price as an ebook, comes out in paperback or audiobook, or gets a French translation. They can also follow authors to hear about new releases.</p>
              <p>Built with <b>Next.js</b>, <b>TypeScript</b>, <b>Supabase</b> (Postgres, row-level security, pg_cron), React Email + <b>Mailtrap</b>, and <b>Vercel</b>. Behind it is a data pipeline: daily price scans through the Apple Books API (with Google Books as a fallback), scraping of publishers' upcoming-release pages, and translation data from the French national library (BnF). Jobs run in batches with cursors and locks on GitHub Actions, triggered by pg_cron, to stay within serverless time limits and API rate limits — keeping running costs close to zero.</p>
              <p>Privacy is built in (GDPR consent before analytics, one-click unsubscribe), and the product is monetised through affiliate links. Like StoryToDieFor, it is built with an AI-assisted workflow (Claude Code).</p>
            `,
            image: "palerte.jpg",
            alt: "PALerte home page: your book wishlist, at a lower price",
          },
        ],
      },
    ],
  },
  {
    title: "CESE (NSW Department of Education)",
    link: "cese",
    thumbnail: "cese.jpg",
    role: "Senior Front-End Developer",
    company: "Miroma Project Factory — client: NSW Department of Education",
    period: "Nov 2022 – Jul 2023",
    description:
      "Rebuilt a data-heavy government Census tool for NSW schools with Vue.js and Vuetify",
    summary:
      "As a Senior Front-End Developer at Miroma Project Factory, I rebuilt the Census data tool used by schools across New South Wales for the NSW Department of Education (CESE): a Vue.js application with complex data tables, forms and interactive charts connected to multiple REST APIs.",
    labels: [
      "Vue.js",
      "Vuetify",
      "Vuex",
      "Tailwind",
      "Data visualisation",
      "REST API",
      "Axios",
      "GitHub",
    ],
    content: [
      {
        items: [
          {
            title: "Rebuilding a critical Census tool for NSW schools",
            description: `
              <p><strong>A government data tool used by schools across New South Wales.</strong></p>
              <p>For the NSW Department of Education's Centre for Education Statistics and Evaluation (CESE), we rebuilt an outdated internal tool that schools use to submit Census data about their students — attendance rates, languages studied and other key academic statistics.</p>
              <p>The application has two sides: an interface for schools to enter and manage their data, and one for administrators to review submissions and generate detailed charts and reports. It was built from the ground up in <b>Vue.js</b> (Vue 2, mandated by the client) on top of the department's own Vuetify-based component library.</p>
            `,
            image: "cese1.png",
            alt: "CESE Census tool: data entry interface for NSW schools",
          },
          {
            title: "Managing complexity with reusable components",
            description: `
              <p>Most of the information lives in data tables, input forms and interactive charts, fed by multiple API endpoints — a data-heavy, highly interconnected system.</p>
              <p>We prioritised reusability: tables, forms and charting modules were designed to be configurable and shared across the application. Tailwind CSS complemented Vuetify for styling flexibility, and <b>Vuex</b> handled state management to keep data flowing reliably.</p>
              <p>The result was an application schools and administrators could use without friction.</p>
            `,
            image: "cese2.png",
            alt: "CESE Census tool: administrator charts and reports",
          },
        ],
      },
    ],
  },
  {
    title: "Wilde",
    link: "wilde",
    thumbnail: "wilde.jpg",
    role: "Senior Front-End Developer (solo developer)",
    company: "Miroma Project Factory — client: Wilde",
    period: "Nov 2022 – Jul 2023",
    description:
      "Solo developer on a headless Shopify Hydrogen e-commerce site with custom GSAP animations",
    summary:
      "Sole developer of the e-commerce website for Wilde, a protein chips brand, built at Miroma Project Factory with Shopify Hydrogen, React and Remix. Highlights include a custom \"Build Your Box\" feature with bespoke cart logic and rich GSAP animations.",
    labels: [
      "React",
      "TypeScript",
      "Remix",
      "Shopify Hydrogen",
      "Shopify",
      "GraphQL",
      "GSAP",
      "E-commerce",
      "Sass",
    ],
    content: [
      {
        items: [
          {
            title: "A playful e-commerce experience with Shopify Hydrogen",
            description: `
              <p><strong>Wilde sells protein chips, and wanted an online store as fun as its brand.</strong></p>
              <p>As the sole developer, I built the store with Shopify's <b>Hydrogen</b> framework (headless Shopify, on <b>React</b> and <b>Remix</b>), fetching product data with <b>GraphQL</b> from the Shopify Storefront API.</p>
              <p>The highlight was a custom "Build Your Box" feature that lets shoppers mix and match products — it required a deep dive into Shopify's APIs to handle the unique cart and inventory logic.</p>
              <p>I used <b>GSAP</b> extensively for playful transitions and interactive elements. The result: a fast, visually distinctive store that matches Wilde's brand identity.</p>
            `,
            video: "wilde.mp4",
          },
        ],
      },
    ],
  },
  {
    title: "Intelematics",
    link: "intelematics",
    thumbnail: "intelematics.jpg",
    role: "Front-End Developer",
    company: "Intelematics (RACV)",
    period: "Oct 2020 – Nov 2022",
    description:
      "React, Angular and Vue apps for an RACV-owned connected-vehicle and traffic data company",
    summary:
      "Front-End Developer at Intelematics, an RACV company building connected-vehicle and traffic data products. I built a React traffic insights application from scratch with Mapbox and OpenLayers, a vehicle marketplace in Angular for RACV, and worked across Angular, Vue and WordPress projects.",
    labels: [
      "React",
      "Angular",
      "TypeScript",
      "Vue.js",
      "Mapbox",
      "OpenLayers",
      "OpenStreetMap",
      "Power BI",
      "Data visualisation",
      "REST API",
      "WordPress",
      "Sass",
    ],
    content: [
      {
        items: [
          {
            title: "Traffic insights and a vehicle marketplace",
            description: `
              <p>I built a <b>React</b> traffic insights application from the ground up. Powered by <b>Mapbox</b>, <b>OpenLayers</b> and <b>OpenStreetMap</b>, it let users explore traffic volumes on an interactive map and filter by area and time period, with data pulled from <b>Power BI</b> through custom APIs.</p>
              <p>My last project was a vehicle marketplace for RACV, similar to Carsales, built in <b>Angular</b>: it fetched vehicle data from RACV's systems and offered rich filtering to search and compare cars.</p>
            `,
            image: "intelematics2.webp",
            alt: "Intelematics traffic insights map built with React and Mapbox",
          },
          {
            title: "Work across automotive platforms",
            description: `
              <p>I also worked on an Angular troubleshooting and incident management platform that let drivers diagnose car issues and connect with support staff — improving the interface and implementing complex workflows.</p>
              <p>Alongside this, I built a <b>Vue.js</b> site to strict design guidelines and maintained the company's <b>WordPress</b> website, from custom plugins to performance and SEO improvements.</p>
            `,
            image: "intelematics1.png",
            alt: "Intelematics incident management platform handling an automatic crash notification",
          },
        ],
      },
    ],
  },
  {
    title: "Virgin Australia & British Paints",
    link: "web-apps",
    thumbnail: "web-apps.jpg",
    role: "Front-End Developer (contractor)",
    company: "DDB Australia",
    period: "2019 – 2020",
    description:
      "Interactive Vue.js campaign apps for Virgin Australia and British Paints at DDB",
    summary:
      "As a contractor at the digital agency DDB, I built two interactive Vue.js web apps for consumer brands: a colour-finder journey for British Paints and an accent analyser for Virgin Australia.",
    labels: ["Vue.js", "GSAP", "Tailwind", "Animation", "UX/UI", "Digital agency"],
    content: [
      {
        items: [
          {
            title: "Interactive campaign apps at DDB",
            description: `
              <p><strong>British Paints — Find Your Perfect Colour</strong></p>
              <p>A <b>Vue.js</b> app guiding users through a personalised journey to find the right colour for their painting project, ending on an interactive palette they could zoom into to explore recommended colours. Each colour linked to paint references available in store, so users could act on their choice offline.</p>
              <p><strong>Virgin Australia — Accent Analyser</strong></p>
              <p>A fun campaign app that analysed the user's accent to tell whether it leaned Aussie or Kiwi. Through animated screens, users recorded their voice and sent it to an external analysis service; the results showed a percentage breakdown and led to promotional offers based on the result.</p>
            `,
            image: "webapp.png",
            alt: "British Paints colour finder and Virgin Australia accent analyser web apps",
          },
        ],
      },
    ],
  },
  {
    title: "Australia Post",
    link: "australia-post",
    thumbnail: "auspost.jpg",
    role: "Front-End Developer (contractor)",
    company: "Australia Post",
    period: "2019 – 2020",
    description:
      "Animated campaign microsite for Australia Post's Great Aussie Coin Hunt, built with GSAP for AEM",
    summary:
      "As a contractor for Australia Post, I built the animation-heavy microsite for The Great Aussie Coin Hunt campaign in vanilla JavaScript and GSAP, split into modules for Adobe Experience Manager (AEM).",
    labels: ["JavaScript", "jQuery", "HTML", "Sass", "GSAP", "Adobe Experience Manager"],
    content: [
      {
        items: [
          {
            title: "A campaign microsite for The Great Aussie Coin Hunt",
            description: `
              <p><strong>The Great Aussie Coin Hunt celebrated Australian culture with a series of special coins, each representing an iconic Australian theme.</strong></p>
              <p>I developed the campaign microsite in <b>vanilla JavaScript</b> and <b>jQuery</b>, as required by the client. It had to be split into small modules to integrate into their <b>Adobe Experience Manager (AEM)</b> platform.</p>
              <p>The site was heavy on animation, built with <b>GSAP</b> for smooth, engaging transitions — a fun blend of technical constraints and creative problem-solving that matched the campaign's energy.</p>
            `,
            video: "auspost.mp4",
          },
        ],
      },
    ],
  },
  {
    title: "Earlier Experience",
    link: "others",
    thumbnail: "others.jpg",
    role: "Front-End Developer & Digital Designer",
    company: "Blackmagic Design, Nintex, agencies in Australia, the UK and India",
    period: "2012 – 2020",
    description:
      "Blackmagic Design, Nintex and agency work in Melbourne, London and New Delhi",
    summary:
      "Before 2020: front-end developer at Blackmagic Design prototyping DaVinci Resolve interfaces (2016–2019), contractor for Nintex, AKQA, MYOB, Myer and others, and web developer and designer roles in Melbourne, London and New Delhi — the foundation of my eye for design.",
    labels: [
      "React",
      "Redux",
      "Angular",
      "AngularJS",
      "TypeScript",
      "Data visualisation",
      "Prototyping",
      "UX/UI",
      "HTML emails",
      "WordPress",
      "Sass",
    ],
    content: [
      {
        items: [
          {
            title: "Blackmagic Design — prototyping video editing interfaces (2016–2019)",
            description: `
              <p>At <b>Blackmagic Design</b>, I built interactive prototypes to test new interfaces for camera software and <b>DaVinci Resolve</b>, their industry-leading video editing software, exploring new workflows and UI patterns for professional filmmakers. I worked in <b>AngularJS</b>, then moved to <b>React</b> and <b>Redux</b>.</p>
            `,
            image: "bmd.jpg",
            alt: "Blackmagic Design DaVinci Resolve interface prototype",
          },
          {
            title: "Nintex — analytics dashboard (contract)",
            description: `
              <p>Contracting for <b>Nintex</b>, I worked on an analytics product visualising user activity across their suite of apps, built with <b>Angular</b>, <b>TypeScript</b>, React, Recharts and Storybook: charts and data-driven components with rich filtering, helping customers turn usage data into insights.</p>
              <p>As a contractor between 2019 and 2020 I also worked with AKQA, MYOB, Myer (through Clemenger BBDO) and Traffic on web apps, WordPress sites, animated banners and HTML emails.</p>
            `,
            image: "nintex.webp",
            alt: "Nintex analytics dashboard with charts and filters",
          },
          {
            title: "Early career — web development and design (2012–2016)",
            description: `
              <p>I started out at the crossroads of development and design: landing pages, HTML emails, animated banners, WordPress sites and web design for clients such as The University of Melbourne, Net-a-Porter and Cartoon Network, in Melbourne and London — and before that as IT manager at the CSH, a French research centre attached to the French Embassy in New Delhi, where I also redesigned the website.</p>
              <p>That design background gives me a keen eye for detail and makes it easy to work hand in hand with designers and protect design integrity in production.</p>
            `,
            image: "melbourneuni.webp",
            alt: "Landing page designed and built for The University of Melbourne",
          },
        ],
      },
    ],
  },
];
