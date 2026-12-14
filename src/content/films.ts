/**
 * SakethFilms — single source of truth for the video-editing portfolio.
 *
 * Video fields on a `Film`:
 *   video    → a file in /public (MP4, H.264 + AAC). Plays natively in the lightbox.
 *   external → a YouTube, Vimeo or Instagram link. YouTube/Vimeo embed lazily;
 *              Instagram reels open in a new tab (Instagram blocks embedding).
 *   thumb    → a poster in /public/images (or a YouTube thumbnail URL).
 *
 * Leave `video` and `external` empty and the card shows an honest "coming soon"
 * poster instead of a broken player. Every stand-in is listed in
 * FILMS-PLACEHOLDERS.md at the project root.
 */

export type Category = "Brand films" | "Events" | "Reels";

export type Film = {
  slug: string;
  title: string;
  /** Client or creator the film was cut for. */
  client: string;
  category: Category;
  /** Runtime like "01:20". Omit when there is no fixed runtime. */
  duration?: string;
  /** Year, when it matters (used on the featured card). */
  year?: string;
  blurb: string;
  /** Poster image: /images/foo.jpg, or an absolute YouTube thumbnail URL. */
  thumb?: string;
  /** Direct MP4/WebM — plays inline. */
  video?: string;
  /** YouTube, Vimeo or Instagram link. */
  external?: string;
  /** Vertical 9:16 film — the lightbox opens tall. */
  vertical?: boolean;
  /** Other cuts in the same series, linked under the player. */
  more?: readonly { label: string; href: string }[];
  /** Fallback poster tint while there is no still. */
  tint: string;
};

export type Service = {
  title: string;
  body: string;
  tags: readonly string[];
};

export type Tool = {
  name: string;
  /** Monogram shown until the real logo is dropped in. */
  mark: string;
  level: "Advanced" | "Beginner";
  /** Path to a logo in /public/images/tools. */
  logo?: string;
};

export type Social = {
  label: string;
  handle: string;
  href: string;
};

export type Site = {
  brand: { first: string; second: string; name: string };
  role: string;
  location: string;
  email: string;
  phone: string;
  socials: readonly Social[];
  hero: { eyebrow: string; line1: string; line2: string; lede: string };
  about: {
    heading: string;
    paragraphs: readonly string[];
    portrait?: string;
    facts: readonly { label: string; value: string }[];
  };
  featured: Film;
  films: readonly Film[];
  services: readonly Service[];
  tools: readonly Tool[];
  quote: { needs: readonly string[]; timelines: readonly string[] };
};

