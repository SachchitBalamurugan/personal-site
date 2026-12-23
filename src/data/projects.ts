import { transferSteps } from './transferSteps'

/** Painted backdrop behind a featured project in the showcase. */
export type Scene = 'noon' | 'lilac' | 'gold' | 'dusk' | 'grove' | 'dawn'

export interface Fact {
  /** Short text in the round badge. Two or three characters read best. */
  badge: string
  title: string
  sub: string
}

/** A region of the screenshot the showcase points at. Fractions of the image (0 to 1). */
export interface Spot {
  label: string
  x: number
  y: number
  w: number
  h: number
}

export type Shot =
  | { kind: 'image'; src: string; alt: string; width: number; height: number; bg: string; spots: [Spot, Spot, Spot] }
  /** Drawn in HTML instead of a screenshot; the mock marks its own spots. */
  | { kind: 'fschool'; spots: [string, string, string] }
  | { kind: 'transfer' }

/** A local demo video, or a YouTube embed when there is no local file. */
export type Video =
  | { kind: 'file'; src: string; poster: string; caption?: string }
  | { kind: 'youtube'; id: string; caption?: string }

export interface Featured {
  id: string
  name: string
  video?: Video
  /** One line shown as the panel's "live context". */
  tagline: string
  /** A sentence or two under the tagline. */
  blurb: string
  role: string
  year: number
  event?: string
  facts: [Fact, Fact]
  /** The highlighted bottom row of the panel, usually where to try it. */
  cta: { title: string; sub: string; href: string; badge: string; icon: string }
  note: { title: string; body: string }
  repo?: string
  live?: string
  /** Label in the fake window's title bar. */
  label: string
  shot: Shot
  scene: Scene
}

/** Highlight labels for the scroll-driven showcase. */
export function spotLabels(f: Featured, transferIndex = 0) {
  if (f.shot.kind === 'transfer') return transferSteps[transferIndex].callouts.map(spot => spot.label)
  return f.shot.kind === 'image' ? f.shot.spots.map(s => s.label) : f.shot.spots
}

export interface Project {
  id: string
  name: string
  tagline: string
  description: string
  year: number
  event?: string
  tech: string[]
  live?: string
  /** Button text for `live` when it isn't a site. */
  liveLabel?: string
  repo?: string
  /** Repo exists but is private: show a badge instead of a link. */
  privateRepo?: boolean
  /** Demo video in public/demos: H.264 mp4 plus a poster frame. */
  video?: Video
  /** Which little mock UI the card draws. */
  mini: 'dish' | 'dogs' | 'baton' | 'tanuki' | 'shorts' | 'orbit' | 'jungle' | 'guidewire' | 'chela' | 'brainrot'
  tint: 'lilac' | 'sky' | 'mint' | 'peach' | 'periwinkle'
}

const gh = (name: string) => `https://github.com/SachchitBalamurugan/${name}`

