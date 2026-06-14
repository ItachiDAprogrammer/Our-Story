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
  password: "ourstory2024",
  /** The date the relationship began (YYYY-MM-DD) */
  relationshipStartDate: "2022-06-15",
  /** Hero section */
  hero: {
    title: "Our Story",
    subtitle: "A love letter written in moments, memories, and all the little things that make us… us.",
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
    date: "2022-06-15",
    title: "The Day We Met",
    description:
      "It was one of those ordinary days that somehow turned extraordinary. I remember the room feeling different the moment you walked in — like the air shifted just enough to make me look up. We exchanged a few words, nothing profound, but something clicked. It wasn't fireworks or movie-magic; it was quieter than that. It was the feeling of recognizing something you didn't know you'd been waiting for. I went home that night and couldn't stop thinking about your laugh, the way you tilted your head when you listened, the warmth in your eyes. That was the beginning — not of a grand story, but of ours.",
    image: "/photos/beginning-1.jpg",
  },
  {
    date: "2022-06-20",
    title: "Our First Conversation",
    description:
      "Five days later, and we found ourselves talking for hours. Not the polite small talk of strangers, but the real kind — the kind where you accidentally reveal too much and don't regret it. You told me about your childhood dreams, the ones you'd shelved but never quite abandoned. I told you about mine. We discovered that we both believed in the same impossible things: that kindness matters more than cleverness, that the best stories don't always have happy endings, and that coffee is always better when someone makes it for you. By the end of that conversation, I knew I wanted a thousand more just like it.",
  },
  {
    date: "2022-07-04",
    title: "The First 'I Like You'",
    description:
      "It happened on a warm July evening, under a sky that was just starting to show its stars. The words tumbled out before I could arrange them into something clever or smooth. I said it simply, honestly, without any of the rehearsed speeches I'd been drafting in my head for days. And you smiled — that smile, the one that starts in your eyes before it reaches your mouth — and said it back. No games, no waiting, no pretending it wasn't a big deal. It was a big deal. It still is. That was the moment our story went from 'maybe' to 'definitely.'",
  },
];

// ── Chapter 2: Milestones ───────────────────────────────────
export const milestones: Milestone[] = [
  {
    date: "2022-06-15",
    title: "First Meeting",
    description: "The day everything started — a chance encounter that changed both our lives forever.",
  },
  {
    date: "2022-07-04",
    title: "First 'I Like You'",
    description: "The evening we finally said what we'd both been feeling, under a sky full of stars.",
  },
  {
    date: "2022-08-12",
    title: "First Official Date",
    description: "Dinner at that little Italian place with the fairy lights. We stayed until they closed.",
  },
  {
    date: "2022-10-31",
    title: "First Halloween Together",
    description: "We wore matching costumes and laughed the entire night. You made even silly things special.",
  },
  {
    date: "2022-12-25",
    title: "First Christmas",
    description: "Our first holiday as a couple, spent exchanging thoughtful gifts and holding hands by the fire.",
  },
  {
    date: "2023-02-14",
    title: "First Valentine's Day",
    description: "You surprised me with a handwritten letter. I've kept it safely tucked away ever since.",
  },
  {
    date: "2023-06-15",
    title: "One Year Together",
    description: "A full year of growing, learning, and falling deeper in love with every passing day.",
  },
  {
    date: "2023-09-03",
    title: "Our First Trip",
    description: "That weekend getaway where we got lost, found hidden beaches, and made memories for a lifetime.",
  },
  {
    date: "2024-06-15",
    title: "Two Years Together",
    description: "Two years of choosing each other every single day, and it only keeps getting better.",
  },
  {
    date: "2024-12-31",
    title: "New Year's Promise",
    description: "We rang in the new year with a promise: every year from now on, we'd be together for this moment.",
  },
];