export const site: Site = {
  brand: { first: "SAKETH", second: "FILMS", name: "SakethFilms" },
  role: "Freelance video editor, videographer & digital marketer",
  location: "Hyderabad, India",

  email: "sakethfilms@gmail.com",
  phone: "+91 87903 54566",

  socials: [
    {
      label: "Email",
      handle: "sakethfilms@gmail.com",
      href: "mailto:sakethfilms@gmail.com",
    },
    {
      label: "WhatsApp",
      handle: "+91 87903 54566",
      href: "https://wa.me/918790354566",
    },
    {
      label: "Instagram",
      handle: "@sakethfilms",
      href: "https://www.instagram.com/sakethfilms/",
    },
    {
      label: "YouTube",
      handle: "@Sakethfilms",
      href: "https://www.youtube.com/@Sakethfilms",
    },
  ],

  hero: {
    eyebrow: "Freelance editor & videographer · Hyderabad, IN",
    line1: "Cut to the",
    line2: "good part.",
    lede: "I'm Saketh — I shoot and edit event films, brand stories and short-form reels, and run the social pages that carry them.",
  },

  about: {
    heading: "Behind the timeline",
    /* TODO(you): rewrite these in your own voice once the real bio is ready. */
    paragraphs: [
      "I'm Saketh — I shoot and cut event films, brand stories and short-form reels from Hyderabad, and run the social pages that carry them.",
      "I'm Saketh Emani, a video editor, content creator and filmmaker based in Hyderabad. On Instagram, as @sakethfilms, I make short films, reels and cinematic clips, with a focus on visual storytelling.",
      "I've handled social media as a media intern at HITAM and as PR lead for the college's Hackathon Club and IUCEE EWB chapter, planning campaigns, promos, countdowns and recap reels.",
      "I edit in Premiere Pro, CapCut and VN, design in Canva, and speak English, Hindi and Telugu. I'm also studying B.Tech Computer Science at HITAM.",
    ],
    /* TODO(you): drop the photo in /public/images/portrait.jpg and set
       portrait: "/images/portrait.jpg" here. Until then a placeholder shows. */
    portrait: undefined,
    facts: [
      { label: "Based in", value: "Hyderabad, India" },
      { label: "Focus", value: "Shoots · events · reels" },
      { label: "Tools", value: "Premiere Pro · CapCut · VN · Canva" },
      { label: "Turnaround", value: "2 days – 1 week" },
    ],
  },

  featured: {
    slug: "hitam-usp-series",
    title: "HITAM USP series",
    client: "HITAM",
    category: "Brand films",
    duration: "00:56",
    year: "2026",
    blurb:
      "Five short films for HITAM's USP campaign — one campus story per cut, built to run as a set.",
    external: "https://youtu.be/kwpDEeuN0pg",
    more: [
      { label: "USP 02 · 00:52", href: "https://youtu.be/b6FENfv9rXU" },
      { label: "USP 03 · 01:16", href: "https://youtu.be/Ks96xlxktRU" },
      { label: "USP 04 · 01:20", href: "https://youtu.be/wHkdq2G5P3M" },
      { label: "USP 05 · 01:52", href: "https://youtu.be/e0CG2EyEw9Q" },
    ],
    tint: "#ff6a1f",
  },

  films: [
    {
      slug: "basheer-bob-reel-01",
      title: "Basheer Bob — reel 01",
      client: "Basheer Bob",
      category: "Reels",
      duration: "00:25",
      blurb:
        "Creator reel edit — fast cuts, clean captions, built for the Reels feed.",
      external: "https://youtube.com/shorts/jscgN8nuUU8",
      vertical: true,
      tint: "#3fb8c9",
    },
    {
      slug: "basheer-bob-reel-02",
      title: "Basheer Bob — reel 02",
      client: "Basheer Bob",
      category: "Reels",
      duration: "00:17",
      blurb:
        "Second cut from the same shoot — tighter rhythm, same visual language.",
      external: "https://youtube.com/shorts/VASitFtJzls",
      vertical: true,
      tint: "#8a7bff",
    },
    {
      slug: "student-tribe-stone",
      title: "ST.one — event glimpse",
      client: "Student Tribe",
      category: "Events",
      duration: "00:30",
      blurb:
        "A thirty-second glimpse of ST.one — Student Tribe's membership launch, cut around the people in the room.",
      external: "https://youtu.be/1BqbvjEcQ-4",
      thumb: "https://i.ytimg.com/vi/1BqbvjEcQ-4/hqdefault.jpg",
      tint: "#e8b04a",
    },
    {
      slug: "hr-conclave-4-teaser",
      title: "HR Conclave 4.0 — teaser",
      client: "HITAM",
      category: "Events",
      blurb:
        "Announcement teaser for HR Conclave 4.0, cut vertical for the feed.",
      external: "https://www.instagram.com/reel/Dgfc3IOTVeW/",
      vertical: true,
      tint: "#8a7bff",
    },
    {
      slug: "hr-conclave-3-testimonial-01",
      title: "HR Conclave 3.0 — testimonial 01",
      client: "HITAM",
      category: "Events",
      duration: "00:38",
      blurb:
        "Delegate testimonial from HR Conclave 3.0, framed and cut for vertical.",
      external: "https://youtube.com/shorts/VC8yiDgLE6k",
      vertical: true,
      tint: "#5fc27e",
    },
    {
      slug: "hr-conclave-3-testimonial-02",
      title: "HR Conclave 3.0 — testimonial 02",
      client: "HITAM",
      category: "Events",
      duration: "00:31",
      blurb:
        "Second delegate testimonial from HR Conclave 3.0 — same series, cut to pair with the first.",
      external: "https://youtube.com/shorts/due62vH1jVA",
      vertical: true,
      tint: "#e8486b",
    },
  ],

  services: [
    {
      title: "Video editing",
      body: "Reels, YouTube videos, ads and event films — pacing, colour and sound handled end to end.",
      tags: ["Reels", "YouTube", "Ads", "Event films"],
    },
    {
      title: "Video shoots",
      body: "On-location coverage for events, brand films and reels — framing, lighting and clean audio on the day.",
      tags: ["Events", "Interviews", "Brand films"],
    },
    {
      title: "Digital marketing",
      body: "Campaign ideas, ad creatives and channel strategy that give every edit somewhere to go.",
      tags: ["Campaigns", "Ad creatives", "Strategy"],
    },
    {
      title: "Content creation",
      body: "Concepts, scripts and short-form pieces built around what your audience actually watches.",
      tags: ["Concepts", "Scripts", "Short-form"],
    },
    {
      title: "Social media",
      body: "Content calendars, posting and keeping the page active after the edit is delivered.",
      tags: ["Calendars", "Posting", "Community"],
    },
  ],

  tools: [
    {
      name: "Adobe Premiere Pro",
      mark: "Pr",
      level: "Advanced",
      logo: "/images/tools/premiere-pro.png",
    },
    {
      name: "CapCut",
      mark: "Cc",
      level: "Advanced",
      logo: "/images/tools/capcut.png",
    },
    {
      name: "VN Video Editor",
      mark: "VN",
      level: "Advanced",
      logo: "/images/tools/vn.jpg",
    },
    {
      name: "Canva",
      mark: "Cv",
      level: "Advanced",
      logo: "/images/tools/canva.jpg",
    },
    {
      name: "Adobe After Effects",
      mark: "Ae",
      level: "Beginner",
      logo: "/images/tools/after-effects.png",
    },
    {
      name: "Adobe Photoshop",
      mark: "Ps",
      level: "Beginner",
      logo: "/images/tools/photoshop.png",
    },
    {
      name: "Affinity",
      mark: "Af",
      level: "Beginner",
      logo: "/images/tools/affinity.png",
    },
    {
      name: "DaVinci Resolve",
      mark: "Dv",
      level: "Beginner",
      logo: "/images/tools/davinci-resolve.jpg",
    },
  ],

  quote: {
    needs: ["Video editing", "Video shoots", "Digital marketing", "Content", "Social media"],
    timelines: ["This week", "2–3 weeks", "Flexible"],
  },
};
