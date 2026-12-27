// Rautia language support — English, Hindi, Odia.
//
// The English story text stays the single source of truth in
// data/content.ts (supplied by the site owner); the Hindi and Odia
// versions below are translations of that same text. Meeting titles,
// summaries and media captions are user-entered data, so they stay
// exactly as the admin typed them in every language.

import {
  FACTS,
  FESTIVALS,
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
  heroCaption: string;
  prayerTitle: string;
  meetingsTitle: string;
  topicsHead: string;
  noMeeting: string;
  pastMeeting: string;
  galleryTitle: string;
  galleryEmpty: string;
  diwaliCaption: string;
  footerAbout: string;
  footerNote: string;
  language: string;
  docTitle: string;
  scrollExplore: string;
  wikiTitle: string;
  wikiLead: string;
  wikiHistoryHead: string;
  wikiPresentHead: string;
  wikiClassHead: string;
  wikiHistory: string;
  wikiPresent: string;
  wikiClass: string;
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
      'Farmers of Bangladesh and northeast India — a people with a long history, a language of their own, and a village life that has barely changed in generations.',
    readStory: 'Read their story',
    nextMeeting: 'Next meeting',
    countdownLabel: 'Time until the next meeting',
    days: 'days',
    hrs: 'hrs',
    min: 'min',
    sec: 'sec',
    heroCaption: 'Rice and millet fields at harvest — illustration',
    prayerTitle: 'Prayer Points',
    meetingsTitle: 'Meetings',
    topicsHead: 'What we can talk about',
    noMeeting: 'No meeting is scheduled yet. Check back soon.',
    pastMeeting: 'Past meeting',
    galleryTitle: 'Gallery',
    galleryEmpty:
      'No photos or videos yet. New ones appear here after each meeting.',
    diwaliCaption: 'Diwali, the festival of lights — illustration',
    footerAbout:
      'A small site about the Rautia people — their history, their lives, their beliefs, and what they need. Meetings and photos are kept up to date after each gathering.',
    footerNote:
      'Images on this site are illustrations, not photographs of named people. The story text was supplied by the site owner.',
    language: 'Language',
    docTitle: 'Rautia — The Rautia People, History & Community',
    scrollExplore: 'Scroll to Explore',
    wikiTitle: 'From Wikipedia',
    wikiLead:
      'Rautia is a Hindu caste community of Kshatriya varna origin. Its mother-tongue culture is Sadani, known as Nagpuri or Sadri, found in Jharkhand, Bihar, Chhattisgarh, Odisha, Assam and Bengal — and in Nepal and Bangladesh too.',
    wikiHistoryHead: 'History',
    wikiPresentHead: 'Present circumstances',
    wikiClassHead: 'Official classification',
    wikiHistory:
      'In 1812, Jagirdar Bakhtar Say and Parganait Mundal Singh rebelled against excessive tax imposition. Under British rule, many Rautia migrated from their homeland to Assam, Bengal and Nepal to work in the tea gardens, and became natives of those states.',
    wikiPresent:
      'The community has several clans. Marriage within the same clan is forbidden; marriage between different clans is allowed.',
    wikiClass:
      'Rautia are listed as Other Backward Class in Jharkhand, Chhattisgarh and Odisha. In 2016, the Dr Ram Dayal Munda Tribal Research Institute recommended their inclusion in the Scheduled Tribe list, noting their primitive features, distinctive culture and social, educational and economic backwardness. Jharkhand sent the proposal to the Ministry of Tribal Affairs, Government of India.',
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
      'बांग्लादेश और पूर्वोत्तर भारत के किसान — एक लंबा इतिहास, अपनी एक भाषा, और गाँव का जीवन जो पीढ़ियों से लगभग नहीं बदला है।',
    readStory: 'उनकी कहानी पढ़ें',
    nextMeeting: 'अगली बैठक',
    countdownLabel: 'अगली बैठक तक का समय',
    days: 'दिन',
    hrs: 'घंटे',
    min: 'मिनट',
    sec: 'सेकंड',
    heroCaption: 'फसल के समय धान और बाजरे के खेत — चित्र',
    prayerTitle: 'प्रार्थना के विषय',
    meetingsTitle: 'बैठकें',
    topicsHead: 'हम किन बातों पर चर्चा कर सकते हैं',
    noMeeting: 'अभी कोई बैठक तय नहीं है। जल्द ही फिर देखें।',
    pastMeeting: 'पिछली बैठक',
    galleryTitle: 'गैलरी',
    galleryEmpty:
      'अभी कोई फ़ोटो या वीडियो नहीं है। प्रत्येक बैठक के बाद नए यहाँ दिखेंगे।',
    diwaliCaption: 'दीवाली, रोशनी का त्योहार — चित्र',
    footerAbout:
      'रौतिया लोगों के बारे में एक छोटी साइट — उनका इतिहास, उनका जीवन, उनकी मान्यताएँ, और उन्हें क्या चाहिए। प्रत्येक बैठक के बाद बैठकें और फ़ोटो अपडेट किए जाते हैं।',
    footerNote:
      'इस साइट की तस्वीरें चित्र हैं, नामित लोगों की फ़ोटोग्राफ़ नहीं। कहानी का पाठ साइट के मालिक ने दिया है।',
    language: 'भाषा',
    docTitle: 'रौतिया — रौतिया लोग, इतिहास और समुदाय',
    scrollExplore: 'नीचे देखें',
    wikiTitle: 'विकिपीडिया से',
    wikiLead:
      'रौतिया क्षत्रिय वर्ण मूल का एक हिंदू जाति समुदाय है। इसकी मातृभाषा संस्कृति सादानी है, जिसे नागपुरी या सादरी कहा जाता है, जो झारखंड, बिहार, छत्तीसगढ़, ओडिशा, असम और बंगाल में पाई जाती है — और नेपाल व बांग्लादेश में भी।',
    wikiHistoryHead: 'इतिहास',
    wikiPresentHead: 'वर्तमान परिस्थितियाँ',
    wikiClassHead: 'आधिकारिक वर्गीकरण',
    wikiHistory:
      '1812 में जागीरदार बख्तर साय और परगनैत मुंडल सिंह ने अत्यधिक कर लगाने के खिलाफ विद्रोह किया। ब्रिटिश शासन के दौरान कई रौतिया अपने मूल स्थान से असम, बंगाल और नेपाल चले गए और वहाँ चाय बागानों में काम करने लगे, और उन राज्यों के निवासी बन गए।',
    wikiPresent:
      'इस समुदाय के कई गोत्र हैं। एक ही गोत्र में विवाह वर्जित है; अलग-अलग गोत्रों के बीच विवाह की अनुमति है।',
    wikiClass:
      'रौतिया झारखंड, छत्तीसगढ़ और ओडिशा में अन्य पिछड़ा वर्ग की सूची में शामिल हैं। 2016 में डॉ. राम दयाल मुंडा जनजातीय शोध संस्थान ने उन्हें अनुसूचित जनजाति की सूची में शामिल करने की सिफारिश की, उनकी आदिम विशेषताओं, विशिष्ट संस्कृति और सामाजिक, शैक्षिक व आर्थिक पिछड़ेपन का हवाला देते हुए। झारखंड ने यह प्रस्ताव भारत सरकार के जनजातीय कार्य मंत्रालय को भेजा।',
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
      'ବାଂଲାଦେଶ ଏବଂ ଉତ୍ତର-ପୂର୍ବ ଭାରତର ଚାଷୀ — ଏକ ଦୀର୍ଘ ଇତିହାସ, ନିଜର ଏକ ଭାଷା, ଏବଂ ଗ୍ରାମୀଣ ଜୀବନ ଯାହା ପିଢ଼ି ପିଢ଼ି ଧରି ପ୍ରାୟ ବଦଳିନାହିଁ।',
    readStory: 'ସେମାନଙ୍କ କାହାଣୀ ପଢ଼ନ୍ତୁ',
    nextMeeting: 'ପରବର୍ତ୍ତୀ ବୈଠକ',
    countdownLabel: 'ପରବର୍ତ୍ତୀ ବୈଠକ ପର୍ଯ୍ୟନ୍ତ ସମୟ',
    days: 'ଦିନ',
    hrs: 'ଘଣ୍ଟା',
    min: 'ମିନିଟ୍',
    sec: 'ସେକେଣ୍ଡ',
    heroCaption: 'ଅମଳ ସମୟରେ ଧାନ ଓ ମାଣ୍ଡିଆ କ୍ଷେତ — ଚିତ୍ର',
    prayerTitle: 'ପ୍ରାର୍ଥନା ବିଷୟ',
    meetingsTitle: 'ବୈଠକ',
    topicsHead: 'ଆମେ କେଉଁ ବିଷୟରେ ଆଲୋଚନା କରିପାରିବା',
    noMeeting: 'ବର୍ତ୍ତମାନ କୌଣସି ବୈଠକ ନିର୍ଦ୍ଧାରିତ ହୋଇନାହିଁ। ଶୀଘ୍ର ପୁଣି ଦେଖନ୍ତୁ।',
    pastMeeting: 'ଗତ ବୈଠକ',
    galleryTitle: 'ଗ୍ୟାଲେରି',
    galleryEmpty:
      'ବର୍ତ୍ତମାନ କୌଣସି ଫଟୋ କିମ୍ବା ଭିଡିଓ ନାହିଁ। ପ୍ରତ୍ୟେକ ବୈଠକ ପରେ ନୂଆ ଏଠାରେ ଦେଖାଯିବ।',
    diwaliCaption: 'ଦୀପାବଳି, ଆଲୋକର ପର୍ବ — ଚିତ୍ର',
    footerAbout:
      'ରାଉତିଆ ଲୋକଙ୍କ ବିଷୟରେ ଏକ ଛୋଟ ସାଇଟ୍ — ସେମାନଙ୍କ ଇତିହାସ, ଜୀବନ, ବିଶ୍ୱାସ ଏବଂ ସେମାନଙ୍କୁ କ’ଣ ଦରକାର। ପ୍ରତ୍ୟେକ ବୈଠକ ପରେ ବୈଠକ ଏବଂ ଫଟୋ ଅଦ୍ୟତନ କରାଯାଏ।',
    footerNote:
      'ଏହି ସାଇଟ୍‌ର ଚିତ୍ରଗୁଡ଼ିକ ଚିତ୍ରାଙ୍କନ, ନାମିତ ଲୋକଙ୍କ ଫଟୋଗ୍ରାଫ୍ ନୁହେଁ। କାହାଣୀର ପାଠ ସାଇଟ୍ ମାଲିକଙ୍କ ଦ୍ୱାରା ଦିଆଯାଇଛି।',
    language: 'ଭାଷା',
    docTitle: 'ରାଉତିଆ — ରାଉତିଆ ଲୋକ, ଇତିହାସ ଏବଂ ସମୁଦାୟ',
    scrollExplore: 'ତଳକୁ ଦେଖନ୍ତୁ',
    wikiTitle: 'ଉଇକିପିଡ଼ିଆରୁ',
    wikiLead:
      'ରାଉତିଆ କ୍ଷତ୍ରିୟ ବର୍ଣ୍ଣ ମୂଳର ଏକ ହିନ୍ଦୁ ଜାତି ସମୁଦାୟ। ଏହାର ମାତୃଭାଷା ସଂସ୍କୃତି ସାଦାନୀ, ଯାହାକୁ ନାଗପୁରୀ ବା ସାଦ୍ରୀ କୁହାଯାଏ, ଯାହା ଝାଡ଼ଖଣ୍ଡ, ବିହାର, ଛତିଶଗଡ଼, ଓଡ଼ିଶା, ଆସାମ ଏବଂ ବଙ୍ଗଳାରେ ମିଳେ — ଏବଂ ନେପାଳ ଓ ବାଂଲାଦେଶରେ ମଧ୍ୟ।',
    wikiHistoryHead: 'ଇତିହାସ',
    wikiPresentHead: 'ବର୍ତ୍ତମାନ ପରିସ୍ଥିତି',
    wikiClassHead: 'ସରକାରୀ ବର୍ଗୀକରଣ',
    wikiHistory:
      '1812 ମସିହାରେ ଜାଗିରଦାର ବଖ୍ତର ସାୟ ଏବଂ ପରଗନୈତ ମୁଣ୍ଡଲ ସିଂହ ଅତ୍ୟଧିକ କର ଆଦାୟ ବିରୁଦ୍ଧରେ ବିଦ୍ରୋହ କରିଥିଲେ। ବ୍ରିଟିଶ ଶାସନ ସମୟରେ ଅନେକ ରାଉତିଆ ନିଜ ମାଟି ଛାଡ଼ି ଆସାମ, ବଙ୍ଗଳା ଏବଂ ନେପାଳକୁ ଯାଇ ଚା ବଗିଚାରେ କାମ କଲେ ଏବଂ ସେହି ରାଜ୍ୟମାନଙ୍କର ବାସିନ୍ଦା ହୋଇଗଲେ।',
    wikiPresent:
      'ଏହି ସମୁଦାୟର ଅନେକ ଗୋତ୍ର ଅଛି। ଏକା ଗୋତ୍ର ଭିତରେ ବିବାହ ନିଷେଧ; ଭିନ୍ନ ଗୋତ୍ର ମଧ୍ୟରେ ବିବାହକୁ ଅନୁମତି ଅଛି।',
    wikiClass:
      'ରାଉତିଆମାନେ ଝାଡ଼ଖଣ୍ଡ, ଛତିଶଗଡ଼ ଏବଂ ଓଡ଼ିଶାରେ ଅନ୍ୟାନ୍ୟ ପଛୁଆ ବର୍ଗ ତାଲିକାରେ ଅଛନ୍ତି। 2016 ମସିହାରେ ଡା. ରାମ ଦୟାଲ ମୁଣ୍ଡା ଆଦିବାସୀ ଗବେଷଣା ପ୍ରତିଷ୍ଠାନ ସେମାନଙ୍କୁ ଅନୁସୂଚିତ ଜନଜାତି ତାଲିକାରେ ସାମିଲ କରିବାକୁ ସୁପାରିଶ କରିଥିଲା, ସେମାନଙ୍କ ଆଦିମ ବୈଶିଷ୍ଟ୍ୟ, ସ୍ୱତନ୍ତ୍ର ସଂସ୍କୃତି ଏବଂ ସାମାଜିକ, ଶୈକ୍ଷିକ ଓ ଆର୍ଥିକ ପଛୁଆପଣକୁ ଦର୍ଶାଇ। ଝାଡ଼ଖଣ୍ଡ ଏହି ପ୍ରସ୍ତାବ ଭାରତ ସରକାରଙ୍କ ଜନଜାତୀୟ ବ୍ୟାପାର ମନ୍ତ୍ରଣାଳୟକୁ ପଠାଇଥିଲା।',
    wikiSource: 'ଉତ୍ସ: ଉଇକିପିଡ଼ିଆ — ରାଉତିଆ',
  },
};

