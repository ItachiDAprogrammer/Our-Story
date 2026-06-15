// ============================================================
// OUR STORY — Centralized Data File
// ============================================================
// To add new content, simply add a new object to the relevant array.
// No component changes are needed.
//
// Media assets go in:
//   /public/photos/   — images
//   /public/audio/    — audio files
//   /public/videos/   — video files
// ============================================================

// ── Configuration ────────────────────────────────────────────
export const config = {
  /** The password required to access the app */
  password: "1821",
  /** The date the relationship began (YYYY-MM-DD) */
  relationshipStartDate: "2024-05-09",
  /** Hero section */
hero: {
  title: "Our Journey",
  subtitle:
    "It started with a text asking for your name, surname, date of birth and blood type 🩸. The rest is history.",
  heroImage: "/photos/hero.jpg",
},
  /** Navigation chapter labels */
  chapters: [
    { id: "beginning", label: "The Beginning", number: 1 },
    { id: "milestones", label: "Milestones", number: 2 },
    { id: "memories", label: "Favorite Memories", number: 3 },
    { id: "love", label: "What I Love About You", number: 4 },
    { id: "future", label: "The Future", number: 5 },
    { id: "final", label: "Final Message", number: 6 },
  ],
};

// ── Type Definitions ─────────────────────────────────────────
export interface BeginningEntry {
  date: string;
  title: string;
  description: string;
  image?: string;
  audio?: string;
}

export interface Milestone {
  date: string;
  title: string;
  description: string;
}

export interface FavoriteMemory {
  image: string;
  caption: string;
  story: string;
  date: string;
  audio?: string;
  video?: string;
}

export interface LoveReason {
  title: string;
  explanation: string;
}

export interface FuturePlan {
  title: string;
  description: string;
  targetDate?: string;
}

export interface FinalMessage {
  text: string;
  audio?: string;
  video?: string;
}

// ── Chapter 1: The Beginning ────────────────────────────────
export const beginningEntries: BeginningEntry[] = [
  {
    date: "2024-05-07",
    title: "The Badoo Profile",
    description:
      "Our story started in a way neither of us could have predicted. I came across your profile on Badoo and immediately noticed how interesting you were. You even had your number in your bio. Instead of matching with you, I took the number and swiped left because, in my mind, I already had what I needed and didn't want to waste a swipe. We still laugh about that today. Looking back, it's funny to think that one left swipe somehow led to one of the most important relationships of my life.",
       image: "/photos/beginning-1.jpg",
  },
  
  {
    date: "2024-05-09",
    title: "Name, Surname, Date of Birth and Blood Type",
    description:
      "A few days later, I finally sent a message. Not a normal introduction, not a boring 'Hi'. Instead I sent: 'Name, surname, date of birth and blood type 🩸? In that particular order.' Your response was immediate: 'Excuse me.' I replied, 'You are excused. Please provide the details.' You answered, 'Well I don't do well with instructions, maybe if you add please.' From the very beginning you were witty, playful and impossible to intimidate. That conversation never really ended. It simply became us.",
  },
  {
    date: "2024-05-10",
    title: "The Three Hour Call",
    description:
      "Within the first week of talking, we had our first phone call. Neither of us planned for it to last very long, but somehow three hours passed before we even realized it. The conversation flowed so naturally that time disappeared. Looking back, that call was one of the first signs that what we had was special. We simply never ran out of things to say to each other.",
  },
  {
    date: "2024-05-22",
    title: "The Things That Made Me Notice",
    description:
      "Very early on, I started noticing things about you that stood out from everyone else. The way you spoke about your relationship with God. The kindness and respect you showed people. The maturity you carried despite being younger than me. You made it easy to admire you. Long before our first date, I already knew there was something different about you.",
  },
];

// ── Chapter 2: Milestones ───────────────────────────────────
export const milestones: Milestone[] = [
  {
    date: "2024-05-07",
    title: "Found You on Badoo",
    description:
      "The day I found your profile, took your number and accidentally started our story.",
  },
  {
    date: "2024-05-09",
    title: "The Blood Type Message",
    description:
      "The message that started everything: 'Name, surname, date of birth and blood type 🩸?'",
  },
  {
    date: "2024-05-10",
    title: "The Three Hour Call",
    description:
      "Our first call lasted three hours before either of us realized it.",
  },
  {
    date: "2024-08-13",
    title: "Our First Date",
    description:
      "The day we finally met in person at the Union Buildings.",
  },
  {
    date: "2024-08-13",
    title: "First Kiss",
    description:
      "A moment at Burgers Park that I'll never forget.",
  },
  {
    date: "2025-05-09",
    title: "One Year Together",
    description:
      "One year of choosing each other every single day.",
  },
  {
    date: "2026-05-09",
    title: "Two Years Together",
    description:
      "Two years later, and somehow I love you even more.",
  },
];

