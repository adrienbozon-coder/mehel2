import type { SupportedLang } from './adrienProfile';

export interface UiStrings {
  nav: {
    assistant: string;
    experience: string;
    skills: string;
    contact: string;
    cta: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    startVoice: string;
    stopVoice: string;
    viewCv: string;
    downloadCv: string;
  };
  kpis: Array<{
    value: string;
    label: string;
    detail: string;
  }>;
  studio: {
    title: string;
    subtitle: string;
    voiceLabel: string;
    statusIdle: string;
    statusConnecting: string;
    statusListening: string;
    statusSpeaking: string;
    startCall: string;
    endCall: string;
    mute: string;
    unmute: string;
    placeholder: string;
    send: string;
    emptyTranscript: string;
    youLabel: string;
    mehelLabel: string;
    suggestionsLabel: string;
    suggestions: string[];
  };
  sections: {
    experienceTitle: string;
    experienceSubtitle: string;
    educationTitle: string;
    videoLinkLabel: string;
    skillsTitle: string;
    skillsSubtitle: string;
    techSkillsLabel: string;
    softSkillsLabel: string;
    adrienLangsLabel: string;
    passionsLabel: string;
    contactTitle: string;
    contactSubtitle: string;
    emailLabel: string;
    phoneLabel: string;
    cvModalTitle: string;
    closeLabel: string;
  };
}

