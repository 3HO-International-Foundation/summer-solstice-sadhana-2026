#!/usr/bin/env node
/**
 * wre27-event.mjs — writes A Woman's Renewal Experience 2027 as an event of its
 * own (scripts/fixtures/womens-renewal-2027.json: program, teachers, venues,
 * categories, info pages) plus its two promo landings in
 * scripts/fixtures/home.json, as read from the public event page:
 *
 *   https://www.3ho.org/womans-renewal-experience-2027/   (read 2026-12-09)
 *   Registration: https://register.3ho.org/e/wre27/
 *
 * The page is transcribed by hand. Reading decisions and open questions live in
 * docs/WRE27.md — keep the two in step when the page changes, then:
 *
 *   node scripts/wre27-event.mjs                     → fixture + landings (bumps version)
 *   npm run fixtures:csv -- womens-renewal-2027      → CSVs for Event App → Import
 *
 * Besides the fixture it writes
 * scripts/fixtures/csv/womens-renewal-2027-landings.production.json: the three
 * landings (Winter Solstice, the WRE event, Summer Solstice 2027) with the production slug of Winter Solstice (`winter-solstice-2026`
 * instead of the mock's `wsol26`), ready for Import → Landings on www.3ho.org.
 *
 * Joins are by NAME (docs/CONTENT-MODEL.md): every `location` must be a venue
 * name and every `facilitator` must appear in a teacher's facilitatorNames; the
 * script asserts both before writing. Images are the Media Library files the
 * 3ho.org page already uses (absolute URLs pass through the plugin untouched).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SLUG = "womens-renewal-2027";
const FIXTURE = join(ROOT, "scripts", "fixtures", `${SLUG}.json`);
const HOME = join(ROOT, "scripts", "fixtures", "home.json");
const PRODUCTION_LANDINGS = join(ROOT, "scripts", "fixtures", "csv", `${SLUG}-landings.production.json`);

/** Winter Solstice 2026: `wsol26` in the mock, `winter-solstice-2026` on www.3ho.org. */
const MOCK_WSOL = "wsol26";
const PRODUCTION_WSOL = "winter-solstice-2026";

const NAME = "A Woman's Renewal Experience 2027";
const REGISTER = "https://register.3ho.org/e/wre27/";
const utm = (medium) =>
  `${REGISTER}?ref=event_app&utm_source=event_app&utm_medium=${medium}&utm_campaign=womens_renewal_2027`;

const MEDIA = "https://www.3ho.org/wp-content/uploads";
const IMG = {
  hero: `${MEDIA}/2026/10/CR_36769.jpg`, // two women smiling, landscape 2048×1365
  heart: `${MEDIA}/2026/10/CR_39397.jpg`, // hand on heart, portrait
  circle: `${MEDIA}/2026/10/CR_36556-2.jpg`, // women in circle, wide
  embrace: `${MEDIA}/2026/11/WRE-1.png`, // embrace, square
};

/* ---------------------------------------------------------------- venues */
// Ids carry the event's prefix: venue and category ids are global keys in the
// 3ho.org plugin, so a bare "gurdwara" or "meal" written for this event took the
// row away from every other event that had it (WSOL26 lost its Tantric Shelter,
// Gurdwara, Dining Hall and 11 categories this way on 2026-12-10). Filters match
// on name, so the prefix is never shown.
const GURDWARA = "GURDWARA";
const LANGAR = "LANGAR HALL";
const ENTRANCE = "ASHRAM MAIN ENTRANCE";

const venues = [
  {
    id: "wre27-gurdwara",
    name: GURDWARA,
    description: "The Gurdwara of Hacienda Guru Ram Das Ashram: morning Sadhana and the Gurdwara program.",
    kind: "venue",
  },
  {
    id: "wre27-langar-hall",
    name: LANGAR,
    description: "Check-in and our classroom for the whole experience. Breakfast is served just outside.",
    kind: "venue",
  },
  {
    id: "wre27-ashram-main-entrance",
    name: ENTRANCE,
    description: "Meeting point for the morning Breath & Grounding Walk, outside the main entrance of the ashram.",
    kind: "landmark",
  },
];

