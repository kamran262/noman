export type ProofFrame =
  | "wide" // ~16:10 horizontal dashboard view
  | "tall" // ~4:5 vertical/portrait mobile chat or ad view
  | "square" // ~1:1 balanced proof frame
  | "cinema"; // ~16:9 wide campaign / expansion view

export interface ProofScreenshot {
  id: string;
  title: string;
  category: "Meta Ads" | "WhatsApp Leads" | "Student Enrollments";
  metric: string;
  academyLocation: string;
  description: string;
  image: string;
  frame?: ProofFrame;
  date?: string;
}

export const proofScreenshots: ProofScreenshot[] = [
  {
    id: "proof-1",
    title: "UK & USA Meta Ads Campaign Dashboard",
    category: "Meta Ads",
    metric: "184 Qualified Leads @ $1.85 CPL",
    academyLocation: "UK & North America",
    description:
      "30-day Meta Ads manager snapshot targeting overseas Muslim parents looking for 1-on-1 Tajweed & Hifz classes.",
    image: "/proofs/meta-ads-1.jpg",
    frame: "wide",
    date: "Oct 2026",
  },
  {
    id: "proof-2",
    title: "Daily WhatsApp Parent Inquiries Flow",
    category: "WhatsApp Leads",
    metric: "25+ Daily Trial Requests",
    academyLocation: "United Kingdom",
    description:
      "Direct click-to-WhatsApp lead routing showing parents booking free trial classes within minutes of seeing the ad.",
    image: "/proofs/whatsapp-leads-1.jpg",
    frame: "tall",
    date: "Oct 2026",
  },
  {
    id: "proof-3",
    title: "Confirmed Monthly Student Admissions",
    category: "Student Enrollments",
    metric: "42 Paid Students Enrolled",
    academyLocation: "USA & Canada",
    description:
      "Academy admission sheet and fee confirmation receipts after a 4-week campaign scale-up.",
    image: "/proofs/enrollments-1.jpg",
    frame: "square",
    date: "Sep 2026",
  },
  {
    id: "proof-4",
    title: "Low-Cost Lead Generation Scaling",
    category: "Meta Ads",
    metric: "4.8x Return on Ad Spend",
    academyLocation: "Australia & Europe",
    description:
      "High-converting Arabic & Quran reading creatives delivering consistent trial bookings with zero wasted ad spend.",
    image: "/proofs/meta-ads-2.jpg",
    frame: "square",
    date: "Sep 2026",
  },
  {
    id: "proof-5",
    title: "Parent Trial-to-Paid Conversion Chat",
    category: "WhatsApp Leads",
    metric: "68% Trial-to-Student Close Rate",
    academyLocation: "United States",
    description:
      "Structured WhatsApp follow-up script turning trial class parents into recurring monthly students.",
    image: "/proofs/whatsapp-leads-2.jpg",
    frame: "tall",
    date: "Aug 2026",
  },
  {
    id: "proof-6",
    title: "Multi-Teacher Academy Batch Expansion",
    category: "Student Enrollments",
    metric: "110+ Active Students in 90 Days",
    academyLocation: "Global",
    description:
      "Before-and-after student roster growth for a Rawalpindi-based online Quran academy.",
    image: "/proofs/enrollments-2.jpg",
    frame: "cinema",
    date: "Aug 2026",
  },
];