// ── Chapter 3: Favorite Memories ────────────────────────────
export const favoriteMemories: FavoriteMemory[] = [
  {
    image: "/photos/memory-1.jpg",
    caption: "The Afternoon We Got Lost",
    story:
      "We were trying to find that bakery everyone kept talking about — the one with the famous croissants. But somewhere between the third wrong turn and the completely unintentional detour through a neighborhood we'd never seen, we stopped caring about the destination. You grabbed my hand and said, 'Let's just see where this goes.' We found a tiny bookshop tucked between two old buildings, and you spent twenty minutes in the poetry section while I pretended to browse but really just watched you. We never did find the bakery. But we found something better: the understanding that the best moments aren't planned — they're discovered together.",
    date: "2023-09-03",
  },
  {
    image: "/photos/memory-2.jpg",
    caption: "That Sunset on the Rooftop",
    story:
      "It was one of those golden-hour moments that photographs can never quite capture. We'd climbed up to the rooftop with nothing but a blanket and two cups of tea, thinking we'd just enjoy the quiet. But then the sky started doing that thing — turning amber, then rose, then deep violet — and we both just sat there in silence. Not the awkward kind, but the kind that says everything. You leaned your head on my shoulder, and I thought: this is it. This is the moment I want to remember when I'm ninety and forgetting everything else. Some sunsets are just skies. That one was a promise.",
    date: "2023-07-22",
  },
  {
    image: "/photos/memory-3.jpg",
    caption: "Our Rainy Morning Ritual",
    story:
      "It started raining on a Saturday morning — the kind of rain that doesn't ask permission, just arrives and rearranges all your plans. We were supposed to go to the farmer's market, but instead we stayed in. You made coffee while I found that old playlist we both love. We danced in the kitchen — badly, enthusiastically, without any choreography except the way our bodies naturally move together. The rain drummed on the windows, the apartment smelled like fresh coffee, and for those few hours, the whole world shrank to just the two of us. Now, every time it rains, I think of that morning. It's become our ritual — an unspoken agreement that sometimes the best plan is no plan at all.",
    date: "2023-11-18",
  },
];

