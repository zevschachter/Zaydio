/** Shared blog post registry — source of truth for sitemap blog URLs and RSS feeds. */

/** Blog languages. EN lives under /blog/, the others under /<lang>/blog/. */
export type BlogLang = "en" | "es" | "hi" | "he";

export interface BlogPost {
  lang: BlogLang;
  /** Absolute path including trailing slash, e.g. /blog/slug/ */
  path: string;
  title: string;
  description: string;
  /** YYYY-MM-DD. For a scheduled post, the publishAt date in America/Los_Angeles. */
  datePublished: string;
  /**
   * Optional go-live instant, ISO 8601 with offset (e.g. 2026-12-16T08:00:00-08:00).
   * Until it passes, publish_gate.ts hides the post everywhere on the site.
   */
  publishAt?: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    lang: "en",
    path: "/blog/background-tv-toddler-play-study/",
    title:
      "Hullabaloo! How a TV Nobody's Watching Shortens Your Toddler's Play",
    description:
      "In a 2008 study, a game show nobody was watching cut 1- to 3-year-olds' play short. What the researchers found, and easy ways to turn the background noise down.",
    datePublished: "2026-12-30",
    publishAt: "2026-12-30T07:15:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/television-de-fondo-y-el-juego-infantil/",
    title:
      "¡Algarabía! Cómo una tele que nadie mira acorta el juego de tu hijo",
    description:
      "En un estudio de 2008, un concurso de tele que nadie miraba acortó el juego de niños de 1 a 3 años. Qué encontraron y cómo bajarle el volumen al ruido de fondo.",
    datePublished: "2026-12-30",
    publishAt: "2026-12-30T07:15:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/background-tv-aur-bacchon-ka-khel/",
    title:
      "हंगामा! जिस TV को कोई नहीं देख रहा, वह भी बच्चे का खेल छोटा कर देता है",
    description:
      "Background TV का असर: 2008 के एक अध्ययन में, जिस quiz show को कोई नहीं देख रहा था, उसने 1 से 3 साल के बच्चों का खेल छोटा कर दिया। क्या मिला और शोर कैसे घटाएँ।",
    datePublished: "2026-12-30",
    publishAt: "2026-12-30T07:15:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/televizia-bareka-umischak-peutim/",
    title:
      "המולה! איך טלוויזיה שאף אחד לא רואה מקצרת את המשחק של הפעוט",
    description:
      "במחקר מ-2008, שעשועון שאף אחד לא צפה בו קיצר את המשחק של ילדים בני שנה עד שלוש. מה החוקרים מצאו, ואיך מנמיכים את רעש הרקע בבית בלי רגשות אשמה ובלי דרמה.",
    datePublished: "2026-12-30",
    publishAt: "2026-12-30T07:15:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/making-music-with-your-baby/",
    title:
      "Kazoo Science: Why Making Music With Your Baby Beats Just Pressing Play",
    description:
      "Babies in a hands-on music class with a parent gestured more, were easier to soothe and kept more smiles than babies who just listened. Grab a kazoo!",
    datePublished: "2026-12-30",
    publishAt: "2026-12-30T00:15:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/hacer-musica-con-tu-bebe/",
    title:
      "Ciencia de kazoo: por qué hacer música con tu bebé le gana a solo darle play",
    description:
      "Los bebés que hicieron música en clase con sus papás usaron más gestos, se calmaban más fácil y conservaron más sonrisas que los que solo escuchaban.",
    datePublished: "2026-12-30",
    publishAt: "2026-12-30T00:15:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/baby-ke-saath-sangeet-banana/",
    title:
      "Kazoo वाला विज्ञान: baby के साथ संगीत बनाना सिर्फ़ गाना चलाने से बेहतर क्यों है",
    description:
      "जिन babies ने माता-पिता के साथ class में ख़ुद संगीत बनाया, उन्होंने ज़्यादा इशारे किए, जल्दी शांत हुए और ज़्यादा मुस्कुराए। बस सुनने वालों से बेहतर।",
    datePublished: "2026-12-30",
    publishAt: "2026-12-30T00:15:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/lenagen-yachad-im-hatinok/",
    title:
      "מדע הקאזו: למה לעשות מוזיקה עם התינוק עדיף על סתם ללחוץ Play",
    description:
      "תינוקות שעשו מוזיקה בחוג יחד עם הורה השתמשו ביותר מחוות, נרגעו בקלות רבה יותר ושמרו על יותר חיוכים מתינוקות שרק הקשיבו למוזיקה ברקע. קחו קאזו!",
    datePublished: "2026-12-30",
    publishAt: "2026-12-30T00:15:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/tickle-rhymes-help-babies-find-words/",
    title:
      "Tickle Time Is Word Time: How Touch Helps Babies Find Words",
    description:
      "Touch-and-say games like This Little Piggy may help babies find words. In a study, a touch timed with a word helped 4-month-olds pick it out of speech.",
    datePublished: "2026-12-29",
    publishAt: "2026-12-29T17:15:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/cosquillas-y-palabras-del-bebe/",
    title:
      "Hora de cosquillas, hora de palabras: cómo el tacto ayuda al bebé a encontrar palabras",
    description:
      "Juegos como Este dedito compró un huevito podrían ayudar al bebé a encontrar palabras. En un estudio, un toque a tiempo ayudó a bebés de 4 meses a lograrlo.",
    datePublished: "2026-12-29",
    publishAt: "2026-12-29T17:15:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/gudgudi-wale-khel-aur-baby-ke-shabd/",
    title:
      "गुदगुदी का वक्त, शब्दों का वक्त: छूने से baby को शब्द ढूँढने में कैसे मदद मिलती है",
    description:
      "Gudgudi wale khel baby को शब्द ढूँढने में मदद कर सकते हैं। एक स्टडी में शब्द के साथ सही समय पर छूने से 4 महीने के बच्चों ने वो शब्द पहचाना। ऐसे आज़माएँ।",
    datePublished: "2026-12-29",
    publishAt: "2026-12-29T17:15:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/digdugim-vemilim-letinok/",
    title:
      "זמן דגדוגים הוא זמן מילים: איך מגע עוזר לתינוקות למצוא מילים",
    description:
      "משחקי לגעת ולהגיד עשויים לעזור לתינוקות למצוא מילים. במחקר, מגע מתוזמן עם מילה עזר לתינוקות בני 4 חודשים לשלות אותה מתוך הדיבור. כך מנסים בבית.",
    datePublished: "2026-12-29",
    publishAt: "2026-12-29T17:15:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/timbre-babies-remember-how-songs-sound/",
    title:
      "Timbre: Why Your Child Knows It's the “Wrong Version” of Their Song",
    description:
      "Babies remembered not just a tune but its exact speed and instrument after a week of listening. What timbre is, what a study found, and games to try today.",
    datePublished: "2026-12-29",
    publishAt: "2026-12-29T10:15:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/timbre-los-bebes-recuerdan-como-suena-una-cancion/",
    title:
      "Timbre: por qué tu hijo sabe que es la “versión equivocada” de su canción",
    description:
      "Tras una semana de escucharla, los bebés recordaban la melodía, su velocidad y su instrumento. Qué es el timbre, qué halló el estudio y juegos para hoy.",
    datePublished: "2026-12-29",
    publishAt: "2026-12-29T10:15:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/timbre-baby-gaane-ki-awaaz-yaad-rakhta-hai/",
    title:
      "Timbre: आपका बच्चा अपने गाने का ‘ग़लत version’ तुरंत क्यों पकड़ लेता है",
    description:
      "एक हफ़्ता सुनने के बाद 6 महीने के बच्चों को धुन ही नहीं, उसकी रफ़्तार और instrument भी याद रहे। Timbre क्या है, study ने क्या पाया, और आज के खेल।",
    datePublished: "2026-12-29",
    publishAt: "2026-12-29T10:15:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/timbre-tinokot-zochrim-eich-shir-nishma/",
    title:
      "טמבר: למה הילד יודע שזו \"הגרסה הלא נכונה\" של השיר שלו",
    description:
      "אחרי שבוע של האזנה, תינוקות זכרו לא רק את המנגינה אלא גם את המהירות ואת הכלי שבו נוגנה. מה זה טמבר, מה מצא המחקר, ומשחקים שאפשר לנסות כבר היום.",
    datePublished: "2026-12-29",
    publishAt: "2026-12-29T10:15:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/ditty-songs-help-find-words/",
    title:
      "Ditty: Why a Silly Little Song Helps Words Pop Out (Science Says So)",
    description:
      "In a classic study, adults heard a made-up language spoken or sung and found its words only when it was sung. What it means and how to sing new words today.",
    datePublished: "2026-12-29",
    publishAt: "2026-12-29T03:15:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/tonadillas-para-aprender-palabras/",
    title:
      "Tonadilla: por qué una cancioncita tonta ayuda a encontrar las palabras (y la ciencia lo respalda)",
    description:
      "En un estudio clásico, adultos oyeron un idioma inventado hablado o cantado y solo hallaron sus palabras cantado. Qué significa y cómo cantar palabras hoy.",
    datePublished: "2026-12-29",
    publishAt: "2026-12-29T03:15:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/geet-se-shabd-pehchanna/",
    title:
      "छोटा-सा गीत, बड़ा काम: बुद्धू-सा गाना शब्दों को पहचानने में कैसे मदद करता है",
    description:
      "Geet se shabd seekhna: एक मशहूर अध्ययन में बड़ों ने नक़ली भाषा बोलकर और गाकर सुनी, शब्द सिर्फ़ गाने में मिले। इसका मतलब और आज नए शब्द गाने के तरीक़े।",
    datePublished: "2026-12-29",
    publishAt: "2026-12-29T03:15:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/pizmonim-limtziat-milim/",
    title:
      "פזמון קטן, עבודה גדולה: למה שיר מטופש עוזר למילים לקפוץ החוצה (והמדע מאשר)",
    description:
      "במחקר קלאסי מבוגרים שמעו שפה מומצאת מדוברת או מושרת, ומצאו את המילים רק כשהיא הושרה. מה זה אומר, ואיך לשיר מילים חדשות כבר היום עם הילדים בבית.",
    datePublished: "2026-12-29",
    publishAt: "2026-12-29T03:15:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/gobbledygook-how-babies-find-words/",
    title:
      "Gobbledygook! How Your Baby Finds Words in All That Nonstop Talk",
    description:
      "To a baby, all talk is one long gobbledygook. In a classic 1996 study, 8-month-olds found the words after just two minutes of listening. Here's how.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T20:15:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/galimatias-como-los-bebes-encuentran-palabras/",
    title:
      "¡Galimatías! Cómo tu bebé encuentra las palabras en medio de tanta charla",
    description:
      "Para un bebé, el habla es un galimatías sin espacios. En un estudio clásico de 1996, bebés de 8 meses hallaron las palabras tras solo dos minutos. Así lo hacen.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T20:15:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/baby-shabd-kaise-pehchante-hain/",
    title:
      "गिटपिट! इतनी लगातार बातों में आपका baby शब्द कैसे ढूँढ लेता है",
    description:
      "Baby के लिए हर बात एक लंबी गिटपिट है। 1996 की एक मशहूर study में 8 महीने के बच्चों ने सिर्फ़ दो मिनट सुनकर शब्द पहचान लिए। जानिए कैसे, और घर पर क्या करें।",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T20:15:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/eich-tinokot-motzim-milim/",
    title:
      "קשקוש! איך התינוק שלכם מוצא מילים בתוך כל הדיבור הבלתי פוסק",
    description:
      "לתינוק, כל דיבור הוא קשקוש אחד ארוך בלי רווחים. במחקר קלאסי מ-1996 תינוקות בני 8 חודשים זיהו מילים אחרי שתי דקות בלבד. ככה הם עושים את זה, ומה עוזר.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T20:15:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/lullabies-universal-language/",
    title:
      "Lullaby: The Song the Whole World Recognizes (Science Says So)",
    description:
      "Listeners in 60 countries heard songs from 86 societies and could tell which were lullabies. What a 2018 study found, and how to sing your own tonight.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T13:15:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/las-nanas-idioma-universal/",
    title:
      "Nana: la canción que todo el mundo reconoce (y la ciencia lo confirma)",
    description:
      "Canciones de cuna para dormir bebés: personas de 60 países reconocieron nanas de 86 sociedades. Qué halló un estudio de 2018 y cómo cantar la tuya esta noche.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T13:15:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/lori-duniya-ki-saanjhi-bhasha/",
    title:
      "लोरी: वह गाना जिसे पूरी दुनिया पहचानती है (विज्ञान भी यही कहता है)",
    description:
      "Baby lori क्यों काम करती है? 60 देशों के लोगों ने 86 समाजों के गाने सुनकर लोरियाँ पहचान लीं। 2018 की स्टडी, और बच्चे को सुलाने के लिए आज रात की लोरी।",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T13:15:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/shir-eres-safa-universalit/",
    title:
      "שיר ערש: השיר שכל העולם מזהה (והמדע מאשר)",
    description:
      "מאזינים ב-60 מדינות שמעו שירים קצרים מ-86 חברות וזיהו את שירי הערש בלי להבין מילה. מה מצא מחקר מ-2018, ומה בדיוק הופך שיר ערש לשיר ערש בכל מקום בעולם.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T13:15:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/babies-dance-to-music-study/",
    title:
      "Babies Boogie Before They Can Walk: Why Your Kitchen Dance Party Is Science",
    description:
      "Babies bounce to music before they can walk. A study of 120 infants found they moved more to music than to speech, and the best movers smiled more.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T06:15:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/los-bebes-bailan-con-la-musica/",
    title:
      "Los bebés bailan antes de caminar: por qué tu fiesta de baile en la cocina es ciencia",
    description:
      "Los bebés bailan antes de caminar. Un estudio con 120 bebés encontró que se movían más con música que con palabras, y los que mejor bailaban sonreían más.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T06:15:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/baby-music-par-kyon-nachte-hain/",
    title:
      "Baby चलने से पहले ही नाचने लगते हैं: रसोई की dance party असल में विज्ञान है",
    description:
      "Babies चलने से पहले ही संगीत पर झूमते हैं। 120 babies की रिसर्च में वे बातचीत से ज़्यादा संगीत पर हिले, और ताल में हिलने वाले ज़्यादा मुस्कुराए।",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T06:15:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/tinokot-rokdim-lemusika/",
    title:
      "תינוקות רוקדים עוד לפני שהם הולכים: למה מסיבת הריקודים במטבח היא מדע",
    description:
      "תינוקות רוקדים עוד לפני שהם הולכים. במחקר על 120 תינוקות הם זזו יותר למוזיקה מאשר לדיבור, ואלה שזזו בקצב טוב יותר חייכו יותר. ככה תנסו את זה בבית.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T06:15:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/giggle-laughing-babies-learn/",
    title:
      "Giggle Science: Toddlers Who Laughed Learned a New Trick",
    description:
      "In a 2016 study, 15 of 16 toddlers who giggled at a silly demo copied a brand-new rake trick. Few others did. What it means, plus playful ideas to try today.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T03:17:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/hacer-reir-al-bebe-y-aprender/",
    title:
      "¡Risitas! Los niños que se rieron aprendieron un truco nuevo",
    description:
      "¿Hacer reír al bebé lo ayuda a aprender? En un estudio de 2016, 15 de 16 niños que se rieron con una demostración chistosa copiaron un truco nuevo. Ideas hoy.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T03:17:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/baby-ko-hasana-aur-seekhna/",
    title:
      "खिलखिलाहट का कमाल: जो बच्चे हँसे, उन्होंने नई trick सीख ली",
    description:
      "Baby ko hasane ka tarika सीखने में भी मदद करता है? 2016 की एक स्टडी में मज़ेदार demo पर हँसने वाले 16 में से 15 बच्चों ने नई trick कर दिखाई। आज ऐसे खेलें।",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T03:17:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/tzchok-velemida-etzel-peutim/",
    title:
      "כוחו של צחקוק: פעוטות שצחקו למדו טריק חדש",
    description:
      "במחקר מ-2016, 15 מתוך 16 פעוטות שצחקו מהדגמה מצחיקה העתיקו טריק חדש לגמרי עם מגרפה. רק מעטים מהאחרים הצליחו. מה זה אומר, ורעיונות שובבים לנסות היום.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T03:17:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/nursery-rhymes-and-learning-to-read/",
    title:
      "Why Nursery Rhymes Are Secret Reading Practice (What a 1983 Study Found)",
    description:
      "Kids who could spot the word that didn't rhyme at age 4 read better years later. What a classic 1983 study found, the fine print, and rhyme games to try.",
    datePublished: "2026-12-27",
    publishAt: "2026-12-27T23:15:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/rimas-infantiles-y-aprender-a-leer/",
    title:
      "Por qué las rimas infantiles son práctica secreta de lectura (lo que encontró un estudio de 1983)",
    description:
      "Los niños que a los 4 años encontraban la palabra que no rimaba leían mejor años después. Qué encontró un estudio clásico de 1983 y juegos de rimas para hoy.",
    datePublished: "2026-12-27",
    publishAt: "2026-12-27T23:15:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/tukbandi-aur-padhna-seekhna/",
    title:
      "तुकबंदी है पढ़ना सीखने की छुपी practice: 1983 की एक मशहूर study में क्या मिला",
    description:
      "Bachon ki kavita सिर्फ़ मज़ा नहीं: 1983 की एक मशहूर स्टडी में तुक पहचानने वाले 4 साल के बच्चे सालों बाद बेहतर पढ़े। आज के तुकबंदी वाले खेल।",
    datePublished: "2026-12-27",
    publishAt: "2026-12-27T23:15:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/charuzim-velimud-kria/",
    title:
      "למה חרוזים לילדים הם תרגול קריאה סודי (ומה מצא מחקר קלאסי מ-1983)",
    description:
      "ילדים שזיהו בגיל 4 את המילה שלא מתחרזת קראו טוב יותר שנים אחר כך. מה מצא מחקר קלאסי מ-1983, מה ההסתייגויות, ומשחקי חרוזים פשוטים לנסות כבר היום.",
    datePublished: "2026-12-27",
    publishAt: "2026-12-27T23:15:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/babble-back-baby-babbling-study/",
    title:
      "Babble Back! How Answering Your Baby's “Ba-Ba” Shapes Their Sounds",
    description:
      "When parents answer babbling right away, babies change their sounds fast. What a Cornell study of 60 babies found and how to babble back at home today.",
    datePublished: "2026-12-27",
    publishAt: "2026-12-27T16:15:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/responder-al-balbuceo-del-bebe/",
    title:
      "¡Balbucea de vuelta! Cómo contestar el “ba-ba” de tu bebé moldea sus sonidos",
    description:
      "Balbuceo del bebé: cuando respondes a su “ba-ba” en el momento, sus sonidos cambian rápido. Qué halló un estudio de Cornell con 60 bebés y cómo hacerlo.",
    datePublished: "2026-12-27",
    publishAt: "2026-12-27T16:15:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/baby-ki-babbling-ka-jawab-do/",
    title:
      "Babble back! बच्चे की “बा-बा” का जवाब देने से उसकी आवाज़ें कैसे बदलती हैं",
    description:
      "Bacha kab bolna shuru karta hai? पहले आती है babbling। Cornell की 60 बच्चों वाली स्टडी में तुरंत जवाब देने पर बच्चे की आवाज़ें जल्दी बदलीं। घर पर ऐसे करें।",
    datePublished: "2026-12-27",
    publishAt: "2026-12-27T16:15:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/laanot-lemilmul-hatinok/",
    title:
      "ממלמלים בחזרה! איך תשובה ל“בה-בה” של התינוק מעצבת את הצלילים שלו",
    description:
      "כשהורים עונים למלמול של התינוק מיד, הצלילים שלו משתנים מהר. מה מצא מחקר מאוניברסיטת Cornell עם 60 תינוקות, ואיך ממלמלים בחזרה בבית כבר היום.",
    datePublished: "2026-12-27",
    publishAt: "2026-12-27T16:15:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/parentese-baby-talk-research/",
    title:
      "Parentese: Why Your Silly Baby Voice Is Secretly a Language Lesson",
    description:
      "That high, sing-song baby voice has a name: parentese. A coaching study found it led to more back-and-forth and more words by 18 months. Here's how to use it.",
    datePublished: "2026-12-27",
    publishAt: "2026-12-27T09:15:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/maternes-hablarle-al-bebe/",
    title:
      "Maternés: por qué tu voz de bebé es en secreto una clase de lenguaje",
    description:
      "¿Cómo estimular el lenguaje de un bebé? Con esa voz cantadita llamada maternés. Un estudio halló más conversación y más palabras a los 18 meses. Cómo usarla.",
    datePublished: "2026-12-27",
    publishAt: "2026-12-27T09:15:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/baby-se-parentese-mein-baat/",
    title:
      "Parentese: baby से बात करने वाली आपकी मज़ेदार आवाज़ असल में भाषा का पाठ है",
    description:
      "Bacche ko bolna kaise sikhayen? Baby से सुर में बात करने वाली आवाज़ (parentese) पर एक स्टडी में 18 महीने पर ज़्यादा शब्द दिखे। घर पर ऐसे आज़माएँ।",
    datePublished: "2026-12-27",
    publishAt: "2026-12-27T09:15:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/parentese-dibur-letinok/",
    title:
      "פרנטיז: הקול המצחיק שאתם עושים לתינוק הוא בעצם שיעור בשפה",
    description:
      "לקול המתנגן שאתם עושים לתינוק יש שם: פרנטיז. במחקר עם ליווי להורים הוא הוביל ליותר שיחה ויותר מילים בגיל 18 חודשים. כך משתמשים בו בבית.",
    datePublished: "2026-12-27",
    publishAt: "2026-12-27T09:15:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/earworm-why-kids-songs-get-stuck-in-your-head/",
    title:
      "Earworm! Why Your Toddler's Favorite Song Lives in Your Head Rent-Free",
    description:
      "Why do kids' songs get stuck in your head? An earworm study found the recipe for a sticky tune, why it helps little learners, and how to un-stick one.",
    datePublished: "2026-12-27",
    publishAt: "2026-12-27T08:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/por-que-las-canciones-infantiles-se-pegan/",
    title:
      "¡Canción pegadiza! Por qué la favorita de tu hijo vive en tu cabeza sin pagar renta",
    description:
      "¿Por qué se te pegan las canciones infantiles? Un estudio encontró la receta de una melodía pegadiza, por qué ayuda a aprender y cómo despegarla.",
    datePublished: "2026-12-27",
    publishAt: "2026-12-27T08:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/gaana-dimaag-mein-kyon-atak-jaata-hai/",
    title:
      "Earworm! बच्चे का पसंदीदा गाना आपके दिमाग़ में बिना किराये के क्यों रहता है",
    description:
      "Gaana dimaag mein kyon atak jaata hai? एक earworm study ने चिपकने वाली धुन की recipe खोजी, यह बच्चों के सीखने में कैसे मदद करती है, और इसे कैसे निकालें।",
    datePublished: "2026-12-27",
    publishAt: "2026-12-27T08:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/tolaat-ozen-shirei-yeladim/",
    title:
      "תולעת אוזן! למה השיר האהוב על הילד גר לכם בראש בלי לשלם שכר דירה",
    description:
      "למה שירי ילדים נתקעים בראש? מחקר על תולעי אוזן מצא את המתכון למנגינה דביקה, למה זה עוזר לילדים ללמוד, ואיך מוציאים שיר מהראש.",
    datePublished: "2026-12-27",
    publishAt: "2026-12-27T08:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/how-kids-learn-new-words/",
    title:
      "How Kids Learn New Words: A Parent's Guide (No Flashcards Were Harmed)",
    description:
      "How do kids learn new words? What the newest research says about talking, reading, singing and dictionaries, in plain English, with things to try today.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/como-aprenden-palabras-nuevas-los-ninos/",
    title:
      "Cómo aprenden palabras nuevas los niños: guía para padres (sin maltratar ninguna tarjeta)",
    description:
      "¿Cómo aprenden palabras nuevas los niños? Lo que dice la investigación más reciente sobre hablar, leer, cantar y usar el diccionario, con ideas para hoy.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/bacche-naye-shabd-kaise-seekhte-hain/",
    title:
      "बच्चे नए शब्द कैसे सीखते हैं: माता-पिता के लिए guide (एक भी flashcard को तकलीफ़ नहीं हुई)",
    description:
      "Bacche naye shabd kaise seekhte hain? बातचीत, कहानी, गाने और dictionary पर नई रिसर्च क्या कहती है, आसान भाषा में, आज आज़माने वाली बातों के साथ।",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/eich-yeladim-lomdim-milim/",
    title:
      "איך ילדים לומדים מילים חדשות: מדריך להורים (אף כרטיסייה לא נפגעה)",
    description:
      "איך ילדים לומדים מילים חדשות? מה המחקר העדכני אומר על שיחה, ספרים, שירים ומילון, בשפה פשוטה, עם דברים שאפשר לנסות כבר היום.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/how-many-words-should-my-child-know/",
    title:
      "How Many Words Should My Child Know? A Year-by-Year Guide for 2027",
    description:
      "How many words should a child know at 1, 2, 3, 4 and 5? A 2027 year-by-year chart from CDC milestones and vocabulary research, minus the panic.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/cuantas-palabras-debe-decir-un-nino-por-edad/",
    title:
      "¿Cuántas palabras debe saber mi hijo? Guía año por año para 2027",
    description:
      "¿Cuántas palabras debe decir un niño a los 1, 2, 3, 4 y 5 años? Tabla 2027 por edad con los hitos de los CDC y estudios de vocabulario, sin pánico.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/bacche-ko-kitne-shabd-aane-chahiye/",
    title:
      "मेरे बच्चे को कितने शब्द आने चाहिए? 2027 के लिए साल-दर-साल guide",
    description:
      "Bacche ko kitne shabd aane chahiye? 1, 2, 3, 4 और 5 साल के लिए 2027 का chart, CDC milestones और शब्दावली की रिसर्च से, बिना घबराहट के।",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/kama-milim-yeled-tzarich-ladaat/",
    title:
      "כמה מילים הילד שלי צריך לדעת? מדריך שנה אחר שנה ל-2027",
    description:
      "כמה מילים ילד צריך לדעת בגיל 1, 2, 3, 4 ו-5? טבלה ל-2027 לפי אבני הדרך של ה-CDC ומחקרי אוצר מילים, בלי להיכנס ללחץ.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/how-to-teach-kids-to-use-a-dictionary/",
    title:
      "How to Teach Kids to Use a Dictionary (Before They \"Erode\" at a Restaurant)",
    description:
      "When can kids use a dictionary, and how do you teach it? An age-by-age plan, 5 simple look-up steps, games, and what research says goes hilariously wrong.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/como-ensenar-a-usar-el-diccionario-a-ninos/",
    title:
      "Cómo enseñar a los niños a usar el diccionario (sin que nadie \"erosione\" en un restaurante)",
    description:
      "¿A qué edad pueden usar el diccionario los niños y cómo se les enseña? Plan por edades, 5 pasos para buscar palabras, juegos y lo que dicen los estudios.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/bacchon-ko-dictionary-dekhna-kaise-sikhaye/",
    title:
      "बच्चों को dictionary देखना कैसे सिखाएं (ताकि पूरा परिवार \"erode\" न करने लगे)",
    description:
      "Bacchon ko dictionary dekhna kaise sikhaye? उम्र के हिसाब से plan, शब्द ढूंढने के 5 आसान कदम, खेल, और रिसर्च के कुछ मज़ेदार किस्से।",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/eich-melamdim-yeladim-lehishtamesh-bemilon/",
    title:
      "איך מלמדים ילדים להשתמש במילון (לפני שמישהו \"יסחוף\" במסעדה)",
    description:
      "מתי ילדים יכולים להשתמש במילון ואיך מלמדים אותם? תוכנית לפי גיל, 5 צעדים לחיפוש מילה, משחקים, ומה המחקר אומר על טעויות מצחיקות במיוחד.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/how-to-explain-words-to-kids/",
    title:
      "How to Explain a Word to a Kid (When You've Just Realized You Can't Define \"Fair\")",
    description:
      "Your child asks what a word means and your brain goes blank. A simple 4-step way to explain words to kids, with examples and the research behind it.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/como-explicar-palabras-a-los-ninos/",
    title:
      "Cómo explicarle una palabra a un niño (cuando descubres que no puedes definir \"justo\")",
    description:
      "Tu hijo pregunta qué significa una palabra y te quedas en blanco. Un método de 4 pasos para explicar palabras a los niños, con ejemplos e investigación.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/bacche-ko-shabd-ka-matlab-kaise-samjhaye/",
    title:
      "बच्चे को शब्द का मतलब कैसे समझाएं (जब पता चले कि \"fair\" आपको भी नहीं पता)",
    description:
      "Bacche ko shabd ka matlab kaise samjhaye? बच्चा पूछे और दिमाग़ ख़ाली हो जाए, तो 4 आसान कदम, उदाहरण और उनके पीछे की रिसर्च।",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/eich-lehasbir-mila-leyeled/",
    title:
      "איך להסביר מילה לילד (כשגיליתם שאתם לא יודעים להגדיר \"הוגן\")",
    description:
      "הילד שואל מה זה אומר והמוח מתרוקן? דרך פשוטה ב-4 צעדים להסביר מילים לילדים, עם דוגמאות מוכנות והמחקרים שמאחוריהן.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/reading-aloud-builds-vocabulary/",
    title:
      "Reading Aloud Builds Vocabulary: How to Get More Words From the Same Dinosaur Book",
    description:
      "Reading aloud builds vocabulary, but how you read matters. What 38 studies found, a trick for busy pages, and how to survive the same book 40 times.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/leer-en-voz-alta-vocabulario-infantil/",
    title:
      "Leer en voz alta amplía el vocabulario: cómo sacarle más palabras al mismo libro de dinosaurios",
    description:
      "Leer en voz alta amplía el vocabulario, pero importa cómo lees. Qué hallaron 38 estudios, un truco para páginas llenas y cómo sobrevivir al mismo libro.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/kahani-padhkar-naye-shabd-sikhana/",
    title:
      "कहानी पढ़कर नए शब्द सिखाना: उसी dinosaur वाली किताब से ज़्यादा शब्द कैसे निकालें",
    description:
      "Bacchon ko kahani sunane ke fayde: ज़ोर से पढ़ने से शब्दावली बढ़ती है, पर कैसे पढ़ें यह मायने रखता है। 38 अध्ययनों का निचोड़ और एक आसान तरकीब।",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/hakraat-sipur-veotzar-milim/",
    title:
      "הקראת סיפור מגדילה את אוצר המילים: איך מוציאים יותר מילים מאותו ספר דינוזאורים",
    description:
      "הקראת סיפור לילדים מגדילה את אוצר המילים, אבל חשוב איך קוראים. מה מצאו 38 מחקרים, טריק לעמודים עמוסים, ואיך שורדים את אותו ספר 40 פעם.",
    datePublished: "2026-12-28",
    publishAt: "2026-12-28T08:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/toddler-jealous-of-new-baby/",
    title:
      "The New Baby Is Here and the Toddler Is Not Impressed",
    description:
      "Toddler jealous of the new baby? What research says about hitting, clinging and baby talk, how long it lasts, and 7 things to try this week.",
    datePublished: "2026-12-22",
    publishAt: "2026-12-22T04:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/celos-del-hermano-mayor-con-el-bebe/",
    title:
      "Llegó el bebé y tu hijo mayor no está nada impresionado",
    description:
      "¿Celos del hermano mayor con el bebé? Qué dicen los estudios sobre los golpes, la mamitis y hablar como bebé, cuánto dura y 7 cosas para probar.",
    datePublished: "2026-12-22",
    publishAt: "2026-12-22T04:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/naye-baby-se-bade-bacche-ki-jalan/",
    title:
      "नया baby आ गया, और बड़ा बच्चा ज़रा भी impressed नहीं है",
    description:
      "Naye baby se bade bacche ki jalan? मारना, चिपकना और बच्चों जैसी बातें, इस पर रिसर्च क्या कहती है, यह कब तक चलता है, और 7 आसान तरीके।",
    datePublished: "2026-12-22",
    publishAt: "2026-12-22T04:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/kina-batinok-hachadash/",
    title:
      "התינוק החדש הגיע, והפעוט ממש לא מתרשם",
    description:
      "קנאה בתינוק החדש? מה המחקר אומר על מכות, היצמדות ודיבור תינוקי, כמה זמן זה נמשך, ו-7 דברים שאפשר לנסות כבר השבוע.",
    datePublished: "2026-12-22",
    publishAt: "2026-12-22T04:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/how-to-read-to-a-toddler-who-wont-sit-still/",
    title:
      "How to Read to a Toddler Who Won't Sit Still (Helmet Optional)",
    description:
      "How to read to a toddler who won't sit still: why it's normal, what research says about following their lead, and 8 ways to read to a moving target.",
    datePublished: "2026-12-22",
    publishAt: "2026-12-22T02:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/como-leerle-a-un-nino-que-no-se-queda-quieto/",
    title:
      "Cómo leerle a un niño que no se queda quieto (casco opcional)",
    description:
      "Cómo leerle a un niño pequeño que no se queda quieto: por qué es normal, qué dicen los estudios sobre seguir su interés y 8 formas de lograrlo.",
    datePublished: "2026-12-22",
    publishAt: "2026-12-22T02:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/baccha-ek-jagah-nahi-baithta-kahani-kaise-sunaye/",
    title:
      "जो बच्चा एक जगह बैठता ही नहीं, उसे कहानी कैसे सुनाएं (helmet ज़रूरी नहीं)",
    description:
      "Baccha ek jagah nahi baithta, kahani kaise sunaye? यह सामान्य क्यों है, रिसर्च क्या कहती है, और भागते बच्चे को पढ़कर सुनाने के 8 तरीके।",
    datePublished: "2026-12-22",
    publishAt: "2026-12-22T02:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/eich-lehakri-lepeut-shelo-yoshev-besheket/",
    title:
      "איך להקריא ספר לפעוט שלא יושב בשקט (קסדה: לא חובה)",
    description:
      "איך להקריא ספר לפעוט שלא יושב בשקט? למה זה לגמרי נורמלי, מה המחקר אומר על ללכת אחרי הילד, ו-8 דרכים להקריא למטרה נעה.",
    datePublished: "2026-12-22",
    publishAt: "2026-12-22T02:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/should-a-2-year-old-know-abcs-and-counting/",
    title:
      "Should a 2-Year-Old Know the ABCs and Count to 20? (Breathe First)",
    description:
      "Should a 2-year-old know the ABCs or count to 20? No. See what the CDC lists at ages 2, 4 and 5, why reciting isn't counting, and what really helps.",
    datePublished: "2026-12-22",
    publishAt: "2026-12-22T02:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/debe-un-nino-de-2-anos-saber-el-abecedario/",
    title:
      "¿Un niño de 2 años debe saber el abecedario y contar hasta 20? (Primero respira)",
    description:
      "¿Un niño de 2 años debe saber el abecedario o contar hasta 20? No. Mira qué se espera a los 2, 4 y 5 años, por qué recitar no es contar y qué ayuda.",
    datePublished: "2026-12-22",
    publishAt: "2026-12-22T02:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/2-saal-ke-bacche-ko-abcd-aur-ginti/",
    title:
      "क्या 2 साल के बच्चे को ABCD और 20 तक गिनती आनी चाहिए? (पहले गहरी सांस लीजिए)",
    description:
      "Kya 2 saal ke bacche ko ABCD aur ginti aani chahiye? नहीं। 2, 4 और 5 साल पर क्या उम्मीद है, और रटना गिनना क्यों नहीं है।",
    datePublished: "2026-12-22",
    publishAt: "2026-12-22T02:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/ben-shnatayim-tzarich-ladaat-otiyot-vemisparim/",
    title:
      "ילד בן שנתיים צריך לדעת את האלף-בית ולספור עד 20? (קודם כול, לנשום)",
    description:
      "ילד בן שנתיים צריך לדעת אותיות או לספור עד 20? לא. מה מצופה בגיל שנתיים, 4 ו-5, למה לדקלם זה לא לספור, ומה באמת עוזר.",
    datePublished: "2026-12-22",
    publishAt: "2026-12-22T02:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/slow-tv-calm-videos-for-toddlers/",
    title:
      "Why Parents Are Choosing Slower Shows for Toddlers (and How to Spot One)",
    description:
      "Parents are turning to slower, calmer kids' videos. What research says about fast-paced shows, what matters more than speed, and a checklist for choosing.",
    datePublished: "2026-12-20",
    publishAt: "2026-12-20T16:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/videos-tranquilos-para-ninos-pequenos/",
    title:
      "Por qué los padres eligen programas más lentos para niños pequeños (y cómo reconocerlos)",
    description:
      "Cada vez más padres eligen videos tranquilos para niños pequeños. Qué dice la investigación sobre los programas rápidos, qué importa más y cómo elegir bien.",
    datePublished: "2026-12-20",
    publishAt: "2026-12-20T16:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/bacchon-ke-liye-slow-tv-shant-videos/",
    title:
      "माता-पिता toddlers के लिए धीमे shows क्यों चुन रहे हैं (और ऐसा show कैसे पहचानें)",
    description:
      "Bacchon ke liye slow TV: माता-पिता धीमे, शांत videos चुन रहे हैं। तेज़ shows पर रिसर्च क्या कहती है, रफ़्तार से ज़्यादा क्या ज़रूरी है, और checklist।",
    datePublished: "2026-12-20",
    publishAt: "2026-12-20T16:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/televizia-itit-lepeutim/",
    title:
      "למה הורים בוחרים תוכניות איטיות יותר לפעוטות (ואיך מזהים אחת)",
    description:
      "יותר ויותר הורים בוחרים סרטונים איטיים ורגועים לפעוטות. מה המחקר אומר על תוכניות מהירות, מה חשוב יותר מהקצב, ורשימת בדיקה לבחירה.",
    datePublished: "2026-12-20",
    publishAt: "2026-12-20T16:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/clapping-to-the-beat-early-reading/",
    title:
      "Clap It Out: What Keeping a Beat Has to Do With Learning to Read",
    description:
      "New studies link keeping a steady beat to the sound skills kids need for reading. What the research shows, what it doesn't, and beat games to try at home.",
    datePublished: "2026-12-20",
    publishAt: "2026-12-20T08:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/ritmo-y-aprender-a-leer/",
    title:
      "Aplaude el ritmo: qué tiene que ver seguir el pulso con aprender a leer",
    description:
      "Estudios recientes vinculan seguir el ritmo con las habilidades que los niños necesitan para aprender a leer. Qué muestra la investigación y juegos para casa.",
    datePublished: "2026-12-20",
    publishAt: "2026-12-20T08:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/taal-par-tali-aur-padhna-seekhna/",
    title:
      "ताली बजाइए: ताल पकड़ने का पढ़ना सीखने से क्या रिश्ता है",
    description:
      "नए अध्ययन ताल पकड़ने को पढ़ने के लिए ज़रूरी sound skills से जोड़ते हैं। रिसर्च क्या दिखाती है, क्या नहीं, और घर पर ताल वाले खेल।",
    datePublished: "2026-12-20",
    publishAt: "2026-12-20T08:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/ketzev-vekria/",
    title:
      "מחאו כפיים: מה הקשר בין שמירה על קצב ללמידת קריאה",
    description:
      "קצב וקריאה: מחקרים חדשים קושרים שמירה על קצב קבוע למיומנויות השמיעה שילדים צריכים כדי לקרוא. מה הוכח, מה לא, ומשחקי קצב לבית.",
    datePublished: "2026-12-20",
    publishAt: "2026-12-20T08:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/singing-to-your-baby-mood-study/",
    title:
      "Singing to Your Baby Really Does Lift Their Mood: What a 2025 Study Found",
    description:
      "A 2025 study had parents sing more to their babies for four weeks. Babies' moods improved. What the researchers did, what it means, and how to start.",
    datePublished: "2026-12-19",
    publishAt: "2026-12-19T12:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/cantarle-al-bebe-mejora-su-animo/",
    title:
      "Cantarle a tu bebé de verdad mejora su ánimo: lo que encontró un estudio de 2025",
    description:
      "Un estudio de 2025 pidió a padres cantarles más a sus bebés por cuatro semanas, y su ánimo mejoró. Qué hicieron, qué significa y cómo cantarle a tu bebé.",
    datePublished: "2026-12-19",
    publishAt: "2026-12-19T12:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/baby-ke-liye-gaane-ke-fayde/",
    title:
      "बच्चे के लिए गाने से सच में उसका mood अच्छा होता है: 2025 के एक अध्ययन में क्या मिला",
    description:
      "Baby ke liye gaane ke fayde: 2025 के एक अध्ययन में माता-पिता ने चार हफ़्ते ज़्यादा गाया और बच्चों का mood सुधरा। क्या हुआ और कैसे शुरू करें।",
    datePublished: "2026-12-19",
    publishAt: "2026-12-19T12:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/shira-letinok-matzav-ruach/",
    title:
      "שירה לתינוק באמת משפרת לו את מצב הרוח: מה מצא מחקר מ-2025",
    description:
      "שירה לתינוק משפרת את מצב הרוח? במחקר מ-2025 הורים שרו יותר במשך ארבעה שבועות, והתינוקות היו שמחים יותר. מה נמצא ואיך מתחילים.",
    datePublished: "2026-12-19",
    publishAt: "2026-12-19T12:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/transition-songs-for-toddlers/",
    title:
      "Transition Songs: Leaving the Park, Turning Off Screens and Getting in the Car Seat",
    description:
      "Songs for the hardest switches of the day: leaving the park, turning off a screen and getting in the car seat, built on first/then and songs as guides.",
    datePublished: "2026-12-20",
    publishAt: "2026-12-20T00:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/canciones-para-transiciones-ninos/",
    title:
      "Canciones para las transiciones: salir del parque, apagar pantallas y subir a la sillita del auto",
    description:
      "Canciones para los cambios más difíciles del día: salir del parque, apagar una pantalla y subir a la sillita, con la idea de primero/luego.",
    datePublished: "2026-12-20",
    publishAt: "2026-12-20T00:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/bacchon-ke-transition-gaane/",
    title:
      "बच्चों के transition गाने: पार्क से लौटना, screen बंद करना और गाड़ी में बैठना",
    description:
      "दिन के सबसे मुश्किल बदलावों के गाने: पार्क से घर आना, screen time खत्म करना और car seat या स्कूटर पर बैठना, पहले-फिर के तरीके के साथ।",
    datePublished: "2026-12-20",
    publishAt: "2026-12-20T00:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/shirei-maavarim-lepeutim/",
    title:
      "שירי מעבר: לעזוב את הגינה, לכבות מסכים ולהיכנס לכיסא הבטיחות",
    description:
      "שירים למעברים הכי קשים של היום: לעזוב את הגינה, לכבות מסך ולהיכנס לכיסא הבטיחות, על בסיס \"קודם/ואז\" ושירים שמובילים.",
    datePublished: "2026-12-20",
    publishAt: "2026-12-20T00:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/clean-up-songs-for-kids/",
    title:
      "Clean-Up Songs: Why “The Clean-Up Song” Works, Plus How to Make Your Own",
    description:
      "Why the clean-up song works so well in preschools and at home, what research says about moving together to music, and how to write your own.",
    datePublished: "2026-12-19",
    publishAt: "2026-12-19T16:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/canciones-para-recoger-juguetes/",
    title:
      "Canciones para recoger juguetes: por qué funciona “la canción de recoger” y cómo inventar la tuya",
    description:
      "Por qué la canción de recoger funciona tan bien en el kínder y en casa, qué dice la investigación sobre moverse juntos con música y cómo inventar la tuya.",
    datePublished: "2026-12-19",
    publishAt: "2026-12-19T16:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/khilone-samethne-ka-gaana/",
    title:
      "खिलौने समेटने का गाना: clean-up song क्यों काम करता है, और अपना कैसे बनाएं",
    description:
      "Clean-up song playschool में इतना असरदार क्यों है, साथ में ताल पर चलने के बारे में रिसर्च, और bacchon se khilone kaise samatwaye: अपना गाना बनाएं।",
    datePublished: "2026-12-19",
    publishAt: "2026-12-19T16:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/shir-lesidur-tzaatzuim/",
    title:
      "שירי סידור צעצועים: למה \"שיר הסידור\" עובד, ואיך להמציא שיר משלכם",
    description:
      "למה שיר הסידור עובד כל כך טוב בגן ובבית, מה המחקר אומר על תנועה משותפת למוזיקה, ואיך לכתוב שיר סידור משלכם.",
    datePublished: "2026-12-19",
    publishAt: "2026-12-19T16:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/bath-time-and-tooth-brushing-songs/",
    title:
      "Bath Time and Tooth-Brushing Songs: Brushing Songs and Hair-Washing Without Tears",
    description:
      "Tooth-brushing songs with a clear start and finish, and calmer hair-washing: songs for bath time, plus what research says about singing and fussing.",
    datePublished: "2026-12-19",
    publishAt: "2026-12-19T08:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/canciones-para-el-bano-y-lavarse-los-dientes/",
    title:
      "Canciones para el baño y lavarse los dientes: cepillado con canción y pelo sin lágrimas",
    description:
      "Canciones para lavarse los dientes con inicio y final claros, y lavar el pelo con más calma, más lo que dice la investigación sobre cantar y el llanto.",
    datePublished: "2026-12-19",
    publishAt: "2026-12-19T08:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/nahane-aur-brush-karne-ke-gaane/",
    title:
      "नहाने और ब्रश करने के गाने: ब्रश का गाना और बिना रोए बाल धोना",
    description:
      "Brush karne ka gaana जिसकी साफ़ शुरुआत और अंत हो, बाल्टी-मग वाले नहाने के लिए गाने, और रिसर्च क्या कहती है गाने और रोने के बारे में।",
    datePublished: "2026-12-19",
    publishAt: "2026-12-19T08:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/shirei-ambatya-vetsichtzua/",
    title:
      "שירים לאמבטיה ולצחצוח שיניים: צחצוח עם שיר וחפיפת ראש בלי דמעות",
    description:
      "שירי צחצוח שיניים עם התחלה וסוף ברורים, וחפיפת ראש רגועה יותר: שירים לזמן האמבטיה, ומה המחקר אומר על שירה ואי-שקט.",
    datePublished: "2026-12-19",
    publishAt: "2026-12-19T08:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/mealtime-songs-for-toddlers/",
    title:
      "Mealtime Songs: Calmer Meals, Trying New Foods and Staying at the Table",
    description:
      "Gentle mealtime songs for calmer meals, curiosity about new foods and staying at the table, plus what research says about pressuring kids to eat.",
    datePublished: "2026-12-19",
    publishAt: "2026-12-19T00:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/canciones-para-la-hora-de-comer/",
    title:
      "Canciones para la hora de comer: comidas más tranquilas, alimentos nuevos y quedarse en la mesa",
    description:
      "Canciones suaves para comidas tranquilas, curiosidad por alimentos nuevos y quedarse en la mesa, y lo que dice la investigación sobre presionar a comer.",
    datePublished: "2026-12-19",
    publishAt: "2026-12-19T00:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/khana-khilane-ke-gaane/",
    title:
      "खाना खिलाने के गाने: शांत खाना, नई चीज़ें चखना और टेबल पर टिके रहना",
    description:
      "Bacchon ko khana khilane ke gaane, बिना ज़बरदस्ती: शांत खाना, नई चीज़ों के लिए उत्सुकता और टेबल पर बैठना, और रिसर्च क्या कहती है दबाव के बारे में।",
    datePublished: "2026-12-19",
    publishAt: "2026-12-19T00:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/shirim-learuchot/",
    title:
      "שירים לארוחות: ארוחות רגועות יותר, טעימות חדשות ולהישאר ליד השולחן",
    description:
      "שירים עדינים לארוחות רגועות, לסקרנות לגבי מאכלים חדשים ולישיבה ליד השולחן, ומה המחקר אומר על לחץ על ילדים לאכול.",
    datePublished: "2026-12-19",
    publishAt: "2026-12-19T00:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/morning-routine-songs-for-toddlers/",
    title:
      "Morning Songs: Getting Little Kids Up, Dressed and Out the Door Without the Battle",
    description:
      "Getting dressed and out the door with a toddler, without the battle: morning songs that carry the steps, plus what a small study found.",
    datePublished: "2026-12-18",
    publishAt: "2026-12-18T16:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/canciones-para-las-mananas-con-ninos/",
    title:
      "Canciones para las mañanas: levantarse, vestirse y salir de casa sin pelear",
    description:
      "Vestirse y salir de casa con un niño pequeño sin pelear: canciones para la mañana que guían cada paso, y lo que encontró un estudio pequeño.",
    datePublished: "2026-12-18",
    publishAt: "2026-12-18T16:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/subah-ki-routine-bacchon-ke-gaane/",
    title:
      "सुबह की routine के गाने: बिना झगड़े उठना, तैयार होना और समय पर निकलना",
    description:
      "Bacchon ki subah ki routine बिना झगड़े: स्कूल या playschool के लिए तैयार होने के गाने, हर स्टेप के लिए एक लाइन, और एक छोटे अध्ययन की बात।",
    datePublished: "2026-12-18",
    publishAt: "2026-12-18T16:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/shirei-boker-lepeutim/",
    title:
      "שירי בוקר: איך להעיר, להלביש ולהוציא ילדים קטנים מהבית בלי מלחמה",
    description:
      "להתלבש ולצאת מהבית עם פעוט בלי מלחמה: שירי בוקר שמובילים את הילד צעד אחר צעד, ומה מצא מחקר קטן בנושא.",
    datePublished: "2026-12-18",
    publishAt: "2026-12-18T16:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/songs-for-everyday-routines/",
    title:
      "Songs for Everyday Routines: How Music Makes Hard Parts of the Day Easier",
    description:
      "Mornings, meals, bath, clean-up and goodbyes: why routine songs work for little kids, what research says, and a song for each hard part of the day.",
    datePublished: "2026-12-18",
    publishAt: "2026-12-18T08:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/canciones-para-las-rutinas-diarias/",
    title:
      "Canciones para las rutinas diarias: cómo la música hace más fáciles los momentos difíciles del día",
    description:
      "Mañanas, comidas, baño, recoger juguetes y despedidas: por qué las canciones de rutina funcionan con niños pequeños y una canción para cada momento.",
    datePublished: "2026-12-18",
    publishAt: "2026-12-18T08:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/bacchon-ki-routine-ke-gaane/",
    title:
      "रोज़ की routine के गाने: संगीत से दिन के मुश्किल पल कैसे आसान होते हैं",
    description:
      "सुबह, खाना, नहाना, खिलौने समेटना और पार्क से घर आना: bacchon ki routine ke gaane क्यों काम करते हैं, रिसर्च क्या कहती है, और हर पल के लिए एक गाना।",
    datePublished: "2026-12-18",
    publishAt: "2026-12-18T08:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/shirim-lashigra-hayomit/",
    title:
      "שירים לשגרה היומית: איך מוזיקה מקלה על החלקים הקשים של היום",
    description:
      "בקרים, ארוחות, מקלחת, סידור ופרידות: למה שירי שגרה עובדים עם ילדים קטנים, מה המחקר אומר, ושיר לכל חלק קשה ביום.",
    datePublished: "2026-12-18",
    publishAt: "2026-12-18T08:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/singing-with-grandparents/",
    title:
      "Singing with Grandparents: Why Music Across Generations Matters",
    description:
      "Babies treat songs from people they know as social signals. Why singing with grandparents matters, and how Zaydio began with a grandfather's songs.",
    datePublished: "2026-12-18",
    publishAt: "2026-12-18T00:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/cantar-con-los-abuelos/",
    title:
      "Cantar con los abuelos: por qué la música entre generaciones importa",
    description:
      "Los bebés toman las canciones de personas conocidas como señales sociales. Por qué cantar con los abuelos importa, y cómo nació Zaydio con un abuelo.",
    datePublished: "2026-12-18",
    publishAt: "2026-12-18T00:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/dada-dadi-nana-nani-ke-saath-gaana/",
    title:
      "दादा-दादी, नाना-नानी के साथ गाना: पीढ़ियों को जोड़ने वाला संगीत क्यों ज़रूरी है",
    description:
      "बच्चे जाने-पहचाने लोगों के गानों को प्यार का संकेत समझते हैं। दादा-दादी के साथ गाना क्यों ज़रूरी है। dada dadi ke saath bacchon ke gaane",
    datePublished: "2026-12-18",
    publishAt: "2026-12-18T00:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/lashir-im-saba-vesavta/",
    title:
      "לשיר עם סבא וסבתא: למה מוזיקה בין דורות חשובה",
    description:
      "תינוקות מתייחסים לשירים מאנשים מוכרים כאל אות חברתי. למה כדאי לשיר עם סבא וסבתא, ואיך Zaydio התחיל מהשירים של סבא אחד.",
    datePublished: "2026-12-18",
    publishAt: "2026-12-18T00:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/screen-free-holiday-music-games/",
    title:
      "Screen-Free Holiday Music Games for the Whole Family",
    description:
      "Freeze dance, name-that-tune with grandparents and a kitchen-pot parade: easy music games for holiday gatherings, from toddlers to grandparents.",
    datePublished: "2026-12-17",
    publishAt: "2026-12-17T16:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/juegos-musicales-sin-pantallas-para-las-fiestas/",
    title:
      "Juegos musicales sin pantallas para las fiestas en familia",
    description:
      "Baile congelado, adivina la canción con los abuelos y un desfile de ollas: juegos musicales fáciles para las reuniones de fin de año.",
    datePublished: "2026-12-17",
    publishAt: "2026-12-17T16:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/bina-screen-music-games/",
    title:
      "पूरे परिवार के लिए बिना स्क्रीन वाले music games: छुट्टियों की दोपहर का मज़ा",
    description:
      "फ़्रीज़ डांस, दादा-दादी के साथ धुन पहचानो और बर्तनों की परेड: छुट्टियों में पूरे परिवार के लिए आसान खेल। bina screen bacchon ke khel",
    datePublished: "2026-12-17",
    publishAt: "2026-12-17T16:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/mischakei-musika-bli-masach/",
    title:
      "משחקי מוזיקה לחגים בלי מסכים לכל המשפחה",
    description:
      "ריקוד הקפאה, \"נחשו את השיר\" עם סבא וסבתא ומצעד סירים מהמטבח: משחקי מוזיקה פשוטים למפגשי חג, מהפעוטות ועד סבא וסבתא.",
    datePublished: "2026-12-17",
    publishAt: "2026-12-17T16:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/toddler-holiday-meltdowns-music-transitions/",
    title:
      "Overstimulated Toddler? Using Music to Head Off Holiday Meltdowns",
    description:
      "Noise, crowds and no nap: songs that ease arrivals, goodbyes and waiting, and what research says about singing and calming little kids.",
    datePublished: "2026-12-17",
    publishAt: "2026-12-17T08:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/berrinches-en-las-fiestas-musica-y-transiciones/",
    title:
      "¿Niño sobreestimulado? Música para evitar berrinches en las fiestas",
    description:
      "Ruido, gente y nada de siesta: canciones para llegar, despedirse y esperar, y lo que dice la investigación sobre cantar para calmar a los niños.",
    datePublished: "2026-12-17",
    publishAt: "2026-12-17T08:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/bacche-ki-zid-aur-meltdown-gaane/",
    title:
      "बच्चा ओवरस्टिम्युलेटेड है? छुट्टियों के meltdown को संगीत से पहले ही संभालें",
    description:
      "शोर, भीड़ और झपकी नहीं: पहुंचने, विदा लेने और इंतज़ार को आसान बनाने वाले गाने, और रिसर्च क्या कहती है। bacche ki zid kaise shant kare",
    datePublished: "2026-12-17",
    publishAt: "2026-12-17T08:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/mashberim-bachagim-musika/",
    title:
      "פעוט מוצף? איך מוזיקה עוזרת למנוע התפרצויות בחגים",
    description:
      "רעש, המון אנשים ובלי שנת צהריים: שירים שמקלים על הגעה, פרידה והמתנה, ומה אומר המחקר על שירה והרגעה של ילדים קטנים.",
    datePublished: "2026-12-17",
    publishAt: "2026-12-17T08:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/holiday-bedtime-routine-toddlers/",
    title:
      "Keeping Bedtime Calm When the Holidays Scramble Routines",
    description:
      "Late nights and borrowed beds scramble bedtime. What bedtime routine research found, and how a song keeps the routine going wherever you sleep.",
    datePublished: "2026-12-17",
    publishAt: "2026-12-17T00:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/rutina-de-dormir-en-las-fiestas/",
    title:
      "La hora de dormir en las fiestas: cómo mantener la calma cuando se desordena la rutina",
    description:
      "Cenas tarde y camas prestadas desordenan la hora de dormir. Qué dice la investigación sobre las rutinas y cómo una canción la mantiene donde estén.",
    datePublished: "2026-12-17",
    publishAt: "2026-12-17T00:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/chhuttiyon-mein-sone-ki-routine/",
    title:
      "जब छुट्टियां routine बिगाड़ दें, तब बच्चे का सोने का समय शांत कैसे रखें",
    description:
      "देर रातें और अनजान बिस्तर सोने का समय बिगाड़ देते हैं। रिसर्च क्या कहती है, और एक लोरी कैसे routine बचाती है। bacche ko sulane ki routine",
    datePublished: "2026-12-17",
    publishAt: "2026-12-17T00:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/shina-regua-bachagim/",
    title:
      "איך לשמור על שעת שינה רגועה כשהחגים משבשים את השגרה",
    description:
      "לילות מאוחרים ומיטות זרות משבשים את שעת השינה. מה מצאו מחקרים על טקסי שינה, ואיך שיר שומר על השגרה בכל מקום שבו ישנים.",
    datePublished: "2026-12-17",
    publishAt: "2026-12-17T00:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/holiday-road-trip-songs-for-toddlers/",
    title:
      "Holiday Road-Trip and Flight Sing-Alongs: Songs and Games for Car Seats and Airplanes",
    description:
      "Singing kept babies calm about twice as long as talking in one study. Songs and games for car seats and airplanes on your holiday trip.",
    datePublished: "2026-12-16",
    publishAt: "2026-12-16T16:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/canciones-para-viajes-en-auto-y-avion-con-ninos/",
    title:
      "Canciones para viajes en auto y avión: juegos musicales para las fiestas con niños",
    description:
      "En un estudio, el canto mantuvo tranquilos a los bebés casi el doble que el habla. Canciones y juegos para la sillita del auto y el avión.",
    datePublished: "2026-12-16",
    publishAt: "2026-12-16T16:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/safar-mein-bacchon-ke-gaane/",
    title:
      "छुट्टियों के सफ़र में बच्चों के गाने: कार, ट्रेन और फ़्लाइट के लिए गाने और गेम्स",
    description:
      "एक स्टडी में गाने से शिशु बात करने के मुकाबले लगभग दोगुनी देर शांत रहे। कार और फ़्लाइट के लिए गाने और गेम्स। safar mein bacchon ke gaane",
    datePublished: "2026-12-16",
    publishAt: "2026-12-16T16:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/shirim-lenesiot-im-peutim/",
    title:
      "שירים לנסיעות ולטיסות בחגים: שירים ומשחקים לכיסא הבטיחות ולמטוס",
    description:
      "במחקר אחד, שירה השאירה תינוקות רגועים בערך פי שניים יותר זמן מדיבור. שירים ומשחקים לכיסא הבטיחות ולמטוס בנסיעה של החג.",
    datePublished: "2026-12-16",
    publishAt: "2026-12-16T16:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/holiday-survival-guide-songs-for-little-kids/",
    title:
      "The Holiday Survival Guide for Parents of Little Kids: A Song for Every Moment",
    description:
      "Road trips, late nights, crowded parties: a song for every tricky holiday moment with toddlers and preschoolers, backed by research on singing.",
    datePublished: "2026-12-16",
    publishAt: "2026-12-16T08:00:00-08:00",
  },
  {
    lang: "es",
    path: "/es/blog/guia-de-fiestas-con-ninos-pequenos-canciones/",
    title:
      "Guía para sobrevivir las fiestas con niños pequeños: una canción para cada momento",
    description:
      "Viajes largos, cenas tarde, fiestas llenas de gente: una canción para cada momento difícil de las fiestas con niños pequeños, con base en la investigación.",
    datePublished: "2026-12-16",
    publishAt: "2026-12-16T08:00:00-08:00",
  },
  {
    lang: "hi",
    path: "/hi/blog/chhuttiyon-mein-bacchon-ke-gaane/",
    title:
      "छोटे बच्चों के साथ छुट्टियां: हर मुश्किल पल के लिए एक गाना",
    description:
      "लंबा सफ़र, देर रातें, भीड़ भरी पार्टियां: toddler के साथ छुट्टियों के हर मुश्किल पल के लिए एक गाना। chhuttiyon mein bacchon ke gaane",
    datePublished: "2026-12-16",
    publishAt: "2026-12-16T08:00:00-08:00",
  },
  {
    lang: "he",
    path: "/he/blog/hagim-im-yeladim-ktanim/",
    title:
      "מדריך הישרדות לחגים להורים לילדים קטנים: שיר לכל רגע",
    description:
      "נסיעות ארוכות, לילות מאוחרים ומפגשים עמוסים: שיר לכל רגע מאתגר בחגים עם פעוטות וילדי גן, מבוסס על מחקרים על שירה.",
    datePublished: "2026-12-16",
    publishAt: "2026-12-16T08:00:00-08:00",
  },
  {
    lang: "en",
    path: "/blog/from-reward-to-routine-songs-for-hard-things/",
    title:
      "From Reward to Routine: How Songs Can Help Kids Do Hard Things on Their Own",
    description:
      "A song after the task is step one. Songs can also become part of the task, helping kids do routines more on their own. How to make the shift at home.",
    datePublished: "2026-12-15",
  },
  {
    lang: "es",
    path: "/es/blog/de-premio-a-rutina-canciones-para-cosas-dificiles/",
    title:
      "De premio a rutina: cómo las canciones ayudan a los niños a hacer cosas difíciles por sí mismos",
    description:
      "Una canción después de la tarea es el primer paso. Las canciones también pueden ser parte de la tarea y dar a los niños más independencia.",
    datePublished: "2026-12-15",
  },
  {
    lang: "hi",
    path: "/hi/blog/inaam-se-routine-tak/",
    title:
      "इनाम से routine तक: गाने बच्चों को मुश्किल काम खुद करना कैसे सिखाते हैं",
    description:
      "काम के बाद गाना पहला कदम है। रिसर्च बताती है कि गाना काम का हिस्सा बनकर बच्चे को routine खुद करना सिखा सकता है। bacche ki routine kaise banaye",
    datePublished: "2026-12-16",
  },
  {
    lang: "he",
    path: "/he/blog/mepras-lishigra/",
    title:
      "מפרס לשגרה: איך שירים עוזרים לילדים לעשות דברים קשים בעצמם",
    description:
      "שיר אחרי המשימה הוא רק הצעד הראשון. מחקר מראה ששירים יכולים להפוך לחלק מהמשימה ולעזור לילדים לעשות שגרות בעצמם. איך עושים את המעבר בבית.",
    datePublished: "2026-12-16",
  },
  {
    lang: "en",
    path: "/blog/why-a-song-can-beat-a-sticker/",
    title:
      "Why a Song Can Beat a Sticker: What Brain Science Says About Music as a Reward",
    description:
      "Music lights up the brain’s reward system before the best part even starts. What research says, and a “song taste test” game to try at home.",
    datePublished: "2026-12-13",
  },
  {
    lang: "es",
    path: "/es/blog/por-que-una-cancion-motiva-mas-que-una-calcomania/",
    title:
      "Por qué una canción puede motivar más que una calcomanía: lo que dice la ciencia del cerebro",
    description:
      "La música activa el sistema de recompensa del cerebro antes de la mejor parte. Qué dice la investigación y un juego de “cata de canciones”.",
    datePublished: "2026-12-13",
  },
  {
    lang: "hi",
    path: "/hi/blog/gaana-sticker-se-behtar-inaam/",
    title:
      "गाना स्टिकर से बेहतर इनाम क्यों हो सकता है: संगीत और दिमाग़ का विज्ञान",
    description:
      "पसंदीदा गाना दिमाग़ के इनाम वाले सिस्टम को जगाता है, अच्छा हिस्सा आने से पहले ही। रिसर्च और घर पर “गाने का टेस्ट” खेल। bacchon ko inaam kya de",
    datePublished: "2026-12-16",
  },
  {
    lang: "he",
    path: "/he/blog/shir-menatzeach-madbeka/",
    title:
      "למה שיר יכול לנצח מדבקה: מה מדעי המוח אומרים על מוזיקה כפרס",
    description:
      "מוזיקה מפעילה את מערכת התגמול במוח, עוד לפני הקטע הטוב. מה אומר המחקר, איך מוצאים את הפרס שהילד באמת אוהב, ומשחק “טעימת שירים” לבית.",
    datePublished: "2026-12-16",
  },
  {
    lang: "en",
    path: "/blog/first-work-then-zaydio-premack-principle/",
    title:
      "First Work, Then Zaydio: The 60-Year-Old Science Behind “Grandma’s Rule”",
    description:
      "Why “first this, then your favorite song” works on even the most stubborn kids — the Premack principle explained for parents, with a printable First/Then idea.",
    datePublished: "2026-12-02",
  },
  {
    lang: "es",
    path: "/es/blog/primero-la-tarea-luego-zaydio/",
    title:
      "Primero la tarea, luego Zaydio: la ciencia detrás de la “regla de la abuela”",
    description:
      "Por qué “primero esto, luego tu canción favorita” funciona hasta con los niños más tercos: el principio de Premack explicado para familias.",
    datePublished: "2026-12-02",
  },
  {
    lang: "hi",
    path: "/hi/blog/pehle-kaam-phir-zaydio/",
    title:
      "पहले काम, फिर Zaydio: “दादी के नियम” के पीछे का 60 साल पुराना विज्ञान",
    description:
      "“पहले यह, फिर तुम्हारा पसंदीदा गाना” ज़िद्दी बच्चों पर भी क्यों काम करता है: Premack principle आसान भाषा में। ziddi bacche se kaam kaise karwaye",
    datePublished: "2026-12-16",
  },
  {
    lang: "he",
    path: "/he/blog/kodem-mesima-az-zaydio/",
    title:
      "קודם משימה, אחר כך Zaydio: המדע בן 60 השנה שמאחורי “חוק סבתא”",
    description:
      "למה “קודם זה, ואחר כך השיר האהוב” עובד גם על הילדים הכי עקשנים: עקרון פרימק בהסבר להורים, עם רעיון לכרטיס “קודם / אחר כך”.",
    datePublished: "2026-12-16",
  },
  {
    lang: "en",
    path: "/blog/you-dont-have-to-sing-well/",
    title: "You Don't Have to Sing Well: Why Your Toddler Prefers Your Voice Anyway",
    description:
      "Babies don't grade on pitch. The research on why your imperfect, off-key singing is exactly what your toddler wants to hear — and what recordings can't replace.",
    datePublished: "2026-08-10",
  },
  {
    lang: "es",
    path: "/es/blog/cantarle-a-mi-bebe-si-canto-mal/",
    title: "¿Cantarle a mi bebé si canto mal? Por qué tu hijo prefiere tu voz de todos modos",
    description:
      "Los bebés no califican el tono. Por qué tu canto imperfecto es justo lo que tu hijo quiere oír, y lo que las grabaciones no pueden reemplazar.",
    datePublished: "2026-08-10",
  },
  {
    lang: "hi",
    path: "/hi/blog/accha-gaana-zaroori-nahin/",
    title:
      "अच्छा गाना ज़रूरी नहीं। सच में।",
    description:
      "बच्चे सुर नहीं परखते। रिसर्च बताती है कि आपका बेसुरा गाना ही आपके toddler को सबसे प्यारा लगता है। bacche ke liye gaana gana zaroori hai kya",
    datePublished: "2026-12-16",
  },
  {
    lang: "he",
    path: "/he/blog/lo-tzarich-lashir-tov/",
    title:
      "לא צריך לשיר טוב. באמת.",
    description:
      "תינוקות לא נותנים ציון על זיופים. מה אומר המחקר על למה השירה הלא מושלמת שלכם היא בדיוק מה שהפעוט רוצה לשמוע, ומה הקלטות לא יכולות להחליף.",
    datePublished: "2026-12-16",
  },
  {
    lang: "en",
    path: "/blog/toddler-screen-time-honest-take/",
    title: "Screen Time for Toddlers: An Honest Take From People Who Make Toddler Content",
    description:
      "We make toddler music videos for a living. Here's our honest read of the screen time research — including when not to use our videos.",
    datePublished: "2026-08-04",
  },
  {
    lang: "es",
    path: "/es/blog/es-malo-youtube-para-ninos-pequenos/",
    title: "¿Es malo YouTube para niños pequeños? Una respuesta honesta",
    description:
      "Hacemos videos musicales para niños. Aquí va nuestra lectura honesta de la investigación sobre pantallas — incluso cuándo no usar nuestros videos.",
    datePublished: "2026-08-04",
  },
  {
    lang: "hi",
    path: "/hi/blog/toddler-screen-time-imandar-jawab/",
    title:
      "Toddlers का screen time: बच्चों के videos बनाने वालों का ईमानदार जवाब",
    description:
      "हम toddlers के लिए music videos बनाते हैं। screen time पर रिसर्च क्या कहती है, और कब हमारे videos न चलाएं। bacchon ka screen time kitna hona chahiye",
    datePublished: "2026-12-16",
  },
  {
    lang: "he",
    path: "/he/blog/zman-masach-lepeutim/",
    title:
      "זמן מסך בלי ייפוי: מבט כן מאנשים שעושים תוכן לפעוטות",
    description:
      "אנחנו עושים קליפים מוזיקליים לפעוטות. הנה הקריאה הכנה שלנו במחקר על זמן מסך, כולל מתי לא כדאי להשתמש בסרטונים שלנו.",
    datePublished: "2026-12-16",
  },
  {
    lang: "en",
    path: "/blog/why-toddlers-want-the-same-song-on-repeat/",
    title: "Why Toddlers Want the Same Song on Repeat (It's Not Torture, It's Learning)",
    description:
      "The 40th play-through is doing more for your toddler's brain than the 1st. The science of why kids demand repetition and why you should (usually) give in.",
    datePublished: "2026-07-29",
  },
  {
    lang: "es",
    path: "/es/blog/por-que-mi-hijo-quiere-la-misma-cancion/",
    title: "Por qué mi hijo quiere la misma canción una y otra vez (no es tortura: es aprendizaje)",
    description:
      "La reproducción número 40 hace más por el cerebro de tu hijo que la primera. Por qué los niños piden repetición y por qué conviene ceder.",
    datePublished: "2026-07-29",
  },
  {
    lang: "hi",
    path: "/hi/blog/baccha-ek-hi-gaana-baar-baar-kyon/",
    title:
      "आपका toddler एक ही गाना बार-बार, बार-बार क्यों सुनना चाहता है",
    description:
      "40वीं बार गाना सुनना बच्चे के दिमाग़ के लिए पहली बार से ज़्यादा काम का है। दोहराव का विज्ञान। baccha ek hi gaana baar baar kyon sunta hai",
    datePublished: "2026-12-16",
  },
  {
    lang: "he",
    path: "/he/blog/oto-shir-shuv-veshuv/",
    title:
      "למה הפעוט שלכם רוצה את אותו שיר שוב, ושוב, ושוב",
    description:
      "ההשמעה ה-40 עושה למוח של הפעוט יותר מהראשונה. המדע שמאחורי הדרישה לחזרות, ולמה כדאי (בדרך כלל) להיכנע.",
    datePublished: "2026-12-16",
  },
  {
    lang: "en",
    path: "/blog/teaching-toddlers-second-language-songs/",
    title: "Teaching Your Toddler a Second Language With Songs (What Actually Works)",
    description:
      "Songs are the easiest way into a second language for toddlers — but only if you sing too. The research on early bilingual exposure, honestly explained.",
    datePublished: "2026-07-26",
  },
  {
    lang: "es",
    path: "/es/blog/ensenar-ingles-a-ninos-con-canciones/",
    title: "Enseñar inglés a niños con canciones (lo que sí funciona)",
    description:
      "Las canciones son la puerta más fácil al inglés para niños pequeños, pero solo si tú también cantas. Lo que dice la investigación, con honestidad.",
    datePublished: "2026-07-26",
  },
  {
    lang: "hi",
    path: "/hi/blog/gaanon-se-doosri-bhasha-sikhana/",
    title:
      "गाने दूसरी भाषा का सबसे आसान दरवाज़ा हैं — पर उसमें सच में कदम कैसे रखें",
    description:
      "गाने toddler के लिए दूसरी भाषा का सबसे आसान रास्ता हैं, पर तभी जब आप भी साथ गाएं। रिसर्च ईमानदारी से समझी गई। bacche ko english kaise sikhaye",
    datePublished: "2026-12-16",
  },
  {
    lang: "he",
    path: "/he/blog/safa-shniya-beshirim/",
    title:
      "שירים הם הדלת הכי קלה לשפה שנייה: ככה עוברים בה באמת",
    description:
      "שירים הם הדרך הכי קלה לשפה שנייה לפעוטות, אבל רק אם גם אתם שרים. המחקר על חשיפה דו-לשונית מוקדמת, מוסבר בכנות.",
    datePublished: "2026-12-16",
  },
  {
    lang: "en",
    path: "/blog/do-animal-sounds-count-as-words/",
    title: "Do Animal Sounds Count as Words? Yes, and Here's Why That's Great News",
    description:
      'Speech therapists count "moo" and "woof" as real words. Here\'s the science behind why animal sounds come first — and how farm songs help toddlers talk.',
    datePublished: "2026-07-21",
  },
  {
    lang: "es",
    path: "/es/blog/los-sonidos-de-animales-cuentan-como-palabras/",
    title: "¿Los sonidos de animales cuentan como palabras? Sí, y por qué es una gran noticia",
    description:
      "Los terapeutas del habla cuentan “muu” y “guau” como palabras. Por qué los sonidos de animales llegan primero y cómo ayudan las canciones.",
    datePublished: "2026-07-21",
  },
  {
    lang: "hi",
    path: "/hi/blog/janwaron-ki-awaaz-pehle-shabd/",
    title:
      "क्या जानवरों की आवाज़ भी शब्द मानी जाती है? हाँ, और ये बहुत अच्छी ख़बर है",
    description:
      "Speech therapists \"मू\" और \"भौं-भौं\" को असली शब्द गिनते हैं। जानिए जानवरों की आवाज़ पहले क्यों आती है। baccha kab bolna shuru karta hai",
    datePublished: "2026-12-16",
  },
  {
    lang: "he",
    path: "/he/blog/kolot-shel-hayot-milim-rishonot/",
    title:
      "האם קולות של חיות נחשבים מילים? כן, וזו בשורה מצוינת",
    description:
      "קלינאי תקשורת סופרים \"מו\" ו\"הב\" כמילים אמיתיות. המדע שמסביר למה קולות של חיות מגיעים ראשונים, ואיך שירי חווה עוזרים לפעוטות לדבר.",
    datePublished: "2026-12-16",
  },
  {
    lang: "en",
    path: "/blog/alphabet-songs-for-toddlers/",
    title: "Alphabet Songs for Toddlers: How Kids Really Learn Their ABCs",
    description:
      "The ABC song alone won't teach letters — but singing plus these 6 simple tricks will. How toddlers really learn the alphabet, backed by literacy research.",
    datePublished: "2026-07-20",
  },
  {
    lang: "es",
    path: "/es/blog/canciones-del-abecedario-para-ninos/",
    title: "Canciones del Abecedario para Niños: Aprender las Letras Cantando",
    description:
      "La canción del ABC por sí sola no enseña las letras — pero cantar más estos 6 trucos sencillos, sí. Cómo aprenden el abecedario los niños pequeños.",
    datePublished: "2026-07-20",
  },
  {
    lang: "hi",
    path: "/hi/blog/bacche-abcd-kaise-seekhte-hain/",
    title:
      "Alphabet गाने: बच्चे असल में ABCD कैसे सीखते हैं",
    description:
      "सिर्फ़ ABC गाने से अक्षर नहीं आते — पर गाना और ये 6 आसान तरीक़े मिलकर सिखा देते हैं। रिसर्च पर आधारित। bacche ko abcd kaise sikhaye",
    datePublished: "2026-12-16",
  },
  {
    lang: "he",
    path: "/he/blog/eich-peutim-lomdim-otiyot/",
    title:
      "שירי אותיות לפעוטות: איך ילדים באמת לומדים את האלף-בית",
    description:
      "שיר ה-ABC לבד לא ילמד אותיות, אבל שירה ועוד 6 טריקים פשוטים כן. איך פעוטות באמת לומדים את האלף-בית, על סמך מחקרי אוריינות.",
    datePublished: "2026-12-16",
  },
  {
    lang: "en",
    path: "/blog/bedtime-songs-for-toddlers/",
    title: "Bedtime Songs for Toddlers: Build a Musical Wind-Down That Works",
    description:
      "Bedtime battles? Here's how to use lullabies and calm songs to build a toddler wind-down routine that actually works — backed by sleep research.",
    datePublished: "2026-07-20",
  },
  {
    lang: "es",
    path: "/es/blog/canciones-para-dormir-ninos/",
    title: "Canciones para Dormir Niños: Una Rutina Musical que Sí Funciona",
    description:
      "¿Batallas a la hora de dormir? Cómo usar nanas y canciones tranquilas para crear una rutina de calma que sí funciona — con base en la investigación del sueño.",
    datePublished: "2026-07-20",
  },
  {
    lang: "hi",
    path: "/hi/blog/bacchon-ko-sulane-ke-gaane/",
    title:
      "बच्चों को सुलाने के गाने: सोने से पहले की ऐसी musical routine जो सच में काम करे",
    description:
      "सोने के वक़्त रोज़ की जंग? लोरी और शांत गानों से toddler की bedtime routine बनाइए, sleep रिसर्च के साथ। bacche ko jaldi kaise sulaye",
    datePublished: "2026-12-16",
  },
  {
    lang: "he",
    path: "/he/blog/shirei-eres-lifnei-hashena/",
    title:
      "שירי ערש לפעוטות: איך בונים שגרת הרגעה מוזיקלית שבאמת עובדת",
    description:
      "מלחמות השכבה? כך משתמשים בשירי ערש ובשירים רגועים כדי לבנות לפעוט שגרת הרגעה לפני השינה שבאמת עובדת, על סמך מחקרי שינה.",
    datePublished: "2026-12-16",
  },
  {
    lang: "en",
    path: "/blog/songs-to-teach-toddlers-colors/",
    title: "Songs to Teach Toddlers Colors: 7 Ways That Actually Work",
    description:
      "Trying to teach your toddler colors? Here are 7 simple, song-based activities you can do today — no printables, no prep, just music and play.",
    datePublished: "2026-07-19",
  },
  {
    lang: "es",
    path: "/es/blog/canciones-de-colores-para-ninos/",
    title: "Canciones de Colores para Niños: 7 Formas que Sí Funcionan",
    description:
      "¿Quieres enseñarle los colores a tu peque? Aquí van 7 actividades sencillas con canciones que puedes hacer hoy — sin imprimibles y sin preparación.",
    datePublished: "2026-07-19",
  },
  {
    lang: "hi",
    path: "/hi/blog/bacchon-ko-rang-sikhane-ke-gaane/",
    title:
      "बच्चों को रंग सिखाने वाले गाने: 7 तरीक़े जो सच में काम करते हैं",
    description:
      "Toddler को रंग सिखाने की कोशिश? गानों वाली 7 आसान activities जो आप आज ही कर सकते हैं — न printables, न तैयारी। bacchon ko rang kaise sikhaye",
    datePublished: "2026-12-16",
  },
  {
    lang: "he",
    path: "/he/blog/shirim-lelimud-tzvaim/",
    title:
      "שירים ללימוד צבעים לפעוטות: 7 דרכים שבאמת עובדות",
    description:
      "מנסים ללמד את הפעוט צבעים? הנה 7 פעילויות פשוטות עם שירים שאפשר לעשות כבר היום, בלי דפי עבודה ובלי הכנות, רק מוזיקה ומשחק.",
    datePublished: "2026-12-16",
  },
];

export function postsForLang(lang: BlogLang): BlogPost[] {
  return BLOG_POSTS.filter((p) => p.lang === lang);
}

export function absolutePostUrl(path: string): string {
  return `https://www.zaydio.com${path}`;
}