/* ------------------------------------------------------------- teachers */
// Bios are the page's full text. The first paragraph is the role line shown under the
// name on the 3ho.org page; the landing's people cards use it as `role`.
const teachers = [
  {
    id: "rupinder-khalsa",
    name: "Rupinder Khalsa",
    facilitatorNames: ["Rupinder Khalsa"],
    photo: `${MEDIA}/2026/10/Rupinder-Khalsa_2-e1795014004282.jpg`,
    bio: [
      "KRI Teacher Trainer and Mentor · Yoga for Women & Mental Health",
      "Rupinder Khalsa is a Mentor, a KRI Level 1 and Level 2 Certified Kundalini Yoga Teacher (currently completing Level 3), specializing in Yoga for Women and Yoga for Mental Health.",
      "She has developed yoga programs focused on emotional well-being and supporting women survivors of violence and trauma, in collaboration with nonprofit and for-profit organizations. She has taught programs throughout South and North America.",
      "Through teacher trainings, immersions, masterclasses, retreats, women's programs, and individual consultations, Rupinder has supported people in their personal growth, always placing dignity, safety, and empowerment at the heart of her work.",
      "She also brings years of experience in business and nonprofit leadership, having served as Executive Director of Fundación Mujer de Luz in Chile and worked in marketing at Sikh Dharma International. She currently serves as a Board Member of 3HO International and as a Minister of Sikh Dharma International.",
      "Rupinder is also a student of Gurbani Kirtan (Naad Yoga) under Ustad Narinder Singh of India.",
      "A wife and mother, Rupinder has lived the yogic lifestyle for over 17 years. Through her teaching, she inspires others to face life's challenges with courage, balance, and stability. Her approach invites students into a space of groundedness, clarity, and genuine integration.",
    ].join("\n\n"),
  },
  {
    id: "hari-bhajan-kaur",
    name: "Hari Bhajan Kaur",
    facilitatorNames: ["Hari Bhajan Kaur"],
    photo: `${MEDIA}/2026/10/Hari-Bhajan-Kaur-Khalsa.png`,
    bio: [
      "Naad Yoga & Kirtan Artist",
      "Hari Bhajan Kaur, whose name means Song of God, has spent her life singing mantras and Shabads since childhood. A devoted student of Naad Yoga, she has shared her gift of Kirtan around the world, touching thousands of hearts through her meditative mantra music and spiritual songs in English and Sanskrit.",
      "Through the teachings of Kundalini Yoga, meditation, and Gurbani, she has dedicated herself to supporting women and their families on their spiritual journeys, helping them cultivate inner strength, compassion, and a deeper connection with their true selves. She has also recorded an album featuring Shabads and affirmations created especially for women, offering a source of inspiration, reflection, and spiritual nourishment.",
      "Her music is infused with compassion, prayer, and spiritual strength. With her angelic voice and heartfelt devotion, she creates a space for inner stillness, healing, and connection, touching the heart and uplifting the spirit of all who listen.",
    ].join("\n\n"),
  },
  {
    id: "gurubachan-kaur",
    name: "Gurubachan Kaur",
    facilitatorNames: ["Gurubachan Kaur", "Gurubachan Kaur Khalsa"],
    photo: `${MEDIA}/2026/11/gurubachan_kaur_warm_v2_1795021486520.jpg`,
    bio: [
      "50+ Years Yogic Lifestyle & Community Leader",
      "Gurubachan Kaur has lived the yogic lifestyle for over 50 years, she has raised her three children through the teachings of Kundalini Yoga and Sikh Dharma and is now a proud grandmother of four. A dedicated businesswoman, she brings the same values of integrity, compassion, and service to her professional and personal life.",
      "Throughout the years, she has supported women, families, and couples through direct, compassionate communication and a practical, down-to-earth approach, helping them cultivate greater happiness, joy, healthier relationships, and a deeper experience of love in everyday life.",
      "Gurubachan Kaur is also the owner of Mata G Vegetarian Kitchen, which opened in Albuquerque's Nob Hill neighborhood in 2018. The name Mata G honors the respected and nurturing mother. Mata G aims to nourish the body and uplift the spirit, bringing health, happiness, and nourishment to the community.",
    ].join("\n\n"),
  },
  {
    id: "adi-shakti-kaur",
    name: "Adi Shakti Kaur",
    facilitatorNames: ["Adi Shakti Kaur"],
    photo: `${MEDIA}/2026/10/Adi-Shakti-Kaur_2-1.png`,
    bio: [
      "Educator, Musician & Kirtan Leader",
      "Adi Shakti Kaur is an educator who currently homeschools her four children, placing a special emphasis on nurturing their connection to the beautiful spiritual path and traditions of our community. She brings the teachings of Kundalini Yoga to life in practical, everyday ways, helping translate spiritual wisdom into meaningful experiences that support family life, personal growth, and a deeper connection to our values.",
      "She is actively involved in supporting the Children's Camp at the 3HO Summer Solstice, helping create a meaningful and enriching experience for the next generation.",
      "A gifted musician, Adi Shakti Kaur loves sharing Gurbani Kirtan from her heart with the Sangat. Through her music, her dedication to education, and her warm presence, she brings radiance, compassion, and joy to every space she enters, fostering an atmosphere of devotion, connection, and spiritual warmth.",
    ].join("\n\n"),
  },
  {
    id: "sat-bachan-kaur",
    name: "Sat Bachan Kaur",
    facilitatorNames: ["Sat Bachan Kaur"],
    photo: `${MEDIA}/2026/11/Foto-Sat-Bachan-Kaur.jpg`,
    bio: [
      "Founder of Kundalini Community Yoga School & Yoga Mujer · Lead Trainer in Conscious Pregnancy",
      "She is the founder of Kundalini Community Yoga School and Yoga Mujer, devoted to supporting women through the full arc of life, from pregnancy to motherhood and beyond. She is a Lead Trainer in Conscious Pregnancy, a KRI-approved program for prenatal and postnatal Kundalini Yoga teaching.",
      "A Sikh for 20 years, she has shared these teachings with women across Chile, the Americas, and Europe, empowering them with practical tools for resilience and self-trust. With a background in Anthropology and ongoing studies in Psychology (plus training in Aromatherapy and healing modalities) Sat Bachan brings warmth, depth, and real-life integration to this experience.",
    ].join("\n\n"),
  },
  {
    id: "nam-hari-kaur",
    name: "Nam Hari Kaur",
    facilitatorNames: ["Nam Hari Kaur", "Nam Hari Kaur Khalsa"],
    photo: `${MEDIA}/2026/11/Nam-Hari-Kaur.jpg`,
    bio: [
      "Akara Numerology Teacher & Author · 30+ Years of Counseling Experience",
      "Nam Hari Kaur Khalsa is a globally respected teacher of Akara Numerology with over 30 years of counseling experience. Co-founder and lead teacher of the Akara Numerology Mastery Academy, she trained personally with Yogi Bhajan for seven years and is the author of Akara Numerology.",
      "Her monthly numerology forecasts on 3HO.org are read worldwide and help thousands align with the energetic themes of each month. For this Women's Renewal Experience, Nam Hari offers guidance that brings clarity to your life cycles, strengthens your self-understanding, and supports decision-making from intuition rather than pressure, so you can live your identity with confidence.",
    ].join("\n\n"),
  },
];

