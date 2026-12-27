import { useCallback, useEffect, useRef, useState } from 'react';
import Reveal from '../components/Reveal';
import OdishaSkyline from '../components/OdishaSkyline';
import LogoMark from '../components/LogoMark';
import { CONTENT, LANGS, LOCALES, UI, type Lang, type UiStrings } from '../i18n';
import {
  loadMedia,
  loadMeetings,
  nextMeeting,
  pastMeetings,
  type Meeting,
} from '../services/store';

function fmtDate(iso: string, locale: string) {
  return new Date(iso).toLocaleDateString(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function fmtTime(iso: string, locale: string) {
  return new Date(iso).toLocaleTimeString(locale, {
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

/* Words start light grey and turn black one by one as the paragraph
   travels up the viewport — the Oui Will about-text reveal. */
function WordReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(' ');
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh * 0.88 - rect.top) / (vh * 0.55)));
      const active = Math.floor(progress * words.length);
      el.querySelectorAll('span').forEach((s, i) => {
        (s as HTMLElement).style.color = i < active ? '#111111' : '#c8c8c8';
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [text, words.length]);
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i}>{w} </span>
      ))}
    </p>
  );
}

function NextCallout({
  meeting,
  t,
  locale,
}: {
  meeting: Meeting | null;
  t: UiStrings;
  locale: string;
}) {
  const cd = useCountdown(meeting?.date ?? null);
  if (!meeting || !cd) return null;
  return (
    <div className="next-callout-dark">
      <div>
        <div className="label">{t.nextMeeting}</div>
        <div className="when">{fmtDate(meeting.date, locale)}</div>
        <div className="meta">
          {fmtTime(meeting.date, locale)} · {meeting.location}
        </div>
      </div>
      <div className="countdown" aria-label={t.countdownLabel}>
        <div className="cd"><b>{cd.days}</b><span>{t.days}</span></div>
        <div className="cd"><b>{String(cd.hours).padStart(2, '0')}</b><span>{t.hrs}</span></div>
        <div className="cd"><b>{String(cd.mins).padStart(2, '0')}</b><span>{t.min}</span></div>
        <div className="cd"><b>{String(cd.secs).padStart(2, '0')}</b><span>{t.sec}</span></div>
      </div>
    </div>
  );
}

function LanguageSwitcher({
  lang,
  onLangChange,
  label,
}: {
  lang: Lang;
  onLangChange: (l: Lang) => void;
  label: string;
}) {
  return (
    <div className="lang-text" role="group" aria-label={label}>
      {LANGS.map((l, i) => (
        <span key={l.code}>
          {i > 0 && <span className="lang-sep" aria-hidden="true"> · </span>}
          <button
            type="button"
            className={`lang-text-btn${lang === l.code ? ' active' : ''}`}
            aria-pressed={lang === l.code}
            onClick={() => onLangChange(l.code)}
          >
            {l.label}
          </button>
        </span>
      ))}
    </div>
  );
}

