// Static survivor-facing text in the four supported languages.
// !! The Amharic, Afaan Oromo and Tigrinya text below is a machine-drafted starting point.
// !! It MUST be reviewed by native speakers before real use (see blueprint, section 7).

export const LANGUAGE_NAMES = {
  en: 'English',
  am: 'Amharic (አማርኛ)',
  om: 'Afaan Oromo',
  ti: 'Tigrinya (ትግርኛ)',
};

export const SUGGESTED_QUESTIONS = {
  en: [
    'I want to understand my options.',
    'I need healthcare support.',
    'I want to speak with someone.',
    'I need legal assistance.',
    'I want to find nearby services.',
  ],
  am: [
    'አማራጮቼን መረዳት እፈልጋለሁ።',
    'የጤና ድጋፍ እፈልጋለሁ።',
    'ከአንድ ሰው ጋር መነጋገር እፈልጋለሁ።',
    'የሕግ እርዳታ እፈልጋለሁ።',
    'በአቅራቢያዬ ያሉ አገልግሎቶችን ማግኘት እፈልጋለሁ።',
  ],
  om: [
    'Filannoowwan koo hubachuu barbaada.',
    'Deeggarsa fayyaa nan barbaada.',
    "Nama tokko waliin haasa'uu barbaada.",
    'Gargaarsa seeraa nan barbaada.',
    'Tajaajiloota naannoo kootti argaman argachuu barbaada.',
  ],
  ti: [
    'ኣማራጺታተይ ክርደእ ደልየ።',
    'ናይ ጥዕና ደገፍ ደልየ።',
    'ምስ ሓደ ሰብ ክዛረብ ደልየ።',
    'ሕጋዊ ሓገዝ ደልየ።',
    'ኣብ ጥቓይ ዘለዉ ኣገልግሎታት ክረክብ ደልየ።',
  ],
};

// Shown when Gemini is unavailable. Real providers are still attached by the backend.
export const FALLBACK_REPLY = {
  en: 'The assistant is not available right now, but you can see support services below.',
  am: 'ረዳቱ ለጊዜው አይገኝም፤ ሆኖም ከታች ያሉትን የድጋፍ አገልግሎቶች ማየት ይችላሉ።',
  om: 'Gargaaraan yeroo ammaa hin argamu, garuu tajaajiloota deeggarsaa armaan gadii ilaaluu dandeessu.',
  ti: 'እቲ ሓጋዚ ሕጂ የለን፣ ግን ኣገልግሎታት ደገፍ ኣብ ታሕቲ ክትርእዩ ትኽእሉ።',
};

export const EMERGENCY_MESSAGE = {
  en: 'If you are in immediate danger, contact emergency services or go to a safe place now.',
  am: 'አፋጣኝ አደጋ ላይ ከሆኑ፣ አሁኑኑ የአስቸኳይ አገልግሎት ያነጋግሩ ወይም ወደ ደህንነቱ የተጠበቀ ቦታ ይሂዱ።',
  om: 'Yoo balaa battalatti jirtan, amma iyyuu tajaajila hatattamaa waamaa ykn iddoo nageenyaan eegame deemaa.',
  ti: 'ኣብ ህጹጽ ሓደጋ እንተ ኣለኹም፣ ሕጂ ህጹጽ ኣገልግሎት ደውሉ ወይ ናብ ውሑስ ቦታ ኪዱ።',
};

export const DISCLAIMER = {
  en: 'This assistant gives general information only. It is not medical or legal advice.',
  am: 'ይህ ረዳት አጠቃላይ መረጃ ብቻ ይሰጣል። የሕክምና ወይም የሕግ ምክር አይደለም።',
  om: 'Gargaaraan kun odeeffannoo waliigalaa qofa kenna. Gorsa fayyaa ykn seeraa miti.',
  ti: 'እዚ ሓጋዚ ሓፈሻዊ ሓበሬታ ጥራይ ይህብ። ናይ ሕክምናን ሕግን ምኽሪ ኣይኮነን።',
};