/* ----------------------------------------------------------- categories */
const C = {
  sadhana: "Sadhana",
  gurdwara: "Gurdwara",
  walk: "Breathwalk",
  meal: "Meal",
  logistics: "Logistics",
  klass: "Class",
  circle: "Women's Circle",
  chant: "Chant Night",
};
const categories = Object.values(C).map((name) => ({
  id: `wre27-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`,
  name,
}));

/* -------------------------------------------------------------- program */
const DAYS = {
  "2027-06-28": "Monday",
  "2027-06-29": "Tuesday",
  "2027-06-30": "Wednesday",
};

const slugify = (text) =>
  text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const program = [];
function add(date, startTime, endTime, title, category, extra = {}) {
  const id = extra.id ?? `${date}-${startTime.replace(":", "")}-${slugify(title)}`;
  program.push({
    id,
    date,
    day: DAYS[date],
    startTime,
    endTime,
    title,
    category,
    location: extra.location ?? "",
    facilitator: extra.facilitator ?? "",
    description: extra.description ?? "",
  });
}

const SADHANA =
  "Early morning Kundalini Yoga and meditation practice for deep subconscious, emotional and physical cleansing.";
const GURDWARA_PROGRAM =
  "Live kirtan — traditional Sikh devotional music from the Siri Guru Granth Sahib, the central scripture of Sikhism. A calm, welcoming way to learn about Sikh practices and reflect.";
const WALK =
  "Charan Jaap: a mindful, grounding walk that combines conscious breathing with intentional walking to quiet the mind, reconnect with nature and return to the present moment. Wear weather-appropriate clothing, sunglasses, a sun visor and good shoes.";
const PAUSE = "Followed by a conscious pause: move, journal, draw or relax.";
const HEART_NUMBER =
  "2027 is a number 11 year in Numerology, and 11 is the balance of the head and the heart. Learn to calculate your own Heart number from your date of birth: it holds the secrets of your innermost desires, and being true to your heart is the high road to happiness and fulfillment.";

