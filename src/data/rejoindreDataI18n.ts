import type { SupportedLang, ApplicationRole } from '../services/founderApplications';

export type JoinTrackId =
  | 'YONY_STAR'
  | 'NATION_MEMBER'
  | 'SPONSOR'
  | 'YONY_ANGELS'
  | 'CULTURE'
  | 'PROJECT';

export interface JoinExplanationCard {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  summary: string;
  points: string[];
  voiceScript: string;
}

export interface JoinTrackConfig {
  id: JoinTrackId;
  audioId: string;
  firestoreRole: ApplicationRole;
  imageUrl: string;
  tagPrefix?: string;
  showOrgField?: boolean;
  label: string;
  shortDesc: string;
  cta: string;
  overview: string;
  voiceScript: string;
  explanationCards: JoinExplanationCard[];
}

export interface JoinFlowLabels {
  backToTracks: string;
  prev: string;
  next: string;
  validate: string;
  submit: string;
  submitting: string;
  prevAria: string;
  nextAria: string;
  audio: {
    listen: string;
    pause: string;
    loadingAudio: string;
    mute: string;
    unmute: string;
    readText: string;
    close: string;
  };
  steps: {
    identity: {
      kicker: string;
      title: string;
      firstName: string;
      lastName: string;
      orgLabel: string;
      city: string;
      countrySearch: string;
      countryOther: string;
    };
    socials: {
      kicker: string;
      title: string;
      subtitle: string;
      instagram: string;
      linkedin: string;
      tiktok: string;
      facebook: string;
      youtube: string;
    };
    contact: {
      kicker: string;
      title: string;
      subtitle: string;
      email: string;
      whatsapp: string;
      bio: string;
      privacy: string;
    };
  };
  errors: {
    requiredName: string;
    requiredCountry: string;
    requiredCity: string;
    requiredSocial: string;
    requiredEmail: string;
    submitFailed: string;
  };
  done: {
    kicker: string;
    title: string;
    body: string;
    exploreVision: string;
    exploreAmazones: string;
    exploreTracks: string;
  };
}

export const JOIN_TRACK_IMAGES: Record<JoinTrackId, string> = {
  YONY_STAR: '/assets/images/rejoindre/yony_stars.jpg',
  NATION_MEMBER: '/assets/images/rejoindre/delegation.jpg',
  SPONSOR: '/assets/images/rejoindre/sponsors_v4.jpg',
  YONY_ANGELS: '/assets/images/rejoindre/yony_angels.jpg',
  CULTURE: '/assets/images/rejoindre/culture.jpg',
  PROJECT: '/assets/images/rejoindre/projets_v4.jpg',
};

const EXP_IMAGES = {
  role: '/assets/images/rejoindre/exp_role.jpg',
  benefits: '/assets/images/rejoindre/exp_benefits.jpg',
  how: '/assets/images/rejoindre/exp_how_v3.jpg',
  ysRole: '/assets/images/rejoindre/ys_role_v3.jpg',
  nmBenefits: '/assets/images/rejoindre/nm_benefits_v3.jpg',
  ysBenefits: '/assets/images/rejoindre/ys_benefits_v2.jpg',
  nmRole: '/assets/images/rejoindre/nm_role_v2.jpg',
  spRole: '/assets/images/rejoindre/sp_role_v2.jpg',
  spBenefits: '/assets/images/rejoindre/sp_benefits_v2.jpg',
  yaRole: '/assets/images/rejoindre/ya_role_v2.jpg',
  yaBenefits: '/assets/images/rejoindre/ya_benefits_v2.jpg',
  cuRole: '/assets/images/rejoindre/cu_role_v2.jpg',
  cuBenefits: '/assets/images/rejoindre/cu_benefits_v2.jpg',
  prRole: '/assets/images/rejoindre/pr_role_v2.jpg',
  prBenefits: '/assets/images/rejoindre/pr_benefits_v2.jpg',
  nmHow: '/assets/images/rejoindre/nm_how_v2.jpg',
  spHow: '/assets/images/rejoindre/sp_how_v2.jpg',
  yaHow: '/assets/images/rejoindre/ya_how_v2.jpg',
  cuHow: '/assets/images/rejoindre/cu_how_v2.jpg',
  prHow: '/assets/images/rejoindre/pr_how_v2.jpg',
  whyYonyStar: '/assets/images/vision/ch04_amazones.jpg',
  whyDelegation: '/assets/images/vision/ch06_delegations.jpg',
  whySponsor: '/assets/images/vision/ch10_voyage_egg_v3.jpg',
  whyAngels: '/assets/images/vision/ch12_tomorrow.jpg',
  whyCulture: '/assets/images/vision/ch07_yony_places_v2.jpg',
  whyProject: '/assets/images/vision/ch11_ecosystem.jpg',
};

export const JOIN_LABELS: Record<SupportedLang, JoinFlowLabels> = {
  fr: {
    backToTracks: 'Parcours',
    prev: 'Précédent',
    next: 'Suivant',
    validate: 'Valider',
    submit: 'Envoyer',
    submitting: 'Envoi…',
    prevAria: 'Carte précédente',
    nextAria: 'Carte suivante',
    audio: {
      listen: 'Écouter',
      pause: 'Pause',
      loadingAudio: 'Préparation de la voix…',
      mute: 'Couper le son',
      unmute: 'Activer le son',
      readText: 'Lire le résumé',
      close: 'Fermer',
    },
    steps: {
      identity: {
        kicker: 'Identité & Territoire',
        title: 'Qui êtes-vous ?',
        firstName: 'Prénom *',
        lastName: 'Nom *',
        orgLabel: 'Organisation, marque ou projet (optionnel)',
        city: 'Ville *',
        countrySearch: 'Pays ou territoire *',
        countryOther: 'Ou saisir un autre pays',
      },
      socials: {
        kicker: 'Réseaux sociaux',
        title: 'Où vous retrouver ?',
        subtitle: 'Renseignez au moins un réseau social pour continuer.',
        instagram: 'Instagram (@pseudo ou lien)',
        linkedin: 'LinkedIn (lien ou nom)',
        tiktok: 'TikTok (@pseudo ou lien)',
        facebook: 'Facebook (lien ou page)',
        youtube: 'YouTube (chaîne ou lien)',
      },
      contact: {
        kicker: 'Dernière étape',
        title: 'Vos coordonnées',
        subtitle: 'Pour vous contacter personnellement après examen.',
        email: 'Adresse e-mail *',
        whatsapp: 'Numéro WhatsApp (optionnel)',
        bio: 'Un mot sur vous ou votre élan (optionnel)',
        privacy:
          'Vos informations restent strictement confidentielles et accessibles uniquement à l’équipe fondatrice.',
      },
    },
    errors: {
      requiredName: 'Merci d’indiquer votre prénom et votre nom.',
      requiredCountry: 'Merci de choisir ou saisir votre pays.',
      requiredCity: 'Merci d’indiquer votre ville.',
      requiredSocial: 'Merci de renseigner au moins un réseau social avant de continuer.',
      requiredEmail: 'Merci d’indiquer une adresse e-mail valide.',
      submitFailed: 'Impossible d’envoyer votre candidature pour le moment. Réessayez dans un instant.',
    },
    done: {
      kicker: 'Bienvenue',
      title: 'Candidature reçue',
      body: 'Merci pour votre engagement. Le fondateur étudiera votre profil très vite et vous contactera personnellement.',
      exploreVision: 'Retour à la Vision',
      exploreAmazones: 'Découvrir les Amazones',
      exploreTracks: 'Voir tous les parcours',
    },
  },
  en: {
    backToTracks: 'Tracks',
    prev: 'Previous',
    next: 'Next',
    validate: 'Confirm',
    submit: 'Submit',
    submitting: 'Sending…',
    prevAria: 'Previous card',
    nextAria: 'Next card',
    audio: {
      listen: 'Listen',
      pause: 'Pause',
      loadingAudio: 'Preparing voice…',
      mute: 'Mute',
      unmute: 'Unmute',
      readText: 'Read summary',
      close: 'Close',
    },
    steps: {
      identity: {
        kicker: 'Identity & Territory',
        title: 'Who are you?',
        firstName: 'First name *',
        lastName: 'Last name *',
        orgLabel: 'Organization, brand, or project (optional)',
        city: 'City *',
        countrySearch: 'Country or territory *',
        countryOther: 'Or enter another country',
      },
      socials: {
        kicker: 'Social media',
        title: 'Where can we find you?',
        subtitle: 'Please provide at least one social profile to continue.',
        instagram: 'Instagram (@handle or link)',
        linkedin: 'LinkedIn (link or name)',
        tiktok: 'TikTok (@handle or link)',
        facebook: 'Facebook (link or page)',
        youtube: 'YouTube (channel or link)',
      },
      contact: {
        kicker: 'Final step',
        title: 'Contact details',
        subtitle: 'So we can reach out personally after reviewing your card.',
        email: 'Email address *',
        whatsapp: 'WhatsApp number (optional)',
        bio: 'A brief note about you (optional)',
        privacy:
          'Your details remain strictly confidential and accessible only to the founding team.',
      },
    },
    errors: {
      requiredName: 'Please enter your first and last name.',
      requiredCountry: 'Please pick or enter your country.',
      requiredCity: 'Please enter your city.',
      requiredSocial: 'Please enter at least one social profile before continuing.',
      requiredEmail: 'Please enter a valid email address.',
      submitFailed: 'Unable to send your application right now. Please try again shortly.',
    },
    done: {
      kicker: 'Welcome',
      title: 'Application received',
      body: 'Thank you for stepping forward. The founder will review your profile and reach out personally.',
      exploreVision: 'Back to Vision',
      exploreAmazones: 'Explore Amazons',
      exploreTracks: 'View all tracks',
    },
  },
  es: {
    backToTracks: 'Recorridos',
    prev: 'Anterior',
    next: 'Siguiente',
    validate: 'Validar',
    submit: 'Enviar',
    submitting: 'Enviando…',
    prevAria: 'Tarjeta anterior',
    nextAria: 'Tarjeta siguiente',
    audio: {
      listen: 'Escuchar',
      pause: 'Pausa',
      loadingAudio: 'Preparando la voz…',
      mute: 'Silenciar',
      unmute: 'Activar sonido',
      readText: 'Leer resumen',
      close: 'Cerrar',
    },
    steps: {
      identity: {
        kicker: 'Identidad y Territorio',
        title: '¿Quién eres?',
        firstName: 'Nombre *',
        lastName: 'Apellido *',
        orgLabel: 'Organización, marca o proyecto (opcional)',
        city: 'Ciudad *',
        countrySearch: 'País o territorio *',
        countryOther: 'O escribir otro país',
      },
      socials: {
        kicker: 'Redes sociales',
        title: '¿Dónde encontrarte?',
        subtitle: 'Indica al menos una red social para continuar.',
        instagram: 'Instagram (@usuario o enlace)',
        linkedin: 'LinkedIn (enlace o nombre)',
        tiktok: 'TikTok (@usuario o enlace)',
        facebook: 'Facebook (enlace o página)',
        youtube: 'YouTube (canal o enlace)',
      },
      contact: {
        kicker: 'Último paso',
        title: 'Tus datos de contacto',
        subtitle: 'Para escribirte personalmente tras revisar tu perfil.',
        email: 'Correo electrónico *',
        whatsapp: 'Número WhatsApp (opcional)',
        bio: 'Unas palabras sobre ti (opcional)',
        privacy:
          'Tus datos permanecen estrictamente confidenciales y solo los ve el equipo fundador.',
      },
    },
    errors: {
      requiredName: 'Por favor indica tu nombre y apellido.',
      requiredCountry: 'Por favor elige o escribe tu país.',
      requiredCity: 'Por favor indica tu ciudad.',
      requiredSocial: 'Por favor añade al menos una red social antes de continuar.',
      requiredEmail: 'Por favor indica un correo electrónico válido.',
      submitFailed: 'No se pudo enviar ahora. Intenta nuevamente en un momento.',
    },
    done: {
      kicker: 'Bienvenido/a',
      title: 'Solicitud recibida',
      body: 'Gracias por tu impulso. El fundador revisará tu ficha y te contactará personalmente.',
      exploreVision: 'Volver a la Visión',
      exploreAmazones: 'Ver Amazonas',
      exploreTracks: 'Ver todos los recorridos',
    },
  },
  pt: {
    backToTracks: 'Percursos',
    prev: 'Anterior',
    next: 'Seguinte',
    validate: 'Validar',
    submit: 'Enviar',
    submitting: 'Enviando…',
    prevAria: 'Cartão anterior',
    nextAria: 'Próximo cartão',
    audio: {
      listen: 'Ouvir',
      pause: 'Pausa',
      loadingAudio: 'Preparando a voz…',
      mute: 'Silenciar',
      unmute: 'Ativar som',
      readText: 'Ler resumo',
      close: 'Fechar',
    },
    steps: {
      identity: {
        kicker: 'Identidade e Território',
        title: 'Quem é você?',
        firstName: 'Nome *',
        lastName: 'Sobrenome *',
        orgLabel: 'Organização, marca ou projeto (opcional)',
        city: 'Cidade *',
        countrySearch: 'País ou território *',
        countryOther: 'Ou digitar outro país',
      },
      socials: {
        kicker: 'Redes sociais',
        title: 'Onde encontrar você?',
        subtitle: 'Informe pelo menos uma rede social para continuar.',
        instagram: 'Instagram (@perfil ou link)',
        linkedin: 'LinkedIn (link ou nome)',
        tiktok: 'TikTok (@perfil ou link)',
        facebook: 'Facebook (link ou página)',
        youtube: 'YouTube (canal ou link)',
      },
      contact: {
        kicker: 'Última etapa',
        title: 'Seus contatos',
        subtitle: 'Para contato pessoal após a análise do perfil.',
        email: 'E-mail *',
        whatsapp: 'Número WhatsApp (opcional)',
        bio: 'Uma breve apresentação (opcional)',
        privacy:
          'Seus dados permanecem estritamente confidenciais e acessíveis apenas à equipe fundadora.',
      },
    },
    errors: {
      requiredName: 'Por favor informe seu nome e sobrenome.',
      requiredCountry: 'Por favor escolha ou digite seu país.',
      requiredCity: 'Por favor informe sua cidade.',
      requiredSocial: 'Por favor informe pelo menos uma rede social antes de continuar.',
      requiredEmail: 'Por favor informe um endereço de e-mail válido.',
      submitFailed: 'Não foi possível enviar agora. Tente novamente em instantes.',
    },
    done: {
      kicker: 'Bem-vindo(a)',
      title: 'Candidatura recebida',
      body: 'Obrigado pelo seu gesto. O fundador analisará seu perfil e entrará em contato pessoalmente.',
      exploreVision: 'Voltar à Visão',
      exploreAmazones: 'Ver Amazonas',
      exploreTracks: 'Ver todos os percursos',
    },
  },
};

