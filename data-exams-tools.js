/* =========================================================
   General Chemistry I — Placement Test (25 MCQs: 5/Chapter),
   Interactive Periodic Table (118 Elements), Constants Sheet
   & Common Mistakes / Verified Errata Bank
   ⭐ By Gpa 4 | 100% MCQ & Verified Strictly from Course Files
   ========================================================= */

window.CHEM_DATA = window.CHEM_DATA || {};

/* =========================================================
   1. DIAGNOSTIC PLACEMENT TEST (25 QUESTIONS — 5 PER CHAPTER)
   ========================================================= */
window.CHEM_DATA.placementTest = {
  titleEn: "Diagnostic Placement Test (25 MCQs — 5 per Chapter)",
  titleAr: "اختبار تحديد المستوى الشامل (25 سؤال — 5 أسئلة لكل شابتر)",
  descAr: "25 سؤال اختيار من متعدد موزعين بالتساوي (5 أسئلة لكل شابتر من الشباتر الخمسة) بيقيسوا مستواك الحقيقي بدقة، وبعدها الموقع هيرشحلك تبدأ من الصفر ولا تركز على شباتر معينة فوراً. وتقدر تتخطاه في أي وقت!",
  descEn: "25 targeted multiple-choice questions (5 per chapter across all 5 chapters) to diagnose your exact level and recommend your optimal study path — or skip anytime.",
  questions: [
    // ==================== CHAPTER 1 (5 Questions: pl-1 to pl-5) ====================
    {
      id: "pl-1",
      chapterId: "ch1",
      topicId: "ch1-matter",
      source: "Final Revision §1.1 | Lectures Slide 7–8",
      questionEn: "Which of the following describes a CHEMICAL property or chemical change?",
      options: [
        "Melting ice into liquid water",
        "Dissolving table salt (NaCl) in water",
        "Zinc metal reacting with hydrochloric acid (HCl) to release gas",
        "Crushing a crystal of sulfur into fine powder"
      ],
      correctIndex: 2,
      whyRightEn: "A chemical change converts matter into new substances with different chemical compositions; zinc reacting with HCl produces new products (ZnCl₂ and H₂ gas).",
      whyRightAr: "تفاعل الخارصين مع حمض HCl وتصاعد غاز الهيدروجين ده تغير كيميائي لأنه بينتج مواد جديدة بتركيب مختلف.",
      whyWrong: [
        "Melting ice only changes physical state (solid → liquid) while staying H₂O. (تحول حالة فيزيائي بس)",
        "Dissolving NaCl in water is a physical change; NaCl can be recovered unchanged by evaporation. (ذوبان الملح في المية فيزيائي)",
        null,
        "Crushing only changes particle size without altering composition. (التكسير بيغير الحجم بس ومبيغيرش التركيب)"
      ]
    },
    {
      id: "pl-2",
      chapterId: "ch1",
      topicId: "ch1-class",
      source: "Zumdahl Ch.1 Q110 | Lectures Slide 10–11",
      questionEn: "Which sample is a PURE ELEMENT, and which separation technique separates a mixture based on volatility (boiling behavior)?",
      options: [
        "H₂O; filtration",
        "H₂; distillation",
        "Salt water; distillation",
        "Sand in water; paper chromatography"
      ],
      correctIndex: 1,
      whyRightEn: "H₂ consists of only one kind of atom (element, NOT compound), and distillation separates components based on differences in volatility/boiling points.",
      whyRightAr: "H₂ عنصر نقي لأنه متكون من نوع واحد من الذرات، والتقطير (Distillation) بيفصل المخاليط اعتماداً على اختلاف التطاير ودرجة الغليان.",
      whyWrong: [
        "H₂O is a compound (two different elements), and filtration separates insoluble solids by size. (المية مركب والترشيح للمواد الصلبة غير الذائبة)",
        null,
        "Salt water is a homogeneous mixture, not an element. (المية بملح مخلوط متجانس مش عنصر)",
        "Sand in water is a heterogeneous mixture, and chromatography relies on differing attraction/partitioning. (الرمل في المية مخلوط غير متجانس)"
      ]
    },
    {
      id: "pl-3",
      chapterId: "ch1",
      topicId: "ch1-si",
      source: "Zumdahl Ch.1 Q15 | Lectures Slide 15",
      questionEn: "A distance of 21 km is equal to:",
      options: [
        "0.021 m",
        "210 m",
        "2100 m",
        "2.1 × 10⁴ m"
      ],
      correctIndex: 3,
      whyRightEn: "Since 1 km = 10³ m, 21 km × (10³ m / 1 km) = 21,000 m = 2.1 × 10⁴ m.",
      whyRightAr: "الكيلومتر = 1000 متر (10³ m)، إذن 21 km = 21 × 1000 = 21,000 m = 2.1 × 10⁴ m.",
      whyWrong: [
        "0.021 m divided by 1000 instead of multiplying by 1000. (قسم على 1000 بدل ما يضرب)",
        "210 m only multiplied by 10 (deka), not 10³ (kilo). (ضرب في 10 بس)",
        "2100 m only multiplied by 100 (hecto), not 10³ (kilo). (ضرب في 100 بس)",
        null
      ]
    },
    {
      id: "pl-4",
      chapterId: "ch1",
      topicId: "ch1-uncertainty",
      source: "Lectures Slide 19 | Final Revision §1.5",
      questionEn: "Which statement accurately distinguishes accuracy from precision?",
      options: [
        "Accuracy is agreement among repeated readings; precision is closeness to the true value.",
        "Accuracy is closeness to the true value; precision is reproducibility (agreement among repeated readings).",
        "High precision automatically guarantees high accuracy.",
        "Systematic error lowers precision without affecting accuracy."
      ],
      correctIndex: 1,
      whyRightEn: "Accuracy measures how close a measurement is to the real/true value, whereas precision measures how closely repeated measurements agree with one another.",
      whyRightAr: "الدقة (Accuracy) هي قرب القياس من القيمة الحقيقية، بينما الإحكام (Precision) هو تقارب القراءات المتكررة من بعضها.",
      whyWrong: [
        "This swaps the two definitions! (عكس التعريفين)",
        null,
        "A miscalibrated balance can give very reproducible (precise) readings that are far from the true value (inaccurate). (ممكن قراءات تكون متقاربة جداً بس كلها بعيدة عن القيمة الحقيقية)",
        "Systematic error shifts all readings away from the true value, lowering ACCURACY while readings may remain tightly clustered (precise). (الخطأ النظامي بيضرب الدقة مش الإحكام)"
      ]
    },
    {
      id: "pl-5",
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      source: "Final Revision Ch.1 Q5 | Lectures Slide 25",
      questionEn: "Round the measured value 78.057 to three (3) significant figures:",
      options: ["78.0", "78.1", "78.06", "78"],
      correctIndex: 1,
      whyRightEn: "The first 3 significant figures are 7, 8, and 0. The first dropped digit is 5 followed by a non-zero digit (7), so we ALWAYS round up → 78.1.",
      whyRightAr: "أول 3 أرقام معنوية هم 7 و8 و0؛ أول رقم هيتحذف هو 5 وبعده رقم غير صفر (7)، فبنقرّب لفوق دايماً ← 78.1.",
      whyWrong: [
        "78.0 fails to round up even though the dropped part (57) is strictly greater than half. (مقرّبش لفوق رغم إن اللي بعد 5 رقم غير صفر)",
        null,
        "78.06 has FOUR significant figures, whereas 3 significant figures were requested. (فيه 4 أرقام معنوية مش 3)",
        "78 has only TWO significant figures. (فيه رقمين معنويين بس)"
      ]
    },

    // ==================== CHAPTER 2 (5 Questions: pl-6 to pl-10) ====================
    {
      id: "pl-6",
      chapterId: "ch2",
      topicId: "ch2-dalton",
      source: "Zumdahl Ch.2 Q6",
      questionEn: "Which pair of compounds can be used to illustrate the Law of Multiple Proportions?",
      options: [
        "SO and SO₂",
        "CO and CaCO₃",
        "H₂O and C₁₂H₂₂O₁₁",
        "KCl and KClO₂"
      ],
      correctIndex: 0,
      whyRightEn: "SO and SO₂ are made of the EXACT same two elements (S and O), with O masses combining with a fixed mass of S in a 1:2 whole-number ratio.",
      whyRightAr: "SO وSO₂ متكونين من نفس العنصرين بالظبط (كبريت وأكسجين) بنسبة 1:2، وده شرط قانون النسب المتضاعفة.",
      whyWrong: [
        null,
        "CaCO₃ contains three elements (Ca, C, O), not the same two elements as CO. (فيها كالسيوم زيادة)",
        "C₁₂H₂₂O₁₁ contains carbon in addition to H and O. (فيها كربون زيادة)",
        "KClO₂ has three elements (K, Cl, O) while KCl has two. (مش نفس العنصرين)"
      ]
    },
    {
      id: "pl-7",
      chapterId: "ch2",
      topicId: "ch2-discoveries",
      source: "Final Revision Ch.2 Q1 | Lectures Slide 43",
      questionEn: "Which scientist discovered the electron using a cathode-ray tube and measured its charge-to-mass ratio?",
      options: [
        "Ernest Rutherford",
        "J. J. Thomson",
        "R. A. Millikan",
        "James Chadwick"
      ],
      correctIndex: 1,
      whyRightEn: "In 1897, J. J. Thomson proved cathode rays consist of negatively charged particles (electrons) present in all atoms and measured e/m.",
      whyRightAr: "ج. ج. طومسون هو اللي اكتشف الإلكترون سنة 1897 بأنبوبة أشعة الكاثود وحسب نسبة شحنته لكتلته.",
      whyWrong: [
        "Rutherford discovered the positively charged nucleus via the gold-foil experiment. (رذرفورد اكتشف النواة)",
        null,
        "Millikan determined the exact charge of the electron using the oil-drop experiment. (ميليكان قاس شحنة الإلكترون بتجربة قطرة الزيت)",
        "Chadwick discovered the neutron by bombarding beryllium. (شادويك اكتشف النيوترون)"
      ]
    },
    {
      id: "pl-8",
      chapterId: "ch2",
      topicId: "ch2-isotopes",
      source: "Lectures Slide 64 Q4",
      questionEn: "Which pair of atomic symbols represents a pair of ISOTOPES of the same element?",
      options: [
        "¹⁴₆X and ¹⁴₇X",
        "¹⁴₆X and ¹²₆X",
        "¹⁷₉X and ¹⁷₈X",
        "¹⁹₁₀X and ¹⁹₉X"
      ],
      correctIndex: 1,
      whyRightEn: "Isotopes MUST have the same atomic number Z (same number of protons, bottom subscript) and different mass numbers A (different neutrons, top superscript): ¹⁴₆X and ¹²₆X both have Z = 6.",
      whyRightAr: "النظائر لازم يكون ليها نفس العدد الذري Z (الرقم اللي تحت = نفس البروتونات) وعدد كتلي A مختلف (نيوترونات مختلفة) ← ¹⁴₆X و¹²₆X.",
      whyWrong: [
        "Different Z (6 vs 7) means two different elements (C and N), not isotopes! (أعداد ذرية مختلفة يعني عنصرين مختلفين)",
        null,
        "Different Z (9 vs 8) means F and O — different elements. (عنصرين مختلفين مش نظائر)",
        "Different Z (10 vs 9) means Ne and F — different elements. (عنصرين مختلفين مش نظائر)"
      ]
    },
    {
      id: "pl-9",
      chapterId: "ch2",
      topicId: "ch2-mole",
      source: "Zumdahl Ch.3 Q12",
      questionEn: "How many moles of hydrogen sulfide (H₂S, M = 34.08 g/mol) are contained in a 49.7 g sample of this gas?",
      options: [
        "0.686 mol",
        "1.46 mol",
        "2.92 mol",
        "83.8 mol"
      ],
      correctIndex: 1,
      whyRightEn: "n = m / M = 49.7 g / 34.08 g·mol⁻¹ = 1.458 ≈ 1.46 mol (3 s.f.).",
      whyRightAr: "عدد المولات = الكتلة ÷ الكتلة المولية = 49.7 ÷ 34.08 = 1.46 مول.",
      whyWrong: [
        "0.686 inverted the formula (M / m = 34.08 / 49.7 instead of m / M). (عكس القانون وقسم M على m)",
        null,
        "2.92 mol is double the moles of H₂S (that equals moles of H atoms, not H₂S molecules). (ده ضعف المولات — عدد مولات ذرات الهيدروجين مش جزيئات H₂S)",
        "83.8 erroneously added 49.7 + 34.08 instead of dividing! (جمع بدل ما يقسم)"
      ]
    },
    {
      id: "pl-10",
      chapterId: "ch2",
      topicId: "ch2-stoich",
      source: "Lectures Slide 76 | Final Revision §2.7",
      questionEn: "For the balanced equation 2 Al(s) + 3 I₂(s) → Al₂I₆(s), how many moles of Al₂I₆ are produced from 4.0 mol of Al (with excess I₂)?",
      options: ["1.0 mol", "2.0 mol", "4.0 mol", "8.0 mol"],
      correctIndex: 1,
      whyRightEn: "From the balanced coefficients, 2 mol Al produce 1 mol Al₂I₆. Therefore n(Al₂I₆) = 4.0 mol Al × (1 mol Al₂I₆ / 2 mol Al) = 2.0 mol.",
      whyRightAr: "من المعادلة كل 2 مول Al بينتجوا 1 مول Al₂I₆، إذن 4.0 مول Al × (1 ÷ 2) = 2.0 مول.",
      whyWrong: [
        "1.0 mol divided by 4 instead of dividing by the stoichiometric coefficient 2. (قسم على 4 بدل 2)",
        null,
        "4.0 mol assumed a 1:1 mole ratio instead of 2:1. (افترض نسبة 1:1)",
        "8.0 mol multiplied by 2 instead of dividing by 2 (inverted the mole ratio). (عكس نسبة المولات وضرب في 2 بدل ما يقسم)"
      ]
    },

    // ==================== CHAPTER 3 (5 Questions: pl-11 to pl-15) ====================
    {
      id: "pl-11",
      chapterId: "ch3",
      topicId: "ch3-emr",
      source: "Zumdahl Ch.7 Q3",
      questionEn: "Which of the following frequencies corresponds to electromagnetic radiation with the LONGEST wavelength?",
      options: [
        "3.00 × 10¹³ s⁻¹",
        "4.12 × 10⁵ s⁻¹",
        "8.50 × 10²⁰ s⁻¹",
        "3.20 × 10⁹ s⁻¹"
      ],
      correctIndex: 1,
      whyRightEn: "Since λ = c / ν, wavelength and frequency are INVERSELY proportional. The SMALLEST frequency (4.12 × 10⁵ s⁻¹) corresponds to the LONGEST wavelength.",
      whyRightAr: "الطول الموجي عكس التردد (λ = c / ν)، فأطول طول موجي هو صاحب أقل تردد وهو 4.12 × 10⁵ s⁻¹.",
      whyWrong: [
        "3.00 × 10¹³ s⁻¹ is infrared — much higher frequency (shorter λ) than 4.12 × 10⁵ s⁻¹. (تردد أعلى فطول موجي أقصر)",
        null,
        "8.50 × 10²⁰ s⁻¹ is the HIGHEST frequency here (gamma rays) → SHORTEST wavelength! (ده أعلى تردد يعني أقصر طول موجي)",
        "3.20 × 10⁹ s⁻¹ is microwave — higher frequency than 4.12 × 10⁵ s⁻¹ (radio). (تردد أعلى بـ 10⁴ مرات)"
      ]
    },
    {
      id: "pl-12",
      chapterId: "ch3",
      topicId: "ch3-bohr",
      source: "Lectures Slide 111 | Final Revision §3.3",
      questionEn: "Which hydrogen emission spectral series lies in the ultraviolet (UV) region and emits the highest-energy photons?",
      options: [
        "Lyman series (n₁ = 1)",
        "Balmer series (n₁ = 2)",
        "Paschen series (n₁ = 3)",
        "Brackett series (n₁ = 4)"
      ],
      correctIndex: 0,
      whyRightEn: "The Lyman series ends at the ground state n₁ = 1, producing the largest energy drops (ΔE) and therefore the highest-energy UV photons.",
      whyRightAr: "سلسلة ليمان (Lyman) بتنتهي عند المستوى الأول n₁ = 1 فقفزات الطاقة فيها هي الأكبر على الإطلاق وتقع في منطقة الأشعة فوق البنفسجية (UV).",
      whyWrong: [
        null,
        "Balmer (n₁ = 2) lies in the visible region with lower energy than Lyman. (بالمر في الضوء المرئي)",
        "Paschen (n₁ = 3) lies in the near-infrared (IR) region. (باشن في الأشعة تحت الحمراء القريبة)",
        "Brackett (n₁ = 4) lies in the infrared (IR) region with much lower energy. (براكت في الأشعة تحت الحمراء)"
      ]
    },
    {
      id: "pl-13",
      chapterId: "ch3",
      topicId: "ch3-waves",
      source: "Lectures Slide 200 Q1 | Zumdahl Ch.7 Q35",
      questionEn: "The Heisenberg Uncertainty Principle states that it is impossible to determine simultaneously with exact precision the ___ and ___ of an electron.",
      options: [
        "Charge and mass",
        "Position and velocity (momentum)",
        "Energy and charge",
        "Mass and spin"
      ],
      correctIndex: 1,
      whyRightEn: "Heisenberg's principle is Δx · Δp ≥ h/(4π) where Δp = mΔv: the exact position (x) and exact momentum/velocity (p or v) cannot both be known simultaneously.",
      whyRightAr: "مبدأ عدم التأكد لهايزنبرج (Δx·mΔv ≥ h/4π) بيقول مستحيل نعرف المكان الدقيق والسرعة (أو الزخم) الدقيقة للإلكترون في نفس اللحظة.",
      whyWrong: [
        "Both the mass (9.11×10⁻³¹ kg) and charge (−1.602×10⁻¹⁹ C) of an electron ARE known precisely! (كتلة وشحنة الإلكترون معروفين بدقة)",
        null,
        "Charge is fixed and well known; Heisenberg relates position and momentum. (الشحنة ثابتة ومعروفة)",
        "Mass and spin magnitude (±½) are fixed intrinsic properties of the electron. (الكتلة والمغزل خواص ثابتة)"
      ]
    },
    {
      id: "pl-14",
      chapterId: "ch3",
      topicId: "ch3-quantum",
      source: "Zumdahl Ch.7 Q42 | Lectures Slide 146",
      questionEn: "Which of the following atomic orbital designations is IMPOSSIBLE?",
      options: ["2s", "3d", "1p", "4f"],
      correctIndex: 2,
      whyRightEn: "For n = 1, the allowed values of l are 0 to n − 1, so ONLY l = 0 (1s) exists. A p orbital requires l = 1, which starts at n = 2 (2p).",
      whyRightAr: "في المستوى الأول n = 1 قيمة l المسموحة هي 0 فقط (يعني 1s بس) لأن l لازم تكون أصغر من n؛ فمدار 1p مستحيل!",
      whyWrong: [
        "2s has n = 2, l = 0 (valid, since 0 ≤ 1). (موجود وصحيح)",
        "3d has n = 3, l = 2 (valid, since 2 ≤ 2). (موجود وصحيح)",
        null,
        "4f has n = 4, l = 3 (valid, since 3 ≤ 3). (موجود وصحيح)"
      ]
    },
    {
      id: "pl-15",
      chapterId: "ch3",
      topicId: "ch3-config",
      source: "Lectures Slide 201 Q9",
      questionEn: "A ground-state atom of manganese (Mn, Z = 25) has ___ unpaired electrons and is ___.",
      options: [
        "0, diamagnetic",
        "2, diamagnetic",
        "3, paramagnetic",
        "5, paramagnetic"
      ],
      correctIndex: 3,
      whyRightEn: "Mn (25 e⁻) has ground-state configuration [Ar] 4s² 3d⁵. The 4s² pair is paired, while the five 3d electrons occupy all five 3d orbitals singly (↑ ↑ ↑ ↑ ↑) by Hund's rule → 5 unpaired electrons → paramagnetic.",
      whyRightAr: "المنجنيز Mn (25) توزيعه [Ar] 4s² 3d⁵؛ الـ 5 إلكترونات في 3d كلهم فرادى حسب قاعدة هوند ← 5 إلكترونات مفردة ← بارامغناطيسي.",
      whyWrong: [
        "3d⁵ is half-filled (all 5 unpaired), not completely paired! (3d⁵ نصف ممتلئ مش مزدوج)",
        "Any atom with unpaired electrons is paramagnetic, never diamagnetic. (لو فيه إلكترونات مفردة يبقى بارا مش دايا)",
        "3 unpaired electrons belongs to Vanadium (3d³) or Cobalt (3d⁷), not Mn (3d⁵). (3 مفردين ده في الفاناديوم أو الكوبالت مش المنجنيز)",
        null
      ]
    },

    // ==================== CHAPTER 4 (5 Questions: pl-16 to pl-20) ====================
    {
      id: "pl-16",
      chapterId: "ch4",
      topicId: "ch4-trends",
      source: "Lectures Slide 222 Q4 | Final Revision Ch.4 Q1",
      questionEn: "Which of the following elements has a HIGHER first ionization energy (IE₁) than Magnesium (Mg)?",
      options: ["Na", "Al", "K", "Si"],
      correctIndex: 3,
      whyRightEn: "Across Period 3, Na < Mg > Al (Group 2A/3A exception!) < Si. Only Si has a higher IE₁ than Mg.",
      whyRightAr: "في الدورة التالتة: Na أقل من Mg، وAl كمان أقل من Mg بسبب استثناء المجموعتين 2A و3A (فقد إلكترون 3p أسهل من 3s² الممتلئ)! إذن السيليكون Si بس هو الأعلى من Mg.",
      whyWrong: [
        "Na (Group 1A) is to the left of Mg (Group 2A) and has a lower Z_eff and lower IE₁. (الصوديوم على يسار Mg فطاقة تأينه أقل)",
        "TRAP! Even though Al is to the right of Mg, Al loses a higher-energy 3p electron (better shielded by 3s²), making IE₁(Al) < IE₁(Mg)! (فخ الاستثناء: طاقة تأين Al أقل من Mg!)",
        "K is below Na (Period 4), so its valence 4s electron is much easier to remove than Mg's 3s. (البوتاسيوم في دورة تحت فطاقة تأينه أقل بكتير)",
        null
      ]
    },
    {
      id: "pl-17",
      chapterId: "ch4",
      topicId: "ch4-bonds",
      source: "Final Revision §4.4 | Lectures Slides 227–229",
      questionEn: "Using the course electronegativity cutoffs (ΔEN = 0 nonpolar; 0 < ΔEN < 2 polar covalent; ΔEN ≥ 2 ionic), how are the bonds in F₂, HF (ΔEN = 1.9), and LiF (ΔEN = 3.0) classified?",
      options: [
        "Nonpolar covalent, ionic, ionic",
        "Nonpolar covalent, polar covalent, ionic",
        "Polar covalent, polar covalent, ionic",
        "Nonpolar covalent, nonpolar covalent, polar covalent"
      ],
      correctIndex: 1,
      whyRightEn: "F₂ has ΔEN = 4.0 − 4.0 = 0 (nonpolar covalent); HF has ΔEN = 4.0 − 2.1 = 1.9 (< 2, polar covalent); LiF has ΔEN = 4.0 − 1.0 = 3.0 (≥ 2, ionic).",
      whyRightAr: "حسب قاعدة الكورس: F₂ فرق السالبية 0 (تساهمية غير قطبية)، HF فرق السالبية 1.9 أقل من 2 (تساهمية قطبية)، LiF فرق السالبية 3.0 ≥ 2 (أيونية).",
      whyWrong: [
        "HF has ΔEN = 1.9 < 2, so it is POLAR COVALENT (not ionic) in this course. (HF تساهمية قطبية لأن 1.9 أقل من 2)",
        null,
        "F₂ connects two identical F atoms (ΔEN = 0), so it MUST be nonpolar covalent. (F₂ ذرتين متماثلتين يعني غير قطبية)",
        "HF is strongly polar (ΔEN = 1.9) and LiF is ionic (ΔEN = 3.0). (تصنيف غلط لـ HF وLiF)"
      ]
    },
    {
      id: "pl-18",
      chapterId: "ch4",
      topicId: "ch4-lewis",
      source: "Final Revision Ch.4 Q5 | Lectures Slide 287",
      questionEn: "What is the formal charge on the nitrogen atom (N) in the PREFERRED Lewis structure of the cyanate ion, NCO⁻ ([N≡C−O]⁻)?",
      options: ["−2", "−1", "0", "+1"],
      correctIndex: 2,
      whyRightEn: "The preferred structure [N≡C−O]⁻ places the −1 formal charge on the most electronegative atom (O). For N: FC = 5 − (2 lone e⁻ + ½×6 bonding e⁻) = 5 − 5 = 0.",
      whyRightAr: "التركيب الأفضل هو [N≡C−O]⁻ عشان الشحنة السالبة (−1) تبقى على الأكسجين الأعلى سالبية؛ وساعتها النيتروجين عليه زوج حر + 3 روابط ← FC = 5 − (2 + 3) = 0.",
      whyWrong: [
        "−2 is the formal charge on N in the LEAST favorable structure [N−C≡O]⁻, not the preferred one. (−2 في أسوأ تركيب مش الأفضل)",
        "−1 is the formal charge on O in [N≡C−O]⁻ (or on N in the less-favored [N=C=O]⁻). (−1 ده على الأكسجين مش النيتروجين في التركيب الأفضل)",
        null,
        "+1 is never the formal charge on N in any of the three NCO⁻ resonance structures. (+1 غير صحيح لـ N في NCO⁻)"
      ]
    },
    {
      id: "pl-19",
      chapterId: "ch4",
      topicId: "ch4-vsepr",
      source: "Final Revision Ch.4 Q7 | Lectures Slide 359",
      questionEn: "What are the molecular shape and central-atom hybridization of ammonia (NH₃)?",
      options: [
        "Trigonal planar, sp²",
        "Tetrahedral, sp³",
        "Trigonal pyramidal, sp³",
        "Bent, sp³"
      ],
      correctIndex: 2,
      whyRightEn: "NH₃ has 3 bonding pairs + 1 lone pair = 4 domains (AX₃E). Four domains → sp³ hybridization and tetrahedral electron geometry, while the 3 bonded H atoms form a TRIGONAL PYRAMIDAL molecular shape (~107°).",
      whyRightAr: "النيتروجين في NH₃ حوله 3 روابط + زوج حر = 4 مجالات ← تهجين sp³ وهندسة إلكترونية رباعية، أما الشكل الجزيئي للذرات فهو هرم ثلاثي القاعدة (Trigonal pyramidal) بزاوية ~107°.",
      whyWrong: [
        "Trigonal planar (sp²) ignores the lone pair on nitrogen (that describes BF₃, AX₃). (تجاهل الزوج الحر على النيتروجين)",
        "Tetrahedral is the ELECTRON-domain geometry of NH₃, NOT its molecular shape! (رباعي الأوجه دي الهندسة الإلكترونية مش الشكل الجزيئي)",
        null,
        "Bent (sp³) is AX₂E₂ (2 bonds + 2 lone pairs, like H₂O), whereas NH₃ has 3 bonds + 1 lone pair. (منحنٍ ده بتاع المية H₂O مش النشادر)"
      ]
    },
    {
      id: "pl-20",
      chapterId: "ch4",
      topicId: "ch4-mot",
      source: "Final Revision Ch.4 Q8 | Lectures Slide 388",
      questionEn: "According to Molecular Orbital (MO) theory, what are the bond order and magnetic behavior of the fluorine molecule (F₂, 18 total electrons)?",
      options: [
        "Bond order = 0, does not exist",
        "Bond order = 1, diamagnetic",
        "Bond order = 2, paramagnetic",
        "Bond order = 1, paramagnetic"
      ],
      correctIndex: 1,
      whyRightEn: "F₂ has 14 valence e⁻: (σ₂s)²(σ*₂s)²(σ₂p)²(π₂p)⁴(π*₂p)⁴. Bonding = 8, Antibonding = 6 ⇒ BO = ½(8 − 6) = 1. All electrons are paired ⇒ DIAMAGNETIC.",
      whyRightAr: "جزيء F₂ فيه 14 إلكترون تكافؤ: 8 ربط و6 ضد ربط ← رتبة الرابطة = ½(8 − 6) = 1، وكل الإلكترونات مزدوجة ← دايامغناطيسي.",
      whyWrong: [
        "BO = 0 applies to He₂ and Ne₂, not F₂. (الرتبة صفر لـ He₂ وNe₂)",
        null,
        "BO = 2 and paramagnetic describes O₂ (16 e⁻), not F₂ (18 e⁻). (ده بتاع الأكسجين O₂ مش الفلور)",
        "F₂ has all four π*₂p electrons paired, so it is diamagnetic (NOT paramagnetic). (كل إلكترونات F₂ مزدوجة فدايا مش بارا)"
      ]
    },

    // ==================== CHAPTER 5 / ZUMDAHL CH.20 (5 Questions: pl-21 to pl-25) ====================
    {
      id: "pl-21",
      chapterId: "ch5",
      topicId: "ch5-g12",
      source: "Zumdahl Ch.20 Q1 & Q25",
      questionEn: "In any given period of the periodic table, which main-group family contains the element with the LARGEST atomic radius and the most active metals?",
      options: [
        "Group 1A (Alkali metals)",
        "Group 2A (Alkaline earth metals)",
        "Group 3A (Boron family)",
        "Group 7A (Halogens)"
      ],
      correctIndex: 0,
      whyRightEn: "Atomic radius and metallic activity decrease from left to right across a period (as Z_eff increases), so Group 1A (far left) always has the largest radius and most active metals.",
      whyRightAr: "نصف القطر والنشاط الفلزي بيقلوا من اليسار لليمين عبر الدورة، فالمجموعة 1A (أقصى اليسار) دايماً فيها أكبر نصف قطر وأنشط الفلزات.",
      whyWrong: [
        null,
        "Group 2A atoms are smaller and less reactive than Group 1A in the same period. (أصغر وأقل نشاطاً من 1A)",
        "Group 3A atoms have higher Z_eff and smaller radii than 1A and 2A. (نصف قطرها أصغر)",
        "Group 7A are the most reactive NONMETALS, with very small atomic radii. (الهالوجينات لافلزات ونصف قطرها صغير جداً)"
      ]
    },
    {
      id: "pl-22",
      chapterId: "ch5",
      topicId: "ch5-g12",
      source: "Zumdahl Ch.20 Q47 & Q49",
      questionEn: "Which ions interfere with detergent action in hard water, and what ion replaces them in a cation-exchange water softener?",
      options: [
        "Na⁺ and K⁺; replaced by Ca²⁺",
        "Ca²⁺ and Mg²⁺; replaced by Na⁺",
        "Cl⁻ and F⁻; replaced by OH⁻",
        "Al³⁺ and Fe³⁺; replaced by H⁺"
      ],
      correctIndex: 1,
      whyRightEn: "Hard water contains dissolved Ca²⁺ and Mg²⁺ ions. Passing hard water over a cation-exchange resin binds Ca²⁺ and Mg²⁺ and releases Na⁺ ions into the softened water.",
      whyRightAr: "أيونات Ca²⁺ وMg²⁺ هي سبب عسر الماء، وفي أجهزة التيسير (cation-exchange resin) بتتبدل بأيونات الصوديوم Na⁺.",
      whyWrong: [
        "Reversed! Na⁺ is the softening ion that replaces Ca²⁺ and Mg²⁺. (عكسهم!)",
        null,
        "Hardness is caused by divalent cations (Ca²⁺, Mg²⁺), not halide anions. (عسر الماء من كاتيونات ثنائية مش أنيونات)",
        "Water softeners exchange Ca²⁺/Mg²⁺ for Na⁺, not H⁺. (البديل هو Na⁺ مش H⁺)"
      ]
    },
    {
      id: "pl-23",
      chapterId: "ch5",
      topicId: "ch5-g34",
      source: "Zumdahl Ch.20 Q2 & Q6 | YOVEX Review §20.4",
      questionEn: "Which element is a metalloid (semimetal) widely used in semiconductors, while Aluminum (Al) is classified as a ___?",
      options: [
        "Silicon (Si); metal",
        "Oxygen (O); metalloid",
        "Carbon (C); nonmetal",
        "Selenium (Se); metalloid"
      ],
      correctIndex: 0,
      whyRightEn: "Silicon (Si) lies on the metalloid staircase and is the classic semiconductor metalloid, while Aluminum (Al) is a true metal (the most abundant metal on Earth).",
      whyRightAr: "السيليكون (Si) شبه فلز بيُستخدم في أشباه الموصلات، والألومنيوم (Al) فلز حقيقي (مش شبه فلز).",
      whyWrong: [
        null,
        "Oxygen is a nonmetal, and Al is a metal (not a metalloid). (الأكسجين لافلز والألومنيوم فلز)",
        "Carbon is a nonmetal (not a metalloid), and Al is a metal (not a nonmetal). (الكربون لافلز والألومنيوم فلز)",
        "Selenium is a nonmetal in Group 6A, and Al is a metal (not a metalloid). (الاتنين تصنيفهم غلط)"
      ]
    },
    {
      id: "pl-24",
      chapterId: "ch5",
      topicId: "ch5-g5678",
      source: "Zumdahl Ch.20 Q91, Q92 & Q115",
      questionEn: "Which set correctly matches the Haber, Ostwald, and Frasch industrial processes to their products?",
      options: [
        "Haber → HNO₃; Ostwald → NH₃; Frasch → P₄",
        "Haber → NH₃; Ostwald → HNO₃; Frasch → S",
        "Haber → S; Ostwald → H₂SO₄; Frasch → NH₃",
        "Haber → H₂; Ostwald → O₃; Frasch → Cl₂"
      ],
      correctIndex: 1,
      whyRightEn: "Haber process manufactures ammonia (NH₃), Ostwald process manufactures nitric acid (HNO₃), and Frasch process recovers elemental sulfur (S) from underground deposits.",
      whyRightAr: "عملية هابر لإنتاج الأمونيا (NH₃)، أوستفالد لإنتاج حمض النيتريك (HNO₃)، وفراش لاستخراج الكبريت (S).",
      whyWrong: [
        "Swapped Haber and Ostwald, and Frasch recovers sulfur (not phosphorus). (عكس هابر وأوستفالد وغلط في فراش)",
        null,
        "All three processes are mismatched! (التلاتة غلط)",
        "None of these matches the three classic industrial processes in Ch. 20. (ولا واحدة صح)"
      ]
    },
    {
      id: "pl-25",
      chapterId: "ch5",
      topicId: "ch5-g5678",
      source: "Zumdahl Ch.8 Q42 & Ch.20 Q117",
      questionEn: "Among the diatomic halogens, which molecule has the STRONGEST covalent bond (highest bond dissociation energy)?",
      options: ["F₂", "Cl₂", "Br₂", "I₂"],
      correctIndex: 1,
      whyRightEn: "Cl₂ has the highest bond energy (243 kJ/mol). Although F₂ is smaller, severe lone-pair–lone-pair repulsion between the tiny F atoms weakens the F−F bond (154 kJ/mol).",
      whyRightAr: "الكلور Cl₂ ليه أقوى رابطة تساهمية في الهالوجينات! رغم إن الفلور أصغر، تنافر الأزواج الحرة الشديد على ذرتي F الصغيرتين بيضعف رابطة F₂.",
      whyWrong: [
        "Classic halogen anomaly! F₂ has a surprisingly weak bond due to strong lone-pair repulsion on tiny F atoms. (فخ شهير: رابطة F₂ أضعف من Cl₂ بسبب تنافر الأزواج الحرة)",
        null,
        "Br₂ has a longer, weaker bond than Cl₂. (Br₂ أطول وأضعف من Cl₂)",
        "I₂ has the longest and weakest bond of the four halogens. (I₂ أضعف واحدة)"
      ]
    }
  ]
};


