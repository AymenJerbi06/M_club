import { t } from "./lang";
import { weeklyCount as N } from "./planning";

export { contact } from "./links";

/** The eight areas of the club: the words around the plate of the first screen, the menu, the search. */
export const areas = [
  { id: "gym", href: "/training", word: t("GYM", "GYM", "القاعة"), name: t("La salle", "The gym", "قاعة الرياضة"), line: t("Charges libres, machines, cardio et un patio en plein air.", "Free weights, machines, cardio and an open-air patio.", "أوزان حرّة وآلات وكارديو وفضاء في الهواء الطلق."), go: t("Entrer dans la salle", "Enter the gym", "ادخل القاعة") },
  { id: "pool", href: "/piscine", word: t("PISCINE", "POOL", "المسبح"), name: t("La piscine", "The pool", "المسبح"), line: t("Un bassin semi-olympique couvert : nage libre, aquagym, aquabike, watfit.", "An indoor semi-Olympic pool: free swim, aquagym, aquabike, watfit.", "مسبح مغطّى نصف أولمبي: سباحة حرّة وأكوا جيم وأكوا بايك ووات فيت."), go: t("Plonger", "Dive in", "انزل إلى الماء") },
  { id: "hammam", href: "/spa", word: t("HAMMAM", "HAMMAM", "الحمّام"), name: t("Le hammam", "The hammam", "الحمّام"), line: t("Vapeur, gommage au savon noir, massage, puis une tisane au salon.", "Steam, black-soap scrub, massage, then a herbal tea in the lounge.", "بخار وتقشير بالصابون الأسود وتدليك، ثمّ مشروب أعشاب في الصالون."), go: t("Pousser la porte", "Push the door", "افتح الباب") },
  { id: "classes", href: "/classes", word: t("COURS", "CLASSES", "الحصص"), name: t("Les cours", "The classes", "الحصص الجماعية"), line: t(`Du spinning au yoga aérien, ${N} cours dans une semaine.`, `From spinning to aerial yoga, ${N} classes in a week.`, `من السبينينغ إلى اليوغا الهوائية، ${N} حصّة في الأسبوع.`), go: t("Voir le planning", "See the timetable", "اطّلع على الجدول") },
  { id: "coaching", href: "/coaches", word: t("COACHING", "COACHING", "المدرّبون"), name: t("Le coaching", "Coaching", "التدريب الشخصي"), line: t("Un coach, un objectif, et des séances EMS de 20 minutes.", "One coach, one goal, and 20-minute EMS sessions.", "مدرّب واحد وهدف واحد، وحصص EMS مدّتها 20 دقيقة."), go: t("Rencontrer l'équipe", "Meet the team", "تعرّف على الفريق") },
  { id: "kids", href: "/kids", word: t("ENFANTS", "KIDS", "الأطفال"), name: t("Les enfants", "Kids", "الأطفال"), line: t("Dès 3 ans : natation, gymnastique, karaté, ballet, théâtre.", "From age 3: swimming, gymnastics, karate, ballet, theatre.", "من سنّ 3 سنوات: سباحة وجمباز وكاراتيه وباليه ومسرح."), go: t("Voir leurs activités", "See their activities", "اكتشف أنشطتهم") },
  { id: "sports", href: "/sports", word: t("SPORTS", "SPORTS", "الرياضات"), name: t("Les sports", "Sports", "الرياضات"), line: t("Basket, volley, boxe, karaté, cross training.", "Basketball, volleyball, boxing, karate, cross training.", "كرة سلّة وكرة طائرة وملاكمة وكاراتيه وكروس ترينينغ."), go: t("Entrer sur le terrain", "Step on the court", "ادخل الملعب") },
  { id: "cantine", href: "/cantine", word: t("CANTINE", "CANTINE", "المقهى"), name: t("La cantine", "The cantine", "المقهى الصحّي"), line: t("Un café avant l'effort, un vrai repas après.", "A coffee before training, a real meal after.", "قهوة قبل التمرين ووجبة حقيقية بعده."), go: t("S'asseoir", "Take a seat", "تفضّل بالجلوس") },
];

