import {
  Ambulance,
  Backpack,
  BookOpen,
  BookOpenCheck,
  Brain,
  Clapperboard,
  Briefcase,
  Bus,
  CalendarHeart,
  Church,
  CircleQuestionMark,
  Footprints,
  Compass,
  GraduationCap,
  HandHeart,
  House,
  HeartCrack,
  HeartHandshake,
  HeartPulse,
  Headphones,
  Highlighter,
  ImageOff,
  Megaphone,
  MirrorRound,
  Mountain,
  PiggyBank,
  Presentation,
  ScrollText,
  Shield,
  ShoppingBasket,
  Sprout,
  Stethoscope,
  TabletSmartphone,
  Triangle,
  Users,
  UsersRound,
  UtensilsCrossed,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

/** One icon per الموضوعات topic, each saying something about the topic itself
 *  — a mirror for self-image, a shield for spiritual warfare — rather than the
 *  same tick eight times over. Anything not named here has no icon: a generic
 *  mark repeated down a list says less than none at all. */
const icons: Record<string, LucideIcon> = {
  'مسح شامل للكتاب المقدس': BookOpen,
  'صور مغلوطة عن الله': ImageOff,
  'الشر والألم': HeartCrack,
  'الثالوث وطبيعة الله': Triangle,
  'الحرب الروحية': Shield,
  'التشكيل الروحي': Sprout,
  'الهوية والقيمة والصورة الذاتية': MirrorRound,
  العلاقات: Users,
  'العلاقة الشخصية مع الله': HeartHandshake,
  'كيف نفهم الكتاب المقدس': BookOpenCheck,
  'التعامل مع الإشكاليات': CircleQuestionMark,
  'حياة التلمذة': Footprints,
  // المحاور الرئيسية الأربعة
  'المحور الروحي والنفسي': HeartPulse,
  'المحور المجتمعي والعلاقاتي': Users,
  'المحور العملي/المهني': Briefcase,
  'المحور الفكري واللاهوتي': Brain,
  // الخدمات المقدَّمة — مركز نيولايف
  'تعليم أكاديمي بمنهج مسيحي': GraduationCap,
  'وجبات مجانية ٣ مرات في الأسبوع': UtensilsCrossed,
  'رعاية صحية': Stethoscope,
  'رعاية نفسية': Brain,
  'توعية للأهالي': Megaphone,
  'توزيع تموين على الأهالي': ShoppingBasket,
  'توزيع شنط وكوبونات للأطفال الجدد في الحضانة، ويونيفورم': Backpack,
  'عمل تدريبات للمدرسين: روحية ومهارية ومعرفية ونفسية': Presentation,
  // الخدمات والأحداث — خدمة الفتيات والسيدات
  'مجموعات التلمذة والادّخار أسبوعيًا': PiggyBank,
  'أيام روحية للسيدات وتوعية نفسية': CalendarHeart,
  'كورسات تدريبية': GraduationCap,
  'رحلات ترفيهية': Bus,
  'لقاء أسبوعي للمنسقات': Users,
  'مؤتمرات روحية': Church,
  'لقاء روحي أسبوعي لمجموعات البنات': UsersRound,
  'أيام روحية للبنات: ترفيهية وتوعية نفسية': HandHeart,
  'قوافل طبية': Ambulance,
  // ماذا نقدم؟ — خدمة النشر: one icon per format the work comes in
  'الإصدارات المطبوعة': BookOpen,
  'الإصدارات الصوتية': Headphones,
  'المحتوى المرئي': Clapperboard,
  'الإصدارات الرقمية': TabletSmartphone,
  'نصوص الكتاب المقدس': ScrollText,
  'النصوص الكتابية المشروحة': Highlighter,
  // الخدمات المقدمة — خدمة السيدات
  'التلمذة والنمو الروحي': Sprout,
  'مجموعات الدعم والمساندة المتبادلة': HeartHandshake,
  'التدريب والتمكين الاقتصادي من خلال نماذج متنوعة تتناسب مع احتياجات الفئات المستهدفة، مثل دعم المشروعات الصغيرة، ومجموعات الادخار المجتمعية، وغيرها من المبادرات المناسبة للسياق المحلي': PiggyBank,
  'المتابعة والإرشاد': Compass,
  'دعم تعليم الأبناء (وفقًا لأولويات البرنامج وموارده)': GraduationCap,
  // الفئات المستهدفة — خدمة السيدات
  'السيدات اللاتي يتحملن مسؤولية إعالة أسرهن بسبب: (وفاة الزوج/ الطلاق أو الانفصال/ الإعاقة/ الهجر/ السجن/ أو أي سبب آخر أدى إلى غياب العائل)':
    HandHeart,
  'السيدات اللاجئات اللاتي يحتجن إلى الدعم الروحي والاجتماعي والاقتصادي لبناء حياة أكثر استقرارًا لهن ولأسرهن.':
    House,
  // النتائج الأساسية — خدمة الاونلاين
  'النمو الروحي والكتابي': Sprout,
  'التجهيز الخدمي والقيادي': Wrench,
  'النضج والتغيير الشامل': Mountain,
  'التأثير وصناعة التلاميذ': UsersRound,
}

export function topicIcon(label: string): LucideIcon | undefined {
  return icons[label]
}
