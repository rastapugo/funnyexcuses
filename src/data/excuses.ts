export type ExcuseCategory = "Work" | "Family" | "School" | "Girlfriend" | "Self";
export type ExcuseIntensity = "Dramatic" | "Funny" | "Sarcastic" | "Tragic";
export type ExcuseHumor = "Light" | "Moderate" | "Dark";

export type ExcuseParts = {
  subjects: string[];
  actions: string[];
  twists: string[];
};

export const excuseCategories: ExcuseCategory[] = [
  "Work",
  "Family",
  "School",
  "Girlfriend",
  "Self",
];

export const excuseIntensities: ExcuseIntensity[] = [
  "Dramatic",
  "Funny",
  "Sarcastic",
  "Tragic",
];

export const excuseHumors: ExcuseHumor[] = ["Light", "Moderate", "Dark"];

export const excusePartsByCategory: Record<ExcuseCategory, ExcuseParts> = {
  Work: {
    subjects: [
      "My manager's 'quick question'",
      "The one spreadsheet everyone pretends to understand",
      "A calendar invite with no title and four senior people on it",
      "My laptop, which has chosen today to become a toaster",
      "The shared drive folder named 'FINAL final USE THIS one'",
      "An urgent message from accounting",
      "The office printer that only respects people with fear in their eyes",
      "A client email that began with 'circling back'",
      "The conference room tablet",
      "A Teams call I joined on mute and somehow also on speaker",
    ],
    actions: [
      "turned into a full investigation five minutes before I was leaving",
      "locked me out, let me back in, then asked if I was a robot",
      "converted a normal task into a tiny corporate courtroom drama",
      "started showing all times in a timezone nobody has admitted owning",
      "ate my notes and replaced them with one bullet point that says 'synergy'",
      "needed approval from a person who is allegedly online but spiritually gone",
      "sent the same document to three departments and created three different truths",
      "started printing blank pages with the confidence of a legal document",
      "decided my password was old enough to vote and needed retiring immediately",
      "became urgent in the exact way only a non-urgent thing can",
    ],
    twists: [
      "I have screenshots, but one of them contains my reflection looking defeated.",
      "IT said the issue is 'interesting,' which is never a medical-grade sign.",
      "Everyone agreed it sounded fake until it happened to them too.",
      "I am calling it a workflow issue because screaming is not searchable.",
      "It has been escalated to someone named Brandon, and Brandon has a tone.",
      "I should be back once my computer stops negotiating with the update screen.",
      "There is a ticket number, which makes it legally boring enough to be true.",
      "I would explain faster, but the explanation now has dependencies.",
      "The good news is I found the problem; the bad news is it was me adjacent.",
      "I am currently wearing the expression of someone who clicked 'restore previous version' with hope.",
    ],
  },
  Family: {
    subjects: [
      "My aunt's 'small favor'",
      "The family group chat",
      "A cousin who only calls when furniture is involved",
      "My mom's printer",
      "A birthday dinner plan that somehow has committees",
      "My sibling's emergency",
      "A relative who said they were 'five minutes away'",
      "The household key situation",
      "My dad's phone, which is currently in airplane mode emotionally",
      "A grocery run that began with 'just milk'",
    ],
    actions: [
      "became urgent after three people ignored it for a week",
      "turned into a twelve-message investigation with screenshots and blame",
      "required me to explain a password out loud to someone holding it upside down",
      "needed a ride, a charger, and the kind of emotional support normally reserved for airports",
      "was accidentally scheduled for today by someone who denies having a calendar",
      "expanded from one quick errand into a legally distinct afternoon",
      "involved a missing bag that was later found exactly where everyone said it was not",
      "required me to mediate two adults arguing about a receipt from 2018",
      "became my responsibility because I answered the phone like a fool",
      "started with a casserole and now involves a folding table",
    ],
    twists: [
      "Nobody is mad, but everyone is typing with punctuation.",
      "I have been informed this is what family is for, which feels legally binding.",
      "There is food involved, so ignoring it would become a separate family story.",
      "I am only slightly essential, but apparently that is the exact amount needed.",
      "The situation has more opinions than facts, and the facts are losing.",
      "I should be free once the adults stop saying 'real quick' and opening drawers.",
      "I tried to leave once, but someone said 'before you go' and reset the timer.",
      "The whole thing is absurd, but it has my last name on it.",
      "I can send proof, though most of it is just increasingly intense text bubbles.",
      "I am currently the youngest person who understands Bluetooth, so I have been drafted.",
    ],
  },
  School: {
    subjects: [
      "The campus portal",
      "My group project",
      "A professor's announcement posted at a suspicious hour",
      "The library printer",
      "My assignment draft named 'actual final please'",
      "A quiz that was definitely not visible yesterday",
      "The citation generator",
      "My backpack",
      "A study guide from someone who uses chaos as a font",
      "The school Wi-Fi",
    ],
    actions: [
      "hid the only correct file behind a login screen that does not believe in me",
      "changed the due date in a way that felt targeted but technically fair",
      "turned one citation into an academic escape room",
      "needed me to verify my login, my backup email, and my will to continue",
      "printed the first page blank and the rest sideways like a threat",
      "contained everything except the one notebook I confidently said I packed",
      "converted my calm evening into a documentary about consequences",
      "uploaded the wrong version with the confidence of a much smarter person",
      "started buffering during the only important part of the lecture recording",
      "made my study group discover we had all prepared different chapters",
    ],
    twists: [
      "I am calling it a learning opportunity because there are no other polite nouns left.",
      "The syllabus did technically warn me, just not in a way my nervous system accepted.",
      "I can fix it after I stop staring into the middle distance like a historical painting.",
      "My confidence is currently under peer review.",
      "I have opened eleven tabs, and each one has made a different accusation.",
      "This will be funny after the deadline stops breathing on my neck.",
      "I would love to be lying, but this is too administratively annoying to invent.",
      "My laptop fan is making a noise usually reserved for tiny aircraft.",
      "I have evidence, but it is mostly timestamps and shame.",
      "At this point the printer and I are both making poor choices.",
    ],
  },
  Girlfriend: {
    subjects: [
      "The reservation confirmation",
      "My attempt to look effortlessly thoughtful",
      "A flower delivery driver with no sense of geography",
      "The playlist I made for us",
      "My phone battery at the worst romantic moment possible",
      "A dinner plan I swear was charming in my head",
      "The gift receipt",
      "A text I typed carefully and sent to myself",
      "My jacket pocket",
      "The dessert place that said 'walk-ins welcome' like a liar",
    ],
    actions: [
      "decided to turn romance into a logistics exam",
      "collapsed under the weight of me trying too hard",
      "went to the wrong building and complimented the wrong doorman",
      "played one breakup song and then refused to shuffle away from it",
      "died right after I wrote the perfect 'on my way' text",
      "became a three-stop mission involving parking, dessert, and personal growth",
      "made the gift look either extremely thoughtful or deeply confusing",
      "vanished into the same dimension as missing socks and basic accountability",
      "contained the thing I needed yesterday and a mint from 2021",
      "had a line so long I briefly considered becoming a different man",
    ],
    twists: [
      "I am still coming, just with less mystery and more apology.",
      "I have learned that effort is beautiful, but timing is apparently unionized.",
      "I can prove I tried, although the evidence does make me look like a sitcom uncle.",
      "I am not ignoring you; I am being defeated by decorative planning.",
      "The plan is salvageable if we pretend the first version was performance art.",
      "I need ten minutes to stop looking like someone who fought a calendar.",
      "The romance is alive. The execution is wearing a small neck brace.",
      "I know this sounds like a lie, which is rude because I worked hard on this disaster.",
      "I am bringing snacks as reparations and possibly as a legal defense.",
      "Please hold one affectionate thought for me while I negotiate with reality.",
    ],
  },
  Self: {
    subjects: [
      "My alarm",
      "My ability to estimate time",
      "The laundry I started with too much confidence",
      "My keys",
      "A shower thought that became an entire side quest",
      "My mirror pep talk",
      "The leftover food I trusted",
      "My calendar reminder",
      "A five-minute nap",
      "My brain's executive department",
    ],
    actions: [
      "betrayed me with the calmness of a seasoned criminal",
      "reported numbers that were optimistic at best and fictional at worst",
      "turned into a damp hostage situation",
      "hid in the only place I checked three times and respected zero times",
      "expanded until it required notes, counter-notes, and a chair",
      "went from motivational to legally concerning",
      "asked me to reconsider every decision that led to this morning",
      "reminded me at the exact moment it became useless information",
      "became a time portal with terrible customer service",
      "held a meeting without inviting the part of me that does tasks",
    ],
    twists: [
      "I am not proud, but I am awake now, which feels like a development.",
      "The situation is ridiculous, but the timestamps are unfortunately real.",
      "I need a few minutes to become a person with pockets and a plan.",
      "I have moved past denial and into light sprinting.",
      "I would blame fate, but fate would ask for a cleaner timeline.",
      "I am currently rebuilding my dignity from local materials.",
      "The good news is I found the problem; the bad news is I live with him.",
      "I promise I am not avoiding responsibility, I am approaching it from a weird angle.",
      "I will arrive shortly, emotionally folded but operational.",
      "I have learned an important lesson and will forget it by Thursday.",
    ],
  },
};