export const ui = {
  siteName: "M Club Fitness & Spa",
  motto: "Toujours la famille.",
  skip: t("Aller au contenu", "Skip to content", "انتقل إلى المحتوى"),
  home: t("Accueil", "Home", "الرئيسية"), planning: t("Planning", "Timetable", "الجدول"), membership: t("Abonnements", "Memberships", "الاشتراكات"),
  coaches: t("Coachs", "Coaches", "المدرّبون"), events: t("Événements", "Events", "الفعاليات"), about: t("Le club", "The club", "النادي"), visit: t("Nous trouver", "Find us", "أين نحن"),
  trial: t("Journée d'essai", "Trial day", "يوم تجريبي"), trialShort: t("Essai", "Trial", "تجربة"),
  menu: t("Menu", "Menu", "القائمة"), close: t("Fermer", "Close", "إغلاق"), language: t("Langue", "Language", "اللغة"),
  find: t("Chercher un cours, un coach, une page", "Find a class, a coach, a page", "ابحث عن حصّة أو مدرّب أو صفحة"), findHint: t("Yoga, Lilia, hammam…", "Yoga, Lilia, hammam…", "يوغا، Lilia، حمّام…"),
  findNone: t("Rien à ce nom. Essayez « yoga », « piscine » ou un prénom de coach.", "Nothing by that name. Try “yoga”, “pool” or a coach's first name.", "لا نتيجة بهذا الاسم. جرّب «يوغا» أو «المسبح» أو اسم مدرّب."),
  found: { pages: t("Pages", "Pages", "صفحات"), classes: t("Cours", "Classes", "حصص"), coaches: t("Coachs", "Coaches", "مدرّبون") },
  areas: t("Les espaces du club", "The areas of the club", "فضاءات النادي"),
  call: t("Appeler", "Call", "اتّصل"), whatsapp: "WhatsApp", directions: t("Itinéraire", "Directions", "الاتّجاهات"),
  reception: t("Accueil", "Reception", "الاستقبال"), spa: t("Hammam et spa", "Hammam and spa", "الحمّام والسبا"),
  address: t("Route Lafrane km 6,5, immeuble Babylone, Sfax", "Route Lafrane km 6.5, Immeuble Babylone, Sfax, Tunisia", "طريق الأفران كلم 6.5، عمارة بابيلون، صفاقس"),
  prev: t("Précédent", "Previous", "السابق"), next: t("Suivant", "Next", "التالي"), pause: t("Pause", "Pause", "إيقاف"), play: t("Lecture", "Play", "تشغيل"),
  roll: t("Faites rouler le disque", "Roll the plate", "أدِر القرص"),
  discover: t("Découvrir", "Discover", "اكتشف"),
  perMonth: t("/ mois", "/ month", "/ شهر"), from: t("dès", "from", "ابتداءً من"), dt: t("DT", "DT", "د.ت"),
  footLine: t("Le sport, l'eau, la vapeur et les enfants. Une seule porte, à Sfax.", "Sport, water, steam and the kids. One door, in Sfax.", "الرياضة والماء والبخار والأطفال. باب واحد في صفاقس."),
  footAreas: t("Les espaces", "The areas", "الفضاءات"), footClub: t("Le club", "The club", "النادي"), footContact: t("Venir, appeler", "Visit, call", "الزيارة والاتّصال"),
  minutes: t("minutes", "minutes", "دقيقة"),
  faq: t("On nous demande souvent", "People often ask", "أسئلة متكرّرة"), faqMore: t("Une autre question ? La réception répond.", "Another question? Reception answers.", "سؤال آخر؟ الاستقبال يجيبك."),
  nextArea: t("La visite continue", "The tour goes on", "الجولة مستمرّة"),
};

