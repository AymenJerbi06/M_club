import { t } from "./lang";
import { weeklyCount as N } from "./planning";

/** Everything the inner pages say. Facts come from the club's catalogue, its timetable and the old site. */
export const pages = {
  training: {
    meta: t("Salle de sport à Sfax, ouverte dès 6h30 | M Club", "Gym in Sfax, open from 6:30 am | M Club", "قاعة رياضة في صفاقس تفتح من السادسة والنصف | M Club"),
    desc: t("Charges libres, machines, cardio, cross training et séances EMS iMotion, route Lafrane km 6,5 à Sfax.", "Free weights, machines, cardio, cross training and iMotion EMS sessions, Route Lafrane km 6.5, Sfax.", "أوزان حرّة وآلات وكارديو وكروس ترينينغ وحصص EMS iMotion، طريق الأفران كلم 6.5، صفاقس."),
    title: t("La salle", "The gym", "القاعة"),
    line: t("Ouverte dès 6h30. Venez avant tout le monde, ou avec tout le monde.", "Open from 6:30. Come before everyone, or with everyone.", "تفتح من السادسة والنصف. تعال قبل الجميع أو مع الجميع."),
    facts: [
      { v: t("6h30", "6:30 am", "06:30"), l: t("ouverture, du lundi au samedi", "opening, Monday to Saturday", "الافتتاح من الاثنين إلى السبت") },
      { v: t("Inclus", "Included", "مشمول"), l: t("bilan corporel et conseil nutrition", "body analysis and nutrition advice", "تحليل الجسم ونصائح التغذية") },
      { v: t("20 min", "20 min", "20 دقيقة"), l: t("pour une séance EMS complète", "for a full EMS session", "لحصّة EMS كاملة") },
    ],
    rack: {
      title: t("Prenez un poids.", "Pick up a weight.", "اختر وزنًا."),
      sub: t("Chaque haltère ouvre un coin de la salle.", "Each dumbbell opens a corner of the gym.", "كلّ دمبل يفتح لك ركنًا من القاعة."),
      zones: [
        { id: "free", kg: "20", name: t("Charges libres", "Free weights", "أوزان حرّة"), text: t("Barres, disques et bancs pour le squat, le soulevé de terre et le développé couché.", "Bars, plates and benches for squats, deadlifts and bench press.", "بارات وأقراص ومقاعد للسكوات والرفعة الميتة وضغط الصدر."), wide: "free-l", film: "gym-p", tags: [t("Squat", "Squat", "سكوات"), t("Soulevé de terre", "Deadlift", "رفعة ميتة"), t("Développé couché", "Bench press", "ضغط الصدر")] },
        { id: "cardio", kg: "5", name: t("Cardio", "Cardio", "كارديو"), text: t("Tapis de course, vélos et rameurs, face au mur jaune.", "Treadmills, bikes and rowers, facing the yellow wall.", "سير كهربائي ودرّاجات وآلات تجديف أمام الجدار الأصفر."), wide: "coaching-l", photo: "ems", tags: [t("Tapis", "Treadmill", "سير كهربائي"), t("Vélo", "Bike", "درّاجة"), t("Rameur", "Rower", "تجديف")] },
        { id: "func", kg: "12", name: t("Fonctionnel", "Functional", "تمارين وظيفية"), text: t("Kettlebells, sangles, corde et gazon : on pousse, on tire, on porte.", "Kettlebells, straps, rope and turf: push, pull, carry.", "كيتلبل وأحزمة وحبال وعشب: ادفع واسحب واحمل."), wide: "func-l", photo: "patio", tags: [t("Kettlebells", "Kettlebells", "كيتلبل"), t("TRX", "TRX", "TRX"), t("Mobilité", "Mobility", "مرونة")] },
        { id: "cross", kg: "30", name: t("Cross et hybride", "Cross and hybrid", "كروس وهايبرد"), text: t("Soulever lourd, courir, recommencer. Un coach tient le chrono.", "Lift heavy, run, repeat. A coach holds the clock.", "ارفع وزنًا ثقيلًا واركض ثمّ أعد. المدرّب يمسك المؤقّت."), wide: "cross-l", film: "crossfit", tags: [t("Cross training", "Cross training", "كروس ترينينغ"), "HIIT", t("Circuits", "Circuits", "دوائر تدريبية")] },
        { id: "out", kg: "40", name: t("Dehors", "Outside", "في الخارج"), text: t("Le pneu, la masse et le terrain : la séance sort prendre l'air.", "The tyre, the hammer and the court: the session goes outside.", "الإطار والمطرقة والملعب: الحصّة تخرج إلى الهواء الطلق."), wide: "out-l", film: "sports-p", tags: [t("Pneu", "Tyre", "إطار"), t("Masse", "Hammer", "مطرقة"), t("Terrain", "Court", "ملعب")] },
      ],
    },
    ems: {
      title: t("Vingt minutes, chrono en main.", "Twenty minutes on the clock.", "عشرون دقيقة لا أكثر."),
      text: t("La combinaison iMotion envoie des impulsions dans les muscles pendant que vous bougez. Le coach règle l'intensité, zone par zone.", "The iMotion suit sends impulses into the muscles while you move. The coach sets the intensity, zone by zone.", "ترسل بدلة iMotion نبضات إلى العضلات وأنت تتحرّك. ويضبط المدرّب الشدّة منطقة بعد منطقة."),
      hold: t("Maintenez pour lancer la séance", "Hold to start the session", "اضغط مطوّلًا لبدء الحصّة"), running: t("On ne lâche rien", "Don't let go", "لا تتوقّف"), done: t("Séance terminée. Douche.", "Session done. Shower.", "انتهت الحصّة. إلى الدشّ."), again: t("Recommencer", "Again", "مرّة أخرى"),
      zones: [t("Bras", "Arms", "الذراعان"), t("Poitrine", "Chest", "الصدر"), t("Abdos", "Abs", "البطن"), t("Dos", "Back", "الظهر"), t("Fessiers", "Glutes", "الأرداف"), t("Cuisses", "Thighs", "الفخذان")],
      listTitle: t("Dans chaque pack", "In every pack", "في كلّ باقة"),
      list: [t("Une première consultation", "A first consultation", "استشارة أولى"), t("Un test de composition corporelle", "A body composition test", "اختبار تركيبة الجسم"), t("Des conseils de nutrition", "Nutrition advice", "نصائح في التغذية"), t("La combinaison, fournie à chaque séance", "The suit, provided at every session", "البدلة متوفّرة في كلّ حصّة")],
      packs: t("Packs de 4, 8, 12, 24 ou 36 séances, avec Amine ou Sirine.", "Packs of 4, 8, 12, 24 or 36 sessions, with Amine or Sirine.", "باقات من 4 أو 8 أو 12 أو 24 أو 36 حصّة مع أمين أو سيرين."),
      care: t("Déconseillé pendant la grossesse ou avec un pacemaker. En cas de doute, parlez-en à votre médecin.", "Not advised during pregnancy or with a pacemaker. If in doubt, ask your doctor.", "لا يُنصح به أثناء الحمل أو مع جهاز تنظيم ضربات القلب. عند الشكّ استشر طبيبك."),
      cta: t("Demander une consultation EMS", "Ask for an EMS consultation", "اطلب استشارة EMS"),
      message: t("Bonjour M Club, je voudrais une première consultation EMS. Quand puis-je venir ?", "Hello M Club, I would like a first EMS consultation. When can I come?", "مرحبًا M Club، أودّ استشارة أولى للـ EMS. متى يمكنني القدوم؟"),
    },
    faq: [
      { q: t("Je débute. Je commence par quoi ?", "I'm a beginner. Where do I start?", "أنا مبتدئ. من أين أبدأ؟"), a: t("Par l'accueil. On vous montre les machines et on vous trace un premier parcours simple.", "At reception. We show you the machines and set you a simple first route.", "من الاستقبال. نعرّفك على الآلات ونرسم لك مسارًا أوّليًا بسيطًا.") },
      { q: t("Les cours collectifs sont compris ?", "Are group classes included?", "هل الحصص الجماعية مشمولة؟"), a: t("Oui, avec l'accès Fitness et l'accès Global.", "Yes, with Fitness access and Global access.", "نعم، مع اشتراك اللياقة والاشتراك الشامل.") },
      { q: t("Quelqu'un peut me faire un programme ?", "Can someone write me a programme?", "هل يمكن لأحد أن يعدّ لي برنامجًا؟"), a: t("Oui. Un coach part de votre bilan corporel et suit vos progrès. Demandez à la réception.", "Yes. A coach starts from your body analysis and follows your progress. Ask reception.", "نعم. ينطلق المدرّب من تحليل جسمك ويتابع تقدّمك. اسأل الاستقبال.") },
      { q: t("Et si je ne viens que le matin ?", "What if I only come in the morning?", "وإذا كنت آتي صباحًا فقط؟"), a: t("Il existe un tarif réduit de 6h30 à 14h. La réception vous donne le prix du moment.", "There is a reduced price from 6:30 am to 2 pm. Reception gives you the current price.", "يوجد سعر مخفّض من 6:30 إلى 14:00. يعطيك الاستقبال السعر الحالي.") },
    ],
  },

  piscine: {
    meta: t("Piscine couverte semi-olympique à Sfax | M Club", "Indoor semi-Olympic pool in Sfax | M Club", "مسبح مغطّى نصف أولمبي في صفاقس | M Club"),
    desc: t("Nage libre, aquagym, aquabike, watfit et académie de natation dès 3 ans, toute l'année.", "Free swim, aquagym, aquabike, watfit and a swimming academy from age 3, all year round.", "سباحة حرّة وأكوا جيم وأكوا بايك ووات فيت وأكاديمية سباحة من 3 سنوات طوال السنة."),
    title: t("La piscine", "The pool", "المسبح"),
    line: t("Semi-olympique et couverte. Il pleut dehors, vous nagez.", "Semi-Olympic and indoors. It rains outside, you swim.", "نصف أولمبي ومغطّى. المطر في الخارج وأنت تسبح."),
    facts: [
      { v: t("Toute l'année", "All year", "طوال السنة"), l: t("un bassin couvert, à l'abri du temps", "an indoor pool, whatever the weather", "مسبح مغطّى مهما كان الطقس") },
      { v: t("Dès 3 ans", "From age 3", "من 3 سنوات"), l: t("à l'académie de natation", "at the swimming academy", "في أكاديمية السباحة") },
      { v: "5", l: t("médailles à l'Open Masters de Tunis 2026", "medals at the 2026 Tunis Open Masters", "ميداليات في بطولة الماسترز بتونس 2026") },
    ],
    lanes: {
      title: t("Choisissez votre couloir.", "Choose your lane.", "اختر ممرّك."),
      sub: t("Cinq façons d'entrer dans l'eau, avec leurs vrais horaires.", "Five ways into the water, with their real times.", "خمس طرق للنزول إلى الماء، مع مواعيدها الحقيقية."),
      when: t("Cette semaine-là", "That week", "في ذلك الأسبوع"), women: t("femmes", "women", "نساء"),
      list: [
        { id: "nage", cls: ["nage"], name: t("Nage libre", "Free swim", "سباحة حرّة"), text: t("Le bassin à votre rythme. Les plages changent d'un jour à l'autre : regardez les horaires avant de prendre vos lunettes.", "The pool at your own pace. Open hours change from day to day: check the times before you pack your goggles.", "المسبح على إيقاعك. تتغيّر الأوقات من يوم إلى آخر: راجع المواعيد قبل أن تأخذ نظّاراتك."), film: "swim" },
        { id: "aquagym", cls: ["aquagym", "aquadyn", "aquamob"], name: t("Aquagym", "Aquagym", "أكوا جيم"), text: t("Du cardio et du renforcement sans choc pour les articulations. Pas besoin de savoir nager.", "Cardio and strength with no shock on the joints. No need to know how to swim.", "كارديو وتقوية دون صدمة على المفاصل. لا حاجة إلى إتقان السباحة."), film: "aquagym" },
        { id: "aquabike", cls: ["aquabike"], name: t("Aquabike", "Aquabike", "أكوا بايك"), text: t("Un vélo dans l'eau. Plus vous poussez, plus elle résiste.", "A bike in the water. The harder you push, the more it pushes back.", "درّاجة في الماء. كلّما دفعت أكثر قاومك الماء أكثر."), photo: "aquagym" },
        { id: "watfit", cls: ["watfit"], name: t("Watfit", "Watfit", "وات فيت"), text: t("Du pilates sur une planche qui flotte. L'équilibre fait la moitié du travail, la chute fait rire tout le monde.", "Pilates on a floating board. Balance does half the work, falling in makes everyone laugh.", "بيلاتس على لوح عائم. التوازن نصف العمل، والسقوط يُضحك الجميع."), film: "watfit" },
        { id: "app4", cls: ["app4"], name: t("Les 4 nages", "The 4 strokes", "السباحات الأربع"), text: t("Crawl, dos, brasse, papillon : un coach reprend chaque geste, même si vous partez de zéro.", "Front crawl, backstroke, breaststroke, butterfly: a coach works on every movement, even from zero.", "الزحف والظهر والصدر والفراشة: يصحّح المدرّب كلّ حركة حتى لو بدأت من الصفر."), film: "pool-p" },
      ],
    },
    masters: {
      title: t("Trois nageurs, cinq médailles.", "Three swimmers, five medals.", "ثلاثة سبّاحين وخمس ميداليات."),
      text: t("Open Masters de Tunis, 2026. Ils s'entraînent dans le couloir d'à côté.", "Tunis Open Masters, 2026. They train in the lane next to yours.", "بطولة الماسترز المفتوحة بتونس 2026. يتدرّبون في الممرّ المجاور لك."),
      list: [
        { m: "g", n: t("200 m brasse", "200 m breaststroke", "200 م صدر") }, { m: "g", n: t("200 m nage libre", "200 m freestyle", "200 م حرّة") }, { m: "g", n: t("200 m quatre nages", "200 m medley", "200 م متنوّعة") },
        { m: "s", n: t("200 m papillon", "200 m butterfly", "200 م فراشة") }, { m: "b", n: t("200 m papillon", "200 m butterfly", "200 م فراشة") },
      ],
      medal: { g: t("Or", "Gold", "ذهب"), s: t("Argent", "Silver", "فضّة"), b: t("Bronze", "Bronze", "برونز") },
    },
    faq: [
      { q: t("Je ne sais pas nager. Je peux venir à l'aquagym ?", "I can't swim. Can I come to aquagym?", "لا أجيد السباحة. هل يمكنني حضور الأكوا جيم؟"), a: t("Oui. Le cours est encadré et ouvert à tous les niveaux.", "Yes. The class is supervised and open to every level.", "نعم. الحصّة تحت إشراف مدرّب ومفتوحة لكلّ المستويات.") },
      { q: t("Un adulte peut apprendre à nager ?", "Can an adult learn to swim?", "هل يمكن للكبار تعلّم السباحة؟"), a: t("Oui, en cours « 4 nages » ou en leçon particulière. Demandez un créneau à la réception.", "Yes, in the “4 strokes” class or in a private lesson. Ask reception for a slot.", "نعم، في حصّة «السباحات الأربع» أو في درس خاصّ. اطلب موعدًا من الاستقبال.") },
      { q: t("Qu'est-ce que j'apporte ?", "What should I bring?", "ماذا أحضر معي؟"), a: t("Un maillot, une serviette, des claquettes de piscine et votre matériel si le coach vous en a conseillé.", "A swimsuit, a towel, pool slippers and any gear your coach has recommended.", "لباس سباحة ومنشفة وشبشب للمسبح وما نصحك به المدرّب من معدّات.") },
      { q: t("Pourquoi le bassin est-il fermé le jeudi matin ?", "Why is the pool closed on Thursday mornings?", "لماذا يُغلق المسبح صباح الخميس؟"), a: t("C'est le nettoyage de la semaine.", "That is the weekly cleaning.", "إنّه موعد التنظيف الأسبوعي.") },
    ],
  },

  spa: {
    meta: t("Hammam et spa à Sfax, rituels dès 45 DT | M Club", "Hammam and spa in Sfax, rituals from 45 DT | M Club", "حمّام وسبا في صفاقس ابتداءً من 45 د.ت | M Club"),
    desc: t("Hammam tunisien, gommage au savon noir, massages, masques et tisane, pour femmes et hommes. Réservations au 20 195 296.", "Tunisian hammam, black-soap scrub, massages, masks and herbal tea, for women and men. Bookings on 20 195 296.", "حمّام تونسي وتقشير بالصابون الأسود وتدليك وأقنعة ومشروب أعشاب، للنساء والرجال. الحجز على 20 195 296."),
    title: t("Le hammam", "The hammam", "الحمّام"),
    line: t("Ici, on enlève la montre en entrant.", "Here, you take off your watch at the door.", "هنا تنزع ساعتك عند الباب."),
    facts: [
      { v: t("Femmes, hommes", "Women, men", "نساء ورجال"), l: t("chacun son rituel", "each with their own ritual", "لكلّ طقسه") },
      { v: t("45 DT", "45 DT", "45 د.ت"), l: t("le premier rituel complet", "the first full ritual", "أوّل طقس كامل") },
      { v: "20 195 296", l: t("la ligne du spa, pour réserver", "the spa line, to book", "خطّ السبا للحجز") },
    ],
    ritual: {
      title: t("Suivez la vapeur", "Follow the steam", "اتبع البخار"),
      sub: t("Choisissez un rituel : ses étapes s'ouvrent, dans l'ordre.", "Choose a ritual: its steps open up, in order.", "اختر طقسًا: تُفتح مراحله بالترتيب."),
      steps: [
        { id: "pool", name: t("Le bassin", "The pool", "المسبح"), text: t("Une heure dans l'eau pour quitter la journée.", "An hour in the water to leave the day behind.", "ساعة في الماء لتترك يومك خلفك."), film: "swim" },
        { id: "sport", name: t("La séance", "The workout", "الحصّة الرياضية"), text: t("Une heure de salle et un cours collectif.", "An hour in the gym and a group class.", "ساعة في القاعة وحصّة جماعية."), film: "yoga" },
        { id: "steam", name: t("Le hammam", "The hammam", "الحمّام"), text: t("Voûtes basses, pierre chaude, vapeur. On ne parle plus très fort.", "Low arches, warm stone, steam. Voices drop.", "أقواس منخفضة وحجر دافئ وبخار. تنخفض الأصوات."), film: "steam" },
        { id: "scrub", name: t("Le gommage", "The scrub", "التقشير"), text: t("Savon noir, puis le gant. La peau repart à zéro.", "Black soap, then the glove. Skin starts over.", "صابون أسود ثمّ الكيس. تبدأ البشرة من جديد."), film: "soap" },
        { id: "massage", name: t("Le massage", "The massage", "التدليك"), text: t("Quinze ou trente minutes, épaules d'abord.", "Fifteen or thirty minutes, shoulders first.", "خمس عشرة أو ثلاثون دقيقة، بدءًا بالكتفين."), film: "massage" },
        { id: "mask", name: t("Le masque", "The mask", "القناع"), text: t("Visage et corps, le temps de fermer les yeux.", "Face and body, just long enough to close your eyes.", "للوجه والجسم، بقدر ما تغمض عينيك."), film: "lounge" },
        { id: "tea", name: t("La tisane", "The herbal tea", "مشروب الأعشاب"), text: t("Au salon de repos, sans se presser.", "In the lounge, in no hurry.", "في صالون الراحة دون استعجال."), film: "tea" },
      ],
      packs: [
        { id: "w", name: t("Rituel femmes", "Women's ritual", "طقس النساء"), price: "65", from: true, steps: ["pool", "steam", "scrub", "massage", "mask", "tea"], note: t("1 h de piscine, 30 min de massage", "1 h of pool, 30 min of massage", "ساعة مسبح و30 دقيقة تدليك") },
        { id: "m", name: t("Rituel hommes", "Men's ritual", "طقس الرجال"), price: "45", from: true, steps: ["pool", "steam", "scrub", "mask", "tea"], note: t("Piscine, vapeur, gommage, masque", "Pool, steam, scrub, mask", "مسبح وبخار وتقشير وقناع") },
        { id: "5", name: t("Cinq hammams", "Five hammams", "خمس حصص حمّام"), price: "100", from: false, steps: ["steam", "scrub"], note: t("Pour vous, ou à partager", "For you, or to share", "لك أو للمشاركة مع غيرك") },
        { id: "f", name: t("Sport et spa", "Sport and spa", "رياضة وسبا"), price: "60", from: true, steps: ["sport", "steam", "scrub", "massage", "mask"], note: t("Massage ou brushing, au choix", "Massage or blow-dry, your choice", "تدليك أو تصفيف الشعر حسب اختيارك") },
      ],
      valid: t("Chaque formule est valable un mois après l'achat.", "Each package is valid for one month after purchase.", "كلّ باقة صالحة لمدّة شهر من تاريخ الشراء."),
      book: t("Réserver ce rituel", "Book this ritual", "احجز هذا الطقس"),
      message: t("Bonjour, je voudrais réserver au spa M Club : {rituel}. Quels sont les créneaux libres ?", "Hello, I would like to book at the M Club spa: {rituel}. Which times are free?", "مرحبًا، أودّ الحجز في سبا M Club: {rituel}. ما هي المواعيد المتاحة؟"),
    },
    alone: { title: t("À la carte", "On their own", "حسب الاختيار"), list: [t("Vaporium", "Steam room", "غرفة البخار"), t("Gommage au savon noir", "Black-soap scrub", "تقشير بالصابون الأسود"), t("Massage 15 ou 30 min", "Massage, 15 or 30 min", "تدليك 15 أو 30 دقيقة"), t("Masque visage et corps", "Face and body mask", "قناع للوجه والجسم"), t("Brushing", "Blow-dry", "تصفيف الشعر"), t("Tisane au salon", "Herbal tea in the lounge", "مشروب أعشاب في الصالون")] },
    faq: [
      { q: t("Comment réserver ?", "How do I book?", "كيف أحجز؟"), a: t("Par WhatsApp ou par téléphone, sur la ligne du spa : 20 195 296.", "On WhatsApp or by phone, on the spa line: 20 195 296.", "عبر واتساب أو الهاتف على خطّ السبا: 20 195 296.") },
      { q: t("Je dois être membre du club ?", "Do I have to be a club member?", "هل يجب أن أكون مشتركًا في النادي؟"), a: t("Demandez à la ligne du spa : elle vous donne les conditions et le tarif du moment.", "Ask the spa line: they give you the conditions and the current price.", "اسأل خطّ السبا: يعطيك الشروط والسعر الحالي.") },
      { q: t("Je peux partager les cinq séances ?", "Can I share the five sessions?", "هل يمكنني مشاركة الحصص الخمس؟"), a: t("Oui, avec qui vous voulez, pendant un mois.", "Yes, with anyone you like, for one month.", "نعم، مع من تريد وخلال شهر واحد.") },
    ],
  },

  classes: {
    meta: t(`Planning des cours collectifs à Sfax : ${N} par semaine | M Club`, `Group class timetable in Sfax: ${N} a week | M Club`, `جدول الحصص الجماعية في صفاقس: ${N} في الأسبوع | M Club`),
    desc: t("Spinning, yoga, pilates, danse, HIIT, aquagym, arts martiaux, cours 100 % femmes et cours enfants : tout le planning de la semaine.", "Spinning, yoga, pilates, dance, HIIT, aquagym, martial arts, women-only and kids' classes: the whole weekly timetable.", "سبينينغ ويوغا وبيلاتس ورقص وHIIT وأكوا جيم وفنون قتالية وحصص للنساء فقط وحصص للأطفال: كلّ جدول الأسبوع."),
    title: t("Les cours", "The classes", "الحصص"),
    line: t(`${N} rendez-vous dans la semaine. Il y en a un à votre heure.`, `${N} chances a week. One of them is at your time.`, `${N} موعدًا في الأسبوع، وأحدها في وقتك.`),
    facts: [
      { v: `${N}`, l: t("cours dans une semaine", "classes in one week", "حصّة في الأسبوع") },
      { v: "7/7", l: t("des cours tous les jours", "classes every day", "حصص كلّ يوم") },
      { v: t("100 % femmes", "Women only", "للنساء فقط"), l: t("des créneaux du lundi au samedi", "slots from Monday to Saturday", "مواعيد من الاثنين إلى السبت") },
    ],
    mood: {
      title: t("Aujourd'hui, j'ai envie de…", "Today I feel like…", "اليوم أرغب في…"),
      list: [
        { id: "sweat", name: t("transpirer", "sweating", "التعرّق"), cls: ["cardiohiit", "cardio", "cardiotr", "spinning", "cycling", "hiitstep", "cardiomix", "military", "circuithiit", "circuit", "hiitride", "cardiostep"], text: t("Spinning, HIIT, circuits, cardio militaire. On ressort trempé et content.", "Spinning, HIIT, circuits, military cardio. You leave soaked and happy.", "سبينينغ وHIIT ودوائر وكارديو عسكري. تخرج مبلّلًا وسعيدًا."), wide: "classes-l", photo: "spinning" },
        { id: "dance", name: t("danser", "dancing", "الرقص"), cls: ["zumba", "oriental", "cardiodance", "freestyle"], text: t("Zumba, danse orientale, step freestyle. Personne ne regarde vos pieds.", "Zumba, oriental dance, step freestyle. Nobody is watching your feet.", "زومبا ورقص شرقي وستيب فري ستايل. لا أحد ينظر إلى قدميك."), wide: "dance-l", film: "dance" },
        { id: "breathe", name: t("respirer", "breathing", "التنفّس"), cls: ["yoga", "yogaflow", "yogaair", "pilates", "gymball"], text: t("Yoga, yoga aérien, pilates, gym ball. Le téléphone reste au vestiaire.", "Yoga, aerial yoga, pilates, gym ball. The phone stays in the locker.", "يوغا ويوغا هوائية وبيلاتس وجيم بول. الهاتف يبقى في الخزانة."), wide: "yoga-l", film: "yoga" },
        { id: "strong", name: t("me renforcer", "lifting", "تقوية جسمي"), cls: ["sculpt", "caf", "trx", "workout", "cross", "minceur"], text: t("Full body, CAF, TRX, cross training. Les escaliers seront difficiles demain.", "Full body, legs and glutes, TRX, cross training. Stairs will be hard tomorrow.", "تمارين كامل الجسم وCAF وTRX وكروس. ستكون السلالم صعبة غدًا."), wide: "gym-l", film: "classes-p" },
        { id: "float", name: t("flotter", "floating", "الطفو"), cls: ["aquagym", "aquabike", "watfit", "aquadyn", "aquamob", "app4"], text: t("Aquagym, aquabike, watfit. L'effort sans le poids.", "Aquagym, aquabike, watfit. The effort without the weight.", "أكوا جيم وأكوا بايك ووات فيت. الجهد دون الوزن."), wide: "pool-l", film: "watfit" },
        { id: "hit", name: t("frapper", "fighting", "اللكم"), cls: ["martial", "volleys", "baskets"], text: t("Arts martiaux avec Makki, ou un ballon si vous préférez.", "Martial arts with Makki, or a ball if you prefer.", "فنون قتالية مع مكّي، أو كرة إن كنت تفضّل ذلك."), wide: "sports-l", film: "boxing" },
      ],
      count: t("{n} fois dans la semaine", "{n} times in the week", "{n} في الأسبوع"), next: t("Prochain créneau", "Next slot", "الموعد القادم"), see: t("Voir dans le planning", "Show in the timetable", "اعرض في الجدول"),
    },
    plan: {
      title: t("Toute la semaine", "The whole week", "كلّ الأسبوع"), all: t("Tout", "All", "الكلّ"), forWho: t("Pour qui ?", "Who for?", "لمن؟"),
      family: t("Mode famille", "Family mode", "وضع العائلة"), familyText: t("Cochez qui vient : on trouve les heures où chacun a son cours.", "Tick who's coming: we find the times when everyone has a class.", "حدّد من سيأتي: نجد الأوقات التي يكون فيها لكلّ واحد حصّته."),
      people: [{ id: "k", name: t("Un enfant", "A child", "طفل") }, { id: "w", name: t("Une femme", "A woman", "امرأة") }, { id: "h", name: t("Un homme", "A man", "رجل") }, { id: "s", name: t("Quelqu'un qui veut nager", "Someone who wants to swim", "من يريد السباحة") }],
      found: t("Tout le monde est occupé en même temps :", "Everyone is busy at the same time:", "الجميع مشغول في الوقت نفسه:"), nothing: t("Aucune heure ne marche pour ce groupe. Essayez avec une personne de moins.", "No time works for this group. Try with one person fewer.", "لا يوجد وقت يناسب هذه المجموعة. جرّب مع شخص أقلّ."), floor: t("Le plateau de la salle", "The gym floor", "قاعة الآلات"), share: t("Envoyer à la famille", "Send to the family", "أرسل إلى العائلة"), two: t("Choisissez au moins deux personnes.", "Choose at least two people.", "اختر شخصين على الأقلّ."),
    },
  },

  coaches: {
    meta: t("Coachs sportifs à Sfax, coaching personnel et EMS | M Club", "Coaches in Sfax, personal training and EMS | M Club", "مدرّبون رياضيون في صفاقس، تدريب شخصي وEMS | M Club"),
    desc: t("L'équipe du club, ses numéros, ses cours de la semaine, et le coaching personnel avec bilan corporel et conseil nutrition.", "The club's team, their numbers, their weekly classes, and personal training with body analysis and nutrition advice.", "فريق النادي وأرقامه وحصصه الأسبوعية، والتدريب الشخصي مع تحليل الجسم ونصائح التغذية."),
    title: t("Les coachs", "The coaches", "المدرّبون"),
    line: t("Ils retiennent votre prénom, et vos excuses.", "They remember your name, and your excuses.", "يتذكّرون اسمك، وأعذارك أيضًا."),
    facts: [
      { v: "30+", l: t("coachs et professeurs", "coaches and teachers", "مدرّبًا وأستاذًا") },
      { v: t("Un numéro", "A number", "رقم"), l: t("chacun, comme sur le planning", "each, as on the timetable", "لكلّ واحد كما في الجدول") },
      { v: "16", l: t("séances dans le grand pack de coaching", "sessions in the big coaching pack", "حصّة في باقة التدريب الكبرى") },
    ],
    wall: {
      title: t("Le vestiaire", "The locker room", "غرفة الملابس"), sub: t("Retournez un maillot pour voir les cours de la semaine.", "Turn a shirt over to see the week's classes.", "اقلب قميصًا لترى حصص الأسبوع."),
      none: t("Pas de cours collectif cette semaine-là : en coaching.", "No group class that week: coaching.", "لا حصص جماعية في ذلك الأسبوع: تدريب شخصي."), all: t("Toute l'équipe", "The whole team", "كلّ الفريق"),
      groups: { water: t("L'eau", "Water", "الماء"), power: t("La force", "Strength", "القوّة"), body: t("Le corps", "Body and mind", "الجسم والذهن"), dance: t("La danse", "Dance", "الرقص"), fight: t("Le combat", "Combat", "القتال"), kids: t("Les enfants", "Kids", "الأطفال") },
    },
    one: {
      title: t("Un coach pour vous seul.", "A coach just for you.", "مدرّب لك وحدك."),
      sub: t("Dites où vous voulez aller. On vous dit avec qui.", "Say where you want to go. We tell you who with.", "قل لنا إلى أين تريد الوصول، ونقول لك مع من."),
      goals: [
        { id: "start", name: t("Reprendre en douceur", "Ease back in", "العودة بهدوء"), who: ["Wael", "Sirine"], text: t("Un bilan corporel, trois mouvements bien faits, et on augmente chaque semaine.", "A body analysis, three movements done well, and a little more each week.", "تحليل للجسم وثلاث حركات متقنة ثمّ زيادة كلّ أسبوع.") },
        { id: "strong", name: t("Devenir plus fort", "Get stronger", "أن أصبح أقوى"), who: ["Ahmed", "Oussema"], text: t("Force et hybride : des charges notées, des progrès qu'on peut lire.", "Strength and hybrid: loads written down, progress you can read.", "قوّة وهايبرد: أوزان مسجّلة وتقدّم يمكنك قراءته.") },
        { id: "short", name: t("Je n'ai que 20 minutes", "I only have 20 minutes", "ليس لديّ إلا 20 دقيقة"), who: ["Amine", "Sirine"], text: t("Une séance EMS iMotion, combinaison fournie.", "One iMotion EMS session, suit provided.", "حصّة EMS iMotion مع توفير البدلة.") },
        { id: "swim", name: t("Nager enfin bien", "Finally swim well", "أن أسبح جيدًا أخيرًا"), who: ["Yassine", "Iheb"], text: t("Des leçons particulières, pour adultes et enfants.", "Private lessons, for adults and children.", "دروس خاصّة للكبار والأطفال.") },
        { id: "fight", name: t("Apprendre à me défendre", "Learn to defend myself", "تعلّم الدفاع عن النفس"), who: ["Makki"], text: t("Boxe, MMA et arts martiaux, à votre niveau.", "Boxing, MMA and martial arts, at your level.", "ملاكمة وMMA وفنون قتالية حسب مستواك.") },
      ],
      packs: t("Packs de 4, 8, 12 ou 16 séances. Bilan corporel et conseil nutrition compris.", "Packs of 4, 8, 12 or 16 sessions. Body analysis and nutrition advice included.", "باقات من 4 أو 8 أو 12 أو 16 حصّة مع تحليل الجسم ونصائح التغذية."),
      cta: t("Demander un coach", "Ask for a coach", "اطلب مدرّبًا"), with: t("Avec", "With", "مع"),
      message: t("Bonjour M Club, je cherche un coach. Mon objectif : {but}. Est-ce que {coach} a de la place ?", "Hello M Club, I am looking for a coach. My goal: {but}. Does {coach} have room?", "مرحبًا M Club، أبحث عن مدرّب. هدفي: {but}. هل لدى {coach} مكان؟"),
    },
  },

  kids: {
    meta: t("Activités enfants à Sfax dès 3 ans : natation, gym, karaté | M Club", "Kids' activities in Sfax from age 3: swimming, gymnastics, karate | M Club", "أنشطة الأطفال في صفاقس من 3 سنوات: سباحة وجمباز وكاراتيه | M Club"),
    desc: t("Académie de natation, psychomotricité, gymnastique, ballet, karaté, basket, théâtre et club d'été.", "Swimming academy, motor skills, gymnastics, ballet, karate, basketball, theatre and summer camp.", "أكاديمية سباحة ونشاط نفسي حركي وجمباز وباليه وكاراتيه وكرة سلّة ومسرح ونادٍ صيفي."),
    title: t("Les enfants", "Kids", "الأطفال"),
    line: t("À 3 ans, ils apprennent à flotter. Après, on ne les arrête plus.", "At 3 they learn to float. After that, nothing stops them.", "في الثالثة يتعلّمون الطفو، وبعدها لا شيء يوقفهم."),
    facts: [
      { v: t("Dès 3 ans", "From age 3", "من 3 سنوات"), l: t("pour la natation", "for swimming", "للسباحة") },
      { v: "9", l: t("activités dans la semaine", "activities in the week", "أنشطة في الأسبوع") },
      { v: "4–14", l: t("ans, l'âge du club d'été", "the ages for summer camp", "سنة، أعمار النادي الصيفي") },
    ],
    week: {
      title: t("Composez sa semaine.", "Build their week.", "رتّب أسبوعه."), sub: t("Posez les activités sur le tapis. On vous dit quel jour les déposer.", "Drop activities on the mat. We tell you which day to bring them.", "ضع الأنشطة على البساط، ونخبرك في أيّ يوم تحضره."),
      empty: t("Choisissez une activité pour voir ses jours.", "Choose an activity to see its days.", "اختر نشاطًا لترى أيامه."), clash: t("Deux activités en même temps : choisissez l'autre jour.", "Two activities at the same time: pick the other day.", "نشاطان في الوقت نفسه: اختر اليوم الآخر."),
      send: t("Demander une inscription", "Ask to sign up", "اطلب التسجيل"), message: t("Bonjour M Club, je voudrais inscrire mon enfant à : {liste}. Quel âge faut-il et reste-t-il des places ?", "Hello M Club, I would like to sign my child up for: {liste}. What age is it for, and are there places left?", "مرحبًا M Club، أودّ تسجيل طفلي في: {liste}. ما هو السنّ المطلوب وهل بقيت أماكن؟"),
      acts: [
        { id: "swim", cls: ["academy"], name: t("Natation", "Swimming", "سباحة") }, { id: "psy", cls: ["psycho"], name: t("Psychomotricité", "Motor skills", "نشاط حركي") }, { id: "gym", cls: ["gymn", "gymnk", "gymnj"], name: t("Gymnastique", "Gymnastics", "جمباز") },
        { id: "karate", cls: ["kard", "kara"], name: t("Karaté", "Karate", "كاراتيه") }, { id: "self", cls: ["selfd"], name: t("Self-défense", "Self-defence", "دفاع عن النفس") }, { id: "ballet", cls: ["ballet1", "ballet2"], name: t("Ballet", "Ballet", "باليه") },
        { id: "zumba", cls: ["zumbak"], name: t("Zumba", "Zumba", "زومبا") }, { id: "basket", cls: ["basketk", "basketj"], name: t("Basket", "Basketball", "كرة سلّة") }, { id: "drama", cls: ["theatre"], name: t("Théâtre", "Theatre", "مسرح") },
      ],
    },
    levels: {
      title: t("Du bord au grand bain", "From the edge to the deep end", "من الحافة إلى الماء العميق"), sub: t("Quatre niveaux, trois séances par semaine : lundi, mercredi et vendredi à 17h30.", "Four levels, three sessions a week: Monday, Wednesday and Friday at 5:30 pm.", "أربعة مستويات وثلاث حصص في الأسبوع: الاثنين والأربعاء والجمعة على الساعة 17:30."),
      list: [
        { name: t("Familiarisation", "Getting used to it", "التعوّد"), text: t("On souffle des bulles, on perd la peur, on rit.", "Blowing bubbles, losing the fear, laughing.", "ينفخ الفقاعات ويفقد الخوف ويضحك.") },
        { name: t("Initiation", "First moves", "المبادئ"), text: t("On flotte seul, on glisse, on bat des jambes.", "Floating alone, gliding, kicking.", "يطفو وحده وينزلق ويحرّك ساقيه.") },
        { name: t("Apprentissage", "Learning", "التعلّم"), text: t("Les quatre nages, une par une.", "The four strokes, one by one.", "السباحات الأربع واحدة تلو الأخرى.") },
        { name: t("Perfection", "Mastering", "الإتقان"), text: t("Les virages, le souffle, le chrono.", "Turns, breathing, the clock.", "الدوران والتنفّس والتوقيت.") },
      ],
    },
    camp: {
      title: t("Une journée au club d'été", "A day at summer camp", "يوم في النادي الصيفي"), sub: t("De 8h à 14h, du lundi au vendredi, pour les 4–14 ans. Cinq activités par jour : composez la vôtre.", "8 am to 2 pm, Monday to Friday, for ages 4–14. Five activities a day: build yours.", "من 8:00 إلى 14:00 من الاثنين إلى الجمعة لأعمار 4–14. خمسة أنشطة في اليوم: رتّب يومك."),
      snack: t("Goûter sain", "Healthy snack", "لمجة صحّية"), full: t("Journée pleine. Ce soir, il dort.", "Full day. Tonight, they sleep.", "يوم كامل. الليلة سينام."), left: t("Encore {n}", "{n} to go", "بقي {n}"),
      acts: [t("Natation", "Swimming", "سباحة"), t("Basket", "Basketball", "كرة سلّة"), t("Ping-pong", "Table tennis", "تنس الطاولة"), t("Karaté", "Karate", "كاراتيه"), t("Boxe", "Boxing", "ملاكمة"), t("Gymnastique", "Gymnastics", "جمباز"), t("Ballet", "Ballet", "باليه"), t("Échecs", "Chess", "شطرنج"), t("Bricolage", "Crafts", "أشغال يدوية"), t("Mini-golf", "Mini golf", "ميني غولف"), t("Contes", "Storytelling", "حكايات"), t("Zumba", "Zumba", "زومبا"), t("Théâtre", "Theatre", "مسرح"), t("Trampoline", "Jumping", "قفز"), t("Yoga", "Yoga", "يوغا")],
      ask: t("Être prévenu de l'ouverture", "Tell me when it opens", "أعلموني عند الافتتاح"), message: t("Bonjour M Club, prévenez-moi quand le prochain club d'été ouvre ses inscriptions, s'il vous plaît.", "Hello M Club, please tell me when registration opens for the next summer camp.", "مرحبًا M Club، أرجو إعلامي عند فتح التسجيل في النادي الصيفي القادم."),
    },
    parents: { title: t("Et vous, pendant ce temps ?", "And you, meanwhile?", "وأنت، في هذه الأثناء؟"), text: t("Une heure de salle, un cours, un hammam ou un café à la cantine. Le mode famille du planning trouve l'heure où tout le monde est occupé.", "An hour in the gym, a class, a hammam or a coffee at the cantine. The timetable's family mode finds the hour when everyone is busy.", "ساعة في القاعة أو حصّة أو حمّام أو قهوة في المقهى. وضع العائلة في الجدول يجد الساعة التي يكون فيها الجميع مشغولًا."), cta: t("Ouvrir le mode famille", "Open family mode", "افتح وضع العائلة") },
    faq: [
      { q: t("À partir de quel âge ?", "From what age?", "من أيّ سنّ؟"), a: t("3 ans pour la natation. Pour le reste, cela dépend du cours et du niveau : la réception vous guide.", "Age 3 for swimming. For the rest it depends on the class and the level: reception will guide you.", "3 سنوات للسباحة. أمّا الباقي فيتوقّف على الحصّة والمستوى: يرشدك الاستقبال.") },
      { q: t("Comment progressent-ils ?", "How do they progress?", "كيف يتقدّمون؟"), a: t("Par niveaux : d'abord la confiance, puis la technique, puis la performance.", "By levels: confidence first, then technique, then performance.", "عبر مستويات: الثقة أوّلًا ثمّ التقنية ثمّ الأداء.") },
      { q: t("Il existe une offre pour l'académie ?", "Is there an offer for the academy?", "هل يوجد عرض للأكاديمية؟"), a: t("Le club propose par moments un trimestre remisé avec une activité offerte. Demandez l'offre du moment à la réception.", "The club sometimes offers a discounted three months with one free activity. Ask reception for the current offer.", "يقدّم النادي أحيانًا ثلاثة أشهر بسعر مخفّض مع نشاط مجاني. اسأل الاستقبال عن العرض الحالي.") },
    ],
  },

  sports: {
    meta: t("Basket, volley, boxe, karaté à Sfax | M Club", "Basketball, volleyball, boxing, karate in Sfax | M Club", "كرة سلّة وطائرة وملاكمة وكاراتيه في صفاقس | M Club"),
    desc: t("Terrain extérieur, salle de combat et créneaux adultes ou enfants, avec les horaires de la semaine.", "Outdoor court, combat room and slots for adults or kids, with the week's times.", "ملعب خارجي وقاعة قتال ومواعيد للكبار والأطفال مع أوقات الأسبوع."),
    title: t("Les sports", "Sports", "الرياضات"),
    line: t("Le même terrain change de lignes. À vous de choisir le jeu.", "Same court, different lines. You choose the game.", "الملعب نفسه بخطوط مختلفة. أنت من يختار اللعبة."),
    facts: [
      { v: t("Dehors", "Outdoors", "في الخارج"), l: t("un terrain éclairé le soir", "a court lit at night", "ملعب مضاء ليلًا") },
      { v: t("Inclus", "Included", "مشمول"), l: t("basket et volley avec l'accès Fitness", "basketball and volleyball with Fitness access", "كرة السلّة والطائرة مع اشتراك اللياقة") },
      { v: t("19h30", "7:30 pm", "19:30"), l: t("l'heure des équipes seniors", "when the senior teams play", "موعد فرق الكبار") },
    ],
    court: {
      title: t("Tracez votre terrain.", "Draw your court.", "ارسم ملعبك."), when: t("Au planning", "On the timetable", "في الجدول"), ask: t("Demander un créneau", "Ask for a slot", "اطلب موعدًا"), onAsk: t("Créneaux sur demande à la réception.", "Slots on request at reception.", "المواعيد عند الطلب من الاستقبال."),
      message: t("Bonjour M Club, je voudrais jouer : {sport}. Quels sont les créneaux ?", "Hello M Club, I would like to play: {sport}. What are the times?", "مرحبًا M Club، أودّ ممارسة: {sport}. ما هي المواعيد؟"),
      list: [
        { id: "basket", cls: ["baskets", "basketk", "basketj"], name: t("Basket", "Basketball", "كرة السلّة"), text: t("Matchs entre seniors le soir, cours pour les plus jeunes le week-end.", "Senior games in the evening, classes for the young ones at the weekend.", "مباريات للكبار مساءً وحصص للصغار في نهاية الأسبوع."), film: "basket" },
        { id: "volley", cls: ["volleys"], name: t("Volley", "Volleyball", "الكرة الطائرة"), text: t("Trois soirs par semaine, sous les projecteurs et le filet.", "Three evenings a week, under the floodlights and the net.", "ثلاث أمسيات في الأسبوع تحت الأضواء والشبكة."), film: "volley" },
        { id: "box", cls: ["martial"], name: t("Boxe et MMA", "Boxing and MMA", "ملاكمة وMMA"), text: t("Le sac, les pattes, la garde. Makki corrige la vôtre.", "The bag, the pads, your guard. Makki will fix yours.", "الكيس والقفّازات والحراسة. مكّي يصحّح حراستك."), film: "boxing" },
        { id: "karate", cls: ["kard", "kara"], name: t("Karaté", "Karate", "الكاراتيه"), text: t("Débutants et avancés, sur le tatami jaune et gris.", "Beginners and advanced, on the yellow and grey mat.", "للمبتدئين والمتقدّمين على البساط الأصفر والرمادي."), film: "kids-p" },
        { id: "self", cls: ["selfd"], name: t("Self-défense", "Self-defence", "الدفاع عن النفس"), text: t("Des gestes simples, répétés jusqu'à devenir des réflexes.", "Simple moves, repeated until they become reflexes.", "حركات بسيطة تتكرّر حتى تصبح ردود فعل."), film: "camp" },
        { id: "cross", cls: ["cross", "circuit", "military"], name: t("Cross training", "Cross training", "كروس ترينينغ"), text: t("Pneu, masse, barre : on compte les tours, pas les minutes.", "Tyre, hammer, bar: count the rounds, not the minutes.", "إطار ومطرقة وبار: نعدّ الجولات لا الدقائق."), film: "sports-p" },
      ],
    },
  },

  cantine: {
    meta: t("La cantine du M Club à Sfax : café, goûter, repas", "The M Club cantine in Sfax: coffee, snacks, meals", "مقهى M Club في صفاقس: قهوة ولمجة ووجبات"),
    desc: t("Un café avant l'effort, une gaufre après, une table pour attendre les enfants.", "A coffee before training, a waffle after, a table to wait for the kids.", "قهوة قبل التمرين ووافل بعده وطاولة لانتظار الأطفال."),
    title: t("La cantine", "The cantine", "المقهى"),
    line: t("La moitié des séances finissent ici.", "Half the workouts end here.", "نصف الحصص تنتهي هنا."),
    facts: [],
    time: {
      title: t("Combien de temps avez-vous ?", "How long have you got?", "كم لديك من الوقت؟"),
      list: [
        { min: 5, name: t("Un café", "A coffee", "قهوة"), text: t("Debout au comptoir, avant le cours.", "Standing at the counter, before class.", "واقفًا عند المنضدة قبل الحصّة."), film: "cantine-l" },
        { min: 20, name: t("Une gaufre", "A waffle", "وافل"), text: t("Ou une part de gâteau. Vous l'avez soulevée, cette barre.", "Or a slice of cake. You did lift that bar.", "أو قطعة كعك. لقد رفعت ذلك البار بالفعل."), photo: "waffles" },
        { min: 45, name: t("Un vrai repas", "A real meal", "وجبة حقيقية"), text: t("Une assiette chaude, assis, avec ceux qui sortent de l'eau.", "A hot plate, sitting down, with the ones just out of the pool.", "طبق ساخن وأنت جالس مع الخارجين من الماء."), film: "cantine-p" },
        { min: 60, name: t("L'attente", "The wait", "الانتظار"), text: t("Votre enfant est au karaté. Vous avez une heure, une table et une amie.", "Your child is at karate. You have an hour, a table and a friend.", "طفلك في الكاراتيه. لديك ساعة وطاولة وصديقة."), photo: "friends" },
      ],
      ask: t("La carte change : demandez le plat du jour au comptoir.", "The menu changes: ask for the dish of the day at the counter.", "تتغيّر القائمة: اسأل عن طبق اليوم عند المنضدة."),
    },
  },

  events: {
    meta: t("Événements du M Club à Sfax", "Events at M Club, Sfax", "فعاليات M Club في صفاقس"),
    desc: t("Nuits aquatiques, compétitions, Octobre rose, rencontres et soirées du club.", "Aqua nights, competitions, Pink October, visits and club evenings.", "ليالٍ مائية ومسابقات وأكتوبر الوردي ولقاءات وأمسيات النادي."),
    title: t("Les événements", "Events", "الفعاليات"),
    line: t("Certains soirs, on pousse les bancs.", "Some nights, we push the benches aside.", "في بعض الأمسيات ندفع المقاعد جانبًا."),
    facts: [],
    wall: {
      title: t("Déjà vécu ici", "It happened here", "حدث هنا"), sub: t("Faites glisser les affiches.", "Slide the posters.", "مرّر الملصقات."),
      list: [
        { film: "decathlon", kind: t("Rencontre", "Visit", "لقاء"), name: t("M Club × Decathlon", "M Club × Decathlon", "M Club × ديكاتلون"), text: t("Le club installé au magasin : démonstrations, danse et boxe.", "The club set up in store: demonstrations, dance and boxing.", "النادي داخل المتجر: عروض ورقص وملاكمة.") },
        { film: "maaloul", kind: t("Visite", "Visit", "زيارة"), name: t("Ali Maaloul", "Ali Maaloul", "علي معلول"), text: t("Une séance avec le défenseur international, puis une fête avec tout le club.", "A session with the international defender, then a party with the whole club.", "حصّة مع المدافع الدولي ثمّ احتفال مع كلّ النادي.") },
        { film: "rose", kind: t("Santé", "Health", "صحّة"), name: t("Octobre rose", "Pink October", "أكتوبر الوردي"), text: t("Une journée d'information sur le dépistage du cancer du sein.", "A day of information on breast cancer screening.", "يوم توعوي حول الكشف المبكّر عن سرطان الثدي.") },
        { film: "pool-p", kind: t("Dans l'eau", "In the water", "في الماء"), name: t("Aqua Dynamique", "Aqua Dynamique", "أكوا ديناميك"), text: t("Le grand cours d'aqua en musique et en lumière. La dernière édition : 29 avril 2026.", "The big aqua class with music and lights. Last edition: 29 April 2026.", "حصّة الأكوا الكبرى بالموسيقى والأضواء. آخر دورة: 29 أفريل 2026.") },
        { film: "gymkids", kind: t("Compétition", "Competition", "مسابقة"), name: t("Gymnastique, enfants et juniors", "Gymnastics, kids and juniors", "جمباز الأطفال والناشئين"), text: t("La compétition annuelle du club, devant les parents. La dernière : 17 mai 2026.", "The club's yearly competition, in front of the parents. Last edition: 17 May 2026.", "مسابقة النادي السنوية أمام الأولياء. آخر دورة: 17 ماي 2026.") },
        { film: "kidswim", kind: t("Compétition", "Competition", "مسابقة"), name: t("Les petits nageurs", "The little swimmers", "السبّاحون الصغار"), text: t("La compétition de l'académie, le 16 mai 2026.", "The academy's competition, on 16 May 2026.", "مسابقة الأكاديمية يوم 16 ماي 2026.") },
        { film: "family", kind: t("Pour les aînés", "For elders", "لكبار السنّ"), name: t("La journée des aînés", "A day for our elders", "يوم كبار السنّ"), text: t("Tension, gym douce, piscine et grande tablée.", "Blood pressure checks, gentle gym, pool and a long table.", "قياس الضغط وتمارين خفيفة ومسبح ومائدة كبيرة.") },
        { film: "dance", kind: t("Le samedi", "Saturday", "السبت"), name: t("Morning Energy", "Morning Energy", "Morning Energy"), text: t("Danse orientale, cardio et zumba, à la suite, sans s'asseoir.", "Oriental dance, cardio and zumba back to back, no sitting down.", "رقص شرقي وكارديو وزومبا متتالية دون جلوس.") },
      ],
    },
    soon: {
      title: t("Le prochain ?", "The next one?", "وماذا بعد؟"), text: t("Les dates sortent d'abord sur Instagram. Ou laissez un mot, on vous écrit.", "Dates come out on Instagram first. Or leave a note and we write to you.", "تُنشر المواعيد أوّلًا على إنستغرام. أو اترك لنا رسالة ونكتب إليك."),
      insta: t("Suivre sur Instagram", "Follow on Instagram", "تابعنا على إنستغرام"), ask: t("Prévenez-moi", "Tell me", "أعلموني"), message: t("Bonjour M Club, prévenez-moi du prochain événement du club, s'il vous plaît.", "Hello M Club, please tell me about the club's next event.", "مرحبًا M Club، أرجو إعلامي بفعالية النادي القادمة."),
    },
  },

  membership: {
    meta: t("Abonnements M Club Sfax : Fitness, Piscine, Global dès 99 DT", "M Club Sfax memberships: Fitness, Pool, Global from 99 DT", "اشتراكات M Club صفاقس: لياقة ومسبح وشامل ابتداءً من 99 د.ت"),
    desc: t("Accès Fitness dès 99 DT par mois sur 12 mois, accès Piscine et accès Global, avec coaching, EMS et hammam en option.", "Fitness access from 99 DT a month over 12 months, Pool access and Global access, with coaching, EMS and hammam on top.", "اشتراك اللياقة ابتداءً من 99 د.ت في الشهر على 12 شهرًا، واشتراك المسبح والاشتراك الشامل، مع إضافات التدريب وEMS والحمّام."),
    title: t("Les abonnements", "Memberships", "الاشتراكات"),
    line: t("Trois accès. Vous payez pour ce que vous allez vraiment faire.", "Three accesses. You pay for what you will really do.", "ثلاثة اشتراكات. تدفع مقابل ما ستمارسه فعلًا."),
    table: {
      title: t("Ce que chaque accès ouvre", "What each access opens", "ما يفتحه كلّ اشتراك"), yes: t("Compris", "Included", "مشمول"), no: t("Non compris", "Not included", "غير مشمول"),
      cols: [{ id: "fit", name: "Fitness" }, { id: "pool", name: t("Piscine", "Pool", "المسبح") }, { id: "all", name: "Global" }],
      rows: [
        { name: t("La salle, les machines et le patio", "The gym, the machines and the patio", "القاعة والآلات والفضاء الخارجي"), on: ["fit", "all"] },
        { name: t("Les cours collectifs", "Group classes", "الحصص الجماعية"), on: ["fit", "all"] },
        { name: t("Les terrains de basket et de volley", "The basketball and volleyball courts", "ملعبا كرة السلّة والطائرة"), on: ["fit", "all"] },
        { name: t("Le bassin", "The pool", "المسبح"), on: ["pool", "all"] },
      ],
    },
    deals: {
      title: t("À demander à l'accueil", "Worth asking at reception", "اسأل عنها عند الاستقبال"),
      list: [
        { v: "−25 %", n: t("Étudiants et élèves", "Students and pupils", "الطلبة والتلاميذ"), d: t("Jusqu'à, selon l'abonnement. Pensez à la carte.", "Up to, depending on the membership. Bring your card.", "كحدّ أقصى حسب الاشتراك. أحضر بطاقتك.") },
        { v: t("6h30–14h", "6:30–2 pm", "06:30–14:00"), n: t("Le tarif du matin", "The morning price", "سعر الصباح"), d: t("Moins cher si vous venez avant 14h.", "Cheaper if you come before 2 pm.", "أقلّ سعرًا إذا جئت قبل الساعة 14:00.") },
        { v: "16", n: t("Séances de coaching", "Coaching sessions", "حصّة تدريب"), d: t("Le pack avec Ahmed, Sirine ou Wael, jusqu'à −25 %.", "The pack with Ahmed, Sirine or Wael, up to −25%.", "باقة مع أحمد أو سيرين أو وائل، بتخفيض يصل إلى 25٪.") },
      ],
      note: t("Les offres changent : la réception confirme celle du moment.", "Offers change: reception confirms the current one.", "تتغيّر العروض: يؤكّد الاستقبال العرض الحالي."),
    },
    faq: [
      { q: t("Je peux changer d'accès en route ?", "Can I change access along the way?", "هل يمكنني تغيير الاشتراك لاحقًا؟"), a: t("Parlez-en à la réception : elle vous dit comment passer d'un accès à l'autre.", "Talk to reception: they tell you how to move from one access to another.", "تحدّث مع الاستقبال: يخبرك كيف تنتقل من اشتراك إلى آخر.") },
      { q: t("Je dois déjà être en forme ?", "Do I need to be fit already?", "هل يجب أن أكون في لياقة جيدة؟"), a: t("Non. Débutants, familles et compétiteurs partagent les mêmes couloirs.", "No. Beginners, families and competitors share the same corridors.", "لا. المبتدئون والعائلات والرياضيون يتقاسمون الممرّات نفسها.") },
      { q: t("Combien coûte l'accès Piscine ou Global ?", "How much is Pool or Global access?", "كم سعر اشتراك المسبح أو الاشتراك الشامل؟"), a: t("Le tarif dépend de la durée et de l'offre du moment. Un message, et la réception vous répond.", "It depends on the length and the current offer. Send a message and reception will answer.", "يتوقّف السعر على المدّة والعرض الحالي. أرسل رسالة ويجيبك الاستقبال.") },
    ],
  },

  about: {
    meta: t("Le club : Toujours la famille | M Club Sfax", "The club: Toujours la famille | M Club Sfax", "النادي: دائمًا العائلة | M Club صفاقس"),
    desc: t("Une salle de sport, une piscine couverte, un hammam et un club enfants dans le même immeuble, route Lafrane à Sfax.", "A gym, an indoor pool, a hammam and a kids' club in the same building, Route Lafrane, Sfax.", "قاعة رياضة ومسبح مغطّى وحمّام ونادي أطفال في المبنى نفسه، طريق الأفران، صفاقس."),
    title: t("Le club", "The club", "النادي"),
    line: t("Un seul immeuble, toutes les générations.", "One building, every generation.", "مبنى واحد يجمع كلّ الأجيال."),
    facts: [],
    story: {
      title: t("Toujours la famille.", "Toujours la famille.", "دائمًا العائلة."),
      text: t("C'est écrit sur nos murs, et c'est surtout ce qui se passe le mercredi à 17h30 : la petite est au bassin, son frère au karaté, leur mère en cardio danse et leur père sur le plateau. Une heure plus tard, tout le monde se retrouve à la cantine.", "It is written on our walls, and above all it is what happens on Wednesdays at 5:30 pm: the little one is in the pool, her brother at karate, their mother in cardio dance and their father on the gym floor. An hour later, everyone meets at the cantine.", "العبارة مكتوبة على جدراننا، وهي قبل كلّ شيء ما يحدث يوم الأربعاء على الساعة 17:30: الصغيرة في المسبح وأخوها في الكاراتيه وأمّهما في كارديو الرقص وأبوهما في القاعة. وبعد ساعة يلتقي الجميع في المقهى."),
      sign: t("C'est écrit au planning", "It's on the timetable", "إنّه مكتوب في الجدول"), who: [t("La petite", "The little one", "الصغيرة"), t("Son frère", "Her brother", "أخوها"), t("Leur mère", "Their mother", "أمّهما"), t("Leur père", "Their father", "أبوهما")], after: t("Tout le monde à la cantine", "Everyone at the cantine", "الجميع في المقهى"),
    },
    pile: { title: t("L'album", "The album", "الألبوم"), sub: t("Déplacez les photos.", "Move the photos around.", "حرّك الصور."), list: [{ photo: "team", cap: t("L'équipe, un jour de fête", "The team, on a party day", "الفريق في يوم احتفال") }, { photo: "members", cap: t("Après le cours, avant la douche", "After class, before the shower", "بعد الحصّة وقبل الدشّ") }, { photo: "coaches", cap: t("Ceux qui comptent vos répétitions", "The ones who count your reps", "من يعدّون تكراراتك") }, { photo: "members-3", cap: t("Le groupe du soir", "The evening group", "مجموعة المساء") }, { photo: "after-class", cap: t("Assis, enfin", "Sitting down, at last", "جلسنا أخيرًا") }, { photo: "women", cap: t("Entre femmes", "Just women", "بين النساء") }] },
    count: {
      title: t("Une semaine en chiffres", "A week in numbers", "أسبوع بالأرقام"),
      list: { classes: t("cours", "classes", "حصّة"), hours: t("heures d'ouverture", "opening hours", "ساعة افتتاح"), people: t("coachs sur le planning", "coaches on the timetable", "مدرّبًا في الجدول"), swim: t("heures de nage libre", "hours of free swim", "ساعة سباحة حرّة") },
    },
    roofs: { title: t("Sous le même toit", "Under one roof", "تحت سقف واحد") },
  },

  contact: {
    meta: t("Nous trouver : route Lafrane km 6,5, Sfax | M Club", "Find us: Route Lafrane km 6.5, Sfax | M Club", "أين نحن: طريق الأفران كلم 6.5، صفاقس | M Club"),
    desc: t("Horaires, téléphone, WhatsApp et itinéraire du M Club à Sfax.", "Opening hours, phone, WhatsApp and directions to M Club in Sfax.", "المواعيد والهاتف وواتساب والطريق إلى M Club في صفاقس."),
    title: t("Nous trouver", "Find us", "أين نحن"),
    line: t("Route Lafrane, km 6,5. Cherchez l'immeuble avec le M jaune.", "Route Lafrane, km 6.5. Look for the building with the yellow M.", "طريق الأفران، كلم 6.5. ابحث عن المبنى الذي يحمل حرف M الأصفر."),
    facts: [],
    hours: { title: t("Les horaires", "Opening hours", "المواعيد"), today: t("aujourd'hui", "today", "اليوم"), open: t("Ouvert, jusqu'à {h}", "Open until {h}", "مفتوح حتى {h}"), closed: t("Fermé, ouvre à {h}", "Closed, opens at {h}", "مغلق، يفتح على {h}"), note: t("Horaires du plateau. Jours fériés et Ramadan : appelez avant de venir.", "Gym floor hours. Public holidays and Ramadan: call before you come.", "مواعيد القاعة. في العطل ورمضان: اتّصل قبل القدوم.") },
    write: {
      title: t("Écrivez-nous.", "Write to us.", "راسلنا."), name: t("Votre prénom", "Your first name", "اسمك"), about: t("C'est à propos de", "It's about", "الموضوع"), text: t("Votre message", "Your message", "رسالتك"), hint: t("Une question, un créneau, un tarif…", "A question, a time, a price…", "سؤال أو موعد أو سعر…"), send: t("Ouvrir dans WhatsApp", "Open in WhatsApp", "افتح في واتساب"),
      topics: [t("Un abonnement", "A membership", "اشتراك"), t("Un cours", "A class", "حصّة"), t("Mon enfant", "My child", "طفلي"), t("Un coach", "A coach", "مدرّب"), t("Autre chose", "Something else", "شيء آخر")],
      message: t("{bonjour} C'est à propos de : {sujet}. {texte}", "{bonjour} It's about: {sujet}. {texte}", "{bonjour} الموضوع: {sujet}. {texte}"),
      hello: t("Bonjour M Club.", "Hello M Club.", "مرحبًا M Club."), helloName: t("Bonjour M Club, je m'appelle {nom}.", "Hello M Club, my name is {nom}.", "مرحبًا M Club، اسمي {nom}."),
    },
    map: { title: t("Le chemin", "The way", "الطريق"), show: t("Afficher la carte", "Show the map", "أظهر الخريطة"), note: t("La carte vient de Google Maps.", "The map comes from Google Maps.", "الخريطة من خرائط غوغل.") },
  },
};

export type PageId = keyof typeof pages;
