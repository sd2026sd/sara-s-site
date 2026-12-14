/* Shared behavior for every page: header and footer, language switch, catalog and Reserve lists, and the builder.
   PLACEHOLDERS: change the four values in CONFIG below. Everything else reads from them. */
const CONFIG = {
  emailDisplay: 'saradiamonds18@gmail.com', // shown on the site and receives contact form messages. From Sara: confirm final
  formEndpoint: '/api/contact',     // the Vercel function (api/contact.js) that emails Sara. Set to '' to make the form open the visitor's email app instead.
  showPrices: false                 // keep false until Sara's pricing is consistent. Prices live in data/items.json as "price".
};

(function () {
  const TWO = Math.PI * 2, DEG = 180 / Math.PI;
  let LANG = 'en';
  try { if (localStorage.getItem('atelierLang') === 'he') LANG = 'he'; } catch (e) {}

  /* ---------- all visible text, English and Hebrew ---------- */
  const T = {
    en: {
      brand: 'Sara Diamonds', brandSub: 'PRIVATE JEWELER', strip: 'Preview site: names, descriptions and contact details are placeholders.',
      navTennis: 'Tennis', navLux: 'Custom Luxury', navReserve: 'Reserve', navBuild: 'Build your own', navAbout: 'About',
      langBtn: 'עברית', langAria: 'Switch to Hebrew',
      heroEyebrow: 'Necklaces · Earrings · Bracelets', heroH1: 'Tennis jewelry, designed by you.',
      heroLead: 'Tennis necklaces, earrings and bracelets, alongside custom luxury jewelry. Every piece is built from your choices: gold color, diamond shape and size.',
      heroCta1: 'Build your piece', heroCta2: 'View collections',
      heroF1: 'Lab-grown and natural diamonds', heroF2: 'Yellow, white and rose gold', heroF3: 'Priced per order',
      teaserTennis: 'Tennis', teaserTennisP: 'Necklaces, earrings and bracelets in classic and modern styles.',
      teaserLux: 'Custom Luxury', teaserLuxP: 'Engagement rings and eternity bands, made around your story.',
      teaserReserve: 'Reserve', teaserReserveP: 'Specialty pieces in a class of their own.',
      teaserBuild: 'Build your own', teaserBuildP: 'Choose gold, stone, shape and size, then request a quote.',
      tennisEyebrow: 'Tennis', tennisH2: 'Tennis collections',
      tennisP: 'Necklaces, earrings and bracelets in classic and modern styles. Start from any piece and change it to suit you.',
      filterAria: 'Filter by category', fAll: 'All', fNeck: 'Necklaces', fEar: 'Earrings', fBrace: 'Bracelets', fLux: 'Custom Luxury',
      tagNecklace: 'Necklace', tagEarrings: 'Earrings', tagBracelet: 'Bracelet', tagEngagement: 'Engagement ring', tagEternity: 'Eternity ring',
      price: 'Priced per order', similar: 'Design something similar',
      luxEyebrow: 'Custom Luxury', luxH2: 'Luxury jewelry, designed with you',
      luxP: 'Engagement rings, eternity bands and one-of-a-kind pieces, created around your story, your stones and your budget.',
      l1t: 'Designed with you', l1p: 'From the first sketch to the final stone selection.',
      l2t: 'Your choice of stones', l2p: 'Lab-grown or natural diamonds, in any shape and size.',
      l3t: 'Made to order', l3p: 'Priced per commission, with a clear quote before I begin.',
      luxBtn1: 'Request a bespoke piece', luxBtn2: 'See Reserve designs',
      ringAlt: 'Oval diamond eternity band', shapesCap: 'Choose your shape: cushion, oval, emerald, marquise, heart or round.',
      resEyebrow: 'Reserve Collection', resH2: 'Reserve',
      resP: 'My specialty pieces, in a class above conventional jewelry and made in small numbers. Each one is a work in itself.',
      resManifesto: 'Here I set the rules of classic tennis aside. Every piece started with a single sketch and was built around one stone.',
      detailsReq: 'Details on request', inspired: 'Design inspired by this piece',
      buildEyebrow: 'Build your own', buildH2: 'Build your piece',
      buildP: 'Choose the type, gold color, stone and size. The preview updates as you go, and your summary comes to me as a quote request.',
      lgTennis: 'Tennis pieces', lgLux: 'Custom luxury', lgSetting: 'Setting style', lgMetal: 'Gold color', lgKarat: 'Gold purity',
      lgStone: 'Diamond type', lgShape: 'Diamond shape', lgQuality: 'Quality grade', lgNotes: 'Notes and ideas',
      notesPh: 'e.g. occasion, rough budget, inspiration', lgName: 'Name', lgPhone: 'Phone',
      prevAria: 'Preview', capPrev: 'Illustrative preview',
      quoteNote: "Pricing depends on your choices. Once you send the request, I'll reply with a quote.",
      copyBtn: 'Copy summary', copied: 'Summary copied.', copyManual: 'Select the text and copy it.',
      sent: 'Thank you. Your request was sent, and I will reply with a quote.',
      processEyebrow: 'Process', processH2: 'How it works',
      s1t: 'Choose or build', s1p: 'Start from a piece in the collection, or build one from scratch.',
      s2t: 'Quote and conversation', s2p: 'I reply with a quote, show options and confirm the details with you.',
      s3t: 'Making and delivery', s3p: 'The piece is made as agreed, then handed over in person or shipped.',
      aboutEyebrow: 'About', aboutH2: 'About',
      aboutP: "I'm a private jeweler. Every commission starts with a conversation about what matters to you: style, occasion and budget. From there I propose a design, show samples and make a piece that is right for you.",
      contactEyebrow: 'Contact', contactH2: 'Get in touch', kMail: 'Email', kAppt: 'Appointments', kApptV: 'By arrangement',
      kBtn: 'Request a quote', foot: 'Preview site. Contact details and copy are placeholders.', footPrivacy: 'Privacy Policy', footReturns: 'Returns & Exchanges', footShipping: 'Shipping & Delivery', footTerms: 'Terms of Use', menuAria: 'Menu', discover: 'Discover', ctaH: "Start with a conversation", ctaP: "Tell me what you have in mind and I'll come back with a personal quote.", footTag: 'Private jeweler. Tennis jewelry, custom luxury pieces and Reserve designs.', footExplore: 'Explore', mailBtn: 'Send request by email', mailSubject: 'Quote request', mailGeneral: 'Email me', footHome: 'Homepage', footSize: 'Size Guide', navContact: 'Contact', cfH: 'Contact', cfIntro1: 'For custom designs, size adjustments, requests or any questions please email', cfIntro2: 'or fill out the form below.', cfName: 'Name', cfEmail: 'Email', cfPhone: 'Phone', cfMsg: 'Comment', cfHow: 'How would you like me to contact you?', cfPrefEmail: 'Email', cfPrefPhone: 'Phone', cfPrefWa: 'WhatsApp', cfSubmit: 'Submit', cfSending: 'Sending…', cfThanks: 'Thank you. Your message was sent, and I will reply soon.', cfErr: 'Something went wrong. Please email me directly instead.', cfNeedPhone: 'Please add a phone number so I can reach you that way.', cfNeedFields: 'Please fill in your name, email and a message.', cfMailOpen: 'Your email app will open so you can send this message.', cfQuoteNote: 'Your piece details are included in the message.', cfBespoke: "Hi, I'd like to talk about a bespoke piece.",
      waHi: "Hi, I'd like a quote for a piece:", 
      waNotes: 'Notes', waName: 'Name', waPhone: 'Phone',
      inspPrefix: 'Inspired by: ', inspReserve: 'Inspired by Reserve ',
      rType: 'Type', rSetting: 'Setting', rGold: 'Gold', rDiamond: 'Diamond', rCenter: 'Center diamond', rTotal: 'Total weight', rQuality: 'Quality',
      lab: 'Lab-grown', nat: 'Natural', oLab: 'Lab-grown diamond', oNat: 'Natural diamond',
      tennisNecklace: 'Tennis necklace', tennisEarrings: 'Tennis earrings', tennisBracelet: 'Tennis bracelet',
      eternityRing: 'Eternity ring', engagementRing: 'Engagement ring',
      totalWeight: 'Total diamond weight', pairWeight: 'Total weight (pair)', centerWeight: 'Center diamond weight',
      necklaceLen: 'Necklace length', hoopDia: 'Hoop diameter', braceletLen: 'Bracelet length', ringSize: 'Ring size (US)',
      solitaire: 'Solitaire', halo: 'Halo', threeStone: 'Three-stone',
      qRec: 'Recommended (VS, G-H)', qPrem: 'Premium (VVS, E-F)', qAsk: "Let me help you decide",
      sizeUnsure: "Not sure, I'll help you measure",
      metalYellow: 'Yellow gold', metalWhite: 'White gold', metalRose: 'Rose gold',
      shapeRound: 'Round', shapeOval: 'Oval', shapeEmerald: 'Emerald', shapePear: 'Pear', shapePrincess: 'Princess',
      shapeCushion: 'Cushion', shapeMarquise: 'Marquise', shapeHeart: 'Heart'
    },
    he: {
      brand: 'Sara Diamonds', brandSub: 'תכשיטנית פרטית', strip: 'אתר תצוגה: שמות, תיאורים ופרטי קשר הם placeholder.',
      navTennis: 'טניס', navLux: 'יוקרה בעיצוב אישי', navReserve: 'Reserve', navBuild: 'בנו תכשיט', navAbout: 'אודות',
      langBtn: 'English', langAria: 'החלפה לאנגלית',
      heroEyebrow: 'שרשראות · עגילים · צמידים', heroH1: 'תכשיטי טניס, בעיצוב שלך.',
      heroLead: 'שרשראות, עגילים וצמידי טניס, לצד תכשיטי יוקרה בעיצוב אישי. כל תכשיט נבנה לפי הבחירות שלך: צבע הזהב, צורת היהלום והגודל.',
      heroCta1: 'בנו תכשיט', heroCta2: 'לקולקציות',
      heroF1: 'יהלומי מעבדה וטבעיים', heroF2: 'זהב צהוב, לבן ורוזה', heroF3: 'מחיר לפי הזמנה',
      teaserTennis: 'טניס', teaserTennisP: 'שרשראות, עגילים וצמידים בסגנון קלאסי ומודרני.',
      teaserLux: 'יוקרה בעיצוב אישי', teaserLuxP: 'טבעות אירוסין וטבעות אטרניטי, שנוצרות סביב הסיפור שלך.',
      teaserReserve: 'Reserve', teaserReserveP: 'יצירות מיוחדות במעמד משלהן.',
      teaserBuild: 'בנו תכשיט', teaserBuildP: 'בחרו זהב, אבן, צורה וגודל, ובקשו הצעת מחיר.',
      tennisEyebrow: 'טניס', tennisH2: 'קולקציות טניס',
      tennisP: 'שרשראות, עגילים וצמידים בסגנון קלאסי ומודרני. אפשר להתחיל מכל פריט ולשנות אותו.',
      filterAria: 'סינון לפי קטגוריה', fAll: 'הכל', fNeck: 'שרשראות', fEar: 'עגילים', fBrace: 'צמידים', fLux: 'יוקרה בעיצוב אישי',
      tagNecklace: 'שרשרת', tagEarrings: 'עגילים', tagBracelet: 'צמיד', tagEngagement: 'טבעת אירוסין', tagEternity: 'טבעת אטרניטי',
      price: 'מחיר לפי הזמנה', similar: 'לעיצוב דומה',
      luxEyebrow: 'יוקרה בעיצוב אישי', luxH2: 'תכשיטי יוקרה, בעיצוב משותף',
      luxP: 'טבעות אירוסין, טבעות אטרניטי ותכשיטים חד-פעמיים, שנוצרים סביב הסיפור שלך, האבנים שלך והתקציב שלך.',
      l1t: 'מעוצב איתך', l1p: 'מהסקיצה הראשונה ועד בחירת האבן.',
      l2t: 'האבנים שלך', l2p: 'יהלומי מעבדה או טבעיים, בכל צורה וגודל.',
      l3t: 'מיוצר בהזמנה', l3p: 'מחיר לפי הזמנה, עם הצעה ברורה לפני שמתחילים.',
      luxBtn1: 'בקשה לתכשיט בעיצוב אישי', luxBtn2: 'לעיצובי Reserve',
      ringAlt: 'טבעת אטרניטי עם יהלומי אובל', shapesCap: 'בחרו צורה: קושן, אובל, אמרלד, מרקיז, לב או עגול.',
      resEyebrow: 'Reserve Collection', resH2: 'Reserve',
      resP: 'היצירות המיוחדות שלי, ברמה גבוהה מהתכשיט המקובל ובכמות קטנה. כל יצירה היא עבודה בפני עצמה.',
      resManifesto: 'כאן אני משאירה את הכללים של הטניס הקלאסי בצד. כל חתיכה התחילה משרטוט אחד, ונבנתה סביב אבן אחת.',
      detailsReq: 'פרטים לפי בקשה', inspired: 'עיצוב בהשראתה',
      buildEyebrow: 'בנו תכשיט', buildH2: 'בנו את התכשיט שלכם',
      buildP: 'בחרו סוג, צבע זהב, אבן וגודל. התצוגה מתעדכנת, והסיכום מגיע אליי כבקשה להצעת מחיר.',
      lgTennis: 'תכשיטי טניס', lgLux: 'יוקרה בעיצוב אישי', lgSetting: 'סגנון שיבוץ', lgMetal: 'צבע זהב', lgKarat: 'טוהר הזהב',
      lgStone: 'סוג יהלום', lgShape: 'צורת יהלום', lgQuality: 'דרגת איכות', lgNotes: 'הערות ורעיונות',
      notesPh: 'למשל: אירוע, תקציב משוער, השראה', lgName: 'שם', lgPhone: 'טלפון',
      prevAria: 'תצוגה מקדימה', capPrev: 'תצוגה להמחשה',
      quoteNote: 'המחיר נקבע לפי הבחירות שלך. אחרי שתשלחו את הבקשה אחזור עם הצעה.',
      copyBtn: 'העתקת הסיכום', copied: 'הסיכום הועתק.', copyManual: 'סמנו את הטקסט והעתיקו אותו.',
      sent: 'תודה. הבקשה נשלחה, ואחזור אליכם עם הצעת מחיר.',
      processEyebrow: 'התהליך', processH2: 'איך זה עובד',
      s1t: 'בוחרים או בונים', s1p: 'מתחילים מפריט בקולקציה או בונים תכשיט מאפס.',
      s2t: 'הצעת מחיר ושיחה', s2p: 'אני חוזרת עם הצעה, מראה אפשרויות ומתאמת פרטים.',
      s3t: 'ייצור ומסירה', s3p: 'התכשיט נעשה לפי ההסכמות, ונמסר בפגישה או במשלוח.',
      aboutEyebrow: 'אודות', aboutH2: 'אודות',
      aboutP: 'אני תכשיטנית פרטית. כל עבודה מתחילה בשיחה על מה שחשוב לך: סגנון, אירוע ותקציב. משם אני מציעה עיצוב, מראה דוגמאות ומייצרת תכשיט שמתאים בדיוק לך.',
      contactEyebrow: 'יצירת קשר', contactH2: 'צרו קשר', kMail: 'מייל', kAppt: 'פגישות', kApptV: 'בתיאום מראש',
      kBtn: 'בקשת הצעת מחיר', foot: 'אתר תצוגה. פרטי הקשר והטקסטים הם placeholder.', footPrivacy: 'מדיניות פרטיות', footReturns: 'החזרות והחלפות', footShipping: 'משלוחים ואספקה', footTerms: 'תנאי שימוש', menuAria: 'תפריט', discover: 'גלו עוד', ctaH: 'התחילו בשיחה', ctaP: 'ספרו לי מה אתם מחפשים ואחזור אליכם עם הצעת מחיר אישית.', footTag: 'תכשיטנית פרטית. תכשיטי טניס, תכשיטי יוקרה בעיצוב אישי ועיצובי Reserve.', footExplore: 'גלו', mailBtn: 'שליחת הבקשה במייל', mailSubject: 'בקשת הצעת מחיר', mailGeneral: 'שלחו לי מייל', footHome: 'דף הבית', footSize: 'מדריך מידות', navContact: 'יצירת קשר', cfH: 'יצירת קשר', cfIntro1: 'לעיצובים בהתאמה אישית, התאמות מידה, בקשות או כל שאלה, כתבו לי בדוא"ל', cfIntro2: 'או מלאו את הטופס שלמטה.', cfName: 'שם', cfEmail: 'דוא"ל', cfPhone: 'טלפון', cfMsg: 'הודעה', cfHow: 'איך תרצו שאצור איתכם קשר?', cfPrefEmail: 'דוא"ל', cfPrefPhone: 'טלפון', cfPrefWa: 'וואטסאפ', cfSubmit: 'שליחה', cfSending: 'שולח…', cfThanks: 'תודה. ההודעה נשלחה, ואחזור אליכם בקרוב.', cfErr: 'משהו השתבש. אנא כתבו לי ישירות בדוא"ל.', cfNeedPhone: 'אנא הוסיפו מספר טלפון כדי שאוכל ליצור קשר בדרך זו.', cfNeedFields: 'אנא מלאו שם, דוא"ל והודעה.', cfMailOpen: 'אפליקציית הדוא"ל שלכם תיפתח כדי לשלוח את ההודעה.', cfQuoteNote: 'פרטי התכשיט כלולים בהודעה.', cfBespoke: 'שלום, אשמח לדבר על תכשיט בעיצוב אישי.',
      waHi: 'שלום, אשמח להצעת מחיר לתכשיט:', 
      waNotes: 'הערות', waName: 'שם', waPhone: 'טלפון',
      inspPrefix: 'בהשראת: ', inspReserve: 'בהשראת Reserve ',
      rType: 'סוג', rSetting: 'שיבוץ', rGold: 'זהב', rDiamond: 'יהלום', rCenter: 'יהלום מרכזי', rTotal: 'משקל כולל', rQuality: 'איכות',
      lab: 'מעבדה', nat: 'טבעי', oLab: 'יהלום מעבדה', oNat: 'יהלום טבעי',
      tennisNecklace: 'שרשרת טניס', tennisEarrings: 'עגילי טניס', tennisBracelet: 'צמיד טניס',
      eternityRing: 'טבעת אטרניטי', engagementRing: 'טבעת אירוסין',
      totalWeight: 'משקל יהלומים כולל', pairWeight: 'משקל כולל לזוג', centerWeight: 'משקל היהלום המרכזי',
      necklaceLen: 'אורך השרשרת', hoopDia: 'קוטר החישוק', braceletLen: 'אורך הצמיד', ringSize: 'מידת טבעת (US)',
      solitaire: 'סוליטר', halo: 'הילה', threeStone: 'שלוש אבנים',
      qRec: 'מומלץ (VS, G-H)', qPrem: 'פרימיום (VVS, E-F)', qAsk: 'אעזור לכם להחליט',
      sizeUnsure: 'לא בטוח/ה, אעזור לך למדוד',
      metalYellow: 'זהב צהוב', metalWhite: 'זהב לבן', metalRose: 'זהב רוזה',
      shapeRound: 'עגול', shapeOval: 'אובל', shapeEmerald: 'אמרלד', shapePear: 'אגס', shapePrincess: 'פרינסס',
      shapeCushion: 'קושן', shapeMarquise: 'מרקיז', shapeHeart: 'לב'
    }
  };
  const t = (k) => T[LANG][k] || k;
  const tx = (o) => (o && typeof o === 'object') ? o[LANG] : o;

  /* ---------- shared data ---------- */
  const METALS = {
    yellow: { a: '#B8862B', b: '#F7E3A1', c: '#D9A93A', k: 'metalYellow', sw: 'linear-gradient(135deg,#F7E3A1,#C9992F)' },
    white:  { a: '#8F979E', b: '#F6F8FA', c: '#C6CBD0', k: 'metalWhite',  sw: 'linear-gradient(135deg,#F6F8FA,#A9B0B7)' },
    rose:   { a: '#B07260', b: '#F8D6C8', c: '#D99C88', k: 'metalRose',   sw: 'linear-gradient(135deg,#F8D6C8,#C98873)' }
  };
  const SHAPES = {
    round:    { k: 'shapeRound',    d: 'M0,-1A1,1 0 1 1 0,1A1,1 0 1 1 0,-1Z' },
    oval:     { k: 'shapeOval',     d: 'M0,-1A.72,1 0 1 1 0,1A.72,1 0 1 1 0,-1Z' },
    emerald:  { k: 'shapeEmerald',  d: 'M-.5,-1L.5,-1L.78,-.72L.78,.72L.5,1L-.5,1L-.78,.72L-.78,-.72Z' },
    pear:     { k: 'shapePear',     d: 'M0,-1C.3,-.55 .8,-.1 .8,.38A.8,.62 0 0 1 -.8,.38C-.8,-.1 -.3,-.55 0,-1Z' },
    princess: { k: 'shapePrincess', d: 'M-.82,-.82H.82V.82H-.82Z' },
    cushion:  { k: 'shapeCushion',  d: 'M-.5,-.85H.5Q.85,-.85 .85,-.5V.5Q.85,.85 .5,.85H-.5Q-.85,.85 -.85,.5V-.5Q-.85,-.85 -.5,-.85Z' },
    marquise: { k: 'shapeMarquise', d: 'M0,-1Q1.2,0 0,1Q-1.2,0 0,-1Z' },
    heart:    { k: 'shapeHeart',    d: 'M0,.95C-1.1,.1 -.95,-.75 -.45,-.8C-.2,-.82 -.05,-.65 0,-.5C.05,-.65 .2,-.82 .45,-.8C.95,-.75 1.1,.1 0,.95Z' }
  };
  const TYPES = {
    necklace:   { k: 'tennisNecklace', carats: [3, 5, 8, 12, 16], cl: 'totalWeight', sl: 'necklaceLen', sizes: () => [40, 42, 45, 50].map(v => v + (LANG === 'he' ? ' ס"מ' : ' cm')), cd: 2, sd: 1, group: 'tennis' },
    earrings:   { k: 'tennisEarrings', carats: [1, 2, 3, 4, 6], cl: 'pairWeight', sl: 'hoopDia', sizes: () => [15, 20, 25, 30].map(v => v + (LANG === 'he' ? ' מ"מ' : ' mm')), cd: 2, sd: 1, group: 'tennis' },
    bracelet:   { k: 'tennisBracelet', carats: [2, 3, 5, 7, 10], cl: 'totalWeight', sl: 'braceletLen', sizes: () => [16, 17, 18, 19].map(v => v + (LANG === 'he' ? ' ס"מ' : ' cm')), cd: 2, sd: 1, group: 'tennis' },
    eternity:   { k: 'eternityRing', carats: [0.5, 1, 1.5, 2, 3], cl: 'totalWeight', sl: 'ringSize', sizes: ringSizes, cd: 2, sd: 2, group: 'lux' },
    engagement: { k: 'engagementRing', carats: [0.75, 1, 1.5, 2, 3, 4], cl: 'centerWeight', sl: 'ringSize', sizes: ringSizes, cd: 2, sd: 2, group: 'lux' }
  };
  function ringSizes() { return ['4', '5', '6', '7', '8', '9', t('sizeUnsure')]; }
  const SETTINGS = ['solitaire', 'halo', 'threeStone'];
  const QUAL = ['qRec', 'qPrem', 'qAsk'];

  /* ---------- illustration for the builder preview ---------- */
  let UID = 0;
  function defs(id, m) {
    return '<defs><linearGradient id="mt' + id + '" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="300">' +
      '<stop offset="0" stop-color="' + m.a + '"/><stop offset=".3" stop-color="' + m.b + '"/><stop offset=".6" stop-color="' + m.c + '"/><stop offset="1" stop-color="' + m.a + '"/></linearGradient>' +
      '<radialGradient id="st' + id + '" cx=".4" cy=".35" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#E4EFF8"/><stop offset="1" stop-color="#A9BBCD"/></radialGradient></defs>';
  }
  function stone(id, sh, px, py, s, rot) {
    const d = (SHAPES[sh] || SHAPES.round).d;
    return '<g transform="translate(' + px.toFixed(1) + ' ' + py.toFixed(1) + ') rotate(' + rot.toFixed(1) + ') scale(' + s.toFixed(2) + ')">' +
      '<path d="' + d + '" fill="url(#mt' + id + ')" stroke="url(#mt' + id + ')" stroke-width=".36" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="url(#st' + id + ')"/>' +
      '<path d="' + d + '" transform="scale(.55)" fill="rgba(255,255,255,.35)" stroke="rgba(110,130,150,.55)" stroke-width=".07"/>' +
      '<path d="M-.38,-.42L.12,-.7" stroke="#fff" stroke-width=".13" stroke-linecap="round" fill="none"/></g>';
  }
  function bez(P0, C, P1, u0) {
    const u = 1 - u0;
    return {
      x: u * u * P0[0] + 2 * u * u0 * C[0] + u0 * u0 * P1[0],
      y: u * u * P0[1] + 2 * u * u0 * C[1] + u0 * u0 * P1[1],
      a: Math.atan2(2 * u * (C[1] - P0[1]) + 2 * u0 * (P1[1] - C[1]), 2 * u * (C[0] - P0[0]) + 2 * u0 * (P1[0] - C[0])) * DEG
    };
  }
  function buildSVG(c, label) {
    const id = ++UID, m = METALS[c.metal || 'yellow'];
    const shapes = Array.isArray(c.shape) ? c.shape : [c.shape || 'round'];
    const ci = (c.ci == null) ? 0.5 : c.ci;
    const sh = (k) => shapes[k % shapes.length];
    const mt = 'url(#mt' + id + ')';
    let body = '', i, a, p, s;

    if (c.type === 'bracelet') {
      const cx = 200, cy = 150, rx = 150, ry = 64, n = 22, base = 10.5 * (0.8 + 0.45 * ci), arr = [];
      body += '<ellipse cx="' + cx + '" cy="' + (cy + 8) + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="15"/>';
      body += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + mt + '" stroke-width="15"/>';
      for (i = 0; i < n; i++) {
        a = i / n * TWO + 0.15;
        arr.push({ i: i, x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a), s: base * (0.8 + 0.2 * Math.sin(a)), r: Math.atan2(ry * Math.cos(a), -rx * Math.sin(a)) * DEG - 90 });
      }
      arr.sort((u, v) => u.y - v.y).forEach(q => { body += stone(id, sh(q.i), q.x, q.y, q.s, q.r); });
    } else if (c.type === 'earrings') {
      const er = 58, es = 5.2 * (0.85 + 0.45 * ci);
      [118, 282].forEach(ex => {
        body += '<circle cx="' + ex + '" cy="158" r="' + er + '" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="11"/>';
        body += '<circle cx="' + ex + '" cy="150" r="' + er + '" fill="none" stroke="' + mt + '" stroke-width="11"/>';
        body += '<circle cx="' + ex + '" cy="' + (150 - er - 14) + '" r="5" fill="' + mt + '"/>';
        for (i = 0; i < 16; i++) { a = i / 16 * TWO; body += stone(id, sh(i), ex + er * Math.cos(a), 150 + er * Math.sin(a), es, a * DEG); }
      });
    } else if (c.type === 'eternity') {
      const R = 88, n2 = 20, s2 = 7.6 * (0.85 + 0.4 * ci);
      body += '<circle cx="200" cy="158" r="' + R + '" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="17"/>';
      body += '<circle cx="200" cy="150" r="' + R + '" fill="none" stroke="' + mt + '" stroke-width="17"/>';
      for (i = 0; i < n2; i++) { a = i / n2 * TWO; body += stone(id, sh(i), 200 + R * Math.cos(a), 150 + R * Math.sin(a), s2, a * DEG); }
    } else if (c.type === 'necklace') {
      const P0 = [40, 70], C = [200, 330], P1 = [360, 70], n3 = 21, smax = 9.4 * (0.8 + 0.4 * ci);
      body += '<path d="M130,8L40,70M270,8L360,70" fill="none" stroke="' + mt + '" stroke-width="3" stroke-linecap="round"/>';
      body += '<path d="M40,70Q200,330 360,70" fill="none" stroke="' + mt + '" stroke-width="4"/>';
      for (i = 0; i < n3; i++) {
        a = 0.03 + 0.94 * i / (n3 - 1); p = bez(P0, C, P1, a);
        s = 4.2 + (smax - 4.2) * Math.pow(Math.sin(Math.PI * a), 1.5);
        body += stone(id, sh(i), p.x, p.y, s, p.a - 90);
      }
    } else if (c.type === 'engagement') {
      const cs = 22 * (0.75 + 0.7 * ci), cyc = 108 - cs * 0.55, set = c.setting || 'solitaire';
      body += '<circle cx="200" cy="203" r="80" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="13"/>';
      body += '<circle cx="200" cy="195" r="80" fill="none" stroke="' + mt + '" stroke-width="13"/>';
      if (set === 'halo') {
        const hr = cs * 1.3 + 4, hs = 2.4 + cs * 0.1;
        for (i = 0; i < 14; i++) { a = i / 14 * TWO; body += stone(id, 'round', 200 + hr * Math.cos(a), cyc + hr * Math.sin(a), hs, 0); }
      }
      if (set === 'threeStone') {
        body += stone(id, sh(0), 200 - cs * 1.5, cyc + cs * 0.25, cs * 0.55, 0);
        body += stone(id, sh(0), 200 + cs * 1.5, cyc + cs * 0.25, cs * 0.55, 0);
      }
      body += stone(id, sh(0), 200, cyc, cs, 0);
    }
    return '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '">' + defs(id, m) + body + '</svg>';
  }

  /* ---------- header and footer, injected on every page ---------- */
  const PAGES = [
    { id: 'tennis', href: 'tennis.html', k: 'navTennis' },
    { id: 'luxury', href: 'luxury.html', k: 'navLux' },
    { id: 'reserve', href: 'reserve.html', k: 'navReserve' },
    { id: 'build', href: 'build.html', k: 'navBuild' },
    { id: 'about', href: 'about.html', k: 'navAbout' },
    { id: 'contact', href: 'contact.html', k: 'navContact' }
  ];
  function renderChrome() {
    const page = document.body.dataset.page || '';
    const here = PAGES.map(p => '<a href="' + p.href + '"' + (p.id === page ? ' aria-current="page"' : '') + '>' + t(p.k) + '</a>').join('');
    const headerEl = document.getElementById('site-header');
    if (headerEl) headerEl.innerHTML =
      '<div class="strip"><div class="wrap">' + t('strip') + '</div></div>' +
      '<header><div class="wrap">' +
      '<button class="menu" id="menuBtn" type="button" aria-expanded="false" aria-controls="mainnav" aria-label="' + t('menuAria') + '"><span></span></button>' +
      '<a class="brand" href="index.html">' + t('brand') + '<small>' + t('brandSub') + '</small></a>' +
      '<button class="lang" id="langBtn" type="button" aria-label="' + t('langAria') + '">' + t('langBtn') + '</button>' +
      '<nav id="mainnav">' + here + '</nav>' +
      '</div></header>';
    const footEl = document.getElementById('site-footer');
    if (footEl) {
      const sfx = LANG === 'he' ? '-he' : '';
      footEl.innerHTML = '<footer><div class="wrap"><div class="fgrid">' +
        '<ul class="fcol">' +
          '<li><a href="index.html">' + t('footHome') + '</a></li>' +
          '<li><a href="about.html#about">' + t('aboutEyebrow') + '</a></li>' +
          '<li><a href="contact.html">' + t('contactEyebrow') + '</a></li>' +
        '</ul>' +
        '<ul class="fcol">' + PAGES.filter(p => ['tennis', 'luxury', 'reserve', 'build'].includes(p.id)).map(p => '<li><a href="' + p.href + '">' + t(p.k) + '</a></li>').join('') + '</ul>' +
        '<ul class="fcol">' +
          '<li><a href="size-guide' + sfx + '.html">' + t('footSize') + '</a></li>' +
          '<li><a href="shipping' + sfx + '.html">' + t('footShipping') + '</a></li>' +
          '<li><a href="returns' + sfx + '.html">' + t('footReturns') + '</a></li>' +
          '<li><a href="terms' + sfx + '.html">' + t('footTerms') + '</a></li>' +
          '<li><a href="privacy' + sfx + '.html">' + t('footPrivacy') + '</a></li>' +
        '</ul>' +
        '<div class="fright"><h4>' + t('contactH2') + '</h4><p>' + t('ctaP') + '</p>' +
          '<ul><li>' + t('kMail') + ': <span dir="ltr">' + CONFIG.emailDisplay + '</span></li></ul>' +
          '<a class="fcta" href="contact.html">' + t('kBtn') + '</a></div>' +
        '</div><div class="fbottom"><span>&copy; ' + new Date().getFullYear() + ' ' + t('brand') + '</span><span>' + t('foot') + '</span></div></div></footer>';
    }
    const btn = document.getElementById('langBtn');
    if (btn) btn.addEventListener('click', () => setLang(LANG === 'en' ? 'he' : 'en'));
    const mbtn = document.getElementById('menuBtn');
    if (mbtn) mbtn.addEventListener('click', () => {
      const h = mbtn.closest('header'); const open = h.classList.toggle('open');
      mbtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // Placeholders on contact details, from CONFIG
    document.querySelectorAll('[data-config]').forEach(el => {
      const key = el.getAttribute('data-config');
      if (CONFIG[key]) el.textContent = CONFIG[key];
    });
    document.querySelectorAll('[data-mail-link]').forEach(a => {
      a.href = 'mailto:' + CONFIG.emailDisplay + '?subject=' + encodeURIComponent(t('mailSubject'));
    });
  }

  /* ---------- static text (anything with data-t) ---------- */
  function applyText() {
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.getAttribute('data-t')); });
    document.querySelectorAll('[data-ta]').forEach(el => { el.setAttribute('aria-label', t(el.getAttribute('data-ta'))); });
    document.querySelectorAll('[data-alt]').forEach(el => { el.setAttribute('alt', t(el.getAttribute('data-alt'))); });
    document.querySelectorAll('[data-ph]').forEach(el => { const v = t(el.getAttribute('data-ph')); el.setAttribute('placeholder', v); el.setAttribute('aria-label', v); });
    const cm = document.getElementById('cfMsg'); if (cm && cm.dataset.key) cm.textContent = t(cm.dataset.key);
  }

  /* ---------- catalog (tennis and luxury pages) ---------- */
  let CUR = 'all';
  /* Price shown on a card. A piece shows its own price only when CONFIG.showPrices is on AND the piece has a price (see data/items.json). Otherwise: "Priced per order". */
  function priceLabel(it) {
    if (CONFIG.showPrices && it.price && typeof it.price.amount === 'number') {
      return it.price.amount.toLocaleString('en-US') + ' ' + (it.price.currency || '');
    }
    return t('price');
  }
  function catalogCard(it, i) {
    const tag = t('tag' + it.tag.charAt(0).toUpperCase() + it.tag.slice(1));
    return '<article class="card" data-c="' + it.category + '"><div class="plate"><img src="img/' + it.img + '.jpg" alt="' + tx(it.name) + '" loading="lazy"></div>' +
      '<div class="meta"><span class="tag">' + tag + '</span><h3>' + tx(it.name) + '</h3><span class="price">' + priceLabel(it) + '</span>' +
      '<button class="link" type="button" data-idx="' + i + '">' + t('similar') + '</button></div></article>';
  }
  function renderCatalog(data) {
    const el = document.getElementById('catalog');
    if (!el) return;
    el.innerHTML = data.catalog.map((it, i) => {
      if (el.dataset.only === 'tennis' && it.category === 'luxury') return '';
      if (el.dataset.only === 'luxury' && it.category !== 'luxury') return '';
      return catalogCard(it, i);
    }).join('');
    applyFilter();
  }
  function applyFilter() {
    document.querySelectorAll('#catalog .card').forEach(c => {
      c.hidden = !(CUR === 'all' || c.getAttribute('data-c') === CUR);
    });
  }
  document.addEventListener('click', (e) => {
    const f = e.target.closest('.filters .chip');
    if (f) {
      CUR = f.getAttribute('data-f');
      document.querySelectorAll('.filters .chip').forEach(c => c.setAttribute('aria-pressed', c === f ? 'true' : 'false'));
      applyFilter();
    }
  });

  /* ---------- reserve page ---------- */
  function renderReserve(data) {
    const el = document.getElementById('reserveGrid');
    if (!el) return;
    el.innerHTML = data.reserve.map((r, i) =>
      '<article class="rcard"><div class="plate"><img src="img/' + r.img + '.jpg" alt="' + r.name + '"></div>' +
      '<div class="no">' + r.no + '</div><h3>' + r.name + '</h3><p>' + tx(r.text) + '</p>' +
      '<p class="spec">' + t('detailsReq') + '</p>' +
      '<div style="margin-top:14px"><button class="link" type="button" data-res="' + i + '">' + t('inspired') + '</button></div></article>'
    ).join('');
  }

  /* ---------- luxury page media ---------- */
  function renderLuxMedia() {
    const el = document.getElementById('luxMedia');
    if (!el) return;
    el.innerHTML =
      '<figure><div class="ph"><video src="img/ring.mp4" poster="img/ring.jpg" autoplay muted loop playsinline preload="metadata" aria-label="' + t('ringAlt') + '"></video></div></figure>' +
      '<figure><div class="ph"><img src="img/shapes.jpg" alt="" loading="lazy"></div><figcaption>' + t('shapesCap') + '</figcaption></figure>';
  }

  /* ---------- home page video ---------- */
  function renderHero() {
    const el = document.getElementById('heroArt');
    if (!el) return;
    el.innerHTML = '<video src="img/hero.mp4" poster="img/hero.jpg" autoplay muted loop playsinline preload="auto" aria-label="' + (LANG === 'he' ? 'סרטון: עגילי אשכול יהלומים' : 'Video: cluster diamond earrings') + '"></video>';
  }

  /* ---------- builder ---------- */
  const S = { type: 'bracelet', metal: 'yellow', karat: '18', stone: 'lab', shape: 'round', cai: 2, szi: 1, setting: 'solitaire', quality: 'std', notes: '', name: '', phone: '' };
  let form = null;

  function radio(name, value, label, pre) {
    const checked = String(S[name]) === String(value) ? ' checked' : '';
    return '<label><input type="radio" name="' + name + '" value="' + value + '"' + checked + '><span class="opt">' + (pre || '') + label + '</span></label>';
  }
  function shapeIcon(k) {
    return '<svg viewBox="-1.15 -1.15 2.3 2.3" width="20" height="20" aria-hidden="true"><path d="' + SHAPES[k].d + '" fill="none" stroke="currentColor" stroke-width=".13" stroke-linejoin="round"/></svg>';
  }
  function buildStatic() {
    const typeGroups = (group) => Object.keys(TYPES).filter(k => TYPES[k].group === group).map(k => radio('type', k, t(TYPES[k].k))).join('');
    document.getElementById('g-type-t').innerHTML = typeGroups('tennis');
    document.getElementById('g-type-l').innerHTML = typeGroups('lux');
    document.getElementById('g-metal').innerHTML = Object.keys(METALS).map(k => radio('metal', k, t(METALS[k].k), '<i class="sw" style="background:' + METALS[k].sw + '"></i>')).join('');
    document.getElementById('g-karat').innerHTML = radio('karat', '14', '14K') + radio('karat', '18', '18K');
    document.getElementById('g-stone').innerHTML = radio('stone', 'lab', t('oLab')) + radio('stone', 'natural', t('oNat'));
    document.getElementById('g-shape').innerHTML = Object.keys(SHAPES).map(k => radio('shape', k, t(SHAPES[k].k), shapeIcon(k))).join('');
    document.getElementById('g-quality').innerHTML = QUAL.map((k, i) => radio('quality', ['std', 'prem', 'ask'][i], t(k))).join('');
  }
  function buildDyn() {
    const T2 = TYPES[S.type];
    document.getElementById('dyn-setting').innerHTML = S.type === 'engagement'
      ? '<fieldset><legend>' + t('lgSetting') + '</legend><div class="seg">' + SETTINGS.map((k, i) => radio('setting', ['solitaire', 'halo', 'threeStone'][i], t(k))).join('') + '</div></fieldset>'
      : '';
    document.getElementById('dyn-carat').innerHTML = '<fieldset><legend>' + t(T2.cl) + '</legend><div class="seg">' +
      T2.carats.map((c, i) => radio('cai', i, c + ' ct')).join('') + '</div></fieldset>';
    document.getElementById('dyn-size').innerHTML = '<fieldset><legend>' + t(T2.sl) + '</legend><div class="seg">' +
      T2.sizes().map((c, i) => radio('szi', i, c)).join('') + '</div></fieldset>';
  }
  function summaryRows() {
    const T2 = TYPES[S.type], rows = [];
    rows.push([t('rType'), t(T2.k)]);
    if (S.type === 'engagement') rows.push([t('rSetting'), t(SETTINGS[['solitaire', 'halo', 'threeStone'].indexOf(S.setting)] || 'solitaire')]);
    rows.push([t('rGold'), t(METALS[S.metal].k) + ' ' + S.karat + 'K']);
    rows.push([t('rDiamond'), (S.stone === 'lab' ? t('lab') : t('nat')) + ', ' + t(SHAPES[S.shape].k)]);
    rows.push([S.type === 'engagement' ? t('rCenter') : t('rTotal'), T2.carats[S.cai] + ' ct']);
    rows.push([t(T2.sl), T2.sizes()[S.szi]]);
    rows.push([t('rQuality'), t(QUAL[['std', 'prem', 'ask'].indexOf(S.quality)])]);
    return rows;
  }
  let LAST_QUOTE = null;
  function update() {
    const T2 = TYPES[S.type], ci = S.cai / (T2.carats.length - 1);
    const stage = document.getElementById('prevArt');
    const old = stage.querySelector('svg'); if (old) old.remove();
    stage.insertAdjacentHTML('afterbegin', buildSVG({ type: S.type, metal: S.metal, shape: S.shape, ci: ci, setting: S.setting }, t(T2.k)));
    document.getElementById('prevLabel').textContent = t(T2.k);
    const rows = summaryRows();
    document.getElementById('summary').innerHTML = rows.map(r => '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>').join('');
    const lines = [t('waHi')].concat(rows.map(r => '• ' + r[0] + ': ' + r[1]));
    if (S.notes.trim()) lines.push(t('waNotes') + ': ' + S.notes.trim());
    if (S.name.trim()) lines.push(t('waName') + ': ' + S.name.trim());
    if (S.phone.trim()) lines.push(t('waPhone') + ': ' + S.phone.trim());
    const txt = lines.join('\n');
    // One structured quote request. The contact form and the email button both use this summary.
    LAST_QUOTE = {
      version: 1,
      lang: LANG,
      kind: 'quote',
      config: { type: S.type, metal: S.metal, shape: S.shape, setting: S.setting, carat_index: S.cai, size_index: S.szi },
      contact: { name: S.name.trim(), phone: S.phone.trim() },
      notes: S.notes.trim(),
      summary: txt
    };
    const mailEl = document.getElementById('mail');
    if (mailEl) mailEl.href = 'mailto:' + CONFIG.emailDisplay + '?subject=' + encodeURIComponent(t('mailSubject')) + '&body=' + encodeURIComponent(txt);
    document.getElementById('copybox').value = txt;
  }
  function onBuilderChange(e) {
    const el = e.target;
    if (el.type !== 'radio') return;
    let v = el.value;
    if (el.name === 'cai' || el.name === 'szi') v = parseInt(v, 10);
    if (el.name === 'quality') v = ['std', 'prem', 'ask'][parseInt(el.value, 10)] || v;
    if (el.name === 'cai' || el.name === 'szi') v = parseInt(el.value, 10);
    S[el.name] = v;
    if (el.name === 'type') { S.cai = TYPES[v].cd; S.szi = TYPES[v].sd; buildDyn(); syncInputs(); }
    update();
  }
  function syncInputs() {
    if (!form) return;
    form.querySelectorAll('input[type=radio]').forEach(i => { i.checked = String(S[i.name]) === i.value; });
  }
  function loadPreset(cfg, note) {
    if (!form) return;
    const T2 = TYPES[cfg.type];
    S.type = cfg.type; S.metal = cfg.metal || S.metal;
    S.shape = Array.isArray(cfg.shape) ? cfg.shape[0] : (cfg.shape || S.shape);
    S.setting = cfg.setting || 'solitaire';
    S.cai = cfg.ci == null ? T2.cd : Math.round(cfg.ci * (T2.carats.length - 1));
    S.szi = T2.sd; S.notes = note || '';
    buildDyn(); syncInputs();
    document.getElementById('notes').value = S.notes;
    update();
    document.getElementById('builder').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }
  function initBuilder(data) {
    form = document.getElementById('form');
    if (!form) {
      // On a catalog or Reserve page: "Design something similar" sends the visitor to the builder with that piece preselected.
      document.addEventListener('click', (e) => {
        const b = e.target.closest('[data-idx],[data-res]');
        if (!b) return;
        const preset = b.hasAttribute('data-idx')
          ? { cfg: data.catalog[+b.getAttribute('data-idx')].builder, note: t('inspPrefix') + tx(data.catalog[+b.getAttribute('data-idx')].name) }
          : { cfg: data.reserve[+b.getAttribute('data-res')].builder, note: t('inspReserve') + data.reserve[+b.getAttribute('data-res')].name };
        try { sessionStorage.setItem('atelierPreset', JSON.stringify(preset)); } catch (err) {}
        window.location.href = 'build.html';
      });
      return;
    }
    buildStatic(); buildDyn(); update();
    // Arriving from a catalog piece: apply the saved preset once, after the controls exist.
    try {
      const saved = sessionStorage.getItem('atelierPreset');
      if (saved) { sessionStorage.removeItem('atelierPreset'); const p = JSON.parse(saved); loadPreset(p.cfg, p.note); }
    } catch (err) {}
    form.addEventListener('change', onBuilderChange);
    document.getElementById('notes').addEventListener('input', e => { S.notes = e.target.value; update(); });
    document.getElementById('copy').addEventListener('click', () => {
      const box = document.getElementById('copybox'), msg = document.getElementById('copyMsg');
      const fallback = () => { box.style.cssText = 'position:static;opacity:1;width:100%;height:120px;margin-top:8px'; box.focus(); box.select(); msg.textContent = t('copyManual'); };
      try { navigator.clipboard.writeText(box.value).then(() => { msg.textContent = t('copied'); }, fallback); } catch (e) { fallback(); }
    });
    // "Request a quote" takes the visitor to the contact form with the piece summary filled in.
    const quoteBtn = document.getElementById('quoteBtn');
    quoteBtn.addEventListener('click', () => {
      try { sessionStorage.setItem('sdQuote', JSON.stringify({ summary: LAST_QUOTE ? LAST_QUOTE.summary : '' })); } catch (e) {}
    });
    // "Design something similar" and "Inspired by" buttons load a preset into the builder.
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-idx],[data-res]');
      if (!b) return;
      if (b.hasAttribute('data-idx')) { const it = data.catalog[+b.getAttribute('data-idx')]; loadPreset(it.builder, t('inspPrefix') + tx(it.name)); }
      else { const r = data.reserve[+b.getAttribute('data-res')]; loadPreset(r.builder, t('inspReserve') + r.no + ' · ' + r.name); }
    });
  }

  /* ---------- contact form ---------- */
  function initContact() {
    const f = document.getElementById('contactForm');
    if (!f) return;
    const msg = document.getElementById('cfMsg'), note = document.getElementById('cfNote'), box = document.getElementById('cfText');
    // Prefill from the builder (saved piece summary) or from a "bespoke piece" link.
    try {
      const saved = sessionStorage.getItem('sdQuote');
      if (saved) { const q = JSON.parse(saved); if (q.summary) { box.value = q.summary; note.hidden = false; } }
    } catch (e) {}
    if (!box.value && /[?&]topic=bespoke/.test(location.search)) box.value = t('cfBespoke');
    const setStatus = (key, bad) => { msg.dataset.key = key || ''; msg.dataset.state = bad ? 'error' : 'ok'; msg.textContent = key ? t(key) : ''; };
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (f.botcheck && f.botcheck.checked) return; // spam trap: real visitors never tick this hidden box
      const v = Object.fromEntries(new FormData(f).entries());
      ['name', 'email', 'phone', 'message'].forEach(k => { v[k] = (v[k] || '').trim(); });
      if (!v.name || !v.email || !v.message) { setStatus('cfNeedFields', true); return; }
      if ((v.pref === 'phone' || v.pref === 'whatsapp') && !v.phone) { setStatus('cfNeedPhone', true); f.phone.focus(); return; }
      const prefLabel = { email: 'Email', phone: 'Phone', whatsapp: 'WhatsApp' }[v.pref] || 'Email';
      const body = ['Name: ' + v.name, 'Email: ' + v.email, 'Phone: ' + (v.phone || '-'), 'Preferred way to be contacted: ' + prefLabel, '', v.message].join('\n');
      // Fallback: open the visitor's email app with the message ready to send.
      const openMail = () => {
        setStatus('cfMailOpen', false);
        window.location.href = 'mailto:' + CONFIG.emailDisplay + '?subject=' + encodeURIComponent(t('mailSubject') + ': ' + v.name) + '&body=' + encodeURIComponent(body);
      };
      if (!CONFIG.formEndpoint) { openMail(); return; }
      const btn = f.querySelector('[type=submit]'); btn.disabled = true; setStatus('cfSending', false);
      try {
        const res = await fetch(CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ name: v.name, email: v.email, phone: v.phone, contact_preference: prefLabel, message: v.message })
        });
        if (res.status === 503) { openMail(); return; } // the email function is not set up yet: use the visitor's email app
        if (!res.ok) throw new Error('bad status');
        f.reset(); try { sessionStorage.removeItem('sdQuote'); } catch (e2) {}
        note.hidden = true; setStatus('cfThanks', false);
      } catch (err) { setStatus('cfErr', true); } finally { btn.disabled = false; }
    });
  }

  /* ---------- language ---------- */
  function setLang(l) {
    LANG = l;
    document.documentElement.setAttribute('lang', l);
    document.documentElement.setAttribute('dir', l === 'he' ? 'rtl' : 'ltr');
    try { localStorage.setItem('atelierLang', l); } catch (e) {}
    // Pages that exist in both languages (policies, size guide): switch to the matching page.
    const sib = document.body.dataset[l];
    if (sib && !location.pathname.endsWith('/' + sib)) { location.href = sib; return; }
    renderChrome(); applyText(); renderHero(); renderLuxMedia();
    if (window.SITE_DATA) { renderCatalog(window.SITE_DATA); renderReserve(window.SITE_DATA); }
    if (form) { buildStatic(); buildDyn(); syncInputs(); update(); }
  }

  /* ---------- start ---------- */
  function start(data) {
    window.SITE_DATA = data;
    // On a page that exists in only one language, the page's own language wins.
    const bd = document.body.dataset;
    if (bd.he && location.pathname.endsWith('/' + bd.he)) { LANG = 'he'; } else if (bd.en && location.pathname.endsWith('/' + bd.en)) { LANG = 'en'; }
    if (bd.en) { try { localStorage.setItem('atelierLang', LANG); } catch (e) {} }
    renderChrome(); applyText(); renderHero(); renderLuxMedia();
    renderCatalog(data); renderReserve(data); initBuilder(data); initContact();
    document.documentElement.setAttribute('lang', LANG);
    document.documentElement.setAttribute('dir', LANG === 'he' ? 'rtl' : 'ltr');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('video').forEach(v => { v.removeAttribute('autoplay'); v.pause(); });
    }
  }
  fetch('data/items.json').then(r => r.json()).then(start).catch(() => {
    // If the data file cannot be read (for example when the page is opened straight from disk), show a short note.
    const el = document.getElementById('catalog'); if (el) el.textContent = 'Could not load items.';
  });
})();
