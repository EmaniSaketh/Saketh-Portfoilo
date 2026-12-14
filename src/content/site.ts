/**
 * Single source of truth for everything on the site.
 *
 * Edit this file to change copy, links, metrics and project pages.
 * Anything marked `sample: true` is a PLACEHOLDER number — replace it with
 * your real figure (see PLACEHOLDERS.md at the project root).
 */

export type Metric = {
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
  sample?: boolean;
};

export type SkillGroup = { group: string; items: readonly string[] };

export type Experience = {
  slug: string;
  org: string;
  role: string;
  context: string;
  period: string;
  current?: boolean;
  summary: string;
  points: readonly string[];
  stack: readonly string[];
  /** Project page surfaced in the sidebar of the experience page. */
  projectSlug?: string;
  /** Longer narrative shown only on the experience page. */
  detail?: readonly ProjectSection[];
};

export type MediaSlot = { label: string; caption: string; aspect: string };

export type ProjectSection = {
  heading: string;
  body?: string;
  bullets?: readonly string[];
};

export type ProjectMetric = { label: string; value: string; sample?: boolean };

export type ProjectLink = { label: string; href: string; note?: string };

export type Project = {
  slug: string;
  title: string;
  short: string;
  year: string;
  context: string;
  role: string;
  tagline: string;
  summary: string;
  stack: readonly string[];
  metrics: readonly ProjectMetric[];
  sections: readonly ProjectSection[];
  media: readonly MediaSlot[];
  links: readonly ProjectLink[];
};

export type Site = {
  name: string;
  shortName: string;
  role: string;
  location: string;
  email: string;
  cvUrl: string;
  links: { github: string; linkedin: string };
  availability: string;
  hero: {
    eyebrow: string;
    name: string;
    tagline: string;
    lede: string;
  };
  about: {
    portrait?: string;
    paragraphs: readonly string[];
    facts: readonly { label: string; value: string }[];
  };
  spec: readonly { label: string; value: string; sub?: string }[];
  metrics: readonly Metric[];
  skills: readonly SkillGroup[];
  experience: readonly Experience[];
  projects: readonly Project[];
  education: readonly { org: string; detail: string; period: string }[];
  certifications: readonly { name: string; issuer: string }[];
};

