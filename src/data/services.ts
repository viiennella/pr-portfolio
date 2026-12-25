import { siteConfig, type ServiceConfig } from "@/data/site";

export type ServiceStep = {
  title: string;
  description: string;
};

export type ServiceQuestion = {
  question: string;
  answer: string;
};

export type ServicePage = ServiceConfig & {
  introduction: string;
  focusAreas: string[];
  approach: ServiceStep[];
  questions: ServiceQuestion[];
};

const details: Record<ServiceConfig["slug"], Omit<ServicePage, keyof ServiceConfig>> = {
  "pr-consultancy-sri-lanka": {
    introduction:
      "PR consultancy is the strategic layer behind public communication: understanding the situation, deciding what the organisation should stand for in the conversation, and choosing the right sequence of actions. It is useful when the brief needs more judgement than a single announcement or content calendar can provide.",
    focusAreas: [
      "Communications and reputation context review",
      "Audience, stakeholder and influence mapping",
      "Positioning, narrative and message architecture",
      "Strategic counsel for announcements and sensitive decisions",
      "Objectives, evaluation and learning framework",
    ],
    approach: [
      { title: "Understand the situation", description: "Clarify the organisational objective, public context, audiences, constraints and evidence already available." },
      { title: "Set the direction", description: "Agree the central argument, supporting messages, stakeholder priorities and the actions that should follow." },
      { title: "Guide and evaluate", description: "Support implementation, review the response and distinguish communication outputs from changes in understanding or behaviour." },
    ],
    questions: [
      { question: "When should an organisation seek PR consultancy?", answer: "When an important decision, change or public issue needs a coherent communications direction, or when separate activities are not adding up to a clear strategy." },
      { question: "Does PR consultancy always involve media coverage?", answer: "No. Media relations may be appropriate, but some briefs are better served by stakeholder communication, leadership counsel, owned channels or changes to internal decisions first." },
      { question: "Can the work begin with an existing communications plan?", answer: "Yes. An existing plan, campaign or issue can be reviewed to identify what is useful, what is missing and where the next decision should be made." },
    ],
  },
  "media-relations-and-launches": {
    introduction:
      "Media relations starts with editorial relevance, not a distribution list. Launch communications need the same discipline: a clear reason for the story to exist, accurate supporting information and a useful experience for the journalists and audiences being approached.",
    focusAreas: [
      "News angles grounded in timely, substantiated information",
      "Journalist and publication research by subject and audience",
      "Press materials, briefing notes and spokesperson preparation",
      "Launch narrative, timing and media engagement plan",
      "Follow-up, coverage records and qualitative evaluation",
    ],
    approach: [
      { title: "Find the editorial reason", description: "Identify what is genuinely new, useful or consequential, then test whether the evidence supports the proposed angle." },
      { title: "Prepare the people and materials", description: "Build accurate background materials, clear spokespeople and relevant, individualised approaches to media contacts." },
      { title: "Respect the newsroom", description: "Coordinate timing and follow-up without treating journalists as a guaranteed distribution channel or promising coverage." },
    ],
    questions: [
      { question: "Can media coverage be guaranteed?", answer: "No. Editors make independent decisions. The work can improve relevance, preparation and access, but coverage is never something a consultant can promise." },
      { question: "What makes a launch newsworthy?", answer: "A launch needs a genuine point of public interest, reliable information and a clear explanation of why the development matters to the people receiving it." },
      { question: "Do you prepare spokespeople?", answer: "Spokesperson preparation can include message development, likely questions, evidence checks and interview practice, depending on the brief." },
    ],
  },
  "crisis-communications-sri-lanka": {
    introduction:
      "Crisis communications is the discipline of making accurate, accountable decisions when information is incomplete and scrutiny is high. Preparation should connect communications with the people responsible for facts, operations, safety and organisational decisions.",
    focusAreas: [
      "Issues and scenario mapping",
      "Escalation roles, decision ownership and approval paths",
      "Holding statements and audience-specific response principles",
      "Spokesperson preparation and difficult-question practice",
      "Monitoring, correction and post-incident learning",
    ],
    approach: [
      { title: "Prepare before pressure", description: "Map plausible issues, identify internal fact owners and agree who convenes, verifies, approves and communicates." },
      { title: "Respond from verified facts", description: "Separate confirmed information from uncertainty, communicate what is known and avoid speculation or premature reassurance." },
      { title: "Keep accountability visible", description: "Coordinate updates and corrections with operational and legal leads, then review decisions and communication after the immediate issue." },
    ],
    questions: [
      { question: "Can crisis communications replace legal or operational advice?", answer: "No. It should work alongside legal, safety, operational and leadership teams. Those responsible for the underlying issue must make and own the substantive decisions." },
      { question: "Should an organisation respond immediately to every issue?", answer: "Speed matters, but accuracy and responsibility matter too. The first step may be to acknowledge an issue while facts are being verified and a responsible update is prepared." },
      { question: "Can crisis planning be done before an incident?", answer: "Yes. Scenario exercises, escalation maps, holding language and spokesperson preparation are most useful before pressure arrives." },
    ],
  },
  "social-media-management-sri-lanka": {
    introduction:
      "Social media management is not simply keeping channels busy. It is the ongoing work of deciding what each channel is for, what the organisation should contribute, how its community is supported and what the response is teaching the organisation.",
    focusAreas: [
      "Channel roles, audience needs and editorial direction",
      "Content pillars, publishing calendars and creative briefs",
      "Copywriting, publishing coordination and approval workflow",
      "Community moderation and response guidelines",
      "Performance review and practical recommendations",
    ],
    approach: [
      { title: "Define the channel's job", description: "Set objectives, audiences, channel roles, boundaries and the topics the organisation can credibly contribute to." },
      { title: "Plan and publish with intent", description: "Create an editorial rhythm, prepare content and establish clear review, access and approval responsibilities." },
      { title: "Listen and improve", description: "Review meaningful audience responses, channel performance and recurring questions, then adjust the plan." },
    ],
    questions: [
      { question: "Does social media management include daily posting?", answer: "Publishing frequency is agreed around the organisation's capacity, audience needs and content quality. More posts are not automatically better." },
      { question: "Can you manage community responses?", answer: "Community management can be included with agreed response guidelines, escalation contacts, moderation boundaries and access arrangements." },
      { question: "Do you guarantee follower growth or virality?", answer: "No. Growth and reach depend on many factors outside a manager's control. Evaluation should consider relevance, useful interactions and the objectives agreed for the channels." },
    ],
  },
  "brand-narrative-and-thought-leadership": {
    introduction:
      "A brand narrative gives an organisation a coherent way to explain what it does, why it matters and what it can credibly contribute. Thought leadership turns that point of view into useful ideas rather than a stream of self-promotional statements.",
    focusAreas: [
      "Positioning and narrative development",
      "Message hierarchy and evidence-backed proof points",
      "Executive point of view and subject-matter expertise",
      "Editorial themes, contributed ideas and interview preparation",
      "Consistency across media, owned and social channels",
    ],
    approach: [
      { title: "Find the real point of view", description: "Explore the organisation's purpose, expertise, evidence and the questions its audiences are already considering." },
      { title: "Build the narrative", description: "Turn the strongest ideas into a clear message structure, with language and proof points that can withstand scrutiny." },
      { title: "Put useful thinking into circulation", description: "Develop editorial themes and formats that help leaders contribute to relevant conversations over time." },
    ],
    questions: [
      { question: "Is brand narrative the same as a tagline?", answer: "No. A tagline is one expression. A narrative is the deeper structure that connects positioning, messages, evidence and the organisation's actions." },
      { question: "What makes thought leadership credible?", answer: "A useful, distinctive point of view supported by experience, evidence and a willingness to explain complexity rather than simply promote the organisation." },
      { question: "Can the narrative be used across PR and social channels?", answer: "Yes. A shared message architecture can guide media materials, executive communication, website copy and social content while allowing each channel to serve its own purpose." },
    ],
  },
};

export const services: ServicePage[] = siteConfig.services.map((service) => ({
  ...service,
  ...details[service.slug],
}));

export function getService(slug: string): ServicePage | undefined {
  return services.find((service) => service.slug === slug);
}