/* =========================================================
   2. INTERACTIVE PERIODIC TABLE (ALL 118 ELEMENTS)
   Compact tuple format expanded into rich objects
   [Z, sym, name, mass, period, group, row, col, cat, block, config, en]
   ========================================================= */
(function buildPeriodicTable() {
  const COURSE_NOTES = {
    1:  { en: "Nonmetal placed above Group 1A (1s¹). Vast radius difference from Li. Forms ionic hydrides (with 1A/2A), covalent hydrides (with nonmetals), and metallic hydrides. Isotopes: Protium ¹H, Deuterium ²H, Tritium ³H.", ar: "لافلز فوق 1A؛ نظائره التلاتة بروتيوم وديوتيريوم وتريتيوم؛ بيكون 3 أنواع هيدريدات." },
    2:  { en: "Noble gas (1s², duet rule). Monoatomic, forms NO known compounds. Used as coolant; major Earth source is natural gas deposits. α-particle is He²⁺.", ar: "غاز نبيل أحادي الذرة، مبيكونش أي مركبات، وجسيم ألفا هو He²⁺." },
    3:  { en: "Alkali metal (Group 1A). Diagonal relationship with Mg. Strongest reducing agent in 1A (high charge density), highest m.p. in 1A, but does NOT react fastest with water. Li²⁺ (Z=3) used in Bohr IE₃ = 9K.", ar: "أقوى عامل مختزل في القلوية (بس مش الأسرع مع المية!) وعلاقته القطرية مع Mg." },
    4:  { en: "Alkaline earth (2A). Diagonal relationship with Al. IE₁(Be) > IE₁(B) exception! BeCl₂ & BeH₂ are linear (sp, 180°, octet-deficient). BeO is amphoteric.", ar: "علاقة قطرية مع Al؛ استثناء IE₁ أعلى من B؛ BeO متردد؛ BeCl₂ خطي sp." },
    5:  { en: "Metalloid/nonmetal in Group 3A (exception to 3A metals). Diagonal relationship with Si. BF₃ is trigonal planar (sp², 120°, octet-deficient, 6 e⁻). B₂ is paramagnetic (BO=1, π₂p < σ₂p). B₂H₆ has 3-center 2-e⁻ bonds.", ar: "شبه فلز؛ علاقة قطرية مع Si؛ BF₃ ناقص ثمانية (6 إلكترونات، sp²)؛ وB₂ بارامغناطيسي." },
    6:  { en: "Basis of atomic mass unit: ¹²C = exactly 12 amu; 1 mol = atoms in 12 g ¹²C. Allotropes: graphite, diamond, fullerenes. Forms strong 2p–2p π bonds (CO₂ discrete linear gas). C₂ is diamagnetic (BO=2).", ar: "أساس وحدة amu والمول؛ 3 صور (جرافيت، ماس، فوليرين)؛ C₂ دايامغناطيسي (BO=2)." },
    7:  { en: "Group 5A (2p³ half-filled → IE₁(N) > IE₁(O)!). Cannot exceed octet (no 5 bonds — lacks d orbitals). N₂ (BO=3, diamagnetic, 1σ+2π). Haber → NH₃; Ostwald → HNO₃. Max oxidation state +5 (NaNO₃, N₂O₅).", ar: "استثناء IE₁ أعلى من O؛ مستحيل يتعدى 8 إلكترونات؛ N₂ رتبته 3 ودايامغناطيسي؛ هابر للأمونيا وأوستفالد لحمض النيتريك." },
    8:  { en: "Most abundant element in human body (65% by mass). O₂ is PARAMAGNETIC (BO=2, 2 unpaired e⁻ in π*₂p). Removing e⁻ gives O₂⁺ (BO=2.5, stronger). IE₁(O) < IE₁(N) due to paired 2p⁴ repulsion.", ar: "الأكثر وفرة في جسم الإنسان (65%)؛ O₂ بارامغناطيسي (BO=2)؛ وIE₁ أقل من N بسبب تنافر الزوج المزدوج." },
    9:  { en: "Highest electronegativity (EN = 4.0) & most reactive nonmetal. F₂ has a WEAKER bond than Cl₂ (lone-pair repulsion). F⁻ is smallest halide anion. Cannot expand octet.", ar: "أعلى سالبية كهربائية (4.0) وأنشط لافلز، لكن رابطة F₂ أضعف من Cl₂!" },
    10: { en: "Noble gas (Z_eff = 10 − 2 = 8). Isoelectronic core for Al³⁺, Mg²⁺, Na⁺, F⁻, O²⁻, N³⁻ (all 10 e⁻). Ne₂ has BO = 0 (does not exist).", ar: "غاز نبيل (Z_eff = 8)، مرجع السلسلة متساوية الإلكترونات (10 إلكترونات)، وNe₂ غير موجود (BO=0)." },
    11: { en: "Alkali metal: Z_eff = 11 − 10 = 1. Huge jump at IE₂ (breaks into [Ne] core). Na⁺ (0.095 nm) is much smaller than Na (0.186 nm). Replaces Ca²⁺/Mg²⁺ in water softeners.", ar: "Z_eff = 1؛ قفزة ضخمة في IE₂؛ كاتيون Na⁺ أصغر بكتير من ذرته؛ بيحل محل Ca²⁺/Mg²⁺ في تيسير الماء." },
    12: { en: "Alkaline earth: Z_eff = 12 − 10 = 2. IE₁(Mg) > IE₁(Al) exception! Diagonal with Li. Reacts least vigorously with water in 2A. Present in chlorophyll porphyrin ring. Causes hard water (Mg²⁺).", ar: "Z_eff = 2؛ IE₁ أعلى من Al؛ موجود في الكلوروفيل؛ بيسبب عسر الماء مع Ca²⁺." },
    13: { en: "True METAL (NOT metalloid!), most abundant metal in Earth's crust (from bauxite ore). Diagonal with Be. IE₁(Al) < IE₁(Mg). Forms Al³⁺ (smallest in 10-e⁻ isoelectronic series).", ar: "فلز حقيقي (مش شبه فلز!) وأكثر فلز وفرة في الأرض (من البوكسيت)؛ Al³⁺ أصغر أيون في سلسلة 10 إلكترونات." },
    14: { en: "Metalloid (semiconductor), 2nd most abundant element in Earth's crust. Diagonal with B. SiO₂ (silica) is a network solid (poor Si 3p–O 2p π overlap). Strongest bond: Si−O > C−C > Si−Si.", ar: "شبه فلز وتاني أكتر عنصر في قشرة الأرض؛ SiO₂ شبكة صلبة لضعف تداخل 3p–2p." },
    15: { en: "Period 3 (can expand octet: PCl₅ is trigonal bipyramidal, sp³d). IE₁(P) > IE₁(S) exception! White P is most reactive & highly toxic. Found naturally as PO₄³⁻ in phosphate rock.", ar: "يقدر يتوسع فوق الثمانية (PCl₅، sp³d)؛ IE₁ أعلى من S؛ الفوسفور الأبيض الأنشط والأسم." },
    16: { en: "Period 3 (expanded octet: SF₄ see-saw polar sp³d; SF₆ octahedral nonpolar sp³d²). Recovered by Frasch process. SO₂ shows resonance (bent, sp², FC(S)=+1). IE₁(S) < IE₁(P).", ar: "SF₄ أرجوحة قطبي (sp³d)، SF₆ ثماني أوجه غير قطبي (sp³d²)؛ يُستخرج بعملية فراش." },
    17: { en: "Isotopes ³⁵Cl (75.53%) & ³⁷Cl (24.47%) → average atomic mass 35.45 amu. EA = −349 kJ/mol. Cl₂ has the STRONGEST halogen bond! Cl⁻ (0.181 nm) > Cl (0.099 nm). ClF₃ is T-shaped (sp³d).", ar: "كتلته الذرية المتوسطة 35.45؛ ألفته −349 kJ/mol؛ وCl₂ أقوى رابطة في الهالوجينات!" },
    18: { en: "Noble gas; highest IE₁ in Period 3 (tightly held valence e⁻ due to high nuclear charge). Core for 4th-row configurations.", ar: "أعلى طاقة تأين أولى في الدورة التالتة بسبب ارتفاع الشحنة النووية." },
    19: { en: "Alkali metal (Group 1A). K⁺ has the highest ion concentration inside human cells. K₂O gives a strongly basic solution.", ar: "أيون K⁺ الأعلى تركيزاً داخل الخلية البشرية، وK₂O أكسيد قاعدي قوي." },
    20: { en: "Alkaline earth (Group 2A). Essential structural mineral in bones and teeth. Ca²⁺ causes hard water. CaO lattice energy = 3414 kJ/mol.", ar: "مكوّن أساسي للعظام والأسنان، وCa²⁺ يسبب عسر الماء." },
    24: { en: "MAJOR EXCEPTION! Ground state: [Ar] 4s¹ 3d⁵ (NOT 4s² 3d⁴) for extra stability of half-filled 3d⁵. Has 6 unpaired electrons (1 in 4s + 5 in 3d) → strongly paramagnetic!", ar: "استثناء شهير جداً: [Ar] 4s¹ 3d⁵ وعنده 6 إلكترونات مفردة (بارامغناطيسي قوي)!" },
    25: { en: "Ground state: [Ar] 4s² 3d⁵ → 5 unpaired electrons, paramagnetic.", ar: "عنده 5 إلكترونات مفردة في 3d⁵ ← بارامغناطيسي." },
    26: { en: "Neutral Fe: [Ar] 4s² 3d⁶ (4 unpaired e⁻, paramagnetic). Fe³⁺ loses 4s BEFORE 3d → [Ar] 3d⁵ (5 unpaired e⁻, paramagnetic!). Central metal in haemoglobin haem group; base of steel & cast iron.", ar: "Fe المتعادل عنده 4 إلكترونات مفردة؛ أما Fe³⁺ فيفقد 4s قبل 3d ويبقى [Ar] 3d⁵ (5 مفردة!). موجود في الهيموجلوبين والصلب." },
    29: { en: "MAJOR EXCEPTION! Ground state: [Ar] 4s¹ 3d¹⁰ (NOT 4s² 3d⁹) for filled 3d¹⁰ stability → 1 unpaired e⁻. Used in brass (Cu–Zn) and bronze (Cu:Sn 7:1).", ar: "استثناء شهير جداً: [Ar] 4s¹ 3d¹⁰ (إلكترون مفرد واحد في 4s)؛ يدخل في سبيكة النحاس الأصفر والبرونز." },
    30: { en: "Ground state: [Ar] 4s² 3d¹⁰ (0 unpaired e⁻ → diamagnetic). Zn²⁺ is [Ar] 3d¹⁰ (diamagnetic).", ar: "كل إلكتروناته مزدوجة (دايامغناطيسي) سواء كذرة Zn أو أيون Zn²⁺." },
    31: { en: "Group 3A metal with the LOWEST melting point and WIDEST liquid range in Group 3A.", ar: "أقل درجة انصهار وأوسع مدى سائل في المجموعة 3A." },
    34: { en: "Nonmetal semiconductor in Group 6A (studied for cancer protection). ⁸⁰₃₄Se²⁻ has 34 p, 46 n, 36 e⁻.", ar: "لافلز شبه موصل؛ ومثال شهير في المحاضرات لحساب الأيونات (⁸⁰₃₄Se²⁻)." },
    35: { en: "Liquid halogen (Br₂). Natural isotopes ⁷⁹Br (50.69%) and ⁸¹Br (49.31%) give average mass 79.904 u. BrF₅ is square pyramidal (sp³d²).", ar: "الهالوجين السائل الوحيد؛ مثال مسألة النظير المجهول في المحاضرات؛ BrF₅ هرم رباعي." },
    47: { en: "Aufbau exception like Cu: [Kr] 5s¹ 4d¹⁰. Sterling silver = 92.5% Ag + 7.5% Cu.", ar: "استثناء زي النحاس: [Kr] 5s¹ 4d¹⁰؛ والفضة الإسترليني 92.5% فضة." },
    50: { en: "Group 4A heavy p-block metal: shows +2 and +4 oxidation states (5s² inert-pair effect). Complete config: [Kr] 5s² 4d¹⁰ 5p².", ar: "يُظهر حالتي تأكسد +2 و+4 (تأثير الزوج الخامل 5s²)." },
    53: { en: "Solid halogen (I₂). I⁻ has largest halide radius & smallest |hydration energy|. I₃⁻ is linear (AX₂E₃, sp³d); ICl₄⁻ / IF₄⁻ are square planar (sp³d²).", ar: "الهالوجين الصلب؛ I⁻ أكبر أنيون؛ I₃⁻ خطي وICl₄⁻ مربع مستوي." },
    54: { en: "Heavy noble gas that FORMS compounds! XeF₂ (AX₂E₃, linear, 3 LPs, nonpolar, sp³d); XeF₄ (AX₄E₂, square planar, 2 LPs, nonpolar, sp³d²); XeF₅⁺ (square pyramidal).", ar: "غاز نبيل ثقيل يكوّن مركبات شهيرة: XeF₂ (خطي غير قطبي) وXeF₄ (مربع مستوي غير قطبي)." },
    55: { en: "Most metallic element & lowest melting point in Group 1A (EN = 0.7). CsF is the most polar gaseous diatomic (ΔEN = 3.3). CsI has smallest lattice energy (600 kJ/mol).", ar: "أعلى صفة فلزية وأقل سالبية (0.7)؛ CsF الأكثر قطبية؛ CsI أصغر طاقة شبكة بلورية." },
    81: { en: "Group 3A heavy p-block metal: MOST STABLE +1 oxidation state due to 6s² inert-pair effect.", ar: "أكتر عنصر في 3A ليه حالة تأكسد +1 مستقرة (تأثير الزوج الخامل 6s²)." },
    82: { en: "Most metallic Group 4A element (+2/+4 inert-pair effect). Found in galena ore; largest commercial use is automobile batteries.", ar: "الأكثر فلزية في 4A؛ خامه الجالينا وأكبر استخدام تجاري ليه بطاريات السيارات." },
    84: { en: "Discovered in pitchblende by Marie & Pierre Curie; highly toxic, strongly radioactive Group 6A element.", ar: "اكتشفه آل كوري في خام البتشبلند؛ مشع وسام جداً." }
  };

  const RAW = [
    [1,"H","Hydrogen",1.008,1,1,1,1,"nonmetal","s","1s¹",2.1],
    [2,"He","Helium",4.003,1,18,1,18,"noble","s","1s²",null],
    [3,"Li","Lithium",6.941,2,1,2,1,"alkali","s","[He] 2s¹",1.0],
    [4,"Be","Beryllium",9.012,2,2,2,2,"alkaline","s","[He] 2s²",1.5],
    [5,"B","Boron",10.81,2,13,2,13,"metalloid","p","[He] 2s² 2p¹",2.0],
    [6,"C","Carbon",12.01,2,14,2,14,"nonmetal","p","[He] 2s² 2p²",2.5],
    [7,"N","Nitrogen",14.01,2,15,2,15,"nonmetal","p","[He] 2s² 2p³",3.0],
    [8,"O","Oxygen",16.00,2,16,2,16,"nonmetal","p","[He] 2s² 2p⁴",3.5],
    [9,"F","Fluorine",19.00,2,17,2,17,"halogen","p","[He] 2s² 2p⁵",4.0],
    [10,"Ne","Neon",20.18,2,18,2,18,"noble","p","[He] 2s² 2p⁶",null],
    [11,"Na","Sodium",22.99,3,1,3,1,"alkali","s","[Ne] 3s¹",0.9],
    [12,"Mg","Magnesium",24.31,3,2,3,2,"alkaline","s","[Ne] 3s²",1.3],
    [13,"Al","Aluminum",26.98,3,13,3,13,"post","p","[Ne] 3s² 3p¹",1.5],
    [14,"Si","Silicon",28.09,3,14,3,14,"metalloid","p","[Ne] 3s² 3p²",1.9],
    [15,"P","Phosphorus",30.97,3,15,3,15,"nonmetal","p","[Ne] 3s² 3p³",2.1],
    [16,"S","Sulfur",32.07,3,16,3,16,"nonmetal","p","[Ne] 3s² 3p⁴",2.5],
    [17,"Cl","Chlorine",35.45,3,17,3,17,"halogen","p","[Ne] 3s² 3p⁵",3.0],
    [18,"Ar","Argon",39.95,3,18,3,18,"noble","p","[Ne] 3s² 3p⁶",null],
    [19,"K","Potassium",39.10,4,1,4,1,"alkali","s","[Ar] 4s¹",0.8],
    [20,"Ca","Calcium",40.08,4,2,4,2,"alkaline","s","[Ar] 4s²",1.0],
    [21,"Sc","Scandium",44.96,4,3,4,3,"transition","d","[Ar] 4s² 3d¹",1.3],
    [22,"Ti","Titanium",47.87,4,4,4,4,"transition","d","[Ar] 4s² 3d²",1.5],
    [23,"V","Vanadium",50.94,4,5,4,5,"transition","d","[Ar] 4s² 3d³",1.6],
    [24,"Cr","Chromium",52.00,4,6,4,6,"transition","d","[Ar] 4s¹ 3d⁵ ★",1.6],
    [25,"Mn","Manganese",54.94,4,7,4,7,"transition","d","[Ar] 4s² 3d⁵",1.5],
    [26,"Fe","Iron",55.85,4,8,4,8,"transition","d","[Ar] 4s² 3d⁶",1.8],
    [27,"Co","Cobalt",58.93,4,9,4,9,"transition","d","[Ar] 4s² 3d⁷",1.9],
    [28,"Ni","Nickel",58.69,4,10,4,10,"transition","d","[Ar] 4s² 3d⁸",1.9],
    [29,"Cu","Copper",63.55,4,11,4,11,"transition","d","[Ar] 4s¹ 3d¹⁰ ★",1.9],
    [30,"Zn","Zinc",65.38,4,12,4,12,"transition","d","[Ar] 4s² 3d¹⁰",1.6],
    [31,"Ga","Gallium",69.72,4,13,4,13,"post","p","[Ar] 4s² 3d¹⁰ 4p¹",1.6],
    [32,"Ge","Germanium",72.63,4,14,4,14,"metalloid","p","[Ar] 4s² 3d¹⁰ 4p²",1.8],
    [33,"As","Arsenic",74.92,4,15,4,15,"metalloid","p","[Ar] 4s² 3d¹⁰ 4p³",2.0],
    [34,"Se","Selenium",78.97,4,16,4,16,"nonmetal","p","[Ar] 4s² 3d¹⁰ 4p⁴",2.4],
    [35,"Br","Bromine",79.90,4,17,4,17,"halogen","p","[Ar] 4s² 3d¹⁰ 4p⁵",2.8],
    [36,"Kr","Krypton",83.80,4,18,4,18,"noble","p","[Ar] 4s² 3d¹⁰ 4p⁶",3.0],
    [37,"Rb","Rubidium",85.47,5,1,5,1,"alkali","s","[Kr] 5s¹",0.8],
    [38,"Sr","Strontium",87.62,5,2,5,2,"alkaline","s","[Kr] 5s²",1.0],
    [39,"Y","Yttrium",88.91,5,3,5,3,"transition","d","[Kr] 5s² 4d¹",1.2],
    [40,"Zr","Zirconium",91.22,5,4,5,4,"transition","d","[Kr] 5s² 4d²",1.4],
    [41,"Nb","Niobium",92.91,5,5,5,5,"transition","d","[Kr] 5s¹ 4d⁴ ★",1.6],
    [42,"Mo","Molybdenum",95.95,5,6,5,6,"transition","d","[Kr] 5s¹ 4d⁵ ★",1.8],
    [43,"Tc","Technetium",98,5,7,5,7,"transition","d","[Kr] 5s² 4d⁵",1.9],
    [44,"Ru","Ruthenium",101.1,5,8,5,8,"transition","d","[Kr] 5s¹ 4d⁷ ★",2.2],
    [45,"Rh","Rhodium",102.9,5,9,5,9,"transition","d","[Kr] 5s¹ 4d⁸ ★",2.2],
    [46,"Pd","Palladium",106.4,5,10,5,10,"transition","d","[Kr] 4d¹⁰ ★",2.2],
    [47,"Ag","Silver",107.9,5,11,5,11,"transition","d","[Kr] 5s¹ 4d¹⁰ ★",1.9],
    [48,"Cd","Cadmium",112.4,5,12,5,12,"transition","d","[Kr] 5s² 4d¹⁰",1.7],
    [49,"In","Indium",114.8,5,13,5,13,"post","p","[Kr] 5s² 4d¹⁰ 5p¹",1.7],
    [50,"Sn","Tin",118.7,5,14,5,14,"post","p","[Kr] 5s² 4d¹⁰ 5p²",1.8],
    [51,"Sb","Antimony",121.8,5,15,5,15,"metalloid","p","[Kr] 5s² 4d¹⁰ 5p³",1.9],
    [52,"Te","Tellurium",127.6,5,16,5,16,"metalloid","p","[Kr] 5s² 4d¹⁰ 5p⁴",2.1],
    [53,"I","Iodine",126.9,5,17,5,17,"halogen","p","[Kr] 5s² 4d¹⁰ 5p⁵",2.5],
    [54,"Xe","Xenon",131.3,5,18,5,18,"noble","p","[Kr] 5s² 4d¹⁰ 5p⁶",2.6],
    [55,"Cs","Cesium",132.9,6,1,6,1,"alkali","s","[Xe] 6s¹",0.7],
    [56,"Ba","Barium",137.3,6,2,6,2,"alkaline","s","[Xe] 6s²",0.9],
    [57,"La","Lanthanum",138.9,6,3,6,3,"lanthanide","f","[Xe] 6s² 5d¹",1.1],
    [58,"Ce","Cerium",140.1,6,null,9,4,"lanthanide","f","[Xe] 6s² 4f¹ 5d¹",1.1],
    [59,"Pr","Praseodymium",140.9,6,null,9,5,"lanthanide","f","[Xe] 6s² 4f³",1.1],
    [60,"Nd","Neodymium",144.2,6,null,9,6,"lanthanide","f","[Xe] 6s² 4f⁴",1.1],
    [61,"Pm","Promethium",145,6,null,9,7,"lanthanide","f","[Xe] 6s² 4f⁵",1.1],
    [62,"Sm","Samarium",150.4,6,null,9,8,"lanthanide","f","[Xe] 6s² 4f⁶",1.2],
    [63,"Eu","Europium",152.0,6,null,9,9,"lanthanide","f","[Xe] 6s² 4f⁷",1.2],
    [64,"Gd","Gadolinium",157.3,6,null,9,10,"lanthanide","f","[Xe] 6s² 4f⁷ 5d¹",1.2],
    [65,"Tb","Terbium",158.9,6,null,9,11,"lanthanide","f","[Xe] 6s² 4f⁹",1.2],
    [66,"Dy","Dysprosium",162.5,6,null,9,12,"lanthanide","f","[Xe] 6s² 4f¹⁰",1.2],
    [67,"Ho","Holmium",164.9,6,null,9,13,"lanthanide","f","[Xe] 6s² 4f¹¹",1.2],
    [68,"Er","Erbium",167.3,6,null,9,14,"lanthanide","f","[Xe] 6s² 4f¹²",1.2],
    [69,"Tm","Thulium",168.9,6,null,9,15,"lanthanide","f","[Xe] 6s² 4f¹³",1.3],
    [70,"Yb","Ytterbium",173.0,6,null,9,16,"lanthanide","f","[Xe] 6s² 4f¹⁴",1.1],
    [71,"Lu","Lutetium",175.0,6,null,9,17,"lanthanide","f","[Xe] 6s² 4f¹⁴ 5d¹",1.3],
    [72,"Hf","Hafnium",178.5,6,4,6,4,"transition","d","[Xe] 6s² 4f¹⁴ 5d²",1.3],
    [73,"Ta","Tantalum",180.9,6,5,6,5,"transition","d","[Xe] 6s² 4f¹⁴ 5d³",1.5],
    [74,"W","Tungsten",183.8,6,6,6,6,"transition","d","[Xe] 6s² 4f¹⁴ 5d⁴",1.7],
    [75,"Re","Rhenium",186.2,6,7,6,7,"transition","d","[Xe] 6s² 4f¹⁴ 5d⁵",1.9],
    [76,"Os","Osmium",190.2,6,8,6,8,"transition","d","[Xe] 6s² 4f¹⁴ 5d⁶",2.2],
    [77,"Ir","Iridium",192.2,6,9,6,9,"transition","d","[Xe] 6s² 4f¹⁴ 5d⁷",2.2],
    [78,"Pt","Platinum",195.1,6,10,6,10,"transition","d","[Xe] 6s¹ 4f¹⁴ 5d⁹ ★",2.2],
    [79,"Au","Gold",197.0,6,11,6,11,"transition","d","[Xe] 6s¹ 4f¹⁴ 5d¹⁰ ★",2.4],
    [80,"Hg","Mercury",200.6,6,12,6,12,"transition","d","[Xe] 6s² 4f¹⁴ 5d¹⁰",1.9],
    [81,"Tl","Thallium",204.4,6,13,6,13,"post","p","[Xe] 6s² 4f¹⁴ 5d¹⁰ 6p¹",1.8],
    [82,"Pb","Lead",207.2,6,14,6,14,"post","p","[Xe] 6s² 4f¹⁴ 5d¹⁰ 6p²",1.9],
    [83,"Bi","Bismuth",209.0,6,15,6,15,"post","p","[Xe] 6s² 4f¹⁴ 5d¹⁰ 6p³",1.9],
    [84,"Po","Polonium",209,6,16,6,16,"post","p","[Xe] 6s² 4f¹⁴ 5d¹⁰ 6p⁴",2.0],
    [85,"At","Astatine",210,6,17,6,17,"halogen","p","[Xe] 6s² 4f¹⁴ 5d¹⁰ 6p⁵",2.2],
    [86,"Rn","Radon",222,6,18,6,18,"noble","p","[Xe] 6s² 4f¹⁴ 5d¹⁰ 6p⁶",null],
    [87,"Fr","Francium",223,7,1,7,1,"alkali","s","[Rn] 7s¹",0.7],
    [88,"Ra","Radium",226,7,2,7,2,"alkaline","s","[Rn] 7s²",0.9],
    [89,"Ac","Actinium",227,7,3,7,3,"actinide","f","[Rn] 7s² 6d¹",1.1],
    [90,"Th","Thorium",232.0,7,null,10,4,"actinide","f","[Rn] 7s² 6d²",1.3],
    [91,"Pa","Protactinium",231.0,7,null,10,5,"actinide","f","[Rn] 7s² 5f² 6d¹",1.5],
    [92,"U","Uranium",238.0,7,null,10,6,"actinide","f","[Rn] 7s² 5f³ 6d¹",1.4],
    [93,"Np","Neptunium",237,7,null,10,7,"actinide","f","[Rn] 7s² 5f⁴ 6d¹",1.4],
    [94,"Pu","Plutonium",244,7,null,10,8,"actinide","f","[Rn] 7s² 5f⁶",1.3],
    [95,"Am","Americium",243,7,null,10,9,"actinide","f","[Rn] 7s² 5f⁷",1.3],
    [96,"Cm","Curium",247,7,null,10,10,"actinide","f","[Rn] 7s² 5f⁷ 6d¹",1.3],
    [97,"Bk","Berkelium",247,7,null,10,11,"actinide","f","[Rn] 7s² 5f⁹",1.3],
    [98,"Cf","Californium",251,7,null,10,12,"actinide","f","[Rn] 7s² 5f¹⁰",1.3],
    [99,"Es","Einsteinium",252,7,null,10,13,"actinide","f","[Rn] 7s² 5f¹¹",1.3],
    [100,"Fm","Fermium",257,7,null,10,14,"actinide","f","[Rn] 7s² 5f¹²",1.3],
    [101,"Md","Mendelevium",258,7,null,10,15,"actinide","f","[Rn] 7s² 5f¹³",1.3],
    [102,"No","Nobelium",259,7,null,10,16,"actinide","f","[Rn] 7s² 5f¹⁴",1.3],
    [103,"Lr","Lawrencium",266,7,null,10,17,"actinide","f","[Rn] 7s² 5f¹⁴ 7p¹",1.3],
    [104,"Rf","Rutherfordium",267,7,4,7,4,"transition","d","[Rn] 7s² 5f¹⁴ 6d²",null],
    [105,"Db","Dubnium",268,7,5,7,5,"transition","d","[Rn] 7s² 5f¹⁴ 6d³",null],
    [106,"Sg","Seaborgium",269,7,6,7,6,"transition","d","[Rn] 7s² 5f¹⁴ 6d⁴",null],
    [107,"Bh","Bohrium",270,7,7,7,7,"transition","d","[Rn] 7s² 5f¹⁴ 6d⁵",null],
    [108,"Hs","Hassium",277,7,8,7,8,"transition","d","[Rn] 7s² 5f¹⁴ 6d⁶",null],
    [109,"Mt","Meitnerium",278,7,9,7,9,"transition","d","[Rn] 7s² 5f¹⁴ 6d⁷",null],
    [110,"Ds","Darmstadtium",281,7,10,7,10,"transition","d","[Rn] 7s¹ 5f¹⁴ 6d⁹",null],
    [111,"Rg","Roentgenium",282,7,11,7,11,"transition","d","[Rn] 7s¹ 5f¹⁴ 6d¹⁰",null],
    [112,"Cn","Copernicium",285,7,12,7,12,"transition","d","[Rn] 7s² 5f¹⁴ 6d¹⁰",null],
    [113,"Nh","Nihonium",286,7,13,7,13,"post","p","[Rn] 7s² 5f¹⁴ 6d¹⁰ 7p¹",null],
    [114,"Fl","Flerovium",289,7,14,7,14,"post","p","[Rn] 7s² 5f¹⁴ 6d¹⁰ 7p²",null],
    [115,"Mc","Moscovium",290,7,15,7,15,"post","p","[Rn] 7s² 5f¹⁴ 6d¹⁰ 7p³",null],
    [116,"Lv","Livermorium",293,7,16,7,16,"post","p","[Rn] 7s² 5f¹⁴ 6d¹⁰ 7p⁴",null],
    [117,"Ts","Tennessine",294,7,17,7,17,"halogen","p","[Rn] 7s² 5f¹⁴ 6d¹⁰ 7p⁵",null],
    [118,"Og","Oganesson",294,7,18,7,18,"noble","p","[Rn] 7s² 5f¹⁴ 6d¹⁰ 7p⁶",null]
  ];

  const CAT_LABELS = {
    alkali:     { en: "Alkali Metal (1A)", ar: "فلز قلوي (1A)" },
    alkaline:   { en: "Alkaline Earth (2A)", ar: "فلز قلوي أرضي (2A)" },
    transition: { en: "Transition Metal (d-block)", ar: "فلز انتقالي (d-block)" },
    post:       { en: "Post-Transition / Basic Metal", ar: "فلز رئيسي (p-block)" },
    metalloid:  { en: "Metalloid (Semimetal)", ar: "شبه فلز" },
    nonmetal:   { en: "Nonmetal", ar: "لافلز" },
    halogen:    { en: "Halogen (7A)", ar: "هالوجين (7A)" },
    noble:      { en: "Noble Gas (8A)", ar: "غاز نبيل (8A)" },
    lanthanide: { en: "Lanthanide (4f)", ar: "لانثانيد (4f)" },
    actinide:   { en: "Actinide (5f)", ar: "أكتينيد (5f)" }
  };

  window.CHEM_DATA.periodicTable = {
    categories: CAT_LABELS,
    elements: RAW.map(e => ({
      z: e[0],
      sym: e[1],
      name: e[2],
      mass: e[3],
      period: e[4],
      group: e[5],
      row: e[6],
      col: e[7],
      cat: e[8],
      block: e[9],
      config: e[10],
      en: e[11],
      hasCourseNote: !!COURSE_NOTES[e[0]],
      noteEn: COURSE_NOTES[e[0]] ? COURSE_NOTES[e[0]].en : "Standard main/transition element; period = highest n, block = subshell being filled.",
      noteAr: COURSE_NOTES[e[0]] ? COURSE_NOTES[e[0]].ar : "رقم الدورة = أعلى مستوى طاقة رئيسي n، والبلوك يحدد المستوى الفرعي الأخير."
    }))
  };
})();