export const site: Site = {
  name: "Emani Saketh",
  shortName: "Saketh",
  role: "Speech & ML engineer",
  location: "Hyderabad, India",
  email: "esaketh27@gmail.com",
  /** TODO(you): export the CV as a PDF and point this at it. */
  cvUrl: "/resume.docx",

  links: {
    github: "https://github.com/EmaniSaketh",
    linkedin: "https://linkedin.com/in/saketh-emani",
  },

  availability: "Open to ML/AI internships · 2027",

  hero: {
    eyebrow: "Hyderabad, India",
    name: "Saketh Emani",
    tagline: "Speech and machine-learning engineer.",
    lede: "I fine-tune speech recognition models for the way people actually talk — Telugu and English in the same sentence — at IIIT Hyderabad. Before that I built an offline voice-passphrase vault at DRDO.",
  },

  /**
   * Shown as the first section, right under the hero.
   * TODO(you): once you send a portrait, drop it in /public/images and set
   * `portrait: "/images/portrait.jpg"` below.
   */
  about: {
    portrait: undefined,
    paragraphs: [
      "I'm a final-year Computer Science student at HITAM in Hyderabad. I got pulled into speech because the problem is stubborn: models trained on clean English fall apart the moment someone switches to Telugu mid-sentence — and switching mid-sentence is how most of the country actually talks.",
      "Before that I was at DRDL, DRDO, building VoiceVault: a vault that opens only if your password and a spoken passphrase both check out. I care about the second half of that — a model that scores well but has no usable front end isn't finished.",
      "Outside of code I shoot and cut short films, and I've spent a couple of years running PR and social media for campus hackathons. Editing taught me the same thing research did: notice what's actually there, then cut everything else.",
    ],
    facts: [
      { label: "Based in", value: "Hyderabad, India" },
      { label: "Studying", value: "B.Tech CSE, HITAM — 2027" },
      { label: "Currently", value: "LTRC, IIIT Hyderabad" },
      { label: "Focus", value: "Code-mixed speech recognition" },
    ],
  },

  spec: [
    { label: "Now", value: "Research Intern", sub: "LTRC · IIIT Hyderabad" },
    { label: "Before", value: "Tech Intern", sub: "DRDL · DRDO" },
    { label: "Focus", value: "ASR · RAG pipelines · LLM fine-tuning" },
    { label: "Stack", value: "PyTorch · Hugging Face · React · Node" },
    { label: "Graduating", value: "2027 · B.Tech CSE" },
  ],

  /** `sample: true` → rendered with a placeholder marker. */
  metrics: [
    {
      value: 6.07,
      decimals: 2,
      suffix: "%",
      label: "English test word error rate (Whisper Base, fine-tuned)",
      sample: false,
    },
    {
      value: 3,
      suffix: "",
      label: "Speech models worked with: Wav2Vec2, Whisper, IndicWav2Vec",
      sample: false,
    },
    {
      value: 200,
      suffix: "+",
      label: "Students mentored as Swecha Summer-of-AI tech lead",
      sample: false,
    },
    {
      value: 2,
      suffix: "",
      label: "Research environments: IIIT Hyderabad and DRDO",
      sample: false,
    },
  ],

  skills: [
    {
      group: "Languages",
      items: ["Python", "JavaScript", "Java (working)", "SQL", "DSA"],
    },
    {
      group: "AI / ML & NLP",
      items: [
        "Automatic Speech Recognition",
        "Wav2Vec2",
        "Whisper",
        "IndicWav2Vec",
        "HuBERT",
        "Fairseq",
        "ONNX Runtime",
        "Vosk / Kaldi",
        "LLM fine-tuning",
        "RAG pipelines",
        "PyTorch",
        "Hugging Face",
        "MFCC",
        "Librosa",
        "WER / CER evaluation",
        "Streamlit",
      ],
    },
    {
      group: "Web",
      items: [
        "React.js",
        "Vite",
        "Node.js",
        "Express.js",
        "Flask",
        "REST APIs",
        "MongoDB",
        "SQLite",
        "Tailwind CSS",
        "HTML5 / CSS3",
      ],
    },
    {
      group: "Cloud & tools",
      items: ["Google Cloud Platform", "Git / GitHub", "Google Colab", "API integration"],
    },
  ],

  experience: [
    {
      slug: "ltrc-iiit-hyderabad",
      org: "LTRC · IIIT Hyderabad",
      role: "Research Intern",
      context: "Speech & language technologies · Dr. Anil Vuppala",
      period: "Aug 2026 — Present",
      current: true,
      summary:
        "Building Telugu–English code-mixed speech recognition: dataset preparation, model fine-tuning and transcript post-processing.",
      points: [
        "Normalised ~2,000 code-mixed transcripts, annotated ~10 hours of audio, and built a Python pipeline that matches, validates and indexes WAV/TXT pairs as CSV metadata.",
        "Fine-tuned Whisper Base for three epochs on 26.9 hours of Telugu and English audio — 6.07% WER and 2.03% CER on the English test set.",
        "Trained wav2vec2-base on 5,705 samples (≈14 hours) to 39.26% validation WER, using FP16 and gradient accumulation to fit a 6 GB GPU.",
        "Explored AI4Bharat's IndicWav2Vec on Vaani test audio, set up IndicConformer in ONNX Runtime, and prototyped an LLM correction step for raw transcripts.",
        "Earlier lab work: a retrieval-augmented generation pipeline over an external knowledge source, shipped as a Streamlit app.",
      ],
      stack: ["PyTorch", "Hugging Face", "Whisper", "Wav2Vec2", "IndicWav2Vec", "ONNX Runtime"],
      projectSlug: "asr-code-mixed",
      detail: [
        {
          heading: "The work",
          body: "The project is Telugu–English code-mixed speech recognition: speech where the speaker moves between the two languages inside a sentence. I prepared and normalised the transcripts, annotated audio, and set up fine-tuning runs for Whisper and Wav2Vec2.",
        },
        {
          heading: "What the numbers mean",
          body: "Whisper Base, fine-tuned for three epochs on 26.9 hours of audio, reaches 6.07% WER and 2.03% CER on the English test set. Telugu validation WER is 45.25%. Those figures come from different test sets, so they describe two different problems rather than a single ranking.",
        },
        {
          heading: "What I took from it",
          body: "Data quality and balance mattered more than swapping model families. Working inside a team also meant keeping my own contribution clearly separated — the dataset pipeline, the Wav2Vec2 runs and the post-processing experiments are mine; the shared data and evaluation setup are the team's.",
        },
      ],
    },
    {
      slug: "drdl-drdo",
      org: "DRDL · DRDO",
      role: "Tech Intern",
      context: "Defence Research & Development Laboratory",
      period: "Jan 2026 — Mar 2026",
      summary:
        "Built VoiceVault, an offline access-control app that unlocks on a password plus a spoken passphrase, recognised locally with Vosk.",
      points: [
        "Ran speech recognition on the machine with Vosk (Kaldi) so audio never leaves the device.",
        "Added a transcript preview step so a clipped or noisy recording can be redone before submitting.",
        "Enforced a three-attempt limit with a 60-second server-side cooldown, plus two-step signup and SQLite storage.",
      ],
      stack: ["React", "Vite", "Flask", "Python", "Vosk", "SQLite"],
      projectSlug: "voicevault",
      detail: [
        {
          heading: "The build",
          body: "VoiceVault is a local-first access-control app. A React front end captures a password and a spoken passphrase, Flask verifies both, and Vosk runs speech recognition on the machine — so audio never reaches a cloud API.",
        },
        {
          heading: "The security side",
          body: "Three consecutive failures trigger a 60-second cooldown enforced by the server, with a live countdown in the interface. A transcript preview lets the user redo a clipped or noisy recording before submitting, which cuts false rejections caused by audio quality rather than a wrong passphrase.",
        },
        {
          heading: "What I learned",
          body: "Keeping inference offline is a product decision as much as a technical one: it protects the audio and removes a network dependency. It also taught me to describe what a system actually verifies, not what it sounds like it verifies.",
        },
      ],
    },
    {
      slug: "swecha-summer-of-ai",
      org: "Swecha · Summer of AI",
      role: "Tech Lead / Point of Contact",
      context: "HITAM chapter",
      period: "2025 — 2026",
      summary:
        "Mentored 200+ HITAM students through the Summer of AI internship program alongside a team of sub-POCs.",
      points: [
        "Coordinated technical delivery across the team, turning requirements into working features.",
        "Kept students and stakeholders aligned on progress through the program.",
      ],
      stack: ["Mentoring", "Delivery"],
      detail: [
        {
          heading: "The role",
          body: "As tech lead and point of contact for the HITAM chapter, I mentored 200+ students through the Summer of AI program alongside a team of sub-POCs — scoping work, unblocking people and keeping delivery moving.",
        },
        {
          heading: "What it involved",
          body: "The job was part coordination and part teaching: turning requirements into tasks, reviewing progress, and making sure students and stakeholders were looking at the same picture.",
        },
      ],
    },
  ],

  projects: [
    {
      slug: "asr-code-mixed",
      title: "ASR for Telugu, English & Code-Mixed Speech",
      short: "ASR · code-mixed speech",
      year: "2026 — Present",
      context: "LTRC, IIIT Hyderabad",
      role: "Research Intern · Dr. Anil Vuppala",
      tagline:
        "Teaching machines to hear Telugu the way people actually speak it.",
      summary:
        "Preparing Telugu–English code-mixed speech data, fine-tuning Whisper and Wav2Vec2 on it, and testing post-processing that cleans up raw transcripts. I work within a team; everything shown here is my own contribution.",
      stack: [
        "PyTorch",
        "Hugging Face",
        "Whisper",
        "Wav2Vec2",
        "IndicWav2Vec",
        "Fairseq",
        "ONNX Runtime",
        "Python",
      ],
      metrics: [
        { label: "English test WER · Whisper Base", value: "6.07%" },
        { label: "English test CER · Whisper Base", value: "2.03%" },
        { label: "Telugu validation WER", value: "45.25%" },
        { label: "Audio used for fine-tuning", value: "26.9 hrs" },
      ],
      sections: [
        {
          heading: "The problem",
          body: "People switch between Telugu and English mid-sentence, especially in courtrooms and clinics. Speech recognition has to keep both — and a model trained on clean, monolingual audio tends to drop whichever language it wasn't expecting.",
        },
        {
          heading: "Building the dataset",
          body: "Around 2,000 transcripts normalised and roughly 10 hours of audio annotated. English words are written in lowercase Latin script with the Telugu kept intact, so a transcript is consistent before it ever reaches a model. I verify audio–transcript pairs and built a Python pipeline that matches WAV and TXT files, validates them and exports CSV metadata.",
        },
        {
          heading: "Fine-tuning Wav2Vec2",
          body: "Trained wav2vec2-base on 5,705 samples — about 14 hours of audio — reaching 39.26% validation word error rate by epoch 19 in an experimental run. The constraint was a 6 GB GPU, so I trained in FP16 with gradient accumulation to fit the batch inside it.",
        },
        {
          heading: "Fine-tuning Whisper",
          body: "Fine-tuned Whisper Base for three epochs on 26.9 hours of Telugu and English audio. On the English test set that gives 6.07% WER and 2.03% CER; on Telugu validation the word error rate is 45.25%. Those two numbers come from different test sets, so they shouldn't be read as one comparison.",
        },
        {
          heading: "Indic models & post-processing",
          body: "Ran Telugu inference experiments with AI4Bharat's IndicWav2Vec on Vaani test audio and set up ONNX Runtime to explore IndicConformer. I also explored an LLM step that corrects raw transcripts — audio → ASR → raw text → LLM correction → code-mixed transcript — which is still experimental.",
        },
      ],
      media: [
        { label: "results table", caption: "WER and CER by model and test set", aspect: "16 / 10" },
        { label: "training curve", caption: "Loss and validation WER across epochs", aspect: "16 / 10" },
        { label: "correction example", caption: "Raw ASR output vs. LLM-corrected transcript", aspect: "16 / 10" },
      ],
      links: [],
    },
    {
      slug: "voicevault",
      title: "VoiceVault",
      short: "VoiceVault",
      year: "2026",
      context: "DRDL, DRDO · Hyderabad",
      role: "Tech Intern · guided by a DRDL scientist",
      tagline: "A vault that opens with your password and your spoken passphrase.",
      summary:
        "An offline access-control app: speech is recognised on the machine itself, so audio never goes to a cloud service. The vault unlocks only when the password and the spoken passphrase both match.",
      stack: ["React", "Vite", "Tailwind CSS", "Flask", "Python", "Vosk", "Kaldi", "SQLite"],
      metrics: [
        { label: "Checks to unlock", value: "2" },
        { label: "Speech recognition", value: "100% offline" },
        { label: "Audio capture", value: "16 kHz mono" },
        { label: "Failed attempts → cooldown", value: "3 → 60 s" },
      ],
      sections: [
        {
          heading: "The problem",
          body: "A stolen password alone can open an account. VoiceVault adds a second check — a spoken passphrase — without sending voice data to any online service.",
        },
        {
          heading: "How it works",
          bullets: [
            "Enter email and password.",
            "Hold the mic button and say the passphrase.",
            "Read the transcript preview to confirm what the system heard; redo it if it misheard.",
            "The vault unlocks only when both the password and the passphrase match.",
            "Three consecutive failures lock the account for 60 seconds, counted on the server with a live countdown in the UI.",
          ],
        },
        {
          heading: "What I built",
          bullets: [
            "Two-step signup: account details first, then voice-passphrase enrolment.",
            "Offline speech recognition with Vosk, which runs on Kaldi, so transcription happens locally.",
            "A preview-before-submit step so a clipped or noisy recording can be redone.",
            "Server-side failure counting and a 60-second cooldown in Flask.",
            "SQLite storage for accounts and enrolment data, with no database server to install.",
          ],
        },
        {
          heading: "Architecture",
          bullets: [
            "Browser: React with Vite, using a small view state machine for login, signup and vault, plus the Web MediaStream API to capture 16 kHz, 16-bit mono audio into a buffer.",
            "API: Flask handles signup, login and a separate preview-transcription request, exchanging JSON and audio blobs over REST.",
            "Speech: Vosk, which runs on Kaldi, transcribes the passphrase locally — no audio is uploaded to a cloud service.",
            "Storage: a SQLite file holds accounts and enrolment data, so there is no database server to install or run.",
          ],
        },
        {
          heading: "Signup and enrolment",
          body: "Signup is deliberately two steps. The first screen takes the account details; the second records the passphrase and shows the transcript before it is saved. Catching a bad recording at enrolment is cheaper than failing every future login because of it.",
        },
        {
          heading: "Failure handling",
          body: "Failed attempts are counted on the server, per account. Three consecutive failures start a 60-second cooldown, and the interface shows the countdown live. Because the counter lives in Flask rather than the browser, reloading the page does not reset it.",
        },
        {
          heading: "Design decisions",
          bullets: [
            "Local model over a cloud speech API: audio stays on the machine and the app works offline, at the cost of bundling and running a model locally.",
            "Transcript preview before submit: fewer false rejections from clipping or background noise, at the cost of one extra round trip.",
            "SQLite over a server database: no setup and one portable file, but it is built for one machine rather than many concurrent users.",
            "Passphrase instead of a speaker model: simpler to build and explain, but it verifies knowledge of the phrase rather than identity.",
          ],
        },
        {
          heading: "If I extended it",
          bullets: [
            "Store passwords with a slow key-derivation function such as bcrypt or Argon2, so a leaked database does not expose them.",
            "Add a speaker-verification model as a third check if the requirement is identity, not just knowledge of the passphrase.",
            "Move the failure counter into persistent storage with per-IP limits, so it survives a restart and resists distributed guessing.",
          ],
        },
      ],
      media: [
        { label: "signup — step 2", caption: "Voice-passphrase enrolment after account details", aspect: "16 / 10" },
        { label: "transcript preview", caption: "Recording, with what the system heard", aspect: "16 / 10" },
        { label: "lockout countdown", caption: "Three failed attempts, 60-second cooldown", aspect: "16 / 10" },
        { label: "unlocked vault", caption: "Both checks passed", aspect: "16 / 10" },
      ],
      links: [
        { label: "GitHub", href: "https://github.com/EmaniSaketh" },
      ],
    },
    {
      slug: "indian-accent-nli",
      title: "Indian Accent NLI",
      short: "Indian Accent NLI",
      year: "2025",
      context: "Independent",
      role: "Solo",
      tagline: "Which language shaped your English?",
      summary:
        "A speech-based classifier that identifies a speaker's native Indian language from English speech, using HuBERT representations and MFCC features over multilingual audio.",
      stack: ["Python", "PyTorch", "HuBERT", "MFCC", "Librosa"],
      metrics: [{ label: "Classes", value: "Multi", sample: true }],
      sections: [
        {
          heading: "The idea",
          body: "English spoken by an Indian speaker carries the phonetics of their first language. That trace is strong enough to classify: given a short English utterance, predict which Indian language the speaker grew up with.",
        },
        {
          heading: "Approach",
          bullets: [
            "Extracted MFCC features with Librosa alongside self-supervised HuBERT embeddings.",
            "Built a classification pipeline over multilingual audio, comparing classical features against learned representations.",
            "Used ASR and TTS to probe how much of the accent signal survives transcription.",
          ],
        },
        {
          heading: "Why it's interesting",
          body: "Native-language inference has real use in speech systems: it lets an ASR model pre-select the right acoustic model and pronunciation lexicon before the first word is transcribed.",
        },
      ],
      media: [
        { label: "confusion matrix", caption: "Per-language classification results", aspect: "16 / 10" },
        { label: "feature plots", caption: "MFCC vs. HuBERT separability", aspect: "16 / 10" },
      ],
      links: [{ label: "GitHub", href: "https://github.com/EmaniSaketh" }],
    },
  ],

  education: [
    {
      org: "Hyderabad Institute of Technology and Management",
      detail: "B.Tech, Computer Science & Engineering · CGPA 7.3 / 10 · no active backlogs",
      period: "2023 — 2027",
    },
    {
      org: "Sri Chaitanya College, Hyderabad",
      detail: "Class XII, Telangana State Board · 85%",
      period: "2021 — 2023",
    },
    {
      org: "Kotwal's School, Hyderabad",
      detail: "Class X, CBSE · 83%",
      period: "2020",
    },
  ],

  certifications: [
    { name: "Introduction to Data Science", issuer: "Cisco" },
    { name: "AWS Educate: Compute & Storage", issuer: "AWS" },
    { name: "PCAP: Programming Essentials in Python", issuer: "Cisco Networking Academy" },
    { name: "Database Management Systems", issuer: "Infosys Springboard" },
    { name: "Java Concepts", issuer: "Infosys Springboard" },
    { name: "Network Topologies & Technologies", issuer: "Infosys Springboard" },
  ],
};

export function projectBySlug(slug: string): Project | undefined {
  return site.projects.find((p) => p.slug === slug);
}

export function experienceBySlug(slug: string): Experience | undefined {
  return site.experience.find((role) => role.slug === slug);
}

export function nextProject(slug: string): Project {
  const i = site.projects.findIndex((p) => p.slug === slug);
  return site.projects[(i + 1) % site.projects.length];
}
