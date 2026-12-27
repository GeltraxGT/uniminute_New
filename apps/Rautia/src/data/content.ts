// The Rautia story — rewritten 2026-12-27 from the Wikipedia article
// "Rautia", on the owner's word ("rewrite ... according to the
// wikipedia ... just keep that and discard others"). The earlier
// owner-supplied story text (tribal militia, "lesser Rajput",
// festivals, missionary framing) was discarded in that rewrite.
// The "From Wikipedia" section on the site carries the full article;
// these four sections are the same facts, arranged as the site's
// History / Lives / Beliefs / Needs.

export type Section = {
  id: string;
  title: string;
  lead: string;
  paragraphs: string[];
};

export const SECTIONS: Section[] = [
  {
    id: 'history',
    title: 'History',
    lead: 'In 1812 Jagirdar Bakhtar Say along with Parganait Mundal Singh rebelled against excessive tax imposition.',
    paragraphs: [
      'During British colonial rule, some Rautia populations migrated from their native state to Assam, Bengal, and Nepal seeking employment in tea gardens and became the natives of these states.',
      'The Rautia/Routia is a Hindu Caste community and Kshatriya Varna by its origin. The Rautia Caste is an upper caste in its Sadan ethnic community and because of being a Sadan caste, the mother tongue culture is Sadani which is known as Nagpuri or Sadri found in the states of Jharkhand, Bihar, Chhattisgarh, Odisha, Assam and Bengal in India. The presence of Rautia caste is also seen in countries like Nepal and Bangladesh.',
    ],
  },
  {
    id: 'lives',
    title: 'Lives',
    lead: 'The Rautia are found in the states of Jharkhand, Bihar, Chhattisgarh, Odisha, Assam and Bengal in India, and in Nepal and Bangladesh.',
    paragraphs: [
      'Their native language is Nagpuri, also called Sadri, and their mother-tongue culture is Sadani. Hindi, Odia and Bengali are also spoken.',
      'The community has several clans. Marriage is forbidden within same clan and allowed within different clans.',
    ],
  },
  {
    id: 'beliefs',
    title: 'Beliefs',
    lead: 'The Rautia follow Folk Hinduism.',
    paragraphs: [
      'Rautia is a Hindu Caste Community and Kshatriya Varna by its origin, and their culture is Sadani.',
    ],
  },
  {
    id: 'needs',
    title: 'Needs',
    lead: 'Rautia are included in the list of Other Backward Class in Jharkhand, Chhattisgarh and Odisha.',
    paragraphs: [
      'In 2016, The Dr Ram Dayal Munda Tribal Research Institute recommended inclusion of Rautia caste in Scheduled Tribe list. According to TRI, Rautia have primitive features and distinctive culture, and are backward in social, educational and economical aspects. The Government of Jharkhand sent the proposal to the Ministry of Tribal Affairs, Government of India.',
    ],
  },
];

export const PRAYER_POINTS: string[] = [
  'Pray that the tiny number of Rautia believers in India would grow and be established in the faith.',
  'Pray that many of the Rautia people will come to love God with their whole being and will walk in His ways.',
  'Pray that God will overthrow spiritual forces of darkness opposing the spread of His gospel among the Rautia people in India and Bangladesh.',
];

// Facts strip — Wikipedia only (same facts as the "From Wikipedia" section).
export const FACTS = [
  { label: 'Language', value: 'Nagpuri/Sadri (native); Hindi, Odia, Bengali (secondary)' },
  { label: 'Where they live', value: 'Jharkhand, Chhattisgarh, Bihar, Odisha — also Assam, Bengal, Nepal, Bangladesh' },
  { label: 'Religion', value: 'Folk Hinduism' },
  { label: 'Classification', value: 'Other Backward Class (Jharkhand, Chhattisgarh, Odisha)' },
];
