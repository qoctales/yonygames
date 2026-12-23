import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { SupportedLang } from '../services/founderApplications';

export type { SupportedLang };

export const SUPPORTED_LANGS: { code: SupportedLang; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
  { code: 'pt', label: 'PT' },
];

export interface I18nStrings {
  nav: {
    vision: string;
    join: string;
    nations: string;
    duos: string;
    amazones: string;
    voyage: string;
    homeAria: string;
  };
  voyage: {
    visited: string;
    current: string;
    upcoming: string;
    sponsor: string;
    eggJourney: string;
  };
  amazones: {
    illustration: string;
    liberated: string;
    toLiberate: string;
    yonyStar: string;
    becomeYonyStar: string;
    viewProfile: string;
    impactHeading: string;
    close: string;
    loading: string;
    empty: string;
    showAll: string;
    filterLiberated: string;
    filterPending: string;
    searchPlaceholder: string;
  };
  vision: {
    cards: Array<{
      id: string;
      kicker: string;
      title: string;
      subtitle: string;
      body: string;
      cta: string;
      imageUrl: string;
      target: 'nations' | 'duos' | 'amazones' | 'voyage' | 'join';
    }>;
  };
  join: {
    backAria: string;
    prev: string;
    next: string;
    submit: string;
    submitting: string;
    stepRole: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    roles: {
      YONY_STAR: { label: string; desc: string };
      NATION_MEMBER: { label: string; desc: string };
      SPONSOR: { label: string; desc: string };
      PARTNER_CULTURE: { label: string; desc: string };
    };
    stepValue: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    stepIdentity: {
      kicker: string;
      title: string;
      firstName: string;
      lastName: string;
      orgName: string;
      social: string;
      socialPlaceholder: string;
    };
    stepCountry: {
      kicker: string;
      title: string;
      search: string;
      otherCountry: string;
      otherPlaceholder: string;
    };
    stepBio: {
      kicker: string;
      title: string;
      subtitle: string;
      placeholder: string;
    };
    stepContact: {
      kicker: string;
      title: string;
      subtitle: string;
      placeholder: string;
      privacyNote: string;
    };
    errors: {
      requiredName: string;
      requiredCountry: string;
      requiredContact: string;
      submitFailed: string;
    };
    done: {
      kicker: string;
      title: string;
      body: string;
      exploreVision: string;
      exploreAmazones: string;
    };
  };
  founder: {
    title: string;
    signInTitle: string;
    signInBody: string;
    signInBtn: string;
    deniedTitle: string;
    deniedBody: string;
    signOut: string;
    refresh: string;
    statsTotal: string;
    statsNew: string;
    statsContacted: string;
    statsValidated: string;
    filterAll: string;
    statusNew: string;
    statusContacted: string;
    statusValidated: string;
    empty: string;
    copyAnnouncement: string;
    copied: string;
    deleteConfirm: string;
  };
}

