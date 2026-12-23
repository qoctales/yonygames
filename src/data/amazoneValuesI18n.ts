import { SupportedLang } from '../services/founderApplications';

export interface LocalizedAmazoneValue {
  key: string;
  label: string;
  factorA: string;
  factorB: string;
  harmony: string;
}

type ValuePack = Record<SupportedLang, Omit<LocalizedAmazoneValue, 'key'>>;

export const AMAZONE_VALUES_I18N: Record<string, ValuePack> = {
  Patience: {
    fr: { label: 'Patience', factorA: 'Sérénité', factorB: 'Persévérance', harmony: "Sans patience, rien de durable ne s'enracine. Elle permet d'apaiser les urgences artificielles et de laisser mûrir les grandes œuvres entre les peuples." },
    en: { label: 'Patience', factorA: 'Serenity', factorB: 'Perseverance', harmony: 'Without patience, nothing lasting takes root. It calms false urgency and gives great collective works time to ripen across peoples.' },
    es: { label: 'Paciencia', factorA: 'Serenidad', factorB: 'Perseverancia', harmony: 'Sin paciencia nada duradero echa raíces. Calma la urgencia artificial y permite que las grandes obras maduren entre los pueblos.' },
    pt: { label: 'Paciência', factorA: 'Serenidade', factorB: 'Perseverança', harmony: 'Sem paciência nada duradouro cria raízes. Ela acalma a urgência artificial e permite que grandes obras amadureçam entre os povos.' },
  },
  Courage: {
    fr: { label: 'Courage', factorA: 'Lucidité', factorB: 'Élan', harmony: "Le courage ouvre des passages là où la peur dresse des murs. Il invite chaque être à défendre ce qui est juste avec clarté et cœur." },
    en: { label: 'Courage', factorA: 'Lucidity', factorB: 'Momentum', harmony: 'Courage opens pathways where fear builds walls. It calls every person to stand for what is right with clarity and heart.' },
    es: { label: 'Coraje', factorA: 'Lucidez', factorB: 'Impulso', harmony: 'El coraje abre caminos donde el miedo levanta muros. Invita a defender lo justo con claridad y corazón.' },
    pt: { label: 'Coragem', factorA: 'Lucidez', factorB: 'Impulso', harmony: 'A coragem abre caminhos onde o medo ergue muros. Ela convida cada pessoa a defender o justo com clareza e coração.' },
  },
  Transmission: {
    fr: { label: 'Transmission', factorA: 'Mémoire', factorB: 'Partage', harmony: "Transmettre évite que la sagesse des anciens ne s'éteigne. C'est relier les générations pour bâtir un avenir conscient de ses racines." },
    en: { label: 'Transmission', factorA: 'Memory', factorB: 'Sharing', harmony: 'Transmission keeps ancestral wisdom alive. It links generations together so our shared future grows from living roots.' },
    es: { label: 'Transmisión', factorA: 'Memoria', factorB: 'Compartir', harmony: 'Transmitir impide que se apague la sabiduría ancestral. Une generaciones para construir un futuro consciente de sus raíces.' },
    pt: { label: 'Transmissão', factorA: 'Memória', factorB: 'Partilha', harmony: 'Transmitir impede que a sabedoria ancestral se apague. Liga gerações para construir um futuro consciente de suas raízes.' },
  },
  Justice: {
    fr: { label: 'Justice', factorA: 'Vérité', factorB: 'Droiture', harmony: "La paix sans justice reste fragile. Développer cette valeur protège la dignité de chacun et restaure la confiance entre les nations." },
    en: { label: 'Justice', factorA: 'Truth', factorB: 'Integrity', harmony: 'Peace without justice remains fragile. Cultivating justice protects every person’s dignity and restores trust between nations.' },
    es: { label: 'Justicia', factorA: 'Verdad', factorB: 'Rectitud', harmony: 'La paz sin justicia es frágil. Cultivarla protege la dignidad de cada ser y restaura la confianza entre las naciones.' },
    pt: { label: 'Justiça', factorA: 'Verdade', factorB: 'Retidão', harmony: 'A paz sem justiça é frágil. Cultivá-la protege a dignidade de cada ser e restaura a confiança entre as nações.' },
  },
  Grâce: {
    fr: { label: 'Grâce', factorA: 'Douceur', factorB: 'Élan', harmony: "La grâce rappelle que la force n'a pas besoin de violence. Elle élève nos gestes et apporte de la beauté jusque dans les épreuves." },
    en: { label: 'Grace', factorA: 'Gentleness', factorB: 'Momentum', harmony: 'Grace reminds us that true strength needs no violence. It elevates our gestures and brings beauty even into hardship.' },
    es: { label: 'Gracia', factorA: 'Dulzura', factorB: 'Impulso', harmony: 'La gracia recuerda que la fuerza no necesita violencia. Eleva nuestros gestos y aporta belleza incluso en la dificultad.' },
    pt: { label: 'Graça', factorA: 'Doçura', factorB: 'Impulso', harmony: 'A graça lembra que a força não precisa de violência. Eleva nossos gestos e traz beleza até nos momentos difíceis.' },
  },
  Espérance: {
    fr: { label: 'Espérance', factorA: 'Confiance', factorB: 'Lumière', harmony: "L'espérance garde l'horizon ouvert lorsque tout semble figé. Elle nourrit l'énergie collective nécessaire pour réinventer le monde." },
    en: { label: 'Hope', factorA: 'Trust', factorB: 'Light', harmony: 'Hope keeps the horizon open when everything feels stuck. It fuels the collective energy needed to reimagine our world.' },
    es: { label: 'Esperanza', factorA: 'Confianza', factorB: 'Luz', harmony: 'La esperanza mantiene el horizonte abierto cuando todo parece detenido. Alimenta la energía colectiva para reinventar el mundo.' },
    pt: { label: 'Esperança', factorA: 'Confiança', factorB: 'Luz', harmony: 'A esperança mantém o horizonte aberto quando tudo parece parado. Alimenta a energia coletiva para reinventar o mundo.' },
  },
  Lucidité: {
    fr: { label: 'Lucidité', factorA: 'Regard', factorB: 'Clarté', harmony: "La lucidité nous libère des illusions et des préjugés qui divisent. Voir clair permet d'agir avec justesse plutôt que par réaction." },
    en: { label: 'Lucidity', factorA: 'Gaze', factorB: 'Clarity', harmony: 'Lucidity frees us from illusions and prejudices that divide. Seeing clearly helps us act with wisdom instead of reaction.' },
    es: { label: 'Lucidez', factorA: 'Mirada', factorB: 'Claridad', harmony: 'La lucidez nos libera de ilusiones y prejuicios que dividen. Ver claro permite actuar con sabiduría en lugar de reaccionar.' },
    pt: { label: 'Lucidez', factorA: 'Olhar', factorB: 'Clareza', harmony: 'A lucidez nos liberta de ilusões e preconceitos que dividem. Ver claro permite agir com sabedoria em vez de reagir.' },
  },
  Bienveillance: {
    fr: { label: 'Bienveillance', factorA: 'Douceur', factorB: 'Écoute', harmony: "La bienveillance adoucit la dureté du quotidien. En choisissant le soin plutôt que le jugement, elle rend notre humanité plus habitable." },
    en: { label: 'Kindness', factorA: 'Gentleness', factorB: 'Listening', harmony: 'Kindness softens the harshness of everyday life. By choosing care over judgment, it makes our shared world truly livable.' },
    es: { label: 'Benevolencia', factorA: 'Dulzura', factorB: 'Escucha', harmony: 'La benevolencia suaviza la dureza cotidiana. Al elegir el cuidado antes que el juicio, hace nuestra humanidad más habitable.' },
    pt: { label: 'Benevolência', factorA: 'Doçura', factorB: 'Escuta', harmony: 'A benevolência suaviza a dureza do cotidiano. Ao escolher o cuidado em vez do julgamento, torna a humanidade mais acolhedora.' },
  },
  Liberté: {
    fr: { label: 'Liberté', factorA: 'Dignité', factorB: 'Responsabilité', harmony: "La vraie liberté grandit avec le respect de celle des autres. Elle permet à chaque voix unique d'enrichir la symphonie humaine." },
    en: { label: 'Freedom', factorA: 'Dignity', factorB: 'Responsibility', harmony: 'True freedom grows alongside respect for others. It allows every unique voice to enrich the human symphony.' },
    es: { label: 'Libertad', factorA: 'Dignidad', factorB: 'Responsabilidad', harmony: 'La verdadera libertad crece respetando la de los demás. Permite que cada voz única enriquezca la sinfonía humana.' },
    pt: { label: 'Liberdade', factorA: 'Dignidade', factorB: 'Responsabilidade', harmony: 'A verdadeira liberdade cresce respeitando a dos outros. Permite que cada voz única enriqueça a sinfonia humana.' },
  },
  Puissance: {
    fr: { label: 'Puissance', factorA: 'Ancrage', factorB: 'Rayonnement', harmony: "La puissance juste ne domine pas : elle protège, bâtit et inspire. Ancrée dans la maîtrise de soi, elle soutient la paix collective." },
    en: { label: 'Power', factorA: 'Grounding', factorB: 'Radiance', harmony: 'True power never dominates: it protects, builds, and inspires. Rooted in self-mastery, it safeguards collective peace.' },
    es: { label: 'Potencia', factorA: 'Arraigo', factorB: 'Irradiación', harmony: 'La verdadera potencia no domina: protege, construye e inspira. Arraigada en el autodominio, sostiene la paz colectiva.' },
    pt: { label: 'Potência', factorA: 'Ancoragem', factorB: 'Irradiação', harmony: 'A verdadeira potência não domina: protege, constrói e inspira. Ancorada no autodomínio, sustenta a paz coletiva.' },
  },
  Intelligence: {
    fr: { label: 'Intelligence', factorA: 'Discernement', factorB: 'Curiosité', harmony: "L'intelligence du lien apprend à dépasser les frontières simples. Elle transforme les crises complexes en solutions créatives et partagées." },
    en: { label: 'Intelligence', factorA: 'Discernment', factorB: 'Curiosity', harmony: 'Relational intelligence looks beyond simple borders. It turns complex crises into creative, shared solutions.' },
    es: { label: 'Inteligencia', factorA: 'Discernimiento', factorB: 'Curiosidad', harmony: 'La inteligencia del vínculo supera fronteras simples. Transforma crisis complejas en soluciones creativas y compartidas.' },
    pt: { label: 'Inteligência', factorA: 'Discernimento', factorB: 'Curiosidade', harmony: 'A inteligência dos vínculos supera fronteiras simples. Transforma crises complexas em soluções criativas e partilhadas.' },
  },
  Reliance: {
    fr: { label: 'Reliance', factorA: 'Accueil', factorB: 'Alliance', harmony: "Nous sommes tous tissés les uns aux autres. La reliance réveille ce sentiment d'unité qui nous fait prendre soin de la planète et des peuples." },
    en: { label: 'Connection', factorA: 'Welcome', factorB: 'Alliance', harmony: 'We are all woven into one another. Connection awakens the sense of unity that moves us to care for our planet and all peoples.' },
    es: { label: 'Conexión', factorA: 'Acogida', factorB: 'Alianza', harmony: 'Todos estamos entrelazados. La conexión despierta ese sentido de unidad que nos lleva a cuidar el planeta y a los pueblos.' },
    pt: { label: 'Conexão', factorA: 'Acolhida', factorB: 'Aliança', harmony: 'Estamos todos entrelaçados. A conexão desperta o senso de unidade que nos move a cuidar do planeta e de todos os povos.' },
  },
  Intuition: {
    fr: { label: 'Intuition', factorA: 'Silence', factorB: 'Justesse', harmony: "Dans le bruit du monde, l'intuition retrouve la boussole intérieure. Elle guide vers des choix profonds, alignés avec le vivant." },
    en: { label: 'Intuition', factorA: 'Silence', factorB: 'Alignment', harmony: 'Amidst the noise of the world, intuition restores our inner compass. It guides us toward choices deeply aligned with life.' },
    es: { label: 'Intuición', factorA: 'Silencio', factorB: 'Justeza', harmony: 'En el ruido del mundo, la intuición recupera la brújula interior. Guía hacia decisiones profundamente alineadas con la vida.' },
    pt: { label: 'Intuição', factorA: 'Silêncio', factorB: 'Justeza', harmony: 'No ruído do mundo, a intuição recupera a bússola interior. Guia escolhas profundamente alinhadas com a vida.' },
  },
  Sincérité: {
    fr: { label: 'Sincérité', factorA: 'Parole', factorB: 'Transparence', harmony: "La sincérité dissout les malentendus à la racine. Elle offre un sol solide sur lequel peuvent naître de vraies alliances." },
    en: { label: 'Sincerity', factorA: 'Voice', factorB: 'Transparency', harmony: 'Sincerity dissolves misunderstanding at the root. It creates solid ground where genuine, lasting alliances can grow.' },
    es: { label: 'Sinceridad', factorA: 'Palabra', factorB: 'Transparencia', harmony: 'La sinceridad disuelve los malentendidos de raíz. Crea un suelo firme donde pueden nacer alianzas verdaderas.' },
    pt: { label: 'Sinceridade', factorA: 'Palavra', factorB: 'Transparência', harmony: 'A sinceridade dissolve mal-entendidos pela raiz. Cria um solo firme onde podem nascer alianças verdadeiras.' },
  },
  Respect: {
    fr: { label: 'Respect', factorA: 'Regard', factorB: 'Mesure', harmony: "Le respect est la première porte de la paix. Reconnaître la valeur sacrée de chaque culture transforme la diversité en richesse commune." },
    en: { label: 'Respect', factorA: 'Regard', factorB: 'Measure', harmony: 'Respect is the first door to peace. Honoring the sacred worth of every culture turns diversity into shared wealth.' },
    es: { label: 'Respeto', factorA: 'Mirada', factorB: 'Mesura', harmony: 'El respeto es la primera puerta de la paz. Reconocer el valor sagrado de cada cultura convierte la diversidad en riqueza común.' },
    pt: { label: 'Respeito', factorA: 'Olhar', factorB: 'Medida', harmony: 'O respeito é a primeira porta da paz. Reconhecer o valor sagrado de cada cultura transforma a diversidade em riqueza comum.' },
  },
  Écoute: {
    fr: { label: 'Écoute', factorA: 'Présence', factorB: 'Ouverture', harmony: "Écouter vraiment guérit bien des conflits avant qu'ils n'éclatent. C'est offrir à l'autre la preuve vivante que sa voix compte." },
    en: { label: 'Listening', factorA: 'Presence', factorB: 'Openness', harmony: 'Deep listening heals conflicts before they erupt. It offers another human being living proof that their voice matters.' },
    es: { label: 'Escucha', factorA: 'Presencia', factorB: 'Apertura', harmony: 'Escuchar de verdad sana muchos conflictos antes de que estallen. Es demostrar al otro que su voz realmente importa.' },
    pt: { label: 'Escuta', factorA: 'Presença', factorB: 'Abertura', harmony: 'Ouvir de verdade cura muitos conflitos antes que eclodam. É oferecer ao outro a prova viva de que sua voz importa.' },
  },
  Gratitude: {
    fr: { label: 'Gratitude', factorA: 'Mémoire', factorB: 'Joie', harmony: "La gratitude nous réapprend à voir ce qui unit déjà et ce que nous recevons de la terre. Elle multiplie la joie et calme le manque." },
    en: { label: 'Gratitude', factorA: 'Memory', factorB: 'Joy', harmony: 'Gratitude teaches us to see what already unites us and what the earth gives freely. It multiplies joy and eases scarcity.' },
    es: { label: 'Gratitud', factorA: 'Memoria', factorB: 'Alegría', harmony: 'La gratitud nos recuerda lo que ya nos une y lo que recibimos de la tierra. Multiplica la alegría y calma la carencia.' },
    pt: { label: 'Gratidão', factorA: 'Memória', factorB: 'Alegria', harmony: 'A gratidão nos lembra do que já nos une e do que recebemos da terra. Multiplica a alegria e acalma a escassez.' },
  },
  Créativité: {
    fr: { label: 'Créativité', factorA: 'Imaginaire', factorB: 'Ouvrage', harmony: "La créativité invente les ponts qui n'existent pas encore. Elle permet à l'humanité de répondre avec grâce aux défis inédits de son époque." },
    en: { label: 'Creativity', factorA: 'Imagination', factorB: 'Craft', harmony: 'Creativity builds bridges that do not yet exist. It empowers humanity to meet unprecedented challenges with beauty and skill.' },
    es: { label: 'Creatividad', factorA: 'Imaginación', factorB: 'Oficio', harmony: 'La creatividad inventa puentes que aún no existen. Permite a la humanidad responder con belleza a los retos de nuestro tiempo.' },
    pt: { label: 'Criatividade', factorA: 'Imaginação', factorB: 'Ofício', harmony: 'A criatividade inventa pontes que ainda não existem. Permite à humanidade responder com beleza aos desafios do nosso tempo.' },
  },
  Audace: {
    fr: { label: 'Audace', factorA: 'Courage', factorB: 'Vision', harmony: "L'audace refuse de se résigner aux limites anciennes. Elle ose rêver des alliances plus grandes et ouvre la voie pour les suivants." },
    en: { label: 'Boldness', factorA: 'Courage', factorB: 'Vision', harmony: 'Boldness refuses to settle for old limits. It dares to dream bigger alliances and lights the path for those who follow.' },
    es: { label: 'Audacia', factorA: 'Coraje', factorB: 'Visión', harmony: 'La audacia rechaza conformarse con viejos límites. Se atreve a soñar alianzas más grandes y abre camino a quienes vienen.' },
    pt: { label: 'Ousadia', factorA: 'Coragem', factorB: 'Visão', harmony: 'A ousadia recusa aceitar velhos limites. Ousa sonhar alianças maiores e abre caminho para quem vem depois.' },
  },
  Souplesse: {
    fr: { label: 'Souplesse', factorA: 'Fluidité', factorB: 'Équilibre', harmony: "Comme l'eau, la souplesse traverse les obstacles sans se briser. Elle nous aide à évoluer ensemble avec douceur dans un monde mouvant." },
    en: { label: 'Flexibility', factorA: 'Fluidity', factorB: 'Balance', harmony: 'Like water, flexibility moves around obstacles without breaking. It helps us adapt together with grace in a changing world.' },
    es: { label: 'Flexibilidad', factorA: 'Fluidez', factorB: 'Equilibrio', harmony: 'Como el agua, la flexibilidad atraviesa obstáculos sin romperse. Nos ayuda a evolucionar juntos en un mundo cambiante.' },
    pt: { label: 'Flexibilidade', factorA: 'Fluidez', factorB: 'Equilíbrio', harmony: 'Como a água, a flexibilidade atravessa obstáculos sem quebrar. Ajuda-nos a evoluir juntos em um mundo em mudança.' },
  },
  Volonté: {
    fr: { label: 'Volonté', factorA: 'Cap', factorB: 'Constance', harmony: "La volonté transforme les belles intentions en réalités tangibles. Elle tient la promesse de l'harmonie quand l'enthousiasme retombe." },
    en: { label: 'Willpower', factorA: 'Direction', factorB: 'Constancy', harmony: 'Willpower turns good intentions into living reality. It keeps the promise of harmony long after initial excitement fades.' },
    es: { label: 'Voluntad', factorA: 'Rumbo', factorB: 'Constancia', harmony: 'La voluntad transforma buenas intenciones en realidad tangible. Sostiene la promesa de armonía más allá del entusiasmo inicial.' },
    pt: { label: 'Vontade', factorA: 'Rumo', factorB: 'Constância', harmony: 'A vontade transforma boas intenções em realidade viva. Sustenta a promessa de harmonia além do entusiasmo inicial.' },
  },
  Beauté: {
    fr: { label: 'Beauté', factorA: 'Harmonie', factorB: 'Vérité', harmony: "La beauté élève le regard au-dessus du bruit et des divisions. Elle rappelle à l'humanité ce qu'elle est capable de créer de plus lumineux." },
    en: { label: 'Beauty', factorA: 'Harmony', factorB: 'Truth', harmony: 'Beauty lifts our gaze above noise and division. It reminds humanity of the most luminous things we can create together.' },
    es: { label: 'Belleza', factorA: 'Armonía', factorB: 'Verdad', harmony: 'La belleza eleva la mirada sobre el ruido y las divisiones. Recuerda a la humanidad lo más luminoso que puede crear junta.' },
    pt: { label: 'Beleza', factorA: 'Harmonia', factorB: 'Verdade', harmony: 'A beleza eleva o olhar acima do ruído e das divisões. Lembra à humanidade o que de mais luminoso podemos criar juntos.' },
  },
  Vérité: {
    fr: { label: 'Vérité', factorA: 'Droiture', factorB: 'Lumière', harmony: "La vérité portée avec bienveillance libère et réconcilie. Elle restaure la parole juste, fondation indispensable de toute société en paix." },
    en: { label: 'Truth', factorA: 'Integrity', factorB: 'Light', harmony: 'Truth spoken with kindness liberates and reconciles. It restores honest speech, the essential bedrock of a peaceful society.' },
    es: { label: 'Verdad', factorA: 'Rectitud', factorB: 'Luz', harmony: 'La verdad expresada con cuidado libera y reconcilia. Restaura la palabra justa, base esencial de toda sociedad en paz.' },
    pt: { label: 'Verdade', factorA: 'Retidão', factorB: 'Luz', harmony: 'A verdade dita com cuidado liberta e reconcilia. Restaura a palavra justa, alicerce essencial de uma sociedade em paz.' },
  },
  Béatitude: {
    fr: { label: 'Béatitude', factorA: 'Plénitude', factorB: 'Rayonnement', harmony: "La béatitude est la joie paisible d'être relié au tout. Elle rayonne naturellement autour d'elle et invite les autres à la sérénité." },
    en: { label: 'Bliss', factorA: 'Fullness', factorB: 'Radiance', harmony: 'Bliss is the peaceful joy of belonging to the whole. It radiates effortlessly and invites everyone around it into serenity.' },
    es: { label: 'Beatitud', factorA: 'Plenitud', factorB: 'Irradiación', harmony: 'La beatitud es la alegría serena de pertenecer al todo. Irradia de forma natural e invita a quienes la rodean a la calma.' },
    pt: { label: 'Beatitude', factorA: 'Plenitude', factorB: 'Irradiação', harmony: 'A beatitude é a alegria serena de pertencer ao todo. Irradia naturalmente e convida quem está ao redor à serenidade.' },
  },
};

export const AMAZONE_VALUE_KEYS = Object.keys(AMAZONE_VALUES_I18N);

export function getLocalizedAmazoneValue(
  valueKey: string,
  lang: SupportedLang
): LocalizedAmazoneValue {
  const pack = AMAZONE_VALUES_I18N[valueKey];
  if (pack) {
    return {
      key: valueKey,
      ...pack[lang],
    };
  }
  return {
    key: valueKey,
    label: valueKey,
    factorA: lang === 'fr' ? 'Mémoire' : lang === 'en' ? 'Memory' : lang === 'es' ? 'Memoria' : 'Memória',
    factorB: lang === 'fr' ? 'Élan' : lang === 'en' ? 'Momentum' : lang === 'es' ? 'Impulso' : 'Impulso',
    harmony:
      lang === 'fr'
        ? 'Une valeur vivante qui nourrit la paix et la rencontre entre les peuples.'
        : lang === 'en'
        ? 'A living value that nurtures peace and connection among peoples.'
        : lang === 'es'
        ? 'Un valor vivo que nutre la paz y el encuentro entre los pueblos.'
        : 'Um valor vivo que nutre a paz e o encontro entre os povos.',
  };
}