export const UI_TRANSLATIONS: Record<SupportedLang, UiStrings> = {
  fr: {
    nav: {
      assistant: 'Assistant',
      experience: 'Parcours',
      skills: 'Compétences',
      contact: 'Contact',
      cta: 'Parler à Mehel',
    },
    hero: {
      kicker: 'Adrien Bozon · Marketing 360° & Business Development',
      title: 'Mehel, l’assistant personnel d’Adrien pour échanger de vive voix.',
      subtitle:
        'Posez vos questions en direct à Mehel sur le parcours d’Adrien, ses résultats en prospection CRM et sa recherche d’alternance de 24 mois à l’ESCE. Il vous répond couramment en français, anglais, espagnol, portugais et coréen.',
      startVoice: 'Lancer la conversation vocale',
      stopVoice: 'Terminer l’appel vocal',
      viewCv: 'Consulter le CV',
      downloadCv: 'Télécharger le PDF',
    },
    kpis: [
      { value: '24 mois', label: 'Alternance recherchée', detail: 'Sept. 2025 · 3 sem. / 1 sem.' },
      { value: '20–40', label: 'Leads B2B / semaine', detail: 'Prospection Distri2B · Salesforce' },
      { value: '+150', label: 'Fiches CRM structurées', detail: 'Déploiement Pipedrive · Bemojoo' },
      { value: '5 langues', label: 'Voix de Mehel', detail: 'FR · EN · ES · PT · KO' },
    ],
    studio: {
      title: 'Conversation en direct avec Mehel',
      subtitle: 'Voix masculine professionnelle · Français, English, Español, Português, 한국어',
      voiceLabel: 'Voix',
      statusIdle: 'Prêt pour l’échange vocal ou écrit',
      statusConnecting: 'Connexion audio en cours...',
      statusListening: 'En ligne · À votre écoute',
      statusSpeaking: 'En ligne · Mehel vous répond',
      startCall: 'Démarrer l’appel',
      endCall: 'Raccrocher',
      mute: 'Couper le micro',
      unmute: 'Réactiver le micro',
      placeholder: 'Écrire une question à Mehel...',
      send: 'Envoyer',
      emptyTranscript:
        'Démarrez un appel vocal en un clic ou posez une question ci-dessous pour découvrir le profil d’Adrien.',
      youLabel: 'Vous',
      mehelLabel: 'Mehel',
      suggestionsLabel: 'Questions fréquentes',
      suggestions: [
        'Présente-moi le profil d’Adrien en 30 secondes.',
        'Quels résultats a-t-il obtenus chez Distri2B et Bemojoo ?',
        'Quel est son rythme d’alternance à l’ESCE ?',
      ],
    },
    sections: {
      experienceTitle: 'Expérience professionnelle & Formation',
      experienceSubtitle:
        'Un parcours orienté terrain, acquisition B2B/B2C et structuration CRM dans des environnements exigeants.',
      educationTitle: 'Formation académique',
      videoLinkLabel: 'Voir la vidéo produit Bemojoo',
      skillsTitle: 'Compétences, Langues & Centres d’intérêt',
      skillsSubtitle:
        'Des savoir-faire opérationnels complétés par une culture digitale, automobile et audio.',
      techSkillsLabel: 'Outils & Compétences Techniques',
      softSkillsLabel: 'Qualités relationnelles',
      adrienLangsLabel: 'Langues parlées par Adrien',
      passionsLabel: 'Centres d’intérêt',
      contactTitle: 'Contacter Adrien Bozon',
      contactSubtitle:
        'Disponible pour un entretien concernant une alternance de 24 mois à partir de septembre 2025.',
      emailLabel: 'E-mail professionnel',
      phoneLabel: 'Téléphone',
      cvModalTitle: 'Curriculum Vitae — Adrien Bozon',
      closeLabel: 'Fermer',
    },
  },
  en: {
    nav: {
      assistant: 'Assistant',
      experience: 'Experience',
      skills: 'Skills',
      contact: 'Contact',
      cta: 'Talk to Mehel',
    },
    hero: {
      kicker: 'Adrien Bozon · 360° Marketing & Business Development',
      title: 'Mehel, Adrien’s personal voice assistant for live executive briefings.',
      subtitle:
        'Speak directly with Mehel about Adrien’s field experience, CRM acquisition metrics, and 24-month ESCE apprenticeship search. Mehel responds fluently in English, French, Spanish, Portuguese, and Korean.',
      startVoice: 'Start voice conversation',
      stopVoice: 'End voice session',
      viewCv: 'View PDF Resume',
      downloadCv: 'Download PDF',
    },
    kpis: [
      { value: '24 mo', label: 'Apprenticeship target', detail: 'Sept. 2025 · 3 wks / 1 wk' },
      { value: '20–40', label: 'B2B leads / week', detail: 'Distri2B Outreach · Salesforce' },
      { value: '+150', label: 'CRM records structured', detail: 'Pipedrive Setup · Bemojoo' },
      { value: '5 langs', label: 'Mehel fluency', detail: 'EN · FR · ES · PT · KO' },
    ],
    studio: {
      title: 'Live conversation with Mehel',
      subtitle: 'Professional male voice · English, Français, Español, Português, 한국어',
      voiceLabel: 'Voice',
      statusIdle: 'Ready for voice or text briefing',
      statusConnecting: 'Connecting live audio...',
      statusListening: 'Live · Listening to you',
      statusSpeaking: 'Live · Mehel is speaking',
      startCall: 'Start voice call',
      endCall: 'End call',
      mute: 'Mute mic',
      unmute: 'Unmute mic',
      placeholder: 'Type a question for Mehel...',
      send: 'Send',
      emptyTranscript:
        'Start a live voice call or type a question below to explore Adrien’s background and fit.',
      youLabel: 'You',
      mehelLabel: 'Mehel',
      suggestionsLabel: 'Suggested prompts',
      suggestions: [
        'Give me a 30-second briefing on Adrien Bozon.',
        'What impact did he have at Distri2B and Bemojoo?',
        'What is his ESCE apprenticeship schedule?',
      ],
    },
    sections: {
      experienceTitle: 'Professional Experience & Education',
      experienceSubtitle:
        'Hands-on track record across B2B/B2C prospection, CRM deployment, and high-volume client advisory.',
      educationTitle: 'Academic Background',
      videoLinkLabel: 'Watch Bemojoo product video',
      skillsTitle: 'Skills, Languages & Interests',
      skillsSubtitle:
        'Operational commercial tooling paired with digital fluency, classic automotive maintenance, and vintage audio.',
      techSkillsLabel: 'Technical & CRM Stack',
      softSkillsLabel: 'Core Soft Skills',
      adrienLangsLabel: 'Adrien’s Spoken Languages',
      passionsLabel: 'Personal Interests',
      contactTitle: 'Contact Adrien Bozon',
      contactSubtitle:
        'Available for interviews regarding a 24-month Marketing & Business Development apprenticeship starting September 2025.',
      emailLabel: 'Direct Email',
      phoneLabel: 'Phone',
      cvModalTitle: 'Resume — Adrien Bozon',
      closeLabel: 'Close',
    },
  },
  es: {
    nav: {
      assistant: 'Asistente',
      experience: 'Trayectoria',
      skills: 'Competencias',
      contact: 'Contacto',
      cta: 'Hablar con Mehel',
    },
    hero: {
      kicker: 'Adrien Bozon · Marketing 360° y Desarrollo de Negocio',
      title: 'Mehel, el asistente personal de Adrien para conversar en directo.',
      subtitle:
        'Converse por voz con Mehel sobre la experiencia comercial de Adrien, su dominio de CRM y su búsqueda de alternancia de 24 meses en ESCE. Habla con fluidez español, francés, inglés, portugués y coreano.',
      startVoice: 'Iniciar conversación de voz',
      stopVoice: 'Finalizar llamada',
      viewCv: 'Ver CV en PDF',
      downloadCv: 'Descargar PDF',
    },
    kpis: [
      { value: '24 meses', label: 'Alternancia buscada', detail: 'Sept. 2025 · 3 sem. / 1 sem.' },
      { value: '20–40', label: 'Leads B2B / semana', detail: 'Prospección Distri2B · Salesforce' },
      { value: '+150', label: 'Fichas CRM creadas', detail: 'Implementación Pipedrive · Bemojoo' },
      { value: '5 idiomas', label: 'Fluidez de Mehel', detail: 'ES · FR · EN · PT · KO' },
    ],
    studio: {
      title: 'Conversación en directo con Mehel',
      subtitle: 'Voz masculina profesional · Español, Français, English, Português, 한국어',
      voiceLabel: 'Voz',
      statusIdle: 'Listo para llamada de voz o mensaje',
      statusConnecting: 'Conectando audio en directo...',
      statusListening: 'En directo · Escuchando',
      statusSpeaking: 'En directo · Mehel está hablando',
      startCall: 'Iniciar llamada',
      endCall: 'Colgar',
      mute: 'Silenciar micro',
      unmute: 'Activar micro',
      placeholder: 'Escribe una pregunta para Mehel...',
      send: 'Enviar',
      emptyTranscript:
        'Inicia una llamada de voz o escribe una pregunta para conocer el perfil de Adrien.',
      youLabel: 'Usted',
      mehelLabel: 'Mehel',
      suggestionsLabel: 'Preguntas sugeridas',
      suggestions: [
        'Preséntame el perfil de Adrien en 30 segundos.',
        '¿Qué resultados logró en Distri2B y Bemojoo?',
        '¿Cuál es su ritmo de alternancia en ESCE?',
      ],
    },
    sections: {
      experienceTitle: 'Experiencia profesional y Formación',
      experienceSubtitle:
        'Trayectoria práctica en prospección B2B/B2C, implementación de CRM y asesoramiento al cliente.',
      educationTitle: 'Formación académica',
      videoLinkLabel: 'Ver vídeo promocional de Bemojoo',
      skillsTitle: 'Competencias, Idiomas e Intereses',
      skillsSubtitle:
        'Herramientas comerciales operativas combinadas con cultura digital, automoción clásica y audio Hi-Fi.',
      techSkillsLabel: 'Herramientas y Competencias Técnicas',
      softSkillsLabel: 'Habilidades interpersonales',
      adrienLangsLabel: 'Idiomas de Adrien',
      passionsLabel: 'Intereses personales',
      contactTitle: 'Contactar con Adrien Bozon',
      contactSubtitle:
        'Disponible para entrevistas sobre una alternancia de 24 meses a partir de septiembre de 2025.',
      emailLabel: 'Correo electrónico',
      phoneLabel: 'Teléfono',
      cvModalTitle: 'Currículum Vitae — Adrien Bozon',
      closeLabel: 'Cerrar',
    },
  },
  pt: {
    nav: {
      assistant: 'Assistente',
      experience: 'Percurso',
      skills: 'Competências',
      contact: 'Contato',
      cta: 'Falar com Mehel',
    },
    hero: {
      kicker: 'Adrien Bozon · Marketing 360° & Desenvolvimento de Negócios',
      title: 'Mehel, o assistente pessoal de Adrien para conversas em tempo real.',
      subtitle:
        'Converse por voz com Mehel sobre a experiência prática de Adrien, resultados em CRM e busca por alternância de 24 meses na ESCE. Mehel fala fluentemente português, francês, inglês, espanhol e coreano.',
      startVoice: 'Iniciar conversa por voz',
      stopVoice: 'Encerrar chamada',
      viewCv: 'Visualizar CV em PDF',
      downloadCv: 'Baixar PDF',
    },
    kpis: [
      { value: '24 meses', label: 'Alternância desejada', detail: 'Set. 2025 · 3 sem. / 1 sem.' },
      { value: '20–40', label: 'Leads B2B / semana', detail: 'Prospecção Distri2B · Salesforce' },
      { value: '+150', label: 'Registos CRM criados', detail: 'Pipedrive · Bemojoo' },
      { value: '5 idiomas', label: 'Fluência de Mehel', detail: 'PT · FR · EN · ES · KO' },
    ],
    studio: {
      title: 'Conversa em tempo real com Mehel',
      subtitle: 'Voz masculina profissional · Português, Français, English, Español, 한국어',
      voiceLabel: 'Voz',
      statusIdle: 'Pronto para chamada de voz ou texto',
      statusConnecting: 'Conectando áudio ao vivo...',
      statusListening: 'Ao vivo · Ouvindo você',
      statusSpeaking: 'Ao vivo · Mehel está falando',
      startCall: 'Iniciar chamada',
      endCall: 'Encerrar',
      mute: 'Silenciar microfone',
      unmute: 'Ativar microfone',
      placeholder: 'Escreva uma pergunta para Mehel...',
      send: 'Enviar',
      emptyTranscript:
        'Inicie uma chamada de voz ou escreva uma pergunta para conhecer o perfil de Adrien.',
      youLabel: 'Você',
      mehelLabel: 'Mehel',
      suggestionsLabel: 'Perguntas sugeridas',
      suggestions: [
        'Apresente o perfil do Adrien em 30 segundos.',
        'Quais resultados ele obteve na Distri2B e Bemojoo?',
        'Como funciona o ritmo de alternância dele na ESCE?',
      ],
    },
    sections: {
      experienceTitle: 'Experiência Profissional & Formação',
      experienceSubtitle:
        'Trajetória prática em prospecção B2B/B2C, implementação de CRM e atendimento consultivo.',
      educationTitle: 'Formação Acadêmica',
      videoLinkLabel: 'Assistir ao vídeo da Bemojoo',
      skillsTitle: 'Competências, Idiomas & Interesses',
      skillsSubtitle:
        'Domínio operacional de ferramentas comerciais aliado à cultura digital, automóveis clássicos e áudio Hi-Fi.',
      techSkillsLabel: 'Ferramentas & Competências Técnicas',
      softSkillsLabel: 'Competências Comportamentais',
      adrienLangsLabel: 'Idiomas de Adrien',
      passionsLabel: 'Interesses Pessoais',
      contactTitle: 'Contatar Adrien Bozon',
      contactSubtitle:
        'Disponível para entrevistas sobre uma vaga de alternância de 24 meses a partir de setembro de 2025.',
      emailLabel: 'E-mail direto',
      phoneLabel: 'Telefone',
      cvModalTitle: 'Currículo — Adrien Bozon',
      closeLabel: 'Fechar',
    },
  },
  ko: {
    nav: {
      assistant: '어시스턴트',
      experience: '경력',
      skills: '역량',
      contact: '연락처',
      cta: 'Mehel과 대화하기',
    },
    hero: {
      kicker: 'Adrien Bozon · 360° 마케팅 & 비즈니스 개발',
      title: '아드리앙 보종(Adrien Bozon)의 개인 보이스 어시스턴트, Mehel입니다.',
      subtitle:
        '아드리앙의 실무 영업·CRM 성과와 ESCE 24개월 산학협력(Alternance) 지원 정보를 Mehel에게 실시간 음성으로 질문해 보세요. Mehel은 한국어, 영어, 프랑스어, 스페인어, 포르투갈어를 유창하게 구사합니다.',
      startVoice: '실시간 음성 대화 시작',
      stopVoice: '음성 통화 종료',
      viewCv: 'PDF 이력서 보기',
      downloadCv: 'PDF 다운로드',
    },
    kpis: [
      { value: '24개월', label: '희망 산학협력', detail: '2025년 9월 · 기업 3주 / 학교 1주' },
      { value: '20–40', label: '주간 B2B 리드 발굴', detail: 'Distri2B 아웃바운드 · Salesforce' },
      { value: '+150', label: 'CRM 고객 데이터 구축', detail: 'Pipedrive 도입 · Bemojoo' },
      { value: '5개 국어', label: 'Mehel 지원 언어', detail: 'KO · FR · EN · ES · PT' },
    ],
    studio: {
      title: 'Mehel 실시간 음성 브리핑',
      subtitle: '전문 남성 보이스 · 한국어, English, Français, Español, Português',
      voiceLabel: '음성',
      statusIdle: '음성 통화 또는 텍스트 질문 대기 중',
      statusConnecting: '실시간 오디오 연결 중...',
      statusListening: '연결됨 · 말씀하시면 듣고 있습니다',
      statusSpeaking: '연결됨 · Mehel이 답변 중입니다',
      startCall: '음성 통화 시작',
      endCall: '통화 종료',
      mute: '마이크 음소거',
      unmute: '마이크 켜기',
      placeholder: 'Mehel에게 질문을 입력하세요...',
      send: '전송',
      emptyTranscript:
        '음성 통화를 시작하거나 아래에 질문을 입력해 아드리앙의 경력과 강점을 확인하세요.',
      youLabel: '방문자',
      mehelLabel: 'Mehel',
      suggestionsLabel: '추천 질문',
      suggestions: [
        '아드리앙 보종의 프로필을 30초로 요약해 주세요.',
        'Distri2B와 Bemojoo에서 어떤 성과를 거두었나요?',
        'ESCE 산학협력(Alternance) 일정이 어떻게 되나요?',
      ],
    },
    sections: {
      experienceTitle: '경력 및 학력 사항',
      experienceSubtitle:
        'B2B/B2C 현장 영업, CRM 시스템 구축, 고객 응대 전반에 걸친 실전 경험을 보유하고 있습니다.',
      educationTitle: '학력',
      videoLinkLabel: 'Bemojoo 제품 소개 영상 보기',
      skillsTitle: '핵심 역량, 언어 및 관심 분야',
      skillsSubtitle:
        '실무 세일즈·마케팅 툴 활용 능력과 디지털 기술, 클래식카 정비, 빈티지 오디오에 대한 깊은 열정을 갖추고 있습니다.',
      techSkillsLabel: '기술 및 CRM 스택',
      softSkillsLabel: '소프트 스킬',
      adrienLangsLabel: '아드리앙 구사 언어',
      passionsLabel: '관심 분야',
      contactTitle: 'Adrien Bozon 연락처',
      contactSubtitle:
        '2025년 9월 시작 24개월 마케팅 및 비즈니스 개발 산학협력 포지션 인터뷰가 가능합니다.',
      emailLabel: '이메일',
      phoneLabel: '전화번호',
      cvModalTitle: '이력서 — Adrien Bozon',
      closeLabel: '닫기',
    },
  },
};