export const JOIN_TRACKS: Record<SupportedLang, JoinTrackConfig[]> = {
  fr: [
    {
      id: 'YONY_STAR',
      audioId: 'ys-0',
      firestoreRole: 'YONY_STAR',
      imageUrl: JOIN_TRACK_IMAGES.YONY_STAR,
      label: 'Yony Stars',
      shortDesc: 'Incarnez l’une des 360 Amazones et portez sa voix dans le réel.',
      cta: 'Choisir',
      overview:
        'Devenir une Yony Star, c’est donner un visage humain à l’une des 360 Amazones des Jeux de Yony et porter une héroïne culturelle avec authenticité auprès de votre communauté. Vous prenez part aux annonces officielles, aux témoignages vidéo et aux rencontres locales, tout en bénéficiant d’une vitrine éditoriale internationale et d’un réseau mondial de 360 femmes engagées. Pendant les Jeux, les membres des délégations partageront des vidéos visibles par tous, et une fois les premiers membres réunis, une campagne de financement collaboratif collective et internationale réunira les fonds nécessaires.',
      voiceScript:
        'Bienvenue dans le parcours Yony Stars. Devenir une Yony Star, c’est donner un visage humain à l’une des trois cent soixante Amazones des Jeux de Yony. Vous incarnez avec authenticité une héroïne culturelle auprès de votre communauté, à travers des témoignages vidéo, des annonces officielles et des rencontres locales, dans une totale liberté et sans compétition toxique. En retour, votre parcours bénéficie d’une vitrine éditoriale dédiée sur le site et les réseaux officiels, au sein d’un cercle mondial de trois cent soixante femmes engagées, avec un accompagnement créatif pour faire entendre vos propres combats et projets. Votre présence contribue à rééquilibrer les imaginaires du monde et à inspirer la jeunesse dès la première génération des Jeux. Concrètement, après votre inscription, l’équipe fondatrice vous contacte personnellement. Pendant les Jeux, les membres des délégations partageront des vidéos visibles par le public du monde entier, et dès que les premiers membres seront réunis, une campagne de financement collaboratif collective et internationale permettra de réunir les fonds nécessaires.',
      explanationCards: [
        {
          id: 'ys-1',
          kicker: 'Yony Stars',
          title: 'Votre rôle',
          subtitle: 'Devenir le visage humain d’une des 360 Amazones.',
          imageUrl: EXP_IMAGES.ysRole,
          summary: 'Devenir le visage humain d’une des 360 Amazones des Jeux de Yony.',
          points: [
            'Représenter avec authenticité une héroïne culturelle auprès de votre communauté.',
            'Prendre part aux annonces officielles, témoignages vidéo et rencontres de votre pays.',
            'Porter une parole inspirante, sans compétition toxique ni exclusivité contraignante.',
          ],
          voiceScript:
            'Être une Yony Star, c’est devenir le visage humain d’une des trois cent soixante Amazones des Jeux de Yony. Vous représentez avec authenticité une héroïne culturelle auprès de votre communauté, à travers des témoignages vidéo et des rencontres locales, dans une liberté pleine et bienveillante.',
        },
        {
          id: 'ys-2',
          kicker: 'Yony Stars',
          title: 'Ce que vous en retirez',
          subtitle: 'Un rayonnement international autour de votre parcours.',
          imageUrl: EXP_IMAGES.ysBenefits,
          summary: 'Un rayonnement international pensé autour de votre parcours réel.',
          points: [
            'Une vitrine éditoriale dédiée sur le site et les réseaux officiels des Jeux.',
            'Un réseau mondial de 360 femmes engagées issues de dizaines de territoires.',
            'Un accompagnement créatif pour raconter vos propres combats et projets.',
          ],
          voiceScript:
            'Votre parcours bénéficie d’une vitrine éditoriale dédiée sur le site et les réseaux officiels des Jeux. Vous rejoignez un cercle mondial de trois cent soixante femmes engagées, avec un accompagnement créatif pour faire entendre vos propres projets et combats.',
        },
        {
          id: 'ys-3',
          kicker: 'Yony Stars',
          title: 'Pourquoi participer',
          subtitle: 'Mettre la force féminine au cœur des récits du monde.',
          imageUrl: EXP_IMAGES.whyYonyStar,
          summary: 'Rééquilibrer les imaginaires du monde en mettant le féminin au centre.',
          points: [
            'Contribuer à un récit positif qui honore les cultures et la dignité humaine.',
            'Transformer une légende symbolique en présence concrète pour la jeunesse.',
            'Laisser une trace durable dans un rendez-vous mondial biennal.',
          ],
          voiceScript:
            'Participer, c’est aider à rééquilibrer les imaginaires du monde. Vous transformez une légende symbolique en une présence réelle qui inspire la jeunesse et laisse une trace durable dans un grand rendez-vous mondial.',
        },
        {
          id: 'ys-4',
          kicker: 'Yony Stars',
          title: 'Comment ça se passe',
          subtitle: 'Vidéos partagées et financement collaboratif mondial.',
          imageUrl: EXP_IMAGES.how,
          summary: 'Des vidéos visibles pendant les Jeux et un financement collaboratif international.',
          points: [
            'Vous validez votre profil et l’équipe fondatrice vous contacte personnellement.',
            'Pendant les Jeux, les membres des délégations partageront des vidéos visibles par tous.',
            'Une fois les premiers membres réunis, une campagne de financement collaboratif collective et internationale réunira les fonds.',
          ],
          voiceScript:
            'Après votre inscription, l’équipe fondatrice vous contacte pour un premier échange humain. Pendant les Jeux, les membres des délégations partageront des vidéos visibles par le public du monde entier. Et dès que les premiers membres seront réunis, une grande campagne de financement collaboratif collective et internationale permettra de réunir les fonds nécessaires.',
        },
      ],
    },
    {
      id: 'NATION_MEMBER',
      audioId: 'nm-0',
      firestoreRole: 'NATION_MEMBER',
      imageUrl: JOIN_TRACK_IMAGES.NATION_MEMBER,
      label: 'Membres d’une délégation',
      shortDesc: 'Spécialistes des 16 arts, animateurs ou jurés des 360 voix de votre pays.',
      cta: 'Choisir',
      overview:
        'Rejoindre une délégation, c’est intégrer les 360 voix égales qui portent les couleurs de votre pays ou territoire : spécialiste d’un des 16 arts vivants, animateur local mobilisant sa communauté ou juré indépendant votant avec équité sur les duos d’autres nations. Votre profil est mis en lumière dans le pavillon numérique officiel de votre nation et vos créations contribuent directement à libérer les Amazones. Pendant les Jeux, les membres partageront des vidéos visibles par tous, avant qu’une campagne de financement collaboratif collective et internationale ne réunisse les fonds dès les premiers membres réunis.',
      voiceScript:
        'Bienvenue dans le parcours Membres d’une délégation. Rejoindre une délégation, c’est faire partie des trois cent soixante voix égales qui portent fièrement les couleurs de votre pays ou territoire. Trois rôles s’offrent à vous : spécialiste de l’un des seize arts vivants comme le conte, le chant, la danse, la mode ou la cuisine ; animateur local qui mobilise sa communauté et fait vivre les rencontres ; ou juré indépendant qui vote avec équité sur les duos venus d’autres nations. Votre profil est mis en lumière dans le pavillon numérique officiel de votre pays, vous vivez des duos en miroir avec des créateurs d’autres continents et vos créations comme vos votes contribuent directement à libérer les Amazones. Pendant les Jeux, les membres des délégations partageront des vidéos visibles par tous sur la plateforme. Et une fois les premiers membres réunis, une campagne de financement collaboratif collective et internationale permettra de réunir les fonds pour faire vivre cette première génération.',
      explanationCards: [
        {
          id: 'nm-1',
          kicker: 'Délégation',
          title: 'Votre rôle',
          subtitle: 'Porter les couleurs de votre territoire au sein de 360 voix.',
          imageUrl: EXP_IMAGES.nmRole,
          summary: 'Intégrer l’équipe officielle de 360 membres qui porte les couleurs de votre territoire.',
          points: [
            'Spécialiste : partager votre art ou savoir-faire (conte, chant, danse, mode, cuisine…).',
            'Animateur : mobiliser votre communauté locale et faire vivre les rencontres.',
            'Juré indépendant : voter avec équité sur les duos d’autres nations.',
          ],
          voiceScript:
            'Rejoindre une délégation, c’est faire partie des trois cent soixante voix qui portent les couleurs de votre pays. Que vous soyez spécialiste d’un des seize arts vivants, animateur local ou juré indépendant, votre contribution fait battre le cœur des Jeux.',
        },
        {
          id: 'nm-2',
          kicker: 'Délégation',
          title: 'Ce que vous en retirez',
          subtitle: 'Une scène mondiale et des duos créatifs rares.',
          imageUrl: EXP_IMAGES.nmBenefits,
          summary: 'Une scène mondiale et des rencontres artistiques rares.',
          points: [
            'Votre profil mis en lumière dans le pavillon numérique officiel de votre nation.',
            'Des duos en miroir avec des créateurs et penseurs d’autres continents.',
            'Une reconnaissance internationale de votre discipline et de votre territoire.',
          ],
          voiceScript:
            'Votre profil est mis en lumière dans le pavillon numérique officiel de votre nation. Vous vivez des duos en miroir avec des créateurs d’autres continents et gagnez une reconnaissance internationale pour votre discipline.',
        },
        {
          id: 'nm-3',
          kicker: 'Délégation',
          title: 'Pourquoi participer',
          subtitle: 'Faire rayonner ce que votre culture a de plus vivant.',
          imageUrl: EXP_IMAGES.whyDelegation,
          summary: 'Faire rayonner ce que votre culture a de plus vivant et de plus précieux.',
          points: [
            'Représenter votre pays avec fierté dans un esprit de dialogue et de respect.',
            'Contribuer directement à libérer les Amazones grâce à vos créations et votes.',
            'Rejoindre une aventure collective dès sa toute première génération.',
          ],
          voiceScript:
            'C’est l’occasion de faire rayonner ce que votre culture a de plus vivant et de plus précieux. Vos créations et vos votes contribuent directement à libérer les Amazones, dès la toute première génération des Jeux.',
        },
        {
          id: 'nm-4',
          kicker: 'Délégation',
          title: 'Comment ça se passe',
          subtitle: 'Vidéos visibles et financement collaboratif international.',
          imageUrl: EXP_IMAGES.nmHow,
          summary: 'Vos vidéos seront partagées pendant les Jeux avant une levée collective mondiale.',
          points: [
            'Pendant les Jeux, les membres des délégations partageront des vidéos visibles par tous.',
            'Une fois les premiers membres réunis, une campagne de financement collaboratif collective et internationale réunira les fonds.',
            'Vous déposez votre profil dès aujourd’hui pour rejoindre votre délégation fondatrice.',
          ],
          voiceScript:
            'Voici comment tout s’enclenche. Pendant les Jeux, les membres des délégations partageront des vidéos qui seront visibles par tous sur la plateforme. Et une fois les premiers membres réunis, une campagne de financement collaboratif collective et internationale permettra de réunir les fonds pour faire vivre cette aventure.',
        },
      ],
    },
    {
      id: 'SPONSOR',
      audioId: 'sp-0',
      firestoreRole: 'SPONSOR',
      imageUrl: JOIN_TRACK_IMAGES.SPONSOR,
      label: 'Sponsors',
      shortDesc: 'Soutenez le Voyage de l’Œuf et associez votre marque à une œuvre universelle.',
      cta: 'Choisir',
      showOrgField: true,
      overview:
        'En devenant sponsor, vous rendez possibles les 24 étapes du Voyage de l’Œuf et le rayonnement des pavillons nationaux, tout en associant votre marque à une œuvre culturelle internationale positive et apaisée. Vous pouvez soutenir une étape précise, une délégation ou l’édition inaugurale, transformer vos espaces en Yony Places et bénéficier d’une visibilité noble et durable auprès des communautés et partenaires du monde entier. Pendant les Jeux, les vidéos des délégations offriront une résonance authentique à chaque soutien, aux côtés de la campagne de financement collaboratif collective et internationale lancée dès les premiers membres réunis.',
      voiceScript:
        'Bienvenue dans le parcours Sponsors. Comme des mains de toutes les couleurs réunies pour mettre en lumière l’Œuf, les sponsors permettent aux vingt-quatre étapes du Voyage et aux pavillons nationaux de prendre vie. Vous pouvez soutenir une étape précise, une délégation nationale ou l’édition inaugurale, et même transformer vos espaces en Yony Places accueillant rencontres et récits. Vous associez ainsi votre marque à un projet culturel universel, positif et humain, tout en bénéficiant d’une visibilité noble et durable dans le pavillon soutenu et auprès d’un réseau international de partenaires. Pendant les Jeux, les membres des délégations partageront des vidéos visibles par tous, offrant une résonance authentique à votre engagement. Une fois les premiers membres réunis, une campagne de financement collaboratif collective et internationale mobilisera les fonds, et notre direction fondatrice définira avec vous un accompagnement sur mesure.',
      explanationCards: [
        {
          id: 'sp-1',
          kicker: 'Sponsors',
          title: 'Votre rôle',
          subtitle: 'Mettre en lumière le Voyage de l’Œuf et les pavillons.',
          imageUrl: EXP_IMAGES.spRole,
          summary: 'Rendre possibles les 24 étapes du Voyage de l’Œuf et l’essor des pavillons nationaux.',
          points: [
            'Soutenir une étape précise, une délégation nationale ou l’édition inaugurale.',
            'Associer votre entreprise à un récit culturel international positif et apaisé.',
            'Transformer vos espaces en Yony Places accueillant rencontres et récits.',
          ],
          voiceScript:
            'Comme ces mains réunies autour de l’Œuf, les sponsors permettent aux vingt-quatre étapes du Voyage et aux pavillons nationaux de prendre vie. Vous associez votre marque à une œuvre culturelle internationale positive, humaine et lumineuse.',
        },
        {
          id: 'sp-2',
          kicker: 'Sponsors',
          title: 'Ce que vous en retirez',
          subtitle: 'Une visibilité noble, incarnée et durable.',
          imageUrl: EXP_IMAGES.spBenefits,
          summary: 'Une visibilité noble, incarnée et mesurable sur la durée.',
          points: [
            'Présence valorisée dans le pavillon de la nation soutenue et le carrousel du Voyage.',
            'Production de récits authentiques reliant votre marque aux communautés locales.',
            'Accès privilégié au réseau international des partenaires et mécènes.',
          ],
          voiceScript:
            'Vous bénéficiez d’une visibilité noble et durable dans le pavillon de votre choix et tout au long du Voyage de l’Œuf. Votre engagement relie directement votre marque aux communautés et au réseau mondial des partenaires.',
        },
        {
          id: 'sp-3',
          kicker: 'Sponsors',
          title: 'Pourquoi participer',
          subtitle: 'Investir dans la culture, le sens et le dialogue.',
          imageUrl: EXP_IMAGES.whySponsor,
          summary: 'Investir dans un projet culturel porteur de sens et de cohésion.',
          points: [
            'Soutenir un événement biennal appelé à devenir un rendez-vous mondial.',
            'Agir concrètement pour le dialogue interculturel et l’impact local.',
            'Affirmer un leadership responsable auprès de vos publics et collaborateurs.',
          ],
          voiceScript:
            'Soutenir les Jeux de Yony, c’est affirmer un leadership responsable et visionnaire. Vous accompagnez la naissance d’un rendez-vous biennal appelé à unir les cultures et les générations.',
        },
        {
          id: 'sp-4',
          kicker: 'Sponsors',
          title: 'Comment ça se passe',
          subtitle: 'Vidéos visibles et campagne collaborative internationale.',
          imageUrl: EXP_IMAGES.spHow,
          summary: 'Une dynamique transparente portée par les délégations et le collectif mondial.',
          points: [
            'Pendant les Jeux, les membres des délégations partageront des vidéos visibles et amplifiées.',
            'Une fois les premiers membres réunis, une campagne de financement collaboratif collective et internationale réunira les fonds.',
            'Nous convenons ensuite ensemble d’un accompagnement sur mesure avec la direction fondatrice.',
          ],
          voiceScript:
            'Pendant les Jeux, les membres des délégations partageront des vidéos visibles par tous, offrant une résonance authentique à chaque soutien. Une fois les premiers membres réunis, une campagne de financement collaboratif collective et internationale lancera la mobilisation des fonds, aux côtés de nos sponsors fondateurs.',
        },
      ],
    },
    {
      id: 'YONY_ANGELS',
      audioId: 'ya-0',
      firestoreRole: 'SPONSOR',
      tagPrefix: '[Yony Angels]',
      showOrgField: true,
      imageUrl: JOIN_TRACK_IMAGES.YONY_ANGELS,
      label: 'Yony Angels',
      shortDesc: 'Investisseurs et Business Angels mis en lumière parmi les sponsors.',
      cta: 'Choisir',
      overview:
        'Le parcours Yony Angels s’adresse aux investisseurs et Business Angels qui souhaitent accompagner dès l’aube un mouvement culturel mondial appelé à grandir de cycle en cycle. En apportant un soutien stratégique, financier ou relationnel dès la première génération, vous êtes mis en lumière parmi les sponsors officiels, accédez directement à la direction fondatrice et rencontrez des entrepreneurs, créateurs et délégations de tous les continents. Pendant les Jeux, les vidéos partagées par les délégations rendront cette dynamique visible partout, avant une campagne de financement collaboratif collective et internationale et un échange privé avec le fondateur.',
      voiceScript:
        'Bienvenue dans le parcours Yony Angels. Ce cercle s’adresse aux investisseurs et Business Angels qui souhaitent accompagner dès l’origine un mouvement culturel mondial appelé à grandir à chaque cycle biennal. En apportant un soutien stratégique, financier ou relationnel dès la première génération, vous êtes officiellement mis en lumière parmi les sponsors des Jeux sur la plateforme. Vous accédez en priorité aux avancées du projet, dialoguez directement avec la direction fondatrice et ouvrez des passerelles vers des entrepreneurs, créateurs et délégations issus de tous les continents. Pendant les Jeux, les membres des délégations partageront des vidéos visibles par tous, rendant l’énergie du mouvement tangible. Une fois les premiers membres réunis, une campagne de financement collaboratif collective et internationale réunira les fonds, et un échange privé avec le fondateur vous présentera toutes les modalités pour rejoindre les Yony Angels.',
      explanationCards: [
        {
          id: 'ya-1',
          kicker: 'Yony Angels',
          title: 'Votre rôle',
          subtitle: 'Accompagner dès l’aube un mouvement culturel mondial.',
          imageUrl: EXP_IMAGES.yaRole,
          summary: 'Rejoindre le cercle des investisseurs et Business Angels qui soutiennent l’essor des Jeux.',
          points: [
            'Apporter un soutien stratégique, financier ou relationnel dès la première génération.',
            'Être mis en lumière parmi les sponsors fondateurs sur la plateforme des Jeux.',
            'Ouvrir des passerelles vers des partenaires, territoires et médias internationaux.',
          ],
          voiceScript:
            'Les Yony Angels sont les investisseurs et Business Angels qui croient dès l’aube en la portée universelle des Jeux. En soutenant le projet, vous êtes mis en lumière parmi nos sponsors et contribuez à ouvrir des portes décisives dans le monde.',
        },
        {
          id: 'ya-2',
          kicker: 'Yony Angels',
          title: 'Ce que vous en retirez',
          subtitle: 'Un rayonnement dédié parmi les sponsors des Jeux.',
          imageUrl: EXP_IMAGES.yaBenefits,
          summary: 'Une place privilégiée au sein du cercle fondateur et une visibilité sponsor.',
          points: [
            'Mise en avant officielle de votre nom ou structure parmi les sponsors des Jeux.',
            'Accès direct à la direction fondatrice et aux avancées stratégiques du cycle.',
            'Rencontres privilégiées avec les entrepreneurs, créateurs et délégations internationales.',
          ],
          voiceScript:
            'Votre engagement vous place au cœur du cercle fondateur, avec une mise en lumière dédiée parmi les sponsors. Vous accédez en priorité aux avancées du projet et rencontrez des créateurs, dirigeants et talents venus de tous les continents.',
        },
        {
          id: 'ya-3',
          kicker: 'Yony Angels',
          title: 'Pourquoi participer',
          subtitle: 'Allier vision économique, culture et impact durable.',
          imageUrl: EXP_IMAGES.whyAngels,
          summary: 'Bâtir un écosystème créatif mondial appelé à grandir à chaque cycle biennal.',
          points: [
            'Prendre part tôt à une marque culturelle fédératrice et intercontinentale.',
            'Soutenir un modèle qui valorise les talents locaux, la jeunesse et la dignité.',
            'Associer votre signature à une œuvre porteuse d’avenir.',
          ],
          voiceScript:
            'Rejoindre les Yony Angels, c’est allier vision d’investissement et impact culturel durable. Vous accompagnez la naissance d’un rendez-vous mondial qui grandira de cycle en cycle.',
        },
        {
          id: 'ya-4',
          kicker: 'Yony Angels',
          title: 'Comment ça se passe',
          subtitle: 'Vidéos des délégations et financement collaboratif mondial.',
          imageUrl: EXP_IMAGES.yaHow,
          summary: 'Une mobilisation visible suivie d’une campagne collective internationale.',
          points: [
            'Pendant les Jeux, les membres des délégations partageront des vidéos visibles par tous.',
            'Une fois les premiers membres réunis, une campagne de financement collaboratif collective et internationale réunira les fonds.',
            'Un échange privé avec le fondateur vous présente les modalités d’implication Yony Angels.',
          ],
          voiceScript:
            'Pendant les Jeux, les membres des délégations partageront des vidéos visibles par tous, rendant l’énergie du mouvement tangible. Une fois les premiers membres réunis, une campagne de financement collaboratif collective et internationale réunira les fonds. Un échange privé avec le fondateur vous présentera toutes les modalités pour rejoindre les Yony Angels.',
        },
      ],
    },
    {
      id: 'CULTURE',
      audioId: 'cu-0',
      firestoreRole: 'PARTNER_CULTURE',
      tagPrefix: '[Culture]',
      showOrgField: true,
      imageUrl: JOIN_TRACK_IMAGES.CULTURE,
      label: 'Culture',
      shortDesc: 'Artistes, musées, festivals, lieux partenaires (Yony Places) et médias culturels.',
      cta: 'Choisir',
      overview:
        'Ce parcours réunit les artistes, musées, festivals, médias culturels et lieux partenaires qui font vivre la mémoire et les arts des Jeux au plus près du public. En proposant une œuvre, une exposition ou en ouvrant une Yony Place où les visiteurs laissent des témoignages vivants, vous inscrivez votre espace sur la carte internationale et nouez des collaborations croisées à travers les 24 territoires. Pendant les Jeux, les vidéos des délégations feront voyager vos récits partout, suivies d’une campagne de financement collaboratif collective et internationale.',
      voiceScript:
        'Bienvenue dans le parcours Culture. Il réunit les artistes, musées, festivals, médias culturels et lieux partenaires qui font battre la mémoire et les arts des Jeux au plus près des habitants. Vous pouvez proposer une œuvre, un spectacle, une exposition patrimoniale, ou ouvrir une Yony Place permettant au public de venir laisser un témoignage vivant. En rejoignant ce cercle, votre lieu ou votre programmation apparaît sur la carte internationale des Jeux et s’ouvre à des collaborations croisées avec des créateurs des vingt-quatre territoires, pour relier traditions ancestrales et création contemporaine. Pendant les Jeux, les membres des délégations partageront des vidéos visibles par tous, faisant voyager vos récits bien au-delà de vos murs. Une fois les premiers membres réunis, une campagne de financement collaboratif collective et internationale permettra de réunir les fonds du mouvement.',
      explanationCards: [
        {
          id: 'cu-1',
          kicker: 'Culture',
          title: 'Votre rôle',
          subtitle: 'Faire vivre la mémoire et les arts près du public.',
          imageUrl: EXP_IMAGES.cuRole,
          summary: 'Faire vivre la mémoire et les arts des Jeux au plus près du public.',
          points: [
            'Proposer une œuvre, un spectacle, une exposition ou un récit patrimonial.',
            'Ouvrir un lieu partenaire (Yony Place) permettant au public de laisser un témoignage.',
            'Relayer les rencontres et valoriser les talents locaux dans votre réseau.',
          ],
          voiceScript:
            'Acteurs culturels, artistes, musées, festivals et médias : vous faites vivre la mémoire et les arts des Jeux au plus près des habitants. En ouvrant une Yony Place ou en partageant vos créations, vous devenez un phare local de la rencontre.',
        },
        {
          id: 'cu-2',
          kicker: 'Culture',
          title: 'Ce que vous en retirez',
          subtitle: 'De nouveaux publics et un réseau culturel mondial.',
          imageUrl: EXP_IMAGES.cuBenefits,
          summary: 'De nouveaux publics et une mise en réseau culturelle mondiale.',
          points: [
            'Référencement de votre lieu ou programmation au cœur de la carte internationale.',
            'Collaborations créatives croisées avec des artistes issus des 24 territoires.',
            'Un flux continu de contenus documentaires et d’archives vivantes.',
          ],
          voiceScript:
            'Votre lieu ou programmation rejoint la carte internationale des Jeux. Vous ouvrez des collaborations croisées avec des artistes des vingt-quatre territoires et enrichissez une mémoire documentaire vivante.',
        },
        {
          id: 'cu-3',
          kicker: 'Culture',
          title: 'Pourquoi participer',
          subtitle: 'Relier traditions vivantes et création contemporaine.',
          imageUrl: EXP_IMAGES.whyCulture,
          summary: 'Redonner toute sa place aux cultures vivantes et à la transmission.',
          points: [
            'Créer des ponts réels entre traditions ancestrales et création contemporaine.',
            'Offrir aux jeunes générations des espaces ouverts de rencontre et de fierté.',
            'Construire une mémoire humaine commune, libre et respectueuse.',
          ],
          voiceScript:
            'Participer, c’est tisser des ponts sincères entre les traditions ancestrales et la création contemporaine. Vous offrez aux jeunes générations des lieux de fierté, de dialogue et de transmission.',
        },
        {
          id: 'cu-4',
          kicker: 'Culture',
          title: 'Comment ça se passe',
          subtitle: 'Vidéos partagées et campagne collaborative internationale.',
          imageUrl: EXP_IMAGES.cuHow,
          summary: 'Les créations vidéo seront visibles pendant les Jeux avant le financement collectif.',
          points: [
            'Pendant les Jeux, les membres des délégations partageront des vidéos visibles par tous.',
            'Une fois les premiers membres réunis, une campagne de financement collaboratif collective et internationale réunira les fonds.',
            'Nous définissons ensemble les synergies culturelles adaptées à votre calendrier.',
          ],
          voiceScript:
            'Pendant les Jeux, les membres des délégations partageront des vidéos visibles par tous, faisant voyager vos récits et vos lieux bien au-delà de vos murs. Une fois les premiers membres réunis, une campagne de financement collaboratif collective et internationale permettra de réunir les fonds du mouvement.',
        },
      ],
    },
    {
      id: 'PROJECT',
      audioId: 'pr-0',
      firestoreRole: 'PARTNER_CULTURE',
      tagPrefix: '[Projet]',
      showOrgField: true,
      imageUrl: JOIN_TRACK_IMAGES.PROJECT,
      label: 'Projets',
      shortDesc: 'Initiatives sociales, écologiques, éducatives ou d’innovation à impact concret.',
      cta: 'Choisir',
      overview:
        'Le parcours Projets relie la célébration culturelle des Jeux aux solutions concrètes qui transforment le quotidien : écologie, éducation, artisanat, santé ou innovation sociale. Votre initiative bénéficie d’une vitrine dédiée dans le pavillon numérique de votre pays, vous rapprochant de sponsors, de Yony Angels et de citoyens sensibles à votre impact, afin d’inspirer d’autres territoires. Pendant les Jeux, les vidéos partagées par les délégations feront connaître les visages derrière chaque action, avant une campagne de financement collaboratif collective et internationale.',
      voiceScript:
        'Bienvenue dans le parcours Projets. Ce parcours est pensé pour les initiatives sociales, écologiques, éducatives, artisanales ou d’innovation qui relient la beauté des Jeux à la transformation concrète du quotidien. En présentant vos avancées, vos besoins et les visages qui font vivre votre action, vous inspirez d’autres territoires à bâtir des solutions utiles et durables. Votre projet dispose d’une vitrine dédiée dans le pavillon numérique de votre pays, ce qui vous rapproche de sponsors, de Yony Angels et de citoyens attentifs à votre impact réel. Pendant les Jeux, les membres des délégations partageront des vidéos visibles par tous pour faire connaître vos réalisations à travers le monde. Et une fois les premiers membres réunis, une campagne de financement collaboratif collective et internationale permettra de réunir les fonds nécessaires.',
      explanationCards: [
        {
          id: 'pr-1',
          kicker: 'Projets',
          title: 'Votre rôle',
          subtitle: 'Inscrire une initiative concrète au cœur des Jeux.',
          imageUrl: EXP_IMAGES.prRole,
          summary: 'Inscrire une initiative concrète au service du vivant et de l’humain dans les Jeux.',
          points: [
            'Présenter un projet local ou international (écologie, éducation, artisanat, santé…).',
            'Partager vos avancées, vos besoins et les visages qui font vivre votre action.',
            'Inspirer d’autres territoires à reproduire des solutions utiles et durables.',
          ],
          voiceScript:
            'Porteurs de projets écologiques, éducatifs, sociaux ou artisanaux : vous reliez la beauté des Jeux à la transformation concrète du quotidien. Votre initiative inspire d’autres territoires à bâtir des solutions utiles et durables.',
        },
        {
          id: 'pr-2',
          kicker: 'Projets',
          title: 'Ce que vous en retirez',
          subtitle: 'Exposition bienveillante devant partenaires et citoyens.',
          imageUrl: EXP_IMAGES.prBenefits,
          summary: 'Une exposition bienveillante devant des soutiens, mécènes et citoyens.',
          points: [
            'Une fiche dédiée dans le pavillon de votre pays pour mettre en valeur votre impact.',
            'Des mises en relation ciblées avec des sponsors, Yony Angels et partenaires.',
            'Une crédibilité accrue grâce à un récit incarné en images et témoignages.',
          ],
          voiceScript:
            'Votre projet dispose d’une vitrine dédiée dans le pavillon de votre pays, vous rapprochant de sponsors, de Yony Angels et de citoyens sensibles à votre impact réel.',
        },
        {
          id: 'pr-3',
          kicker: 'Projets',
          title: 'Pourquoi participer',
          subtitle: 'Montrer les solutions qui bâtissent déjà demain.',
          imageUrl: EXP_IMAGES.whyProject,
          summary: 'Relier la célébration culturelle à la transformation réelle du quotidien.',
          points: [
            'Donner à voir les solutions qui bâtissent déjà le monde de demain.',
            'Multiplier les alliances entre porteurs de projets de différents continents.',
            'Ancrer les Jeux de Yony dans un écosystème utile qui traverse le temps.',
          ],
          voiceScript:
            'En rejoignant les Jeux, vous donnez de la lumière aux solutions concrètes qui bâtissent déjà demain, et vous multipliez les alliances avec d’autres bâtisseurs à travers le monde.',
        },
        {
          id: 'pr-4',
          kicker: 'Projets',
          title: 'Comment ça se passe',
          subtitle: 'Vidéos visibles et campagne collaborative mondiale.',
          imageUrl: EXP_IMAGES.prHow,
          summary: 'Une visibilité directe suivie d’une campagne collective internationale.',
          points: [
            'Pendant les Jeux, les membres des délégations partageront des vidéos visibles par tous.',
            'Une fois les premiers membres réunis, une campagne de financement collaboratif collective et internationale réunira les fonds.',
            'Validez votre parcours pour que notre équipe recueille les éléments de votre projet.',
          ],
          voiceScript:
            'Pendant les Jeux, les membres des délégations partageront des vidéos visibles par tous pour faire connaître les projets et les visages qui les portent. Une fois les premiers membres réunis, une campagne de financement collaboratif collective et internationale réunira les fonds nécessaires.',
        },
      ],
    },
  ],
  en: [
    {
      id: 'YONY_STAR',
      audioId: 'ys-0',
      firestoreRole: 'YONY_STAR',
      imageUrl: JOIN_TRACK_IMAGES.YONY_STAR,
      label: 'Yony Stars',
      shortDesc: 'Embody one of the 360 Amazons and carry her voice in the real world.',
      cta: 'Choose',
      overview:
        'Becoming a Yony Star means giving a real human face to one of the 360 Amazons of Yony Games and authentically representing a cultural heroine to your community. You take part in official announcements, video stories, and local gatherings while enjoying an international editorial showcase and joining a global circle of 360 engaged women. During the Games, delegation members will share videos visible to everyone, followed by a collective international crowdfunding campaign once the first members are gathered.',
      voiceScript:
        'Welcome to the Yony Stars track. Becoming a Yony Star means giving a real human face to one of the three hundred and sixty Amazons of Yony Games. You authentically represent a cultural heroine to your community through video stories, official announcements, and local gatherings, with warmth, freedom, and no toxic competition. Your journey receives a dedicated editorial showcase across our official channels, joining a global sisterhood of three hundred and sixty engaged women with creative support for your own projects. During the Games, delegation members will share videos visible worldwide, and once the first members are gathered, a collective international crowdfunding campaign will raise the funds to bring the Games to life.',
      explanationCards: [
        {
          id: 'ys-1',
          kicker: 'Yony Stars',
          title: 'Your role',
          subtitle: 'Become the human face of one of the 360 Amazons.',
          imageUrl: EXP_IMAGES.ysRole,
          summary: 'Become the real human face of one of the 360 Amazons of Yony Games.',
          points: [
            'Authentically represent a cultural heroine to your community.',
            'Join official announcements, short video stories, and local gatherings.',
            'Carry an inspiring voice with warmth, freedom, and dignity.',
          ],
          voiceScript:
            'Becoming a Yony Star means giving a real human face to one of the three hundred and sixty Amazons of Yony Games. You represent a cultural heroine within your community through authentic video stories and welcoming local gatherings.',
        },
        {
          id: 'ys-2',
          kicker: 'Yony Stars',
          title: 'What you gain',
          subtitle: 'International visibility built around your journey.',
          imageUrl: EXP_IMAGES.ysBenefits,
          summary: 'International visibility built around your real journey.',
          points: [
            'A dedicated editorial showcase on the official platform and channels.',
            'A global sisterhood of 360 engaged women across dozens of territories.',
            'Creative support to share your own initiatives and voice.',
          ],
          voiceScript:
            'You receive a dedicated showcase across the official platform and channels, joining a global sisterhood of three hundred and sixty engaged women with creative support to amplify your own voice and projects.',
        },
        {
          id: 'ys-3',
          kicker: 'Yony Stars',
          title: 'Why join',
          subtitle: 'Place feminine strength at the heart of global stories.',
          imageUrl: EXP_IMAGES.whyYonyStar,
          summary: 'Rebalance global storytelling by placing feminine strength at the center.',
          points: [
            'Contribute to a hopeful narrative honoring cultures and human dignity.',
            'Turn a poetic legend into living inspiration for younger generations.',
            'Leave a lasting mark in a recurring biennial global gathering.',
          ],
          voiceScript:
            'Joining helps rebalance the stories of the world. You turn a symbolic legend into a living presence that inspires younger generations and leaves a lasting mark in a biennial global gathering.',
        },
        {
          id: 'ys-4',
          kicker: 'Yony Stars',
          title: 'How it works',
          subtitle: 'Shared videos and international crowdfunding.',
          imageUrl: EXP_IMAGES.how,
          summary: 'Visible videos during the Games followed by an international crowdfunding campaign.',
          points: [
            'Confirm your profile and the founding team reaches out personally.',
            'During the Games, delegation members will share videos visible to everyone.',
            'Once the first members are gathered, a collective international crowdfunding campaign will raise the funds.',
          ],
          voiceScript:
            'Once you submit your profile, our founding team reaches out personally. During the Games, delegation members will share videos visible to everyone worldwide. And once the first members are gathered, a collective international crowdfunding campaign will raise the funds to bring the Games to life.',
        },
      ],
    },
    {
      id: 'NATION_MEMBER',
      audioId: 'nm-0',
      firestoreRole: 'NATION_MEMBER',
      imageUrl: JOIN_TRACK_IMAGES.NATION_MEMBER,
      label: 'Delegation Members',
      shortDesc: 'Specialists across 16 arts, hosts, or independent jurors representing your country.',
      cta: 'Choose',
      overview:
        'Joining a delegation means standing among the 360 equal voices representing your country or territory: as a specialist across 16 living arts, a local community host, or an independent juror voting fairly on mirror duos from other nations. Your profile is featured in your nation’s official digital pavilion and your creations and votes directly help liberate Amazons. During the Games, members will share visible videos before a collective international crowdfunding campaign launches.',
      voiceScript:
        'Welcome to the Delegation Members track. Joining a delegation means standing among the three hundred and sixty equal voices representing your country or territory. You can contribute as a specialist in one of sixteen living arts, as a local host energizing your community, or as an independent juror voting fairly on mirror duos from other nations. Your profile is featured in your nation’s official digital pavilion, and your creations and votes directly help liberate Amazons. During the Games, delegation members will share videos visible to everyone, and once the first members are gathered, a collective international crowdfunding campaign will raise the funds together.',
      explanationCards: [
        {
          id: 'nm-1',
          kicker: 'Delegation',
          title: 'Your role',
          subtitle: 'Represent your territory among 360 equal voices.',
          imageUrl: EXP_IMAGES.nmRole,
          summary: 'Join the official 360-member delegation representing your territory.',
          points: [
            'Specialist: share your art or craft (storytelling, song, dance, fashion, cuisine…).',
            'Host: energize your local community and coordinate gatherings.',
            'Independent juror: vote fairly on mirror duos from other nations.',
          ],
          voiceScript:
            'Joining a delegation means standing among the three hundred and sixty equal voices representing your country, whether as an artist, a community host, or an independent juror.',
        },
        {
          id: 'nm-2',
          kicker: 'Delegation',
          title: 'What you gain',
          subtitle: 'A global stage and rare creative encounters.',
          imageUrl: EXP_IMAGES.nmBenefits,
          summary: 'A global stage and rare creative encounters.',
          points: [
            'Your profile featured inside your country’s official digital pavilion.',
            'Mirror duos connecting you with creators across continents.',
            'International recognition for your craft and heritage.',
          ],
          voiceScript:
            'Your profile shines inside your country’s official pavilion, connecting you through mirror duos with creators across continents and bringing international recognition to your craft.',
        },
        {
          id: 'nm-3',
          kicker: 'Delegation',
          title: 'Why join',
          subtitle: 'Share the most vibrant expressions of your culture.',
          imageUrl: EXP_IMAGES.whyDelegation,
          summary: 'Share the most vibrant expressions of your culture with the world.',
          points: [
            'Represent your country in a spirit of respect and dialogue.',
            'Help liberate Amazons directly through creations and fair votes.',
            'Be part of the founding generation from day one.',
          ],
          voiceScript:
            'This is your chance to share what is most alive in your culture. Your creations and fair votes directly help liberate Amazons from the very first generation of the Games.',
        },
        {
          id: 'nm-4',
          kicker: 'Delegation',
          title: 'How it works',
          subtitle: 'Shared videos and international crowdfunding.',
          imageUrl: EXP_IMAGES.nmHow,
          summary: 'Delegation videos will be visible to all before our collective global fundraiser.',
          points: [
            'During the Games, delegation members will share videos visible to everyone.',
            'Once the first members are gathered, a collective international crowdfunding campaign will raise the funds.',
            'Register today to reserve your place in the founding delegation.',
          ],
          voiceScript:
            'During the Games, delegation members will share videos that are visible to everyone on the platform. Once the first founding members are gathered, a collective international crowdfunding campaign will raise the funds together.',
        },
      ],
    },
    {
      id: 'SPONSOR',
      audioId: 'sp-0',
      firestoreRole: 'SPONSOR',
      imageUrl: JOIN_TRACK_IMAGES.SPONSOR,
      label: 'Sponsors',
      shortDesc: 'Support the Journey of the Egg and align your brand with a universal movement.',
      cta: 'Choose',
      showOrgField: true,
      overview:
        'As a sponsor, you bring the 24 stops of the Journey of the Egg and the national pavilions to life, aligning your brand with a positive, unifying global cultural narrative. Support a stop, a delegation, or the inaugural edition, host a Yony Place, and gain enduring visibility across communities and partners worldwide. During the Games, delegation videos will amplify every commitment alongside a collective international crowdfunding campaign once the first members are gathered.',
      voiceScript:
        'Welcome to the Sponsors track. Like hands of every color joined to bring light to the Egg, sponsors make the twenty-four stops of the Journey and national pavilions possible. You can support a specific stop, a delegation, or the inaugural edition, and even transform your venues into Yony Places. You gain meaningful, enduring visibility inside supported pavilions and across a global network of partners. During the Games, delegation members will share videos visible to everyone worldwide, and once the first members are gathered, a collective international crowdfunding campaign will mobilize the funds alongside our founding sponsors.',
      explanationCards: [
        {
          id: 'sp-1',
          kicker: 'Sponsors',
          title: 'Your role',
          subtitle: 'Bring the Journey of the Egg into the light.',
          imageUrl: EXP_IMAGES.spRole,
          summary: 'Enable the 24 stops of the Journey of the Egg and national pavilions.',
          points: [
            'Support a specific stop, a national delegation, or the inaugural edition.',
            'Connect your brand with a unifying, peaceful global cultural narrative.',
            'Turn your venues into welcoming Yony Places.',
          ],
          voiceScript:
            'Like hands gathered in light around the Egg, sponsors bring the twenty-four stops of the Journey and national pavilions to life, aligning their brand with a unifying global narrative.',
        },
        {
          id: 'sp-2',
          kicker: 'Sponsors',
          title: 'What you gain',
          subtitle: 'Meaningful, enduring, and measurable visibility.',
          imageUrl: EXP_IMAGES.spBenefits,
          summary: 'Meaningful, enduring, and measurable brand visibility.',
          points: [
            'Featured presence inside supported national pavilions and Journey stories.',
            'Authentic storytelling connecting your brand with local communities.',
            'Direct access to an international network of partners and patrons.',
          ],
          voiceScript:
            'Enjoy enduring, purposeful visibility inside supported pavilions and across the Journey, linking your brand authentically with local communities and global partners.',
        },
        {
          id: 'sp-3',
          kicker: 'Sponsors',
          title: 'Why join',
          subtitle: 'Invest in culture, cohesion, and lasting value.',
          imageUrl: EXP_IMAGES.whySponsor,
          summary: 'Invest in a cultural project built for cohesion and long-term value.',
          points: [
            'Back a biennial event designed to become a global milestone.',
            'Create tangible support for intercultural dialogue and local action.',
            'Demonstrate responsible leadership to audiences and teams.',
          ],
          voiceScript:
            'Supporting Yony Games demonstrates responsible, visionary leadership at the birth of a biennial event dedicated to intercultural dialogue.',
        },
        {
          id: 'sp-4',
          kicker: 'Sponsors',
          title: 'How it works',
          subtitle: 'Visible videos and collective global crowdfunding.',
          imageUrl: EXP_IMAGES.spHow,
          summary: 'Transparent global energy uniting delegation videos and international crowdfunding.',
          points: [
            'During the Games, delegation members will share videos visible to everyone.',
            'Once the first members are gathered, a collective international crowdfunding campaign will raise the funds.',
            'We design your tailored sponsorship alongside the founding leadership.',
          ],
          voiceScript:
            'During the Games, delegation members will share videos visible to everyone worldwide. Once the first members are gathered, a collective international crowdfunding campaign will raise the funds alongside our founding sponsors.',
        },
      ],
    },
    {
      id: 'YONY_ANGELS',
      audioId: 'ya-0',
      firestoreRole: 'SPONSOR',
      tagPrefix: '[Yony Angels]',
      showOrgField: true,
      imageUrl: JOIN_TRACK_IMAGES.YONY_ANGELS,
      label: 'Yony Angels',
      shortDesc: 'Investors and Business Angels highlighted among the sponsors.',
      cta: 'Choose',
      overview:
        'Yony Angels welcomes investors and Business Angels who want to back a global cultural movement from day one. By offering strategic, financial, or network support in the founding generation, you are officially highlighted among the sponsors, gain direct dialogue with founding leadership, and connect with creators and delegations worldwide. During the Games, visible delegation videos will bring momentum to life before a collective international crowdfunding campaign and a private call with the founder.',
      voiceScript:
        'Welcome to the Yony Angels track. This circle welcomes investors and Business Angels who believe in the universal reach of the Games from day one. By providing strategic, financial, or network support in the founding generation, you are officially highlighted among our sponsors, engage directly with founding leadership, and connect with entrepreneurs, creators, and delegations across continents. During the Games, delegation members will share videos visible worldwide. Once the first members are gathered, a collective international crowdfunding campaign will raise the funds, and a private conversation with the founder will present every opportunity to join Yony Angels.',
      explanationCards: [
        {
          id: 'ya-1',
          kicker: 'Yony Angels',
          title: 'Your role',
          subtitle: 'Back a global cultural movement from day one.',
          imageUrl: EXP_IMAGES.yaRole,
          summary: 'Join investors and Business Angels supporting the rise of Yony Games.',
          points: [
            'Provide strategic, financial, or network backing from the founding generation.',
            'Be highlighted among the official sponsors on the platform.',
            'Open doors to international partners, territories, and media.',
          ],
          voiceScript:
            'Yony Angels are investors and Business Angels who believe in the universal reach of the Games from day one. You are highlighted among our sponsors while opening key international doors.',
        },
        {
          id: 'ya-2',
          kicker: 'Yony Angels',
          title: 'What you gain',
          subtitle: 'Featured spotlight among the Games sponsors.',
          imageUrl: EXP_IMAGES.yaBenefits,
          summary: 'A privileged place inside the founding circle and sponsor recognition.',
          points: [
            'Official showcase of your name or structure among the sponsors.',
            'Direct dialogue with founding leadership on strategic milestones.',
            'Curated encounters with creators, founders, and global delegations.',
          ],
          voiceScript:
            'Your commitment earns a dedicated spotlight among our sponsors, direct dialogue with founding leadership, and curated encounters with creators and leaders worldwide.',
        },
        {
          id: 'ya-3',
          kicker: 'Yony Angels',
          title: 'Why join',
          subtitle: 'Unite investment vision with lasting cultural impact.',
          imageUrl: EXP_IMAGES.whyAngels,
          summary: 'Build a global creative ecosystem designed to grow every biennial cycle.',
          points: [
            'Enter early into a unifying intercontinental cultural brand.',
            'Support a model elevating local talent, youth, and dignity.',
            'Associate your name with a meaningful future milestone.',
          ],
          voiceScript:
            'Becoming a Yony Angel brings together visionary investment and lasting cultural impact inside a movement built to grow every biennial cycle.',
        },
        {
          id: 'ya-4',
          kicker: 'Yony Angels',
          title: 'How it works',
          subtitle: 'Delegation videos and global crowdfunding.',
          imageUrl: EXP_IMAGES.yaHow,
          summary: 'Visible community momentum followed by a collective international fundraiser.',
          points: [
            'During the Games, delegation members will share videos visible to everyone.',
            'Once the first members are gathered, a collective international crowdfunding campaign will raise the funds.',
            'A private call with the founder shares Yony Angels participation details.',
          ],
          voiceScript:
            'During the Games, delegation members will share videos visible to everyone. Once the first members are gathered, a collective international crowdfunding campaign will raise the funds. A private conversation with the founder will introduce every Yony Angels opportunity.',
        },
      ],
    },
    {
      id: 'CULTURE',
      audioId: 'cu-0',
      firestoreRole: 'PARTNER_CULTURE',
      tagPrefix: '[Culture]',
      showOrgField: true,
      imageUrl: JOIN_TRACK_IMAGES.CULTURE,
      label: 'Culture',
      shortDesc: 'Artists, museums, festivals, partner venues (Yony Places), and cultural media.',
      cta: 'Choose',
      overview:
        'The Culture track connects artists, museums, festivals, cultural media, and partner venues bringing the living arts of the Games directly to audiences. Share a performance or exhibition, or open a Yony Place where visitors leave testimonies, placing your venue on our international map and sparking collaborations across 24 territories. During the Games, delegation videos will carry your stories globally before a collective international crowdfunding campaign.',
      voiceScript:
        'Welcome to the Culture track. It brings together artists, museums, festivals, cultural media, and partner venues that keep the living memory of the Games close to communities. You can share an exhibition or performance, or open a Yony Place where visitors leave living testimonies. Your venue joins our international map, opening collaborations across twenty-four territories and bridging ancestral heritage with contemporary creation. During the Games, delegation members will share videos visible worldwide, followed by a collective international crowdfunding campaign once the first members are gathered.',
      explanationCards: [
        {
          id: 'cu-1',
          kicker: 'Culture',
          title: 'Your role',
          subtitle: 'Bring living memory and arts closer to audiences.',
          imageUrl: EXP_IMAGES.cuRole,
          summary: 'Bring the living memory and arts of the Games directly to audiences.',
          points: [
            'Share a performance, exhibition, craft showcase, or heritage story.',
            'Host a partner venue (Yony Place) where visitors leave living testimonies.',
            'Amplify local creators and encounters across your network.',
          ],
          voiceScript:
            'Artists, museums, festivals, and cultural media bring the living memory of the Games directly to communities, hosting encounters and Yony Places where every visitor has a voice.',
        },
        {
          id: 'cu-2',
          kicker: 'Culture',
          title: 'What you gain',
          subtitle: 'New audiences and global cultural exchange.',
          imageUrl: EXP_IMAGES.cuBenefits,
          summary: 'New audiences and worldwide cultural exchange.',
          points: [
            'Your venue or program highlighted on the international map.',
            'Cross-border collaborations across 24 territories.',
            'Ongoing documentary stories and shared living archives.',
          ],
          voiceScript:
            'Your venue joins our international map, opening collaborations with artists across twenty-four territories and weaving a shared living archive.',
        },
        {
          id: 'cu-3',
          kicker: 'Culture',
          title: 'Why join',
          subtitle: 'Keep living heritage and transmission thriving.',
          imageUrl: EXP_IMAGES.whyCulture,
          summary: 'Keep living heritage and intergenerational transmission thriving.',
          points: [
            'Bridge ancestral wisdom with contemporary artistic expression.',
            'Offer welcoming spaces of pride and discovery for younger generations.',
            'Co-create a free, respectful shared human memory.',
          ],
          voiceScript:
            'By joining, you bridge ancestral wisdom and contemporary creativity, giving younger generations welcoming spaces of pride and belonging.',
        },
        {
          id: 'cu-4',
          kicker: 'Culture',
          title: 'How it works',
          subtitle: 'Shared videos and international crowdfunding.',
          imageUrl: EXP_IMAGES.cuHow,
          summary: 'Visible cultural videos followed by a collective global crowdfunding campaign.',
          points: [
            'During the Games, delegation members will share videos visible to everyone.',
            'Once the first members are gathered, a collective international crowdfunding campaign will raise the funds.',
            'We shape practical synergies around your cultural calendar.',
          ],
          voiceScript:
            'During the Games, delegation members will share videos visible to everyone worldwide. Once the first members are gathered, a collective international crowdfunding campaign will raise the funds to bring these exchanges to life.',
        },
      ],
    },
    {
      id: 'PROJECT',
      audioId: 'pr-0',
      firestoreRole: 'PARTNER_CULTURE',
      tagPrefix: '[Projet]',
      showOrgField: true,
      imageUrl: JOIN_TRACK_IMAGES.PROJECT,
      label: 'Projects',
      shortDesc: 'Social, ecological, educational, and innovation initiatives creating real impact.',
      cta: 'Choose',
      overview:
        'The Projects track connects cultural celebration with concrete initiatives shaping daily life: ecology, education, craft, health, and social innovation. Your initiative receives a dedicated showcase inside your nation’s pavilion, bringing warm introductions to sponsors, Yony Angels, and engaged citizens. During the Games, delegation videos will highlight the people behind your work before a collective international crowdfunding campaign.',
      voiceScript:
        'Welcome to the Projects track. Designed for social, ecological, educational, craft, and innovation initiatives, it links the beauty of the Games to tangible daily change. Your project gains a dedicated showcase inside your country’s pavilion and warm introductions to sponsors, Yony Angels, and engaged citizens. During the Games, delegation members will share videos visible worldwide to spotlight your solutions, and once the first members are gathered, a collective international crowdfunding campaign will raise the funds to support the movement.',
      explanationCards: [
        {
          id: 'pr-1',
          kicker: 'Projects',
          title: 'Your role',
          subtitle: 'Bring concrete impact initiatives into the Games.',
          imageUrl: EXP_IMAGES.prRole,
          summary: 'Bring concrete initiatives serving humanity and nature into the Games.',
          points: [
            'Present a local or global project (ecology, education, craft, health…).',
            'Share milestones, needs, and the people driving your work.',
            'Inspire other territories with practical, sustainable solutions.',
          ],
          voiceScript:
            'Social, ecological, educational, and innovation projects link cultural celebration with concrete daily change, inspiring sustainable solutions across territories.',
        },
        {
          id: 'pr-2',
          kicker: 'Projects',
          title: 'What you gain',
          subtitle: 'Visibility among sponsors, Angels, and citizens.',
          imageUrl: EXP_IMAGES.prBenefits,
          summary: 'Positive visibility among sponsors, Angels, and engaged citizens.',
          points: [
            'A dedicated showcase inside your nation’s pavilion.',
            'Warm introductions to aligned sponsors, Yony Angels, and partners.',
            'Stronger credibility through authentic storytelling.',
          ],
          voiceScript:
            'Your project gains a dedicated showcase inside your country’s pavilion and warm introductions to aligned sponsors, Yony Angels, and engaged citizens.',
        },
        {
          id: 'pr-3',
          kicker: 'Projects',
          title: 'Why join',
          subtitle: 'Highlight the solutions already shaping tomorrow.',
          imageUrl: EXP_IMAGES.whyProject,
          summary: 'Connect cultural celebration with meaningful daily change.',
          points: [
            'Highlight real initiatives already shaping tomorrow’s world.',
            'Build alliances among changemakers across continents.',
            'Anchor Yony Games inside a lasting, useful ecosystem.',
          ],
          voiceScript:
            'You shine light on solutions already shaping tomorrow and forge meaningful alliances with changemakers across continents.',
        },
        {
          id: 'pr-4',
          kicker: 'Projects',
          title: 'How it works',
          subtitle: 'Shared videos and international crowdfunding.',
          imageUrl: EXP_IMAGES.prHow,
          summary: 'Project stories shared in video before our collective international fundraiser.',
          points: [
            'During the Games, delegation members will share videos visible to everyone.',
            'Once the first members are gathered, a collective international crowdfunding campaign will raise the funds.',
            'Confirm this track so our team can gather your key project highlights.',
          ],
          voiceScript:
            'During the Games, delegation members will share videos visible to everyone worldwide. Once the first members are gathered, a collective international crowdfunding campaign will raise the funds to support the movement.',
        },
      ],
    },
  ],
  es: [
    {
      id: 'YONY_STAR',
      audioId: 'ys-0',
      firestoreRole: 'YONY_STAR',
      imageUrl: JOIN_TRACK_IMAGES.YONY_STAR,
      label: 'Yony Stars',
      shortDesc: 'Encarna a una de las 360 Amazonas y lleva su voz al mundo real.',
      cta: 'Elegir',
      overview:
        'Ser Yony Star es dar un rostro humano a una de las 360 Amazonas de los Juegos de Yony y representar con autenticidad a una heroína cultural ante tu comunidad. Participarás en anuncios oficiales, testimonios en video y encuentros locales, con un espacio editorial destacado en una red mundial de 360 mujeres comprometidas. Durante los Juegos, las delegaciones compartirán videos visibles para todos, antes de una campaña de financiación colaborativa colectiva e internacional.',
      voiceScript:
        'Bienvenida al recorrido Yony Stars. Ser Yony Star es dar un rostro humano a una de las trescientas sesenta Amazonas de los Juegos de Yony, representando con autenticidad a una heroína cultural ante tu comunidad mediante videos, anuncios y encuentros locales, con total libertad. Tendrás un espacio editorial destacado en una red mundial de trescientas sesenta mujeres comprometidas y apoyo creativo para tus propios proyectos. Durante los Juegos, las delegaciones compartirán videos visibles para todos, y una vez reunidos los primeros miembros, una campaña de financiación colaborativa colectiva e internacional reunirá los fondos.',
      explanationCards: [
        {
          id: 'ys-1',
          kicker: 'Yony Stars',
          title: 'Tu rol',
          subtitle: 'Ser el rostro real de una de las 360 Amazonas.',
          imageUrl: EXP_IMAGES.ysRole,
          summary: 'Ser el rostro real de una de las 360 Amazonas de los Juegos de Yony.',
          points: [
            'Representar con autenticidad a una heroína cultural ante tu comunidad.',
            'Participar en anuncios, testimonios en video y encuentros locales.',
            'Llevar un mensaje inspirador con libertad y calidez.',
          ],
          voiceScript:
            'Ser Yony Star es dar un rostro humano a una de las trescientas sesenta Amazonas de los Juegos de Yony, representando con autenticidad a una heroína cultural ante tu comunidad.',
        },
        {
          id: 'ys-2',
          kicker: 'Yony Stars',
          title: 'Qué obtienes',
          subtitle: 'Proyección internacional en torno a tu trayectoria.',
          imageUrl: EXP_IMAGES.ysBenefits,
          summary: 'Proyección internacional construida en torno a tu trayectoria.',
          points: [
            'Un espacio editorial destacado en la plataforma y redes oficiales.',
            'Una red mundial de 360 mujeres comprometidas en diversos territorios.',
            'Acompañamiento creativo para compartir tu voz y tus proyectos.',
          ],
          voiceScript:
            'Tendrás un espacio editorial destacado y formarás parte de una red mundial de trescientas sesenta mujeres comprometidas, con apoyo creativo para tus propios proyectos.',
        },
        {
          id: 'ys-3',
          kicker: 'Yony Stars',
          title: 'Por qué participar',
          subtitle: 'Situar la fuerza femenina en el centro del relato.',
          imageUrl: EXP_IMAGES.whyYonyStar,
          summary: 'Equilibrar los relatos del mundo situando lo femenino en el centro.',
          points: [
            'Impulsar una narrativa positiva que honra las culturas y la dignidad.',
            'Convertir una leyenda simbólica en inspiración concreta.',
            'Dejar huella en un encuentro mundial bienal.',
          ],
          voiceScript:
            'Participar ayuda a equilibrar las historias del mundo y convierte una leyenda simbólica en inspiración viva para las nuevas generaciones.',
        },
        {
          id: 'ys-4',
          kicker: 'Yony Stars',
          title: 'Cómo funciona',
          subtitle: 'Videos visibles y financiación colaborativa mundial.',
          imageUrl: EXP_IMAGES.how,
          summary: 'Videos compartidos durante los Juegos y una campaña internacional colectiva.',
          points: [
            'Valida tu interés y el equipo fundador te contactará personalmente.',
            'Durante los Juegos, los miembros de las delegaciones compartirán videos visibles para todos.',
            'Una vez reunidos los primeros miembros, una campaña de financiación colaborativa colectiva e internacional reunirá los fondos.',
          ],
          voiceScript:
            'Durante los Juegos, los miembros de las delegaciones compartirán videos visibles para todos. Y una vez reunidos los primeros miembros, una campaña de financiación colaborativa colectiva e internacional permitirá reunir los fondos.',
        },
      ],
    },
    {
      id: 'NATION_MEMBER',
      audioId: 'nm-0',
      firestoreRole: 'NATION_MEMBER',
      imageUrl: JOIN_TRACK_IMAGES.NATION_MEMBER,
      label: 'Miembros de delegación',
      shortDesc: 'Especialistas en 16 artes, animadores o jurados de tu territorio.',
      cta: 'Elegir',
      overview:
        'Unirte a una delegación es formar parte de las 360 voces iguales que representan a tu país o territorio como especialista de una de las 16 artes vivas, animador local o jurado independiente. Tu perfil brillará en el pabellón digital de tu nación y tus creaciones y votos ayudarán directamente a liberar Amazonas. Durante los Juegos se compartirán videos visibles para todos, seguidos de una campaña de financiación colaborativa colectiva e internacional.',
      voiceScript:
        'Bienvenido al recorrido Miembros de delegación. Unirte a una delegación es integrar las trescientas sesenta voces iguales que representan a tu país o territorio, como especialista en una de las dieciséis artes vivas, animador comunitario o jurado independiente. Tu perfil destacará en el pabellón digital de tu nación y ayudarás directamente a liberar Amazonas. Durante los Juegos se compartirán videos visibles para todos, y una vez reunidos los primeros miembros, una campaña de financiación colaborativa colectiva e internacional reunirá los fondos.',
      explanationCards: [
        {
          id: 'nm-1',
          kicker: 'Delegación',
          title: 'Tu rol',
          subtitle: 'Integrar las 360 voces oficiales de tu país.',
          imageUrl: EXP_IMAGES.nmRole,
          summary: 'Integrar la delegación oficial de 360 voces de tu país.',
          points: [
            'Especialista: compartir tu arte o saber (cuento, canto, danza, moda, cocina…).',
            'Animador/a: movilizar tu comunidad y dinamizar encuentros.',
            'Jurado independiente: votar con equidad sobre otros países.',
          ],
          voiceScript:
            'Unirte a una delegación es formar parte de las trescientas sesenta voces que representan a tu país, como especialista, animador o jurado independiente.',
        },
        {
          id: 'nm-2',
          kicker: 'Delegación',
          title: 'Qué obtienes',
          subtitle: 'Un escenario global y encuentros creativos únicos.',
          imageUrl: EXP_IMAGES.nmBenefits,
          summary: 'Un escenario global y encuentros creativos únicos.',
          points: [
            'Tu perfil destacado en el pabellón digital de tu nación.',
            'Dúos en espejo con creadores de otros continentes.',
            'Reconocimiento internacional de tu disciplina.',
          ],
          voiceScript:
            'Tu perfil brillará en el pabellón digital de tu país, conectándote en dúos en espejo con creadores de otros continentes.',
        },
        {
          id: 'nm-3',
          kicker: 'Delegación',
          title: 'Por qué participar',
          subtitle: 'Hacer brillar lo más vivo de tu cultura.',
          imageUrl: EXP_IMAGES.whyDelegation,
          summary: 'Hacer brillar lo más vivo y valioso de tu cultura.',
          points: [
            'Representar a tu país con orgullo y espíritu de diálogo.',
            'Contribuir a liberar Amazonas mediante creaciones y votos.',
            'Ser parte de la primera generación fundadora.',
          ],
          voiceScript:
            'Es la oportunidad de mostrar lo más vivo de tu cultura y ayudar directamente a liberar Amazonas desde la primera generación.',
        },
        {
          id: 'nm-4',
          kicker: 'Delegación',
          title: 'Cómo funciona',
          subtitle: 'Videos visibles y financiación colaborativa mundial.',
          imageUrl: EXP_IMAGES.nmHow,
          summary: 'Videos compartidos y una gran campaña colaborativa internacional.',
          points: [
            'Durante los Juegos, los miembros de las delegaciones compartirán videos visibles para todos.',
            'Una vez reunidos los primeros miembros, una campaña de financiación colaborativa colectiva e internacional reunirá los fondos.',
            'Envía tu ficha hoy para formar parte de tu delegación fundadora.',
          ],
          voiceScript:
            'Durante los Juegos, los miembros de las delegaciones compartirán videos visibles para todos. Una vez reunidos los primeros miembros, una campaña de financiación colaborativa colectiva e internacional reunirá los fondos.',
        },
      ],
    },
    {
      id: 'SPONSOR',
      audioId: 'sp-0',
      firestoreRole: 'SPONSOR',
      imageUrl: JOIN_TRACK_IMAGES.SPONSOR,
      label: 'Patrocinadores',
      shortDesc: 'Apoya el Viaje del Huevo y une tu marca a una obra universal.',
      cta: 'Elegir',
      showOrgField: true,
      overview:
        'Como patrocinador, haces posibles las 24 etapas del Viaje del Huevo y los pabellones nacionales, uniendo tu marca a un relato cultural global, positivo y humano. Puedes apoyar una etapa, una delegación o la edición inaugural, crear Yony Places y obtener una visibilidad duradera junto a aliados de todo el mundo. Durante los Juegos, los videos de las delegaciones darán eco a cada apoyo, junto a una campaña de financiación colaborativa colectiva e internacional.',
      voiceScript:
        'Bienvenido al recorrido Patrocinadores. Como manos de todos los colores reunidas para iluminar el Huevo, los patrocinadores hacen posibles las veinticuatro etapas del Viaje y los pabellones nacionales. Puedes apoyar una etapa, una delegación o la edición inaugural y convertir tus espacios en Yony Places, obteniendo una visibilidad duradera y auténtica. Durante los Juegos, las delegaciones compartirán videos visibles para todos, y una vez reunidos los primeros miembros, una campaña de financiación colaborativa colectiva e internacional movilizará los fondos junto a nuestros patrocinadores.',
      explanationCards: [
        {
          id: 'sp-1',
          kicker: 'Patrocinadores',
          title: 'Tu rol',
          subtitle: 'Iluminar las 24 etapas del Viaje del Huevo.',
          imageUrl: EXP_IMAGES.spRole,
          summary: 'Hacer posibles las 24 etapas del Viaje del Huevo y los pabellones.',
          points: [
            'Apoyar una etapa, una delegación nacional o la edición inaugural.',
            'Asociar tu marca a un relato cultural positivo y global.',
            'Convertir tus espacios en Yony Places.',
          ],
          voiceScript:
            'Como manos unidas iluminando el Huevo, los patrocinadores hacen posibles las veinticuatro etapas del Viaje y los pabellones nacionales.',
        },
        {
          id: 'sp-2',
          kicker: 'Patrocinadores',
          title: 'Qué obtienes',
          subtitle: 'Visibilidad cuidada, duradera y con propósito.',
          imageUrl: EXP_IMAGES.spBenefits,
          summary: 'Visibilidad cuidada, duradera y con propósito.',
          points: [
            'Presencia destacada en el pabellón nacional y el Viaje.',
            'Historias auténticas que conectan tu marca con las comunidades.',
            'Acceso a una red internacional de aliados y mecenas.',
          ],
          voiceScript:
            'Tu marca gana una visibilidad duradera y con propósito, conectando de forma auténtica con las comunidades y aliados internacionales.',
        },
        {
          id: 'sp-3',
          kicker: 'Patrocinadores',
          title: 'Por qué participar',
          subtitle: 'Invertir en cultura, cohesión y futuro compartido.',
          imageUrl: EXP_IMAGES.whySponsor,
          summary: 'Invertir en cultura, cohesión y futuro compartido.',
          points: [
            'Respaldar un encuentro bienal de alcance mundial.',
            'Generar impacto real en el diálogo intercultural.',
            'Reforzar un liderazgo responsable y humano.',
          ],
          voiceScript:
            'Respaldar los Juegos refleja un liderazgo responsable y visionario en el nacimiento de un encuentro cultural bienal de alcance mundial.',
        },
        {
          id: 'sp-4',
          kicker: 'Patrocinadores',
          title: 'Cómo funciona',
          subtitle: 'Videos visibles y campaña colaborativa internacional.',
          imageUrl: EXP_IMAGES.spHow,
          summary: 'Impulso visible en video y financiación colaborativa mundial.',
          points: [
            'Durante los Juegos, los miembros de las delegaciones compartirán videos visibles para todos.',
            'Una vez reunidos los primeros miembros, una campaña de financiación colaborativa colectiva e internacional reunirá los fondos.',
            'Coordinamos una reunión privada para diseñar tu patrocinio a medida.',
          ],
          voiceScript:
            'Durante los Juegos, los miembros de las delegaciones compartirán videos visibles para todos. Una vez reunidos los primeros miembros, una campaña de financiación colaborativa colectiva e internacional reunirá los fondos junto a nuestros patrocinadores.',
        },
      ],
    },
    {
      id: 'YONY_ANGELS',
      audioId: 'ya-0',
      firestoreRole: 'SPONSOR',
      tagPrefix: '[Yony Angels]',
      showOrgField: true,
      imageUrl: JOIN_TRACK_IMAGES.YONY_ANGELS,
      label: 'Yony Angels',
      shortDesc: 'Inversores y Business Angels destacados entre los patrocinadores.',
      cta: 'Elegir',
      overview:
        'Yony Angels reúne a inversores y Business Angels que respaldan desde el inicio un movimiento cultural mundial diseñado para crecer ciclo tras ciclo. Con apoyo estratégico, financiero o de red, apareces destacado entre los patrocinadores oficiales, dialogas directamente con la dirección fundadora y conectas con creadores y delegaciones de todos los continentes. Durante los Juegos, los videos de las delegaciones harán visible esta energía, antes de la campaña colaborativa internacional y una llamada privada con el fundador.',
      voiceScript:
        'Bienvenido al recorrido Yony Angels. Este círculo reúne a inversores y Business Angels que creen desde el primer día en un movimiento cultural mundial llamado a crecer ciclo tras ciclo. Con apoyo estratégico, financiero o de red, apareces destacado entre los patrocinadores oficiales, dialogas con la dirección fundadora y conectas con talentos y delegaciones de todos los continentes. Durante los Juegos, las delegaciones compartirán videos visibles para todos. Una vez reunidos los primeros miembros, una campaña de financiación colaborativa colectiva e internacional reunirá los fondos, y una conversación privada con el fundador te presentará todos los detalles.',
      explanationCards: [
        {
          id: 'ya-1',
          kicker: 'Yony Angels',
          title: 'Tu rol',
          subtitle: 'Impulsar desde el inicio un movimiento global.',
          imageUrl: EXP_IMAGES.yaRole,
          summary: 'Unirte al círculo de inversores y Business Angels que respaldan los Juegos.',
          points: [
            'Aportar apoyo estratégico, financiero o de red desde la primera generación.',
            'Aparecer destacado entre los patrocinadores oficiales en la plataforma.',
            'Abrir puertas a aliados, territorios y medios internacionales.',
          ],
          voiceScript:
            'Los Yony Angels son los inversores y Business Angels que impulsan el proyecto desde el primer día, destacados entre nuestros patrocinadores oficiales.',
        },
        {
          id: 'ya-2',
          kicker: 'Yony Angels',
          title: 'Qué obtienes',
          subtitle: 'Un lugar destacado entre los patrocinadores.',
          imageUrl: EXP_IMAGES.yaBenefits,
          summary: 'Reconocimiento privilegiado dentro del círculo fundador.',
          points: [
            'Presencia destacada de tu nombre o entidad entre los patrocinadores.',
            'Contacto directo con la dirección fundadora sobre el avance estratégico.',
            'Encuentros con creadores, emprendedores y delegaciones de todo el mundo.',
          ],
          voiceScript:
            'Obtienes reconocimiento destacado entre los patrocinadores, diálogo directo con la dirección fundadora y encuentros con talentos de todo el mundo.',
        },
        {
          id: 'ya-3',
          kicker: 'Yony Angels',
          title: 'Por qué participar',
          subtitle: 'Unir visión inversora e impacto cultural duradero.',
          imageUrl: EXP_IMAGES.whyAngels,
          summary: 'Construir un ecosistema creativo global que crece en cada ciclo.',
          points: [
            'Sumarte temprano a una marca cultural intercontinental.',
            'Apoyar un modelo que impulsa el talento local y la dignidad.',
            'Asociar tu firma a una obra de futuro.',
          ],
          voiceScript:
            'Unirte a los Yony Angels combina visión inversora e impacto cultural duradero en un encuentro diseñado para crecer ciclo tras ciclo.',
        },
        {
          id: 'ya-4',
          kicker: 'Yony Angels',
          title: 'Cómo funciona',
          subtitle: 'Videos visibles y campaña colaborativa mundial.',
          imageUrl: EXP_IMAGES.yaHow,
          summary: 'Energía visible en video seguida de una campaña colectiva internacional.',
          points: [
            'Durante los Juegos, los miembros de las delegaciones compartirán videos visibles para todos.',
            'Una vez reunidos los primeros miembros, una campaña de financiación colaborativa colectiva e internacional reunirá los fondos.',
            'Una conversación privada con el fundador te presentará las modalidades Yony Angels.',
          ],
          voiceScript:
            'Durante los Juegos, los miembros de las delegaciones compartirán videos visibles para todos. Una vez reunidos los primeros miembros, una campaña de financiación colaborativa colectiva e internacional reunirá los fondos.',
        },
      ],
    },
    {
      id: 'CULTURE',
      audioId: 'cu-0',
      firestoreRole: 'PARTNER_CULTURE',
      tagPrefix: '[Culture]',
      showOrgField: true,
      imageUrl: JOIN_TRACK_IMAGES.CULTURE,
      label: 'Cultura',
      shortDesc: 'Artistas, museos, festivales, Yony Places y medios culturales.',
      cta: 'Elegir',
      overview:
        'El recorrido Cultura conecta a artistas, museos, festivales, medios culturales y Yony Places que acercan las artes vivas de los Juegos a cada comunidad. Propón obras o exposiciones, abre un espacio para recoger testimonios e inscríbete en el mapa internacional para colaborar entre los 24 territorios. Durante los Juegos, los videos de las delegaciones difundirán tus relatos antes de la campaña colaborativa internacional.',
      voiceScript:
        'Bienvenido al recorrido Cultura. Reúne a artistas, museos, festivales, medios culturales y Yony Places que hacen vivir la memoria y las artes de los Juegos cerca de cada comunidad. Puedes proponer exposiciones o espectáculos, o abrir una Yony Place para recoger testimonios, entrando en el mapa internacional para colaborar entre veinticuatro territorios. Durante los Juegos, las delegaciones compartirán videos visibles para todos, seguidos de una campaña de financiación colaborativa colectiva e internacional.',
      explanationCards: [
        {
          id: 'cu-1',
          kicker: 'Cultura',
          title: 'Tu rol',
          subtitle: 'Dar vida a la memoria y las artes junto al público.',
          imageUrl: EXP_IMAGES.cuRole,
          summary: 'Dar vida a la memoria y las artes junto al público.',
          points: [
            'Proponer obras, exposiciones, espectáculos o relatos patrimoniales.',
            'Abrir un espacio aliado (Yony Place) para recoger testimonios.',
            'Difundir encuentros y talentos locales.',
          ],
          voiceScript:
            'Artistas, museos, festivales y medios culturales dan vida a la memoria de los Juegos cerca de cada comunidad.',
        },
        {
          id: 'cu-2',
          kicker: 'Cultura',
          title: 'Qué obtienes',
          subtitle: 'Nuevos públicos y alianzas culturales globales.',
          imageUrl: EXP_IMAGES.cuBenefits,
          summary: 'Nuevos públicos y alianzas culturales internacionales.',
          points: [
            'Tu espacio destacado en el mapa mundial de los Juegos.',
            'Colaboraciones con artistas de los 24 territorios.',
            'Contenidos documentales y memoria viva compartida.',
          ],
          voiceScript:
            'Tu espacio forma parte del mapa mundial, abriendo colaboraciones artísticas entre veinticuatro territorios.',
        },
        {
          id: 'cu-3',
          kicker: 'Cultura',
          title: 'Por qué participar',
          subtitle: 'Celebrar las culturas vivas y su transmisión.',
          imageUrl: EXP_IMAGES.whyCulture,
          summary: 'Proteger y celebrar las culturas vivas y su transmisión.',
          points: [
            'Tender puentes entre tradición y creación contemporánea.',
            'Ofrecer espacios de encuentro y orgullo a la juventud.',
            'Tejer una memoria humana respetuosa y abierta.',
          ],
          voiceScript:
            'Tiendes puentes reales entre saberes ancestrales y creación contemporánea, ofreciendo orgullo y pertenencia a la juventud.',
        },
        {
          id: 'cu-4',
          kicker: 'Cultura',
          title: 'Cómo funciona',
          subtitle: 'Videos visibles y campaña colaborativa mundial.',
          imageUrl: EXP_IMAGES.cuHow,
          summary: 'Videos culturales visibles y financiación colaborativa internacional.',
          points: [
            'Durante los Juegos, los miembros de las delegaciones compartirán videos visibles para todos.',
            'Una vez reunidos los primeros miembros, una campaña de financiación colaborativa colectiva e internacional reunirá los fondos.',
            'Definimos juntos las sinergias adaptadas a tu calendario.',
          ],
          voiceScript:
            'Durante los Juegos, los miembros de las delegaciones compartirán videos visibles para todos. Una vez reunidos los primeros miembros, una campaña de financiación colaborativa colectiva e internacional reunirá los fondos.',
        },
      ],
    },
    {
      id: 'PROJECT',
      audioId: 'pr-0',
      firestoreRole: 'PARTNER_CULTURE',
      tagPrefix: '[Projet]',
      showOrgField: true,
      imageUrl: JOIN_TRACK_IMAGES.PROJECT,
      label: 'Proyectos',
      shortDesc: 'Iniciativas sociales, ecológicas, educativas o de innovación con impacto.',
      cta: 'Elegir',
      overview:
        'El recorrido Proyectos une la celebración cultural con soluciones reales en ecología, educación, oficios, salud o innovación social. Tu iniciativa contará con una vitrina dedicada en el pabellón digital de tu país, conectando con patrocinadores, Yony Angels y ciudadanos comprometidos. Durante los Juegos, los videos de las delegaciones mostrarán tu trabajo antes de una campaña de financiación colaborativa colectiva e internacional.',
      voiceScript:
        'Bienvenido al recorrido Proyectos. Pensado para iniciativas sociales, ecológicas, educativas o de innovación, conecta la celebración cultural con soluciones reales que transforman el día a día. Tu iniciativa tendrá un espacio dedicado en el pabellón digital de tu país y conexiones con patrocinadores, Yony Angels y ciudadanos comprometidos. Durante los Juegos, las delegaciones compartirán videos visibles para todos, y una vez reunidos los primeros miembros, una campaña de financiación colaborativa colectiva e internacional reunirá los fondos.',
      explanationCards: [
        {
          id: 'pr-1',
          kicker: 'Proyectos',
          title: 'Tu rol',
          subtitle: 'Integrar una acción concreta al servicio de la vida.',
          imageUrl: EXP_IMAGES.prRole,
          summary: 'Integrar una acción concreta al servicio de las personas y el planeta.',
          points: [
            'Presentar tu proyecto (ecología, educación, oficio, salud…).',
            'Compartir logros, necesidades y rostros del equipo.',
            'Inspirar soluciones replicables en otros territorios.',
          ],
          voiceScript:
            'Las iniciativas sociales, ecológicas y educativas conectan la celebración cultural con soluciones reales para la vida cotidiana.',
        },
        {
          id: 'pr-2',
          kicker: 'Proyectos',
          title: 'Qué obtienes',
          subtitle: 'Visibilidad ante patrocinadores, Angels y aliados.',
          imageUrl: EXP_IMAGES.prBenefits,
          summary: 'Visibilidad positiva ante patrocinadores y aliados.',
          points: [
            'Una ficha destacada en el pabellón digital de tu país.',
            'Conexiones con mecenas, Yony Angels e instituciones.',
            'Mayor credibilidad a través de relatos reales.',
          ],
          voiceScript:
            'Tu iniciativa cuenta con un espacio destacado en el pabellón digital de tu país y conexiones con patrocinadores y Yony Angels.',
        },
        {
          id: 'pr-3',
          kicker: 'Proyectos',
          title: 'Por qué participar',
          subtitle: 'Mostrar soluciones que ya construyen el mañana.',
          imageUrl: EXP_IMAGES.whyProject,
          summary: 'Unir celebración cultural y transformación cotidiana.',
          points: [
            'Mostrar soluciones que ya construyen el mañana.',
            'Multiplicar alianzas entre continentes.',
            'Sostener un ecosistema útil y duradero.',
          ],
          voiceScript:
            'Das luz a soluciones concretas que ya construyen el mañana y multiplicas alianzas entre continentes.',
        },
        {
          id: 'pr-4',
          kicker: 'Proyectos',
          title: 'Cómo funciona',
          subtitle: 'Videos visibles y campaña colaborativa mundial.',
          imageUrl: EXP_IMAGES.prHow,
          summary: 'Relatos en video visibles y financiación colaborativa internacional.',
          points: [
            'Durante los Juegos, los miembros de las delegaciones compartirán videos visibles para todos.',
            'Una vez reunidos los primeros miembros, una campaña de financiación colaborativa colectiva e internacional reunirá los fondos.',
            'Valida este recorrido para compartir los puntos clave de tu proyecto.',
          ],
          voiceScript:
            'Durante los Juegos, los miembros de las delegaciones compartirán videos visibles para todos. Una vez reunidos los primeros miembros, una campaña de financiación colaborativa colectiva e internacional reunirá los fondos.',
        },
      ],
    },
  ],
  pt: [
    {
      id: 'YONY_STAR',
      audioId: 'ys-0',
      firestoreRole: 'YONY_STAR',
      imageUrl: JOIN_TRACK_IMAGES.YONY_STAR,
      label: 'Yony Stars',
      shortDesc: 'Encarne uma das 360 Amazonas e leve sua voz ao mundo real.',
      cta: 'Escolher',
      overview:
        'Ser uma Yony Star é dar rosto humano a uma das 360 Amazonas dos Jogos de Yony e representar uma heroína cultural com autenticidade junto à sua comunidade. Você participa de anúncios oficiais, vídeos e encontros locais, com destaque editorial internacional em uma rede global de 360 mulheres engajadas. Durante os Jogos, as delegações compartilharão vídeos visíveis para todos, seguidos de uma campanha de financiamento coletivo internacional.',
      voiceScript:
        'Bem-vinda ao percurso Yony Stars. Ser uma Yony Star é dar rosto humano a uma das trezentas e sessenta Amazonas dos Jogos de Yony, representando uma heroína cultural com autenticidade junto à sua comunidade por meio de vídeos, anúncios e encontros locais. Você recebe destaque editorial na plataforma oficial e integra uma rede mundial de trezentas e sessenta mulheres engajadas com apoio criativo. Durante os Jogos, as delegações compartilharão vídeos visíveis para todos, e assim que os primeiros membros estiverem reunidos, uma campanha de financiamento coletivo internacional reunirá os fundos.',
      explanationCards: [
        {
          id: 'ys-1',
          kicker: 'Yony Stars',
          title: 'Seu papel',
          subtitle: 'Ser o rosto humano de uma das 360 Amazonas.',
          imageUrl: EXP_IMAGES.ysRole,
          summary: 'Ser o rosto humano de uma das 360 Amazonas dos Jogos de Yony.',
          points: [
            'Representar com autenticidade uma heroína cultural.',
            'Participar de anúncios, vídeos e encontros locais.',
            'Levar uma mensagem inspiradora com liberdade e afeto.',
          ],
          voiceScript:
            'Ser uma Yony Star é dar rosto humano a uma das trezentas e sessenta Amazonas dos Jogos de Yony, representando uma heroína cultural junto à sua comunidade.',
        },
        {
          id: 'ys-2',
          kicker: 'Yony Stars',
          title: 'O que você ganha',
          subtitle: 'Visibilidade internacional para sua história.',
          imageUrl: EXP_IMAGES.ysBenefits,
          summary: 'Visibilidade internacional construída em torno da sua história.',
          points: [
            'Destaque editorial na plataforma e redes oficiais.',
            'Uma rede mundial de 360 mulheres engajadas.',
            'Apoio criativo para contar sua própria trajetória.',
          ],
          voiceScript:
            'Você recebe destaque editorial na plataforma oficial e integra uma rede mundial de trezentas e sessenta mulheres engajadas.',
        },
        {
          id: 'ys-3',
          kicker: 'Yony Stars',
          title: 'Por que participar',
          subtitle: 'Colocar a força feminina no centro das narrativas.',
          imageUrl: EXP_IMAGES.whyYonyStar,
          summary: 'Reequilibrar narrativas globais colocando a força feminina no centro.',
          points: [
            'Contribuir para um relato positivo sobre culturas e dignidade.',
            'Transformar uma lenda poética em inspiração real.',
            'Deixar sua marca em um encontro mundial bienal.',
          ],
          voiceScript:
            'Participar ajuda a reequilibrar narrativas globais e transforma uma lenda poética em inspiração viva para os jovens.',
        },
        {
          id: 'ys-4',
          kicker: 'Yony Stars',
          title: 'Como funciona',
          subtitle: 'Vídeos visíveis e financiamento coletivo mundial.',
          imageUrl: EXP_IMAGES.how,
          summary: 'Vídeos compartilhados nos Jogos e campanha internacional coletiva.',
          points: [
            'Valide seu perfil e a equipe fundadora entrará em contato pessoalmente.',
            'Durante os Jogos, os membros das delegações compartilharão vídeos visíveis para todos.',
            'Uma vez reunidos os primeiros membros, uma campanha de financiamento coletivo internacional reunirá os fundos.',
          ],
          voiceScript:
            'Durante os Jogos, os membros das delegações compartilharão vídeos visíveis para todos. E uma vez reunidos os primeiros membros, uma campanha de financiamento coletivo internacional permitirá reunir os fundos.',
        },
      ],
    },
    {
      id: 'NATION_MEMBER',
      audioId: 'nm-0',
      firestoreRole: 'NATION_MEMBER',
      imageUrl: JOIN_TRACK_IMAGES.NATION_MEMBER,
      label: 'Membros de delegação',
      shortDesc: 'Especialistas em 16 artes, animadores ou jurados do seu país.',
      cta: 'Escolher',
      overview:
        'Integrar uma delegação é fazer parte das 360 vozes iguais que representam seu país ou território como especialista em uma das 16 artes vivas, animador local ou jurado independente. Seu perfil ganha destaque no pavilhão digital da sua nação e suas criações e votos ajudam diretamente a libertar Amazonas. Durante os Jogos, vídeos serão compartilhados para todos antes de uma campanha de financiamento coletivo internacional.',
      voiceScript:
        'Bem-vindo ao percurso Membros de delegação. Integrar uma delegação é fazer parte das trezentas e sessenta vozes iguais que representam seu país ou território, como especialista em uma das dezesseis artes vivas, animador comunitário ou jurado independente. Seu perfil ganha destaque no pavilhão digital do seu país e suas criações ajudam diretamente a libertar Amazonas. Durante os Jogos, vídeos visíveis serão compartilhados para todos, e uma vez reunidos os primeiros membros, uma campanha de financiamento coletivo internacional reunirá os fundos.',
      explanationCards: [
        {
          id: 'nm-1',
          kicker: 'Delegação',
          title: 'Seu papel',
          subtitle: 'Integrar as 360 vozes oficiais do seu país.',
          imageUrl: EXP_IMAGES.nmRole,
          summary: 'Integrar a delegação oficial de 360 vozes do seu território.',
          points: [
            'Especialista: compartilhar sua arte (conto, canto, dança, moda, gastronomia…).',
            'Animador(a): mobilizar sua comunidade local.',
            'Jurado independente: votar com equidade em outros países.',
          ],
          voiceScript:
            'Integrar uma delegação é fazer parte das trezentas e sessenta vozes oficiais do seu país, como especialista, animador ou jurado independente.',
        },
        {
          id: 'nm-2',
          kicker: 'Delegação',
          title: 'O que você ganha',
          subtitle: 'Um palco global e encontros criativos raros.',
          imageUrl: EXP_IMAGES.nmBenefits,
          summary: 'Um palco global e encontros criativos raros.',
          points: [
            'Seu perfil em destaque no pavilhão digital do seu país.',
            'Duos em espelho com criadores de outros continentes.',
            'Reconhecimento internacional da sua arte.',
          ],
          voiceScript:
            'Seu perfil ganha destaque no pavilhão digital do seu país, conectando você a criadores de outros continentes em duos em espelho.',
        },
        {
          id: 'nm-3',
          kicker: 'Delegação',
          title: 'Por que participar',
          subtitle: 'Mostrar ao mundo o que sua cultura tem de mais vivo.',
          imageUrl: EXP_IMAGES.whyDelegation,
          summary: 'Mostrar ao mundo o que sua cultura tem de mais vivo.',
          points: [
            'Representar seu país com respeito e diálogo.',
            'Ajudar a libertar Amazonas por meio de criações e votos.',
            'Fazer parte da geração fundadora.',
          ],
          voiceScript:
            'É a chance de celebrar a riqueza da sua cultura e ajudar diretamente a libertar Amazonas desde a primeira geração.',
        },
        {
          id: 'nm-4',
          kicker: 'Delegação',
          title: 'Como funciona',
          subtitle: 'Vídeos visíveis e financiamento coletivo mundial.',
          imageUrl: EXP_IMAGES.nmHow,
          summary: 'Vídeos visíveis seguidos de campanha coletiva internacional.',
          points: [
            'Durante os Jogos, os membros das delegações compartilharão vídeos visíveis para todos.',
            'Uma vez reunidos os primeiros membros, uma campanha de financiamento coletivo internacional reunirá os fundos.',
            'Envie seu perfil hoje para integrar a delegação fundadora.',
          ],
          voiceScript:
            'Durante os Jogos, os membros das delegações compartilharão vídeos visíveis para todos. Uma vez reunidos os primeiros membros, uma campanha de financiamento coletivo internacional reunirá os fundos.',
        },
      ],
    },
    {
      id: 'SPONSOR',
      audioId: 'sp-0',
      firestoreRole: 'SPONSOR',
      imageUrl: JOIN_TRACK_IMAGES.SPONSOR,
      label: 'Patrocinadores',
      shortDesc: 'Apoie a Viagem do Ovo e associe sua marca a uma obra universal.',
      cta: 'Escolher',
      showOrgField: true,
      overview:
        'Como patrocinador, você viabiliza as 24 etapas da Viagem do Ovo e os pavilhões nacionais, associando sua marca a uma narrativa cultural positiva e universal. Apoie uma etapa, uma delegação ou a edição inaugural, transforme seus espaços em Yony Places e conquiste visibilidade duradoura com parceiros globais. Durante os Jogos, os vídeos das delegações ampliarão cada apoio ao lado de uma campanha de financiamento coletivo internacional.',
      voiceScript:
        'Bem-vindo ao percurso Patrocinadores. Como mãos de todas as cores unidas para iluminar o Ovo, os patrocinadores viabilizam as vinte e quatro etapas da Viagem e os pavilhões nacionais. Você pode apoiar uma etapa, uma delegação ou a edição inaugural e criar Yony Places, conquistando visibilidade duradoura e autêntica. Durante os Jogos, as delegações compartilharão vídeos visíveis para todos, e uma vez reunidos os primeiros membros, uma campanha de financiamento coletivo internacional reunirá os fundos junto aos nossos patrocinadores.',
      explanationCards: [
        {
          id: 'sp-1',
          kicker: 'Patrocinadores',
          title: 'Seu papel',
          subtitle: 'Iluminar as 24 etapas da Viagem do Ovo.',
          imageUrl: EXP_IMAGES.spRole,
          summary: 'Viabilizar as 24 etapas da Viagem do Ovo e os pavilhões nacionais.',
          points: [
            'Apoiar uma etapa, delegação nacional ou edição inaugural.',
            'Associar sua marca a uma narrativa cultural positiva e global.',
            'Transformar seus espaços em Yony Places.',
          ],
          voiceScript:
            'Como mãos unidas iluminando o Ovo, os patrocinadores viabilizam as vinte e quatro etapas da Viagem e os pavilhões nacionais.',
        },
        {
          id: 'sp-2',
          kicker: 'Patrocinadores',
          title: 'O que você ganha',
          subtitle: 'Visibilidade nobre, duradoura e com impacto.',
          imageUrl: EXP_IMAGES.spBenefits,
          summary: 'Visibilidade nobre, duradoura e com impacto.',
          points: [
            'Presença valorizada nos pavilhões e na jornada da Viagem.',
            'Histórias autênticas ligando sua marca às comunidades.',
            'Acesso à rede internacional de parceiros e mecenas.',
          ],
          voiceScript:
            'Sua marca recebe visibilidade duradoura e significativa, conectada às comunidades locais e a parceiros globais.',
        },
        {
          id: 'sp-3',
          kicker: 'Patrocinadores',
          title: 'Por que participar',
          subtitle: 'Investir em cultura, coesão e futuro comum.',
          imageUrl: EXP_IMAGES.whySponsor,
          summary: 'Investir em cultura, coesão e futuro compartilhado.',
          points: [
            'Apoiar um evento bienal com vocação mundial.',
            'Gerar impacto concreto no diálogo intercultural.',
            'Fortalecer uma liderança responsável.',
          ],
          voiceScript:
            'Apoiar os Jogos afirma uma liderança responsável e visionária na origem de um encontro mundial bienal.',
        },
        {
          id: 'sp-4',
          kicker: 'Patrocinadores',
          title: 'Como funciona',
          subtitle: 'Vídeos visíveis e financiamento coletivo mundial.',
          imageUrl: EXP_IMAGES.spHow,
          summary: 'Mobilização visível em vídeo e campanha internacional coletiva.',
          points: [
            'Durante os Jogos, os membros das delegações compartilharão vídeos visíveis para todos.',
            'Uma vez reunidos os primeiros membros, uma campanha de financiamento coletivo internacional reunirá os fundos.',
            'Agendamos uma conversa privada para desenhar a parceria ideal.',
          ],
          voiceScript:
            'Durante os Jogos, os membros das delegações compartilharão vídeos visíveis para todos. Uma vez reunidos os primeiros membros, uma campanha de financiamento coletivo internacional reunirá os fundos junto aos nossos patrocinadores.',
        },
      ],
    },
    {
      id: 'YONY_ANGELS',
      audioId: 'ya-0',
      firestoreRole: 'SPONSOR',
      tagPrefix: '[Yony Angels]',
      showOrgField: true,
      imageUrl: JOIN_TRACK_IMAGES.YONY_ANGELS,
      label: 'Yony Angels',
      shortDesc: 'Investidores e Business Angels destacados entre os patrocinadores.',
      cta: 'Escolher',
      overview:
        'O círculo Yony Angels acolhe investidores e Business Angels que desejam apoiar desde o início um movimento cultural mundial feito para crescer a cada ciclo. Com apoio estratégico, financeiro ou de rede, você recebe destaque entre os patrocinadores oficiais, dialoga diretamente com a liderança fundadora e conecta-se a criadores e delegações globais. Durante os Jogos, os vídeos das delegações tornarão essa energia visível antes da campanha coletiva internacional e de uma conversa privada com o fundador.',
      voiceScript:
        'Bem-vindo ao percurso Yony Angels. Este círculo reúne investidores e Business Angels que acreditam desde o início em um movimento cultural mundial criado para crescer a cada ciclo. Com apoio estratégico, financeiro ou de rede, você é destacado entre os patrocinadores oficiais, dialoga com a liderança fundadora e conecta-se a criadores e delegações de todos os continentes. Durante os Jogos, as delegações compartilharão vídeos visíveis para todos. Uma vez reunidos os primeiros membros, uma campanha de financiamento coletivo internacional reunirá os fundos, e uma conversa privada com o fundador apresentará todos os detalhes.',
      explanationCards: [
        {
          id: 'ya-1',
          kicker: 'Yony Angels',
          title: 'Seu papel',
          subtitle: 'Apoiar desde o início um movimento global.',
          imageUrl: EXP_IMAGES.yaRole,
          summary: 'Integrar o círculo de investidores e Business Angels que apoiam os Jogos.',
          points: [
            'Apoiar estrategicamente, financeiramente ou por meio de conexões desde a origem.',
            'Estar em destaque entre os patrocinadores oficiais na plataforma.',
            'Abrir pontes para parceiros, territórios e mídia internacional.',
          ],
          voiceScript:
            'Os Yony Angels são os investidores e Business Angels que acreditam no alcance universal dos Jogos desde o primeiro dia, destacados entre nossos patrocinadores.',
        },
        {
          id: 'ya-2',
          kicker: 'Yony Angels',
          title: 'O que você ganha',
          subtitle: 'Destaque privilegiado entre os patrocinadores.',
          imageUrl: EXP_IMAGES.yaBenefits,
          summary: 'Lugar especial no círculo fundador e reconhecimento como patrocinador.',
          points: [
            'Destaque oficial do seu nome ou organização entre os patrocinadores.',
            'Contato direto com a liderança fundadora sobre marcos estratégicos.',
            'Encontros com criadores, empreendedores e delegações globais.',
          ],
          voiceScript:
            'Seu apoio ganha destaque entre os patrocinadores, contato direto com a liderança fundadora e encontros com talentos do mundo todo.',
        },
        {
          id: 'ya-3',
          kicker: 'Yony Angels',
          title: 'Por que participar',
          subtitle: 'Unir visão de investimento e impacto cultural.',
          imageUrl: EXP_IMAGES.whyAngels,
          summary: 'Construir um ecossistema criativo global que cresce a cada ciclo.',
          points: [
            'Entrar cedo em uma marca cultural intercontinental.',
            'Apoiar um modelo que valoriza talentos locais e dignidade.',
            'Associar seu nome a um marco de futuro.',
          ],
          voiceScript:
            'Tornar-se Yony Angel une visão de investimento e impacto cultural duradouro em um movimento que cresce a cada ciclo.',
        },
        {
          id: 'ya-4',
          kicker: 'Yony Angels',
          title: 'Como funciona',
          subtitle: 'Vídeos visíveis e financiamento coletivo mundial.',
          imageUrl: EXP_IMAGES.yaHow,
          summary: 'Energia visível em vídeo seguida de campanha coletiva internacional.',
          points: [
            'Durante os Jogos, os membros das delegações compartilharão vídeos visíveis para todos.',
            'Uma vez reunidos os primeiros membros, uma campanha de financiamento coletivo internacional reunirá os fundos.',
            'Uma conversa privada com o fundador apresenta os detalhes para Yony Angels.',
          ],
          voiceScript:
            'Durante os Jogos, os membros das delegações compartilharão vídeos visíveis para todos. Uma vez reunidos os primeiros membros, uma campanha de financiamento coletivo internacional reunirá os fundos.',
        },
      ],
    },
    {
      id: 'CULTURE',
      audioId: 'cu-0',
      firestoreRole: 'PARTNER_CULTURE',
      tagPrefix: '[Culture]',
      showOrgField: true,
      imageUrl: JOIN_TRACK_IMAGES.CULTURE,
      label: 'Cultura',
      shortDesc: 'Artistas, museus, festivais, Yony Places e mídia cultural.',
      cta: 'Escolher',
      overview:
        'O percurso Cultura reúne artistas, museus, festivais, mídia cultural e Yony Places que aproximam a memória e as artes vivas dos Jogos de cada comunidade. Proponha exposições ou apresentações, abra uma Yony Place para receber testemunhos e entre no mapa internacional para colaborar entre 24 territórios. Durante os Jogos, vídeos das delegações levarão suas histórias ao mundo antes da campanha coletiva internacional.',
      voiceScript:
        'Bem-vindo ao percurso Cultura. Reúne artistas, museus, festivais, mídia cultural e Yony Places que aproximam a memória e as artes vivas dos Jogos de cada comunidade. Você pode propor exposições ou apresentações, ou abrir uma Yony Place para receber testemunhos, entrando no mapa internacional para colaborar entre vinte e quatro territórios. Durante os Jogos, as delegações compartilharão vídeos visíveis para todos, seguidos de uma campanha de financiamento coletivo internacional.',
      explanationCards: [
        {
          id: 'cu-1',
          kicker: 'Cultura',
          title: 'Seu papel',
          subtitle: 'Aproximar a memória e as artes vivas do público.',
          imageUrl: EXP_IMAGES.cuRole,
          summary: 'Aproximar a memória e as artes vivas do público.',
          points: [
            'Propor obras, exposições, apresentações ou relatos patrimoniais.',
            'Abrir uma Yony Place para receber testemunhos do público.',
            'Divulgar encontros e talentos locais.',
          ],
          voiceScript:
            'Artistas, museus, festivais e mídia cultural aproximam a memória viva dos Jogos de cada comunidade.',
        },
        {
          id: 'cu-2',
          kicker: 'Cultura',
          title: 'O que você ganha',
          subtitle: 'Novos públicos e rede cultural internacional.',
          imageUrl: EXP_IMAGES.cuBenefits,
          summary: 'Novos públicos e rede cultural internacional.',
          points: [
            'Seu espaço destacado no mapa mundial dos Jogos.',
            'Colaborações criativas entre os 24 territórios.',
            'Conteúdos documentais e memória viva compartilhada.',
          ],
          voiceScript:
            'Seu espaço entra no mapa internacional dos Jogos, abrindo colaborações entre vinte e quatro territórios.',
        },
        {
          id: 'cu-3',
          kicker: 'Cultura',
          title: 'Por que participar',
          subtitle: 'Fortalecer culturas vivas e transmissão.',
          imageUrl: EXP_IMAGES.whyCulture,
          summary: 'Fortalecer culturas vivas e transmissão entre gerações.',
          points: [
            'Unir tradição ancestral e criação contemporânea.',
            'Criar espaços de encontro e orgulho para os jovens.',
            'Construir uma memória humana comum e aberta.',
          ],
          voiceScript:
            'Você une tradição ancestral e criação contemporânea, criando espaços de orgulho e pertencimento para os jovens.',
        },
        {
          id: 'cu-4',
          kicker: 'Cultura',
          title: 'Como funciona',
          subtitle: 'Vídeos visíveis e financiamento coletivo mundial.',
          imageUrl: EXP_IMAGES.cuHow,
          summary: 'Vídeos culturais visíveis e campanha coletiva internacional.',
          points: [
            'Durante os Jogos, os membros das delegações compartilharão vídeos visíveis para todos.',
            'Uma vez reunidos os primeiros membros, uma campanha de financiamento coletivo internacional reunirá os fundos.',
            'Definimos juntos sinergias práticas alinhadas ao seu calendário.',
          ],
          voiceScript:
            'Durante os Jogos, os membros das delegações compartilharão vídeos visíveis para todos. Uma vez reunidos os primeiros membros, uma campanha de financiamento coletivo internacional reunirá os fundos.',
        },
      ],
    },
    {
      id: 'PROJECT',
      audioId: 'pr-0',
      firestoreRole: 'PARTNER_CULTURE',
      tagPrefix: '[Projet]',
      showOrgField: true,
      imageUrl: JOIN_TRACK_IMAGES.PROJECT,
      label: 'Projetos',
      shortDesc: 'Iniciativas sociais, ecológicas, educativas ou de inovação com impacto.',
      cta: 'Escolher',
      overview:
        'O percurso Projetos une a celebração cultural a soluções concretas em ecologia, educação, ofícios, saúde e inovação social. Sua iniciativa recebe uma vitrine dedicada no pavilhão digital do seu país, aproximando patrocinadores, Yony Angels e cidadãos engajados. Durante os Jogos, os vídeos das delegações destacarão seu impacto antes de uma campanha de financiamento coletivo internacional.',
      voiceScript:
        'Bem-vindo ao percurso Projetos. Pensado para iniciativas sociais, ecológicas, educativas ou de inovação, conecta a celebração cultural a soluções reais que transformam o cotidiano. Seu projeto ganha uma vitrine dedicada no pavilhão digital do seu país e conexões com patrocinadores, Yony Angels e cidadãos engajados. Durante os Jogos, as delegações compartilharão vídeos visíveis para todos, e uma vez reunidos os primeiros membros, uma campanha de financiamento coletivo internacional reunirá os fundos.',
      explanationCards: [
        {
          id: 'pr-1',
          kicker: 'Projetos',
          title: 'Seu papel',
          subtitle: 'Conectar ações concretas pelo humano aos Jogos.',
          imageUrl: EXP_IMAGES.prRole,
          summary: 'Conectar ações concretas pelo humano e pela natureza aos Jogos.',
          points: [
            'Apresentar sua iniciativa (ecologia, educação, ofício, saúde…).',
            'Compartilhar conquistas, necessidades e protagonistas.',
            'Inspirar soluções replicáveis em outros territórios.',
          ],
          voiceScript:
            'Projetos sociais, ecológicos e educativos conectam a celebração cultural a soluções reais que transformam o cotidiano.',
        },
        {
          id: 'pr-2',
          kicker: 'Projetos',
          title: 'O que você ganha',
          subtitle: 'Visibilidade diante de patrocinadores e Angels.',
          imageUrl: EXP_IMAGES.prBenefits,
          summary: 'Visibilidade positiva diante de apoiadores e patrocinadores.',
          points: [
            'Uma vitrine dedicada no pavilhão do seu país.',
            'Conexões com mecenas, Yony Angels e parceiros.',
            'Mais credibilidade por meio de histórias reais.',
          ],
          voiceScript:
            'Seu projeto ganha vitrine dedicada no pavilhão do seu país e conexões com patrocinadores e Yony Angels.',
        },
        {
          id: 'pr-3',
          kicker: 'Projetos',
          title: 'Por que participar',
          subtitle: 'Dar luz às soluções que já constroem o amanhã.',
          imageUrl: EXP_IMAGES.whyProject,
          summary: 'Ligar celebração cultural à transformação concreta.',
          points: [
            'Dar luz a soluções que já constroem o amanhã.',
            'Multiplicar alianças entre continentes.',
            'Ancorar os Jogos em um ecossistema útil e duradouro.',
          ],
          voiceScript:
            'Você dá visibilidade a soluções concretas que já constroem o amanhã e multiplica alianças entre continentes.',
        },
        {
          id: 'pr-4',
          kicker: 'Projetos',
          title: 'Como funciona',
          subtitle: 'Vídeos visíveis e financiamento coletivo mundial.',
          imageUrl: EXP_IMAGES.prHow,
          summary: 'Histórias em vídeo visíveis e campanha coletiva internacional.',
          points: [
            'Durante os Jogos, os membros das delegações compartilharão vídeos visíveis para todos.',
            'Uma vez reunidos os primeiros membros, uma campanha de financiamento coletivo internacional reunirá os fundos.',
            'Valide este percurso para compartilhar os destaques do projeto.',
          ],
          voiceScript:
            'Durante os Jogos, os membros das delegações compartilharão vídeos visíveis para todos. Uma vez reunidos os primeiros membros, uma campanha de financiamento coletivo internacional reunirá os fundos.',
        },
      ],
    },
  ],
};
