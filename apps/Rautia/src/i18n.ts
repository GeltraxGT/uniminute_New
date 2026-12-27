// Rautia language support — English, Hindi, Odia.
//
// The English story text stays the single source of truth in
// data/content.ts; the Hindi and Odia versions below are translations
// of that same text. The story follows the Wikipedia article "Rautia"
// (rewritten 2026-12-27 on the owner's word; the earlier
// owner-supplied text was discarded). Meeting titles, summaries and
// media captions are user-entered data, so they stay exactly as the
// admin typed them in every language.

import {
  FACTS,
  PRAYER_POINTS,
  SECTIONS,
  type Section,
} from './data/content';

export type Lang = 'en' | 'hi' | 'or';

export const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'or', label: 'ଓଡ଼ିଆ' },
];

/** BCP 47 locale used for dates and times in each language. */
export const LOCALES: Record<Lang, string> = {
  en: 'en-GB',
  hi: 'hi-IN',
  or: 'or-IN',
};

export type UiStrings = {
  menu: string;
  close: string;
  navHistory: string;
  navLives: string;
  navBeliefs: string;
  navNeeds: string;
  navMeetings: string;
  navGallery: string;
  heroTitle: string;
  heroStandfirst: string;
  readStory: string;
  nextMeeting: string;
  countdownLabel: string;
  days: string;
  hrs: string;
  min: string;
  sec: string;
  prayerTitle: string;
  meetingsTitle: string;
  topicsHead: string;
  noMeeting: string;
  pastMeeting: string;
  galleryTitle: string;
  galleryEmpty: string;
  footerAbout: string;
  footerNote: string;
  language: string;
  docTitle: string;
  metaDescription: string;
  scrollExplore: string;
  wikiTitle: string;
  wikiNote: string;
  wikiIntro: string;
  wikiHistoryHead: string;
  wikiPresentHead: string;
  wikiClassHead: string;
  wikiHistoryA: string;
  wikiHistoryB: string;
  wikiPresent: string;
  wikiClassA: string;
  wikiClassB: string;
  wikiFacts: { label: string; value: string }[];
  wikiRefsHead: string;
  wikiRefs: string[];
  wikiCategories: string;
  wikiSource: string;
};