// ── Chapter 4: What I Love About You ────────────────────────
export const loveReasons: LoveReason[] = [
  {
    title: "Your Laugh",
    explanation:
      "Your laugh is the kind that makes everyone in the room smile, even if they don't know what's funny. It's genuine and unguarded, starting soft and then growing until it fills every corner. I've heard it thousands of times now, and it still makes my heart skip. It's the sound of pure joy, and I want to spend my life being the reason for it.",
  },
  {
    title: "How You Care for Everyone",
    explanation:
      "You have this incredible ability to make people feel seen. Whether it's a friend going through a hard time or a stranger who looks lost, you notice. You reach out. You remember the little things — their favorite tea, the name of their dog, the thing they said they were worried about last week. Your kindness isn't performative; it's woven into who you are.",
  },
  {
    title: "Your Courage",
    explanation:
      "You face things that scare you with a quiet bravery that leaves me in awe. You don't pretend to be fearless — you acknowledge the fear and then walk straight through it anyway. You've taught me that courage isn't the absence of fear; it's deciding that something matters more than being afraid.",
  },
  {
    title: "The Way You Think",
    explanation:
      "Your mind works in ways that constantly surprise me. You see connections I miss, ask questions I never thought to ask, and approach problems from angles that seem to come out of nowhere but always make perfect sense. Conversations with you are never boring because you make me think differently about everything.",
  },
  {
    title: "Your Patience with Me",
    explanation:
      "I'm not always easy to be with. I have my difficult days, my quiet moods, my moments of doubt. And through all of it, you're steady. You don't rush me to feel better or try to fix everything. You simply stay, a calm presence that tells me I'm okay exactly as I am. That kind of patience is rare, and I never take it for granted.",
  },
  {
    title: "How You Light Up Around Things You Love",
    explanation:
      "Whether it's a song you haven't heard in years, a new recipe you're excited to try, or a place from your childhood, there's this spark that ignites in you. Your eyes widen, your voice gets faster, and suddenly you're the most animated version of yourself. Watching you love something is like watching color flood into a black-and-white world.",
  },
  {
    title: "Your Honesty",
    explanation:
      "You don't play games with the truth. Even when it's hard to say, even when it might be easier to soften the edges, you tell me what's real. That honesty has built a trust between us that I treasure more than anything. With you, I never have to wonder where I stand.",
  },
  {
    title: "The Way You Hold My Hand",
    explanation:
      "It sounds small, but it isn't. You don't just hold my hand — you reach for it. In crowds, on quiet walks, across the table at dinner. It's your way of saying 'I'm here' without words. And every single time, without fail, my whole body relaxes. Your hand in mine is the safest place I know.",
  },
  {
    title: "Your Sense of Wonder",
    explanation:
      "You still get excited about things. Really excited. A perfect sunrise, a dog in a sweater, a really good piece of cake — you delight in the world with an openness that most people lose somewhere in adulthood. Being around you reminds me that wonder isn't childish; it's essential.",
  },
  {
    title: "How You Make the Ordinary Extraordinary",
    explanation:
      "Grocery runs become adventures. Folding laundry becomes a conversation. A Tuesday night becomes a memory worth keeping. You have this gift for infusing ordinary moments with warmth and meaning. With you, even the mundane feels like something worth savoring.",
  },
  {
    title: "Your Strength",
    explanation:
      "Not the loud kind — the quiet, resilient kind. The kind that gets up every day and keeps going even when things are hard. The kind that holds others up while barely holding on. You are the strongest person I know, and you do it all with such grace that most people never even notice the weight you carry.",
  },
  {
    title: "The Sound of Your Voice",
    explanation:
      "Your voice is my favorite sound. Not just what you say, but the way you say it — the way it drops when you're being serious, lifts when you're teasing, softens when you're being tender. I could listen to you read the phone book and be content. It's the sound of home.",
  },
  {
    title: "How You Remember the Little Things",
    explanation:
      "You remember that I take my coffee with just a splash of milk, that I always tear up during that one specific movie scene, that my favorite time of day is early morning before the world wakes up. These tiny details that no one else notices — you collect them like precious things, and you use them to show me that you're paying attention, always.",
  },
  {
    title: "Your Creativity",
    explanation:
      "The way you see the world is uniquely beautiful. Whether you're arranging flowers, writing a note, or figuring out how to solve a problem, there's always an artistic thread running through your thinking. You make everything you touch a little more beautiful, including me.",
  },
  {
    title: "Your Warmth",
    explanation:
      "There's a warmth about you that goes beyond temperature. It's in the way you greet people, the way you make your home feel welcoming, the way you wrap me in a hug that somehow makes everything better. You are warmth personified, and being near you is like standing in the sun.",
  },
  {
    title: "How You Handle Difficult Moments",
    explanation:
      "When things go wrong, you don't spiral — you center. You take a breath, assess the situation, and figure out the next step. You don't pretend everything is fine, but you also don't let the hard things define the whole picture. Your emotional maturity is something I deeply admire and continue to learn from.",
  },
  {
    title: "Your Playfulness",
    explanation:
      "You know how to be silly. Really, genuinely, unselfconsciously silly. You make funny faces, you invent ridiculous songs, you turn everything into a game. Your playfulness is a gift — it's the antidote to taking life too seriously, and it keeps our relationship feeling fresh and alive.",
  },
  {
    title: "The Way You Look at Me",
    explanation:
      "When you look at me, really look at me, I feel like the most important person in the world. It's not just love in your eyes — it's attention, appreciation, and a kind of tenderness that makes my chest ache in the best way. That look is something I carry with me everywhere.",
  },
  {
    title: "Your Generosity of Spirit",
    explanation:
      "You give freely — your time, your energy, your love — without keeping score. You celebrate other people's victories as if they were your own. You offer help before it's asked for. Your generosity isn't about obligation; it's about genuine care for the people in your life.",
  },
  {
    title: "Simply Everything",
    explanation:
      "I could list a thousand more reasons, and it still wouldn't be enough. I love the way you are — all of you, not just the polished parts. Your imperfections are perfect to me. Your ordinary days are extraordinary. Your presence is the greatest gift I've ever received. I love you not because of who you are, but because of who I become when I'm with you: the truest, happiest, most myself version of me.",
  },
];

