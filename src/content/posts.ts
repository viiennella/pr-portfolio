import type { Article } from "@/types/content";

export const posts = [
  {
    slug: "attention-is-not-the-same-as-reputation",
    title: "Attention Is Not the Same as Reputation",
    standfirst:
      "Visibility tells you that people looked. Reputation asks what they understood, what they believed, and what they remembered when the moment passed.",
    category: "Reputation",
    tags: ["Attention", "Trust", "Strategy"],
    publishedAt: "2026-12-23",
    readingMinutes: 5,
    coverImage: "/images/writing/attention-cover.webp",
    coverAlt:
      "A printed newspaper page partly covered by a red-orange sheet, photographed in hard side light.",
    featured: true,
    status: "sample",
    outline: [
      "The visibility trap",
      "Reputation as accumulated evidence",
      "The gap between a message and behaviour",
      "What to measure instead",
    ],
    author: "[YOUR NAME]",
    content: [
      {
        type: "paragraph",
        text: "There is a particular kind of confidence that arrives with a large number. A headline reaches thousands. A post travels. A room fills. For a moment, it seems that the work has worked. But attention is only the beginning of the question. It tells us that something was noticed. It does not tell us what was understood, trusted or remembered.",
      },
      {
        type: "paragraph",
        text: "Reputation is slower. It is assembled from what an organisation says, what it does, what other people experience, and what happens when those accounts disagree. A campaign can create a burst of recognition. It cannot, by itself, settle the larger argument about whether an organisation deserves belief.",
      },
      {
        type: "heading",
        id: "the-visibility-trap",
        text: "The visibility trap",
      },
      {
        type: "paragraph",
        text: "Communications teams are often asked to make a subject visible because visibility is easy to point at. Coverage can be counted. Impressions can be exported. A photograph of a crowded event can be placed in a report. These are useful observations, but they are not a substitute for asking whether the right people encountered the right argument in a form they could evaluate.",
      },
      {
        type: "quote",
        text: "Being seen is an event. Being believed is a relationship.",
        attribution: "A working principle",
      },
      {
        type: "heading",
        id: "reputation-as-evidence",
        text: "Reputation is accumulated evidence",
      },
      {
        type: "paragraph",
        text: "A reputation does not belong entirely to the organisation that wants one. It exists in the judgements of employees, customers, journalists, partners, regulators and communities. Each group sees a different part of the picture. The communications task is not to force those views into one approved sentence. It is to understand the pattern, identify the gaps and help the organisation behave in ways that can withstand scrutiny.",
      },
      {
        type: "list",
        items: [
          "What is the organisation consistently known for, beyond its current campaign?",
          "Which claims can be supported by evidence that another person can inspect?",
          "Where does lived experience contradict the intended message?",
          "What would the organisation need to change before asking for a different judgement?",
        ],
      },
      {
        type: "paragraph",
        text: "These questions are less immediately photogenic than a launch. They are also more useful. They make communication answerable to reality, rather than asking reality to keep up with communication.",
      },
      {
        type: "heading",
        id: "measure-what-matters",
        text: "Measure the movement, not only the noise",
      },
      {
        type: "paragraph",
        text: "A better measurement conversation begins with the decision the communication is meant to support. Is the objective to clarify a policy, earn consideration, improve understanding, attract a particular kind of partner or restore confidence after a failure? Each objective needs evidence suited to it. A media count cannot answer every one of those questions.",
      },
      {
        type: "note",
        label: "A practical distinction",
        text: "Reach describes potential exposure. Engagement describes an action. Understanding, trust and changed behaviour require different evidence and often more than one measurement point.",
      },
      {
        type: "paragraph",
        text: "The point is not to dismiss attention. Without attention, a good argument may never enter the room. The point is to stop treating the room as the result. Good public relations earns the opportunity to be considered, then gives people a reason to keep considering the organisation after the campaign has moved on.",
      },
    ],
  },
  {
    slug: "the-journalist-is-not-your-distribution-channel",
    title: "The Journalist Is Not Your Distribution Channel",
    standfirst:
      "A useful media relationship begins with a story that matters to the journalist's audience, not with a list of outlets that might carry your announcement.",
    category: "Media relations",
    tags: ["Journalism", "Relevance", "Media strategy"],
    publishedAt: "2026-12-20",
    readingMinutes: 4,
    coverImage: "/images/writing/journalist-cover.webp",
    coverAlt:
      "An annotated notebook beside a handheld audio recorder on a dark desk.",
    status: "sample",
    outline: [
      "The distribution mindset",
      "A newsroom has its own public",
      "Access is not relevance",
      "Make the pitch useful",
    ],
    author: "[YOUR NAME]",
  },
  {
    slug: "a-founder-is-not-a-press-release",
    title: "A Founder Is Not a Press Release",
    standfirst:
      "Executive visibility becomes useful when a leader can interpret the world around a company, not merely announce what is happening inside it.",
    category: "Leadership",
    tags: ["Executive visibility", "Thought leadership", "Technology"],
    publishedAt: "2026-12-17",
    readingMinutes: 6,
    coverImage: "/images/writing/founder-cover.webp",
    coverAlt: "A portrait in profile reflected in a glass office partition.",
    status: "sample",
    outline: [
      "From spokesperson to interpreter",
      "A point of view needs evidence",
      "The discipline of saying less",
      "Build a body of thought",
    ],
    author: "[YOUR NAME]",
  },
  {
    slug: "the-quiet-work-before-a-public-apology",
    title: "The Quiet Work Before a Public Apology",
    standfirst:
      "A statement cannot do the work of accountability. Before language comes verification, ownership and a decision about what will change.",
    category: "Reputation",
    tags: ["Issues", "Trust", "Accountability"],
    publishedAt: "2026-12-14",
    readingMinutes: 5,
    coverImage: "/images/writing/apology-cover.webp",
    coverAlt:
      "A single folded sheet on a warm paper surface, with a pencil just outside the frame.",
    status: "sample",
    outline: [
      "The statement as a starting point",
      "Establish what is known",
      "Name ownership and repair",
      "The follow-through is the proof",
    ],
    author: "[YOUR NAME]",
  },
  {
    slug: "culture-is-not-a-campaign-asset",
    title: "Culture Is Not a Campaign Asset",
    standfirst:
      "When a brand enters a cultural space, the question is not only what it can borrow. It is what responsibility it is prepared to share.",
    category: "Culture",
    tags: ["Partnerships", "Ethics", "Creative industries"],
    publishedAt: "2026-12-11",
    readingMinutes: 7,
    coverImage: "/images/writing/culture-cover.webp",
    coverAlt:
      "A contact sheet of archival photographs and handmade posters across a studio wall.",
    status: "sample",
    outline: [
      "The shortcut of cultural association",
      "Who has authorship?",
      "Consent, credit and value",
      "Build the relationship before the reveal",
    ],
    author: "[YOUR NAME]",
  },
  {
    slug: "timing-is-a-strategic-resource",
    title: "Timing Is a Strategic Resource",
    standfirst:
      "A good message delivered at the wrong moment can become a bad decision. Timing is not decoration around strategy; it is part of strategy.",
    category: "Strategy",
    tags: ["Timing", "Public narrative", "Decision-making"],
    publishedAt: "2026-12-08",
    readingMinutes: 4,
    coverImage: "/images/writing/timing-cover.webp",
    coverAlt:
      "A blurred figure crossing a warm-lit street while a stationary clock face remains sharp.",
    status: "sample",
    outline: [
      "The calendar is not the context",
      "Read the room before speaking",
      "Silence, speed and readiness",
      "Choose the moment you can support",
    ],
    author: "[YOUR NAME]",
  },
] satisfies Article[];