export type SiteContent = {
  sections: Section[];
  prayerPoints: string[];
  festivals: { name: string; note: string }[];
  facts: { label: string; value: string }[];
};

export const CONTENT: Record<Lang, SiteContent> = {
  en: {
    sections: SECTIONS,
    prayerPoints: PRAYER_POINTS,
    festivals: FESTIVALS,
    facts: FACTS,
  },
  hi: {
    sections: [
      {
        id: 'history',
        title: 'परिचय और इतिहास',
        lead: 'रौतिया, या राउते, लोगों का एक छोटा समूह मध्य और उत्तरी बांग्लादेश में रहता है। इससे बहुत बड़ी आबादी पूर्वोत्तर भारत में रहती है।',
        paragraphs: [
          'परंपरा के अनुसार, वे एक जनजातीय सेना थे जिन्होंने एक राजकुमार की मदद की और अपनी सेवाओं के बदले में ज़मीन पाई। उनका नाम, रौतियास, का अर्थ है “छोटा राजपूत”। ज़मीन मिलने के बाद, उन्होंने खेती का पेशा अपना लिया, जिसे राजपूत की हैसियत से नीचे का काम माना जाता था।',
          'रौतिया मुख्य रूप से अन्य जातियों के साथ गाँवों में रहते हैं। वे अपने खेतों में धान, गेहूँ, बाजरा, गन्ना, सब्ज़ियाँ और फल उगाते हैं। कुछ रौतिया शहरों में चले गए हैं और फैक्टरी मज़दूर, लोक प्रशासक और दुकानदार जैसे अन्य काम अपना लिए हैं। कई रौतिया पढ़-लिख नहीं सकते। रौतिया की मुख्य भाषा हिंदी की एक बोली सादरी है। कई लोग बंगाली भी बोलते हैं, जो उस क्षेत्र की प्रमुख भाषा है जहाँ वे रहते हैं।',
        ],
      },
      {
        id: 'lives',
        title: 'उनका जीवन कैसा है?',
        lead: 'अधिकांश रौतिया लोग अपने पूर्वजों की तरह ही रहते हैं, बांग्लादेश की मिट्टी जोतते हुए।',
        paragraphs: [
          'उनके कई गाँवों में बिजली, साफ़ पानी या घर के अंदर शौचालय की सुविधा नहीं है। कई युवा रौतिया शिक्षा और आर्थिक अवसरों की तलाश में गाँव छोड़कर शहरों में चले गए हैं।',
          'कई रौतिया परिवारों में सबसे बड़ा बेटा पिता की सारी या आधी संपत्ति का उत्तराधिकारी होता है। बड़े भाई का कर्तव्य है कि वह अपने छोटे भाइयों को ज़मीन और संपत्ति दे। रौतिया आमतौर पर अपनी ही जाति में विवाह करते हैं। अक्सर वे अपने चचेरे भाई-बहनों से विवाह करते हैं। कभी-कभी वे बाहर के उन लोगों से भी विवाह करते हैं जिनका हिंदू जाति व्यवस्था में लगभग समान दर्जा होता है।',
          'रौतिया अपने मृतकों को दफ़नाते हैं। वे जन्म, विवाह और अंतिम संस्कार जैसे महत्वपूर्ण पारिवारिक अनुष्ठानों के लिए ब्राह्मणों को बुलाते हैं। जाति परिषदें उनके हितों की रक्षा करती हैं और कानूनी विवादों का निपटारा करती हैं।',
        ],
      },
      {
        id: 'beliefs',
        title: 'उनकी मान्यताएँ क्या हैं?',
        lead: 'रौतिया हिंदू धर्म, भारत का प्राचीन धर्म, के साथ-साथ लोक धर्म का पालन करते हैं।',
        paragraphs: [
          'रौतिया अपने पूर्वजों की पूजा करते हैं और अनुष्ठानों से बुरी आत्माओं को दूर रखने की कोशिश करते हैं। रौतिया हिंदू देवताओं की पूजा और सेवा करते हैं। हिंदू मानते हैं कि अनुष्ठान और अच्छे कर्म करके वे मोक्ष, यानी जन्म, मृत्यु और पुनर्जन्म के अंतहीन चक्र से मुक्ति, प्राप्त करेंगे। रौतिया हिंदू मंदिरों में जाते हैं और अपने देवताओं को प्रार्थना, भोजन, फूल और धूप अर्पित करते हैं। हिंदू धर्म के कई रूप हैं, जिनमें से प्रत्येक के अपने देवी-देवता और मान्यताएँ हैं।',
          'रौतिया लोगों के मुख्य वार्षिक त्योहार होली, रंगों का त्योहार, दीवाली, रोशनी का त्योहार, नवरात्रि, शरद ऋतु का उत्सव, और राम नवमी, राम का जन्मदिन हैं। बांग्लादेश के रौतिया लोगों में कोई ज्ञात विश्वासी नहीं है।',
        ],
      },
      {
        id: 'needs',
        title: 'उनकी ज़रूरतें क्या हैं?',
        lead: 'रौतिया को यीशु मसीह का जीवन बदलने वाला संदेश ऐसे तरीके से सुनने की ज़रूरत है जिसे वे समझ सकें।',
        paragraphs: [
          'उन्हें मसीह के प्रेम और दया को व्यावहारिक रूप से अपने सामने जीते हुए देखने की ज़रूरत है। उन्हें अपने बच्चों की शिक्षा में मदद और आधुनिक चिकित्सा तक पहुँच की ज़रूरत है।',
        ],
      },
    ],
    prayerPoints: [
      'प्रार्थना करें कि भारत में रौतिया विश्वासियों की छोटी संख्या बढ़े और विश्वास में स्थापित हो।',
      'प्रार्थना करें कि कई रौतिया लोग पूरे मन से परमेश्वर से प्रेम करें और उसके मार्गों पर चलें।',
      'प्रार्थना करें कि परमेश्वर भारत और बांग्लादेश में रौतिया लोगों के बीच अपने सुसमाचार के प्रसार का विरोध करने वाली अंधकार की आध्यात्मिक शक्तियों को परास्त करे।',
    ],
    festivals: [
      { name: 'होली', note: 'रंगों का त्योहार।' },
      { name: 'दीवाली', note: 'रोशनी का त्योहार।' },
      { name: 'नवरात्रि', note: 'शरद ऋतु का उत्सव।' },
      { name: 'राम नवमी', note: 'राम का जन्मदिन।' },
    ],
    facts: [
      { label: 'भाषा', value: 'सादरी, हिंदी की एक बोली — कई लोग बंगाली भी बोलते हैं' },
      { label: 'वे कहाँ रहते हैं', value: 'मध्य और उत्तरी बांग्लादेश, और पूर्वोत्तर भारत' },
      { label: 'आजीविका', value: 'धान, गेहूँ, बाजरा, गन्ना, सब्ज़ियाँ और फल' },
      { label: 'नाम', value: 'रौतिया का अर्थ है “छोटा राजपूत”' },
    ],
  },
  or: {
    sections: [
      {
        id: 'history',
        title: 'ପରିଚୟ ଏବଂ ଇତିହାସ',
        lead: 'ରାଉତିଆ ବା ରାଉତେ ଲୋକଙ୍କ ଏକ ଛୋଟ ଗୋଷ୍ଠୀ ମଧ୍ୟ ଏବଂ ଉତ୍ତର ବାଂଲାଦେଶରେ ରହନ୍ତି। ସେମାନଙ୍କଠାରୁ ବହୁତ ବଡ଼ ଜନସଂଖ୍ୟା ଉତ୍ତର-ପୂର୍ବ ଭାରତରେ ରହନ୍ତି।',
        paragraphs: [
          'ପରମ୍ପରା ଅନୁସାରେ, ସେମାନେ ଏକ ଆଦିବାସୀ ସେନା ଥିଲେ ଯେଉଁମାନେ ଜଣେ ରାଜକୁମାରଙ୍କୁ ସାହାଯ୍ୟ କରିଥିଲେ ଏବଂ ସେମାନଙ୍କ ସେବା ବଦଳରେ ଜମି ପାଇଥିଲେ। ସେମାନଙ୍କ ନାମ, ରାଉତିଆସ୍, ଅର୍ଥ ‘ଛୋଟ ରାଜପୁତ’। ଜମି ପାଇବା ପରେ ସେମାନେ ଚାଷ ପେଶା ଆପଣେଇଲେ, ଯାହାକୁ ରାଜପୁତଙ୍କ ମର୍ଯ୍ୟାଦା ତଳର କାମ ବୋଲି ମନେ କରାଯାଉଥିଲା।',
          'ରାଉତିଆମାନେ ମୁଖ୍ୟତଃ ଅନ୍ୟ ଜାତିମାନଙ୍କ ସହ ଗାଁରେ ରହନ୍ତି। ସେମାନେ ନିଜ କ୍ଷେତରେ ଧାନ, ଗହମ, ମାଣ୍ଡିଆ, ଆଖୁ, ପନିପରିବା ଏବଂ ଫଳ ଚାଷ କରନ୍ତି। କେତେକ ରାଉତିଆ ସହରକୁ ଯାଇ କାରଖାନା ଶ୍ରମିକ, ସରକାରୀ କର୍ମଚାରୀ ଏବଂ ଦୋକାନୀ ଭଳି ଅନ୍ୟ ପେଶା ଆପଣେଇଛନ୍ତି। ଅନେକ ରାଉତିଆ ପଢ଼ି ଲେଖି ପାରନ୍ତି ନାହିଁ। ରାଉତିଆଙ୍କ ମୁଖ୍ୟ ଭାଷା ହିନ୍ଦୀର ଏକ ଉପଭାଷା ସାଦ୍ରୀ। ଅନେକେ ବଙ୍ଗାଳୀ ମଧ୍ୟ କହନ୍ତି, ଯାହା ସେମାନେ ରହୁଥିବା ଅଞ୍ଚଳର ମୁଖ୍ୟ ଭାଷା।',
        ],
      },
      {
        id: 'lives',
        title: 'ସେମାନଙ୍କ ଜୀବନ କିପରି?',
        lead: 'ଅଧିକାଂଶ ରାଉତିଆ ଲୋକ ନିଜ ପୂର୍ବପୁରୁଷମାନଙ୍କ ପରି ବାଂଲାଦେଶର ମାଟି ଚାଷ କରି ରହନ୍ତି।',
        paragraphs: [
          'ସେମାନଙ୍କ ଅନେକ ଗାଁରେ ବିଜୁଳି, ପରିଷ୍କାର ପାଣି କିମ୍ବା ଘର ଭିତରେ ଶୌଚାଳୟ ନାହିଁ। ଅନେକ ଯୁବ ରାଉତିଆ ଶିକ୍ଷା ଏବଂ ଆର୍ଥିକ ସୁଯୋଗ ଖୋଜି ଗାଁ ଛାଡ଼ି ସହରକୁ ଯାଇଛନ୍ତି।',
          'ଅନେକ ରାଉତିଆ ପରିବାରରେ ଜ୍ୟେଷ୍ଠ ପୁଅ ପିତାଙ୍କ ସମସ୍ତ କିମ୍ବା ଅର୍ଦ୍ଧେକ ସମ୍ପତ୍ତିର ଉତ୍ତରାଧିକାରୀ ହୁଏ। ବଡ଼ ଭାଇର କର୍ତ୍ତବ୍ୟ ହେଉଛି ସାନ ଭାଇମାନଙ୍କୁ ଜମି ଏବଂ ସମ୍ପତ୍ତି ଦେବା। ରାଉତିଆମାନେ ସାଧାରଣତଃ ନିଜ ଜାତି ଭିତରେ ବିବାହ କରନ୍ତି। ଅନେକ ସମୟରେ ସେମାନେ ନିଜ ସମ୍ପର୍କୀୟଙ୍କୁ ବିବାହ କରନ୍ତି। ବେଳେବେଳେ ସେମାନେ ହିନ୍ଦୁ ଜାତି ବ୍ୟବସ୍ଥାରେ ପ୍ରାୟ ସମାନ ମର୍ଯ୍ୟାଦା ଥିବା ବାହାର ଲୋକଙ୍କୁ ମଧ୍ୟ ବିବାହ କରନ୍ତି।',
          'ରାଉତିଆମାନେ ମୃତକଙ୍କୁ କବର ଦିଅନ୍ତି। ସେମାନେ ଜନ୍ମ, ବିବାହ ଏବଂ ଶେଷକୃତ୍ୟ ଭଳି ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ପାରିବାରିକ ଅନୁଷ୍ଠାନ ପାଇଁ ବ୍ରାହ୍ମଣମାନଙ୍କୁ ଡାକନ୍ତି। ଜାତି ପରିଷଦ ସେମାନଙ୍କ ସ୍ୱାର୍ଥ ରକ୍ଷା କରେ ଏବଂ ଆଇନଗତ ବିବାଦର ସମାଧାନ କରେ।',
        ],
      },
      {
        id: 'beliefs',
        title: 'ସେମାନଙ୍କ ବିଶ୍ୱାସ କ’ଣ?',
        lead: 'ରାଉତିଆମାନେ ଭାରତର ପ୍ରାଚୀନ ଧର୍ମ ହିନ୍ଦୁ ଧର୍ମ ସହିତ ଲୋକ ଧର୍ମ ପାଳନ କରନ୍ତି।',
        paragraphs: [
          'ରାଉତିଆମାନେ ନିଜ ପୂର୍ବପୁରୁଷମାନଙ୍କୁ ପୂଜା କରନ୍ତି ଏବଂ ଅନୁଷ୍ଠାନ ଦ୍ୱାରା ଦୁଷ୍ଟ ଆତ୍ମାମାନଙ୍କୁ ଦୂରେଇ ରଖିବାକୁ ଚେଷ୍ଟା କରନ୍ତି। ରାଉତିଆମାନେ ହିନ୍ଦୁ ଦେବଦେବୀଙ୍କୁ ପୂଜା ଓ ସେବା କରନ୍ତି। ହିନ୍ଦୁମାନେ ବିଶ୍ୱାସ କରନ୍ତି ଯେ ଅନୁଷ୍ଠାନ ଏବଂ ସତ୍ କର୍ମ କରି ସେମାନେ ମୋକ୍ଷ, ଅର୍ଥାତ୍ ଜନ୍ମ, ମୃତ୍ୟୁ ଏବଂ ପୁନର୍ଜନ୍ମର ଅନନ୍ତ ଚକ୍ରରୁ ମୁକ୍ତି, ପାଇବେ। ରାଉତିଆମାନେ ହିନ୍ଦୁ ମନ୍ଦିରକୁ ଯାଆନ୍ତି ଏବଂ ନିଜ ଦେବତାମାନଙ୍କୁ ପ୍ରାର୍ଥନା, ଖାଦ୍ୟ, ଫୁଲ ଏବଂ ଧୂପ ଅର୍ପଣ କରନ୍ତି। ହିନ୍ଦୁ ଧର୍ମର ଅନେକ ରୂପ ଅଛି, ପ୍ରତ୍ୟେକର ନିଜ ଦେବଦେବୀ ଏବଂ ବିଶ୍ୱାସ ଅଛି।',
          'ରାଉତିଆ ଲୋକଙ୍କ ମୁଖ୍ୟ ବାର୍ଷିକ ପର୍ବଗୁଡ଼ିକ ହେଉଛି ହୋଲି, ରଙ୍ଗର ପର୍ବ, ଦୀପାବଳି, ଆଲୋକର ପର୍ବ, ନବରାତ୍ରି, ଶରତ ଋତୁର ଉତ୍ସବ, ଏବଂ ରାମ ନବମୀ, ରାମଙ୍କ ଜନ୍ମଦିନ। ବାଂଲାଦେଶର ରାଉତିଆ ଲୋକଙ୍କ ମଧ୍ୟରେ କୌଣସି ଜଣାଶୁଣା ବିଶ୍ୱାସୀ ନାହାଁନ୍ତି।',
        ],
      },
      {
        id: 'needs',
        title: 'ସେମାନଙ୍କ ଆବଶ୍ୟକତା କ’ଣ?',
        lead: 'ରାଉତିଆମାନଙ୍କୁ ଯୀଶୁ ଖ୍ରୀଷ୍ଟଙ୍କ ଜୀବନ ବଦଳାଇ ଦେଉଥିବା ବାର୍ତ୍ତା ଏପରି ଭାବରେ ଶୁଣିବାକୁ ଦରକାର ଯାହା ସେମାନେ ବୁଝିପାରିବେ।',
        paragraphs: [
          'ସେମାନଙ୍କୁ ଖ୍ରୀଷ୍ଟଙ୍କ ପ୍ରେମ ଏବଂ ଦୟା ବ୍ୟବହାରିକ ଭାବରେ ନିଜ ସାମ୍ନାରେ ଜୀବିତ ଦେଖିବାକୁ ଦରକାର। ସେମାନଙ୍କୁ ନିଜ ପିଲାମାନଙ୍କ ଶିକ୍ଷାରେ ସାହାଯ୍ୟ ଏବଂ ଆଧୁନିକ ଚିକିତ୍ସା ପାଇବାରେ ଦରକାର।',
        ],
      },
    ],
    prayerPoints: [
      'ପ୍ରାର୍ଥନା କରନ୍ତୁ ଯେ ଭାରତରେ ଅଳ୍ପ ସଂଖ୍ୟକ ରାଉତିଆ ବିଶ୍ୱାସୀ ବୃଦ୍ଧି ପାଆନ୍ତୁ ଏବଂ ବିଶ୍ୱାସରେ ସ୍ଥାପିତ ହୁଅନ୍ତୁ।',
      'ପ୍ରାର୍ଥନା କରନ୍ତୁ ଯେ ଅନେକ ରାଉତିଆ ଲୋକ ସମ୍ପୂର୍ଣ୍ଣ ହୃଦୟରେ ପରମେଶ୍ୱରଙ୍କୁ ପ୍ରେମ କରନ୍ତୁ ଏବଂ ତାଙ୍କ ପଥରେ ଚାଲନ୍ତୁ।',
      'ପ୍ରାର୍ଥନା କରନ୍ତୁ ଯେ ପରମେଶ୍ୱର ଭାରତ ଏବଂ ବାଂଲାଦେଶରେ ରାଉତିଆ ଲୋକଙ୍କ ମଧ୍ୟରେ ତାଙ୍କ ସୁସମାଚାର ପ୍ରଚାରକୁ ବିରୋଧ କରୁଥିବା ଅନ୍ଧକାରର ଆଧ୍ୟାତ୍ମିକ ଶକ୍ତିଗୁଡ଼ିକୁ ପରାସ୍ତ କରନ୍ତୁ।',
    ],
    festivals: [
      { name: 'ହୋଲି', note: 'ରଙ୍ଗର ପର୍ବ।' },
      { name: 'ଦୀପାବଳି', note: 'ଆଲୋକର ପର୍ବ।' },
      { name: 'ନବରାତ୍ରି', note: 'ଶରତ ଋତୁର ଉତ୍ସବ।' },
      { name: 'ରାମ ନବମୀ', note: 'ରାମଙ୍କ ଜନ୍ମଦିନ।' },
    ],
    facts: [
      { label: 'ଭାଷା', value: 'ସାଦ୍ରୀ, ହିନ୍ଦୀର ଏକ ଉପଭାଷା — ଅନେକେ ବଙ୍ଗାଳୀ ମଧ୍ୟ କହନ୍ତି' },
      { label: 'ସେମାନେ କେଉଁଠି ରହନ୍ତି', value: 'ମଧ୍ୟ ଓ ଉତ୍ତର ବାଂଲାଦେଶ, ଏବଂ ଉତ୍ତର-ପୂର୍ବ ଭାରତ' },
      { label: 'ଜୀବିକା', value: 'ଧାନ, ଗହମ, ମାଣ୍ଡିଆ, ଆଖୁ, ପନିପରିବା ଏବଂ ଫଳ' },
      { label: 'ନାମ', value: 'ରାଉତିଆର ଅର୍ଥ ‘ଛୋଟ ରାଜପୁତ’' },
    ],
  },
};
