import type { SupportedLang } from '../services/founderApplications';

export interface VisionChapter {
  id: string;
  number: number;
  imageUrl: string;
  kicker: string;
  title: string;
  subtitle: string;
  summary: string;
  voiceScript: string;
}

export interface VisionUiLabels {
  listen: string;
  pause: string;
  loadingAudio: string;
  mute: string;
  unmute: string;
  readText: string;
  share: string;
  prevAria: string;
  nextAria: string;
  close: string;
  closingNote: string;
  yonyPlaceLabel: string;
}

export const VISION_UI_LABELS: Record<SupportedLang, VisionUiLabels> = {
  fr: {
    listen: 'Écouter le récit',
    pause: 'Mettre en pause',
    loadingAudio: 'Préparation de la voix…',
    mute: 'Couper le son',
    unmute: 'Activer le son',
    readText: 'Lire le résumé',
    share: 'Partager',
    prevAria: 'Chapitre précédent',
    nextAria: 'Chapitre suivant',
    close: 'Fermer',
    closingNote: 'Prenez le temps de parcourir librement le reste de l’univers.',
    yonyPlaceLabel: 'Yony Place',
  },
  en: {
    listen: 'Listen to the story',
    pause: 'Pause',
    loadingAudio: 'Preparing voice…',
    mute: 'Mute',
    unmute: 'Unmute',
    readText: 'Read summary',
    share: 'Share',
    prevAria: 'Previous chapter',
    nextAria: 'Next chapter',
    close: 'Close',
    closingNote: 'Take your time to freely explore the rest of this universe.',
    yonyPlaceLabel: 'Yony Place',
  },
  es: {
    listen: 'Escuchar el relato',
    pause: 'Pausar',
    loadingAudio: 'Preparando la voz…',
    mute: 'Silenciar',
    unmute: 'Activar sonido',
    readText: 'Leer resumen',
    share: 'Compartir',
    prevAria: 'Capítulo anterior',
    nextAria: 'Siguiente capítulo',
    close: 'Cerrar',
    closingNote: 'Tómate tu tiempo para recorrer libremente el resto del universo.',
    yonyPlaceLabel: 'Yony Place',
  },
  pt: {
    listen: 'Ouvir o relato',
    pause: 'Pausar',
    loadingAudio: 'Preparando a voz…',
    mute: 'Silenciar',
    unmute: 'Ativar som',
    readText: 'Ler resumo',
    share: 'Compartilhar',
    prevAria: 'Capítulo anterior',
    nextAria: 'Próximo capítulo',
    close: 'Fechar',
    closingNote: 'Fique à vontade para explorar livremente o resto deste universo.',
    yonyPlaceLabel: 'Yony Place',
  },
};