export default function PublicSite({
  lang,
  leaving,
  onLangChange,
}: {
  lang: Lang;
  leaving: boolean;
  onLangChange: (l: Lang) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [meetings] = useState(loadMeetings);
  const [media] = useState(loadMedia);
  const next = nextMeeting(meetings);
  const past = pastMeetings(meetings);
  const t = UI[lang];
  const c = CONTENT[lang];
  const locale = LOCALES[lang];

  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 80);
    return () => window.clearTimeout(timer);
  }, []);

  /* Header inverts once the hero is behind us; the hero frame morphs
     toward an inset card and the headline drifts up and fades, all
     driven by scroll position. */
  const updateHero = useCallback(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const vh = window.innerHeight;
    const y = window.scrollY;
    setSolid(y > vh * 0.85);
    if (reduced) return;
    const p = Math.min(1, Math.max(0, y / vh));
    const frame = frameRef.current;
    const copy = copyRef.current;
    const bg = bgRef.current;
    if (frame) {
      frame.style.borderRadius = `${p * 24}px`;
      frame.style.transform = `scale(${1 - p * 0.035})`;
    }
    if (copy) {
      copy.style.opacity = String(Math.max(0, 1 - p * 1.6));
      copy.style.transform = `translateY(${p * -70}px)`;
    }
    if (bg) bg.style.transform = `scale(${1 + p * 0.12})`;
  }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; updateHero(); });
    };
    updateHero();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [updateHero]);

  // Language switch, part 1 — fade the hero copy out with the page.
  // (Its opacity is inline, set by updateHero, so CSS alone can't
  // fade it; this mirrors the .is-leaving rule for the rest.)
  useEffect(() => {
    if (!leaving) return;
    const copy = copyRef.current;
    if (copy) {
      copy.style.opacity = '0';
      copy.style.transform = 'translateY(-10px)';
    }
  }, [leaving]);

  // Language switch, part 2 — replay a short GSAP-style fade-and-rise
  // over the page (transform + opacity only, so it costs nothing to
  // run), then hand the hero copy back to scroll control. Runs on
  // mount too, as a soft page entrance.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.classList.remove('is-switching');
    void root.offsetWidth; // restart the animation
    root.classList.add('is-switching');
    const id = window.setTimeout(() => {
      root.classList.remove('is-switching');
      updateHero();
    }, 700);
    return () => window.clearTimeout(id);
  }, [lang, updateHero]);

  const titleWords = t.heroTitle.split(' ');
  const wikiIndex = String(c.sections.length + 1).padStart(2, '0');
  const prayerIndex = String(c.sections.length + 2).padStart(2, '0');
  const meetingsIndex = String(c.sections.length + 3).padStart(2, '0');
  const galleryIndex = String(c.sections.length + 4).padStart(2, '0');

  return (
    <div ref={rootRef} className={`site-oui${leaving ? ' is-leaving' : ''}`}>
      <header className={`oui-header${solid ? ' is-solid' : ''}`}>
        <div className="wrap oui-header-inner">
          <a className="oui-wordmark" href="#/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><span>Rautia.</span></a>
          <nav className={`oui-nav${menuOpen ? ' open' : ''}`} aria-label="Sections">
            <a href="#history" onClick={() => setMenuOpen(false)}>{t.navHistory}</a>
            <a href="#lives" onClick={() => setMenuOpen(false)}>{t.navLives}</a>
            <a href="#beliefs" onClick={() => setMenuOpen(false)}>{t.navBeliefs}</a>
            <a href="#needs" onClick={() => setMenuOpen(false)}>{t.navNeeds}</a>
            <a href="#meetings" onClick={() => setMenuOpen(false)}>{t.navMeetings}</a>
            <a href="#gallery" onClick={() => setMenuOpen(false)}>{t.navGallery}</a>
          </nav>
          <div className="oui-header-actions">
            <LanguageSwitcher lang={lang} onLangChange={onLangChange} label={t.language} />
            <button
              className="oui-menu-btn"
              aria-label={menuOpen ? t.close : t.menu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? t.close : t.menu}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Pinned hero: the village photo + bold headline, two viewports tall. */}
        <section className="oui-hero-pin">
          <div className="oui-hero-sticky">
            <div ref={frameRef} className={`oui-hero-frame${loaded ? ' is-loaded' : ''}`}>
              <div ref={bgRef} className="oui-hero-bg" aria-hidden="true">
                <div className="oui-hero-bg-img" />
                <div className="oui-hero-shade" />
              </div>
              <div ref={copyRef} className="oui-hero-copy">
                <h1 className="oui-hero-title" aria-label={t.heroTitle}>
                  {titleWords.map((w, i) => (
                    <span className="w-line" key={i} aria-hidden="true">
                      <span className="w-word" style={{ transitionDelay: `${250 + i * 110}ms` }}>{w}</span>
                    </span>
                  ))}
                </h1>
                <p className="oui-hero-sub">{t.heroStandfirst}</p>
                <div className="oui-hero-cta">
                  <a href="#history">{t.readStory} <span aria-hidden="true">→</span></a>
                  <a href="#meetings">{t.nextMeeting} <span aria-hidden="true">↗</span></a>
                </div>
              </div>
              <div className="oui-scroll-hint">
                <span>{t.scrollExplore}</span>
                <span className="oui-scroll-line" aria-hidden="true" />
              </div>
              <div className="oui-hero-veil" aria-hidden="true" />
            </div>
          </div>
        </section>

        <div className="oui-facts">
          <div className="wrap oui-facts-grid">
            {c.facts.map((f) => (
              <div className="oui-fact" key={f.label}>
                <div className="k">{f.label}</div>
                <div className="v">{f.value}</div>
              </div>
            ))}
          </div>
        </div>

        {c.sections.map((s, i) => (
          <section className="oui-section" id={s.id} key={s.id}>
            <div className="wrap">
              <Reveal>
                <p className="oui-eyebrow">{String(i + 1).padStart(2, '0')}</p>
                <h2 className="oui-title">{s.title}</h2>
                <WordReveal text={s.lead} className="oui-lead" />
                <div className="oui-body">
                  {s.paragraphs.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>
        ))}

        <section className="oui-section" id="wikipedia">
          <div className="wrap">
            <Reveal>
              <p className="oui-eyebrow">{wikiIndex}</p>
              <h2 className="oui-title">{t.wikiTitle}</h2>
              <p className="oui-wiki-note">{t.wikiNote}</p>
              <div className="oui-wiki-facts">
                {t.wikiFacts.map((f) => (
                  <div className="oui-wiki-fact" key={f.label}>
                    <div className="k">{f.label}</div>
                    <div className="v">{f.value}</div>
                  </div>
                ))}
              </div>
              <p className="oui-wiki-intro">{t.wikiIntro}</p>
              <div className="oui-wiki-grid">
                <div>
                  <h3>{t.wikiHistoryHead}</h3>
                  <p>{t.wikiHistoryA}</p>
                  <p>{t.wikiHistoryB}</p>
                </div>
                <div>
                  <h3>{t.wikiPresentHead}</h3>
                  <p>{t.wikiPresent}</p>
                </div>
                <div>
                  <h3>{t.wikiClassHead}</h3>
                  <p>{t.wikiClassA}</p>
                  <p>{t.wikiClassB}</p>
                </div>
              </div>
              <div className="oui-wiki-refs">
                <h3>{t.wikiRefsHead}</h3>
                <ol>
                  {t.wikiRefs.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ol>
              </div>
              <p className="oui-source">{t.wikiCategories}</p>
              <p className="oui-source">{t.wikiSource}</p>
            </Reveal>
          </div>
        </section>

        <section className="oui-section" id="prayer">
          <div className="wrap">
            <Reveal>
              <p className="oui-eyebrow">{prayerIndex}</p>
              <h2 className="oui-title">{t.prayerTitle}</h2>
              <ul className="oui-prayer-list">
                {c.prayerPoints.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="oui-dark" id="meetings">
          <div className="wrap">
            <Reveal>
              <p className="oui-eyebrow oui-eyebrow-dark">{meetingsIndex}</p>
              <h2 className="oui-title oui-title-dark">{t.meetingsTitle}</h2>
              <NextCallout meeting={next} t={t} locale={locale} />
              {next && (
                <div className="oui-next-detail">
                  <h3>{next.title}</h3>
                  <p>{next.summary}</p>
                </div>
              )}
              {!next && <div className="oui-empty-dark">{t.noMeeting}</div>}
              {next && next.nextTopics.length > 0 && (
                <>
                  <div className="oui-topics-head">{t.topicsHead}</div>
                  <ul className="oui-topics">
                    {next.nextTopics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </>
              )}
              {past.length > 0 && (
                <div className="oui-past-list">
                  {past.map((m) => (
                    <article className="oui-past-row" key={m.id}>
                      <span className="date">{fmtDate(m.date, locale)}</span>
                      <div>
                        <h3>{m.title}</h3>
                        <p>{m.summary}</p>
                      </div>
                      <span className="tag">{t.pastMeeting}</span>
                    </article>
                  ))}
                </div>
              )}
            </Reveal>
          </div>
        </section>

        <section className="oui-section" id="gallery">
          <div className="wrap">
            <Reveal>
              <p className="oui-eyebrow">{galleryIndex}</p>
              <h2 className="oui-title">{t.galleryTitle}</h2>
              <div className="oui-gallery">
                {media.length === 0 && (
                  <div className="oui-empty">{t.galleryEmpty}</div>
                )}
                {media.map((m) => (
                  <figure key={m.id}>
                    {m.kind === 'video' ? (
                      <video src={m.url} controls preload="metadata" />
                    ) : (
                      <img src={m.url} alt={m.caption} loading="lazy" />
                    )}
                    <figcaption>{m.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="oui-footer">
        {/* Odisha touch: the Sepak Takraw site's skyline (see
            OdishaSkyline.tsx) — Jagannath, Dhauli, the torana arch,
            the Konark wheel — in gold line art across the top of
            the footer. The flag waves, the wheel and sun turn, the
            waves drift. */}
        <div className="oui-footer-skyline">
          <Reveal>
            <OdishaSkyline />
          </Reveal>
        </div>
        <div className="wrap">
          <p className="oui-footer-big">{t.heroTitle}</p>
          <div className="oui-footer-row">
            <div>
              <a className="oui-wordmark" href="#/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><LogoMark className="oui-logo" /><span>Rautia.</span></a>
              <p className="oui-footer-about">{t.footerAbout}</p>
            </div>
            <div className="oui-footer-links">
              <a href="#meetings">{t.nextMeeting}</a>
              <a href="#prayer">{t.prayerTitle}</a>
            </div>
          </div>
          <p className="oui-footer-note">{t.footerNote}</p>
        </div>
      </footer>
    </div>
  );
}
