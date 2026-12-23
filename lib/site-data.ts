export const contact = {
  phoneDisplay: "+92 340 0513529",
  phoneLocal: "0340 0513529",
  whatsappUrl: "https://wa.me/923400513529",
  address: "Road 4B, Rawalpindi, Pakistan",
  hours: "Open 24 Hours · 7 Days a Week",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/service", label: "Services" },
  { href: "/project", label: "Portfolio & Proof" },
  { href: "/contact", label: "Contact Us" },
];

export const heroMetrics = [
  { value: "9+", label: "Years Experience" },
  { value: "1500+", label: "Academies Worked With" },
  { value: "30 Crore+", label: "PKR Ad Spend Managed" },
];

export type Region = "UK" | "US" | "USCA" | "AUSNZ" | "EU";
export type Objective = "Leads" | "Messages";

export const regionLabels: Record<Region, string> = {
  UK: "United Kingdom",
  US: "United States",
  USCA: "US & Canada",
  AUSNZ: "Australia / NZ",
  EU: "UK & Germany",
};

export type Campaign = {
  name: string;
  region: Region;
  status: "Active" | "Off";
  objective: Objective;
  results: number;
  costPerResult: number;
  spent: number;
};

const c = (
  name: string,
  region: Region,
  objective: Objective,
  results: number,
  costPerResult: number,
  spent: number,
  status: Campaign["status"] = "Off",
): Campaign => ({
  name,
  region,
  objective,
  results,
  costPerResult,
  spent,
  status,
});

export const campaigns: Campaign[] = [
  c("Al Mustafa", "UK", "Leads", 787, 932.14, 733597.16, "Active"),
  c("TIAOB", "UK", "Leads", 559, 957.95, 535494.03),
  c("Al Burhan", "USCA", "Messages", 546, 1162.77, 634871.27, "Active"),
  c("Online Quran", "AUSNZ", "Messages", 493, 1550.17, 764231.85, "Active"),
  c("Online Quran", "UK", "Leads", 460, 2120.88, 975602.83),
  c("Online Quran", "AUSNZ", "Messages", 396, 1473.64, 583559.5, "Active"),
  c("Online Quran", "US", "Messages", 393, 2799.32, 1100131.13),
  c("Quran For Kids", "US", "Messages", 358, 1977.84, 708066.93),
  c("Al Burhan", "UK", "Leads", 335, 2462.85, 825055.56, "Active"),
  c("UK + Germany Leads", "EU", "Leads", 311, 2124.73, 660792.31),
  c("TIAOB", "US", "Messages", 280, 2127.09, 595584.07),
  c("EQuran School", "UK", "Leads", 257, 1575.4, 404877.58),
  c("Online Quran", "AUSNZ", "Messages", 248, 1561.9, 387352.04, "Active"),
  c("Quran For Kids", "UK", "Leads", 219, 2471.05, 541160.12),
  c("Iqra Noor ul Quran", "USCA", "Messages", 199, 1285.0, 255715.21),
  c("Quran For Kids", "UK", "Leads", 198, 2312.74, 457922.99, "Active"),
  c("Online Quran", "AUSNZ", "Messages", 194, 1378.49, 267427.9, "Active"),
  c("Your Quran Tutor", "US", "Messages", 186, 1323.6, 246189.09),
  c("Tajweed ul Quran", "UK", "Leads", 181, 1599.74, 289552.31),
  c("Al Quran Academy", "USCA", "Messages", 180, 1406.89, 253240.84),
  c("Tajweed ul Quran", "USCA", "Messages", 175, 1890.0, 330640.0),
  c("Online Quran", "UK", "Leads", 136, 2195.37, 298570.07, "Active"),
  c("TIAOB", "USCA", "Messages", 127, 945.37, 120061.95),
  c("Al Burhan", "US", "Messages", 120, 1437.56, 172507.01),
  c("eQuran School", "UK", "Leads", 117, 1554.08, 181827.27),
  c("Quranio", "UK", "Leads", 92, 911.31, 83840.52, "Active"),
  c("Faiz-Al-Quran", "UK", "Leads", 84, 1938.18, 162807.33),
  c("Hidaya Online Quran", "UK", "Leads", 82, 2489.86, 204168.2),
  c("TIAOB", "US", "Messages", 80, 2580.24, 206419.1),
  c("eQuran", "UK", "Leads", 79, 1855.3, 146568.32),
  c(
    "Al Huda International",
    "USCA",
    "Messages",
    75,
    1573.04,
    117977.97,
    "Active",
  ),
  c("Quran For Kids", "UK", "Leads", 75, 1958.28, 146870.92),
  c("EQuran School", "US", "Messages", 72, 2178.75, 156869.75),
  c("Hidaya Online Quran", "US", "Messages", 72, 2083.24, 149921.43, "Active"),
  c("De Quran", "UK", "Leads", 69, 2278.54, 157219.03),
  c("Tajweed ul Quran", "USCA", "Messages", 68, 1613.2, 109697.74),
  c("Al Huda Online", "UK", "Leads", 66, 2477.81, 163535.33),
  c("TIAOB", "US", "Messages", 65, 1636.79, 106391.33),
  c("Al Burhan", "UK", "Leads", 60, 2542.26, 152535.63),
  c("eQuran", "UK", "Leads", 56, 2258.88, 126497.07),
  c("Quran School", "US", "Messages", 49, 1415.94, 69381.14),
  c("Al Ziker", "UK", "Leads", 45, 2363.13, 106340.66),
  c("Online Quran", "AUSNZ", "Leads", 38, 2858.38, 108618.44, "Active"),
];