/* =========================================================
   3. IMPORTANT CONSTANTS, PREFIXES & KEY COURSE NUMBERS
   ========================================================= */
window.CHEM_DATA.constantsData = {
  physicalConstants: [
    { name: "Speed of light in vacuum", sym: "c", val: "2.998 × 10⁸ m/s (≈ 3.00 × 10⁸ m/s)", usage: "c = λν, E = hc/λ", source: "Final Revision F1 | Lectures Slide 94" },
    { name: "Planck's constant", sym: "h", val: "6.626 × 10⁻³⁴ J·s", usage: "E = hν, de Broglie, Heisenberg", source: "Final Revision F1 | Lectures Slide 100" },
    { name: "Avogadro's number", sym: "Nₐ", val: "6.022 × 10²³ mol⁻¹", usage: "N = n Nₐ, m(1 particle) = M / Nₐ", source: "Final Revision F1 | Lectures Slide 68" },
    { name: "Rydberg constant", sym: "R", val: "1.097 × 10⁷ m⁻¹", usage: "1/λ = R(1/n₁² − 1/n₂²)", source: "Final Revision F1 | Lectures Slide 111" },
    { name: "Bohr constant", sym: "K", val: "2.18 × 10⁻¹⁸ J", usage: "Eₙ = −KZ²/n², ΔE = KZ²(1/n_i² − 1/n_f²)", source: "Final Revision F1 | Lectures Slide 117" },
    { name: "First Bohr radius", sym: "a₀", val: "0.529 Å (0.0529 nm)", usage: "rₙ = a₀ n² / Z", source: "Final Revision F1 | Lectures Slide 120" },
    { name: "Electron mass", sym: "mₑ", val: "9.1094 × 10⁻³¹ kg (9.1094 × 10⁻²⁸ g | 0.00055 amu)", usage: "de Broglie & Heisenberg (MUST use kg!)", source: "Final Revision F1 | Lectures Slide 52" },
    { name: "Proton mass", sym: "mₚ", val: "1.6726 × 10⁻²⁷ kg (1.6726 × 10⁻²⁴ g | 1.0073 amu)", usage: "Subatomic mass & de Broglie for protons", source: "Lectures Slide 52 & 128" },
    { name: "Neutron mass", sym: "mₙ", val: "1.6749 × 10⁻²⁷ kg (1.6749 × 10⁻²⁴ g | 1.0087 amu)", usage: "Subatomic structure", source: "Lectures Slide 52" },
    { name: "Elementary charge", sym: "e", val: "±1.6022 × 10⁻¹⁹ C", usage: "Millikan oil-drop charge of p⁺ / e⁻", source: "Lectures Slide 52" },
    { name: "Atomic mass unit", sym: "1 amu (u)", val: "1/12 mass of one ¹²C atom", usage: "Atomic & formula masses", source: "Final Revision §2.4.1" }
  ],

  siBaseUnits: [
    { qty: "Length", unit: "metre (meter)", sym: "m" },
    { qty: "Mass", unit: "kilogram (NOT gram!)", sym: "kg" },
    { qty: "Time", unit: "second", sym: "s" },
    { qty: "Temperature", unit: "kelvin (K = °C + 273.15)", sym: "K" },
    { qty: "Amount of substance", unit: "mole", sym: "mol" },
    { qty: "Electric current", unit: "ampere", sym: "A" },
    { qty: "Luminous intensity", unit: "candela", sym: "cd" }
  ],

  conversions: [
    { eq: "1 Mg = 1 × 10⁶ g", note: "Megagram to gram" },
    { eq: "1 kg = 1 × 10³ g", note: "Kilogram to gram" },
    { eq: "1 g = 1 × 10³ mg = 1 × 10⁶ μg", note: "Gram to milli/microgram" },
    { eq: "1 m = 10² cm = 10³ mm = 10⁹ nm = 10¹² pm", note: "Length metric chain" },
    { eq: "1 Å = 10⁻¹⁰ m = 0.1 nm = 100 pm", note: "Angstrom (atomic radii & bond lengths)" },
    { eq: "1 L = 10³ mL = 10³ cm³  ⇒  1 mL = 1 cm³", note: "Volume equivalence" },
    { eq: "1 m³ = 10⁶ cm³ = 10⁹ mm³", note: "Cubic volume conversions" },
    { eq: "1 fs = 1 × 10⁻¹⁵ s", note: "Femtosecond" },
    { eq: "1 in = 2.54 cm  |  1 kg = 2.205 lb", note: "English–Metric (Zumdahl Ch.1 Q46)" }
  ],

  referenceNumbers: [
    { label: "Atomic vs. Nuclear Diameter", val: "d(atom) ≈ 10⁻¹⁰ m; d(nucleus) ≈ 10⁻¹⁵ m ⇒ Atom is 10⁵ (100,000×) wider", source: "Final Revision §1.2 | Slide 54" },
    { label: "Visible Spectrum Range", val: "400 nm (Violet, high E) to 700 nm (Red, low E)", source: "Final Revision §3.1 | Slide 95" },
    { label: "Hydrogen Visible Lines (Balmer, n₁=2)", val: "656 nm (3→2 Red), 486 nm (4→2 Blue-green), 434 nm (5→2 Blue), 410 nm (6→2 Violet)", source: "Lectures Slide 109 | Final Revision §3.3" },
    { label: "Pauling Electronegativity Scale", val: "F 4.0 > O 3.5 > N 3.0 = Cl 3.0 > C 2.5 = S 2.5 > H 2.1 = P 2.1 > Na 0.9 > K 0.8 > Cs 0.7", source: "Final Revision §4.3 | Slide 226" },
    { label: "ΔEN Bond Type Cutoffs (Course)", val: "ΔEN = 0 Nonpolar covalent | 0 < ΔEN < 2 Polar covalent | ΔEN ≥ 2 Ionic", source: "Final Revision §4.4 | Slide 227" },
    { label: "Key Lattice Energies (kJ/mol)", val: "CsI 600 < NaCl 788 < LiF 1030 < MgCl₂ 2326 < CaO 3414 < MgO 3795 < ScN 7547", source: "Final Revision §4.5 | Slide 263" },
    { label: "NaCl Born-Haber Values (kJ/mol)", val: "ΔH_sub = +108, ½BE = +122, IE = +496, EA = −349, −U = −788 ⇒ ΔH_f = −411 kJ/mol", source: "Final Revision §4.5" },
    { label: "Classic VSEPR Bond Angles", val: "Linear 180° | Trig. planar 120° | CH₄ 109.5° | NH₃ ~107° | H₂O ~104.5° | Octahedral 90°", source: "Final Revision §4.7" },
    { label: "Alloy Compositions (Lectures)", val: "Sterling silver: 92.5% Ag, 7.5% Cu | Bronze: 7:1 Cu:Sn | Stainless steel: Fe 80.6%, Cr 18%, Ni 1%, C 0.4% | Cast iron: Fe 96%, C 4%", source: "Lectures Slide 252 | Final Revision §4.4" },
    { label: "Human Body Top Elements (% mass)", val: "O 65%, C 18%, H 10%, N 3%, Ca 1.6%, P 1.2%", source: "Lectures Slide 196 | Zumdahl Ch.20 Q4" }
  ]
};