// ── Chapter 5: The Future ───────────────────────────────────
export const futurePlans: FuturePlan[] = [
  {
    title: "See the Northern Lights Together",
    description:
      "We've talked about standing under that green, shimmering sky since our first year together. One day, we'll bundle up in the cold, hold hands, and watch the universe put on a show just for us. It's not just about seeing something beautiful — it's about sharing a moment so vast that it puts everything else in perspective.",
    targetDate: "2025-12-01",
  },
  {
    title: "Build Our Home",
    description:
      "Not just a house — a home. With a kitchen where we'll cook terrible meals and laugh about them. With a garden where you'll plant things and I'll try (and fail) to keep them alive. With walls filled with our photos and a bookshelf that tells our story. A place that feels like us, through and through.",
    targetDate: "2026-06-01",
  },
  {
    title: "Learn Something New Together",
    description:
      "Maybe pottery, maybe a new language, maybe dancing — the what doesn't matter as much as the together. There's something magical about being beginners side by side, about laughing at our mistakes and celebrating small victories. Every new skill we learn is another thread in the fabric of our story.",
  },
  {
    title: "Take a Cross-Country Road Trip",
    description:
      "Windows down, music up, and nowhere to be but together. We'll take the scenic routes, stop at every odd roadside attraction, eat at diners with sticky menus and the best pie, and fall asleep in different cities but always in the same bed. The journey will be the destination.",
    targetDate: "2025-08-01",
  },
  {
    title: "Start a New Tradition",
    description:
      "Something that's ours and ours alone. Maybe it's an annual trip to a place we love, or a holiday ritual we invent, or a Sunday morning routine that becomes sacred. Traditions are the heartbeat of a relationship — they're how we say 'this is ours, and it matters.'",
  },
  {
    title: "Grow Old Together",
    description:
      "This is the big one. The one that makes all the others possible. I want to know the version of you with silver hair and laugh lines. I want us to be the old couple in the park who still holds hands. I want decades of inside jokes and shared history and the quiet comfort of a love that has been tested and chosen, again and again, until the end.",
  },
];

// ── Chapter 6: Final Message ────────────────────────────────
export const finalMessage: FinalMessage = {
  text: `My love,

If you've made it all the way here, then you've walked through our entire story — the beginnings, the milestones, the memories, the reasons, the dreams. And yet, no collection of words or photographs could ever fully capture what you mean to me.

You are the best thing that has ever happened to me. Not in a grand, cinematic way — though sometimes it feels that way — but in the quiet, consistent, everyday way that matters most. You are my morning coffee and my late-night conversation. You are the hand that reaches for mine in a crowd. You are the voice that talks me down when my mind runs away with itself.

I didn't know what I was missing before you. I thought I was whole, and I was — but you made me realize that being whole and being complete are different things. You completed me not by filling a void, but by expanding everything I already was. You made me braver, kinder, more honest, more myself.

There will be hard days. There already have been. But every difficult moment we've faced has only made me more certain of us. Because we don't break — we bend, we adapt, we grow. And every time we come through something together, our love is stronger, deeper, more resilient than before.

I want you to know that I see you. I see the effort you put into everything, the care you take with the people you love, the strength you carry so quietly. I see your fears and your hopes and your dreams, and I want to be there for all of them — to celebrate the triumphs and to hold you through the disappointments.

This story isn't finished. In many ways, it's still being written. But no matter what chapters lie ahead, I know one thing with absolute certainty: I want you as my co-author. I want to write every page with you, edit every chapter with you, and read the whole thing back together when we're old and gray.

Thank you for being my person. Thank you for choosing me, again and again. Thank you for making every ordinary day feel like a gift.

I love you. Not just today, but every day, in every way, for as long as I have the privilege of knowing you.

Forever and always,

Yours`,
};