export const home = {
  title: t("M Club Sfax : salle de sport, piscine, hammam et club enfants", "M Club Sfax: gym, pool, hammam and kids club", "M Club صفاقس: قاعة رياضة ومسبح وحمّام ونادي أطفال"),
  desc: t(`Salle de sport, piscine semi-olympique, hammam, ${N} cours par semaine et club enfants sous le même toit, route Lafrane km 6,5 à Sfax.`, `Gym, semi-Olympic pool, hammam, ${N} classes a week and a kids club under one roof, Route Lafrane km 6.5, Sfax.`, `قاعة رياضة ومسبح نصف أولمبي وحمّام و${N} حصّة أسبوعيًا ونادي أطفال تحت سقف واحد، طريق الأفران كلم 6.5، صفاقس.`),
  hero: { title: [t("Toujours", "Toujours", "دائمًا"), t("la famille.", "la famille.", "العائلة.")], sub: t("Salle de sport, piscine, hammam et club enfants. Un seul toit, à Sfax.", "Gym, pool, hammam and kids club. One roof, in Sfax.", "قاعة رياضة ومسبح وحمّام ونادي أطفال. سقف واحد في صفاقس."), offers: t("Voir les abonnements", "See memberships", "اطّلع على الاشتراكات") },
  tape: [t("Salle", "Gym", "القاعة"), t("Piscine", "Pool", "المسبح"), t("Hammam", "Hammam", "الحمّام"), t(`${N} cours par semaine`, `${N} classes a week`, `${N} حصّة في الأسبوع`), t("Enfants dès 3 ans", "Kids from age 3", "الأطفال من 3 سنوات"), t("Terrains", "Courts", "الملاعب"), t("Cantine", "Cantine", "المقهى")],
  tape2: [t("Toujours la famille", "Toujours la famille", "دائمًا العائلة"), t("Route Lafrane km 6,5", "Route Lafrane km 6.5", "طريق الأفران كلم 6.5"), t("Dès 6h30 en semaine", "From 6:30 on weekdays", "من السادسة والنصف خلال الأسبوع"), "M Club Sfax"],
};

export const board = {
  title: [t("Un lundi au club", "A Monday at the club", "يوم الاثنين في النادي"), t("Un mardi au club", "A Tuesday at the club", "يوم الثلاثاء في النادي"), t("Un mercredi au club", "A Wednesday at the club", "يوم الأربعاء في النادي"), t("Un jeudi au club", "A Thursday at the club", "يوم الخميس في النادي"), t("Un vendredi au club", "A Friday at the club", "يوم الجمعة في النادي"), t("Un samedi au club", "A Saturday at the club", "يوم السبت في النادي"), t("Un dimanche au club", "A Sunday at the club", "يوم الأحد في النادي")],
  sub: t("Deux couloirs : l'eau et la salle. Touchez un cours pour voir qui l'anime et le réserver.", "Two lanes: the water and the floor. Tap a class to see who leads it and book it.", "مساران: الماء والقاعة. اضغط على حصّة لتعرف من يقدّمها وتحجز مكانك."),
  note: t("La réception confirme les horaires de la semaine.", "Reception confirms this week's times.", "يؤكّد الاستقبال مواعيد الأسبوع."),
  lanes: { p: t("Piscine", "Pool", "المسبح"), f: t("Salle", "Floor", "القاعة") },
  who: { m: t("Pour tous", "Everyone", "للجميع"), w: t("100 % femmes", "Women only", "للنساء فقط"), a: t("Pool academy", "Pool academy", "أكاديمية السباحة"), k: t("Enfants", "Kids", "الأطفال") },
  now: t("maintenant", "now", "الآن"),
  parts: [t("Matin", "Morning", "صباحًا"), t("Après-midi", "Afternoon", "بعد الظهر"), t("Soir", "Evening", "مساءً"), t("Tout", "All", "الكلّ")],
  closed: t("Jeudi matin, on nettoie le bassin. Il rouvre à 15h30.", "On Thursday mornings the pool is cleaned. It reopens at 3:30 pm.", "صباح الخميس مخصّص لتنظيف المسبح. يُفتح من جديد على الساعة 15:30."),
  led: t("Avec", "With", "مع"), book: t("Réserver sur WhatsApp", "Book on WhatsApp", "احجز عبر واتساب"), full: t("Tout le planning", "The full timetable", "الجدول الكامل"),
  pickDay: t("Choisir le jour", "Choose the day", "اختر اليوم"), none: t("Aucun cours de ce type ce jour-là.", "No class of this kind that day.", "لا توجد حصّة من هذا النوع في هذا اليوم."),
  message: t("Bonjour M Club, je voudrais réserver : {cours}, {jour} de {de} à {a}. Reste-t-il une place ?", "Hello M Club, I would like to book: {cours}, {jour} from {de} to {a}. Is there a place left?", "مرحبًا M Club، أودّ حجز: {cours}، {jour} من {de} إلى {a}. هل بقي مكان؟"),
};

