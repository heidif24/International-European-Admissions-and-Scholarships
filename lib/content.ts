export type InsightSection = { heading: string; paragraphs: string[]; bullets?: string[] };
export type InsightArticle = {
  slug: string; category: string; title: string; excerpt: string; readTime: string;
  updatedAt: string; status: "evergreen" | "time-sensitive"; sections: InsightSection[];
  sources: { label: string; url: string }[];
};
export const articles: InsightArticle[] = [
  {
    slug: "understanding-european-scholarships",
    category: "Funding guide",
    title: "Understanding European scholarships: what applicants should check first",
    excerpt: "A practical framework for assessing scholarship opportunities before investing time in an application.",
    readTime: "6 min read", updatedAt: "Editorial guide · review before use", status: "evergreen",
    sections: [
      { heading: "Start with the official scholarship page", paragraphs: ["A scholarship announcement shared on social media is a starting point for research, not proof that an opportunity is genuine or currently open. Locate the official page maintained by the university, funding organisation or government body before relying on the announcement.", "Check whether the page relates to the intake you intend to apply for. Old scholarship pages and search-engine snippets can remain visible long after an application round has closed."] },
      { heading: "Read the eligibility criteria carefully", paragraphs: ["Look beyond the headline description. Confirm the eligible nationalities, degree level, subject areas, academic requirements, language evidence, work experience rules and any restrictions on previous study.", "Distinguish between minimum eligibility and competitiveness. Meeting the published minimum criteria does not mean that an applicant will be selected."] },
      { heading: "Understand what the funding actually covers", paragraphs: ["The word 'scholarship' does not always mean that every cost is covered. Establish whether the award covers tuition, part of tuition, living costs, travel, insurance, visa-related expenses or only a one-off contribution.", "Check the duration, renewal conditions, payment schedule and any obligations attached to the award. Build a separate budget for expenses that are not covered."] },
      { heading: "Check the application route and deadline", paragraphs: ["Some awards require a separate application; others automatically consider applicants who apply for an eligible degree programme. Confirm which route applies and whether admission must be secured before the scholarship application can be assessed.", "Record the deadline, time zone, required documents and whether references or test results must arrive by the same date."] },
      { heading: "Keep a source record", paragraphs: ["Save the official URL, the date you checked it, the intake and the application status. If details conflict across pages, contact the scholarship provider and wait for clarification rather than relying on an unofficial summary."] }
    ],
    sources: [{ label: "European Commission — Study in Europe", url: "https://education.ec.europa.eu/study-in-europe" }]
  },
  {
    slug: "planning-the-cost-of-studying-in-europe",
    category: "Fees & finances",
    title: "How to build a realistic budget for studying in Europe",
    excerpt: "Tuition is only one part of the cost. Build a budget that includes living expenses, one-off costs and a financial buffer.",
    readTime: "7 min read", updatedAt: "Editorial guide · figures vary by country and institution", status: "evergreen",
    sections: [
      { heading: "Separate tuition from living costs", paragraphs: ["Begin with the exact tuition fee for your programme, study mode, nationality category and academic year. Do not assume that a fee quoted for one university or student category applies to another.", "Then estimate accommodation, food, local transport, utilities, study materials, phone costs and personal expenses. Use current figures from the university and official destination sources wherever possible."] },
      { heading: "Include one-off arrival expenses", paragraphs: ["Your first months may be more expensive than an ordinary month. Consider travel, accommodation deposits, initial household items, local registration, insurance and any required immigration-related payments. Check which costs apply to your circumstances and which are already included in a university estimate."] },
      { heading: "Check proof-of-funds rules separately", paragraphs: ["An immigration authority may require evidence of funds using its own rules and calculation period. This is not necessarily the same as the amount you personally expect to spend each month.", "Always use the current official immigration guidance for the relevant country and application route. Do not rely on an old blog post or another applicant's experience as a substitute."] },
      { heading: "Plan for exchange rates and timing", paragraphs: ["If your income or savings are held in a different currency from the one in which you will pay fees and expenses, allow for exchange-rate movements and transfer costs. A budget that works only at one favourable exchange rate is fragile.", "Map out when deposits, tuition instalments and living expenses are due. Having the total amount eventually is not the same as having the money available when each payment falls due."] },
      { heading: "Keep a contingency reserve", paragraphs: ["Build a reserve for delays, unexpected travel, health-related expenses and changes in accommodation. Avoid making a study decision based solely on optimistic assumptions about part-time work; the availability and legal conditions of work differ by country and residence status."] }
    ],
    sources: [{ label: "European Commission — Study in Europe", url: "https://education.ec.europa.eu/study-in-europe" }, { label: "Your university's official tuition and cost pages", url: "https://education.ec.europa.eu/study-in-europe" }]
  },
  {
    slug: "choosing-a-study-destination",
    category: "Study destinations",
    title: "Choosing a European study destination: questions worth asking",
    excerpt: "Compare countries by programme fit, total cost, language, work rules and the practical realities of living there.",
    readTime: "6 min read", updatedAt: "Editorial guide · country rules must be checked individually", status: "evergreen",
    sections: [
      { heading: "Begin with the programme, not the country", paragraphs: ["Identify the subject, degree level and learning environment you need. A destination may be attractive, but the available programme must fit your academic background and professional plans.", "Compare the curriculum, language of instruction, admission requirements, recognition and progression options rather than relying on country reputation alone."] },
      { heading: "Compare the full financial picture", paragraphs: ["Look at tuition and living costs together. Accommodation availability, deposits, transport and health insurance can materially change the affordability of a destination.", "Check whether the university publishes a realistic student budget and whether that budget reflects your accommodation needs and lifestyle."] },
      { heading: "Understand language and daily life", paragraphs: ["An English-taught programme does not mean that every part of daily life, work or professional registration will operate in English. Consider the language used in housing, public services, internships and the profession you may want to enter.", "Ask what language level is realistically needed for your longer-term plans and how you will learn it."] },
      { heading: "Research immigration and work conditions", paragraphs: ["Student residence conditions, permitted work, family reunification and post-study options differ by country and can change. Read the current rules published by the responsible immigration authority.", "Do not choose a destination on the assumption that a student permit automatically leads to permanent residence or a particular job route."] },
      { heading: "Make a comparison you can defend", paragraphs: ["Create a shortlist and compare programme fit, total annual cost, funding, language, accommodation, application timing and official residence conditions. Give each factor a weight based on your own priorities.", "The best destination is the one that fits your academic purpose and financial reality—not necessarily the one that is most popular online."] }
    ],
    sources: [{ label: "European Commission — Study in Europe", url: "https://education.ec.europa.eu/study-in-europe" }]
  }
];
export function getArticle(slug: string) { return articles.find((article) => article.slug === slug); }