export const VISION_CHAPTERS: Record<SupportedLang, VisionChapter[]> = {
  fr: [
    {
      id: 'vision-01-cycle',
      number: 1,
      imageUrl: '/assets/images/vision/ch01_cycle_v2.jpg',
      kicker: 'Chapitre 1',
      title: 'Un nouveau cycle',
      subtitle: 'Réparer le lien entre cultures et humanité.',
      summary:
        'À force de dévaloriser les cultures, les sagesses ancestrales et le féminin, le monde a fragilisé l’humain et le vivant. Un nouveau cycle s’ouvre, où tout doit être imaginé autrement.',
      voiceScript:
        'Regardez le monde autour de nous. Quelque chose arrive au bout de son souffle. Pendant des siècles, on a relégué les cultures anciennes au silence, affaibli les sagesses, diminué la puissance des femmes, et oublié ce qui fait la valeur d’un être humain. Mais chaque fin annonce une naissance. Nous entrons dans un nouveau cycle. Et dans ce cycle, nous avons besoin d’un grand rendez-vous capable de nous réunir autrement.',
    },
    {
      id: 'vision-02-legend',
      number: 2,
      imageUrl: '/assets/images/vision/ch02_legend.jpg',
      kicker: 'Chapitre 2',
      title: 'La Légende de Yony',
      subtitle: 'Un Œuf brisé, 360 Amazones à libérer.',
      summary:
        'Yony, la Reine de l’Harmonie, garantissait l’équilibre du monde grâce à un Œuf renfermant l’énergie de l’harmonie. Par jalousie, le roi Édatawun enferma ses 360 Amazones derrière les Portes de l’Oubli. L’Œuf se brisa alors en 24 fragments et le déséquilibre s’installa sur Terre.',
      voiceScript:
        'En fongbé, Gbè hɛn azǐn bɔ ayǐ jlo signifie : l’Univers détient l’Œuf que la Terre convoite. Yony, la Reine de l’Harmonie, garantissait l’équilibre dans le monde. Son attribut principal était un Œuf, renfermant l’énergie de l’harmonie. Par jalousie, le roi Édatawun enferma les trois cent soixante Amazones de Yony qui veillaient sur elle et sur l’Œuf de l’équilibre derrière les Portes de l’Oubli. En conséquence, l’Œuf se brisa en vingt-quatre fragments, et le déséquilibre s’installa sur Terre.',
    },
    {
      id: 'vision-03-four-locks',
      number: 3,
      imageUrl: '/assets/images/vision/ch03_four_locks.jpg',
      kicker: 'Chapitre 3',
      title: 'Libérer les Amazones',
      subtitle: 'Quatre cadenas scellent chaque Porte de l’Oubli.',
      summary:
        'Chaque Amazone attend derrière une Porte de l’Oubli fermée par quatre cadenas magiques. Pour ouvrir un passage et la libérer, il faut glisser une graine sacrée appelée Ikin dans chaque cadenas : Feu, Terre, Air et Eau.',
      voiceScript:
        'Comment ramener l’équilibre sur Terre ? En libérant une à une les trois cent soixante Amazones. Chacune est retenue derrière une Porte de l’Oubli, scellée par quatre cadenas magiques. Pour ouvrir cette porte, il faut réunir quatre graines sacrées appelées Ikin : l’Ikin de Feu, l’Ikin de Terre, l’Ikin d’Air et l’Ikin d’Eau. Lorsque les quatre clés sont posées, la porte s’ouvre, l’Amazone retrouve sa lumière, et le monde regagne une part de son harmonie.',
    },
    {
      id: 'vision-04-amazones',
      number: 4,
      imageUrl: '/assets/images/vision/ch04_amazones.jpg',
      kicker: 'Chapitre 4',
      title: 'Amazones et Yony Stars',
      subtitle: 'Rétablir l’équilibre et honorer la Terre.',
      summary:
        'Représenter ces valeurs en Amazones rééquilibre un monde longtemps bâti sur des symboles masculins, sans jamais exclure les hommes. Chaque Amazone est portée dans le réel par une femme : une Yony Star.',
      voiceScript:
        'Le monde a longtemps raconté ses forces à travers des symboles masculins. Mettre aujourd’hui les Amazones et les femmes au centre, inspirées de l’héritage du Vodun, ce n’est pas exclure les hommes : c’est rétablir l’équilibre. C’est honorer la Terre, et réveiller en chacun, femme ou homme, sa capacité de soin et de création. Derrière chacune des trois cent soixante Amazones se tient une femme réelle, une Yony Star, qui incarne sa valeur et la fait rayonner.',
    },
    {
      id: 'vision-05-fa-yanantin',
      number: 5,
      imageUrl: '/assets/images/vision/ch05_fa_yanantin_v2.jpg',
      kicker: 'Chapitre 5',
      title: 'Le Fâ et le Yanantin',
      subtitle: 'Bénin et Andes unis pour bâtir les Jeux.',
      summary:
        'La tradition du Fâ au Bénin, reconnue par l’UNESCO, a inspiré la matrice des 360 valeurs. La philosophie andine du yanantin a donné leur forme d’expression : des duos en compétition au service d’une complémentarité nécessaire.',
      voiceScript:
        'Deux grandes sagesses ont permis de bâtir l’architecture des Jeux. D’un côté, le Fâ, tradition majeure du Bénin reconnue par l’UNESCO : ses seize signes principaux nous ont guidés vers seize vertus solaires, auxquelles notre inspiration a ajouté huit vertus lunaires, déployant au total trois cent soixante valeurs vivantes. De l’autre, le yanantin, issu de la philosophie andine du Pérou : l’art d’unir les contraires. Ensemble, ces deux traditions donnent naissance à des duos qui prennent la forme d’une compétition, non pour diviser, mais pour révéler une complémentarité nécessaire.',
    },
    {
      id: 'vision-06-delegations',
      number: 6,
      imageUrl: '/assets/images/vision/ch06_delegations.jpg',
      kicker: 'Chapitre 6',
      title: 'Délégations et 16 Arts',
      subtitle: '360 voix réunies dans chaque territoire.',
      summary:
        'Tout territoire peut former une délégation officielle de 360 membres : 256 spécialistes dans 16 disciplines vivantes (conte, chant, danse, mode, artisanat, gastronomie, rituels), 24 animateurs et 80 jurés indépendants.',
      voiceScript:
        'Les Jeux de Yony appartiennent à tous les peuples. Chaque territoire peut rassembler sa délégation de trois cent soixante voix : deux cent cinquante-six spécialistes dans seize formes d’expression, du conte à la danse, de la mode à la gastronomie, accompagnés de vingt-quatre animateurs et de quatre-vingts jurés. Une même valeur humaine, traduite dans seize arts différents : c’est là que la diversité devient une force partagée.',
    },
    {
      id: 'vision-07-yony-places',
      number: 7,
      imageUrl: '/assets/images/vision/ch07_yony_places_v2.jpg',
      kicker: 'Chapitre 7',
      title: 'Yony Places',
      subtitle: 'Des lieux réels ouverts à toutes origines.',
      summary:
        'Les Yony Places sont des lieux partenaires où chacun, de toute origine, peut se rencontrer dans la vie réelle et partager un témoignage en scannant un simple QR code, pour nourrir une mémoire humaine commune.',
      voiceScript:
        'Les Jeux vivent aussi dans la vraie vie. Les Yony Places sont des lieux partenaires ouverts à toutes les origines, où l’on se retrouve autour d’un échange sincère. En ligne ou sur place grâce à un simple code, chacun peut laisser un témoignage, une image, un son ou une histoire. Ensemble, ces rencontres dessinent la mémoire vivante de notre époque.',
    },
    {
      id: 'vision-08-duos',
      number: 8,
      imageUrl: '/assets/images/vision/ch08_duos_ikin.jpg',
      kicker: 'Chapitre 8',
      title: 'Duos et Ikin',
      subtitle: 'Des duels en miroir pour gagner chaque clé.',
      summary:
        'Deux nations se répondent en miroir sur une même valeur et un même art. Les jurés votent avec équité, sans jamais juger leur pays, pour offrir un Ikin et aider à ouvrir les Portes de l’Oubli.',
      voiceScript:
        'Une valeur et un art sont tirés au sort, puis deux nations proposent leurs œuvres en miroir. Les jurés du monde entier votent avec justesse, jamais pour leur propre pays. La nation gagnante remporte un Ikin de Feu, de Terre, d’Air ou d’Eau, qu’elle peut déposer pour ouvrir un cadenas d’une Amazone. Au bout de trois cent soixante jours, les huit nations en tête forment les Yony Nations.',
    },
    {
      id: 'vision-09-clotilda',
      number: 9,
      imageUrl: '/assets/images/vision/ch09_clotilda.jpg',
      kicker: 'Chapitre 9',
      title: 'La mémoire du Clotilda',
      subtitle: '1860, la blessure à regarder en face.',
      summary:
        'En 1860, le Clotilda, dernier navire négrier connu, a quitté Ouidah, au Bénin, pour l’Alabama. L’ONU a reconnu l’esclavage et la traite comme le plus grand crime contre l’humanité. Se souvenir éclaire ce que nous devons réparer.',
      voiceScript:
        'En mille huit cent soixante, le Clotilda, dernier navire négrier connu, a quitté Ouidah, au Bénin, pour transformer des vies humaines en marchandise. L’ONU a reconnu l’esclavage et la traite comme le plus grand crime contre l’humanité. Si nous rappelons cette date et ce nom, ce n’est pas pour rester enfermés dans la douleur, mais pour regarder la blessure en face. Savoir ce qui a été brisé nous montre ce qu’il faut réparer ensemble.',
    },
    {
      id: 'vision-10-voyage',
      number: 10,
      imageUrl: '/assets/images/vision/ch10_voyage_egg_v3.jpg',
      kicker: 'Chapitre 10',
      title: 'Le Voyage de l’Œuf',
      subtitle: '24 territoires reliés de 2028 à 2029.',
      summary:
        'Comme la flamme olympique, un Œuf sculpté au Bénin traversera 24 territoires du 10 janvier 2028 au 3 janvier 2029, jusqu’à Africatown aux États-Unis, là où le trajet du Clotilda s’est arrêté.',
      voiceScript:
        'Voilà pourquoi notre voyage répond à l’histoire. Comme la flamme olympique, un Œuf sculpté au Bénin traversera vingt-quatre territoires, du dix janvier deux mille vingt-huit au trois janvier deux mille vingt-neuf. D’Afrique en Amérique, il reliera les peuples et les mémoires jusqu’à Africatown, aux États-Unis. Là où un navire avait brisé des liens, l’Œuf revient les refermer dans la paix et la lumière.',
    },
    {
      id: 'vision-11-ecosystem',
      number: 11,
      imageUrl: '/assets/images/vision/ch11_ecosystem.jpg',
      kicker: 'Chapitre 11',
      title: 'Un écosystème durable',
      subtitle: 'Un modèle solide pensé pour traverser le temps.',
      summary:
        'Chaque nation dispose d’un pavillon numérique réunissant sa délégation, ses projets à impact, sa vitrine culturelle et ses sponsors. Délégations, Yony Places, institutions, mécènes et investisseurs bâtissent une économie pérenne et utile.',
      voiceScript:
        'Une grande vision ne dure que si elle repose sur une économie saine et durable. Chaque territoire dispose d’un pavillon numérique réunissant ses trois cent soixante visages, ses projets sociaux et écologiques, sa vitrine culturelle et ses sponsors. Les partenaires deviennent aussi des Yony Places dans le monde réel. Ensemble, délégations, institutions, mécènes et investisseurs font naître un écosystème solide, utile et capable de grandir édition après édition.',
    },
    {
      id: 'vision-12-tomorrow',
      number: 12,
      imageUrl: '/assets/images/vision/ch12_tomorrow.jpg',
      kicker: 'Chapitre 12',
      title: 'Les Jeux de demain',
      subtitle: 'Un rendez-vous mondial pour respirer ensemble.',
      summary:
        'Pensés pour devenir un rendez-vous mondial régulier et biennal, les Jeux de Yony offrent une année entière pour respirer, créer et se reconnaître, portés à chaque édition par les technologies de leur temps.',
      voiceScript:
        'Imaginez un futur où, régulièrement, la planète entière se donne un rendez-vous attendu comme les Jeux olympiques. Une année entière pour respirer, créer, écouter les sagesses et réparer nos liens, portée à chaque édition par les technologies de son temps. Individuellement, chacun y trouve sa place et sa voix. Collectivement, nous bâtissons un patrimoine vivant et biennal. Ce premier cycle n’est que le commencement. Je vous laisse maintenant parcourir librement notre univers.',
    },
  ],

  en: [
    {
      id: 'vision-01-cycle',
      number: 1,
      imageUrl: '/assets/images/vision/ch01_cycle_v2.jpg',
      kicker: 'Chapter 1',
      title: 'A new cycle',
      subtitle: 'Healing the bond between culture and humanity.',
      summary:
        'By devaluing cultures, ancestral wisdom, and feminine strength, our world weakened human dignity and living ecosystems. A new cycle opens, inviting us to imagine everything differently.',
      voiceScript:
        'Look at the world around us. Something has reached the end of its breath. For centuries, ancient cultures were pushed into silence, wisdom was diminished, the strength of women was undervalued, and with it the true worth of every human being. Yet every ending prepares a birth. We are entering a new cycle. And in this cycle, we need a global gathering capable of uniting us differently.',
    },
    {
      id: 'vision-02-legend',
      number: 2,
      imageUrl: '/assets/images/vision/ch02_legend.jpg',
      kicker: 'Chapter 2',
      title: 'The Legend of Yony',
      subtitle: 'A shattered Egg, 360 Amazons to free.',
      summary:
        'Yony, Queen of Harmony, preserved world balance through an Egg holding the energy of harmony. Out of jealousy, King Édatawun locked her 360 Amazons behind the Gates of Oblivion. The Egg shattered into 24 fragments, and imbalance settled upon Earth.',
      voiceScript:
        'In Fongbe, Gbè hɛn azǐn bɔ ayǐ jlo means: the Universe holds the Egg that the Earth longs for. Yony, Queen of Harmony, preserved balance in the world. Her main attribute was an Egg holding the energy of harmony. Out of jealousy, King Édatawun locked her three hundred and sixty Amazons, guardians of Yony and the Egg of balance, behind the Gates of Oblivion. As a result, the Egg shattered into twenty-four fragments, and imbalance spread across the Earth.',
    },
    {
      id: 'vision-03-four-locks',
      number: 3,
      imageUrl: '/assets/images/vision/ch03_four_locks.jpg',
      kicker: 'Chapter 3',
      title: 'Freeing the Amazons',
      subtitle: 'Four seals lock every Gate of Oblivion.',
      summary:
        'Each Amazon waits behind a Gate of Oblivion sealed by four magical padlocks. To open the gate and set her free, four sacred seeds called Ikin must fill each lock: Fire, Earth, Air, and Water.',
      voiceScript:
        'How do we restore balance on Earth? By freeing the three hundred and sixty Amazons, one by one. Each is held behind a Gate of Oblivion sealed by four magical locks. To open that gate, four sacred seeds called Ikin must be gathered: Fire, Earth, Air, and Water. When all four keys are placed, the gate swings open, the Amazon returns to the light, and the world recovers a measure of harmony.',
    },
    {
      id: 'vision-04-amazones',
      number: 4,
      imageUrl: '/assets/images/vision/ch04_amazones.jpg',
      kicker: 'Chapter 4',
      title: 'Amazons & Yony Stars',
      subtitle: 'Restoring balance and honoring the Earth.',
      summary:
        'Portraying these values as Amazons rebalances a world long shaped by masculine symbols, without ever excluding men. Each Amazon is carried in real life by a woman: a Yony Star.',
      voiceScript:
        'For a long time, the world told its story through masculine symbols. Placing Amazons and women at the center today, inspired by the heritage of Vodun, does not exclude men: it restores balance. It honors the Earth and awakens in everyone, woman or man, the capacity to care and create. Behind each of the three hundred and sixty Amazons stands a real woman, a Yony Star, who embodies her value and helps it shine.',
    },
    {
      id: 'vision-05-fa-yanantin',
      number: 5,
      imageUrl: '/assets/images/vision/ch05_fa_yanantin_v2.jpg',
      kicker: 'Chapter 5',
      title: 'Fâ and Yanantin',
      subtitle: 'Benin and the Andes uniting to shape the Games.',
      summary:
        'The Fâ tradition of Benin, recognized by UNESCO, inspired the matrix of 360 values. The Andean philosophy of yanantin gave them expression: duos competing in service of necessary complementarity.',
      voiceScript:
        'Two great wisdom traditions shaped the architecture of the Games. On one side stands Fâ, a major tradition of Benin recognized by UNESCO: its sixteen primary signs guided us to sixteen solar virtues, joined by eight lunar virtues to unfold three hundred and sixty living values. On the other stands yanantin, from the Andean philosophy of Peru: the art of uniting opposites. Together they give birth to duos shaped like competition, not to divide, but to reveal a necessary complementarity.',
    },
    {
      id: 'vision-06-delegations',
      number: 6,
      imageUrl: '/assets/images/vision/ch06_delegations.jpg',
      kicker: 'Chapter 6',
      title: 'Delegations & 16 Arts',
      subtitle: '360 equal voices from every territory.',
      summary:
        'Any territory can form an official delegation of 360 members: 256 specialists across 16 living disciplines (storytelling, song, dance, fashion, craft, gastronomy, rituals), 24 hosts, and 80 independent jurors.',
      voiceScript:
        'Yony Games belong to every people on Earth. Any territory can gather its delegation of three hundred and sixty voices: two hundred and fifty-six specialists across sixteen living expressions, from storytelling to dance, fashion to gastronomy, alongside twenty-four hosts and eighty jurors. One human value translated through sixteen arts: that is how diversity becomes shared strength.',
    },
    {
      id: 'vision-07-yony-places',
      number: 7,
      imageUrl: '/assets/images/vision/ch07_yony_places_v2.jpg',
      kicker: 'Chapter 7',
      title: 'Yony Places',
      subtitle: 'Real places open to people of all origins.',
      summary:
        'Yony Places are partner venues where people of every background meet in real life and share a testimony with a simple QR code, building a shared living memory together.',
      voiceScript:
        'The Games also live in the real world. Yony Places are partner venues open to people of every origin, where neighbors and travelers meet for genuine exchange. Online or on site through a simple code, anyone can leave a story, an image, a sound, or a voice. Together, these encounters weave the living memory of our time.',
    },
    {
      id: 'vision-08-duos',
      number: 8,
      imageUrl: '/assets/images/vision/ch08_duos_ikin.jpg',
      kicker: 'Chapter 8',
      title: 'Duos & Ikin',
      subtitle: 'Mirror encounters winning each sacred key.',
      summary:
        'Two nations mirror each other on a shared value and art. Jurors vote neutrally, never for their own country, awarding an Ikin seed to help unlock the Gates of Oblivion.',
      voiceScript:
        'A value and an art are drawn, and two nations respond in mirror. Jurors worldwide vote with fairness, never for their own country. The winning nation earns a sacred seed, an Ikin of Fire, Earth, Air, or Water, to unlock a seal of an Amazon. After three hundred and sixty days, the leading eight nations form the Yony Nations.',
    },
    {
      id: 'vision-09-clotilda',
      number: 9,
      imageUrl: '/assets/images/vision/ch09_clotilda.jpg',
      kicker: 'Chapter 9',
      title: 'Remembering Clotilda',
      subtitle: '1860, a wound we face with dignity.',
      summary:
        'In 1860, the Clotilda, the last known slave ship, departed Ouidah, Benin, for Alabama. The United Nations recognized slavery and the slave trade as the greatest crime against humanity. Remembering illuminates what we must heal.',
      voiceScript:
        'In eighteen sixty, the Clotilda, the last known slave ship, left Ouidah, Benin, turning human lives into cargo. The United Nations recognized slavery and the slave trade as the greatest crime against humanity. We speak this date and this name not to remain trapped in pain, but to look the wound in the eye. Knowing what was broken shows us what we must heal together.',
    },
    {
      id: 'vision-10-voyage',
      number: 10,
      imageUrl: '/assets/images/vision/ch10_voyage_egg_v3.jpg',
      kicker: 'Chapter 10',
      title: 'Journey of the Egg',
      subtitle: '24 territories linked from 2028 to 2029.',
      summary:
        'Like the Olympic flame, a sculpted Egg from Benin will cross 24 territories from January 10, 2028 to January 3, 2029, ending in Africatown, USA, where the Clotilda once arrived.',
      voiceScript:
        'That is why our journey answers history. Like the Olympic flame, an Egg sculpted in Benin will travel across twenty-four territories from January tenth twenty twenty-eight to January third twenty twenty-nine. From Africa to America, it connects peoples and memories all the way to Africatown, in the United States. Where a ship once severed bonds, the Egg returns to close the circle in peace and light.',
    },
    {
      id: 'vision-11-ecosystem',
      number: 11,
      imageUrl: '/assets/images/vision/ch11_ecosystem.jpg',
      kicker: 'Chapter 11',
      title: 'A sustainable ecosystem',
      subtitle: 'A resilient model built to endure.',
      summary:
        'Each nation hosts a digital pavilion uniting its delegation, impact projects, cultural showcase, and sponsors. Delegations, Yony Places, institutions, patrons, and investors sustain a useful, lasting economy.',
      voiceScript:
        'A great vision endures only on a healthy, sustainable economy. Each territory hosts a digital pavilion bringing together its three hundred and sixty faces, social and ecological projects, cultural showcase, and sponsors. Partners also become real-world Yony Places. Together, delegations, institutions, patrons, and investors build a resilient ecosystem meant to grow edition after edition.',
    },
    {
      id: 'vision-12-tomorrow',
      number: 12,
      imageUrl: '/assets/images/vision/ch12_tomorrow.jpg',
      kicker: 'Chapter 12',
      title: 'Games of tomorrow',
      subtitle: 'A global gathering to breathe together.',
      summary:
        'Designed as a recurring biennial global gathering, Yony Games offer one full year to breathe, create, and recognize one another, carried in each edition by the technologies of its era.',
      voiceScript:
        'Imagine a future where, regularly, the entire planet gathers for a moment awaited like the Olympic Games. One full year to breathe, create, listen to wisdom, and mend our bonds, carried by the technologies of its era. Individually, each person finds their place and their voice. Collectively, we build a living biennial heritage. This first cycle is only the beginning. Now take your time to freely explore our universe.',
    },
  ],

  es: [
    {
      id: 'vision-01-cycle',
      number: 1,
      imageUrl: '/assets/images/vision/ch01_cycle_v2.jpg',
      kicker: 'Capítulo 1',
      title: 'Un nuevo ciclo',
      subtitle: 'Sanar el vínculo entre cultura y humanidad.',
      summary:
        'Al devaluar las culturas, las sabidurías ancestrales y lo femenino, el mundo fragilizó lo humano y la vida. Se abre un nuevo ciclo para imaginarlo todo de otro modo.',
      voiceScript:
        'Mira el mundo que nos rodea. Algo llega al final de su aliento. Durante siglos se silenció a las culturas antiguas, se debilitó la sabiduría, se redujo la fuerza de las mujeres y se olvidó el verdadero valor de cada ser humano. Pero todo final anuncia un nacimiento. Entramos en un nuevo ciclo, y necesitamos un gran encuentro capaz de reunirnos de otra manera.',
    },
    {
      id: 'vision-02-legend',
      number: 2,
      imageUrl: '/assets/images/vision/ch02_legend.jpg',
      kicker: 'Capítulo 2',
      title: 'La Leyenda de Yony',
      subtitle: 'Un Huevo roto, 360 Amazonas por liberar.',
      summary:
        'Yony, Reina de la Armonía, garantizaba el equilibrio del mundo gracias a un Huevo que contenía la energía de la armonía. Por envidia, el rey Édatawun encerró a sus 360 Amazonas tras las Puertas del Olvido. El Huevo se rompió en 24 fragmentos y el desequilibrio llegó a la Tierra.',
      voiceScript:
        'En fongbé, Gbè hɛn azǐn bɔ ayǐ jlo significa: el Universo sostiene el Huevo que la Tierra anhela. Yony, Reina de la Armonía, garantizaba el equilibrio en el mundo. Su atributo principal era un Huevo que guardaba la energía de la armonía. Por envidia, el rey Édatawun encerró a las trescientas sesenta Amazonas de Yony que velaban por ella y por el Huevo tras las Puertas del Olvido. Como consecuencia, el Huevo se rompió en veinticuatro fragmentos y el desequilibrio se instaló en la Tierra.',
    },
    {
      id: 'vision-03-four-locks',
      number: 3,
      imageUrl: '/assets/images/vision/ch03_four_locks.jpg',
      kicker: 'Capítulo 3',
      title: 'Liberar a las Amazonas',
      subtitle: 'Cuatro candados sellan cada Puerta del Olvido.',
      summary:
        'Cada Amazona espera tras una Puerta del Olvido cerrada con cuatro candados mágicos. Para abrirla y liberarla, se debe colocar una semilla sagrada llamada Ikin en cada candado: Fuego, Tierra, Aire y Agua.',
      voiceScript:
        '¿Cómo devolver el equilibrio a la Tierra? Liberando una a una a las trescientas sesenta Amazonas. Cada una aguarda tras una Puerta del Olvido sellada con cuatro candados mágicos. Para abrir esa puerta hay que reunir cuatro semillas sagradas llamadas Ikin: Fuego, Tierra, Aire y Agua. Al colocar las cuatro llaves, la puerta se abre, la Amazona recupera su luz y el mundo recobra parte de su armonía.',
    },
    {
      id: 'vision-04-amazones',
      number: 4,
      imageUrl: '/assets/images/vision/ch04_amazones.jpg',
      kicker: 'Capítulo 4',
      title: 'Amazonas y Yony Stars',
      subtitle: 'Restablecer el equilibrio y honrar la Tierra.',
      summary:
        'Representar estos valores como Amazonas equilibra un mundo marcado por símbolos masculinos, sin excluir jamás a los hombres. Cada Amazona cobra vida junto a una mujer real: una Yony Star.',
      voiceScript:
        'Durante mucho tiempo el mundo relató sus fuerzas con símbolos masculinos. Situar hoy a las Amazonas y a las mujeres en el centro, inspiradas en el legado del Vodun, no excluye a los hombres: restablece el equilibrio y despierta en cada persona su capacidad de cuidado y creación. Detrás de cada una de las trescientas sesenta Amazonas camina una mujer real, una Yony Star, que le da voz y presencia.',
    },
    {
      id: 'vision-05-fa-yanantin',
      number: 5,
      imageUrl: '/assets/images/vision/ch05_fa_yanantin_v2.jpg',
      kicker: 'Capítulo 5',
      title: 'El Fâ y el Yanantin',
      subtitle: 'Benín y los Andes unidos en los Juegos.',
      summary:
        'La tradición del Fâ en Benín, reconocida por la UNESCO, inspiró las 360 valores. La filosofía andina del yanantin dio su forma de expresión: dúos en competencia al servicio de una complementariedad necesaria.',
      voiceScript:
        'Dos grandes sabidurías sostienen la arquitectura de los Juegos. Por un lado, el Fâ, tradición mayor de Benín reconocida por la UNESCO: sus dieciséis signos principales nos guiaron hacia dieciséis virtudes solares, a las que sumamos ocho lunares para desplegar trescientos sesenta valores vivos. Por el otro, el yanantin de los Andes del Perú: el arte de unir los opuestos. Juntas dan vida a dúos que toman forma de competencia, no para dividir, sino para expresar una complementariedad necesaria.',
    },
    {
      id: 'vision-06-delegations',
      number: 6,
      imageUrl: '/assets/images/vision/ch06_delegations.jpg',
      kicker: 'Capítulo 6',
      title: 'Delegaciones y 16 Artes',
      subtitle: '360 voces iguales en cada territorio.',
      summary:
        'Todo territorio puede formar una delegación oficial de 360 miembros: 256 especialistas en 16 artes vivas (cuento, canto, danza, moda, artesanía, gastronomía, rituales), 24 animadores y 80 jurados independientes.',
      voiceScript:
        'Los Juegos de Yony pertenecen a todos los pueblos. Cada territorio reúne su delegación de trescientas sesenta voces: doscientos cincuenta y seis especialistas en dieciséis expresiones artísticas, veinticuatro animadores y ochenta jurados. Un mismo valor humano expresado en dieciséis artes distintas: así la diversidad se vuelve fuerza compartida.',
    },
    {
      id: 'vision-07-yony-places',
      number: 7,
      imageUrl: '/assets/images/vision/ch07_yony_places_v2.jpg',
      kicker: 'Capítulo 7',
      title: 'Yony Places',
      subtitle: 'Lugares reales abiertos a todo origen.',
      summary:
        'Las Yony Places son espacios aliados donde personas de cualquier origen se encuentran en la vida real y comparten un testimonio con un simple código QR, tejiendo una memoria humana común.',
      voiceScript:
        'Los Juegos viven también en la vida real. Las Yony Places son espacios aliados abiertos a personas de todos los orígenes, donde el encuentro ocurre cara a cara. En línea o en el lugar mediante un simple código, cada persona puede dejar una historia, una imagen o un sonido. Juntos dibujamos la memoria viva de nuestra época.',
    },
    {
      id: 'vision-08-duos',
      number: 8,
      imageUrl: '/assets/images/vision/ch08_duos_ikin.jpg',
      kicker: 'Capítulo 8',
      title: 'Dúos e Ikin',
      subtitle: 'Duelos en espejo para ganar cada llave.',
      summary:
        'Dos naciones dialogan en espejo sobre un valor y un arte. Los jurados votan con equidad, sin juzgar jamás a su país, para otorgar un Ikin y abrir las Puertas del Olvido.',
      voiceScript:
        'Se sortea un valor y un arte, y dos naciones responden en espejo. Los jurados del mundo votan con justicia, jamás por su propio país. La nación ganadora recibe un Ikin de Fuego, Tierra, Aire o Agua para abrir un candado de una Amazona. Tras trescientos sesenta días, las ocho naciones líderes forman las Yony Nations.',
    },
    {
      id: 'vision-09-clotilda',
      number: 9,
      imageUrl: '/assets/images/vision/ch09_clotilda.jpg',
      kicker: 'Capítulo 9',
      title: 'Memoria del Clotilda',
      subtitle: '1860, una herida que miramos de frente.',
      summary:
        'En 1860, el Clotilda, último barco negrero conocido, partió de Ouidah, Benín, hacia Alabama. La ONU reconoció la esclavitud y la trata como el mayor crimen contra la humanidad. Recordar ilumina lo que debemos reparar.',
      voiceScript:
        'En mil ochocientos sesenta, el Clotilda, el último barco negrero conocido, partió de Ouidah, en Benín, convirtiendo vidas humanas en mercancía. La ONU reconoció la esclavitud y la trata como el mayor crimen contra la humanidad. Recordamos esta fecha y este nombre no para quedarnos en el dolor, sino para mirar la herida de frente y saber qué debemos reparar juntos.',
    },
    {
      id: 'vision-10-voyage',
      number: 10,
      imageUrl: '/assets/images/vision/ch10_voyage_egg_v3.jpg',
      kicker: 'Capítulo 10',
      title: 'El Viaje del Huevo',
      subtitle: '24 territorios unidos de 2028 a 2029.',
      summary:
        'Como la antorcha olímpica, un Huevo tallado en Benín recorrerá 24 territorios del 10 de enero de 2028 al 3 de enero de 2029, culminando en Africatown, Estados Unidos.',
      voiceScript:
        'Por eso nuestro viaje responde a la historia. Como la llama olímpica, un Huevo tallado en Benín recorrerá veinticuatro territorios del diez de enero de dos mil veintiocho al tres de enero de dos mil veintinueve, hasta Africatown en Estados Unidos. Allí donde un barco rompió vínculos, el Huevo vuelve para cerrarlos en paz y luz.',
    },
    {
      id: 'vision-11-ecosystem',
      number: 11,
      imageUrl: '/assets/images/vision/ch11_ecosystem.jpg',
      kicker: 'Capítulo 11',
      title: 'Un ecosistema sostenible',
      subtitle: 'Un modelo sólido pensado para perdurar.',
      summary:
        'Cada nación dispone de un pabellón digital que reúne delegación, proyectos de impacto, cultura y patrocinadores. Delegaciones, Yony Places, instituciones, mecenas e inversores sostienen una economía útil y duradera.',
      voiceScript:
        'Una gran visión solo perdura con una economía sana y sostenible. Cada territorio cuenta con su pabellón digital que reúne sus trescientos sesenta rostros, proyectos sociales y ecológicos, cultura y patrocinadores. Las empresas aliadas se convierten también en Yony Places en el mundo real. Juntos construimos un ecosistema sólido capaz de crecer edición tras edición.',
    },
    {
      id: 'vision-12-tomorrow',
      number: 12,
      imageUrl: '/assets/images/vision/ch12_tomorrow.jpg',
      kicker: 'Capítulo 12',
      title: 'Juegos del mañana',
      subtitle: 'Un encuentro mundial para respirar juntos.',
      summary:
        'Pensados como un encuentro mundial bienal, los Juegos de Yony regalan un año entero para respirar, crear y reconocerse, impulsados en cada edición por las tecnologías de su tiempo.',
      voiceScript:
        'Imagina un futuro en el que el planeta se reúna con regularidad, como en los Juegos Olímpicos. Un año entero para respirar, crear, escuchar sabidurías y reparar nuestros lazos, con la tecnología de cada época. Cada persona halla su lugar y su voz; juntos levantamos un patrimonio vivo y bienal. Este primer ciclo apenas comienza. Te dejo ahora recorrer libremente nuestro universo.',
    },
  ],

  pt: [
    {
      id: 'vision-01-cycle',
      number: 1,
      imageUrl: '/assets/images/vision/ch01_cycle_v2.jpg',
      kicker: 'Capítulo 1',
      title: 'Um novo ciclo',
      subtitle: 'Curar o vínculo entre cultura e humanidade.',
      summary:
        'Ao desvalorizar culturas, sabedorias ancestrais e a força feminina, o mundo fragilizou o humano e a vida. Abre-se um novo ciclo para imaginarmos tudo de outro modo.',
      voiceScript:
        'Olhe para o mundo ao nosso redor. Algo chega ao fim do seu fôlego. Por séculos, culturas antigas foram silenciadas, sabedorias enfraquecidas, a força das mulheres diminuída e esquecemos o verdadeiro valor de cada ser humano. Mas todo fim anuncia um nascimento. Entramos em um novo ciclo e precisamos de um grande encontro capaz de nos reunir de outra maneira.',
    },
    {
      id: 'vision-02-legend',
      number: 2,
      imageUrl: '/assets/images/vision/ch02_legend.jpg',
      kicker: 'Capítulo 2',
      title: 'A Lenda de Yony',
      subtitle: 'Um Ovo partido, 360 Amazonas a libertar.',
      summary:
        'Yony, Rainha da Harmonia, garantia o equilíbrio do mundo graças a um Ovo que guardava a energia da harmonia. Por inveja, o rei Édatawun prendeu suas 360 Amazonas atrás das Portas do Esquecimento. O Ovo partiu-se em 24 fragmentos e o desequilíbrio instalou-se na Terra.',
      voiceScript:
        'Em fongbé, Gbè hɛn azǐn bɔ ayǐ jlo significa: o Universo guarda o Ovo que a Terra almeja. Yony, Rainha da Harmonia, garantia o equilíbrio no mundo. Seu principal atributo era um Ovo que continha a energia da harmonia. Por inveja, o rei Édatawun prendeu as trezentas e sessenta Amazonas de Yony que velavam por ela e pelo Ovo atrás das Portas do Esquecimento. Como consequência, o Ovo partiu-se em vinte e quatro fragmentos e o desequilíbrio se instalou na Terra.',
    },
    {
      id: 'vision-03-four-locks',
      number: 3,
      imageUrl: '/assets/images/vision/ch03_four_locks.jpg',
      kicker: 'Capítulo 3',
      title: 'Libertar as Amazonas',
      subtitle: 'Quatro cadeados selam cada Porta do Esquecimento.',
      summary:
        'Cada Amazona aguarda atrás de uma Porta do Esquecimento selada por quatro cadeados mágicos. Para abri-la e libertá-la, é preciso colocar uma semente sagrada chamada Ikin em cada cadeado: Fogo, Terra, Ar e Água.',
      voiceScript:
        'Como restaurar o equilíbrio na Terra? Libertando uma a uma as trezentas e sessenta Amazonas. Cada uma aguarda atrás de uma Porta do Esquecimento fechada por quatro cadeados mágicos. Para abri-la, precisamos reunir quatro sementes sagradas chamadas Ikin: Fogo, Terra, Ar e Água. Quando as quatro chaves são colocadas, a porta se abre, a Amazona reencontra sua luz e o mundo recupera parte de sua harmonia.',
    },
    {
      id: 'vision-04-amazones',
      number: 4,
      imageUrl: '/assets/images/vision/ch04_amazones.jpg',
      kicker: 'Capítulo 4',
      title: 'Amazonas e Yony Stars',
      subtitle: 'Restaurar o equilíbrio e honrar a Terra.',
      summary:
        'Retratar esses valores como Amazonas reequilibra um mundo marcado por símbolos masculinos, sem nunca excluir os homens. Cada Amazona ganha vida ao lado de uma mulher real: uma Yony Star.',
      voiceScript:
        'Por muito tempo o mundo contou sua história por meio de símbolos masculinos. Colocar hoje as Amazonas e as mulheres no centro, inspiradas no legado do Vodun, não exclui os homens: restaura o equilíbrio e desperta em cada pessoa sua capacidade de cuidado e criação. Por trás de cada uma das trezentas e sessenta Amazonas está uma mulher real, uma Yony Star, dando voz e luz ao seu valor.',
    },
    {
      id: 'vision-05-fa-yanantin',
      number: 5,
      imageUrl: '/assets/images/vision/ch05_fa_yanantin_v2.jpg',
      kicker: 'Capítulo 5',
      title: 'O Fâ e o Yanantin',
      subtitle: 'Benim e Andes unidos para criar os Jogos.',
      summary:
        'A tradição do Fâ no Benim, reconhecida pela UNESCO, inspirou os 360 valores. A filosofia andina do yanantin deu sua forma de expressão: duos em competição a serviço de uma complementaridade necessária.',
      voiceScript:
        'Duas grandes sabedorias sustentam a arquitetura dos Jogos. De um lado, o Fâ, tradição maior do Benim reconhecida pela UNESCO: seus dezesseis signos principais guiaram dezesseis virtudes solares, às quais somamos oito virtudes lunares para revelar trezentos e sessenta valores vivos. Do outro, o yanantin dos Andes do Peru: a arte de unir os opostos. Juntas dão origem a duos em forma de competição, não para dividir, mas para revelar uma complementaridade necessária.',
    },
    {
      id: 'vision-06-delegations',
      number: 6,
      imageUrl: '/assets/images/vision/ch06_delegations.jpg',
      kicker: 'Capítulo 6',
      title: 'Delegações e 16 Artes',
      subtitle: '360 vozes em igualdade em cada território.',
      summary:
        'Qualquer território pode formar uma delegação oficial de 360 membros: 256 especialistas em 16 artes vivas (conto, canto, dança, moda, artesanato, gastronomia, rituais), 24 animadores e 80 jurados independentes.',
      voiceScript:
        'Os Jogos de Yony pertencem a todos os povos. Cada território reúne sua delegação de trezentas e sessenta vozes: duzentos e cinquenta e seis especialistas em dezesseis expressões artísticas, vinte e quatro animadores e oitenta jurados. Um mesmo valor humano traduzido em dezesseis artes: assim a diversidade vira força compartilhada.',
    },
    {
      id: 'vision-07-yony-places',
      number: 7,
      imageUrl: '/assets/images/vision/ch07_yony_places_v2.jpg',
      kicker: 'Capítulo 7',
      title: 'Yony Places',
      subtitle: 'Locais reais abertos a todas as origens.',
      summary:
        'As Yony Places são locais parceiros onde pessoas de qualquer origem se encontram na vida real e compartilham um testemunho com um simples código QR, construindo uma memória humana comum.',
      voiceScript:
        'Os Jogos também acontecem na vida real. As Yony Places são locais parceiros abertos a todas as origens, onde as pessoas se reúnem em trocas verdadeiras. Online ou presencialmente com um simples código, qualquer pessoa pode deixar uma história, uma imagem ou um som. Juntos criamos a memória viva do nosso tempo.',
    },
    {
      id: 'vision-08-duos',
      number: 8,
      imageUrl: '/assets/images/vision/ch08_duos_ikin.jpg',
      kicker: 'Capítulo 8',
      title: 'Duos e Ikin',
      subtitle: 'Encontros em espelho para cada chave sagrada.',
      summary:
        'Duas nações respondem em espelho sobre um valor e uma arte. Os jurados votam com justiça, sem jamais julgar o próprio país, concedendo um Ikin para abrir as Portas do Esquecimento.',
      voiceScript:
        'Um valor e uma arte são sorteados, e duas nações apresentam suas obras em espelho. Jurados do mundo inteiro votam com equidade, nunca pelo próprio país. A nação vencedora recebe um Ikin de Fogo, Terra, Ar ou Água para abrir um cadeado de uma Amazona. Ao fim de trezentos e sessenta dias, as oito nações líderes formam as Yony Nations.',
    },
    {
      id: 'vision-09-clotilda',
      number: 9,
      imageUrl: '/assets/images/vision/ch09_clotilda.jpg',
      kicker: 'Capítulo 9',
      title: 'Memória do Clotilda',
      subtitle: '1860, uma ferida vista de frente.',
      summary:
        'Em 1860, o Clotilda, último navio negreiro conhecido, partiu de Ouidah, no Benim, rumo ao Alabama. A ONU reconheceu a escravidão e o tráfico como o maior crime contra a humanidade. Lembrar orienta o que precisamos reparar.',
      voiceScript:
        'Em mil oitocentos e sessenta, o Clotilda, último navio negreiro conhecido, partiu de Ouidah, no Benim, transformando vidas humanas em mercadoria. A ONU reconheceu a escravidão e o tráfico como o maior crime contra a humanidade. Recordamos essa data e esse nome não para permanecer na dor, mas para olhar a ferida de frente e saber o que devemos reparar juntos.',
    },
    {
      id: 'vision-10-voyage',
      number: 10,
      imageUrl: '/assets/images/vision/ch10_voyage_egg_v3.jpg',
      kicker: 'Capítulo 10',
      title: 'A Viagem do Ovo',
      subtitle: '24 territórios ligados de 2028 a 2029.',
      summary:
        'Como a chama olímpica, um Ovo esculpido no Benim cruzará 24 territórios de 10 de janeiro de 2028 a 3 de janeiro de 2029, encerrando sua rota em Africatown, nos Estados Unidos.',
      voiceScript:
        'Por isso nossa viagem responde à história. Como a chama olímpica, um Ovo esculpido no Benim percorrerá vinte e quatro territórios, de dez de janeiro de dois mil e vinte e oito a três de janeiro de dois mil e vinte e nove, até Africatown nos Estados Unidos. Onde um navio rompeu laços, o Ovo retorna para fechá-los em paz e luz.',
    },
    {
      id: 'vision-11-ecosystem',
      number: 11,
      imageUrl: '/assets/images/vision/ch11_ecosystem.jpg',
      kicker: 'Capítulo 11',
      title: 'Um ecossistema sustentável',
      subtitle: 'Um modelo sólido feito para perdurar.',
      summary:
        'Cada nação possui seu pavilhão digital reunindo delegação, projetos de impacto, cultura e patrocinadores. Delegações, Yony Places, instituições, mecenas e investidores sustentam uma economia útil e duradoura.',
      voiceScript:
        'Uma grande visão só permanece viva sobre uma economia saudável e sustentável. Cada território tem seu pavilhão digital com seus trezentos e sessenta rostos, projetos sociais e ecológicos, cultura e patrocinadores. Empresas parceiras tornam-se também Yony Places no mundo real. Juntos construímos um ecossistema sólido pronto para crescer a cada edição.',
    },
    {
      id: 'vision-12-tomorrow',
      number: 12,
      imageUrl: '/assets/images/vision/ch12_tomorrow.jpg',
      kicker: 'Capítulo 12',
      title: 'Jogos do amanhã',
      subtitle: 'Um encontro mundial para respirar juntos.',
      summary:
        'Pensados como um encontro mundial bienal, os Jogos de Yony oferecem um ano inteiro para respirar, criar e se reconhecer, impulsionados a cada edição pelas tecnologias de seu tempo.',
      voiceScript:
        'Imagine um futuro em que o planeta se reúne regularmente, como nos Jogos Olímpicos. Um ano inteiro para respirar, criar, ouvir sabedorias e reparar nossos laços, impulsionado pelas tecnologias do seu tempo. Cada pessoa encontra seu lugar e sua voz; juntos construímos um patrimônio vivo e bienal. Este primeiro ciclo é apenas o começo. Deixo você agora percorrer livremente o nosso universo.',
    },
  ],
};
