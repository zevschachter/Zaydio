/** Shared blog post registry — source of truth for sitemap blog URLs and RSS feeds. */

export interface BlogPost {
  lang: "en" | "es";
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
    path: "/blog/from-reward-to-routine-songs-for-hard-things/",
    title:
      "From Reward to Routine: How Songs Can Help Kids Do Hard Things on Their Own",
    description:
      "A song after the task is step one. Research shows songs can also become part of the task, helping kids do routines more independently. How to make the shift at home.",
    datePublished: "2026-12-15",
  },
  {
    lang: "es",
    path: "/es/blog/de-premio-a-rutina-canciones-para-cosas-dificiles/",
    title:
      "De premio a rutina: cómo las canciones ayudan a los niños a hacer cosas difíciles por sí mismos",
    description:
      "Una canción después de la tarea es el primer paso. La investigación muestra que las canciones también pueden ser parte de la tarea y ayudar a los niños a hacer sus rutinas con más independencia.",
    datePublished: "2026-12-15",
  },
  {
    lang: "en",
    path: "/blog/why-a-song-can-beat-a-sticker/",
    title:
      "Why a Song Can Beat a Sticker: What Brain Science Says About Music as a Reward",
    description:
      "Music lights up the brain’s reward system — even before the best part starts. What the research says, how therapists find a child’s true favorite, and a “song taste test” game to try at home.",
    datePublished: "2026-12-13",
  },
  {
    lang: "es",
    path: "/es/blog/por-que-una-cancion-motiva-mas-que-una-calcomania/",
    title:
      "Por qué una canción puede motivar más que una calcomanía: lo que dice la ciencia del cerebro",
    description:
      "La música activa el sistema de recompensa del cerebro, incluso antes de que llegue la mejor parte. Qué dice la investigación, cómo los terapeutas descubren el verdadero favorito de un niño y un juego de “cata de canciones” para casa.",
    datePublished: "2026-12-13",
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
      "Por qué “primero esto, luego tu canción favorita” funciona hasta con los niños más tercos: el principio de Premack explicado para familias, con una idea de tarjeta Primero/Luego.",
    datePublished: "2026-12-02",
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
      "Los bebés no califican el tono. La investigación sobre por qué tu canto imperfecto y desafinado es exactamente lo que tu hijo quiere oír — y lo que las grabaciones no pueden reemplazar.",
    datePublished: "2026-08-10",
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
      "La reproducción número 40 hace más por el cerebro de tu hijo que la primera. La ciencia de por qué los niños piden repetición — y por qué (casi siempre) conviene ceder.",
    datePublished: "2026-07-29",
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
      "Las canciones son la puerta más fácil al inglés para niños pequeños — pero solo si tú también cantas. La investigación sobre la exposición temprana, explicada con honestidad.",
    datePublished: "2026-07-26",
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
      'Los terapeutas del habla cuentan "muu" y "guau" como palabras reales. La ciencia detrás de por qué los sonidos de animales llegan primero — y cómo las canciones de la granja ayudan a hablar.',
    datePublished: "2026-07-21",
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
];

export function postsForLang(lang: "en" | "es"): BlogPost[] {
  return BLOG_POSTS.filter((p) => p.lang === lang);
}

export function absolutePostUrl(path: string): string {
  return `https://www.zaydio.com${path}`;
}