function morning(date) {
  add(date, "03:45", "06:00", "Sadhana", C.sadhana, { location: GURDWARA, description: SADHANA });
  add(date, "06:00", "06:30", "Gurdwara Program", C.gurdwara, { location: GURDWARA, description: GURDWARA_PROGRAM });
  add(date, "07:00", "07:30", "Breath & Grounding Walk", C.walk, { location: ENTRANCE, description: WALK });
  add(date, "07:30", "08:30", "Breakfast", C.meal, {
    location: LANGAR,
    description: "Vegetarian breakfast, served outside the Langar Hall.",
  });
}

// Day 1 · Monday, June 28 — Release: Return to Yourself
const D1 = "2027-06-28";
morning(D1);
add(D1, "08:30", "09:00", "Registration & Check-in", C.logistics, {
  location: LANGAR,
  description:
    "Check in and get settled before the first class. Bring your yoga mat, blanket, notepad, water bottle and everything you'll need during the classes. The Langar Hall is our classroom for the whole experience.",
});
add(D1, "09:00", "12:00", "Women's Circle: Returning to Your Essence", C.circle, {
  location: LANGAR,
  facilitator: "Rupinder Khalsa",
  description: [
    "How much of the way you live is truly you, and how much comes from expectations, old beliefs and habits carried for years? Explore the true nature of women according to the yogic teachings. Through Kundalini Yoga, meditation, journaling and inner silence, begin to uncover the patterns that keep you stuck and let go of what no longer reflects the woman you want to be.",
    PAUSE,
  ].join("\n\n"),
});
add(D1, "12:00", "13:30", "My Heart Knows the Way — Part 1", C.klass, {
  location: LANGAR,
  facilitator: "Nam Hari Kaur",
  description: HEART_NUMBER,
});
add(D1, "13:30", "14:30", "Lunch", C.meal);
add(D1, "14:30", "16:00", "Moon Centers: The Intimate Map of Your Sensitivity", C.klass, {
  location: LANGAR,
  facilitator: "Sat Bachan Kaur",
  description: [
    "A woman's energy moves through eleven moon centers, shaping her moods and emotions. Learn to recognize your cycle and meet it with compassion instead of resistance. Through kriya and meditation, return to the heart as your steady center.",
    PAUSE,
  ].join("\n\n"),
});
add(D1, "16:30", "17:00", "Bhangra Dance to Renew Yourself", C.klass, {
  location: LANGAR,
  // The page credits "Rupinder Kaur" here (docs/WRE27.md, open question 1).
  facilitator: "Rupinder Kaur",
  description:
    "Increase your vitality and balance your glandular system through the joyful, energizing rhythms of Bhangra. Let movement release stagnant energy, express yourself freely and experience the power of joy.",
});
add(D1, "17:00", "18:15", "Dinner, Chant Night & Optional Gurdwara Tour", C.chant, {
  description: "Vegetarian dinner and chanting together, with an optional tour of the Gurdwara.",
});

// Day 2 · Tuesday, June 29 — Reconnect: Awaken the Heart
const D2 = "2027-06-29";
morning(D2);
add(D2, "08:30", "11:00", "Awakening the Wisdom of the Heart", C.klass, {
  location: LANGAR,
  facilitator: "Rupinder Khalsa",
  description: [
    "Your heart holds a wisdom beyond words: a capacity to love, to connect, and to embrace yourself and others with compassion. Life's experiences can lead us to build walls. Create space to soften them, reconnect with your heart, and rediscover the freedom of loving more openly, deeply and authentically.",
    PAUSE,
  ].join("\n\n"),
});
add(D2, "11:30", "13:00", "My Heart Knows the Way — Part 2", C.klass, {
  location: LANGAR,
  facilitator: "Nam Hari Kaur",
  description: HEART_NUMBER,
});
add(D2, "13:00", "14:00", "Lunch", C.meal);
add(D2, "14:00", "16:00", "Self-Healing Through the Sound Current", C.klass, {
  location: LANGAR,
  facilitator: "Hari Bhajan Kaur",
  description: [
    "Explore the Bhandh Jameeai Shabad as a practice for healing and nurturing your relationship with the inner feminine: its pronunciation, meaning and benefits, how to chant and listen with intention and projection, and the deeper significance of its final two lines — including how it can bring healing to the men in our lives.",
    PAUSE,
  ].join("\n\n"),
});
add(D2, "16:30", "17:00", "I Am Divine: Celestial Communication for Self Love", C.klass, {
  location: LANGAR,
  facilitator: "Adi Shakti Kaur",
  description:
    "Purify and relax your brain through the nerve connections of your fingertips: when your hands and body meet, internal music is created. Release doubts about your own divine creativity, balance your energy, relax your nervous system and strengthen your Radiant Body.",
});
add(D2, "17:00", "18:15", "Dinner & Chant Night", C.chant, {
  description: "Vegetarian dinner and chanting together.",
});

