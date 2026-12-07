import { ClipboardCheck, Compass, FileSearch, Lock, Plug } from "lucide-react";

// The five services, in order. Shared by the hero summary and the Services section.
// Wording rules: plain, no prices, no certification or compliance claims.
export const SERVICES = [
  {
    Icon: ClipboardCheck,
    title: "Health-system readiness review",
    text: "A two-week, fixed-fee review of your product. We check it against what health-system security, AI and integration reviews ask for.",
    receives: "A prioritised gap list and a roadmap.",
  },
  {
    Icon: FileSearch,
    title: "Clinical AI evaluation and monitoring",
    text: "We test AI output, such as AI scribe notes, against its source before release. After launch, we build monitoring into the product.",
    receives:
      "Test sets, measured results, a monitoring plan and an evidence pack for buyer reviews.",
  },
  {
    Icon: Plug,
    title: "EHR integration and FHIR engineering",
    text: "We build SMART on FHIR apps and EHR marketplace integrations, and convert and validate legacy data. We also build FHIR APIs for interoperability requirements such as the CMS rules in the US.",
    receives: "Working integrations and a data-quality report.",
  },
  {
    Icon: Lock,
    title: "Security controls for procurement",
    text: "We implement the technical controls that health-system questionnaires check, such as access logging for patient data (PHI), encryption, MFA and access reviews, and prepare the technical answers and evidence. We don't perform audits or issue certifications.",
    receives:
      "The controls in place and a documented evidence set, ready for an external security auditor, for example for SOC 2 or HITRUST.",
  },
  {
    Icon: Compass,
    title: "Part-time technical lead",
    text: "For early-stage teams without a senior engineer, a few days a month. We help with architecture decisions, design and code review, and hiring engineers.",
    receives:
      "An agreed number of days each month, with written records of the main architecture decisions.",
  },
];