export const adAccountSpend = [
  { label: "Ad Account 01", amount: 15298380.65 },
  { label: "Ad Account 02", amount: 9264762.48 },
  { label: "Ad Account 03", amount: 4548341.63 },
  { label: "Ad Account 04", amount: 2197854.25 },
  { label: "Ad Account 05", amount: 1006706.7 },
];

export type Review = {
  author: string;
  org?: string;
  date: string;
  quote: string;
  dir?: "rtl";
};

export const reviews: Review[] = [
  {
    author: "Abdul Basit Saleem",
    date: "17 Oct 2025",
    quote:
      "I personally know Noman Bhai. I've worked with him several times to run business ads for my different friends, and the results were always excellent. He is truly an expert in Meta Ads — whatever target you give him, he achieves it efficiently.",
  },
  {
    author: "Muhammad Kashif Noman",
    date: "28 Oct 2025",
    quote:
      "Very good experience with brother Noman. Alhamdulillah my Quran Academy got real students and a lot of reach. He works with honesty and good niyyah. May Allah give him more success in halal rizq.",
  },
  {
    author: "The Islamic Academy of Britain",
    org: "Online Quran Academy · UK",
    date: "17 Jun 2024",
    quote:
      "I'm very satisfied with Noman Gulistan Digital Marketing. His expertise boosted my Online Quran Academy. Highly recommended.",
  },
  {
    author: "Quran Success Academy",
    org: "Online Quran Academy",
    date: "29 Nov 2025",
    quote:
      "Alhamdulillah, I'm satisfied with the marketing service provided by Noman Gulistan for my Quran Academy. Highly recommended.",
  },
  {
    author: "Tajweed Ul Quran",
    org: "Online Quran Academy",
    date: "28 Oct 2025",
    quote:
      "I worked with Noman Gulistan for my Quran Academy ads and Alhamdulillah got amazing response.",
  },
  {
    author: "Aamir Mehmood",
    date: "29 Oct 2025",
    quote: "Good & trusted team. Highly recommended.",
  },

  // NEW REVIEWS

  {
    author: "Al Saif Quran For Everyone",
    org: "Online Quran Academy",
    date: "Facebook Recommendation",
    quote:
      "Highly recommend Noman Gulistan! Excellent Quran Academy marketing services with great support and results. Truly one of the best!",
  },
  {
    author: "Hidaya Online Quran Tutoring",
    org: "Online Quran Academy",
    date: "5 Mar",
    quote:
      "Noman Gulistan helped grow my Quran Academy and Alhamdulillah we saw real improvement. I am satisfied and pray Allah bless his work.",
  },
  {
    author: "Daydreamer Visa Consultant",
    org: "Consultancy",
    date: "5 Mar",
    quote: "Satisfied with services and highly recommended!",
  },
  {
    author: "Fahm-ul-Quran",
    org: "Online Quran Academy",
    date: "5 Mar",
    quote:
      "I worked with Noman Gulistan for my Quran Academy marketing and Alhamdulillah the results were good. We started receiving genuine student inquiries and our online presence improved. He guided us properly and stayed supportive throughout. I am satisfied and I recommend him to other Quran Academy owners. May Allah put barakah in his efforts.",
  },

  {
    author: "Nation Online Center",
    org: "Online Quran Academy",
    date: "2 Mar",
    quote:
      "Alhamdulillah, satisfied with Noman Gulistan's marketing services for my Quran Academy.",
  },
  {
    author: "Learn Quran With Us",
    org: "Online Quran Academy",
    date: "29 Oct 2025",
    quote:
      "Alhamdulillah we had a wonderful experience with brother Noman. He promoted our Quran Academy with honesty and professionalism. May Allah reward him for helping spread the message of the Qur’an.",
  },
  {
    author: "Anwaar-Ul-Quran",
    org: "Online Quran Academy",
    date: "29 Oct 2025",
    quote:
      "I truly appreciate the effort of brother Noman. He helped my Quran Academy reach more students online.",
  },
  {
    author: "Quranwise313",
    org: "Online Quran Academy",
    date: "29 Oct 2025",
    quote:
      "Very good experience with Noman bhai. He promoted my Quran Academy and Alhamdulillah I started getting regular students. Honest person and always available for support.",
  },
  {
    author: "EQuran Studies",
    org: "Online Quran Academy",
    date: "29 Oct 2025",
    quote:
      "I took marketing services from Noman bhai for my Quran Academy. Alhamdulillah the response was excellent. He’s an honest person who really wants his clients to grow. May Allah reward him.",
  },
];