// ── Chapter 3: Favorite Memories ────────────────────────────
export const favoriteMemories: FavoriteMemory[] = [
  {
    image: "/photos/memory-1.jpg",
    caption: "Our First Date",
    story:
      "After weeks of talking, you travelled all the way from Rustenburg to Pretoria so we could finally meet in person. The moment I saw you, the first thing I noticed was your beautiful big eyes. I remember thinking you were even more beautiful than your pictures. Throughout the day I kept finding myself looking at you whenever you weren't paying attention, simply admiring how beautiful you were.",
    date: "2024-05-09",
  },
  {
    image: "/photos/memory-2.jpg",
    caption: "The First Kiss",
    story:
      "At Burgers Park we were filming a video together. The plan was simple: walk down the alley, hug, and keep walking. But you had a better idea. The moment we hugged, you kissed me. I wasn't expecting it, but I loved every second of it. What was supposed to be a video became one of my favorite memories.",
    date: "2024-05-09",
  },
  {
    image: "/photos/memory-3.jpg",
    caption: "The Photo I Love Most",
    story:
      "Out of all the photos we've taken together, my favorite is the one where you're hugging me from behind. It's not because it's the most perfect photo. It's because it captures us. It captures your warmth, your affection, and the comfort I feel when you're close to me.",
    date: "2024-05-09",
  },
];

// ── Chapter 4: What I Love About You ────────────────────────
export const loveReasons: LoveReason[] = [
  {
  title: "Your Relationship With God",
  explanation:
    "One of the first things that drew me to you was the way you spoke about God. Your faith isn't something you put on for people to see. It's part of who you are, and it influences the way you live, love and treat others."
},
{
  title: "Your Kindness",
  explanation:
    "You treat people with kindness and respect. It's not something you switch on and off. It's simply who you are."
},
{
  title: "Your Maturity",
  explanation:
    "Even though you're younger than me, you've shown a level of maturity that constantly surprises me. You approach life, relationships and challenges with wisdom beyond your years."
},
{
  title: "Your Innocence",
  explanation:
    "There's something incredibly pure about the way you see the world. Your innocence makes me smile and reminds me that not everything has to be complicated."
},
{
  title: "Your Sense Of Humor",
  explanation:
    "You're the first genuinely funny woman I've ever dated. We laugh constantly, and some of my happiest moments are simply us being ridiculous together."
},
{
  title: "Your Selflessness",
  explanation:
    "You once told me not to buy you anything I had never bought my mother. That single sentence told me more about your character than words ever could."
},
{
  title: "The Way You Never Ask For Anything",
  explanation:
    "You've never asked me for money or expected things from me. Even when travelling to see me, you've often used your own resources. Your love has never been transactional."
},
{
  title: "The Way You Choose Us",
  explanation:
    "Long-distance relationships aren't easy. We've only seen each other four times in two years, yet you continue choosing us every single day."
},
{
  title: "Your Beautiful Eyes",
  explanation:
    "The first thing I noticed when I saw you in person was your eyes. They're still one of my favorite things about you."
},
{
  title: "Everything",
  explanation:
    "I could keep writing forever, but the truth is simple: I love you. Not just parts of you. All of you."
},
];

// ── Chapter 5: The Future ───────────────────────────────────
export const futurePlans: FuturePlan[] = [
  {
    title: "Close The Distance",
    description:
      "For most of our relationship, we've loved each other through phone calls, messages and far too many goodbyes. More than anything, I look forward to the day when seeing you doesn't require planning, travelling or counting down the days. The future I dream about starts with us finally being in the same place.",
  },
  {
    title: "Build A Home Together",
    description:
      "Not just a house, but a place that feels like us. A place filled with laughter, prayer, inside jokes and the memories we'll continue creating together. Somewhere we can finally come home to each other every day.",
  },
  {
    title: "Grow Closer To God Together",
    description:
      "One of the first things I admired about you was your relationship with God. I pray that in the future we continue helping each other grow spiritually, encouraging one another and keeping God at the center of everything we build together.",
  },
  {
    title: "Marriage",
    description:
      "One day I want to stand before God, our families and everyone we love, and promise to choose you for the rest of my life. Not because we have to, but because after everything we've been through, you're still the person I want beside me.",
  },
  {
    title: "A Family Of Our Own",
    description:
      "I already see the qualities that will make you an incredible wife and mother. Your kindness, patience, maturity and selflessness are gifts that deserve to be shared with a family of our own one day.",
  },
  {
    title: "Growing Old Together",
    description:
      "The dream isn't one big moment. It's thousands of ordinary moments shared over decades. I want the gray hair, the inside jokes, the stories we've told a hundred times and the comfort of knowing that after all those years, I'd still choose you.",
  },
];

// ── Chapter 6: Final Message ────────────────────────────────
export const finalMessage: FinalMessage = {
  text: `My love,

If you've made it this far, thank you for taking this journey with me.

Looking back through all these memories reminded me of just how unlikely our story is. It started with a Badoo profile, a number in a bio, and a message asking for your name, surname, date of birth and blood type. Somehow, from that one message, we became us.

We've spent most of our relationship separated by distance. We've only seen each other a handful of times, yet somehow we've spoken every single day. There were moments where the distance was difficult. Moments where we missed each other more than words could explain. Moments where we didn't know when we'd see each other again.

But through all of it, you've always been worth choosing.

One of the things I love most about you is that you've never tried to make my life harder. You've always been thoughtful, patient and understanding. I'll never forget when you told me not to buy you anything I've never bought my mother. In that moment, I saw the kind of woman you are. A woman of character, kindness and values.

You are one of the funniest people I know. You're kind. You're beautiful. You're mature. You love God. You make me laugh. You challenge me. You make difficult days easier and good days even better.

Most importantly, you make me feel loved.

I don't know exactly what the future looks like. I don't know where every road will lead. What I do know is that when I think about the future, you're there. In every version of it.

Thank you for loving me.

Thank you for choosing me.

Thank you for being you.

I love you.

Forever yours. Shake Shake Shake.`,
};