// Day 3 · Wednesday, June 30 — Radiate: Embody Your Truth
const D3 = "2027-06-30";
morning(D3);
add(D3, "08:30", "11:30", "Leading from the Heart: The Power of Your Presence", C.klass, {
  location: LANGAR,
  facilitator: "Rupinder Khalsa",
  description: [
    "Let your inner transformation become an outward expression: radiate your presence, inspire others through the way you live, and create a meaningful impact without losing yourself in the process.",
    PAUSE,
  ].join("\n\n"),
});
add(D3, "12:00", "13:30", "Nourishing the Light: Yogic Food to Radiate Your Truth", C.klass, {
  location: LANGAR,
  facilitator: "Sat Bachan Kaur",
  description:
    "Your radiance begins on your plate. Drawing on the yogic diet, discover the foods recommended for women and simple ways to nourish vitality and clarity.",
});
// The page lists lunch 1:30–2:30 and this class from 2:00 (docs/WRE27.md, open question 2).
add(D3, "13:30", "14:30", "Lunch", C.meal);
add(D3, "14:00", "16:00", "The Art of Intuitive and Heart-Centered Communication", C.klass, {
  location: LANGAR,
  facilitator: "Gurubachan Kaur Khalsa",
  description: [
    "Practical tools for communicating with greater awareness, clarity and compassion. Learn to express yourself authentically, listen with presence, and navigate challenging conversations without losing connection with yourself or others.",
    PAUSE,
  ].join("\n\n"),
});
add(D3, "16:15", "17:45", "Final Women's Circle & Meditation", C.circle, {
  location: LANGAR,
  description:
    "A sacred circle to close the experience: honor your journey, reflect on what you discovered and celebrate the woman you are becoming. You'll choose a meaningful 40-day practice to carry the changes into daily life.",
});
add(D3, "17:45", "19:00", "Dinner & Chant Night", C.chant, {
  description: "Vegetarian dinner and chanting together. The experience ends at 7:00 PM.",
});

