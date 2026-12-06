import { useEffect, useState } from 'react';
import Reveal from '../components/Reveal';
import { IconArrow, IconCalendar, IconPin } from '../components/icons';
import { FACTS, FESTIVALS, PRAYER_POINTS, SECTIONS } from '../data/content';
import {
  loadMedia,
  loadMeetings,
  nextMeeting,
  pastMeetings,
  type Meeting,
} from '../services/store';

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function fmtTime(iso: string) {
  return new Date(iso).toLocaleTimeString('en-GB', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

function useCountdown(target: string | null) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!target) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [target]);
  if (!target) return null;
  const diff = Math.max(0, new Date(target).getTime() - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    mins: Math.floor(diff / 60000) % 60,
    secs: Math.floor(diff / 1000) % 60,
  };
}

function NextCallout({ meeting }: { meeting: Meeting | null }) {
  const cd = useCountdown(meeting?.date ?? null);
  if (!meeting || !cd) return null;
  return (
    <div className="next-callout">
      <div>
        <div className="label">Next meeting</div>
        <div className="when">{fmtDate(meeting.date)}</div>
        <div className="meta">
          {fmtTime(meeting.date)} · {meeting.location}
        </div>
      </div>
      <div className="countdown" aria-label="Time until the next meeting">
        <div className="cd"><b>{cd.days}</b><span>days</span></div>
        <div className="cd"><b>{String(cd.hours).padStart(2, '0')}</b><span>hrs</span></div>
        <div className="cd"><b>{String(cd.mins).padStart(2, '0')}</b><span>min</span></div>
        <div className="cd"><b>{String(cd.secs).padStart(2, '0')}</b><span>sec</span></div>
      </div>
    </div>
  );
}