export const featured: Featured[] = [
  {
    id: 'saytap',
    name: 'SayTap',
    tagline: 'Talk to your Windows PC and it types, or does the job for you',
    blurb:
      'Hold Ctrl+Space and what you say is cleaned up and typed at your cursor. Hold Ctrl+Caps Lock and it’s an instruction: open an app, prompt Claude Code, draft an email. A crew of fruit-shaped bots handles the longer jobs.',
    role: 'Creator',
    year: 2026,
    facts: [
      { badge: '2', title: 'Two hotkeys', sub: 'One only ever types. The other one takes actions.' },
      { badge: '✓', title: 'Asks before risky steps', sub: 'Press Enter to approve or Esc to decline' },
    ],
    cta: { title: 'Get SayTap for Windows', sub: 'saytap.vercel.app', href: 'https://saytap.vercel.app', badge: 'live', icon: 'S' },
    note: {
      title: 'Meet the fruit crew',
      body: 'Chief hands out the work, Scout does the research, Clerk writes, and Runner runs commands once you approve them. Gmail, Calendar and Tasks connect in one tap.',
    },
    video: { kind: 'file', src: '/demos/saytap.mp4', poster: '/demos/saytap.jpg', caption: 'The SayTap trailer, 35 seconds.' },
    live: 'https://saytap.vercel.app',
    label: 'SayTap · Runner',
    shot: {
      kind: 'image',
      src: '/work/saytap.webp',
      alt: 'SayTap’s Runner bot, a strawberry, asking to approve or deny a command',
      width: 1600,
      height: 900,
      bg: '#161a1b',
      spots: [
        { label: 'The bot that needs you', x: 0.425, y: 0.14, w: 0.45, h: 0.2 },
        { label: 'The exact command', x: 0.425, y: 0.45, w: 0.45, h: 0.24 },
        { label: 'You decide', x: 0.425, y: 0.7, w: 0.45, h: 0.135 },
      ],
    },
    scene: 'grove',
  },
  {
    id: 'fschoolai',
    name: 'FschoolAI',
    tagline: 'An AI tutor that learns from your own course materials',
    blurb:
      'It plugs into Canvas and other school LMS platforms and teaches from each student’s own slides, readings and assignments. If a student still fails, a grade guarantee refunds up to $2,000.',
    role: 'Co-founder & CTO',
    year: 2026,
    facts: [
      { badge: '600', title: '600+ beta testers', sub: 'Across 90+ schools. Kortex, our last product, hit 130K+ users.' },
      { badge: '5M', title: '5M+ social views', sub: 'In our first 30 days. We interviewed with PearX and Y Combinator.' },
    ],
    cta: { title: 'Try it', sub: 'fschoolai.com', href: 'https://fschoolai.com', badge: 'live', icon: 'F' },
    note: {
      title: 'I built the whole stack',
      body: 'React app, serverless API, a Postgres RAG pipeline, a voice tutor, study rooms with an AI whiteboard, and the Chrome extension.',
    },
    live: 'https://fschoolai.com',
    label: 'fschoolai.com',
    shot: { kind: 'fschool', spots: ['Your own lecture slides', 'Cited answer', 'Grade guarantee'] },
    scene: 'lilac',
  },
  {
    id: 'actorrelay',
    name: 'ActorRelay',
    tagline: 'Factory equipment that negotiates before a plant changes',
    blurb:
      'Every pump, tank and valve in two simulated chemical plants gets its own AI agent with memory. Ask for more throughput and the agents predict the effect, vote with evidence, and counter with a safer target.',
    role: 'Team project',
    year: 2026,
    event: 'Haunted Hacks at Y Combinator',
    facts: [
      { badge: '1st', title: 'Won Haunted Hacks', sub: 'At Y Combinator, October 31, 2026' },
      { badge: '5s', title: 'The operator has a veto', sub: 'Five seconds to stop a change before it runs' },
    ],
    cta: { title: 'Read the code', sub: 'github.com/mrkrishna14/Factoryio', href: 'https://github.com/mrkrishna14/Factoryio', badge: 'open', icon: '△' },
    note: {
      title: 'Simulated plants only',
      body: '10 equipment agents and 13 durable actors on a physics-based Python simulator, with a Three.js view of the factory. It doesn’t control real equipment.',
    },
    repo: 'https://github.com/mrkrishna14/Factoryio',
    label: 'ActorRelay · Plant A (demo data)',
    shot: {
      kind: 'image',
      src: '/work/actorrelay.webp',
      alt: 'ActorRelay’s 3D plant beside a conversation where the outlet valve rejects a change and the feed pump offers a safer one',
      width: 1654,
      height: 972,
      bg: '#f7f7f7',
      spots: [
        { label: 'You ask for 85%', x: 0.838, y: 0.152, w: 0.132, h: 0.078 },
        { label: 'The valve says no', x: 0.738, y: 0.348, w: 0.254, h: 0.195 },
        { label: 'The pump offers 65%', x: 0.738, y: 0.662, w: 0.254, h: 0.108 },
      ],
    },
    scene: 'gold',
  },
  {
    id: 'gravity-memory',
    name: 'Gravity Memory',
    tagline: 'Long-term memory for AI agents, with answers you can trace',
    blurb: 'Agents carry context across sessions, recall corrected facts, and show the source behind an answer. Developers can replay what an earlier run knew.',
    role: 'Creator',
    year: 2026,
    facts: [
      { badge: '↗', title: 'Memory across runs', sub: 'Correct facts and hand context to the next agent' },
      { badge: '⌁', title: 'Sources & replay', sub: 'Inspect evidence and compare an old answer with the current one' },
    ],
    cta: { title: 'Explore the code', sub: 'Open source on GitHub', href: gh('gravity-memory'), badge: 'code', icon: 'G' },
    note: { title: 'Built for agents', body: 'A local-first memory system with an agent console, MCP, Python and TypeScript clients, and optional local models.' },
    repo: gh('gravity-memory'),
    label: 'Gravity Memory / Console',
    shot: {
      kind: 'image', src: '/work/gravity/overview.webp', alt: 'Gravity Memory console overview showing agent activity and memory', width: 1440, height: 960, bg: '#101113',
      spots: [
        { label: 'Agent runs', x: 0.18, y: 0.18, w: 0.3, h: 0.17 },
        { label: 'Memory activity', x: 0.49, y: 0.18, w: 0.3, h: 0.17 },
        { label: 'Recent activity', x: 0.18, y: 0.45, w: 0.68, h: 0.25 },
      ],
    },
    scene: 'dusk',
  },
  {
    id: 'cadswarm',
    name: 'CADSwarm',
    tagline: 'A team’s AI agents building one live CAD model together',
    blurb:
      'You describe a part, like an enclosure for a Raspberry Pi. A lead agent splits it into tasks, and Claude Code, Codex or OpenCode agents build the parts live while people watch and steer from FreeCAD or a phone. No CAD experience needed.',
    role: 'Cal Hacks 13.0',
    year: 2026,
    event: 'Cal Hacks 13.0',
    facts: [
      { badge: 'DB', title: 'SpacetimeDB enforces the rules', sub: 'Change a part you don’t hold and it’s refused and rolled back' },
      { badge: '✓', title: 'A reviewer agent', sub: 'Checks fit and printability before the STL is exported' },
    ],
    cta: { title: 'Get it free', sub: 'cadswarm.design', href: 'https://www.cadswarm.design/', badge: 'live', icon: '⬡' },
    note: {
      title: 'Built at Cal Hacks 13.0',
      body: 'Free and open source. Shared sizes, crash takeover, and a lead agent that plans the build.',
    },
    video: { kind: 'youtube', id: 'E3yfQqsgq7Y', caption: 'Our Cal Hacks demo video.' },
    live: 'https://www.cadswarm.design/',
    repo: 'https://github.com/CADSwarm/cadswarm',
    label: 'CADSwarm · ESP32 case',
    shot: {
      kind: 'image',
      src: '/work/cadswarm.webp',
      alt: 'CADSwarm: two AI workers building an ESP32 case while the chat shows 3 of 5 parts done',
      width: 1600,
      height: 1000,
      bg: '#0a0a0a',
      spots: [
        { label: 'Two agents building', x: 0.135, y: 0.33, w: 0.205, h: 0.072 },
        { label: '3 of 5 parts done', x: 0.663, y: 0.155, w: 0.27, h: 0.19 },
        { label: '@team plans the build', x: 0.663, y: 0.918, w: 0.312, h: 0.048 },
      ],
    },
    scene: 'noon',
  },
  {
    id: 'eclipse',
    name: 'Eclipse',
    tagline: 'Train any robot with a simulated biological neural network',
    blurb:
      'Import a robot (MJCF, URDF or a zip of meshes), train a culture of 1,024 Izhikevich neurons to control it, then export a protocol a lab could run on living neurons.',
    role: 'Builder',
    year: 2026,
    event: 'DNAForge × MTC Berkeley',
    facts: [
      { badge: '1st', title: 'Won DNAForge × MTC Berkeley', sub: 'The AI × Biology hackathon' },
      { badge: '.73', title: 'One rule learned by itself', sub: 'Paired stimulation: AUC 0.73 vs 0.49 with learning off, 50 seeds' },
    ],
    cta: {
      title: 'See the site',
      sub: 'eclipse-blush-phi.vercel.app',
      href: 'https://eclipse-blush-phi.vercel.app',
      badge: 'live',
      icon: '◐',
    },
    note: {
      title: 'No living neurons yet',
      body: 'Every culture here is simulated, and the README says so. The surgical arm still can’t reach its targets reliably.',
    },
    live: 'https://eclipse-blush-phi.vercel.app',
    repo: gh('Eclipse-Open-World-Simulation-Playground-for-Biological-Neural-Networks'),
    label: 'Eclipse · Fleet',
    shot: {
      kind: 'image',
      src: '/work/eclipse.webp',
      alt: 'Eclipse studio training four simulated BNN cultures on four VMs at once',
      width: 1600,
      height: 812,
      bg: '#0b0b0c',
      spots: [
        { label: '4 VMs in parallel', x: 0.1875, y: 0.1795, w: 0.581, h: 0.058 },
        { label: 'Live error per culture', x: 0.192, y: 0.269, w: 0.283, h: 0.247 },
        { label: 'Electrode spikes, 8×8', x: 0.35, y: 0.815, w: 0.128, h: 0.18 },
      ],
    },
    scene: 'dusk',
  },
  {
    id: 'northstar',
    name: 'Northstar',
    tagline: 'An AI assistant for students with ADHD that runs your week for you',
    blurb:
      'It reads your Gmail and Google Calendar, works inside your own logged-in Chrome, finds internships and fills out the applications. Nothing gets sent, submitted or booked without your OK.',
    role: 'Built with Brian Huang and Cesar Cruz',
    year: 2026,
    event: 'SCET hackathon',
    facts: [
      { badge: 'AM', title: 'Comes to you first', sub: 'A morning briefing and one Next Thing to do' },
      { badge: '↩', title: 'Follows up for you', sub: 'Drafts the reply you forgot, then asks before sending' },
    ],
    cta: { title: 'Read the code', sub: 'github.com/SachchitBalamurugan/northstar', href: gh('northstar'), badge: 'open', icon: '✦' },
    note: {
      title: 'Built in 5 hours at the SCET hackathon',
      body: 'Then I kept going and added what I actually wanted. I run my own week on it now.',
    },
    repo: gh('northstar'),
    label: 'Northstar · Inbox',
    shot: {
      kind: 'image',
      src: '/work/northstar.webp',
      alt: 'Northstar replying to an email for you, with its checklist on the right (demo data)',
      width: 1600,
      height: 900,
      bg: '#0d1514',
      spots: [
        { label: 'Inbox sorted for you', x: 0.198, y: 0.235, w: 0.24, h: 0.036 },
        { label: 'Reply in your voice', x: 0.198, y: 0.301, w: 0.482, h: 0.478 },
        { label: 'Your own Chrome', x: 0.053, y: 0.786, w: 0.102, h: 0.035 },
      ],
    },
    scene: 'grove',
  },
  {
    id: 'agent-transfer',
    name: 'Agent Transfer',
    tagline: 'Take your coding setup from Claude Code to Codex, or back again',
    blurb:
      'Install Agent Transfer in Codex, ask it to preview your Claude skills, then approve the transfer. In a new Codex session you can call a transferred skill such as $release-notes on your last commit.',
    role: 'Builder',
    year: 2026,
    facts: [
      { badge: '↔', title: 'Translate project instructions', sub: 'CLAUDE.md ↔ AGENTS.md' },
      { badge: '↩', title: 'Undo an import', sub: 'Keep edits made after the transfer' },
    ],
    cta: { title: 'Install Agent Transfer', sub: 'Setup and examples on GitHub', href: gh('agent-transfer') + '#install', badge: 'open', icon: '↔' },
    note: {
      title: 'The supporting files come along',
      body: 'Each compatible skill brings its scripts and templates with it. Open a fresh session in the destination agent to use it.',
    },
    repo: gh('agent-transfer'),
    label: 'Agent Transfer · Terminal demo',
    shot: { kind: 'transfer' },
    scene: 'dawn',
  },
]