/* ----------------------------------------------------------- info pages */
const infoPages = [
  {
    id: "wre27-about",
    title: "About the Experience",
    group: "start-here",
    sort: 0,
    featured: true,
    content: [
      "## The Journey to the Heart",
      "Somewhere along the way, we learned to guard our hearts. We learned to be strong, to carry the weight of expectations, and to show up for everyone else. Yet in protecting ourselves, we quietly placed our own joy and vitality on hold.",
      "¶",
      "This immersion is an invitation to lay down that armor and remember the freedom of simply feeling alive: three days into healing, reconnection, and the freedom to love more openly.",
      "> When you stop defending and begin listening, the clarity you've been seeking is already waiting within.",
      "## Is this experience for you?",
      "This experience is for women who feel ready to make space for themselves and explore a deeper relationship with their own hearts. Whether you are seasoned in practice or newly drawn to the sacred, this retreat meets you exactly as you are.",
      "∙ Perhaps you have spent years caring for others and are finally ready to pause, receive, and reconnect with your own essence.",
      "∙ Perhaps you are moving through a life transition and want to navigate the next chapter with renewed clarity, strength, and trust.",
      "∙ Perhaps life is good on the outside, yet you sense there is far more space for true joy, ease, and authentic expression.",
      "∙ Or perhaps you simply feel called to deepen your spiritual practice, explore Kundalini Yoga, and share sacred space with conscious women.",
      "No prior Kundalini Yoga experience is needed: teachers offer clear instructions, modifications and trauma-informed guidance, and you can always rest or pause.",
      "## What you will experience",
      "Nine doorways back to your center, blending ancestral yogic technology with sisterhood and sacred creative expression:",
      "∙ Kundalini Yoga",
      "∙ Meditation",
      "∙ Sound",
      "∙ Movement",
      "∙ Dance",
      "∙ Art",
      "∙ Women's circles",
      "∙ Nourishing food",
      "∙ Numerology",
      "## Three days, three themes",
      "∙ Day 1 · Release — Return to Yourself: quiet the mental noise and loosen old patterns.",
      "∙ Day 2 · Reconnect — Awaken the Heart: deepen your connection with intuition and feminine wisdom.",
      "∙ Day 3 · Radiate — Embody Your Truth: live from your truth, with renewed clarity to lead, create and love.",
      "## What you will gain",
      "∙ A deeper relationship with yourself: meet yourself beyond self-judgment and old stories.",
      "∙ A more open and loving heart: feel deeply without being defined by every passing feeling, and give and receive love freely.",
      "∙ A stronger connection with women: circles, shared practice, conversation, laughter and movement, free from comparison.",
      "## Practical tools for everyday life",
      "∙ Stillness amid demands: moments of calm and emotional balance even when daily life feels demanding.",
      "∙ Conscious leadership: lead and communicate with clarity and purpose at work, in your business and in your community.",
      "∙ New ways of responding: recognize old patterns and choose responses aligned with your deeper values.",
      "∙ Intentional relationships: more presence, gratitude and openness in your relationships and practices.",
      "## When you go home",
      "You return home with a quieter mind, a deeper sense of connection, and a clearer understanding of what truly matters to you, inspired to protect space for the practices that nourish your spirit every day.",
      "> You do not need to become someone else to live a more joyful and fulfilling life. You can begin by coming home to yourself.",
      "## Registration",
      "Register online at register.3ho.org. Active 3HO Premium and IKYTA members save $50: ask 3HO Support or IKYTA Support for your member code before you buy.",
    ].join("\n"),
  },
  {
    id: "wre27-arrival",
    title: "Venue & Arrival",
    group: "start-here",
    sort: 1,
    featured: true,
    content: [
      "## Hacienda Guru Ram Das Ashram",
      "Hacienda de Guru Ram Das Gurdwara, Española, New Mexico 87532 — in the Rio Grande Valley between Santa Fe and Taos, about a 20-minute drive from Guru Ram Das Puri, where Summer Solstice takes place.",
      "## Coming from Summer Solstice",
      "Once Solstice concludes, drive down the mountain to Española and arrive in time for the opening on Monday, June 28. Arrival guidelines with check-in times and parking directions will be sent before the event.",
      "## Check-in",
      "Check-in is in the Langar Hall, Monday 8:30–9:00 AM. The Langar Hall is our classroom for the whole experience.",
      "## What to bring",
      "∙ Yoga mat and blanket",
      "∙ Notepad",
      "∙ Water bottle",
      "∙ Anything you'll need during the classes",
      "∙ Weather-appropriate clothing, sunglasses and a sun visor for the morning walk",
    ].join("\n"),
  },
  {
    id: "wre27-lodging-meals",
    title: "Lodging & Meals",
    group: "camp-life",
    sort: 0,
    content: [
      "## Meals are included",
      "Breakfast, lunch and dinner every day, plus herbal teas and refreshments. Meals are wholesome and vegetarian.",
      "## Lodging is not included",
      "Registration does not include overnight lodging. Community options within walking distance or a short drive:",
      "∙ LYF Rentals — lyfrentals.com",
      "∙ Española Ashram Accommodations — espanolaashram.com",
      "> Rooms fill quickly right after Summer Solstice. Book your stay as early as possible.",
      "## Nearby",
      "Grocery stores, organic markets, pharmacies and everyday essentials are close by, with easy parking at the ashram.",
    ].join("\n"),
  },
  {
    id: "wre27-refunds",
    title: "Cancellations & Transfers",
    group: "faq",
    sort: 0,
    content: [
      "## Cancellations until June 13, 2027",
      "Cancel up to 15 days before the event for a partial refund. Each ticket carries a $75.00 cancellation fee; payment processing and booking fees are non-refundable. Send your request in writing to 3HO Support.",
      "## Transfers from June 14, 2027",
      "From June 14 no refunds are issued, but you can transfer 100% of your ticket payment to another attendee for this 2027 experience. Send the transfer request in writing to 3HO Support.",
    ].join("\n"),
  },
];