/* =========================================================
   4. CONSOLIDATED COMMON MISTAKES + VERIFIED FILE ERRATA
   ========================================================= */
window.CHEM_DATA.commonMistakesPage = {
  errata: [
    {
      file: "Lectures Slide 27 (Ch.1)",
      printed: "0.01208 ÷ 0.236 = 0.512 = 5.12 × 10⁻¹",
      correct: "0.01208 ÷ 0.236 = 0.0512 = 5.12 × 10⁻² (confirmed in Final Revision Book p.11)",
      arNote: "غلطة علامة عشرية في السلايد؛ الصح هو 0.0512 (أس −2 مش −1)."
    },
    {
      file: "Lectures Slide 221 (Ch.4)",
      printed: "Cl(g) + e⁻ → Cl⁻(g), EA = −439 kJ/mol",
      correct: "EA(Cl) = −349 kJ/mol (confirmed in Slide 261, Final Revision p.35 & Zumdahl Ch.8)",
      arNote: "تبديل أرقام مطبعي (439 بدل 349)؛ القيمة الصحيحة المعتمدة −349 kJ/mol."
    },
    {
      file: "Lectures Slide 261 (Ch.4)",
      printed: "½ Cl₂(g) → Cl(g), ½ ΔH_d = −121.1 kJ/mol",
      correct: "½ ΔH_d = +121.1 kJ/mol (or +122 kJ/mol) — bond breaking is ALWAYS endothermic (+)",
      arNote: "كسر الرابطة دايماً ماص للحرارة (+) عشان مجموع دورة بورن-هابر يطلع −411 kJ/mol صح."
    },
    {
      file: "Zumdahl Ch.2 Q70 (Table)",
      printed: "Question gives Mn²⁺ with 30 neutrons, while printed answer table writes 29 neutrons",
      correct: "If neutrons = 30 (⁵⁵Mn²⁺, Z=25), the atom has 25 protons, 30 neutrons, 23 electrons.",
      arNote: "تعارض مطبعي في مفتاح إجابات Zumdahl؛ لو المعطى 30 نيوترون يفضل 30."
    },
    {
      file: "ملف Zumdahl، الشابتر 7، سؤال 37",
      printed: "مفتاح الإجابات يحدد (C) الحجم بدلًا من (D) الشكل لما لا يحدده n.",
      correct: "العدد الكمي الرئيسي n يحدد الطاقة والحجم، بينما يحدد l شكل الأوربيتال؛ لذا الإجابة D.",
      arNote: "العدد الكمي n بيحدد الحجم والطاقة، واللي بيحدد الشكل هو l (إجابة D هي الصحيحة علمياً)."
    },
    {
      file: "ملف Zumdahl، الشابتر 2، سؤال 51",
      printed: "مفتاح الملف يحدد C (monolithium chloride) لاسم LiCl.",
      correct: "الإجابة D (lithium chloride)؛ لأن LiCl مركب أيوني، فلا نستخدم بادئة mono أو رقمًا رومانيًا مع Li⁺.",
      arNote: "مفتاح الملف كاتب C، لكن التسمية الصحيحة للمركب الأيوني LiCl هي lithium chloride (D) من غير بادئة mono ولا رقم روماني."
    }
  ]
};
