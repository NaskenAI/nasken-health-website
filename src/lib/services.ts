import { ClipboardCheck, Database, FileSearch } from "lucide-react";

// The three services, shared by the hero summary and the Services section.
export const SERVICES = [
  {
    Icon: ClipboardCheck,
    title: "Technical assessment for digital health teams",
    text: "A two-week review of your product's architecture, data handling and engineering practices, for a fixed fee. It ends with a written report and a prioritised roadmap.",
  },
  {
    Icon: Database,
    title: "Healthcare data and FHIR engineering",
    text: "We convert legacy CSV and EHR exports to FHIR, map local codes to standard terminologies and validate the output against the relevant profiles. You receive the converted data and a data-quality report.",
  },
  {
    Icon: FileSearch,
    title: "Clinical AI evaluation",
    text: "We test AI-generated clinical text, such as AI scribe notes, against its source. You receive written test sets and measured results.",
  },
];