/* ------------------------------------------------------------- landings */
const landingBody = {
  status: "published",
  publishedAt: "2026-12-09T15:00:00+00:00",
  kicker: "After Summer Solstice 2027",
  title: NAME,
  tagline: "The Journey to the Heart: three days to release, reconnect and radiate, right after Summer Solstice.",
  summary: "June 28-30, 2027 in Española, NM. Kundalini Yoga, sound, movement and women's circles.",
  startDate: "2027-06-28",
  endDate: "2027-06-30",
  location: "Hacienda Guru Ram Das Ashram, Española, NM",
  hero: { image: IMG.hero, alt: "Two women smiling together at a 3HO gathering" },
  cardImage: IMG.embrace,
  cardImageAlt: "Two women embracing outdoors",
  facts: [
    { icon: "calendar", label: "Dates", value: "June 28-30, 2027" },
    { icon: "map-pin", label: "Venue", value: "Hacienda Guru Ram Das Ashram" },
    { icon: "utensils", label: "Meals", value: "All vegetarian meals included" },
  ],
  cta: { url: utm("landing"), label: "Register today" },
  highlights: [
    "The smoothest transition after Summer Solstice and White Tantric Yoga®, 20 minutes away.",
    "Kundalini Yoga, meditation, sound, dance, art, numerology and women's circles.",
    "Beginner-friendly, with practical tools to carry home.",
  ],
  about: {
    kicker: "What you get",
    title: "Nine doorways back to your center",
    body: [
      "Somewhere along the way, we learned to guard our hearts. This immersion is an invitation to lay down that armor and remember the freedom of simply feeling alive.",
      "Each day has a theme, guiding you step by step from stillness and release into heart-centered connection and everyday empowerment.",
    ].join("\n\n"),
    image: IMG.heart,
    imageAlt: "A woman in white meditating with her hands on her heart",
    includes: [
      "Daily Sadhana and Gurdwara program",
      "Kundalini Yoga and meditation",
      "Sound current and kirtan",
      "Bhangra dance and Celestial Communication",
      "Akara Numerology: your Heart number",
      "Women's circles and a 40-day practice to take home",
      "Vegetarian breakfast, lunch and dinner",
    ],
    callout: {
      icon: "utensils",
      title: "Meals included. Lodging is not included.",
      body: "Rooms near Española fill quickly right after Solstice. Book your stay early.",
    },
  },
  schedule: {
    kicker: "Program",
    title: "Three days, three themes",
    days: [
      {
        label: "Day 1",
        date: "Jun 28",
        title: "Release — Return to Yourself",
        items: ["Sadhana", "Women's Circle", "Numerology", "Moon Centers", "Bhangra", "Chant night"],
      },
      {
        label: "Day 2",
        date: "Jun 29",
        title: "Reconnect — Awaken the Heart",
        items: ["Sadhana", "Wisdom of the Heart", "Numerology", "Sound current", "Celestial Communication"],
      },
      {
        label: "Day 3",
        date: "Jun 30",
        title: "Radiate — Embody Your Truth",
        items: ["Sadhana", "Leading from the Heart", "Yogic food", "Heart-centered communication", "Closing circle"],
      },
    ],
  },
  people: {
    kicker: "Teachers",
    title: "Meet your teachers",
    items: teachers.map((teacher) => ({
      name: teacher.name,
      role: teacher.bio.split("\n\n")[0],
      photo: teacher.photo,
    })),
  },
  banner: {
    title: "Member savings",
    body: "Active 3HO Premium and IKYTA members save $50. Ask 3HO Support or IKYTA Support for your code before you buy.",
    linkLabel: "Read the FAQ",
    linkUrl: "#landing-faq",
  },
  faq: {
    kicker: "FAQ",
    title: "Good to know",
    items: [
      {
        question: "Can I attend if I'm new to Kundalini Yoga?",
        answer:
          "Yes. The experience is beginner-friendly: teachers give clear instructions, modifications and trauma-informed guidance, and you can rest or pause whenever you need.",
      },
      {
        question: "How does the transition from Summer Solstice work?",
        answer:
          "After Solstice, take the scenic 20-minute drive down to Hacienda Guru Ram Das Ashram in Española and arrive for the opening on June 28. Arrival guidelines with check-in times and parking directions are sent before the event.",
      },
      {
        question: "Is lodging included?",
        answer:
          "No. Registration includes all meals but not overnight lodging. Nearby rooms fill quickly after Solstice, so book early.",
        links: [
          { label: "LYF Rentals", href: "https://www.lyfrentals.com/" },
          { label: "Española Ashram stays", href: "https://www.espanolaashram.com/pages/accommodations" },
        ],
      },
      {
        question: "What is the cancellation policy?",
        answer:
          "Until June 13, 2027 you can cancel for a partial refund, minus a $75 fee per ticket; processing and booking fees are non-refundable. From June 14 there are no refunds, but you can transfer your ticket to another attendee. Requests go in writing to 3HO Support.",
      },
    ],
  },
};