/** Newest public repos, for the GitHub card. */
export const recentRepos = [
  { name: 'virtualdish-opu', lang: 'Python' },
  { name: 'Baton', lang: 'TypeScript' },
  { name: 'gravity-memory', lang: 'Python' },
  { name: 'animate-short-form', lang: 'JavaScript' },
  { name: 'agent-transfer', lang: 'JavaScript' },
]

export const projects: Project[] = [
  {
    id: 'virtualdish',
    name: 'VirtualDish',
    tagline: 'A simulated dish of fruit fly neurons, wired like the real brain',
    description:
      'It simulates the fly’s learning center with 6,479 neurons and 83,642 connections from the FlyWire connectome. You stimulate and record through a virtual 64-electrode grid, and synapses only change through biological rules like dopamine-gated plasticity. Training changed the synapses in 10 of 10 seeds, but it hasn’t made the network better at a task yet. The failed tests are in the repo too.',
    year: 2026,
    tech: ['Python', 'Spiking networks', 'FlyWire', 'Neuroscience'],
    repo: gh('virtualdish-opu'),
    mini: 'dish',
    tint: 'lilac',
  },
  {
    id: 'fly-dogs',
    name: 'Fly-eyed robot dogs',
    tagline: 'Two robot dogs that search a burning building for firefighters',
    description:
      'The fly’s real eye circuitry is mapped onto the robots’ cameras so they can read depth and color. The dogs map the building in 3D on their own, find the shortest routes, and sync through one central memory. I built the validation loop: fly neurons on an electrode grid, trained with electrical stimulation and dopamine synapses.',
    year: 2026,
    event: '3rd, Fly Brain & Tiny Machines',
    tech: ['Robotics', 'Computer vision', '3D mapping', 'Connectomics'],
    mini: 'dogs',
    tint: 'peach',
  },
  {
    id: 'baton',
    name: 'Baton',
    tagline: 'Claude Code and Codex side by side, with one shared memory',
    description:
      'A Windows terminal app that runs up to four coding agents in one tab. When one hits its usage limit, Baton writes a handoff brief and opens the other agent on it in the same folder. It finds every session already on your computer and resumes any of them in a click.',
    year: 2026,
    tech: ['Electron', 'TypeScript', 'xterm.js', 'MCP'],
    repo: gh('Baton'),
    mini: 'baton',
    tint: 'periwinkle',
  },
  {
    id: 'tanuki',
    name: 'Tanuki Buddy',
    tagline: 'A desktop tanuki that holds up a sign for your AI coding sessions',
    description:
      'It sits in the corner of your Windows desktop and shows what Claude Code and Codex are doing: working, waiting on you, done, or napping. If several sessions are open, the most urgent one wins. The tanuki is built from primitives in code, with a watercolor shader and ink outlines.',
    year: 2026,
    tech: ['JavaScript', 'Three.js', 'WebAudio'],
    live: 'https://github.com/SachchitBalamurugan/tanuki-buddy/releases/latest',
    liveLabel: 'Download',
    repo: gh('tanuki-buddy'),
    mini: 'tanuki',
    tint: 'mint',
  },
  {
    id: 'animate-short-form',
    name: 'Animate Short Form',
    tagline: 'A skill that teaches coding agents to make animated shorts',
    description:
      'Give Claude Code or Codex a reference clip, an idea and a voiceover. The skill walks it through writing the hook, staging the scene in Three.js and timing captions to the recording. It comes with an editable train station scene to start from.',
    year: 2026,
    tech: ['Agent skills', 'Three.js', 'Video'],
    repo: gh('animate-short-form'),
    mini: 'shorts',
    tint: 'sky',
  },
  {
    id: 'orbit',
    name: 'Orbit',
    tagline: 'A silent live teleprompter that tells sales reps what to say next',
    description:
      "Orbit listens to the customer's side of a call. It streams 16 kHz audio over WebSockets to a FastAPI backend that talks to Gemini Live, and puts the exact next line on screen while the call is happening. A rule-based stage tracker walks through the company's own call script. Rolling analytics track mood, objections, buying signals and close probability, and an LLM judge grades suggestions against about 30 cold-call scenarios.",
    year: 2026,
    tech: ['FastAPI', 'WebSockets', 'Gemini Live', 'Stripe'],
    live: 'https://orbit-ai-kappa.vercel.app',
    privateRepo: true,
    video: {
      kind: 'file',
      src: '/demos/orbit.mp4',
      poster: '/demos/orbit.jpg',
      caption:
        "A call on Orbit's teleprompter: the opening line fills in before dialing, the stage rail follows the call, and the roadmap's objection answer appears when the buyer asks about price.",
    },
    mini: 'orbit',
    tint: 'periwinkle',
  },
  {
    id: 'jungle-run',
    name: 'Jungle Run IRL',
    tagline: 'An endless runner you play with your whole body',
    description:
      'A Three.js temple runner. A Python tracker uses OpenCV and MediaPipe Pose to build a 33-joint armature from your webcam. You step left or right to change lanes, jump to clear logs, and crouch to slide. The explorer on screen copies your pose live over a WebSocket.',
    year: 2026,
    tech: ['Three.js', 'OpenCV', 'MediaPipe', 'WebSockets'],
    live: 'https://jungle-run-irl.vercel.app',
    repo: gh('Jungle-Run-IRL'),
    mini: 'jungle',
    tint: 'mint',
  },
  {
    id: 'guidewire',
    name: 'Guidewire',
    tagline: 'An offline AI tour co-pilot for small tourism operators',
    description:
      'Built for places where the internet is weak or missing. You download it once, and after that it runs entirely on your own computer. It does live translation between a guide and their guests and suggests what to say next, with no cloud at all. You double-click start.bat and it sets up Python and about 1.5 GB of models by itself.',
    year: 2026,
    event: 'Hack-Nation × World Bank Youth Summit',
    tech: ['Python', 'Local LLMs', 'Speech', 'Offline-first'],
    repo: gh('guidewire-ai'),
    mini: 'guidewire',
    tint: 'sky',
  },
  {
    id: 'chela',
    name: 'Chela',
    tagline: "An offline voice for people whose speech strangers can't understand",
    description:
      'A communication aid for people after a stroke, with cerebral palsy, or who can only move their eyes. Speech recognition runs entirely on the phone (MFCC + DTW fused with Whisper-tiny on ONNX). For eyes-only users, the webcam detects blinks, and short and long blinks become Morse code. It has a one-tap SOS button and works with no account and no internet.',
    year: 2026,
    event: 'Hack-Nation',
    tech: ['TypeScript', 'ONNX', 'Whisper', 'MediaPipe'],
    privateRepo: true,
    video: {
      kind: 'file',
      src: '/demos/chela.mp4',
      poster: '/demos/chela.jpg',
      caption:
        "My real webcam take, run through Chela's own blink detector and Morse decoder. Natural blinks are ignored, H E L P is typed, and SEND speaks it.",
    },
    mini: 'chela',
    tint: 'peach',
  },
  {
    id: 'brainrot',
    name: 'Brainrot Lang',
    tagline: 'A real programming language with unhinged syntax',
    description:
      'A real interpreter written in Python with no dependencies. It has variables, math, strings, conditionals and loops, but the keywords are brainrot: `rizz x be 0`, `grind (x < 10) { yap x }`, `sus … ratio …`. It comes with a REPL and installs as the `rotlang` command.',
    year: 2026,
    tech: ['Python', 'Interpreters', 'REPL'],
    repo: gh('brainrot-programming-language'),
    mini: 'brainrot',
    tint: 'lilac',
  },
]
