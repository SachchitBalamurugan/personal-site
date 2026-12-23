import { useState, type CSSProperties } from 'react'
import { projects, recentRepos, type Project } from '../data/projects'
import { profile } from '../data/profile'
import { ExtLink, SectionHead, Wave } from '../components/ui'
import { VideoModal } from '../components/VideoModal'

/** Spike strength per electrode in the VirtualDish drawing. */
const DISH = Array.from({ length: 64 }, (_, k) => {
  const d = Math.hypot((k % 8) - 5, Math.floor(k / 8) - 2.5)
  return Math.max(0.1, 1 - d / 4.5)
})

function Mini({ kind }: { kind: Project['mini'] }) {
  switch (kind) {
    case 'dish':
      return (
        <div className="mini mini-dish">
          <p className="mini-label">64 electrodes · live spikes</p>
          <div className="dish-grid" aria-hidden="true">
            {DISH.map((v, k) => (
              <i key={k} style={{ '--v': v } as CSSProperties} />
            ))}
          </div>
        </div>
      )
    case 'dogs':
      return (
        <div className="mini mini-dogs">
          <svg viewBox="0 0 280 130" aria-hidden="true">
            <path className="wall" d="M4 4H276V126H4ZM96 4V48M96 78V126M186 4V34M186 64V126M96 78H136" />
            <path className="route" d="M30 104V62H140V48H232V88" />
            <path className="route route-b" d="M52 24H72V62" />
            <circle className="fire" cx="232" cy="96" r="13" />
            <circle className="dog" cx="140" cy="55" r="7" />
            <circle className="dog" cx="72" cy="46" r="7" />
          </svg>
          <div className="mini-foot">
            <span>2 dogs, 1 shared map</span>
            <b>Fire found</b>
          </div>
        </div>
      )
    case 'baton':
      return (
        <div className="mini mini-code">
          <pre>
            <span className="s">claude</span> fix the retry logic{'\n'}
            {'  '}Edit payment.ts <span className="n">+38</span>
            {'\n'}
            {'  '}usage limit reached{'\n'}
            <span className="k">baton</span> handing off to codex{'\n'}
            <span className="k">codex</span> got it, picking up at line 41
          </pre>
          <p className="out">
            &gt; 46 tests passed<span className="caret" aria-hidden="true" />
          </p>
        </div>
      )
    case 'tanuki':
      return (
        <div className="mini mini-photo">
          <img src="/work/tanuki.webp" alt="The tanuki holding up signs: working, needs you, done, napping" width={1540} height={450} loading="lazy" />
        </div>
      )
    case 'shorts':
      return (
        <div className="mini mini-shorts">
          <div className="phone" aria-hidden="true">
            <span className="doors" />
            <b>
              don’t <em>miss</em> it
            </b>
          </div>
          <div>
            <p className="mini-label">Voiceover</p>
            <Wave />
            <p className="mini-say">Doors shut on “miss.”</p>
          </div>
        </div>
      )
    case 'orbit':
      return (
        <div className="mini mini-orbit">
          <div className="mini-top">
            <span className="live-tag">
              <i />
              LIVE
            </span>
            Call with Dana · Acme
            <Wave />
          </div>
          <p className="mini-label">Say next</p>
          <p className="mini-say">“Totally fair. What would it need to show you in the first 30 days?”</p>
          <div className="mini-meter" style={{ '--v': 0.64 } as CSSProperties}>
            <span>Close probability</span>
            <b>64%</b>
            <i />
          </div>
        </div>
      )
    case 'jungle':
      return (
        <div className="mini mini-jungle">
          <div className="lanes" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <svg className="runner" viewBox="0 0 60 90" aria-hidden="true">
            <g stroke="#2f5d3a" strokeWidth="3.5" strokeLinecap="round" fill="none">
              <path d="M30 26 30 52M30 34 16 44M30 34 46 26M30 52 20 74M30 52 42 70" />
            </g>
            <circle cx="30" cy="16" r="8" fill="#2f5d3a" />
            {[
              [16, 44],
              [46, 26],
              [20, 74],
              [42, 70],
              [30, 52],
              [30, 34],
            ].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#22c55e" />
            ))}
          </svg>
          <span className="log" aria-hidden="true" />
          <span className="mini-tag">33 joints · jump!</span>
        </div>
      )
    case 'guidewire':
      return (
        <div className="mini mini-guide">
          <p className="bubble-a">
            <b>EN</b> This temple was finished in 1102.
          </p>
          <p className="bubble-b">
            <b>ES</b> Este templo se terminó en 1102.
          </p>
          <div className="mini-foot">
            <span className="offline">
              <i /> No internet needed
            </span>
            <span>1.5 GB of local models</span>
          </div>
        </div>
      )
    case 'chela':
      return (
        <div className="mini mini-chela">
          <p className="mini-label">Blinks → Morse</p>
          <div className="morse" aria-label="H E L P in Morse code">
            {'···· · ·−·· ·−−·'.split('').map((c, i) =>
              c === ' ' ? (
                <span key={i} className="gap" />
              ) : (
                <span key={i} className={c === '·' ? 'dot' : 'dash'} style={{ '--k': i } as CSSProperties} />
              ),
            )}
          </div>
          <div className="mini-foot">
            <b className="decoded">HELP</b>
            <span className="sos">SOS</span>
          </div>
        </div>
      )
    case 'brainrot':
      return (
        <div className="mini mini-code">
          <pre>
            <span className="k">rizz</span> aura <span className="k">be</span> <span className="n">0</span>
            {'\n'}
            <span className="k">grind</span> (aura &lt; <span className="n">9000</span>) {'{'}
            {'\n'}
            {'  '}
            <span className="k">rizz</span> aura <span className="k">be</span> aura + <span className="n">1000</span>
            {'\n'}
            {'}'}
            {'\n'}
            <span className="k">yap</span> <span className="s">"over 9000 fr"</span>
          </pre>
          <p className="out">
            &gt; over 9000 fr<span className="caret" aria-hidden="true" />
          </p>
        </div>
      )
  }
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const [open, setOpen] = useState(false)
  const [watching, setWatching] = useState(false)
  return (
    <article className={`proj tint-${p.tint} reveal`}>
      <div className="proj-visual">
        <span className="grain" />
        <Mini kind={p.mini} />
      </div>
      <div className="proj-body">
        <p className="proj-meta">
          {String(i + 1).padStart(2, '0')} · {p.year}
          {p.event && <> · {p.event}</>}
        </p>
        <h3>{p.name}</h3>
        <p className="proj-tagline">{p.tagline}</p>
        <div className={open ? 'more is-open' : 'more'}>
          <div>
            <p>{p.description}</p>
            <ul className="tags">
              {p.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="proj-links">
          {p.video && (
            <button type="button" className="btn btn-dark btn-sm" onClick={() => setWatching(true)}>
              <span className="play" aria-hidden="true" /> Watch demo
            </button>
          )}
          <button type="button" className="btn btn-ring btn-sm" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? 'Less' : 'How it works'}
          </button>
          {p.live && (
            <ExtLink href={p.live} className="btn btn-ring btn-sm">
              {p.liveLabel ?? 'Live'}
            </ExtLink>
          )}
          {p.repo && (
            <ExtLink href={p.repo} className="btn btn-ring btn-sm">
              GitHub
            </ExtLink>
          )}
          {p.privateRepo && <span className="badge-private">private repo</span>}
        </div>
      </div>
      {watching && p.video && <VideoModal title={p.name} video={p.video} onClose={() => setWatching(false)} />}
    </article>
  )
}

export default function MoreProjects() {
  return (
    <section id="projects" className="section section-wide">
      <SectionHead eyebrow="More projects" parts={['Other things', { em: 'I’ve shipped.' }]} />
      <div className="proj-grid">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} p={p} i={i} />
        ))}
        <a className="proj proj-github tint-paper reveal" href={profile.links.github} target="_blank" rel="noreferrer">
          <div className="proj-visual">
            <span className="grain" />
            <div className="mini mini-gh">
              <p className="mini-label">Recent public repos</p>
              {recentRepos.map((r) => (
                <p key={r.name} className="gh-row">
                  <b>{r.name}</b>
                  <span>{r.lang}</span>
                </p>
              ))}
            </div>
          </div>
          <div className="proj-body">
            <p className="proj-meta">{projects.length + 1} · and more</p>
            <h3>Everything else is on GitHub</h3>
            <p className="proj-tagline">Hackathon builds, research code, and the half-finished stuff too.</p>
            <span className="btn btn-dark btn-sm">
              github.com/SachchitBalamurugan <span aria-hidden="true">↗</span>
            </span>
          </div>
        </a>
      </div>
    </section>
  )
}