export const builder = {
  title: t("Chargez votre barre.", "Load your bar.", "اختر أوزانك."),
  sub: t("Choisissez ce que vous voulez faire. On vous dit quel accès prendre.", "Pick what you want to do. We tell you which access to take.", "اختر ما تريد ممارسته، ونخبرك بالاشتراك المناسب."),
  items: [
    { id: "gym", need: "fit", name: t("Salle et machines", "Gym and machines", "القاعة والآلات"), plate: t("SALLE", "GYM", "القاعة") },
    { id: "classes", need: "fit", name: t("Cours collectifs", "Group classes", "الحصص الجماعية"), plate: t("COURS", "CLASSES", "الحصص") },
    { id: "courts", need: "fit", name: t("Basket et volley", "Basketball, volleyball", "كرة السلّة والطائرة"), plate: t("TERRAIN", "COURT", "الملعب") },
    { id: "pool", need: "pool", name: t("Piscine", "Pool", "المسبح"), plate: t("PISCINE", "POOL", "المسبح") },
    { id: "coach", need: "add", name: t("Un coach", "A coach", "مدرّب شخصي"), plate: t("COACH", "COACH", "مدرّب") },
    { id: "ems", need: "add", name: t("Séances EMS", "EMS sessions", "حصص EMS"), plate: t("EMS", "EMS", "EMS") },
    { id: "spa", need: "add", name: t("Hammam", "Hammam", "الحمّام"), plate: t("HAMMAM", "HAMMAM", "الحمّام") },
  ],
  empty: t("La barre est vide. Ajoutez un disque.", "The bar is empty. Add a plate.", "البار فارغ. أضف قرصًا."),
  access: { fit: t("Accès Fitness", "Fitness access", "اشتراك اللياقة"), pool: t("Accès Piscine", "Pool access", "اشتراك المسبح"), all: t("Accès Global", "Global access", "الاشتراك الشامل"), add: t("À la carte", "À la carte", "حسب الاختيار") },
  why: { fit: t("La salle, le patio, les terrains et les cours collectifs.", "The gym, the patio, the courts and the group classes.", "القاعة والفضاء الخارجي والملاعب والحصص الجماعية."), pool: t("L'accès au bassin, et rien d'autre à payer.", "Access to the pool, and nothing else to pay for.", "الدخول إلى المسبح، دون أن تدفع مقابل غيره."), all: t("Tout l'accès Fitness, plus la piscine.", "All of Fitness access, plus the pool.", "كلّ ما في اشتراك اللياقة مع المسبح."), add: t("Sans abonnement : la réception vous donne le tarif de chaque séance.", "Without a membership: reception gives you the price of each session.", "دون اشتراك: يعطيك الاستقبال سعر كلّ حصّة.") },
  plus: t("Avec, en plus :", "With, on top:", "مع إضافة:"),
  terms: [{ id: "12", name: t("12 mois", "12 months", "12 شهرًا"), price: 99 }, { id: "6", name: t("6 mois", "6 months", "6 أشهر"), price: 125 }, { id: "1", name: t("Au mois", "Monthly", "شهريًا"), price: 160 }],
  term: t("Durée", "Length", "المدّة"),
  ask: t("Tarif à la réception", "Price at reception", "السعر لدى الاستقبال"),
  priceNote: t("Tarif de départ de l'accès Fitness. La réception confirme l'offre du moment.", "Starting price of Fitness access. Reception confirms the current offer.", "السعر الأدنى لاشتراك اللياقة. يؤكّد الاستقبال العرض الحالي."),
  send: t("Envoyer à la réception", "Send to reception", "أرسل إلى الاستقبال"), more: t("Comparer les abonnements", "Compare memberships", "قارن الاشتراكات"),
  message: t("Bonjour M Club, je suis intéressé(e) par : {acces} ({duree}). Je veux faire : {liste}. Quel est le tarif du moment ?", "Hello M Club, I am interested in: {acces} ({duree}). I want to do: {liste}. What is the current price?", "مرحبًا M Club، يهمّني: {acces} ({duree}). أريد ممارسة: {liste}. ما هو السعر الحالي؟"),
  clear: t("Vider la barre", "Empty the bar", "أفرغ البار"), lift: t("Soulever", "Lift", "ارفع"),
};

