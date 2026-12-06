import { useRef, useState } from 'react';
import { IconImage, IconUpload } from '../components/icons';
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
  const fileRef = useRef<HTMLInputElement>(null);

  const next = nextMeeting(meetings);
  const past = pastMeetings(meetings);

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
    setEditing(null);
    setDraft(m);
  }

  function startEdit(m: Meeting) {
    setEditing(m);
    setDraft({ ...m, nextTopics: [...m.nextTopics], mediaIds: [...m.mediaIds] });
  }

  function saveDraft(e: React.FormEvent) {
    e.preventDefault();
    if (!draft || !draft.title.trim()) return;
    const list = editing
      ? meetings.map((m) => (m.id === editing.id ? { ...draft, sample: false } : m))
      : [draft, ...meetings];
    setMeetings(list);
    saveMeetings(list);
    setDraft(null);
    setEditing(null);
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
          <div className="lock">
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
      <div className="admin-top">
        <div className="wrap">
          <a className="wordmark" href="#/admin">Rautia<span> admin</span></a>
          <div style={{ display: 'flex', gap: 8 }}>
            <a className="btn btn-ghost btn-small" href="#/">View site</a>
            <button className="btn btn-ghost btn-small" onClick={lock}>Sign out</button>
          </div>
        </div>
      </div>

      <div className="wrap admin-body">
        <div className="mode-banner">
          <strong>Storage: {backendMode}</strong>
          <span>{backendLabel[backendMode]}</span>
        </div>

        <div className="stat-row">
          <div className="stat"><b>{next ? 1 : 0}</b><span>Next meeting scheduled</span></div>
          <div className="stat"><b>{past.length}</b><span>Past meetings</span></div>
          <div className="stat"><b>{media.length}</b><span>Photos &amp; videos</span></div>
          <div className="stat">
            <b>{next ? Math.max(0, Math.ceil((new Date(next.date).getTime() - Date.now()) / 86400000)) : '—'}</b>
            <span>Days until the next meeting</span>
          </div>
        </div>

        <div className="admin-tabs" role="tablist" aria-label="Admin sections">
          <button className={`admin-tab${tab === 'meetings' ? ' active' : ''}`} onClick={() => setTab('meetings')}>Meetings</button>
          <button className={`admin-tab${tab === 'media' ? ' active' : ''}`} onClick={() => setTab('media')}>Photos &amp; videos</button>
          <button className={`admin-tab${tab === 'how' ? ' active' : ''}`} onClick={() => setTab('how')}>How it works</button>
        </div>

        {tab === 'meetings' && (
          <>
            {draft ? (
              <div className="panel">
                <h3>{editing ? 'Edit meeting' : 'New meeting'}</h3>
                <p className="hint">
                  Write what was spoken about, the date, and what the next
                  meeting can talk about. The public site updates as soon as
                  you save.
                </p>
                <form onSubmit={saveDraft}>
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="m-title">Meeting title</label>
                      <input
                        id="m-title"
                        value={draft.title}
                        onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                        placeholder="e.g. Education, clean water and winter"
                        required
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="m-date">Date &amp; time</label>
                      <input
                        id="m-date"
                        type="datetime-local"
                        value={toInputValue(draft.date)}
                        onChange={(e) => setDraft({ ...draft, date: new Date(e.target.value).toISOString() })}
                        required
                      />
                    </div>
                    <div className="field full">
                      <label htmlFor="m-location">Location</label>
                      <input
                        id="m-location"
                        value={draft.location}
                        onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                      />
                    </div>
                    <div className="field full">
                      <label htmlFor="m-summary">What we spoke about — or will talk about</label>
                      <textarea
                        id="m-summary"
                        value={draft.summary}
                        onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                        placeholder="A short paragraph. For a past meeting, what was actually said and decided. For the next one, what it is about."
                      />
                    </div>
                    <div className="field full">
                      <label htmlFor="m-topics">What we can talk about next — one per line</label>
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
                    </div>
                    <div className="field full">
                      <label>Photos &amp; videos from this meeting</label>
                      {media.length === 0 ? (
                        <p className="hint">No media yet — upload some under Photos &amp; videos first.</p>
                      ) : (
                        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                          {media.map((m) => (
                            <label key={m.id} style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: '0.92rem' }}>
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
                              {m.caption}
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary" type="submit">Save meeting</button>
                    <button className="btn btn-ghost" type="button" onClick={() => { setDraft(null); setEditing(null); }}>Cancel</button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="panel">
                <h3>Meetings</h3>
                <p className="hint">The next meeting is shown first on the public site, with a live countdown.</p>
                <div style={{ marginBottom: 16 }}>
                  <button className="btn btn-green btn-small" onClick={startNew}>+ New meeting</button>
                </div>
                {meetings.length === 0 && <div className="empty-state">No meetings yet.</div>}
                {meetings
                  .slice()
                  .sort((a, b) => +new Date(b.date) - +new Date(a.date))
                  .map((m) => (
                    <div className="admin-row" key={m.id}>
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
                        <button className="btn btn-ghost btn-small" onClick={() => startEdit(m)}>Edit</button>
                        <button className="btn btn-danger btn-small" onClick={() => deleteMeeting(m.id)}>Delete</button>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </>
        )}

        {tab === 'media' && (
          <div className="panel">
            <h3>Photos &amp; videos</h3>
            <p className="hint">
              {backendMode === 'cloudinary' || backendMode === 'api'
                ? 'Uploads go to Cloudinary and are stored with a URL you can share anywhere.'
                : 'No Cloudinary keys are set yet, so uploads are kept in this browser for now. Add the keys in .env to store them in Cloudinary.'}
            </p>
            <div
              className={`dropzone${drag ? ' drag' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={(e) => { e.preventDefault(); setDrag(false); handleFiles(e.dataTransfer.files); }}
            >
              <IconUpload size={26} />
              <p style={{ marginTop: 10 }}>
                Drag photos or videos here, or{' '}
                <button
                  type="button"
                  className="btn btn-ghost btn-small"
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
                  <div className="media-cell" key={m.id}>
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
                        <button onClick={() => deleteMedia(m.id)}>Delete</button>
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
          <>
            <div className="panel">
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
          </>
        )}
      </div>
    </div>
  );
}
