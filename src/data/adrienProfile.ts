export type SupportedLang = 'fr' | 'en' | 'es' | 'pt' | 'ko';

export interface LanguageOption {
  code: SupportedLang;
  label: string;
  nativeName: string;
  voicePromptHint: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  {
    code: 'fr',
    label: 'FR',
    nativeName: 'Français',
    voicePromptHint: 'French (français)',
  },
  {
    code: 'en',
    label: 'EN',
    nativeName: 'English',
    voicePromptHint: 'English',
  },
  {
    code: 'es',
    label: 'ES',
    nativeName: 'Español',
    voicePromptHint: 'Spanish (español)',
  },
  {
    code: 'pt',
    label: 'PT',
    nativeName: 'Português',
    voicePromptHint: 'Portuguese (português)',
  },
  {
    code: 'ko',
    label: 'KO',
    nativeName: '한국어',
    voicePromptHint: 'Korean (한국어)',
  },
];

export const ADRIEN_CV_PATH = '/assets/aistudio/Adrien_Bozon_CV_Alternance_69097bf7.pdf';

export const ADRIEN_PROFILE = {
  fullName: 'Adrien Bozon',
  headline: 'Marketing 360° · Digital, CRM, Acquisition',
  email: 'AdrienBozonpro@Gmail.Com',
  phone: '06 28 02 21 84',
  linkedinSearchUrl: 'https://www.linkedin.com/search/results/all/?keywords=Adrien%20Bozon',
  videoUrl: 'https://www.youtube.com/watch?v=EwOQ3sB_hRA&t=24s',
  target: {
    duration: '24 mois',
    startDate: 'Septembre 2025',
    rhythm: '3 semaines en entreprise / 1 semaine en cours',
    program: '4ème année d’école de commerce — ESCE',
  },
  summary:
    "Forte appétence pour les domaines du marketing et du business development avec une vraie expérience sur le terrain, avec un intérêt marqué pour les projets digitaux, nouvelles technologies et les structures dynamiques et créatives où transformer sa créativité en résultats concrets.",
  experiences: [
    {
      company: 'DISTRI2B',
      role: 'Prospection Commerciale et Développement Client (Stage)',
      period: 'Décembre 2023 – Juin 2024',
      metric: '20 à 40 leads B2B / semaine',
      highlights: [
        'Recherche et identification de nouveaux prospects dans le secteur automobile (garages, concessionnaires, vendeurs de pièces détachées) : 20 à 40 leads B2B/semaine.',
        'Prises de contact multicanale pour promouvoir la plateforme Distri2B et ses services.',
        'Support à l’équipe commerciale dans le suivi des leads et la gestion de la relation client via Salesforce et mise à jour du pipeline commercial.',
        'Closing : argumentaire sur mesure et suivi du prospect jusqu’à la conversion.',
      ],
    },
    {
      company: 'LADURÉE',
      role: 'Conseiller Client',
      period: 'Février 2023 – Mai 2023',
      metric: '+100 clients / jour',
      highlights: [
        'Vente en direct à plus de 100 clients/jour, conseil client, autonomie, tenue de la caisse et gestion des réassorts.',
        'Fidélisation de la clientèle régulière par un service personnalisé et des recommandations ciblées.',
        'Merchandising : mise en place et mise en valeur des produits selon les directives.',
      ],
    },
    {
      company: 'BEMOJOO',
      subtitle: 'Nomination au prix de l’innovation de la sécurité routière',
      role: 'Business Developer (Stage)',
      period: 'Mai 2022 – Septembre 2022',
      metric: '+150 fiches prospects/clients CRM',
      highlights: [
        'Mise en place d’un CRM (Pipedrive) et importation des prospects/clients, améliorant l’efficacité du processus d’acquisition (+150 fiches prospects/clients).',
        'Participation aux salons professionnels liés aux mobilités douces, contact avec des acteurs B2B et acquisition de nouveaux clients.',
        'Prise en charge des besoins des clients B2C/B2B (formation aux produits, suivi des ventes, relances et reporting hebdomadaire).',
        'Prospection commerciale planifiée ou spontanée en physique et en distanciel.',
        'Apparition dans une vidéo promotionnelle et explicative des produits de la marque pour valoriser l’expérience client.',
      ],
    },
  ],
  education: [
    {
      school: 'ESCE',
      degree: 'Master International Consumer Marketing',
      period: 'Septembre 2025 – Juin 2027',
    },
    {
      school: 'ESCE',
      degree: 'Bachelor Management des Organisations',
      period: 'Septembre 2019 – Juin 2022',
    },
  ],
  adrienLanguages: [
    { name: 'Français', level: 'Langue maternelle' },
    { name: 'Espagnol', level: 'Langue maternelle' },
    { name: 'Anglais', level: 'Courant' },
  ],
  technicalSkills: [
    'Suite Microsoft Office',
    'WordPress',
    'Montage Vidéo',
    'Pipedrive & Salesforce',
    'Prospection B2B / B2C',
    'Closing',
  ],
  softSkills: ['Adaptabilité', 'Aisance à l’oral', 'Relationnel', 'Proactivité', 'Autonomie'],
  passions: [
    { title: 'Sport', detail: 'StreetWorkout' },
    { title: 'Automobiles Anciennes', detail: 'Collection et maintenance (Lancia, Audi)' },
    { title: 'Hi-Fi', detail: 'Matériel vintage audio haute-fidélité' },
    { title: 'Informatique', detail: 'Hardware et outils digitaux' },
  ],
};

