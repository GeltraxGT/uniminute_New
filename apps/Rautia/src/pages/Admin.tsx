import { useEffect, useRef, useState } from 'react';
import { IconCalendar, IconClose, IconImage, IconUpload } from '../components/icons';
import {
  ADMIN_PASSCODE,
  backendLabel,
  backendMode,
  loadMedia,
  loadMeetings,
  newMeeting,
  nextMeeting,
  pastMeetings,
  saveMedia,
  saveMeetings,
  uploadMedia,
  type MediaItem,
  type Meeting,
} from '../services/store';

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function toInputValue(iso: string) {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** The next Sunday from today, at 10:00 local time. If today is Sunday
 *  and 10:00 has not passed yet, that is today. */
function nextSundayAtTen(): string {
  const d = new Date();
  d.setHours(10, 0, 0, 0);
  let add = (7 - d.getDay()) % 7;
  if (add === 0 && d.getTime() <= Date.now()) add = 7;
  d.setDate(d.getDate() + add);
  return d.toISOString();
}

/** A given day at 10:00 local time, as an ISO string. */
function atTen(d: Date): string {
  const copy = new Date(d);
  copy.setHours(10, 0, 0, 0);
  return copy.toISOString();
}

/** The chosen date read back in plain words, so the admin can check it
 *  at a glance instead of trusting the date picker. */
function datePreview(iso: string): string | null {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  const when = d.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const time = d.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' });
  const past = d.getTime() < Date.now();
  return `That's ${when} at ${time}${past ? ' — in the past, so it will show under past meetings.' : '.'}`;
}

type Tab = 'meetings' | 'media' | 'how';

export default function Admin() {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem('rautia.admin') === '1',
  );
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [tab, setTab] = useState<Tab>('meetings');
  const [meetings, setMeetings] = useState<Meeting[]>(loadMeetings);
  const [media, setMedia] = useState<MediaItem[]>(loadMedia);
  const [editing, setEditing] = useState<Meeting | null>(null);
  const [draft, setDraft] = useState<Meeting | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [drag, setDrag] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<{ title?: string; date?: string }>({});
  const toastTimer = useRef<number | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const next = nextMeeting(meetings);
  const past = pastMeetings(meetings);

  // After a save, scroll the list to the saved meeting so the eye lands
  // on it (with its Next badge).
  useEffect(() => {
    if (!savedId) return;
    const el = document.getElementById(`meeting-${savedId}`);
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
    const t = window.setTimeout(() => setSavedId(null), 2800);
    return () => window.clearTimeout(t);
  }, [savedId]);

  // Toast dismisses itself; the timer is cleared if a new toast replaces it.
  useEffect(
    () => () => {
      if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    },
    [],
  );

  function showToast(message: string) {
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = window.setTimeout(() => setToast(null), 4500);
  }

  function dismissToast() {
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    setToast(null);
  }

  function unlock(e: React.FormEvent) {
    e.preventDefault();
    if (code.trim() === ADMIN_PASSCODE) {
      sessionStorage.setItem('rautia.admin', '1');
      setUnlocked(true);
      setError('');
    } else {
      setError('That passcode is not right. Try again.');
    }
  }

  function lock() {
    sessionStorage.removeItem('rautia.admin');
    setUnlocked(false);
    setCode('');
  }

  function startNew() {
    const m = newMeeting();
    // Meetings are Sundays at 10:00 — pre-fill the next one so the date
    // field is already right and the admin only has to write the title.
    m.date = nextSundayAtTen();
    setTab('meetings');
    setEditing(null);
    setDraft(m);
    setFormErrors({});
  }

  function startEdit(m: Meeting) {
    setEditing(m);
    setDraft({ ...m, nextTopics: [...m.nextTopics], mediaIds: [...m.mediaIds] });
    setFormErrors({});
  }

  function saveDraft(e: React.FormEvent) {
    e.preventDefault();
    if (!draft) return;
    // Validate in words, not silence: a missing title or date used to
    // do nothing at all, which read as a broken save button.
    const errors: { title?: string; date?: string } = {};
    if (!draft.title.trim()) {
      errors.title = 'Give the meeting a title — it shows on the public site.';
    }
    if (Number.isNaN(new Date(draft.date).getTime())) {
      errors.date = 'Pick a date and time for the meeting.';
    }
    setFormErrors(errors);
    if (errors.title || errors.date) {
      document.getElementById(errors.title ? 'm-title' : 'm-date')?.focus();
      return;
    }
    const saved: Meeting = editing ? { ...draft, sample: false } : draft;
    const list = editing
      ? meetings.map((m) => (m.id === editing.id ? saved : m))
      : [draft, ...meetings];
    setMeetings(list);
    saveMeetings(list);
    setDraft(null);
    setEditing(null);
    setFormErrors({});
    setSavedId(saved.id);
    showToast('Meeting saved — it now shows on the public site');
  }

  function deleteMeeting(id: string) {
    if (!window.confirm('Delete this meeting? This cannot be undone.')) return;
    const list = meetings.filter((m) => m.id !== id);
    setMeetings(list);
    saveMeetings(list);
  }

  function deleteMedia(id: string) {
    if (!window.confirm('Delete this item from the gallery?')) return;
    const list = media.filter((m) => m.id !== id);
    setMedia(list);
    saveMedia(list);
    setMeetings((prev) => {
      const nextList = prev.map((m) => ({
        ...m,
        mediaIds: m.mediaIds.filter((x) => x !== id),
      }));
      saveMeetings(nextList);
      return nextList;
    });
  }

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    setUploadError('');
    try {
      const items: MediaItem[] = [];
      for (const file of Array.from(files)) {
        const item = await uploadMedia(
          file,
          file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '),
        );
        items.push(item);
      }
      const list = [...items, ...media];
      setMedia(list);
      saveMedia(list);
    } catch {
      setUploadError('Upload failed. Check the connection and try again.');
    } finally {
      setUploading(false);
    }
  }

  if (!unlocked) {
    return (
      <div className="admin-shell">
        <div className="wrap">
          <div className="lock admin-panel glass-panel admin-settle">
            <h1>Admin portal</h1>
            <p>
              This is where meetings are written up and photos and videos are
              added. Enter the admin passcode to continue.
            </p>
            <form onSubmit={unlock}>
              <input
                type="password"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Passcode"
                aria-label="Admin passcode"
                autoFocus
              />
              <button className="btn btn-primary" type="submit">Enter</button>
            </form>
            {error && <p className="error">{error}</p>}
            <p style={{ marginTop: 24 }}>
              <a href="#/">Back to the site</a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <div className="admin-top glass-nav">
        <div className="wrap">
          <a className="wordmark" href="#/admin">Rautia<span> admin</span></a>
          <div className="admin-top-actions">
            <button className="btn btn-primary admin-new-btn" type="button" onClick={startNew}>
              + New meeting
            </button>
            <a className="btn btn-small glass-btn" href="#/">View site</a>
            <button className="btn btn-small glass-btn" type="button" onClick={lock}>Sign out</button>
          </div>
        </div>
      </div>

      <div className="wrap admin-body">
        <div className="mode-banner admin-settle">
          <strong>Storage: {backendMode}</strong>
          <span>{backendLabel[backendMode]}</span>
        </div>

        <div className="stat-row">
          <div className="stat admin-stat glass-panel admin-settle"><b>{next ? 1 : 0}</b><span>Next meeting scheduled</span></div>
          <div className="stat admin-stat glass-panel admin-settle"><b>{past.length}</b><span>Past meetings</span></div>
          <div className="stat admin-stat glass-panel admin-settle"><b>{media.length}</b><span>Photos &amp; videos</span></div>
          <div className="stat admin-stat glass-panel admin-settle">
            <b>{next ? Math.max(0, Math.ceil((new Date(next.date).getTime() - Date.now()) / 86400000)) : '—'}</b>
            <span>Days until the next meeting</span>
          </div>
        </div>

        <div className="admin-tabs glass-pill" role="tablist" aria-label="Admin sections">
          <button className={`admin-tab${tab === 'meetings' ? ' active' : ''}`} role="tab" aria-selected={tab === 'meetings'} onClick={() => setTab('meetings')}>Meetings</button>
          <button className={`admin-tab${tab === 'media' ? ' active' : ''}`} role="tab" aria-selected={tab === 'media'} onClick={() => setTab('media')}>Photos &amp; videos</button>
          <button className={`admin-tab${tab === 'how' ? ' active' : ''}`} role="tab" aria-selected={tab === 'how'} onClick={() => setTab('how')}>How it works</button>
        </div>

        {tab === 'meetings' && (
          <>
            {draft ? (
              <div className="panel admin-panel glass-panel-strong admin-settle">
                <h3>{editing ? 'Edit meeting' : 'New meeting'}</h3>
                <p className="hint">
                  Write what was spoken about, the date, and what the next
                  meeting can talk about. The public site updates as soon as
                  you save.
                </p>
                <form onSubmit={saveDraft} noValidate>
                  <div className="form-step">1 — When is it?</div>
                  <div className="field">
                    <label htmlFor="m-date">Date &amp; time</label>
                    <input
                      id="m-date"
                      type="datetime-local"
                      value={toInputValue(draft.date)}
                      onChange={(e) => {
                        const v = e.target.value;
                        setDraft({ ...draft, date: v ? new Date(v).toISOString() : '' });
                        setFormErrors((prev) => ({ ...prev, date: undefined }));
                      }}
                      aria-invalid={!!formErrors.date}
                      aria-describedby="m-date-preview"
                      required
                    />
                    {formErrors.date && <p className="field-error" role="alert">{formErrors.date}</p>}
                    <div className="quick-picks" aria-label="Quick dates">
                      <button
                        type="button"
                        className="quick-pick"
                        onClick={() => setDraft({ ...draft, date: nextSundayAtTen() })}
                      >
                        Next Sunday 10:00
                      </button>
                      <button
                        type="button"
                        className="quick-pick"
                        onClick={() => {
                          const d = new Date();
                          d.setDate(d.getDate() + 1);
                          setDraft({ ...draft, date: atTen(d) });
                        }}
                      >
                        Tomorrow 10:00
                      </button>
                      <button
                        type="button"
                        className="quick-pick"
                        onClick={() => setDraft({ ...draft, date: atTen(new Date()) })}
                      >
                        Today 10:00
                      </button>
                    </div>
                    {datePreview(draft.date) && (
                      <p className="date-preview" id="m-date-preview">{datePreview(draft.date)}</p>
                    )}
                  </div>

                  <div className="form-step">2 — What is it about?</div>
                  <div className="field">
                    <label htmlFor="m-title">Meeting title</label>
                    <input
                      id="m-title"
                      value={draft.title}
                      onChange={(e) => {
                        setDraft({ ...draft, title: e.target.value });
                        setFormErrors((prev) => ({ ...prev, title: undefined }));
                      }}
                      placeholder="e.g. Education, clean water and winter"
                      aria-invalid={!!formErrors.title}
                      required
                    />
                    {formErrors.title ? (
                      <p className="field-error" role="alert">{formErrors.title}</p>
                    ) : (
                      <p className="hint">Short and plain — this is the headline on the public site.</p>
                    )}
                  </div>
                  <div className="field">
                    <label htmlFor="m-location">3 — Where?</label>
                    <input
                      id="m-location"
                      value={draft.location}
                      onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                      placeholder="Community hall, village centre"
                    />
                  </div>

                  <div className="form-step">4 — What was said?</div>
                  <div className="field">
                    <label htmlFor="m-summary">
                      {new Date(draft.date).getTime() < Date.now()
                        ? 'What was spoken about'
                        : 'What will we talk about'}
                    </label>
                    <textarea
                      id="m-summary"
                      value={draft.summary}
                      onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                      placeholder={
                        new Date(draft.date).getTime() < Date.now()
                          ? 'What was actually said and decided. Two or three sentences are enough.'
                          : 'A short paragraph about what this meeting is for.'
                      }
                    />
                  </div>

                  <div className="form-step">5 — What can we talk about next?</div>
                  <div className="field">
                    <label htmlFor="m-topics">Next topics — one per line</label>
                    <textarea
                      id="m-topics"
                      value={draft.nextTopics.join('\n')}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          nextTopics: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean),
                        })
                      }
                      placeholder={'Children’s education and school fees\nClean water and indoor plumbing'}
                    />
                    <p className="hint">These show on the public site under “What we can talk about”.</p>
                  </div>

                  <div className="form-step">6 — Photos &amp; videos from this meeting</div>
                  <div className="field">
                    {media.length === 0 ? (
                      <p className="hint">No media yet — upload some under Photos &amp; videos first.</p>
                    ) : (
                      <div>
                        {media.map((m) => (
                          <label className="media-pick" key={m.id}>
                            <input
                              type="checkbox"
                              checked={draft.mediaIds.includes(m.id)}
                              onChange={(e) =>
                                setDraft({
                                  ...draft,
                                  mediaIds: e.target.checked
                                    ? [...draft.mediaIds, m.id]
                                    : draft.mediaIds.filter((x) => x !== m.id),
                                })
                              }
                            />
                            {m.kind === 'video' ? (
                              <span className="media-thumb-video">Video</span>
                            ) : (
                              <img src={m.url} alt="" />
                            )}
                            <span>{m.caption}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="form-actions">
                    <button className="btn btn-primary" type="submit">Save meeting</button>
                    <button className="btn glass-btn" type="button" onClick={() => { setDraft(null); setEditing(null); }}>Cancel</button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="panel admin-panel glass-panel admin-settle">
                <h3>Meetings</h3>
                <p className="hint">The next meeting is shown first on the public site, with a live countdown.</p>
                <div>
                  <button className="btn btn-primary" type="button" onClick={startNew}>+ New meeting</button>
                  <p className="admin-hint">
                    New meeting? Tap + New meeting, fill the date and what
                    you&rsquo;ll talk about, save — it appears on the site instantly.
                  </p>
                </div>
                {meetings.length === 0 ? (
                  <div className="admin-empty">
                    <span className="admin-empty-icon" aria-hidden="true"><IconCalendar size={28} /></span>
                    <h4>No meetings yet</h4>
                    <p>
                      Add your first meeting and it appears on the public site
                      straight away, with a live countdown.
                    </p>
                    <button className="btn btn-primary admin-empty-cta" type="button" onClick={startNew}>
                      + New meeting
                    </button>
                  </div>
                ) : (
                  meetings
                    .slice()
                    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
                    .map((m) => (
                      <div
                        className="admin-row"
                        id={`meeting-${m.id}`}
                        key={m.id}
                      >
                        <div>
                          <h4>
                            {m.title}
                            {m.sample && <span className="badge badge-sample">Sample</span>}
                            {next?.id === m.id && <span className="badge badge-next">Next</span>}
                          </h4>
                          <div className="meta">
                            {fmtDate(m.date)} · {m.location}
                          </div>
                          <div className="meta" style={{ marginTop: 4, maxWidth: 560 }}>{m.summary}</div>
                        </div>
                        <div className="actions">
                          <button className="btn btn-small glass-btn" type="button" onClick={() => startEdit(m)}>Edit</button>
                          <button className="btn btn-danger btn-small" type="button" onClick={() => deleteMeeting(m.id)}>Delete</button>
                        </div>
                      </div>
                    ))
                )}
              </div>
            )}
          </>
        )}

        {tab === 'media' && (
          <div className="panel admin-panel glass-panel admin-settle">
            <h3>Photos &amp; videos</h3>
            <p className="hint">
              {backendMode === 'cloudinary' || backendMode === 'api'
                ? 'Uploads go to Cloudinary and are stored with a URL you can share anywhere.'
                : 'No Cloudinary keys are set yet, so uploads are kept in this browser for now. Add the keys in .env to store them in Cloudinary.'}
            </p>
            <div
              className={`dropzone admin-dropzone${drag ? ' drag' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={(e) => { e.preventDefault(); setDrag(false); handleFiles(e.dataTransfer.files); }}
            >
              <IconUpload size={26} />
              <p style={{ marginTop: 10 }}>
                Drag photos or videos here, or{' '}
                <button
                  type="button"
                  className="btn btn-small glass-btn"
                  onClick={() => fileRef.current?.click()}
                  disabled={uploading}
                >
                  choose files
                </button>
              </p>
              <input
                ref={fileRef}
                type="file"
                accept="image/*,video/*"
                multiple
                onChange={(e) => { handleFiles(e.target.files); e.target.value = ''; }}
              />
              {uploading && <p>Uploading…</p>}
              {uploadError && <p className="error">{uploadError}</p>}
            </div>
            {media.length === 0 ? (
              <div className="empty-state">Nothing uploaded yet.</div>
            ) : (
              <div className="media-grid">
                {media.map((m) => (
                  <div className="media-cell admin-media-cell" key={m.id}>
                    {m.kind === 'video' ? (
                      <video src={m.url} controls preload="metadata" />
                    ) : (
                      <img src={m.url} alt={m.caption} />
                    )}
                    <div className="cap">
                      <span>{m.caption}</span>
                      <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                        <span className={`badge ${m.source === 'cloudinary' ? 'badge-cloud' : 'badge-local'}`}>
                          {m.source === 'cloudinary' ? 'Cloudinary' : m.source === 'bundled' ? 'Bundled' : 'Local'}
                        </span>
                        <button type="button" onClick={() => deleteMedia(m.id)}>Delete</button>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <p className="hint" style={{ marginTop: 20, display: 'flex', gap: 8, alignItems: 'center' }}>
              <IconImage size={16} /> Media attached to a meeting shows in that meeting’s write-up; everything here shows in the public gallery.
            </p>
          </div>
        )}

        {tab === 'how' && (
          <div className="panel admin-panel glass-panel admin-settle">
            <h3>How it works</h3>
            <p className="hint">
              The site is a frontend. Meetings and media are shaped exactly
              like the MongoDB documents and Cloudinary assets they will
              become — so connecting the real backend changes storage, not
              the screens.
            </p>
            <h4 style={{ marginTop: 20 }}>Meetings live in MongoDB</h4>
            <p>One document per meeting in the <code>meetings</code> collection:</p>
            <div className="code">{`{
  "_id": "…",
  "title": "Education, clean water and winter",
  "date": "2026-12-13T10:00:00",
  "location": "Community hall, village centre",
  "summary": "What was spoken about…",
  "nextTopics": ["Children's education", "Clean water"],
  "mediaIds": ["…"]
}`}</div>
            <h4 style={{ marginTop: 20 }}>Photos and videos live in Cloudinary</h4>
            <p>
              The admin uploads straight to Cloudinary with an unsigned
              upload preset — no server in between. The returned URL is what
              the site and the meeting write-up show.
            </p>
            <div className="code">{`VITE_CLOUDINARY_CLOUD_NAME=your-cloud-name
VITE_CLOUDINARY_UPLOAD_PRESET=rautia-uploads
# optional: point the site at your API instead of local storage
VITE_API_URL=https://your-api.example.com
VITE_ADMIN_PASSCODE=choose-a-passcode`}</div>
            <h4 style={{ marginTop: 20 }}>Right now</h4>
            <p>
              No keys are set, so the site runs in local demo mode: meetings
              and uploads are saved in this browser only. Add the two
              Cloudinary values above (create an unsigned upload preset in
              Cloudinary → Settings → Upload) and uploads go to the cloud.
              Add <code>VITE_API_URL</code> and a small API that reads and
              writes the <code>meetings</code> and <code>media</code>{' '}
              collections, and the site reads from MongoDB instead.
            </p>
          </div>
        )}
      </div>

      {toast && (
        <div className="admin-toast" role="status" aria-live="polite">
          <span>{toast}</span>
          <button type="button" className="admin-toast-close" onClick={dismissToast} aria-label="Dismiss notification">
            <IconClose size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