export const UI: Record<Lang, UiStrings> = {
  en: {
    menu: 'Menu',
    close: 'Close',
    navHistory: 'History',
    navLives: 'Lives',
    navBeliefs: 'Beliefs',
    navNeeds: 'Needs',
    navMeetings: 'Meetings',
    navGallery: 'Gallery',
    heroTitle: 'Rautia People',
    heroStandfirst:
      'A Hindu caste community of Kshatriya varna, whose mother-tongue culture is Sadani — Nagpuri, or Sadri — found across Jharkhand, Bihar, Chhattisgarh, Odisha, Assam and Bengal, and in Nepal and Bangladesh.',
    readStory: 'Read their story',
    nextMeeting: 'Next meeting',
    countdownLabel: 'Time until the next meeting',
    days: 'days',
    hrs: 'hrs',
    min: 'min',
    sec: 'sec',
    prayerTitle: 'Prayer Points',
    meetingsTitle: 'Meetings',
    topicsHead: 'What we can talk about',
    noMeeting: 'No meeting is scheduled yet. Check back soon.',
    pastMeeting: 'Past meeting',
    galleryTitle: 'Gallery',
    galleryEmpty:
      'No photos or videos yet. New ones appear here after each meeting.',
    footerAbout:
      'A small site about the Rautia people — their history, their lives, their beliefs, and what they need. Meetings and photos are kept up to date after each gathering.',
    footerNote:
      'Images on this site are illustrations, not photographs of named people. The story text follows the Wikipedia article “Rautia”.',
    language: 'Language',
    docTitle: 'Rautia — The Rautia People, History & Community',
    metaDescription:
      'The Rautia people of Bangladesh and northeast India — their history, lives, beliefs, needs, meetings and community.',
    scrollExplore: 'Scroll to Explore',
    wikiTitle: 'From Wikipedia',
    wikiNote: 'Not to be confused with the Raut (caste), a community of Chhattisgarh.',
    wikiIntro:
      'The Rautia/Routia is a Hindu Caste community and Kshatriya Varna by its origin. The Rautia Caste is an upper caste in its Sadan ethnic community and because of being a Sadan caste, the mother tongue culture is Sadani which is known as Nagpuri or Sadri found in the states of Jharkhand, Bihar, Chhattisgarh, Odisha, Assam and Bengal in India. The presence of Rautia caste is also seen in countries like Nepal and Bangladesh.',
    wikiHistoryHead: 'History',
    wikiPresentHead: 'Present circumstances',
    wikiClassHead: 'Official classification',
    wikiHistoryA:
      'In 1812 Jagirdar Bakhtar Say along with Parganait Mundal Singh rebelled against excessive tax imposition.',
    wikiHistoryB:
      'During British colonial rule, some Rautia populations migrated from their native state to Assam, Bengal, and Nepal seeking employment in tea gardens and became the natives of these states.',
    wikiPresent:
      'The community has several clans. Marriage is forbidden within same clan and allowed within different clans.',
    wikiClassA:
      'Rautia are included in list of Other Backward Class in Jharkhand, Chhattisgarh and Odisha.',
    wikiClassB:
      'In 2016, The Dr Ram Dayal Munda Tribal Research Institute recommended inclusion of Rautia caste in Scheduled Tribe list. According to TRI, Rautia have primitive features and distinctive culture, and are backward in social, educational and economical aspects. The Government of Jharkhand sent the proposal to the Ministry of Tribal Affairs, Government of India.',
    wikiFacts: [
      {
        label: 'Religions',
        value:
          'Folk Hinduism. Rautia is a Hindu Caste Community and Kshatriya Varna by its origin; their culture is Sadani.',
      },
      {
        label: 'Languages',
        value: 'Native language — Nagpuri/Sadri. Secondary language — Hindi, Odia, Bengali.',
      },
      { label: 'Country', value: 'India' },
      { label: 'Original state', value: 'Jharkhand, Chhattisgarh, Bihar, Odisha' },
    ],
    wikiRefsHead: 'References',
    wikiRefs: [
      'Abbasi, A. A. (2001). Dimensions of Human Cultures in Central India: Professor S.K. Tiwari Felicitation Volume. Sarup & Sons. p. 70. ISBN 81-7625-186-0.',
      'Orissa (India) (1966). Orissa District Gazetteers: Sundargarh. Superintendent, Orissa Government Press. p. 109.',
      '“शहीद मुंडल सिंह के गाँव में बुनियादी सुविधाओं का अभाव”. Jagran. Retrieved 2 April 2021.',
      'James George Frazer (2000). Totemism and Exogamy. Psychology Press. p. 392. ISBN 978-0700713387.',
      '“Central List of Castes under Category OBC for Jharkhand” (PDF). jharsewa. Retrieved 30 September 2022.',
      '“CENTRAL LIST OF OBCs FOR THE STATE OF CHHATTISGARH” (PDF). ncbc.nic. Retrieved 30 September 2022.',
      '“CENTRAL LIST OF OBCs FOR THE STATE OF ORISSA” (PDF). ncbc.nic. Retrieved 30 September 2022.',
      '“CM nod to include Rautia, Khangar castes in ST list”. dailypioneer. 15 July 2016. Retrieved 13 November 2019.',
    ],
    wikiCategories:
      'Categories: Indian castes · Social groups of Jharkhand · Social groups of Odisha · Ethnic groups in India',
    wikiSource: 'Source: Wikipedia — Rautia',
  },
  hi: {
    menu: 'मेनू',
    close: 'बंद करें',
    navHistory: 'इतिहास',
    navLives: 'जीवन',
    navBeliefs: 'मान्यताएँ',
    navNeeds: 'ज़रूरतें',
    navMeetings: 'बैठकें',
    navGallery: 'गैलरी',
    heroTitle: 'रौतिया लोग',
    heroStandfirst:
      'क्षत्रिय वर्ण मूल का एक हिंदू जाति समुदाय, जिसकी मातृभाषा संस्कृति सादानी है — नागपुरी, या सादरी — जो झारखंड, बिहार, छत्तीसगढ़, ओडिशा, असम और बंगाल में, और नेपाल व बांग्लादेश में पाया जाता है।',
    readStory: 'उनकी कहानी पढ़ें',
    nextMeeting: 'अगली बैठक',
    countdownLabel: 'अगली बैठक तक का समय',
    days: 'दिन',
    hrs: 'घंटे',
    min: 'मिनट',
    sec: 'सेकंड',
    prayerTitle: 'प्रार्थना के विषय',
    meetingsTitle: 'बैठकें',
    topicsHead: 'हम किन बातों पर चर्चा कर सकते हैं',
    noMeeting: 'अभी कोई बैठक तय नहीं है। जल्द ही फिर देखें।',
    pastMeeting: 'पिछली बैठक',
    galleryTitle: 'गैलरी',
    galleryEmpty:
      'अभी कोई फ़ोटो या वीडियो नहीं है। प्रत्येक बैठक के बाद नए यहाँ दिखेंगे।',
    footerAbout:
      'रौतिया लोगों के बारे में एक छोटी साइट — उनका इतिहास, उनका जीवन, उनकी मान्यताएँ, और उन्हें क्या चाहिए। प्रत्येक बैठक के बाद बैठकें और फ़ोटो अपडेट किए जाते हैं।',
    footerNote:
      'इस साइट की तस्वीरें चित्र हैं, नामित लोगों की फ़ोटोग्राफ़ नहीं। कहानी का पाठ विकिपीडिया लेख “रौतिया” का अनुसरण करता है।',
    language: 'भाषा',
    docTitle: 'रौतिया — रौतिया लोग, इतिहास और समुदाय',
    metaDescription:
      'बांग्लादेश और पूर्वोत्तर भारत के रौतिया लोग — उनका इतिहास, जीवन, मान्यताएँ, आवश्यकताएँ, सभाएँ और समुदाय।',
    scrollExplore: 'नीचे देखें',
    wikiTitle: 'विकिपीडिया से',
    wikiNote: 'रौत (जाति) से भ्रमित न हों, जो छत्तीसगढ़ का एक समुदाय है।',
    wikiIntro:
      'रौतिया/रौतिया एक हिंदू जाति समुदाय है और अपनी उत्पत्ति से क्षत्रिय वर्ण का है। रौतिया जाति अपने सादान जातीय समुदाय में एक उच्च जाति है और सादान जाति होने के कारण इनकी मातृभाषा संस्कृति सादानी है, जिसे नागपुरी या सादरी के नाम से जाना जाता है, जो भारत के झारखंड, बिहार, छत्तीसगढ़, ओडिशा, असम और बंगाल राज्यों में पाई जाती है। रौतिया जाति की उपस्थिति नेपाल और बांग्लादेश जैसे देशों में भी देखी जाती है।',
    wikiHistoryHead: 'इतिहास',
    wikiPresentHead: 'वर्तमान परिस्थितियाँ',
    wikiClassHead: 'आधिकारिक वर्गीकरण',
    wikiHistoryA:
      '1812 में जागीरदार बख्तर साय ने परगनैत मुंडल सिंह के साथ अत्यधिक कर लगाने के खिलाफ विद्रोह किया।',
    wikiHistoryB:
      'ब्रिटिश औपनिवेशिक शासन के दौरान, कुछ रौतिया आबादी अपने मूल राज्य से असम, बंगाल और नेपाल चली गई, वहाँ चाय बागानों में रोजगार की तलाश में, और उन राज्यों की निवासी बन गई।',
    wikiPresent:
      'इस समुदाय के कई गोत्र हैं। एक ही गोत्र में विवाह वर्जित है और अलग-अलग गोत्रों में विवाह की अनुमति है।',
    wikiClassA:
      'रौतिया झारखंड, छत्तीसगढ़ और ओडिशा में अन्य पिछड़ा वर्ग की सूची में शामिल हैं।',
    wikiClassB:
      '2016 में, डॉ. राम दयाल मुंडा जनजातीय शोध संस्थान ने रौतिया जाति को अनुसूचित जनजाति की सूची में शामिल करने की सिफारिश की। संस्थान के अनुसार, रौतिया में आदिम विशेषताएँ और विशिष्ट संस्कृति है, और वे सामाजिक, शैक्षिक और आर्थिक पहलुओं में पिछड़े हैं। झारखंड सरकार ने यह प्रस्ताव भारत सरकार के जनजातीय कार्य मंत्रालय को भेजा।',
    wikiFacts: [
      {
        label: 'धर्म',
        value:
          'लोक हिंदू धर्म। रौतिया एक हिंदू जाति समुदाय है और अपनी उत्पत्ति से क्षत्रिय वर्ण का है; इनकी संस्कृति सादानी है।',
      },
      {
        label: 'भाषाएँ',
        value: 'मातृभाषा — नागपुरी/सादरी। दूसरी भाषा — हिन्दी, ओड़िया, बंगाली।',
      },
      { label: 'देश', value: 'भारत' },
      { label: 'मूल राज्य', value: 'झारखंड, छत्तीसगढ़, बिहार, ओडिशा' },
    ],
    wikiRefsHead: 'संदर्भ',
    wikiRefs: [
      'Abbasi, A. A. (2001). Dimensions of Human Cultures in Central India: Professor S.K. Tiwari Felicitation Volume. Sarup & Sons. p. 70. ISBN 81-7625-186-0.',
      'Orissa (India) (1966). Orissa District Gazetteers: Sundargarh. Superintendent, Orissa Government Press. p. 109.',
      '“शहीद मुंडल सिंह के गाँव में बुनियादी सुविधाओं का अभाव”. Jagran. Retrieved 2 April 2021.',
      'James George Frazer (2000). Totemism and Exogamy. Psychology Press. p. 392. ISBN 978-0700713387.',
      '“Central List of Castes under Category OBC for Jharkhand” (PDF). jharsewa. Retrieved 30 September 2022.',
      '“CENTRAL LIST OF OBCs FOR THE STATE OF CHHATTISGARH” (PDF). ncbc.nic. Retrieved 30 September 2022.',
      '“CENTRAL LIST OF OBCs FOR THE STATE OF ORISSA” (PDF). ncbc.nic. Retrieved 30 September 2022.',
      '“CM nod to include Rautia, Khangar castes in ST list”. dailypioneer. 15 July 2016. Retrieved 13 November 2019.',
    ],
    wikiCategories:
      'श्रेणियाँ: भारतीय जातियाँ · झारखंड के सामाजिक समूह · ओडिशा के सामाजिक समूह · भारत के जातीय समूह',
    wikiSource: 'स्रोत: विकिपीडिया — रौतिया',
  },
  or: {
    menu: 'ମେନୁ',
    close: 'ବନ୍ଦ କରନ୍ତୁ',
    navHistory: 'ଇତିହାସ',
    navLives: 'ଜୀବନ',
    navBeliefs: 'ବିଶ୍ୱାସ',
    navNeeds: 'ଆବଶ୍ୟକତା',
    navMeetings: 'ବୈଠକ',
    navGallery: 'ଗ୍ୟାଲେରି',
    heroTitle: 'ରାଉତିଆ ଲୋକ',
    heroStandfirst:
      'କ୍ଷତ୍ରିୟ ବର୍ଣ୍ଣ ମୂଳର ଏକ ହିନ୍ଦୁ ଜାତି ସମୁଦାୟ, ଯାହାର ମାତୃଭାଷା ସଂସ୍କୃତି ସାଦାନୀ — ନାଗପୁରୀ, ବା ସାଦ୍ରୀ — ଯାହା ଝାଡ଼ଖଣ୍ଡ, ବିହାର, ଛତିଶଗଡ଼, ଓଡ଼ିଶା, ଆସାମ ଏବଂ ବଙ୍ଗଳାରେ, ଏବଂ ନେପାଳ ଓ ବାଂଲାଦେଶରେ ମିଳେ।',
    readStory: 'ସେମାନଙ୍କ କାହାଣୀ ପଢ଼ନ୍ତୁ',
    nextMeeting: 'ପରବର୍ତ୍ତୀ ବୈଠକ',
    countdownLabel: 'ପରବର୍ତ୍ତୀ ବୈଠକ ପର୍ଯ୍ୟନ୍ତ ସମୟ',
    days: 'ଦିନ',
    hrs: 'ଘଣ୍ଟା',
    min: 'ମିନିଟ୍',
    sec: 'ସେକେଣ୍ଡ',
    prayerTitle: 'ପ୍ରାର୍ଥନା ବିଷୟ',
    meetingsTitle: 'ବୈଠକ',
    topicsHead: 'ଆମେ କେଉଁ ବିଷୟରେ ଆଲୋଚନା କରିପାରିବା',
    noMeeting: 'ବର୍ତ୍ତମାନ କୌଣସି ବୈଠକ ନିର୍ଦ୍ଧାରିତ ହୋଇନାହିଁ। ଶୀଘ୍ର ପୁଣି ଦେଖନ୍ତୁ।',
    pastMeeting: 'ଗତ ବୈଠକ',
    galleryTitle: 'ଗ୍ୟାଲେରି',
    galleryEmpty:
      'ବର୍ତ୍ତମାନ କୌଣସି ଫଟୋ କିମ୍ବା ଭିଡିଓ ନାହିଁ। ପ୍ରତ୍ୟେକ ବୈଠକ ପରେ ନୂଆ ଏଠାରେ ଦେଖାଯିବ।',
    footerAbout:
      'ରାଉତିଆ ଲୋକଙ୍କ ବିଷୟରେ ଏକ ଛୋଟ ସାଇଟ୍ — ସେମାନଙ୍କ ଇତିହାସ, ଜୀବନ, ବିଶ୍ୱାସ ଏବଂ ସେମାନଙ୍କୁ କ’ଣ ଦରକାର। ପ୍ରତ୍ୟେକ ବୈଠକ ପରେ ବୈଠକ ଏବଂ ଫଟୋ ଅଦ୍ୟତନ କରାଯାଏ।',
    footerNote:
      'ଏହି ସାଇଟ୍‌ର ଚିତ୍ରଗୁଡ଼ିକ ଚିତ୍ରାଙ୍କନ, ନାମିତ ଲୋକଙ୍କ ଫଟୋଗ୍ରାଫ୍ ନୁହେଁ। କାହାଣୀର ପାଠ ଉଇକିପିଡ଼ିଆ ପ୍ରବନ୍ଧ “ରାଉତିଆ”କୁ ଅନୁସରଣ କରେ।',
    language: 'ଭାଷା',
    docTitle: 'ରାଉତିଆ — ରାଉତିଆ ଲୋକ, ଇତିହାସ ଏବଂ ସମୁଦାୟ',
    metaDescription:
      'ବାଂଲାଦେଶ ଏବଂ ଉତ୍ତର-ପୂର୍ବ ଭାରତର ରାଉତିଆ ଲୋକ — ସେମାନଙ୍କ ଇତିହାସ, ଜୀବନ, ବିଶ୍ୱାସ, ଆବଶ୍ୟକତା, ସଭା ଏବଂ ସମୁଦାୟ।',
    scrollExplore: 'ତଳକୁ ଦେଖନ୍ତୁ',
    wikiTitle: 'ଉଇକିପିଡ଼ିଆରୁ',
    wikiNote: 'ରାଉତ (ଜାତି) ସହିତ ଦ୍ୱନ୍ଦ୍ୱରେ ପଡ଼ନ୍ତୁ ନାହିଁ, ଯାହା ଛତିଶଗଡ଼ର ଏକ ସମୁଦାୟ।',
    wikiIntro:
      'ରାଉତିଆ/ରାଉତିଆ ଏକ ହିନ୍ଦୁ ଜାତି ସମୁଦାୟ ଏବଂ ଏହାର ଉତ୍ପତ୍ତିରୁ କ୍ଷତ୍ରିୟ ବର୍ଣ୍ଣର। ରାଉତିଆ ଜାତି ନିଜ ସାଦାନ ଜାତୀୟ ସମୁଦାୟରେ ଏକ ଉଚ୍ଚ ଜାତି ଏବଂ ସାଦାନ ଜାତି ହେବା କାରଣରୁ ସେମାନଙ୍କ ମାତୃଭାଷା ସଂସ୍କୃତି ସାଦାନୀ, ଯାହାକୁ ନାଗପୁରୀ ବା ସାଦ୍ରୀ କୁହାଯାଏ, ଯାହା ଭାରତର ଝାଡ଼ଖଣ୍ଡ, ବିହାର, ଛତିଶଗଡ଼, ଓଡ଼ିଶା, ଆସାମ ଏବଂ ବଙ୍ଗଳା ରାଜ୍ୟରେ ମିଳେ। ରାଉତିଆ ଜାତିର ଉପସ୍ଥିତି ନେପାଳ ଏବଂ ବାଂଲାଦେଶ ପରି ଦେଶମାନଙ୍କରେ ମଧ୍ୟ ଦେଖାଯାଏ।',
    wikiHistoryHead: 'ଇତିହାସ',
    wikiPresentHead: 'ବର୍ତ୍ତମାନ ପରିସ୍ଥିତି',
    wikiClassHead: 'ସରକାରୀ ବର୍ଗୀକରଣ',
    wikiHistoryA:
      '1812 ମସିହାରେ ଜାଗିରଦାର ବଖ୍ତର ସାୟ ପରଗନୈତ ମୁଣ୍ଡଲ ସିଂହଙ୍କ ସହିତ ଅତ୍ୟଧିକ କର ଆଦାୟ ବିରୁଦ୍ଧରେ ବିଦ୍ରୋହ କରିଥିଲେ।',
    wikiHistoryB:
      'ବ୍ରିଟିଶ ଔପନିବେଶିକ ଶାସନ ସମୟରେ, କିଛି ରାଉତିଆ ଲୋକ ନିଜ ମୂଳ ରାଜ୍ୟରୁ ଆସାମ, ବଙ୍ଗଳା ଏବଂ ନେପାଳକୁ ଯାଇ ସେଠାରେ ଚା ବଗିଚାରେ ରୋଜଗାର ଖୋଜିଲେ ଏବଂ ସେହି ରାଜ୍ୟମାନଙ୍କର ବାସିନ୍ଦା ହୋଇଗଲେ।',
    wikiPresent:
      'ଏହି ସମୁଦାୟର ଅନେକ ଗୋତ୍ର ଅଛି। ଏକା ଗୋତ୍ର ଭିତରେ ବିବାହ ନିଷେଧ ଏବଂ ଭିନ୍ନ ଗୋତ୍ର ମଧ୍ୟରେ ବିବାହକୁ ଅନୁମତି ଅଛି।',
    wikiClassA:
      'ରାଉତିଆମାନେ ଝାଡ଼ଖଣ୍ଡ, ଛତିଶଗଡ଼ ଏବଂ ଓଡ଼ିଶାରେ ଅନ୍ୟାନ୍ୟ ପଛୁଆ ବର୍ଗ ତାଲିକାରେ ଅଛନ୍ତି।',
    wikiClassB:
      '2016 ମସିହାରେ, ଡା. ରାମ ଦୟାଲ ମୁଣ୍ଡା ଆଦିବାସୀ ଗବେଷଣା ପ୍ରତିଷ୍ଠାନ ରାଉତିଆ ଜାତିକୁ ଅନୁସୂଚିତ ଜନଜାତି ତାଲିକାରେ ସାମିଲ କରିବାକୁ ସୁପାରିଶ କରିଥିଲା। ପ୍ରତିଷ୍ଠାନ ଅନୁସାରେ, ରାଉତିଆମାନଙ୍କର ଆଦିମ ବୈଶିଷ୍ଟ୍ୟ ଏବଂ ସ୍ୱତନ୍ତ୍ର ସଂସ୍କୃତି ଅଛି, ଏବଂ ସେମାନେ ସାମାଜିକ, ଶୈକ୍ଷିକ ଓ ଆର୍ଥିକ ଦିଗରେ ପଛୁଆ ଅଛନ୍ତି। ଝାଡ଼ଖଣ୍ଡ ସରକାର ଏହି ପ୍ରସ୍ତାବ ଭାରତ ସରକାରଙ୍କ ଜନଜାତୀୟ ବ୍ୟାପାର ମନ୍ତ୍ରଣାଳୟକୁ ପଠାଇଥିଲେ।',
    wikiFacts: [
      {
        label: 'ଧର୍ମ',
        value:
          'ଲୋକ ହିନ୍ଦୁ ଧର୍ମ। ରାଉତିଆ ଏକ ହିନ୍ଦୁ ଜାତି ସମୁଦାୟ ଏବଂ ଏହାର ଉତ୍ପତ୍ତିରୁ କ୍ଷତ୍ରିୟ ବର୍ଣ୍ଣର; ସେମାନଙ୍କ ସଂସ୍କୃତି ସାଦାନୀ।',
      },
      {
        label: 'ଭାଷା',
        value: 'ମାତୃଭାଷା — ନାଗପୁରୀ/ସାଦ୍ରୀ। ଦ୍ୱିତୀୟ ଭାଷା — ହିନ୍ଦୀ, ଓଡ଼ିଆ, ବଙ୍ଗଳା।',
      },
      { label: 'ଦେଶ', value: 'ଭାରତ' },
      { label: 'ମୂଳ ରାଜ୍ୟ', value: 'ଝାଡ଼ଖଣ୍ଡ, ଛତିଶଗଡ଼, ବିହାର, ଓଡ଼ିଶା' },
    ],
    wikiRefsHead: 'ଆଧାର',
    wikiRefs: [
      'Abbasi, A. A. (2001). Dimensions of Human Cultures in Central India: Professor S.K. Tiwari Felicitation Volume. Sarup & Sons. p. 70. ISBN 81-7625-186-0.',
      'Orissa (India) (1966). Orissa District Gazetteers: Sundargarh. Superintendent, Orissa Government Press. p. 109.',
      '“शहीद मुंडल सिंह के गाँव में बुनियादी सुविधाओं का अभाव”. Jagran. Retrieved 2 April 2021.',
      'James George Frazer (2000). Totemism and Exogamy. Psychology Press. p. 392. ISBN 978-0700713387.',
      '“Central List of Castes under Category OBC for Jharkhand” (PDF). jharsewa. Retrieved 30 September 2022.',
      '“CENTRAL LIST OF OBCs FOR THE STATE OF CHHATTISGARH” (PDF). ncbc.nic. Retrieved 30 September 2022.',
      '“CENTRAL LIST OF OBCs FOR THE STATE OF ORISSA” (PDF). ncbc.nic. Retrieved 30 September 2022.',
      '“CM nod to include Rautia, Khangar castes in ST list”. dailypioneer. 15 July 2016. Retrieved 13 November 2019.',
    ],
    wikiCategories:
      'ବର୍ଗସମୂହ: ଭାରତୀୟ ଜାତି · ଝାଡ଼ଖଣ୍ଡର ସାମାଜିକ ଗୋଷ୍ଠୀ · ଓଡ଼ିଶାର ସାମାଜିକ ଗୋଷ୍ଠୀ · ଭାରତର ଜାତୀୟ ଗୋଷ୍ଠୀ',
    wikiSource: 'ଉତ୍ସ: ଉଇକିପିଡ଼ିଆ — ରାଉତିଆ',
  },
};