export const fog = {
  title: t("Essuyez la buée.", "Wipe the steam.", "امسح البخار."),
  text: t("Derrière la vitre : des voûtes, de la mosaïque et la pierre chaude. On entre fatigué, on ressort avec une tisane.", "Behind the glass: arches, mosaic and warm stone. You walk in tired, you leave with a herbal tea.", "خلف الزجاج: أقواس وفسيفساء وحجر دافئ. تدخل متعبًا وتخرج ومعك مشروب أعشاب."),
  hint: t("Passez le doigt sur la vitre", "Run your finger over the glass", "مرّر إصبعك على الزجاج"),
  cta: t("Voir les soins", "See the treatments", "اطّلع على العلاجات"), from: t("Rituels dès 45 DT", "Rituals from 45 DT", "طقوس ابتداءً من 45 د.ت"),
};

export const stories = {
  title: t("La vie au club.", "Life at the club.", "الحياة في النادي."),
  sub: t("Filmé ici, avec les gens d'ici.", "Filmed here, with the people from here.", "صُوّر هنا، مع أهل النادي."),
  open: t("Ouvrir", "Open", "افتح"),
  list: [
    { film: "decathlon", name: t("Avec Decathlon", "With Decathlon", "مع ديكاتلون"), text: t("Le club a sorti ses tapis au magasin : démonstrations, danse et boxe devant tout le monde.", "The club took its mats to the store: demonstrations, dance and boxing in front of everyone.", "أخذ النادي بساطه إلى المتجر: عروض ورقص وملاكمة أمام الجميع.") },
    { film: "rose", name: t("Octobre rose", "Pink October", "أكتوبر الوردي"), text: t("Une journée pour parler du dépistage du cancer du sein, sans tabou.", "A day to talk about breast cancer screening, openly.", "يوم للحديث بصراحة عن الكشف المبكّر عن سرطان الثدي.") },
    { film: "maaloul", name: t("Ali Maaloul s'entraîne ici", "Ali Maaloul trains here", "علي معلول يتدرّب هنا"), text: t("Le défenseur international est venu soulever de la fonte, puis le club l'a fêté.", "The international defender came to lift, then the club threw him a party.", "جاء المدافع الدولي ليتدرّب، ثمّ احتفل به النادي.") },
    { film: "family", name: t("La journée des aînés", "A day for our elders", "يوم كبار السنّ"), text: t("Tension, gym douce sur chaise, piscine et grande tablée : une journée faite pour eux.", "Blood pressure checks, gentle chair exercises, the pool and a long table: a day made for them.", "قياس الضغط وتمارين خفيفة على الكرسي ومسبح ومائدة كبيرة: يوم مخصّص لهم.") },
    { film: "camp", name: t("Le club d'été", "Summer camp", "النادي الصيفي"), text: t("Cinq activités par jour, de 8h à 14h. Le soir, ils dorment.", "Five activities a day, from 8 am to 2 pm. At night, they sleep.", "خمسة أنشطة في اليوم من 8:00 إلى 14:00. وفي الليل ينامون.") },
    { film: "watfit", name: t("Debout sur l'eau", "Standing on water", "وقوفًا على الماء"), text: t("Le watfit : du fitness sur une planche qui flotte. Tomber fait partie du cours.", "Watfit: fitness on a floating board. Falling in is part of the class.", "وات فيت: لياقة على لوح عائم. السقوط جزء من الحصّة.") },
    { film: "dance", name: t("Entre femmes", "Just women", "بين النساء"), text: t("Danse, zumba, pilates : des créneaux réservés aux femmes, tous les jours sauf le dimanche.", "Dance, zumba, pilates: women-only slots, every day but Sunday.", "رقص وزومبا وبيلاتس: مواعيد مخصّصة للنساء كلّ يوم ما عدا الأحد.") },
    { film: "gymkids", name: t("La tête en bas", "Upside down", "رأسًا على عقب"), text: t("Gymnastique des petits : on apprend à tomber avant d'apprendre à voler.", "Kids' gymnastics: you learn to fall before you learn to fly.", "جمباز الصغار: نتعلّم السقوط قبل أن نتعلّم الطيران.") },
  ],
};

