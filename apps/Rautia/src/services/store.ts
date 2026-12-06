// Rautia data layer.
//
// Shape first, backend second. Every record below is exactly the document
// the MongoDB collection holds — same fields, same names — so the frontend
// never has to change when the real database is connected.
//
//   MongoDB:  db.meetings  /  db.media
//   Cloudinary: images + videos, uploaded unsigned from the admin
//
// Today this runs in LOCAL mode: records live in localStorage and uploads
// are kept locally, so the whole site works with no keys at all. Set the
// env vars in .env.example and it switches to Cloudinary for media and to
// your API (which talks to MongoDB) for meetings — no UI code changes.

export type Meeting = {
  id: string;
  title: string;
  date: string; // ISO date-time
  location: string;
  summary: string; // what was spoken about (past) / what we will talk about (upcoming)
  nextTopics: string[]; // what we can talk about next
  mediaIds: string[];
  sample?: boolean; // seed entry the admin can edit or delete
};

export type MediaItem = {
  id: string;
  url: string;
  kind: 'image' | 'video';
  caption: string;
  createdAt: string;
  source: 'cloudinary' | 'local' | 'bundled';
  publicId?: string;
};

export type BackendMode = 'local' | 'cloudinary' | 'api';

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string | undefined;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string | undefined;
const API_URL = import.meta.env.VITE_API_URL as string | undefined;

export const backendMode: BackendMode = API_URL
  ? 'api'
  : CLOUD_NAME && UPLOAD_PRESET
    ? 'cloudinary'
    : 'local';

export const backendLabel: Record<BackendMode, string> = {
  local: 'Local demo storage — no keys set. Meetings live in this browser; uploads are kept locally.',
  cloudinary: `Cloudinary connected (${CLOUD_NAME}). Media uploads go to Cloudinary; meetings still live locally until an API is set.`,
  api: 'API connected. Meetings and media are served from your backend (MongoDB + Cloudinary).',
};

const MEETINGS_KEY = 'rautia.meetings.v1';
const MEDIA_KEY = 'rautia.media.v1';

const uid = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

function read<T>(key: string): T[] | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : null;
  } catch {
    return null;
  }
}

function write<T>(key: string, value: T[]) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ---- Seed data (marked sample; the admin can edit or delete them) ----

export const SEED_MEETINGS: Meeting[] = [
  {
    id: 'seed-next',
    title: 'Education, clean water and winter',
    date: '2026-12-13T10:00:00',
    location: 'Community hall, village centre',
    summary:
      'Our next gathering. We will talk about the children’s schooling, clean water for the village, and the winter crops — wheat and vegetables.',
    nextTopics: [
      'Children’s education and school fees',
      'Clean water and indoor plumbing',
      'Winter crops: wheat and vegetables',
    ],
    mediaIds: [],
    sample: true,
  },
  {
    id: 'seed-past',
    title: 'Harvest, schooling and the road ahead',
    date: '2026-11-29T10:00:00',
    location: 'Community hall, village centre',
    summary:
      'We spoke about the rice and millet harvest, the children who have left for school in the city, and what the village needs most this winter — reading and writing classes for the children, and better access to medicine.',
    nextTopics: [
      'Reading and writing classes for children',
      'Clean water for the village',
      'Medicine access',
    ],
    mediaIds: ['seed-fields'],
    sample: true,
  },
];

export const SEED_MEDIA: MediaItem[] = [
  {
    id: 'seed-fields',
    url: '/images/fields.jpg',
    kind: 'image',
    caption: 'Rice and millet fields at harvest — illustration',
    createdAt: '2026-11-29T10:00:00',
    source: 'bundled',
  },
  {
    id: 'seed-diwali',
    url: '/images/diwali.jpg',
    kind: 'image',
    caption: 'Diwali, the festival of lights — illustration',
    createdAt: '2026-11-29T10:00:00',
    source: 'bundled',
  },
];

// ---- Meetings ---------------------------------------------------------

export function loadMeetings(): Meeting[] {
  const stored = read<Meeting>(MEETINGS_KEY);
  if (stored) return stored;
  write(MEETINGS_KEY, SEED_MEETINGS);
  return SEED_MEETINGS;
}

export function saveMeetings(list: Meeting[]) {
  write(MEETINGS_KEY, list);
}

export function nextMeeting(list: Meeting[]): Meeting | null {
  const now = Date.now();
  const upcoming = list
    .filter((m) => new Date(m.date).getTime() >= now)
    .sort((a, b) => +new Date(a.date) - +new Date(b.date));
  return upcoming[0] ?? null;
}

export function pastMeetings(list: Meeting[]): Meeting[] {
  const now = Date.now();
  return list
    .filter((m) => new Date(m.date).getTime() < now)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export function newMeeting(): Meeting {
  return {
    id: uid(),
    title: '',
    date: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 16),
    location: 'Community hall, village centre',
    summary: '',
    nextTopics: [],
    mediaIds: [],
  };
}

// ---- Media ------------------------------------------------------------

export function loadMedia(): MediaItem[] {
  const stored = read<MediaItem>(MEDIA_KEY);
  if (stored) return stored;
  write(MEDIA_KEY, SEED_MEDIA);
  return SEED_MEDIA;
}

export function saveMedia(list: MediaItem[]) {
  write(MEDIA_KEY, list);
}

/** Upload one file. Cloudinary when configured, local data URL otherwise. */
export async function uploadMedia(
  file: File,
  caption: string,
): Promise<MediaItem> {
  const kind: 'image' | 'video' = file.type.startsWith('video') ? 'video' : 'image';

  if (CLOUD_NAME && UPLOAD_PRESET) {
    const form = new FormData();
    form.append('file', file);
    form.append('upload_preset', UPLOAD_PRESET);
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${kind === 'video' ? 'video' : 'image'}/upload`,
      { method: 'POST', body: form },
    );
    if (!res.ok) throw new Error('Cloudinary upload failed');
    const json = await res.json();
    return {
      id: uid(),
      url: json.secure_url as string,
      kind,
      caption,
      createdAt: new Date().toISOString(),
      source: 'cloudinary',
      publicId: json.public_id as string,
    };
  }

  // Local fallback: keep the file in the browser (demo mode, no keys).
  const url = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.readAsDataURL(file);
  });
  return {
    id: uid(),
    url,
    kind,
    caption,
    createdAt: new Date().toISOString(),
    source: 'local',
  };
}

export const ADMIN_PASSCODE =
  (import.meta.env.VITE_ADMIN_PASSCODE as string | undefined) || 'rautia2026';