export const excuseConnectorsByIntensity: Record<ExcuseIntensity, string[]> = {
  Dramatic: [
    "I need you to understand the scale of this tiny disaster:",
    "Against all reasonable planning,",
    "The timeline has become theatrical:",
    "I am saying this with my whole chest:",
    "Please accept this dramatic but accurate update:",
  ],
  Funny: [
    "This started normal, and then",
    "Long story short:",
    "I wish this sounded less like a sketch, but",
    "In a plot twist nobody ordered,",
    "Please enjoy this unfortunate little update:",
  ],
  Sarcastic: [
    "Great news, everything is stupid:",
    "Because apparently today needed character development,",
    "In a stunning victory for inconvenience,",
    "Naturally, because life loves production value,",
    "I regret to report the universe has jokes:",
  ],
  Tragic: [
    "With the courage of a damp napkin, I must report:",
    "The tiny tragedy is this:",
    "Please lower your expectations gently:",
    "I have been humbled by a very dumb sequence of events:",
    "My plans are currently lying face down on the floor because",
  ],
};

export const excuseTwistsByIntensity: Record<ExcuseIntensity, string[]> = {
  Dramatic: [
    "There were stakes, there was pacing, and at one point I whispered 'not now' to an object.",
    "I am basically in the final act of an inconvenience movie.",
    "Several small things failed at once, which gave the whole scene range.",
    "I would call it a crisis, but the crisis asked not to be associated with this.",
  ],
  Funny: [
    "A normal adult would have solved this faster, but I brought flair.",
    "The situation has no dignity, but it does have structure.",
    "I laughed once and then immediately regretted giving it confidence.",
    "It is funny in the way a chair collapse is funny after you confirm nobody saw it twice.",
  ],
  Sarcastic: [
    "Obviously this was the most efficient way for the day to embarrass me.",
    "I love when simple plans put on a little hat and become complicated.",
    "The universe really said, 'What if errands had lore?'",
    "I am thrilled to be learning patience against my will.",
  ],
  Tragic: [
    "I have suffered a small, dumb loss and it is wearing my face.",
    "The sadness is real, but the cause is too silly to respect.",
    "Please picture me nodding bravely at a problem that does not deserve bravery.",
    "I am one minor inconvenience away from writing a ballad no one asked for.",
  ],
};

export const excuseClosersByHumor: Record<ExcuseHumor, string[]> = {
  Light: [
    "I am fixing it now and should be back shortly.",
    "I am almost out of the weird part.",
    "I need a little more time to make this normal again.",
    "I am one sensible decision away from being back.",
    "I promise I am moving faster than this excuse suggests.",
  ],
  Moderate: [
    "I am moving as fast as dignity allows.",
    "I will recover, socially and logistically.",
    "I am trying to turn this back into a regular day before it grows teeth.",
    "Please send patience, or at least pretend this is charming.",
    "I will explain later if the explanation survives editing.",
  ],
  Dark: [
    "If I do not return, remember me as someone who almost had a plan.",
    "I am still alive, just being publicly corrected by consequences.",
    "Please keep my reputation in a small, respectful box until I arrive.",
    "I am bargaining with forces that have no manager and no refund policy.",
    "I will survive, but my confidence may need a tiny memorial service.",
  ],
};

export const humorScoreAdjustments: Record<ExcuseHumor, number> = {
  Light: 8,
  Moderate: 1,
  Dark: -7,
};