const landings = [
  // On Winter Solstice's home and, pinned, on the App Home for everyone.
  { id: "landing-wre27", eventSlug: MOCK_WSOL, pinned: true, ...landingBody },
  // On the event's own home, so opening the event also offers registration.
  { id: "landing-wre27-event", eventSlug: SLUG, pinned: false, ...landingBody, kicker: "Registration" },
  // On Summer Solstice 2027's home: the people already going to Solstice are the
  // likeliest to stay on. Not pinned, so the App Home keeps a single WRE tile.
  { id: "landing-wre27-ssol27", eventSlug: "summer-solstice-2027", pinned: false, ...landingBody, kicker: "Right after Solstice" },
];

/* ----------------------------------------------------------- assertions */
const venueNames = new Set(venues.map((venue) => venue.name));
const facilitatorNames = new Set(teachers.flatMap((teacher) => teacher.facilitatorNames));
const categoryNames = new Set(categories.map((category) => category.name));
const ids = new Set();
const unmatchedFacilitators = [];

for (const item of program) {
  if (ids.has(item.id)) throw new Error(`duplicate program id ${item.id}`);
  ids.add(item.id);
  if (item.location && !venueNames.has(item.location)) throw new Error(`unknown venue "${item.location}" in ${item.id}`);
  if (!categoryNames.has(item.category)) throw new Error(`unknown category "${item.category}" in ${item.id}`);
  if (item.facilitator && !facilitatorNames.has(item.facilitator)) unmatchedFacilitators.push(`${item.id}: ${item.facilitator}`);
}

// Only the Bhangra credit is allowed to miss (open question 1 in docs/WRE27.md).
const allowedMisses = new Set(["Rupinder Kaur"]);
const unexpected = unmatchedFacilitators.filter((line) => !allowedMisses.has(line.split(": ")[1]));
if (unexpected.length) throw new Error(`facilitators without a teacher:\n${unexpected.join("\n")}`);

/* ---------------------------------------------------------------- write */
const previous = existsSync(FIXTURE) ? JSON.parse(readFileSync(FIXTURE, "utf8")) : null;

const fixture = {
  _comment:
    "A Woman's Renewal Experience 2027 as an event of its own, transcribed from https://www.3ho.org/womans-renewal-experience-2027/ by scripts/wre27-event.mjs (reading decisions and open questions in docs/WRE27.md). Images are the 3ho.org Media Library files the page uses. Do not edit by hand: change the script and re-run it.",
  ok: true,
  version: (previous?.version ?? 0) + 1,
  event: {
    slug: SLUG,
    name: NAME,
    startDate: "2027-06-28",
    endDate: "2027-06-30",
    location: "Hacienda Guru Ram Das Ashram, Española, NM 87532",
    timezone: "America/Denver",
    status: "active",
  },
  program,
  teachers,
  venues,
  categories,
  infoPages,
  menus: [],
  dishes: [],
};

writeFileSync(FIXTURE, `${JSON.stringify(fixture, null, 2)}\n`);

const home = JSON.parse(readFileSync(HOME, "utf8"));
home.events[SLUG] = {
  summary:
    "The Journey to the Heart: three days of Kundalini Yoga, sound, movement and women's circles in Española, right after Summer Solstice.",
  cover: IMG.hero,
  registrationUrl: utm("events_list"),
};
const ours = new Set(landings.map((landing) => landing.id));
home.landings = [...home.landings.filter((landing) => !ours.has(landing.id)), ...landings];
writeFileSync(HOME, `${JSON.stringify(home, null, 2)}\n`);

mkdirSync(dirname(PRODUCTION_LANDINGS), { recursive: true });
const production = landings.map((landing) =>
  landing.eventSlug === MOCK_WSOL ? { ...landing, eventSlug: PRODUCTION_WSOL } : landing,
);
writeFileSync(PRODUCTION_LANDINGS, `${JSON.stringify(production, null, 2)}\n`);

console.log(
  `${FIXTURE}: v${fixture.version}, ${program.length} sessions, ${teachers.length} teachers, ${venues.length} venues, ${infoPages.length} info pages`,
);
if (unmatchedFacilitators.length) console.log(`facilitators without a teacher (expected): ${unmatchedFacilitators.join("; ")}`);
console.log(`${HOME}: ${landings.length} landings; ${PRODUCTION_LANDINGS}`);
