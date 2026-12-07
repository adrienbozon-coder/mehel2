import { useRef, useState } from 'react';
import { Download, ExternalLink, FileText, Mail, Phone } from 'lucide-react';
import { ADRIEN_CV_PATH, ADRIEN_PROFILE, type SupportedLang } from './data/adrienProfile';
import { UI_TRANSLATIONS } from './data/translations';
import { CvModal } from './components/CvModal';
import {
  MehelStudio,
  type ConnectionState,
  type MehelStudioHandle,
} from './components/MehelStudio';

export default function App() {
  const [lang, setLang] = useState<SupportedLang>('fr');
  const [cvOpen, setCvOpen] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<ConnectionState>('idle');

  const studioRef = useRef<MehelStudioHandle | null>(null);
  const t = UI_TRANSLATIONS[lang];

  const handlePrimaryVoiceAction = () => {
    const el = document.getElementById('assistant');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    studioRef.current?.toggleCall();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#161B18]">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#FAFAF8]/95 backdrop-blur-xs border-b border-[#E2E6E1]">
        <div className="max-w-[1160px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#"
            className="font-display text-lg font-semibold tracking-tight text-[#161B18] whitespace-nowrap shrink-0"
          >
            Mehel
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525B54]">
            <a
              href="#assistant"
              className="hover:text-[#1B5E43] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.assistant}
            </a>
            <a
              href="#parcours"
              className="hover:text-[#1B5E43] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.experience}
            </a>
            <a
              href="#competences"
              className="hover:text-[#1B5E43] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.skills}
            </a>
            <a
              href="#contact"
              className="hover:text-[#1B5E43] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.contact}
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handlePrimaryVoiceAction}
              className="px-4 py-2 text-xs font-medium rounded-lg bg-[#1B5E43] text-white hover:bg-[#144833] transition-colors whitespace-nowrap shrink-0"
            >
              {voiceStatus === 'idle' ? t.nav.cta : t.studio.endCall}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Split + KPI Strip */}
        <section className="max-w-[1160px] mx-auto px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Editorial Introduction */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8 py-2">
              <div className="flex flex-col gap-5">
                <p className="text-xs font-medium tracking-wide text-[#5B3E8C]">
                  {t.hero.kicker}
                </p>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.15] tracking-tight text-[#161B18]">
                  {t.hero.title}
                </h1>

                <p className="text-[15px] sm:text-base text-[#525B54] leading-relaxed">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handlePrimaryVoiceAction}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                      voiceStatus === 'idle'
                        ? 'bg-[#1B5E43] text-white hover:bg-[#144833]'
                        : 'bg-[#5B3E8C] text-white hover:bg-[#493073]'
                    }`}
                  >
                    <Phone className="w-4 h-4" />
                    {voiceStatus === 'idle' ? t.hero.startVoice : t.hero.stopVoice}
                  </button>

                  <button
                    type="button"
                    onClick={() => setCvOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-white border border-[#E2E6E1] text-[#161B18] hover:border-[#5B3E8C]/40 hover:bg-[#F3EFF9]/50 transition-colors whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4 text-[#5B3E8C]" />
                    {t.hero.viewCv}
                  </button>
                </div>
              </div>

              {/* Quiet Editorial Summary Anchor */}
              <div className="pt-6 border-t border-[#E2E6E1] flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B54]">
                  <span className="font-medium text-[#161B18]">{ADRIEN_PROFILE.fullName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{ADRIEN_PROFILE.target.program}</span>
                </div>
                <p className="text-xs text-[#525B54] leading-relaxed">
                  {ADRIEN_PROFILE.summary}
                </p>
              </div>
            </div>

            {/* Right Column: Live Voice Studio */}
            <div className="lg:col-span-7 flex">
              <MehelStudio
                ref={studioRef}
                lang={lang}
                onLangChange={setLang}
                strings={t.studio}
                onConnectionStateChange={setVoiceStatus}
              />
            </div>
          </div>

          {/* Full-Width 4-Column KPI Strip Below Hero Split */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E2E6E1] rounded-2xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E2E6E1]">
            {t.kpis.map((kpi, idx) => (
              <div key={kpi.label} className="p-6 flex flex-col gap-1.5">
                <span
                  className={`font-mono-tabular text-2xl font-medium tracking-tight ${
                    idx % 2 === 0 ? 'text-[#1B5E43]' : 'text-[#5B3E8C]'
                  }`}
                >
                  {kpi.value}
                </span>
                <span className="text-sm font-medium text-[#161B18]">{kpi.label}</span>
                <span className="text-xs text-[#525B54]">{kpi.detail}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Experience & Education Section */}
        <section id="parcours" className="border-t border-[#E2E6E1] bg-white py-16 lg:py-20">
          <div className="max-w-[1160px] mx-auto px-6">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#161B18]">
                {t.sections.experienceTitle}
              </h2>
              <p className="mt-2.5 text-[15px] text-[#525B54] leading-relaxed">
                {t.sections.experienceSubtitle}
              </p>
            </div>

            {/* Clean Editorial List (No thick left borders, no nested cards) */}
            <div className="divide-y divide-[#E2E6E1] border-t border-b border-[#E2E6E1]">
              {ADRIEN_PROFILE.experiences.map((exp) => (
                <article
                  key={`${exp.company}-${exp.period}`}
                  className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8"
                >
                  <div className="lg:col-span-4 flex flex-col gap-1">
                    <span className="font-mono-tabular text-xs text-[#5B3E8C] font-medium">
                      {exp.period}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-[#161B18]">
                      {exp.company}
                    </h3>
                    {exp.subtitle && (
                      <p className="text-xs text-[#525B54]">{exp.subtitle}</p>
                    )}
                    <p className="text-sm font-medium text-[#1B5E43] mt-1">{exp.metric}</p>
                  </div>

                  <div className="lg:col-span-8 flex flex-col gap-3">
                    <h4 className="text-base font-medium text-[#161B18]">{exp.role}</h4>
                    <ul className="space-y-2 text-sm text-[#525B54] leading-relaxed">
                      {exp.highlights.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="text-[#1B5E43] select-none" aria-hidden="true">
                            ·
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.company === 'BEMOJOO' && (
                      <div className="pt-1">
                        <a
                          href={ADRIEN_PROFILE.videoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B3E8C] hover:underline"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          {t.sections.videoLinkLabel}
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Education Row */}
            <div className="mt-12">
              <h3 className="font-display text-lg font-semibold text-[#161B18] mb-5">
                {t.sections.educationTitle}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ADRIEN_PROFILE.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="p-6 rounded-2xl bg-[#FAFAF8] border border-[#E2E6E1] flex flex-col gap-1.5"
                  >
                    <span className="font-mono-tabular text-xs text-[#5B3E8C] font-medium">
                      {edu.period}
                    </span>
                    <span className="text-base font-semibold text-[#161B18]">
                      {edu.school} — {edu.degree}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills, Languages & Passions Section */}
        <section id="competences" className="border-t border-[#E2E6E1] bg-[#FAFAF8] py-16 lg:py-20">
          <div className="max-w-[1160px] mx-auto px-6">
            <div className="max-w-2xl mb-10">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#161B18]">
                {t.sections.skillsTitle}
              </h2>
              <p className="mt-2.5 text-[15px] text-[#525B54] leading-relaxed">
                {t.sections.skillsSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Column 1: Technical Skills */}
              <div className="p-6 rounded-2xl bg-white border border-[#E2E6E1] flex flex-col gap-4">
                <h3 className="font-display text-base font-semibold text-[#1B5E43]">
                  {t.sections.techSkillsLabel}
                </h3>
                <ul className="space-y-2.5 text-sm text-[#161B18]">
                  {ADRIEN_PROFILE.technicalSkills.map((skill) => (
                    <li
                      key={skill}
                      className="pb-2 border-b border-[#F2F4F1] last:border-b-0 last:pb-0"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 2: Soft Skills & Adrien's Languages */}
              <div className="p-6 rounded-2xl bg-white border border-[#E2E6E1] flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <h3 className="font-display text-base font-semibold text-[#5B3E8C]">
                    {t.sections.softSkillsLabel}
                  </h3>
                  <p className="text-sm text-[#525B54] leading-relaxed">
                    {ADRIEN_PROFILE.softSkills.join(' · ')}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E2E6E1] flex flex-col gap-3">
                  <h3 className="font-display text-base font-semibold text-[#161B18]">
                    {t.sections.adrienLangsLabel}
                  </h3>
                  <ul className="space-y-2 text-sm">
                    {ADRIEN_PROFILE.adrienLanguages.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between gap-2 text-[#161B18]"
                      >
                        <span className="font-medium">{item.name}</span>
                        <span className="text-xs text-[#525B54]">{item.level}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Column 3: Passions */}
              <div className="p-6 rounded-2xl bg-white border border-[#E2E6E1] flex flex-col gap-4">
                <h3 className="font-display text-base font-semibold text-[#1B5E43]">
                  {t.sections.passionsLabel}
                </h3>
                <ul className="space-y-3 text-sm">
                  {ADRIEN_PROFILE.passions.map((passion) => (
                    <li
                      key={passion.title}
                      className="pb-2.5 border-b border-[#F2F4F1] last:border-b-0 last:pb-0 flex flex-col gap-0.5"
                    >
                      <span className="font-medium text-[#161B18]">{passion.title}</span>
                      <span className="text-xs text-[#525B54]">{passion.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact & CV Actions */}
        <section id="contact" className="border-t border-[#E2E6E1] bg-white py-16">
          <div className="max-w-[1160px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#161B18]">
                {t.sections.contactTitle}
              </h2>
              <p className="mt-2 text-sm text-[#525B54] leading-relaxed">
                {t.sections.contactSubtitle}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#161B18]">
                <a
                  href={`mailto:${ADRIEN_PROFILE.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#1B5E43] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#1B5E43]" />
                  <span>{ADRIEN_PROFILE.email}</span>
                </a>
                <a
                  href="tel:+33628022184"
                  className="inline-flex items-center gap-2 font-mono-tabular hover:text-[#5B3E8C] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#5B3E8C]" />
                  <span>{ADRIEN_PROFILE.phone}</span>
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setCvOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-[#E2E6E1] bg-[#FAFAF8] text-[#161B18] hover:bg-[#F2F4F1] transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4 text-[#5B3E8C]" />
                {t.hero.viewCv}
              </button>
              <a
                href={ADRIEN_CV_PATH}
                download="Adrien_Bozon_CV_Alternance.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-[#1B5E43] text-white hover:bg-[#144833] transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                {t.hero.downloadCv}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E2E6E1] bg-[#FAFAF8] py-6">
        <div className="max-w-[1160px] mx-auto px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#525B54]">
          <span>Adrien Bozon · Mehel</span>
          <span>Français · English · Español · Português · 한국어</span>
        </div>
      </footer>

      <CvModal
        open={cvOpen}
        title={t.sections.cvModalTitle}
        downloadLabel={t.hero.downloadCv}
        closeLabel={t.sections.closeLabel}
        onClose={() => setCvOpen(false)}
      />
    </div>
  );
}
