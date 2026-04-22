export interface QuestionDef {
  id: number;
  text: {
    en: string;
    ur: string;
  };
  category: {
    en: string;
    ur: string;
  };
  /** positive: presence = good sign; negative: presence = risk indicator */
  direction: "positive" | "negative";
}

export const questions: QuestionDef[] = [
  // ── Social Communication & Interaction (DSM-5 Criterion A) ──
  {
    id: 1,
    text: {
      en: "Does the child respond when their name is called?",
      ur: "کیا بچہ اپنا نام پکارے جانے پر جواب دیتا ہے؟"
    },
    category: { en: "Social Communication", ur: "سماجی رابطہ" },
    direction: "positive",
  },
  {
    id: 2,
    text: {
      en: "Does the child make eye contact during interactions?",
      ur: "کیا بچہ بات چیت کے دوران آنکھوں سے رابطہ (Eye Contact) کرتا ہے؟"
    },
    category: { en: "Social Communication", ur: "سماجی رابطہ" },
    direction: "positive",
  },
  {
    id: 3,
    text: {
      en: "Does the child point to objects to show interest?",
      ur: "کیا بچہ دلچسپی ظاہر کرنے کے لیے چیزوں کی طرف اشارہ کرتا ہے؟"
    },
    category: { en: "Joint Attention", ur: "مشترکہ توجہ" },
    direction: "positive",
  },
  {
    id: 4,
    text: {
      en: "Does the child follow your gaze or pointing finger to look at something?",
      ur: "کیا بچہ آپ کی نظر یا انگلی کے اشارے پر کسی چیز کو دیکھتا ہے؟"
    },
    category: { en: "Joint Attention", ur: "مشترکہ توجہ" },
    direction: "positive",
  },
  {
    id: 5,
    text: {
      en: "Does the child show interest in other children and try to play with them?",
      ur: "کیا بچہ دوسرے بچوں میں دلچسپی لیتا ہے اور ان کے ساتھ کھیلنے کی کوشش کرتا ہے؟"
    },
    category: { en: "Social Interaction", ur: "سماجی میل جول" },
    direction: "positive",
  },
  {
    id: 6,
    text: {
      en: "Does the child use gestures to communicate (waving, nodding, shaking head)?",
      ur: "کیا بچہ بات چیت کے لیے اشاروں کا استعمال کرتا ہے (ہاتھ ہلانا، سر ہلانا وغیرہ)؟"
    },
    category: { en: "Social Communication", ur: "سماجی رابطہ" },
    direction: "positive",
  },
  {
    id: 7,
    text: {
      en: "Does the child share enjoyment or achievements with others (e.g., showing a drawing)?",
      ur: "کیا بچہ اپنی خوشی یا کامیابی دوسروں کے ساتھ شیئر کرتا ہے (مثلاً کوئی ڈرائنگ دکھانا)؟"
    },
    category: { en: "Social Interaction", ur: "سماجی میل جول" },
    direction: "positive",
  },
  {
    id: 8,
    text: {
      en: "Does the child respond appropriately to others' emotions (e.g., comfort someone sad)?",
      ur: "کیا بچہ دوسروں کے جذبات پر صحیح ردعمل دیتا ہے (مثلاً کسی اداس کو تسلی دینا)؟"
    },
    category: { en: "Emotional Reciprocity", ur: "جذباتی تبادلہ" },
    direction: "positive",
  },
  {
    id: 9,
    text: {
      en: "Does the child engage in back-and-forth conversational exchanges?",
      ur: "کیا بچہ باہمی بات چیت یا آوازوں کا تبادلہ کرتا ہے؟"
    },
    category: { en: "Social Communication", ur: "سماجی رابطہ" },
    direction: "positive",
  },
  {
    id: 10,
    text: {
      en: "Does the child use words or phrases appropriate for their age?",
      ur: "کیا بچہ اپنی عمر کے مطابق الفاظ یا فقرے استعمال کرتا ہے؟"
    },
    category: { en: "Language Development", ur: "لسانی نشوونما" },
    direction: "positive",
  },

  // ── Restricted, Repetitive Behaviors (DSM-5 Criterion B) ──
  {
    id: 11,
    text: {
      en: "Does the child have repetitive body movements (hand-flapping, rocking)?",
      ur: "کیا بچہ ایک ہی جسمانی حرکت بار بار کرتا ہے (جیسے ہاتھ ہلانا یا جھومنا)؟"
    },
    category: { en: "Repetitive Behaviors", ur: "تکراری رویے" },
    direction: "negative",
  },
  {
    id: 12,
    text: {
      en: "Does the child insist on following the same routines or rituals?",
      ur: "کیا بچہ ایک ہی معمول یا رسم کی پیروی کرنے پر اصرار کرتا ہے؟"
    },
    category: { en: "Restricted Behaviors", ur: "محدود رویے" },
    direction: "negative",
  },
  {
    id: 13,
    text: {
      en: "Does the child have difficulty adapting to changes in routine?",
      ur: "کیا بچے کو معمولات میں تبدیلی کو اپنانے میں دشواری ہوتی ہے؟"
    },
    category: { en: "Restricted Behaviors", ur: "محدود رویے" },
    direction: "negative",
  },
  {
    id: 14,
    text: {
      en: "Does the child show unusually intense or narrow interests?",
      ur: "کیا بچہ غیر معمولی طور پر گہری یا محدود دلچسپیوں کا اظہار کرتا ہے؟"
    },
    category: { en: "Restricted Interests", ur: "محدود دلچسپیاں" },
    direction: "negative",
  },
  {
    id: 15,
    text: {
      en: "Does the child line up toys or objects in a specific order repeatedly?",
      ur: "کیا بچہ کھلونوں یا چیزوں کو بار بار ایک خاص ترتیب میں لگاتا ہے؟"
    },
    category: { en: "Repetitive Behaviors", ur: "تکراری رویے" },
    direction: "negative",
  },

  // ── Sensory Processing ──
  {
    id: 16,
    text: {
      en: "Is the child unusually sensitive to sounds (covers ears, distressed)?",
      ur: "کیا بچہ آوازوں کے بارے میں غیر معمولی حساس ہے (کان بند کرنا، شور سے پریشان ہونا)؟"
    },
    category: { en: "Sensory Processing", ur: "حسی عمل کاری" },
    direction: "negative",
  },
  {
    id: 17,
    text: {
      en: "Does the child show unusual reactions to textures, tastes, or smells?",
      ur: "کیا بچہ چیزوں کے لمس، ذائقے یا بو پر غیر معمولی ردعمل دیتا ہے؟"
    },
    category: { en: "Sensory Processing", ur: "حسی عمل کاری" },
    direction: "negative",
  },

  // ── Play & Imagination ──
  {
    id: 18,
    text: {
      en: "Does the child engage in pretend or imaginative play?",
      ur: "کیا بچہ تصوراتی کھیل کھیلتا ہے (مثلاً گڑیا کو کھانا کھلانا یا کھانا پکانے کا ناٹک کرنا)؟"
    },
    category: { en: "Imagination", ur: "تخیل" },
    direction: "positive",
  },
  {
    id: 20,
    text: {
      en: "Does the child use varied facial expressions to convey emotions?",
      ur: "کیا بچہ جذبات کے اظہار کے لیے چہرے کے مختلف تاثرات استعمال کرتا ہے؟"
    },
    category: { en: "Facial Expression", ur: "چہرے کے تاثرات" },
    direction: "positive",
  },
];

export const scaleLabels = {
  en: ["Never", "Rarely", "Sometimes", "Often", "Always"],
  ur: ["کبھی نہیں", "کبھی کبھار", "کچھ حد تک", "اکثر", "ہمیشہ"]
};