const TRANSLATIONS: Record<SupportedLang, I18nStrings> = {
  fr: {
    nav: {
      vision: 'Vision',
      join: 'Rejoindre',
      nations: 'Nations',
      duos: 'Duos',
      amazones: 'Amazones',
      voyage: 'Voyage',
      homeAria: 'Les Jeux de Yony — Accueil',
    },
    voyage: {
      visited: 'Déjà visitée',
      current: 'En cours',
      upcoming: 'À venir',
      sponsor: 'Sponsor',
      eggJourney: "Voyage de l'Œuf",
    },
    amazones: {
      illustration: 'Illustration',
      liberated: 'Amazone libérée',
      toLiberate: 'Amazone à libérer',
      yonyStar: 'Yony Star',
      becomeYonyStar: 'Devenir sa Yony Star',
      viewProfile: 'Voir son profil',
      impactHeading: "Pour l'harmonie du monde",
      close: 'Fermer',
      loading: 'Chargement des Amazones...',
      empty: 'Aucune Amazone correspondante.',
      showAll: 'Tout afficher',
      filterLiberated: 'Valeurs libérées',
      filterPending: 'À libérer',
      searchPlaceholder: 'Rechercher...',
    },
    vision: {
      cards: [
        {
          id: 'vision-intro',
          kicker: 'La Vision',
          title: 'Les Jeux de Yony',
          subtitle: 'Relier les peuples par la beauté, la culture et le dialogue.',
          body: 'Une aventure humaine et créative mondiale où chaque nation, chaque duo et chaque femme ambassadrice met en lumière un héritage vivant au service de l’harmonie collective.',
          cta: 'Rejoindre le mouvement',
          imageUrl: '/assets/images/amazone_gratitude_v4_1797954941982.jpg',
          target: 'join',
        },
        {
          id: 'vision-nations',
          kicker: 'Pilier 01',
          title: 'Les Nations',
          subtitle: 'Des délégations vivantes dans chaque pays.',
          body: 'Chaque nation rassemble créateurs, porteurs de culture, projets d’impact et soutiens pour faire rayonner le meilleur de son territoire à travers le monde.',
          cta: 'Explorer les Nations',
          imageUrl: '/assets/images/beninoise_femme_sika_1792164985263.jpg',
          target: 'nations',
        },
        {
          id: 'vision-duos',
          kicker: 'Pilier 02',
          title: 'Les Duos',
          subtitle: 'Deux regards, deux cultures qui s’allient.',
          body: 'La rencontre en miroir crée un pont direct entre deux traditions, deux savoir-faire et deux voix pour transformer la différence en alliance durable.',
          cta: 'Découvrir les Duos',
          imageUrl: '/assets/images/duo_benin_danse_1797458708606.jpg',
          target: 'duos',
        },
        {
          id: 'vision-amazones',
          kicker: 'Pilier 03',
          title: 'Amazones & Yony Stars',
          subtitle: 'Une super-héroïne, une femme réelle pour la libérer.',
          body: 'Chaque Amazone incarne une combinaison de valeurs essentielles à l’humanité. Lorsqu’une femme choisit de la porter, elle devient sa Yony Star et donne un visage réel à cette force.',
          cta: 'Voir les Amazones',
          imageUrl: '/assets/images/amazone_respect_v4_1797954937888.jpg',
          target: 'amazones',
        },
        {
          id: 'vision-voyage',
          kicker: 'Pilier 04',
          title: "Le Voyage de l'Œuf",
          subtitle: '24 étapes autour du monde avec nos sponsors.',
          body: 'Trois voyageurs traversent 24 territoires pour recueillir récits, rituels et rencontres. Avant chaque étape, nos sponsors rendent la traversée possible et rayonnent dès le premier jour.',
          cta: 'Suivre le Voyage',
          imageUrl: '/assets/images/bio_solaire_1792933744556.jpg',
          target: 'voyage',
        },
        {
          id: 'vision-join',
          kicker: 'Appel ouvert',
          title: 'Bâtir la première vague',
          subtitle: 'Yony Stars, délégués, sponsors et partenaires culturels.',
          body: 'Avant la grande campagne de financement du Voyage, nous réunissons les premiers visages fondateurs à travers plusieurs pays. Votre place vous attend.',
          cta: 'Rejoindre',
          imageUrl: '/assets/images/amazone_beaute_v4_1797954941820.jpg',
          target: 'join',
        },
      ],
    },
    join: {
      backAria: 'Retour',
      prev: 'Précédent',
      next: 'Suivant',
      submit: 'Envoyer ma candidature',
      submitting: 'Envoi en cours...',
      stepRole: {
        kicker: 'Rejoindre',
        title: 'Comment souhaitez-vous participer ?',
        subtitle: 'Choisissez le rôle qui vous correspond.',
      },
      roles: {
        YONY_STAR: {
          label: 'Yony Star',
          desc: 'Incarner une valeur et libérer son Amazone.',
        },
        NATION_MEMBER: {
          label: 'Membre d’une Nation',
          desc: 'Représenter votre pays et partager vos talents.',
        },
        SPONSOR: {
          label: 'Sponsor',
          desc: 'Soutenir une étape du Voyage de l’Œuf.',
        },
        PARTNER_CULTURE: {
          label: 'Culture / Projet',
          desc: 'Proposer un récit, une œuvre ou un projet.',
        },
      },
      stepValue: {
        kicker: 'Yony Star',
        title: 'Quelle valeur vous appelle ?',
        subtitle: 'Chaque choix crée un duo unique avec une Amazone.',
      },
      stepIdentity: {
        kicker: 'Identité',
        title: 'Qui êtes-vous ?',
        firstName: 'Prénom',
        lastName: 'Nom',
        orgName: 'Organisation / marque (optionnel)',
        social: 'Lien réseau social (optionnel)',
        socialPlaceholder: 'Instagram, LinkedIn, TikTok...',
      },
      stepCountry: {
        kicker: 'Territoire',
        title: 'Quel pays représentez-vous ?',
        search: 'Rechercher un pays...',
        otherCountry: 'Autre pays',
        otherPlaceholder: 'Nom de votre pays',
      },
      stepBio: {
        kicker: 'En quelques mots',
        title: 'Pourquoi cette aventure vous parle ?',
        subtitle: '1 à 2 phrases pour préparer votre présentation sur nos réseaux.',
        placeholder: 'Votre passion, votre projet ou ce que cette valeur représente pour vous...',
      },
      stepContact: {
        kicker: 'Dernière étape',
        title: 'Comment vous contacter ?',
        subtitle: 'Email ou numéro WhatsApp pour échanger avec le fondateur.',
        placeholder: 'vous@email.com ou +229 ...',
        privacyNote: 'Vos informations restent strictement privées et visibles uniquement par le fondateur.',
      },
      errors: {
        requiredName: 'Merci d’indiquer votre prénom et votre nom.',
        requiredCountry: 'Merci de choisir ou saisir votre pays.',
        requiredContact: 'Merci d’indiquer un email ou WhatsApp valide.',
        submitFailed: 'Impossible d’envoyer pour le moment. Réessayez dans un instant.',
      },
      done: {
        kicker: 'Bienvenue',
        title: 'Candidature reçue',
        body: 'Merci pour votre élan. Le fondateur étudiera votre profil très vite et vous contactera personnellement.',
        exploreVision: 'Découvrir la Vision',
        exploreAmazones: 'Voir les Amazones',
      },
    },
    founder: {
      title: 'Espace Fondateur',
      signInTitle: 'Accès privé Fondateur',
      signInBody: 'Connectez-vous avec votre compte Google administrateur pour consulter, contacter et valider les candidatures.',
      signInBtn: 'Se connecter avec Google',
      deniedTitle: 'Accès non autorisé',
      deniedBody: 'Ce compte Google n’est pas autorisé à accéder aux candidatures privées.',
      signOut: 'Déconnexion',
      refresh: 'Actualiser',
      statsTotal: 'Total',
      statsNew: 'Nouvelles',
      statsContacted: 'Contactées',
      statsValidated: 'Validées',
      filterAll: 'Toutes',
      statusNew: 'Nouvelle',
      statusContacted: 'Contactée',
      statusValidated: 'Validée',
      empty: 'Aucune candidature pour ce filtre.',
      copyAnnouncement: 'Copier l’annonce',
      copied: 'Copié !',
      deleteConfirm: 'Supprimer cette candidature ?',
    },
  },

  en: {
    nav: {
      vision: 'Vision',
      join: 'Join',
      nations: 'Nations',
      duos: 'Duos',
      amazones: 'Amazons',
      voyage: 'Journey',
      homeAria: 'Yony Games — Home',
    },
    voyage: {
      visited: 'Visited',
      current: 'Current',
      upcoming: 'Upcoming',
      sponsor: 'Sponsor',
      eggJourney: 'Journey of the Egg',
    },
    amazones: {
      illustration: 'Illustration',
      liberated: 'Liberated Amazon',
      toLiberate: 'Amazon to liberate',
      yonyStar: 'Yony Star',
      becomeYonyStar: 'Become her Yony Star',
      viewProfile: 'View profile',
      impactHeading: 'For world harmony',
      close: 'Close',
      loading: 'Loading Amazons...',
      empty: 'No matching Amazon.',
      showAll: 'Show all',
      filterLiberated: 'Liberated',
      filterPending: 'To liberate',
      searchPlaceholder: 'Search...',
    },
    vision: {
      cards: [
        {
          id: 'vision-intro',
          kicker: 'The Vision',
          title: 'Yony Games',
          subtitle: 'Connecting peoples through beauty, culture, and dialogue.',
          body: 'A global human and creative adventure where every nation, every duo, and every woman ambassador shines a light on living heritage for collective harmony.',
          cta: 'Join the movement',
          imageUrl: '/assets/images/amazone_gratitude_v4_1797954941982.jpg',
          target: 'join',
        },
        {
          id: 'vision-nations',
          kicker: 'Pillar 01',
          title: 'Nations',
          subtitle: 'Living delegations across every territory.',
          body: 'Each nation gathers creators, cultural keepers, impact projects, and supporters to share the very best of its heritage with the world.',
          cta: 'Explore Nations',
          imageUrl: '/assets/images/beninoise_femme_sika_1792164985263.jpg',
          target: 'nations',
        },
        {
          id: 'vision-duos',
          kicker: 'Pillar 02',
          title: 'Duos',
          subtitle: 'Two perspectives, two cultures uniting.',
          body: 'Mirror encounters build direct bridges between traditions, crafts, and voices, turning difference into lasting alliance.',
          cta: 'Discover Duos',
          imageUrl: '/assets/images/duo_benin_danse_1797458708606.jpg',
          target: 'duos',
        },
        {
          id: 'vision-amazones',
          kicker: 'Pillar 03',
          title: 'Amazons & Yony Stars',
          subtitle: 'One superheroine, one real woman to liberate her.',
          body: 'Each Amazon embodies a combination of values essential to humanity. When a woman steps forward to carry her, she becomes her Yony Star.',
          cta: 'View Amazons',
          imageUrl: '/assets/images/amazone_respect_v4_1797954937888.jpg',
          target: 'amazones',
        },
        {
          id: 'vision-voyage',
          kicker: 'Pillar 04',
          title: 'Journey of the Egg',
          subtitle: '24 stops around the globe with our sponsors.',
          body: 'Three travelers cross 24 territories to gather stories, rituals, and encounters. Sponsors make the journey possible and shine from day one.',
          cta: 'Follow the Journey',
          imageUrl: '/assets/images/bio_solaire_1792933744556.jpg',
          target: 'voyage',
        },
        {
          id: 'vision-join',
          kicker: 'Open call',
          title: 'Build the founding wave',
          subtitle: 'Yony Stars, delegates, sponsors, and cultural partners.',
          body: 'Before the major crowdfunding campaign for the Journey, we are gathering our founding faces across key countries. Your seat is open.',
          cta: 'Join',
          imageUrl: '/assets/images/amazone_beaute_v4_1797954941820.jpg',
          target: 'join',
        },
      ],
    },
    join: {
      backAria: 'Back',
      prev: 'Previous',
      next: 'Next',
      submit: 'Send my application',
      submitting: 'Sending...',
      stepRole: {
        kicker: 'Join',
        title: 'How would you like to take part?',
        subtitle: 'Choose the role that fits you best.',
      },
      roles: {
        YONY_STAR: {
          label: 'Yony Star',
          desc: 'Embody a value and liberate her Amazon.',
        },
        NATION_MEMBER: {
          label: 'Nation Member',
          desc: 'Represent your country and share your talent.',
        },
        SPONSOR: {
          label: 'Sponsor',
          desc: 'Support a stop on the Journey of the Egg.',
        },
        PARTNER_CULTURE: {
          label: 'Culture / Project',
          desc: 'Bring a story, craft, or impact project.',
        },
      },
      stepValue: {
        kicker: 'Yony Star',
        title: 'Which value calls to you?',
        subtitle: 'Every choice forms a unique duo with an Amazon.',
      },
      stepIdentity: {
        kicker: 'Identity',
        title: 'Who are you?',
        firstName: 'First name',
        lastName: 'Last name',
        orgName: 'Organization / brand (optional)',
        social: 'Social link (optional)',
        socialPlaceholder: 'Instagram, LinkedIn, TikTok...',
      },
      stepCountry: {
        kicker: 'Territory',
        title: 'Which country do you represent?',
        search: 'Search a country...',
        otherCountry: 'Other country',
        otherPlaceholder: 'Your country name',
      },
      stepBio: {
        kicker: 'In a few words',
        title: 'Why does this adventure speak to you?',
        subtitle: '1–2 short lines to help introduce you on our channels.',
        placeholder: 'Your passion, project, or what this value means to you...',
      },
      stepContact: {
        kicker: 'Final step',
        title: 'How can we reach you?',
        subtitle: 'Email or WhatsApp so the founder can connect directly.',
        placeholder: 'you@email.com or +1 ...',
        privacyNote: 'Your details stay strictly private and visible only to the founder.',
      },
      errors: {
        requiredName: 'Please enter your first and last name.',
        requiredCountry: 'Please pick or enter your country.',
        requiredContact: 'Please provide a valid email or WhatsApp.',
        submitFailed: 'Unable to send right now. Please try again shortly.',
      },
      done: {
        kicker: 'Welcome',
        title: 'Application received',
        body: 'Thank you for stepping forward. The founder will review your card and reach out personally.',
        exploreVision: 'Explore Vision',
        exploreAmazones: 'View Amazons',
      },
    },
    founder: {
      title: 'Founder Space',
      signInTitle: 'Private Founder Access',
      signInBody: 'Sign in with your administrator Google account to review, contact, and validate applications.',
      signInBtn: 'Sign in with Google',
      deniedTitle: 'Access denied',
      deniedBody: 'This Google account is not authorized to view private applications.',
      signOut: 'Sign out',
      refresh: 'Refresh',
      statsTotal: 'Total',
      statsNew: 'New',
      statsContacted: 'Contacted',
      statsValidated: 'Validated',
      filterAll: 'All',
      statusNew: 'New',
      statusContacted: 'Contacted',
      statusValidated: 'Validated',
      empty: 'No applications for this filter.',
      copyAnnouncement: 'Copy announcement',
      copied: 'Copied!',
      deleteConfirm: 'Delete this application?',
    },
  },

  es: {
    nav: {
      vision: 'Visión',
      join: 'Unirse',
      nations: 'Naciones',
      duos: 'Dúos',
      amazones: 'Amazonas',
      voyage: 'Viaje',
      homeAria: 'Los Juegos de Yony — Inicio',
    },
    voyage: {
      visited: 'Visitada',
      current: 'En curso',
      upcoming: 'Próxima',
      sponsor: 'Patrocinador',
      eggJourney: 'Viaje del Huevo',
    },
    amazones: {
      illustration: 'Ilustración',
      liberated: 'Amazona liberada',
      toLiberate: 'Amazona por liberar',
      yonyStar: 'Yony Star',
      becomeYonyStar: 'Ser su Yony Star',
      viewProfile: 'Ver perfil',
      impactHeading: 'Para la armonía del mundo',
      close: 'Cerrar',
      loading: 'Cargando Amazonas...',
      empty: 'Ninguna Amazona coincide.',
      showAll: 'Ver todo',
      filterLiberated: 'Liberadas',
      filterPending: 'Por liberar',
      searchPlaceholder: 'Buscar...',
    },
    vision: {
      cards: [
        {
          id: 'vision-intro',
          kicker: 'La Visión',
          title: 'Los Juegos de Yony',
          subtitle: 'Unir a los pueblos a través de la belleza, la cultura y el diálogo.',
          body: 'Una aventura humana y creativa global donde cada nación, dúo y mujer embajadora ilumina un patrimonio vivo al servicio de la armonía colectiva.',
          cta: 'Unirse al movimiento',
          imageUrl: '/assets/images/amazone_gratitude_v4_1797954941982.jpg',
          target: 'join',
        },
        {
          id: 'vision-nations',
          kicker: 'Pilar 01',
          title: 'Las Naciones',
          subtitle: 'Delegaciones vivas en cada territorio.',
          body: 'Cada nación reúne creadores, guardianes culturales, proyectos de impacto y apoyos para compartir lo mejor de su tierra con el mundo.',
          cta: 'Explorar Naciones',
          imageUrl: '/assets/images/beninoise_femme_sika_1792164985263.jpg',
          target: 'nations',
        },
        {
          id: 'vision-duos',
          kicker: 'Pilar 02',
          title: 'Los Dúos',
          subtitle: 'Dos miradas, dos culturas que se unen.',
          body: 'El encuentro en espejo crea puentes directos entre tradiciones y voces para transformar la diferencia en alianza duradera.',
          cta: 'Descubrir Dúos',
          imageUrl: '/assets/images/duo_benin_danse_1797458708606.jpg',
          target: 'duos',
        },
        {
          id: 'vision-amazones',
          kicker: 'Pilar 03',
          title: 'Amazonas & Yony Stars',
          subtitle: 'Una superheroína y una mujer real para liberarla.',
          body: 'Cada Amazona encarna valores esenciales para la humanidad. Cuando una mujer la abraza, se convierte en su Yony Star.',
          cta: 'Ver Amazonas',
          imageUrl: '/assets/images/amazone_respect_v4_1797954937888.jpg',
          target: 'amazones',
        },
        {
          id: 'vision-voyage',
          kicker: 'Pilar 04',
          title: 'El Viaje del Huevo',
          subtitle: '24 etapas por el mundo junto a nuestros patrocinadores.',
          body: 'Tres viajeros recorren 24 territorios recogiendo relatos, rituales y encuentros. Los patrocinadores hacen posible la travesía desde el inicio.',
          cta: 'Seguir el Viaje',
          imageUrl: '/assets/images/bio_solaire_1792933744556.jpg',
          target: 'voyage',
        },
        {
          id: 'vision-join',
          kicker: 'Convocatoria abierta',
          title: 'Construir la primera ola',
          subtitle: 'Yony Stars, delegados, patrocinadores y cultura.',
          body: 'Antes de la gran campaña de financiamiento del Viaje, reunimos a los primeros rostros fundadores en varios países. Tu lugar te espera.',
          cta: 'Unirse',
          imageUrl: '/assets/images/amazone_beaute_v4_1797954941820.jpg',
          target: 'join',
        },
      ],
    },
    join: {
      backAria: 'Volver',
      prev: 'Anterior',
      next: 'Siguiente',
      submit: 'Enviar mi solicitud',
      submitting: 'Enviando...',
      stepRole: {
        kicker: 'Unirse',
        title: '¿Cómo deseas participar?',
        subtitle: 'Elige el rol que mejor resuena contigo.',
      },
      roles: {
        YONY_STAR: {
          label: 'Yony Star',
          desc: 'Encarnar un valor y liberar a su Amazona.',
        },
        NATION_MEMBER: {
          label: 'Miembro de Nación',
          desc: 'Representar a tu país y compartir tu talento.',
        },
        SPONSOR: {
          label: 'Patrocinador',
          desc: 'Apoyar una etapa del Viaje del Huevo.',
        },
        PARTNER_CULTURE: {
          label: 'Cultura / Proyecto',
          desc: 'Proponer una historia, obra o proyecto.',
        },
      },
      stepValue: {
        kicker: 'Yony Star',
        title: '¿Qué valor te llama?',
        subtitle: 'Cada elección forma un dúo único con una Amazona.',
      },
      stepIdentity: {
        kicker: 'Identidad',
        title: '¿Quién eres?',
        firstName: 'Nombre',
        lastName: 'Apellido',
        orgName: 'Organización / marca (opcional)',
        social: 'Red social (opcional)',
        socialPlaceholder: 'Instagram, LinkedIn, TikTok...',
      },
      stepCountry: {
        kicker: 'Territorio',
        title: '¿Qué país representas?',
        search: 'Buscar un país...',
        otherCountry: 'Otro país',
        otherPlaceholder: 'Nombre de tu país',
      },
      stepBio: {
        kicker: 'En pocas palabras',
        title: '¿Por qué te inspira esta aventura?',
        subtitle: '1 o 2 frases para presentar tu perfil en nuestras redes.',
        placeholder: 'Tu pasión, proyecto o lo que este valor significa para ti...',
      },
      stepContact: {
        kicker: 'Último paso',
        title: '¿Cómo podemos contactarte?',
        subtitle: 'Correo o WhatsApp para hablar con el fundador.',
        placeholder: 'tu@email.com o +34 ...',
        privacyNote: 'Tus datos son estrictamente privados y solo visibles para el fundador.',
      },
      errors: {
        requiredName: 'Por favor indica tu nombre y apellido.',
        requiredCountry: 'Por favor elige o escribe tu país.',
        requiredContact: 'Por favor indica un correo o WhatsApp válido.',
        submitFailed: 'No se pudo enviar ahora. Intenta nuevamente.',
      },
      done: {
        kicker: 'Bienvenido/a',
        title: 'Solicitud recibida',
        body: 'Gracias por sumarte. El fundador revisará tu ficha y te contactará personalmente.',
        exploreVision: 'Explorar Visión',
        exploreAmazones: 'Ver Amazonas',
      },
    },
    founder: {
      title: 'Espacio Fundador',
      signInTitle: 'Acceso privado Fundador',
      signInBody: 'Inicia sesión con tu cuenta de Google administradora para revisar, contactar y validar solicitudes.',
      signInBtn: 'Entrar con Google',
      deniedTitle: 'Acceso denegado',
      deniedBody: 'Esta cuenta de Google no tiene permiso para ver las solicitudes privadas.',
      signOut: 'Salir',
      refresh: 'Actualizar',
      statsTotal: 'Total',
      statsNew: 'Nuevas',
      statsContacted: 'Contactadas',
      statsValidated: 'Validadas',
      filterAll: 'Todas',
      statusNew: 'Nueva',
      statusContacted: 'Contactada',
      statusValidated: 'Validada',
      empty: 'No hay solicitudes para este filtro.',
      copyAnnouncement: 'Copiar anuncio',
      copied: '¡Copiado!',
      deleteConfirm: '¿Eliminar esta solicitud?',
    },
  },

  pt: {
    nav: {
      vision: 'Visão',
      join: 'Entrar',
      nations: 'Nações',
      duos: 'Duos',
      amazones: 'Amazonas',
      voyage: 'Viagem',
      homeAria: 'Os Jogos de Yony — Início',
    },
    voyage: {
      visited: 'Visitada',
      current: 'Em curso',
      upcoming: 'Em breve',
      sponsor: 'Patrocinador',
      eggJourney: 'Viagem do Ovo',
    },
    amazones: {
      illustration: 'Ilustração',
      liberated: 'Amazona libertada',
      toLiberate: 'Amazona a libertar',
      yonyStar: 'Yony Star',
      becomeYonyStar: 'Ser sua Yony Star',
      viewProfile: 'Ver perfil',
      impactHeading: 'Pela harmonia do mundo',
      close: 'Fechar',
      loading: 'Carregando Amazonas...',
      empty: 'Nenhuma Amazona encontrada.',
      showAll: 'Mostrar tudo',
      filterLiberated: 'Libertadas',
      filterPending: 'A libertar',
      searchPlaceholder: 'Buscar...',
    },
    vision: {
      cards: [
        {
          id: 'vision-intro',
          kicker: 'A Visão',
          title: 'Os Jogos de Yony',
          subtitle: 'Conectar os povos pela beleza, cultura e diálogo.',
          body: 'Uma aventura humana e criativa global em que cada nação, duo e mulher embaixadora ilumina uma herança viva a serviço da harmonia coletiva.',
          cta: 'Entrar no movimento',
          imageUrl: '/assets/images/amazone_gratitude_v4_1797954941982.jpg',
          target: 'join',
        },
        {
          id: 'vision-nations',
          kicker: 'Pilar 01',
          title: 'As Nações',
          subtitle: 'Delegações vivas em cada território.',
          body: 'Cada nação reúne criadores, guardiões culturais, projetos de impacto e apoiadores para compartilhar o melhor de sua terra com o mundo.',
          cta: 'Explorar Nações',
          imageUrl: '/assets/images/beninoise_femme_sika_1792164985263.jpg',
          target: 'nations',
        },
        {
          id: 'vision-duos',
          kicker: 'Pilar 02',
          title: 'Os Duos',
          subtitle: 'Dois olhares, duas culturas em aliança.',
          body: 'O encontro em espelho cria pontes diretas entre tradições e vozes, transformando a diferença em aliança duradoura.',
          cta: 'Descobrir Duos',
          imageUrl: '/assets/images/duo_benin_danse_1797458708606.jpg',
          target: 'duos',
        },
        {
          id: 'vision-amazones',
          kicker: 'Pilar 03',
          title: 'Amazonas & Yony Stars',
          subtitle: 'Uma super-heroína e uma mulher real para libertá-la.',
          body: 'Cada Amazona encarna valores essenciais à humanidade. Quando uma mulher escolhe carregá-la, torna-se sua Yony Star.',
          cta: 'Ver Amazonas',
          imageUrl: '/assets/images/amazone_respect_v4_1797954937888.jpg',
          target: 'amazones',
        },
        {
          id: 'vision-voyage',
          kicker: 'Pilar 04',
          title: 'A Viagem do Ovo',
          subtitle: '24 etapas pelo mundo com nossos patrocinadores.',
          body: 'Três viajantes atravessam 24 territórios colhendo histórias, rituais e encontros. Os patrocinadores tornam a travessia possível desde o início.',
          cta: 'Seguir a Viagem',
          imageUrl: '/assets/images/bio_solaire_1792933744556.jpg',
          target: 'voyage',
        },
        {
          id: 'vision-join',
          kicker: 'Chamada aberta',
          title: 'Construir a primeira onda',
          subtitle: 'Yony Stars, delegados, patrocinadores e cultura.',
          body: 'Antes da grande campanha de financiamento da Viagem, reunimos os primeiros rostos fundadores em diversos países. Seu lugar espera por você.',
          cta: 'Entrar',
          imageUrl: '/assets/images/amazone_beaute_v4_1797954941820.jpg',
          target: 'join',
        },
      ],
    },
    join: {
      backAria: 'Voltar',
      prev: 'Anterior',
      next: 'Seguinte',
      submit: 'Enviar minha candidatura',
      submitting: 'Enviando...',
      stepRole: {
        kicker: 'Entrar',
        title: 'Como você deseja participar?',
        subtitle: 'Escolha o papel que mais combina com você.',
      },
      roles: {
        YONY_STAR: {
          label: 'Yony Star',
          desc: 'Encarnar um valor e libertar sua Amazona.',
        },
        NATION_MEMBER: {
          label: 'Membro de Nação',
          desc: 'Representar seu país e compartilhar seu talento.',
        },
        SPONSOR: {
          label: 'Patrocinador',
          desc: 'Apoiar uma etapa da Viagem do Ovo.',
        },
        PARTNER_CULTURE: {
          label: 'Cultura / Projeto',
          desc: 'Trazer uma história, obra ou projeto.',
        },
      },
      stepValue: {
        kicker: 'Yony Star',
        title: 'Qual valor chama por você?',
        subtitle: 'Cada escolha forma um duo único com uma Amazona.',
      },
      stepIdentity: {
        kicker: 'Identidade',
        title: 'Quem é você?',
        firstName: 'Nome',
        lastName: 'Sobrenome',
        orgName: 'Organização / marca (opcional)',
        social: 'Rede social (opcional)',
        socialPlaceholder: 'Instagram, LinkedIn, TikTok...',
      },
      stepCountry: {
        kicker: 'Território',
        title: 'Qual país você representa?',
        search: 'Buscar um país...',
        otherCountry: 'Outro país',
        otherPlaceholder: 'Nome do seu país',
      },
      stepBio: {
        kicker: 'Em poucas palavras',
        title: 'Por que esta jornada fala com você?',
        subtitle: '1 a 2 frases para apresentar você em nossas redes.',
        placeholder: 'Sua paixão, projeto ou o que este valor significa para você...',
      },
      stepContact: {
        kicker: 'Última etapa',
        title: 'Como podemos falar com você?',
        subtitle: 'Email ou WhatsApp para contato direto com o fundador.',
        placeholder: 'voce@email.com ou +55 ...',
        privacyNote: 'Seus dados ficam estritamente privados e visíveis apenas para o fundador.',
      },
      errors: {
        requiredName: 'Por favor informe seu nome e sobrenome.',
        requiredCountry: 'Por favor escolha ou informe seu país.',
        requiredContact: 'Por favor informe um email ou WhatsApp válido.',
        submitFailed: 'Não foi possível enviar agora. Tente novamente.',
      },
      done: {
        kicker: 'Bem-vindo(a)',
        title: 'Candidatura recebida',
        body: 'Obrigado por se juntar. O fundador analisará sua ficha e entrará em contato pessoalmente.',
        exploreVision: 'Explorar Visão',
        exploreAmazones: 'Ver Amazonas',
      },
    },
    founder: {
      title: 'Espaço Fundador',
      signInTitle: 'Acesso privado Fundador',
      signInBody: 'Entre com sua conta Google administradora para ver, contatar e validar candidaturas.',
      signInBtn: 'Entrar com Google',
      deniedTitle: 'Acesso negado',
      deniedBody: 'Esta conta Google não tem permissão para ver candidaturas privadas.',
      signOut: 'Sair',
      refresh: 'Atualizar',
      statsTotal: 'Total',
      statsNew: 'Novas',
      statsContacted: 'Contatadas',
      statsValidated: 'Validadas',
      filterAll: 'Todas',
      statusNew: 'Nova',
      statusContacted: 'Contatada',
      statusValidated: 'Validada',
      empty: 'Nenhuma candidatura para este filtro.',
      copyAnnouncement: 'Copiar anúncio',
      copied: 'Copiado!',
      deleteConfirm: 'Excluir esta candidatura?',
    },
  },
};

function detectInitialLang(): SupportedLang {
  if (typeof window === 'undefined') return 'fr';
  const stored = window.localStorage.getItem('yony_language');
  if (stored === 'fr' || stored === 'en' || stored === 'es' || stored === 'pt') {
    return stored;
  }
  const nav = (window.navigator.language || 'fr').toLowerCase();
  if (nav.startsWith('en')) return 'en';
  if (nav.startsWith('es')) return 'es';
  if (nav.startsWith('pt')) return 'pt';
  return 'fr';
}

interface I18nContextValue {
  lang: SupportedLang;
  setLang: (lang: SupportedLang) => void;
  t: I18nStrings;
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'fr',
  setLang: () => {},
  t: TRANSLATIONS.fr,
});

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<SupportedLang>(detectInitialLang);

  const setLang = (next: SupportedLang) => {
    setLangState(next);
    try {
      window.localStorage.setItem('yony_language', next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      setLang,
      t: TRANSLATIONS[lang],
    }),
    [lang]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