export const pass = {
  title: t("Venez essayer une journée.", "Come and try a day.", "تعال وجرّب يومًا."),
  sub: t("Trois réponses, et votre message pour la réception est prêt.", "Three answers, and your message to reception is ready.", "ثلاث إجابات، ورسالتك إلى الاستقبال جاهزة."),
  name: t("Votre prénom", "Your first name", "اسمك"), what: t("Ce qui vous tente", "What tempts you", "ما الذي يغريك"), day: t("Quel jour", "Which day", "أيّ يوم"),
  opts: [t("La salle", "The gym", "القاعة"), t("La piscine", "The pool", "المسبح"), t("Un cours", "A class", "حصّة جماعية"), t("Le hammam", "The hammam", "الحمّام"), t("Pour mon enfant", "For my child", "لطفلي")],
  anyDay: t("Peu importe", "Any day", "أيّ يوم"),
  ticket: t("Bon pour une journée d'essai", "Good for one trial day", "تذكرة يوم تجريبي"), someone: t("vous", "you", "أنت"),
  send: t("Envoyer sur WhatsApp", "Send on WhatsApp", "أرسل عبر واتساب"), or: t("ou appelez le", "or call", "أو اتّصل على"),
  tear: t("À présenter à l'accueil", "Show it at reception", "قدّمها عند الاستقبال"),
  message: t("{bonjour} J'aimerais essayer : {quoi}. Jour : {jour}. À quelle heure puis-je venir ?", "{bonjour} I would like to try: {quoi}. Day: {jour}. What time can I come?", "{bonjour} أودّ أن أجرّب: {quoi}. اليوم: {jour}. في أيّ ساعة يمكنني القدوم؟"),
  hello: t("Bonjour M Club.", "Hello M Club.", "مرحبًا M Club."), helloName: t("Bonjour M Club, je m'appelle {nom}.", "Hello M Club, my name is {nom}.", "مرحبًا M Club، اسمي {nom}."),
};