export const formatPKR = (n: number) =>
  `PKR ${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

export const formatCompactPKR = (n: number) => {
  if (n >= 10_000_000) return `${(n / 10_000_000).toFixed(1)} Crore`;
  if (n >= 100_000) return `${(n / 100_000).toFixed(1)} Lakh`;
  return formatPKR(n);
};

export const campaignStats = {
  totalResults: campaigns.reduce((s, x) => s + x.results, 0),
  totalLeads: campaigns
    .filter((x) => x.objective === "Leads")
    .reduce((s, x) => s + x.results, 0),
  totalMessages: campaigns
    .filter((x) => x.objective === "Messages")
    .reduce((s, x) => s + x.results, 0),
  academies: new Set(campaigns.map((x) => x.name.toLowerCase())).size,
  fourMonthSpend: adAccountSpend.reduce((s, x) => s + x.amount, 0),
  bestCostPerLead: campaigns
    .filter((x) => x.objective === "Leads")
    .reduce((a, b) => (b.costPerResult < a.costPerResult ? b : a)),
  bestCostPerMessage: campaigns
    .filter((x) => x.objective === "Messages")
    .reduce((a, b) => (b.costPerResult < a.costPerResult ? b : a)),
  mostResults: campaigns.reduce((a, b) => (b.results > a.results ? b : a)),
};

// ----------------------
export type EvidenceCategory = "all" | "leads" | "whatsapp";
export type ProofCategory = Exclude<EvidenceCategory, "all">;
export type CampaignStatus = "Active" | "Paused";
export type MessageSender = "inbound" | "outbound";

export interface WhatsAppMessage {
  readonly id: string;
  readonly sender: MessageSender;
  readonly text: string;
  readonly time: string;
  readonly readReceipt?: boolean;
}

export interface AdsMetricRow {
  readonly campaign: string;
  readonly status: CampaignStatus;
  readonly resultsLabel: string;
  readonly resultsValue: string;
  readonly costPerResult: string;
  readonly amountSpent: string;
}

export interface WhatsAppProof {
  readonly contactName: string;
  readonly subtitle: string;
  readonly responseStat: string;
  readonly messages: readonly WhatsAppMessage[];
  readonly screenshotSrc?: string;
}

export interface AdsDashboardProof {
  readonly title: string;
  readonly dateRange: string;
  readonly headlineStat: string;
  readonly headlineLabel: string;
  readonly rows: readonly AdsMetricRow[];
  readonly screenshotSrc?: string;
}

export interface EvidenceSlide {
  readonly id: string;
  readonly category: ProofCategory;
  readonly badge: string;
  readonly academy: string;
  readonly region: string;
  readonly summary: string;
  readonly whatsapp: WhatsAppProof;
  readonly ads: AdsDashboardProof;
}

export const EVIDENCE_SLIDES: readonly EvidenceSlide[] = [
  {
    id: "al-mustafa-uk",
    category: "leads",
    badge: "Most Leads",
    academy: "Al Mustafa Academy",
    region: "United Kingdom",
    summary: "787 form leads & instant WhatsApp trial routing",
    whatsapp: {
      contactName: "WhatsApp Business • UK Leads",
      subtitle: "Verified Academy Inbox",
      responseStat: "98% Response Rate • 1,200+ Chats",
      messages: [
        {
          id: "m1",
          sender: "inbound",
          text: "Assalamu Alaikum, I saw your ad and want to enroll my 2 kids in online Quran classes.",
          time: "7:35 PM",
        },
        {
          id: "m2",
          sender: "outbound",
          text: "Wa Alaikum Assalam! Yes, 6:30 PM & 8:00 PM UK trial slots are open.",
          time: "7:38 PM",
          readReceipt: true,
        },
      ],
    },
    ads: {
      title: "Meta Ads Manager — Growth Campaign",
      dateRange: "Last 90 Days (Dummy Data)",
      headlineStat: "PKR 932.14",
      headlineLabel: "Avg. Cost / Lead",
      rows: [
        {
          campaign: "UK_Parents_LeadForm_V3",
          status: "Active",
          resultsLabel: "Leads",
          resultsValue: "787",
          costPerResult: "PKR 932.14",
          amountSpent: "PKR 733,597.16",
        },
      ],
    },
  },
  {
    id: "al-burhan-na",
    category: "whatsapp",
    badge: "Lowest Chat Cost",
    academy: "Al Burhan Institute",
    region: "US & Canada",
    summary: "546 WhatsApp conversations started",
    whatsapp: {
      contactName: "WhatsApp Business • US/CA",
      subtitle: "Click-to-WhatsApp Funnel",
      responseStat: "96% Reply < 3m • 546 Starts",
      messages: [
        {
          id: "m1",
          sender: "inbound",
          text: "Looking for a female Tajweed teacher for my daughter in Toronto.",
          time: "2:14 PM",
        },
        {
          id: "m2",
          sender: "outbound",
          text: "Matched with a certified tutor. Sending the trial booking link now.",
          time: "2:15 PM",
          readReceipt: true,
        },
      ],
    },
    ads: {
      title: "Meta Ads Manager — Messaging Objective",
      dateRange: "Last 60 Days (Dummy Data)",
      headlineStat: "PKR 1,162.77",
      headlineLabel: "Cost / Message",
      rows: [
        {
          campaign: "US_CA_CTWA_Hifz_Broad",
          status: "Active",
          resultsLabel: "Chats",
          resultsValue: "546",
          costPerResult: "PKR 1,162.77",
          amountSpent: "PKR 634,871.27",
        },
      ],
    },
  },
] as const;