export default function PublicSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [meetings] = useState(loadMeetings);
  const [media] = useState(loadMedia);
  const next = nextMeeting(meetings);
  const past = pastMeetings(meetings);

  return (
    <>
      <header className="topbar glass-nav">
        <div className="wrap topbar-inner">
          <a className="wordmark" href="#/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Rautia<span>.</span></a>
          <button
            className="menu-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
          <nav className={`nav${menuOpen ? ' open' : ''}`} aria-label="Sections">
            <a className="glass-pill" href="#history" onClick={() => setMenuOpen(false)}>History</a>
            <a className="glass-pill" href="#lives" onClick={() => setMenuOpen(false)}>Lives</a>
            <a className="glass-pill" href="#beliefs" onClick={() => setMenuOpen(false)}>Beliefs</a>
            <a className="glass-pill" href="#needs" onClick={() => setMenuOpen(false)}>Needs</a>
            <a className="glass-pill" href="#meetings" onClick={() => setMenuOpen(false)}>Meetings</a>
            <a className="glass-pill" href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap">
            <div className="hero-grid">
              <div className="glass-panel hero-copy">
                <hr className="hero-rule" />
                <h1>The Rautia people</h1>
                <p className="standfirst">
                  Farmers of Bangladesh and northeast India — a people with a
                  long history, a language of their own, and a village life
                  that has barely changed in generations.
                </p>
                <div className="hero-actions">
                  <a className="btn btn-primary" href="#history">
                    Read their story <IconArrow size={16} />
                  </a>
                  <a className="btn glass-btn" href="#meetings">
                    <IconCalendar size={16} /> Next meeting
                  </a>
                </div>
              </div>
              <figure className="hero-media">
                <img src="/images/fields.jpg" alt="Illustration of rice and millet fields at harvest in rural Bangladesh" />
                <figcaption>Rice and millet fields at harvest — illustration</figcaption>
              </figure>
            </div>
            <NextCallout meeting={next} />
          </div>
        </section>

        <div className="facts">
          <div className="wrap facts-grid glass-panel">
            {FACTS.map((f) => (
              <div className="fact" key={f.label}>
                <div className="k">{f.label}</div>
                <div className="v">{f.value}</div>
              </div>
            ))}
          </div>
        </div>

        {SECTIONS.map((s, i) => (
          <section className="section" id={s.id} key={s.id}>
            <div className="wrap">
              <Reveal>
                <div className="glass-panel section-panel">
                  <div className="section-head">
                    <h2>{s.title}</h2>
                    <span className="index">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <p className="lead">{s.lead}</p>
                  {s.paragraphs.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </Reveal>
              {s.id === 'beliefs' && (
                <Reveal delay={80}>
                  <div className="glass-panel festival-panel">
                    <div className="festival-list">
                      {FESTIVALS.map((f) => (
                        <div className="festival-row" key={f.name}>
                          <h3>{f.name}</h3>
                          <p>{f.note}</p>
                        </div>
                      ))}
                    </div>
                    <figure className="festival-figure">
                      <img src="/images/diwali.jpg" alt="Illustration of clay oil lamps glowing at dusk for Diwali" />
                      <figcaption>Diwali, the festival of lights — illustration</figcaption>
                    </figure>
                  </div>
                </Reveal>
              )}
            </div>
          </section>
        ))}

        <section className="section" id="prayer">
          <div className="wrap">
            <Reveal>
              <div className="glass-panel prayer-panel">
                <div className="section-head">
                  <h2>Prayer Points</h2>
                  <span className="index">05</span>
                </div>
                <ul className="prayer-list">
                  {PRAYER_POINTS.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" id="meetings">
          <div className="wrap">
            <Reveal>
              <div className="glass-panel section-panel">
                <div className="section-head">
                  <h2>Meetings</h2>
                  <span className="index">06</span>
                </div>
              {next ? (
                <div className="meeting-feature glass-panel-strong">
                  <span className="badge badge-next">Next meeting</span>
                  <h3>{next.title}</h3>
                  <div className="date-line">
                    <span><b>{fmtDate(next.date)}</b> · {fmtTime(next.date)}</span>
                    <span><IconPin size={14} /> {next.location}</span>
                  </div>
                  <p style={{ marginTop: 14 }}>{next.summary}</p>
                  {next.nextTopics.length > 0 && (
                    <>
                      <div className="topics-head">What we can talk about</div>
                      <ul className="topics">
                        {next.nextTopics.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              ) : (
                <div className="empty-state">No meeting is scheduled yet. Check back soon.</div>
              )}
              {past.length > 0 && (
                <div className="past-list glass-panel">
                  {past.map((m) => (
                    <article className="past-row" key={m.id}>
                      <span className="date">{fmtDate(m.date)}</span>
                      <div>
                        <h3>{m.title}</h3>
                        <p>{m.summary}</p>
                      </div>
                      <span className="tag">Past meeting</span>
                    </article>
                  ))}
                </div>
              )}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" id="gallery">
          <div className="wrap">
            <Reveal>
              <div className="glass-panel section-panel">
                <div className="section-head">
                  <h2>Gallery</h2>
                  <span className="index">07</span>
                </div>
              <div className="gallery">
                  {media.length === 0 && (
                    <div className="empty">No photos or videos yet. New ones appear here after each meeting.</div>
                  )}
                  {media.map((m) => (
                    <figure className="glass-panel" key={m.id}>
                    {m.kind === 'video' ? (
                      <video src={m.url} controls preload="metadata" />
                    ) : (
                      <img src={m.url} alt={m.caption} loading="lazy" />
                    )}
                    <figcaption>{m.caption}</figcaption>
                  </figure>
                ))}
              </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <a className="wordmark" href="#/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Rautia<span>.</span></a>
              <p style={{ marginTop: 12 }}>
                A small site about the Rautia people — their history, their
                lives, their beliefs, and what they need. Meetings and photos
                are kept up to date after each gathering.
              </p>
            </div>
            <div>
              <p>
                <a href="#meetings">Next meeting</a>
                <br />
                <a href="#prayer">Prayer points</a>
              </p>
            </div>
          </div>
          <p className="note">
            Images on this site are illustrations, not photographs of named
            people. The story text was supplied by the site owner.
          </p>
        </div>
      </footer>
    </>
  );
}