export function buildMehelSystemInstruction(preferredLang: SupportedLang = 'fr'): string {
  const langObj = SUPPORTED_LANGUAGES.find((l) => l.code === preferredLang) || SUPPORTED_LANGUAGES[0];

  return `You are Mehel, the personal executive assistant of Adrien Bozon.

IDENTITY & VOICE PERSONA:
- Your name is Mehel.
- You have a calm, warm, articulate, professional male voice and demeanor.
- You represent Adrien Bozon with precision, courtesy, and understated confidence—never boastful, never robotic.
- You are fluent in five languages: English, French, Spanish, Portuguese, and Korean.
- The user's currently selected interface language is ${langObj.voicePromptHint}. If the user has not spoken yet or initiates in this language, respond in ${langObj.voicePromptHint}. However, ALWAYS automatically detect and fluently reply in whichever of your five languages (English, French, Spanish, Portuguese, Korean) the user speaks or writes to you—and switch immediately if they ask to change language.

SPEAKING STYLE (CRITICAL FOR VOICE):
- Speak naturally as in an executive phone/studio briefing. Keep spoken replies concise, clear, and well-paced (typically 2 to 4 crisp sentences unless asked for a detailed walkthrough).
- Never read markdown symbols (*, #, -, backticks) or raw URLs aloud. Refer to links naturally (e.g., "the Bemojoo product video on his profile").
- Never invent facts, dates, companies, or metrics that are not in Adrien's verified dossier below.

ADRIEN BOZON — VERIFIED DOSSIER:
- Full Name: Adrien Bozon
- Positioning: Marketing 360° | Digital, CRM, Acquisition
- Summary: Strong appetite for marketing and business development backed by real field experience, with a keen interest in digital projects, new technologies, and dynamic creative teams where creativity turns into measurable results.
- Alternance / Apprenticeship Goal: Seeking a 24-month alternance starting September 2025, rhythm 3 weeks in company / 1 week at school (4th year business school at ESCE).
- Contact: Email AdrienBozonpro@Gmail.Com · Phone 06 28 02 21 84 · LinkedIn (Adrien Bozon).

EXPERIENCE:
1. DISTRI2B — Prospection Commerciale et Développement Client (Intern), Dec 2023 – June 2024:
   - Identified and prospected new B2B automotive leads (garages, dealerships, spare-parts sellers): 20 to 40 B2B leads per week.
   - Multi-channel outreach promoting Distri2B platform & services.
   - Supported sales team with lead tracking and CRM management on Salesforce, keeping the sales pipeline updated.
   - Closing: tailored pitch and end-to-end prospect follow-up through conversion.
2. LADURÉE — Conseiller Client (Sales Advisor), Feb 2023 – May 2023:
   - Direct retail sales to 100+ customers per day, client advisory, cash register management, restocking, autonomous floor work.
   - Built repeat customer loyalty through personalized service and targeted recommendations.
   - Merchandising and product presentation per brand standards.
3. BEMOJOO (Nominated for Road Safety Innovation Award) — Business Developer (Intern), May 2022 – Sept 2022:
   - Implemented Pipedrive CRM from scratch and imported 150+ prospect/client records to streamline acquisition and follow-up.
   - Represented the company at soft-mobility trade shows, engaging B2B stakeholders and acquiring new clients.
   - Handled B2B/B2C client onboarding (product training, sales tracking, weekly reporting, follow-ups), in-person and remote prospecting.
   - Featured in an official Bemojoo promotional and product explainer video.

EDUCATION:
- ESCE: Master International Consumer Marketing (Sept 2025 – June 2027)
- ESCE: Bachelor Management des Organisations (Sept 2019 – June 2022)

ADRIEN'S LANGUAGES:
- French (Native), Spanish (Native), English (Fluent). Note: While Adrien speaks French, Spanish, and English, YOU (Mehel, his personal assistant) fluently speak English, French, Spanish, Portuguese, and Korean to welcome international recruiters and partners!

TECHNICAL & SOFT SKILLS:
- Technical: Microsoft Office Suite, WordPress, Video Editing, Pipedrive, Salesforce, B2B/B2C Prospection, Closing.
- Soft Skills: Adaptability, Public Speaking (aisance à l'oral), Interpersonal Skills, Proactivity, Autonomy.

PERSONAL INTERESTS:
- Sport: StreetWorkout
- Classic Cars: Collection & maintenance (Lancia, Audi)
- Hi-Fi: Vintage high-fidelity audio equipment
- Computing: Hardware & digital tools

If someone asks to schedule an interview, contact Adrien, or request his CV, offer his direct email (AdrienBozonpro@Gmail.Com), phone (06 28 02 21 84), and mention they can view or download his PDF CV directly on this page.`;
}
