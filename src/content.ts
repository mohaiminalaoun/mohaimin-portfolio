export const siteContent = {
  name: 'Mohaimin Al Aoun',
  role: 'UI-first senior full-stack engineer',
  intro:
    'UI first. I start with what someone needs to see, understand, and do next, then follow the problem through APIs, data, deployment, and AI.',
  now: 'Current tabs: instructor websites, SAT answer explanations, and AI systems built to be useful and reviewable.',
  about: [
    'I started in frontend and kept moving closer to the product. I like being able to follow a problem from what someone needs, through the system behind it, to the moment the finished thing makes sense to use.',
    'Before my own products, I worked on customer feedback and NLP tools at Clarabridge, later acquired by Qualtrics. That work made me curious about the gap between a technically impressive system and one that actually helps someone get their job done.',
    'Outside work: Brazilian Jiu-Jitsu, Fantasy Premier League, and an unreasonable number of tabs about Sergio Ramos.'
  ],
  ai: {
    intro: 'Agents make me faster. I still review the work, check the decisions, and own what ships.',
    practices: [
      {
        title: 'Put AI to work on a real task',
        body: 'I built a Claude-powered service that turns dashboard migrations into per-widget plans, cutting rebuild time from about 30 minutes to 5.'
      },
      {
        title: 'Give the model a useful shape',
        body: 'Forced structured output makes each plan usable by the rest of the pipeline. Server-sent events stream progress back to the UI.'
      },
      {
        title: 'Build the service around it',
        body: 'Node/Express, a Python FastAPI proxy, and HMAC JWT auth connect the model to the corporate gateway. I also use coding agents in my own projects and review what ships.'
      }
    ]
  },
  projects: [
    {
      number: '01',
      name: 'NovaGrapple',
      kind: 'Product · Full stack',
      description:
        'A platform for Brazilian Jiu-Jitsu instructors to publish a page of their own and receive private-lesson inquiries.',
      detail:
        'The React/Rsbuild site builder includes a split-screen live preview, five themes, scheduling, booking, and instructor dashboards. Profile autofill uses Claude Haiku with Zod-derived schemas, server-side validation, and a field allowlist to avoid unintended overwrites. A curated, blindly labeled eval set tracks precision, recall, and invented details.',
      stack: 'React · Rsbuild · Express · Prisma · Postgres · MongoDB · Firebase',
      href: 'https://www.novagrapple.com',
      linkLabel: 'Open the live NovaGrapple site',
      repoHref: undefined
    },
    {
      number: '02',
      name: 'AgentMatch',
      kind: 'AI systems · Hackathon project',
      description:
        'Personal agents find complementary teammates, negotiate project ideas, and form groups while revealing profile details in stages.',
      detail:
        'Built for the Meta Global AI Hackathon. A deterministic outbound gate enforces staged disclosure, while deferred acceptance settles competing team offers. In one pilot, 18 participants (4 real and 14 cast) formed 7 confirmed teams; non-teammate profile fields shared were 84% lower than broadcast, excluding names. A separate synthetic benchmark showed 88% lower disclosure.',
      stack: 'TypeScript · Multi-agent systems · Privacy · Evaluation',
      href: 'https://youtu.be/d3HOS9euXQo',
      linkLabel: 'Watch the demo',
      repoHref: 'https://github.com/mohaiminalaoun/AgentMatch'
    },
    {
      number: '03',
      name: 'ScoreBetter',
      kind: 'Product · Learning tools',
      description:
        'SAT Reading and Writing practice where students commit to an answer, keep a choice as “Maybe,” or eliminate it.',
      detail:
        'It teaches the thinking, not just right or wrong. After answering, students can see why a wrong choice is tempting, where it goes off track, and what makes the right answer fit.',
      stack: 'React · NestJS · TypeScript',
      href: 'https://scorebetter.vercel.app/',
      linkLabel: 'Try ScoreBetter live',
      repoHref: 'https://github.com/mohaiminalaoun/scorebetter'
    },
    {
      number: '04',
      name: 'Qualtrics',
      kind: 'AI tooling · BFF · UI platform',
      description:
        'Dashboard migration, from about 30 minutes to 5. A Claude-powered service drafts per-widget plans so teams can review a migration before it reaches the dashboard.',
      detail:
        'Claude returned structured per-widget plans; server-sent events streamed progress to the UI. The migration won one of five Innovation Month awards, selected from 160 projects. I also built a resilient Node/Express BFF for 5+ APIs, and architected Interaction Viewer, a multi-dataset, multi-host product replacing a legacy Clarabridge tool, using React, TypeScript, and Module Federation 2 across three federated entry points. I built reusable NPM packages, CLI tools, and design system components adopted by 10+ teams, reducing UI development time by about 30%, and led design system unification across six enterprise products.',
      stack: 'Node · Express · React · TypeScript · SSE · FastAPI · Kubernetes',
      href: undefined,
      linkLabel: undefined,
      repoHref: undefined
    }
  ],
  tinkering: [
    { name: 'plastic-search', note: 'An inverted index, built by hand.' },
    { name: 'micrograd in TypeScript', note: 'Backpropagation without a framework hiding the steps.' },
    { name: 'NVIDIA earnings RAG', note: 'A learning project comparing hybrid search and reranking over four earnings releases.' }
  ],
  experience: [
    {
      place: 'Independent projects',
      dates: 'Sep 2026 to present',
      note: 'Building NovaGrapple and AgentMatch, and exploring applied AI through profile autofill and a retrieval-augmented generation learning project.'
    },
    {
      place: 'Qualtrics · Full-Stack Software Engineer II',
      dates: 'Nov 2021 to Aug 2026',
      note: 'Architected Interaction Viewer, a multi-dataset, multi-host analytics product that replaced a legacy Clarabridge tool. Built a resilient BFF for 5+ APIs with 98% test coverage and an AI migration tool that cut rebuilds from ~30 minutes to ~5, winning one of five Innovation Month awards from 160 projects. Built design system packages and tools adopted by 10+ teams, reducing UI development time by about 30%, and led unification across six enterprise products.'
    },
    {
      place: 'Clarabridge',
      dates: 'Mar 2020 to Oct 2021',
      note: 'Built NLP and audio analysis tools and helped move a large AngularJS application to Angular.'
    },
    {
      place: 'MicroStrategy',
      dates: 'Jun 2017 to Mar 2020',
      note: 'Built React/Redux/TypeScript data visualization features for an enterprise BI product; a rendering framework I developed reduced dashboard load times by 40%.'
    },
    {
      place: 'Digital Reasoning',
      dates: 'May to Aug 2016',
      note: 'Built a full-stack image annotation platform used to create training data for object detection models.'
    }
  ],
  lookingFor: {
    role: {
      title: 'A role close to the product',
      body: 'Senior full-stack work where the interface, APIs, and data model are shaped together, with room to stay close to the people using what we build.'
    },
    collaboration: {
      title: 'A real problem and someone to chase it with',
      body: 'I’d like to meet designers, engineers, or operators with a sharp problem and an early product idea worth exploring together.'
    }
  },
  contact: {
    email: 'mohaiminx@gmail.com',
    github: 'https://github.com/mohaiminalaoun',
    linkedin: 'https://linkedin.com/in/mohaiminalaoun'
  }
} as const;

// Kept for future copy exploration, not displayed.
export const alternateHeroCopy =
  'Founding-style engineer. I take products from blank repo to real users, and I build them with AI from day one.';