export type SiteContent = {
  sections: Section[];
  prayerPoints: string[];
  facts: { label: string; value: string }[];
};

export const CONTENT: Record<Lang, SiteContent> = {
  en: {
    sections: SECTIONS,
    prayerPoints: PRAYER_POINTS,
    facts: FACTS,
  },
  hi: {
    sections: [
      {
        id: 'history',
        title: 'इतिहास',
        lead: '1812 में जागीरदार बख्तर साय ने परगनैत मुंडल सिंह के साथ अत्यधिक कर लगाने के खिलाफ विद्रोह किया।',
        paragraphs: [
          'ब्रिटिश औपनिवेशिक शासन के दौरान, कुछ रौतिया आबादी अपने मूल राज्य से असम, बंगाल और नेपाल चली गई, वहाँ चाय बागानों में रोजगार की तलाश में, और उन राज्यों की निवासी बन गई।',
          'रौतिया/रौतिया एक हिंदू जाति समुदाय है और अपनी उत्पत्ति से क्षत्रिय वर्ण का है। रौतिया जाति अपने सादान जातीय समुदाय में एक उच्च जाति है और सादान जाति होने के कारण इनकी मातृभाषा संस्कृति सादानी है, जिसे नागपुरी या सादरी के नाम से जाना जाता है, जो भारत के झारखंड, बिहार, छत्तीसगढ़, ओडिशा, असम और बंगाल राज्यों में पाई जाती है। रौतिया जाति की उपस्थिति नेपाल और बांग्लादेश जैसे देशों में भी देखी जाती है।',
        ],
      },
      {
        id: 'lives',
        title: 'जीवन',
        lead: 'रौतिया भारत के झारखंड, बिहार, छत्तीसगढ़, ओडिशा, असम और बंगाल राज्यों में, और नेपाल व बांग्लादेश में पाए जाते हैं।',
        paragraphs: [
          'इनकी मातृभाषा नागपुरी है, जिसे सादरी भी कहा जाता है, और इनकी मातृभाषा संस्कृति सादानी है। हिन्दी, ओड़िया और बंगाली भी बोली जाती हैं।',
          'इस समुदाय के कई गोत्र हैं। एक ही गोत्र में विवाह वर्जित है और अलग-अलग गोत्रों में विवाह की अनुमति है।',
        ],
      },
      {
        id: 'beliefs',
        title: 'मान्यताएँ',
        lead: 'रौतिया लोक हिंदू धर्म का पालन करते हैं।',
        paragraphs: [
          'रौतिया एक हिंदू जाति समुदाय है और अपनी उत्पत्ति से क्षत्रिय वर्ण का है, और इनकी संस्कृति सादानी है।',
        ],
      },
      {
        id: 'needs',
        title: 'ज़रूरतें',
        lead: 'रौतिया झारखंड, छत्तीसगढ़ और ओडिशा में अन्य पिछड़ा वर्ग की सूची में शामिल हैं।',
        paragraphs: [
          '2016 में, डॉ. राम दयाल मुंडा जनजातीय शोध संस्थान ने रौतिया जाति को अनुसूचित जनजाति की सूची में शामिल करने की सिफारिश की। संस्थान के अनुसार, रौतिया में आदिम विशेषताएँ और विशिष्ट संस्कृति है, और वे सामाजिक, शैक्षिक और आर्थिक पहलुओं में पिछड़े हैं। झारखंड सरकार ने यह प्रस्ताव भारत सरकार के जनजातीय कार्य मंत्रालय को भेजा।',
        ],
      },
    ],
    prayerPoints: [
      'प्रार्थना करें कि भारत में रौतिया विश्वासियों की छोटी संख्या बढ़े और विश्वास में स्थापित हो।',
      'प्रार्थना करें कि कई रौतिया लोग पूरे मन से परमेश्वर से प्रेम करें और उसके मार्गों पर चलें।',
      'प्रार्थना करें कि परमेश्वर भारत और बांग्लादेश में रौतिया लोगों के बीच अपने सुसमाचार के प्रसार का विरोध करने वाली अंधकार की आध्यात्मिक शक्तियों को परास्त करे।',
    ],
    facts: [
      { label: 'भाषा', value: 'नागपुरी/सादरी (मातृभाषा); हिन्दी, ओड़िया, बंगाली (दूसरी भाषा)' },
      { label: 'वे कहाँ रहते हैं', value: 'झारखंड, छत्तीसगढ़, बिहार, ओडिशा — असम, बंगाल, नेपाल, बांग्लादेश में भी' },
      { label: 'धर्म', value: 'लोक हिंदू धर्म' },
      { label: 'वर्गीकरण', value: 'अन्य पिछड़ा वर्ग (झारखंड, छत्तीसगढ़, ओडिशा)' },
    ],
  },
  or: {
    sections: [
      {
        id: 'history',
        title: 'ଇତିହାସ',
        lead: '1812 ମସିହାରେ ଜାଗିରଦାର ବଖ୍ତର ସାୟ ପରଗନୈତ ମୁଣ୍ଡଲ ସିଂହଙ୍କ ସହିତ ଅତ୍ୟଧିକ କର ଆଦାୟ ବିରୁଦ୍ଧରେ ବିଦ୍ରୋହ କରିଥିଲେ।',
        paragraphs: [
          'ବ୍ରିଟିଶ ଔପନିବେଶିକ ଶାସନ ସମୟରେ, କିଛି ରାଉତିଆ ଲୋକ ନିଜ ମୂଳ ରାଜ୍ୟରୁ ଆସାମ, ବଙ୍ଗଳା ଏବଂ ନେପାଳକୁ ଯାଇ ସେଠାରେ ଚା ବଗିଚାରେ ରୋଜଗାର ଖୋଜିଲେ ଏବଂ ସେହି ରାଜ୍ୟମାନଙ୍କର ବାସିନ୍ଦା ହୋଇଗଲେ।',
          'ରାଉତିଆ/ରାଉତିଆ ଏକ ହିନ୍ଦୁ ଜାତି ସମୁଦାୟ ଏବଂ ଏହାର ଉତ୍ପତ୍ତିରୁ କ୍ଷତ୍ରିୟ ବର୍ଣ୍ଣର। ରାଉତିଆ ଜାତି ନିଜ ସାଦାନ ଜାତୀୟ ସମୁଦାୟରେ ଏକ ଉଚ୍ଚ ଜାତି ଏବଂ ସାଦାନ ଜାତି ହେବା କାରଣରୁ ସେମାନଙ୍କ ମାତୃଭାଷା ସଂସ୍କୃତି ସାଦାନୀ, ଯାହାକୁ ନାଗପୁରୀ ବା ସାଦ୍ରୀ କୁହାଯାଏ, ଯାହା ଭାରତର ଝାଡ଼ଖଣ୍ଡ, ବିହାର, ଛତିଶଗଡ଼, ଓଡ଼ିଶା, ଆସାମ ଏବଂ ବଙ୍ଗଳା ରାଜ୍ୟରେ ମିଳେ। ରାଉତିଆ ଜାତିର ଉପସ୍ଥିତି ନେପାଳ ଏବଂ ବାଂଲାଦେଶ ପରି ଦେଶମାନଙ୍କରେ ମଧ୍ୟ ଦେଖାଯାଏ।',
        ],
      },
      {
        id: 'lives',
        title: 'ଜୀବନ',
        lead: 'ରାଉତିଆମାନେ ଭାରତର ଝାଡ଼ଖଣ୍ଡ, ବିହାର, ଛତିଶଗଡ଼, ଓଡ଼ିଶା, ଆସାମ ଏବଂ ବଙ୍ଗଳା ରାଜ୍ୟରେ, ଏବଂ ନେପାଳ ଓ ବାଂଲାଦେଶରେ ମିଳନ୍ତି।',
        paragraphs: [
          'ସେମାନଙ୍କ ମାତୃଭାଷା ନାଗପୁରୀ, ଯାହାକୁ ସାଦ୍ରୀ ମଧ୍ୟ କୁହାଯାଏ, ଏବଂ ସେମାନଙ୍କ ମାତୃଭାଷା ସଂସ୍କୃତି ସାଦାନୀ। ହିନ୍ଦୀ, ଓଡ଼ିଆ ଏବଂ ବଙ୍ଗଳା ମଧ୍ୟ କୁହାଯାଏ।',
          'ଏହି ସମୁଦାୟର ଅନେକ ଗୋତ୍ର ଅଛି। ଏକା ଗୋତ୍ର ଭିତରେ ବିବାହ ନିଷେଧ ଏବଂ ଭିନ୍ନ ଗୋତ୍ର ମଧ୍ୟରେ ବିବାହକୁ ଅନୁମତି ଅଛି।',
        ],
      },
      {
        id: 'beliefs',
        title: 'ବିଶ୍ୱାସ',
        lead: 'ରାଉତିଆମାନେ ଲୋକ ହିନ୍ଦୁ ଧର୍ମ ପାଳନ କରନ୍ତି।',
        paragraphs: [
          'ରାଉତିଆ ଏକ ହିନ୍ଦୁ ଜାତି ସମୁଦାୟ ଏବଂ ଏହାର ଉତ୍ପତ୍ତିରୁ କ୍ଷତ୍ରିୟ ବର୍ଣ୍ଣର, ଏବଂ ସେମାନଙ୍କ ସଂସ୍କୃତି ସାଦାନୀ।',
        ],
      },
      {
        id: 'needs',
        title: 'ଆବଶ୍ୟକତା',
        lead: 'ରାଉତିଆମାନେ ଝାଡ଼ଖଣ୍ଡ, ଛତିଶଗଡ଼ ଏବଂ ଓଡ଼ିଶାରେ ଅନ୍ୟାନ୍ୟ ପଛୁଆ ବର୍ଗ ତାଲିକାରେ ଅଛନ୍ତି।',
        paragraphs: [
          '2016 ମସିହାରେ, ଡା. ରାମ ଦୟାଲ ମୁଣ୍ଡା ଆଦିବାସୀ ଗବେଷଣା ପ୍ରତିଷ୍ଠାନ ରାଉତିଆ ଜାତିକୁ ଅନୁସୂଚିତ ଜନଜାତି ତାଲିକାରେ ସାମିଲ କରିବାକୁ ସୁପାରିଶ କରିଥିଲା। ପ୍ରତିଷ୍ଠାନ ଅନୁସାରେ, ରାଉତିଆମାନଙ୍କର ଆଦିମ ବୈଶିଷ୍ଟ୍ୟ ଏବଂ ସ୍ୱତନ୍ତ୍ର ସଂସ୍କୃତି ଅଛି, ଏବଂ ସେମାନେ ସାମାଜିକ, ଶୈକ୍ଷିକ ଓ ଆର୍ଥିକ ଦିଗରେ ପଛୁଆ ଅଛନ୍ତି। ଝାଡ଼ଖଣ୍ଡ ସରକାର ଏହି ପ୍ରସ୍ତାବ ଭାରତ ସରକାରଙ୍କ ଜନଜାତୀୟ ବ୍ୟାପାର ମନ୍ତ୍ରଣାଳୟକୁ ପଠାଇଥିଲେ।',
        ],
      },
    ],
    prayerPoints: [
      'ପ୍ରାର୍ଥନା କରନ୍ତୁ ଯେ ଭାରତରେ ଅଳ୍ପ ସଂଖ୍ୟକ ରାଉତିଆ ବିଶ୍ୱାସୀ ବୃଦ୍ଧି ପାଆନ୍ତୁ ଏବଂ ବିଶ୍ୱାସରେ ସ୍ଥାପିତ ହୁଅନ୍ତୁ।',
      'ପ୍ରାର୍ଥନା କରନ୍ତୁ ଯେ ଅନେକ ରାଉତିଆ ଲୋକ ସମ୍ପୂର୍ଣ୍ଣ ହୃଦୟରେ ପରମେଶ୍ୱରଙ୍କୁ ପ୍ରେମ କରନ୍ତୁ ଏବଂ ତାଙ୍କ ପଥରେ ଚାଲନ୍ତୁ।',
      'ପ୍ରାର୍ଥନା କରନ୍ତୁ ଯେ ପରମେଶ୍ୱର ଭାରତ ଏବଂ ବାଂଲାଦେଶରେ ରାଉତିଆ ଲୋକଙ୍କ ମଧ୍ୟରେ ତାଙ୍କ ସୁସମାଚାର ପ୍ରଚାରକୁ ବିରୋଧ କରୁଥିବା ଅନ୍ଧକାରର ଆଧ୍ୟାତ୍ମିକ ଶକ୍ତିଗୁଡ଼ିକୁ ପରାସ୍ତ କରନ୍ତୁ।',
    ],
    facts: [
      { label: 'ଭାଷା', value: 'ନାଗପୁରୀ/ସାଦ୍ରୀ (ମାତୃଭାଷା); ହିନ୍ଦୀ, ଓଡ଼ିଆ, ବଙ୍ଗଳା (ଦ୍ୱିତୀୟ ଭାଷା)' },
      { label: 'ସେମାନେ କେଉଁଠି ରହନ୍ତି', value: 'ଝାଡ଼ଖଣ୍ଡ, ଛତିଶଗଡ଼, ବିହାର, ଓଡ଼ିଶା — ଆସାମ, ବଙ୍ଗଳା, ନେପାଳ, ବାଂଲାଦେଶରେ ମଧ୍ୟ' },
      { label: 'ଧର୍ମ', value: 'ଲୋକ ହିନ୍ଦୁ ଧର୍ମ' },
      { label: 'ବର୍ଗୀକରଣ', value: 'ଅନ୍ୟାନ୍ୟ ପଛୁଆ ବର୍ଗ (ଝାଡ଼ଖଣ୍ଡ, ଛତିଶଗଡ଼, ଓଡ଼ିଶା)' },
    ],
  },
};
