import sdg04 from "@/assets/impact/sdg-04-quality-education.webp";
import sdg05 from "@/assets/impact/sdg-05-gender-equality.webp";
import sdg08 from "@/assets/impact/sdg-08-decent-work.webp";
import sdg09 from "@/assets/impact/sdg-09-industry-innovation.webp";
import sdg10 from "@/assets/impact/sdg-10-reduced-inequalities.webp";
import sdg16 from "@/assets/impact/sdg-16-peace-justice.webp";
import sdg17 from "@/assets/impact/sdg-17-partnerships.webp";

/** The Our Impact page's text, word for word as Veer supplied it (31 Dec 2026). */

export type ImpactGoal = {
  number: number;
  name: string;
  icon: string;
  summary: string;
  body: string[];
};

export const impactIntro = [
  "At FutureWise, we believe education should extend beyond the classroom. Our work is centred on equipping young people with the practical knowledge, confidence and opportunities to navigate life beyond school.",
  "From supporting the United Nations Sustainable Development Goals to encouraging conversations about the future of education, we aim to make a meaningful contribution to the communities we serve.",
];

export const sdgIntro = [
  "The United Nations Sustainable Development Goals (SDGs) provide a framework for addressing some of the world's most important challenges. At FutureWise, our mission aligns with several of these goals, particularly those relating to education, economic opportunity, equality and institutional development.",
  "While our primary contribution is to accessible and practical education, we recognise that preparing young people for adulthood can contribute to wider social and economic progress.",
];

/** What FutureWise contributes to now. */
export const primaryGoals: ImpactGoal[] = [
  {
    number: 4,
    name: "Quality Education",
    icon: sdg04,
    summary: "Accessible practical education and lifelong learning.",
    body: [
      "Quality education should prepare students not only for examinations, but also for the responsibilities and opportunities they will encounter throughout their lives.",
      "Through our Personal Finance and Independent Living resources, Industry Insights, Expert Q&As and curated directory, FutureWise aims to make practical knowledge more accessible to young people across Oman.",
    ],
  },
  {
    number: 8,
    name: "Decent Work and Economic Growth",
    icon: sdg08,
    summary: "Career exploration, professional exposure and employment readiness.",
    body: [
      "Understanding the world of work is an important part of preparing for adulthood.",
      "FutureWise introduces students to different industries, professional pathways and employment opportunities through practical career guides and conversations with experienced professionals. We aim to help young people make more informed decisions about their future careers.",
    ],
  },
  {
    number: 9,
    name: "Industry, Innovation and Infrastructure",
    icon: sdg09,
    summary: "Digital education and innovative online learning resources.",
    body: [
      "Digital platforms can make educational opportunities more accessible, particularly when resources are available beyond traditional classroom settings.",
      "Through our online platform, FutureWise brings together practical educational materials, professional insights and locally relevant resources in one accessible space.",
    ],
  },
  {
    number: 10,
    name: "Reduced Inequalities",
    icon: sdg10,
    summary:
      "Accessible financial education and learning opportunities for young people from all backgrounds.",
    body: [
      "Practical financial knowledge and career guidance should not be limited by a student's background or circumstances.",
      "FutureWise provides its core educational resources free of charge and seeks to reach young people across Oman, regardless of whether they are Omani or expatriate. The introduction of our Arabic-language platform represents another step towards reducing language barriers to accessing practical education.",
    ],
  },
];

export const futureIntro =
  "Beyond our current areas of contribution, FutureWise recognises the importance of several additional Sustainable Development Goals. As the initiative develops, we intend to strengthen our contribution to the following:";

/** Goals FutureWise intends to work towards; keep these apart from primaryGoals. */
export const futureGoals: ImpactGoal[] = [
  {
    number: 5,
    name: "Gender Equality",
    icon: sdg05,
    summary:
      "Equal educational opportunities and greater visibility of female professionals and role models.",
    body: [
      "We aim to encourage equal access to practical education and increase the visibility of women working across different professional fields through our industry insights and expert interviews.",
    ],
  },
  {
    number: 16,
    name: "Peace, Justice and Strong Institutions",
    icon: sdg16,
    summary: "Civic literacy, informed decision-making and youth participation.",
    body: [
      "Understanding institutions, rights, responsibilities and the systems that shape everyday life is an important part of becoming an informed and responsible member of society. We aim to explore opportunities to incorporate these themes into our educational resources.",
    ],
  },
  {
    number: 17,
    name: "Partnerships for the Goals",
    icon: sdg17,
    summary:
      "Collaboration with schools, universities, professionals and institutions to expand educational opportunities.",
    body: [
      "Meaningful progress requires collaboration. FutureWise intends to develop partnerships with educational institutions, industry professionals and organisations to broaden its reach, strengthen its resources and create further opportunities for young people.",
    ],
  },
];

export const visionText = [
  "FutureWise's mission complements the wider aspirations of Oman Vision 2040, particularly its priorities concerning education, national capabilities, labour-market development and private-sector participation.",
  "By promoting practical financial knowledge, independent-living skills and professional awareness, we hope to contribute to the development of a more informed, capable and prepared generation of young people in Oman.",
  "We recognise that our contribution is one part of a much wider national effort. Nevertheless, we believe that accessible practical education can play a meaningful role in preparing young people for the opportunities and responsibilities ahead.",
];
