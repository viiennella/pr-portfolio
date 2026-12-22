import type { RecordEntry } from "@/types/content";
// These are editing placeholders, not claims about employment or qualifications.
// Keep planned entries out of production until they are accurate and verified.
export const recordEntries = [
  {
    id: "independent-practice",
    period: "2026–PRESENT",
    organisation: "Independent practice",
    role: "PR strategy and communications development",
    description:
      "Self-directed portfolio development, communications study and practical work. Replace this description with specific, verifiable responsibilities and outputs before launch.",
    category: "independent",
    status: "in-progress",
  },
  {
    id: "professional-experience-placeholder",
    period: "[START YEAR]–[END YEAR / PRESENT]",
    organisation: "[ORGANISATION NAME]",
    role: "[YOUR ACTUAL ROLE]",
    description:
      "Replace with the work you actually performed, the audiences or teams you supported, and the scope you can substantiate. Remove this entry if it does not apply.",
    category: "experience",
    status: "planned",
  },
  {
    id: "education-placeholder",
    period: "[YEAR]",
    organisation: "[INSTITUTION]",
    role: "[QUALIFICATION / COURSE]",
    description:
      "Add the exact qualification, institution and completion status. Do not imply a qualification was awarded if it is incomplete.",
    category: "education",
    status: "planned",
  },
  {
    id: "speaking-placeholder",
    period: "[YEAR]",
    organisation: "[EVENT / ORGANISER]",
    role: "[SPEAKING / PARTICIPATION ROLE]",
    description:
      "Add only after the organiser, programme or recording can verify the participation.",
    category: "speaking",
    status: "planned",
  },
] satisfies RecordEntry[];
