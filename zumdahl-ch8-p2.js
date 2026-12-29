/* =========================================================
   Zumdahl Question Bank — Chapter 8: Bonding: General Concepts
   Part 2 of 2 (Q76 – Q141 & Q155 – Q165: 77 Verified MCQs & T/F)
   ⭐ By Gpa 4 | Appends cleanly to z_ch8 (Total Ch.8 = 152 MCQs)
   ========================================================= */

window.CHEM_DATA = window.CHEM_DATA || {};
window.CHEM_DATA.zumdahlChapters = window.CHEM_DATA.zumdahlChapters || {};
window.CHEM_DATA.zumdahlChapters.z_ch8 = window.CHEM_DATA.zumdahlChapters.z_ch8 || {
  num: 8,
  color: "#be123c",
  courseChapterId: "ch4",
  titleEn: "Chapter 8: Bonding: General Concepts",
  titleAr: "الفصل 8: الروابط الكيميائية والتركيب (Zumdahl)",
  questions: []
};

window.CHEM_DATA.zumdahlChapters.z_ch8.questions.push(
  {
    id: "z8-76",
    zNum: 76,
    chapterId: "ch4",
    topicId: "ch4-lewis",
    dif: "Easy",
    ref: "8.11",
    questionEn: "Which of the following Lewis structures best describes BF₃ (24 valence e⁻)?",
    options: [
      "Central B single-bonded to 3 F atoms; each F has 3 lone pairs; B has 0 lone pairs (6 e⁻ on B, all FC = 0)",
      "One B=F double bond (2 LPs on that F) and two B−F single bonds (3 LPs each)",
      "Three B−F single bonds, with only 1 lone pair on one F atom (20 e⁻ total)",
      "Three B−F single bonds, 3 lone pairs on each F, AND 1 lone pair on B (26 e⁻ total)",
      "Three B−F single bonds, with only 2 lone pairs on one F atom (22 e⁻ total)"
    ],
    correctIndex: 0,
    whyRightEn: "BF₃ has 3 + 3(7) = 24 valence e⁻. Three single B−F bonds + 3 lone pairs on each F uses all 24 e⁻ and gives EVERY atom formal charge 0 (classic octet-deficient boron molecule).",
    whyRightAr: "BF₃ فيه 24 إلكترون تكافؤ: 3 روابط أحادية مع البورون و3 أزواج حرة على كل ذرة فلور (الشحنة الشكلية = 0 لكل الذرات، والبورون مستقر بـ 6 إلكترونات).",
    whyWrong: [
      null,
      "A B=F double bond puts a +1 formal charge on the most electronegative element (F!) and −1 on B — strongly disfavored! (مستحيل الفلور ياخد +1!)",
      "Only 20 electrons shown (missing 4 e⁻ and incomplete octet on F). (ناقص 4 إلكترونات)",
      "26 electrons shown, 2 more than the 24 valence electrons available! (إلكترونين زيادة مش موجودين)",
      "Only 22 electrons shown (missing 2 e⁻ and incomplete octet on F). (ناقص إلكترونين)"
    ]
  },
  {
    id: "z8-77",
    zNum: 77,
    chapterId: "ch4",
    topicId: "ch4-lewis",
    dif: "Easy",
    ref: "8.11",
    questionEn: "Which of the following has an INCOMPLETE octet in its Lewis structure?",
    options: ["SO₂", "ICl", "CO₂", "F₂", "NO"],
    correctIndex: 4,
    whyRightEn: "NO has 5(N) + 6(O) = 11 valence electrons (ODD number!), making it impossible for both atoms to have 8 electrons — nitrogen is left with an incomplete octet (7 e⁻).",
    whyRightAr: "أكسيد النيتريك NO فيه 5 + 6 = 11 إلكترون (عدد فردي!) فمستحيل الذرتين يكملوا الثمانية (النيتروجين بياخد 7 إلكترونات بس).",
    whyWrong: [
      "SO₂ (18 e⁻) obeys the octet rule (O=S−O resonance). (بيحقق الثمانية)",
      "ICl (14 e⁻, :I−Cl:) gives both atoms 8 e⁻. (بيحقق الثمانية)",
      "CO₂ (16 e⁻, :O=C=O:) gives every atom 8 e⁻. (بيحقق الثمانية)",
      "F₂ (14 e⁻, :F−F:) gives both F atoms 8 e⁻. (بيحقق الثمانية)",
      null
    ]
  },
  {
    id: "z8-78",
    zNum: 78,
    chapterId: "ch4",
    topicId: "ch4-lewis",
    dif: "Easy",
    ref: "8.11",
    context: "Consider six molecules:\nI. BF₃    II. CHBr₃ (C central)    III. Br₂    IV. XeCl₂    V. CO    VI. SF₄",
    questionEn: "Which of these molecules VIOLATE the octet rule?",
    options: ["I, II, IV", "I, III, IV, VI", "III, V, VI", "I, IV, VI", "I, II, IV, VI"],
    correctIndex: 3,
    whyRightEn: "BF₃ (I, only 6 e⁻ on B), XeCl₂ (IV, 10 e⁻ on Xe: 2 bonds + 3 LPs), and SF₄ (VI, 10 e⁻ on S: 4 bonds + 1 LP) all violate the octet rule! CHBr₃, Br₂, and CO all obey it.",
    whyRightAr: "اللي بيخالفوا قاعدة الثمانية هم التلاتة دول: BF₃ (I: نقص 6 إلكترونات)، XeCl₂ (IV: زيادة 10 إلكترونات)، SF₄ (VI: زيادة 10 إلكترونات) ← اختيار D.",
    whyWrong: [
      "CHBr₃ (II) obeys the octet rule, and misses SF₄ (VI). (CHBr₃ بيحقق الثمانية)",
      "Br₂ (III, :Br−Br:) obeys the octet rule! (Br₂ بيحقق الثمانية)",
      "Both Br₂ (III) and CO (V, :C≡O:) obey the octet rule! (Br₂ وCO بيحققوا الثمانية)",
      null,
      "CHBr₃ (II) obeys the octet rule. (CHBr₃ بيحقق الثمانية)"
    ]
  },
  {
    id: "z8-79",
    zNum: 79,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    context: "Consider six molecules:\nI. BF₃    II. CHBr₃ (C central)    III. Br₂    IV. XeCl₂    V. CO    VI. SF₄",
    questionEn: "Which of these molecules have a ZERO net dipole moment (are nonpolar)?",
    options: ["III, V", "I, III, IV", "III, IV, V", "I, III, IV, VI", "none of them"],
    correctIndex: 1,
    whyRightEn: "BF₃ (I, trigonal planar symmetric), Br₂ (III, homonuclear ΔEN = 0), and XeCl₂ (IV, AX₂E₃ linear symmetric — 3 equatorial LPs & 2 opposite axial Cl!) all have zero dipole moment → I, III, IV (B).",
    whyRightAr: "الغير قطبيين هم التلاتة: BF₃ (I: مثلث مستوي متماثل)، Br₂ (III: ذرتين متطابقتين)، XeCl₂ (IV: خطي متماثل زي XeF₂). أما CHBr₃ وCO وSF₄ (أرجوحة) فقطبيين ← B.",
    whyWrong: [
      "CO (V) is polar (ΔEN = 1.0) and misses BF₃ and XeCl₂. (CO قطبي)",
      null,
      "CO (V) is polar and misses BF₃ (I). (CO قطبي)",
      "SF₄ (VI) is SEE-SAW (AX₄E, 1 lone pair) → strongly POLAR! (فخ: SF₄ شكله أرجوحة فهو قطبي!)",
      "Three of them (I, III, IV) are nonpolar. (تلاتة منهم غير قطبيين)"
    ]
  },
  {
    id: "z8-80",
    zNum: 80,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    context: "Consider six molecules:\nI. BF₃    II. CHBr₃ (C central)    III. Br₂    IV. XeCl₂    V. CO    VI. SF₄",
    questionEn: "Which of these molecules have a TRIGONAL BIPYRAMIDAL electron-pair arrangement?",
    options: ["II, IV, VI", "I, IV", "IV, VI", "VI only", "none of them"],
    correctIndex: 2,
    whyRightEn: "Trigonal bipyramidal electron arrangement requires 5 electron domains around the central atom: BOTH XeCl₂ (IV: 2 BP + 3 LP = 5) AND SF₄ (VI: 4 BP + 1 LP = 5) have 5 domains → IV, VI (C)!",
    whyRightAr: "الهندسة الإلكترونية هرم ثلاثي مزدوج (Trigonal bipyramidal) يعني 5 مجالات إلكترونية حول المركزية: وده موجود في XeCl₂ (2 روابط + 3 حرة = 5) وSF₄ (4 روابط + 1 حر = 5) ← C.",
    whyWrong: [
      "CHBr₃ (II) has 4 domains (tetrahedral), not 5! (CHBr₃ عنده 4 مجالات بس)",
      "BF₃ (I) has 3 domains (trigonal planar), not 5! (BF₃ عنده 3 مجالات بس)",
      null,
      "Forgot XeCl₂ (IV), whose ELECTRON arrangement is trigonal bipyramidal even though its molecular shape is linear! (نسي XeCl₂ — الهندسة الإلكترونية 5 مجالات)",
      "Both IV and VI have 5 electron domains. (IV وVI صح)"
    ]
  },
  {
    id: "z8-81",
    zNum: 81,
    chapterId: "ch4",
    topicId: "ch4-lewis",
    dif: "Easy",
    ref: "8.12",
    questionEn: "Select the best Lewis structure for acetone, CH₃COCH₃ (24 valence e⁻):",
    options: [
      "H₃C−C̈=Ö−CH₃ (oxygen placed in the middle of the carbon chain with a C=O double bond)",
      "H₃C−C(=O)−CH₃ (central carbon double-bonded to terminal O with 2 lone pairs, and single-bonded to two CH₃ groups)",
      "H₃C−C−Ö−H−CH₂ (hydrogen bridging between O and C with two bonds)",
      "H₂H−C=C=Ö−CH₃ (hydrogen with three bonds)",
      "H₃C−CH₂−CH=O (propanal isomer, carbonyl at end of chain)"
    ],
    correctIndex: 1,
    whyRightEn: "The condensed formula CH₃COCH₃ specifies a central carbonyl carbon (C=O, 2 LPs on O) bonded to two flanking −CH₃ groups (all atoms obey octets/duets with FC = 0) → choice B!",
    whyRightAr: "الصيغة CH₃COCH₃ تعني كربون وسطي عامل رابطة ثنائية مع الأكسجين (=O وعليه زوجين حرين) ومرتبط بمجموعتي CH₃ على الجانبين (كل الشحنات الشكلية صفر) ← اختيار B.",
    whyWrong: [
      "Wrong connectivity and gives O three bonds (+1 FC) and C a lone pair (−1 FC). (توصيل غلط وشحنات شكلية سيئة)",
      null,
      "Hydrogen can ONLY form 1 bond (duet rule), never 2! (الهيدروجين يعمل رابطة واحدة بس)",
      "Hydrogen cannot form 3 bonds! (مستحيل للهيدروجين)",
      "That is propanal (CH₃CH₂CHO), a structural isomer, NOT acetone (CH₃COCH₃)! (ده أيزومر تاني اسمه بروبانال مش الأسيتون!)"
    ]
  },
  {
    id: "z8-82",
    zNum: 82,
    chapterId: "ch4",
    topicId: "ch4-lewis",
    dif: "Easy",
    ref: "8.12",
    questionEn: "Which of the following exhibits RESONANCE?",
    options: ["NH₃", "PCl₅", "H₂O", "O₃", "At least two of the molecules (A–D) exhibit resonance."],
    correctIndex: 3,
    whyRightEn: "Ozone (O₃, 18 e⁻) has TWO equivalent resonance forms (:O=O−O: ↔ :O−O=O:), giving equal O−O bonds of bond order 1.5.",
    whyRightAr: "الأوزون O₃ عنده صورتين رنين متكافئتين (:O=O−O: ↔ :O−O=O:)، أما الباقيين كل روابطهم أحادية بس.",
    whyWrong: [
      "NH₃ has only three N−H single bonds (no resonance). (مفيهوش رنين)",
      "PCl₅ has only five P−Cl single bonds (no resonance). (مفيهوش رنين)",
      "H₂O has only two O−H single bonds (no resonance). (مفيهوش رنين)",
      null,
      "ONLY O₃ exhibits resonance among A–D. (O₃ بس)"
    ]
  },
  {
    id: "z8-83",
    zNum: 83,
    chapterId: "ch4",
    topicId: "ch4-lewis",
    dif: "Easy",
    ref: "8.12",
    questionEn: "Which of the following species is BEST described by drawing resonance structures?",
    options: ["PH₃", "NH₄⁺", "O₃", "SO₃", "HCN"],
    correctIndex: 2,
    whyRightEn: "O₃ (Period 2 central O, strictly limited to an octet) MUST be represented by two equivalent resonance structures (O=O−O ↔ O−O=O). (Note: While octet-obeying SO₃ also has 3 resonance forms, expanded-octet SO₃ can be drawn with three S=O double bonds and zero formal charges — so Zumdahl unambiguously keys C, O₃.)",
    whyRightAr: "الأوزون O₃ (الأكسجين في الدورة التانية مستحيل يتعدى الثمانية) لازم يترسم بصورتين رنين. (ملحوظة: SO₃ أحياناً يُرسم بثلاث روابط ثنائية S=O بدون شحنات شكلية عشان الكبريت في الدورة التالتة، لذلك مفتاح Zumdahl معتمد C).",
    whyWrong: [
      "PH₃ has only single P−H bonds (no resonance). (مفيهوش رنين)",
      "NH₄⁺ has only four single N−H bonds (no resonance). (مفيهوش رنين)",
      null,
      "SO₃ can be drawn with 3 S=O double bonds (zero formal charge, expanded octet on Period 3 S), whereas O₃ MUST use resonance (Zumdahl keys C). (مفتاح Zumdahl معتمد O₃ لأن O مبيتوسعش فوق الثمانية)",
      "HCN (H−C≡N:) has one single definitive Lewis structure (all FC = 0, no resonance). (مفيهوش رنين)"
    ]
  },
  {
    id: "z8-84",
    zNum: 84,
    chapterId: "ch4",
    topicId: "ch4-lewis",
    dif: "Easy",
    ref: "8.12",
    questionEn: "In the cyanide ion (CN⁻), the nitrogen has a formal charge of:",
    options: ["−2", "−1", "0", "+2", "More information is needed."],
    correctIndex: 2,
    whyRightEn: "CN⁻ (4 + 5 + 1 = 10 e⁻) has the Lewis structure [:C≡N:]⁻. For N: FC = 5 − (2 lone e⁻ + ½×6 bonding e⁻) = 5 − 5 = 0.",
    whyRightAr: "تركيب CN⁻ هو [:C≡N:]⁻. للنيتروجين: تكافؤ 5 − (2 حرة + 3 روابط) = 0.",
    whyWrong: [
      "−2 does not match [:C≡N:]⁻. (غلط)",
      "−1 is the formal charge on CARBON (4 − 2 − 3 = −1), NOT nitrogen! (السالب واحد على الكربون مش النيتروجين!)",
      null,
      "+2 is impossible here. (غلط)",
      "The Lewis structure uniquely determines FC(N) = 0. (المعلومات كافية تماماً)"
    ]
  },
  {
    id: "z8-85",
    zNum: 85,
    chapterId: "ch4",
    topicId: "ch4-lewis",
    dif: "Moderate",
    ref: "8.12",
    questionEn: "Which has the GREATER (longer) N−O bond length, NO₂⁻ or NO₃⁻?",
    options: ["NO₂⁻", "NO₃⁻", "The bond lengths are the same.", "More information is needed.", "None of these (A–D)."],
    correctIndex: 1,
    whyRightEn: "NO₂⁻ (18 e⁻) has 2 resonance forms (1 double + 1 single over 2 O atoms → average BO = 3/2 = 1.5). NO₃⁻ (24 e⁻) has 3 resonance forms (1 double + 2 single over 3 O atoms → average BO = 4/3 = 1.33). Smaller bond order ⇒ LONGER bond → NO₃⁻!",
    whyRightAr: "في NO₂⁻ متوسط رتبة الرابطة = 3/2 = 1.5، أما في NO₃⁻ فمتوسط الرتبة = 4/3 = 1.33. الرتبة الأقل معناها رابطة أطول ← NO₃⁻!",
    whyWrong: [
      "NO₂⁻ has a HIGHER average bond order (1.5 vs 1.33), so its N−O bonds are SHORTER! (NO₂⁻ أقصر مش أطول)",
      null,
      "Different average bond orders give different N−O bond lengths. (مش متساويين)",
      "Resonance bond orders directly predict relative bond lengths! (الرنين يكفي لتحديد الأطول)",
      "Choice B (NO₃⁻) is exact. (اختيار B صح)"
    ]
  },
  {
    id: "z8-86",
    zNum: 86,
    chapterId: "ch4",
    topicId: "ch4-lewis",
    dif: "Easy",
    ref: "8.12",
    questionEn: "How many equivalent resonance structures can be drawn for the molecule O₃?",
    options: ["1", "2", "3", "4", "5"],
    correctIndex: 1,
    whyRightEn: "O₃ has one O=O double bond and one O−O single bond, which can be placed on either the left or the right → 2 equivalent resonance structures.",
    whyRightAr: "الأوزون O₃ ليه صورتين رنين متكافئتين (الرابطة الثنائية مرة شمال ومرة يمين) ← 2.",
    whyWrong: [
      "1 single structure falsely makes one O−O bond shorter than the other. (صورة واحدة متفسرش تساوي الرابطتين)",
      null,
      "3 resonance structures belongs to NO₃⁻, CO₃²⁻, or SO₃ (three outer O atoms), not O₃ (only two outer O atoms). (3 ده لـ NO₃⁻ وCO₃²⁻)",
      "Only 2 equivalent placements of the double bond exist. (اتنين بس)",
      "Only 2 exist. (اتنين بس)"
    ]
  },
  {
    id: "z8-87",
    zNum: 87,
    chapterId: "ch4",
    topicId: "ch4-lewis",
    dif: "Easy",
    ref: "8.12",
    questionEn: "Choose the electron dot formula that most accurately describes the bonding in CS₂ (16 valence e⁻). (Hint: Consider formal charges.)",
    options: [
      ":S=C=S: (2 lone pairs on each S; C central; all FC = 0)",
      ":C=S=S: (S central, C terminal; FC: C = −2, central S = +2)",
      ":S−C−S: (3 lone pairs on each S; C has only 4 e⁻)",
      ":S−C̈=S: (3 LPs on left S, 1 LP on C, 2 LPs on right S; 18 e⁻)",
      ":S−C≡S: (3 LPs on left S with FC = −1; 1 LP on right S with FC = +1)"
    ],
    correctIndex: 0,
    whyRightEn: "Just like CO₂, CS₂ (4 + 2×6 = 16 e⁻) has carbon in the center with two C=S double bonds and 2 lone pairs on each S (:S=C=S:), giving EVERY atom an octet and FC = 0!",
    whyRightAr: "زي CO₂ بالظبط، CS₂ (16 إلكترون) الكربون في النص وعامل رابطتين ثنائيتين مع الكبريت (:S=C=S:) بحيث كل الذرات ليها ثمانية وشحنة شكلية = 0 ← اختيار A.",
    whyWrong: [
      null,
      "Wrong connectivity (C should be central) and huge formal charges (−2 on C, +2 on central S). (توصيل غلط وشحنات ضخمة)",
      "Leaves C with only 4 electrons (severely incomplete octet). (الكربون ناقص ثمانية)",
      "Uses 18 electrons instead of 16! (إلكترونين زيادة)",
      "Creates unnecessary nonzero formal charges (−1 and +1) compared to all-zero :S=C=S:. (شحنات شكلية غير صفرية)"
    ]
  },
  {
    id: "z8-88",
    zNum: 88,
    chapterId: "ch4",
    topicId: "ch4-lewis",
    dif: "Moderate",
    ref: "8.12",
    questionEn: "Which of the following has a Lewis structure MOST like that of CO₃²⁻?",
    options: ["CO₂", "SO₃²⁻", "NO₃⁻", "O₃", "NO₂"],
    correctIndex: 2,
    whyRightEn: "CO₃²⁻ has 4 + 3(6) + 2 = 24 valence e⁻ and 4 atoms (central atom + 3 O, 3 resonance forms, trigonal planar). NO₃⁻ is ISOELECTRONIC: 5 + 3(6) + 1 = 24 valence e⁻ and 4 atoms (exact same Lewis structure & 3 resonance forms)!",
    whyRightAr: "أيون الكربونات CO₃²⁻ وأيون النترات NO₃⁻ الاتنين 4 ذرات و24 إلكترون تكافؤ (متساويين إلكترونياً) فليهم نفس تركيب لويس والـ 3 صور رنين بالظبط!",
    whyWrong: [
      "CO₂ has only 3 atoms and 16 valence e⁻ (linear). (3 ذرات و16 إلكترون)",
      "SO₃²⁻ has 26 valence e⁻ (adds a lone pair on S → trigonal pyramidal, NOT planar!). (SO₃²⁻ فيه 26 إلكترون وزوج حر على الكبريت!)",
      null,
      "O₃ has only 3 atoms and 18 e⁻ (bent). (3 ذرات و18 إلكترون)",
      "NO₂ has 3 atoms and 17 e⁻ (odd electron). (3 ذرات و17 إلكترون)"
    ]
  },
  {
    id: "z8-89",
    zNum: 89,
    chapterId: "ch4",
    topicId: "ch4-lewis",
    dif: "Easy",
    ref: "8.12",
    questionEn: "Which of the following is NOT a valid resonance structure for the azide ion, N₃⁻ (16 valence e⁻)?",
    options: [
      "[:N̈=N̈−N̈:]⁻ (2 LPs on left N, 1 LP on middle N, 3 LPs on right N → 18 valence e⁻!)",
      "[:N≡N−N̈:]⁻ (1 LP on left N, 0 on middle N, 3 LPs on right N → 16 e⁻)",
      "[:N̈−N≡N:]⁻ (3 LPs on left N, 0 on middle N, 1 LP on right N → 16 e⁻)",
      "[:N̈=N=N̈:]⁻ (2 LPs on each outer N, 0 on middle N → 16 e⁻)",
      "all are correct"
    ],
    correctIndex: 0,
    whyRightEn: "N₃⁻ has 3(5) + 1 = 16 valence electrons! Structure A shows 3 bonds (6 e⁻) + 6 lone pairs (12 e⁻) = 18 electrons — WRONG electron count (2 extra electrons)!",
    whyRightAr: "أيون N₃⁻ فيه 3(5) + 1 = 16 إلكترون تكافؤ فقط! لكن التركيب A راسم 3 روابط (6) + 6 أزواج حرة (12) = 18 إلكترون (زيادة إلكترونين!) ← غير صالح!",
    whyWrong: [
      null,
      "Valid: 4 bonds (8 e⁻) + 4 LPs (8 e⁻) = 16 e⁻, all octets complete. (صالح)",
      "Valid: mirror image of B, 16 e⁻, all octets complete. (صالح)",
      "Valid (and best!): 4 bonds (8 e⁻) + 4 LPs (8 e⁻) = 16 e⁻, minimal formal charges (−1, +1, −1). (صالح والأفضل)",
      "Structure A has 18 electrons instead of 16. (A غلط)"
    ]
  },
  {
    id: "z8-90",
    zNum: 90,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "How many of the following molecules possess dipole moments (are POLAR)?\nBH₃,  CH₄,  PCl₅,  H₂O,  HF,  H₂",
    options: ["1", "2", "3", "4", "5"],
    correctIndex: 1,
    whyRightEn: "ONLY TWO are polar: H₂O (bent AX₂E₂) and HF (linear diatomic with ΔEN = 1.9). The other four (BH₃ trigonal planar, CH₄ tetrahedral, PCl₅ trigonal bipyramidal, H₂ nonpolar ΔEN=0) are all nonpolar!",
    whyRightAr: "اتنين بس هم اللي قطبيين: H₂O (منحني) وHF (ثنائي ذرة بفرق سالبية 1.9). الأربعة الباقيين (BH₃ وCH₄ وPCl₅ وH₂) كلهم غير قطبيين ← 2 (B).",
    whyWrong: [
      "Missed either H₂O or HF. (نسي واحد منهم)",
      null,
      "BH₃, CH₄, PCl₅, and H₂ all have zero net dipole moment. (الباقيين غير قطبيين)",
      "Only 2 are polar, not 4. (اتنين بس)",
      "Only 2 are polar, not 5. (اتنين بس)"
    ]
  },
  {
    id: "z8-91",
    zNum: 91,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Which of the following molecules has a dipole moment (is POLAR)?",
    options: ["CH₄", "CCl₄", "CO₂", "SO₂", "none of these"],
    correctIndex: 3,
    whyRightEn: "SO₂ (18 e⁻) has 2 bonding domains + 1 lone pair on S (AX₂E) → BENT molecular geometry (< 120°), so the two S−O bond dipoles do NOT cancel → POLAR!",
    whyRightAr: "SO₂ عنده زوج حر على الكبريت فشكله منحنٍ (Bent) والعزمين مبيغوش بعض ← قطبي (Polar).",
    whyWrong: [
      "CH₄ is symmetrical tetrahedral → nonpolar. (متماثل غير قطبي)",
      "CCl₄ is symmetrical tetrahedral → nonpolar. (متماثل غير قطبي)",
      "CO₂ is symmetrical linear → nonpolar. (خطي متماثل غير قطبي)",
      null,
      "SO₂ is bent and polar. (SO₂ قطبي)"
    ]
  },
  {
    id: "z8-92",
    zNum: 92,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Select the molecule from the following that has a dipole moment (is POLAR):",
    options: ["CO₂", "SeO₃", "XeF₄", "SF₄", "BeCl₂"],
    correctIndex: 3,
    whyRightEn: "SF₄ (34 e⁻) is AX₄E (4 bonding pairs + 1 equatorial lone pair) → asymmetric SEE-SAW geometry → POLAR!",
    whyRightAr: "SF₄ صيغته AX₄E وشكله أرجوحة (See-saw) بسبب الزوج الحر فغير متماثل ← قطبي (Polar).",
    whyWrong: [
      "CO₂ is linear symmetric (AX₂) → nonpolar. (خطي غير قطبي)",
      "SeO₃ (24 e⁻) is trigonal planar symmetric (AX₃) → nonpolar. (مثلث مستوي غير قطبي)",
      "XeF₄ (36 e⁻) is square planar symmetric (AX₄E₂) → nonpolar! (مربع مستوي متماثل غير قطبي)",
      null,
      "BeCl₂ is linear symmetric (AX₂) → nonpolar. (خطي غير قطبي)"
    ]
  },
  {
    id: "z8-93",
    zNum: 93,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Which of the following molecules (or ions) has a dipole moment (is POLAR)?",
    options: ["CO₂", "CO₃²⁻", "NH₄⁺", "PF₃", "two of them"],
    correctIndex: 3,
    whyRightEn: "PF₃ (26 e⁻) is AX₃E (3 bonding pairs + 1 lone pair on P) → TRIGONAL PYRAMIDAL (like NH₃) → bond dipoles do not cancel → POLAR!",
    whyRightAr: "PF₃ عليه زوج حر على الفوسفور فشكله هرم ثلاثي القاعدة (زي NH₃) ← قطبي (Polar).",
    whyWrong: [
      "CO₂ is linear symmetric → nonpolar. (غير قطبي)",
      "CO₃²⁻ is trigonal planar symmetric → zero dipole moment. (متماثل غير قطبي)",
      "NH₄⁺ is tetrahedral symmetric → zero dipole moment. (متماثل غير قطبي)",
      null,
      "ONLY PF₃ has a net dipole moment. (PF₃ بس)"
    ]
  },
  {
    id: "z8-94",
    zNum: 94,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Which of the following molecules has a dipole moment (is POLAR)?",
    options: ["BH₃", "SiF₄", "PF₃", "O₂", "none of these"],
    correctIndex: 2,
    whyRightEn: "PF₃ is AX₃E (trigonal pyramidal with 1 lone pair on P) → asymmetric and POLAR.",
    whyRightAr: "PF₃ هرم ثلاثي القاعدة (عنده زوج حر على P) ← قطبي.",
    whyWrong: [
      "BH₃ is trigonal planar symmetric → nonpolar. (مثلث مستوي غير قطبي)",
      "SiF₄ is tetrahedral symmetric → nonpolar. (رباعي أوجه متماثل غير قطبي)",
      null,
      "O₂ is homonuclear diatomic (ΔEN = 0) → nonpolar. (ذرتين متطابقتين غير قطبي)",
      "PF₃ is clearly polar. (PF₃ قطبي)"
    ]
  },
  {
    id: "z8-95",
    zNum: 95,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Choose the statement that BEST describes the PbCl₄ molecule in the gas phase:",
    options: [
      "The bond angles are all about 109°.",
      "The molecule is polar.",
      "The molecule has a dipole moment.",
      "The bonds are nonpolar.",
      "More than one of the above."
    ],
    correctIndex: 0,
    whyRightEn: "Pb is Group 4A (4 valence e⁻), so PbCl₄ is AX₄ (4 bonding pairs, 0 lone pairs) → regular TETRAHEDRAL with bond angles of 109.5° (~109°). Because it is symmetric, it is nonpolar even though each Pb−Cl bond is polar!",
    whyRightAr: "الرصاص في المجموعة 4A، فـ PbCl₄ صيغته AX₄ (رباعي الأوجه منتظم زي CCl₄) وزواياه 109.5° (~109°) وغير قطبي رغم إن روابطه قطبية ← A.",
    whyWrong: [
      null,
      "Symmetrical tetrahedral AX₄ is NONPOLAR (zero dipole). (غير قطبي)",
      "Nonpolar ⇒ zero dipole moment. (عزم قطبي = 0)",
      "Pb (1.9) and Cl (3.0) differ in EN (ΔEN = 1.1) → each individual Pb−Cl bond IS polar! (الروابط نفسها قطبية بس بتلغي بعضها)",
      "Only A is true. (A فقط صح)"
    ]
  },
  {
    id: "z8-96",
    zNum: 96,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Which of the following has a ZERO dipole moment (is nonpolar)?",
    options: ["NH₃", "NO₂", "PF₅", "SO₂", "HCN"],
    correctIndex: 2,
    whyRightEn: "PF₅ is AX₅ (5 identical P−F bonds, 0 lone pairs) → symmetrical TRIGONAL BIPYRAMIDAL → all bond dipoles cancel (zero dipole moment)!",
    whyRightAr: "PF₅ صيغته AX₅ (هرم ثلاثي مزدوج متماثل بدون أزواج حرة) فكل العزوم بتلغي بعضها ← عزم قطبي = 0.",
    whyWrong: [
      "NH₃ is trigonal pyramidal (AX₃E) → polar. (قطبي)",
      "NO₂ is bent (1 unpaired e⁻ on N) → polar. (منحني قطبي)",
      null,
      "SO₂ is bent (AX₂E) → polar. (منحني قطبي)",
      "HCN is linear, but H and N are DIFFERENT atoms (asymmetric) → strongly polar! (خطي غير متماثل فقطبي!)"
    ]
  },
  {
    id: "z8-97",
    zNum: 97,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Easy",
    ref: "8.13",
    questionEn: "Which of the following types of molecules ALWAYS has a dipole moment (assuming polar bonds)?",
    options: [
      "Linear molecules with two identical bonds.",
      "Tetrahedral molecules (four identical bonds equally spaced).",
      "Trigonal pyramid molecules (three identical bonds).",
      "Trigonal planar molecules (three identical bonds equally spaced).",
      "None has a dipole moment."
    ],
    correctIndex: 2,
    whyRightEn: "A trigonal pyramidal molecule (AX₃E, like NH₃, PCl₃, PF₃) has a lone pair at the apex pushing all three identical bonds downward to one side, so the bond dipoles can NEVER cancel!",
    whyRightAr: "الهرم ثلاثي القاعدة (AX₃E زي NH₃ وPF₃) فيه زوج حر بيزق التلات روابط لتحت في ناحية واحدة، فمستحيل العزوم تلغي بعضها ← دايماً قطبي!",
    whyWrong: [
      "Linear with two identical bonds (like CO₂, BeCl₂) cancels symmetrically → nonpolar! (متماثل غير قطبي)",
      "Tetrahedral with four identical bonds (like CH₄, CCl₄) cancels symmetrically → nonpolar! (متماثل غير قطبي)",
      null,
      "Trigonal planar with three identical bonds (like BF₃, SO₃) cancels symmetrically → nonpolar! (متماثل غير قطبي)",
      "Trigonal pyramidal (C) always has a net dipole moment. (C دايماً قطبي)"
    ]
  },
  {
    id: "z8-98",
    zNum: 98,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    context: "Lewis structures shown:  H−F: (3 LPs on F),   NH₃ (3 N−H bonds + 1 LP on N),   :O=C=O: (2 LPs on each O)\nStatements:\nI. The electrons in each molecule tend to orient themselves around the most electronegative element.\nII. Each molecular drawing follows the localized electron model.\nIII. Both HF and CO₂ are linear molecules and therefore polar.\nIV. The bond angles of NH₃ are slightly less than 109.5° because the lone pair compresses the angles between the bonding pairs.",
    questionEn: "Which of the above statements are TRUE?",
    options: ["I, III, IV", "I, II, IV", "I, II, III", "II, IV", "All of the above statements are correct."],
    correctIndex: 1,
    whyRightEn: "I, II, and IV are all TRUE. Statement III is FALSE because while CO₂ IS linear, its symmetry makes it NONPOLAR (only HF is polar)! → I, II, IV (B).",
    whyRightAr: "العبارات I وII وIV كلهم صح؛ أما III غلط لأن CO₂ خطي متماثل فهو غير قطبي مش قطبي! ← اختيار B.",
    whyWrong: [
      "Includes false statement III (CO₂ is nonpolar!). (فيها III الغلط)",
      null,
      "Includes false statement III and misses IV. (فيها III الغلط)",
      "Misses true statement I. (نسي I)",
      "Statement III is false. (III غلط)"
    ]
  },
  {
    id: "z8-99",
    zNum: 99,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Easy",
    ref: "8.13",
    context: "If a compound has a number of individual bond dipoles, then:\nI. It is polar overall.\nII. There is an electronegativity difference between the bonded atoms.\nIII. It is ionic.\nIV. It doesn't have resonance.",
    questionEn: "Which statement(s) MUST be true?",
    options: ["II only", "II, IV", "I, II, IV", "I, III", "All of the above statements are correct."],
    correctIndex: 0,
    whyRightEn: "ONLY II MUST be true! Individual bond dipoles exist specifically because ΔEN ≠ 0. (I is false: dipoles can cancel as in CO₂/CCl₄; III is false: covalent molecules have bond dipoles; IV is false: CO₃²⁻/NO₃⁻ have both bond dipoles AND resonance!)",
    whyRightAr: "فقط II صحيحة بالضرورة (وجود عزم قطبي للروابط يعني فيه فرق في السالبية ΔEN ≠ 0)! أما I غلط (ممكن العزوم تلغي بعضها زي CO₂)، وIII غلط (التساهمي فيه روابط قطبية)، وIV غلط (ممكن يكون فيه رنين زي NO₃⁻) ← A.",
    whyWrong: [
      null,
      "IV is false: SO₂ and NO₃⁻ have bond dipoles AND resonance! (IV غلط)",
      "Both I and IV are false! (I وIV غلط)",
      "Both I and III are false! (I وIII غلط)",
      "I, III, and IV are all false! (التلاتة غلط)"
    ]
  },
  {
    id: "z8-100",
    zNum: 100,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Of the following, which molecule has the LARGEST bond angle?",
    options: ["O₃", "OF₂", "HCN", "H₂O", "More than one of the above have equally large bond angles."],
    correctIndex: 2,
    whyRightEn: "HCN (H−C≡N:) has 2 electron domains around C (AX₂, linear) → bond angle = 180° (the largest possible!).",
    whyRightAr: "HCN خطي (AX₂) فزاويته 180° (أكبر زاوية ممكنة على الإطلاق!).",
    whyWrong: [
      "O₃ is AX₂E (bent) → bond angle ≈ 117° (< 120°). (حوالي 117°)",
      "OF₂ is AX₂E₂ (bent) → bond angle ≈ 103° (< 109.5°). (حوالي 103°)",
      null,
      "H₂O is AX₂E₂ (bent) → bond angle ≈ 104.5° (< 109.5°). (حوالي 104.5°)",
      "Only HCN is linear (180°). (HCN بس اللي 180°)"
    ]
  },
  {
    id: "z8-101",
    zNum: 101,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Easy",
    ref: "8.13",
    questionEn: "According to the VSEPR model, the arrangement of ELECTRON PAIRS around NH₃ and CH₄ is:",
    options: [
      "different, because in each case there are a different number of atoms around the central atom",
      "different, because in each case there are a different number of electron pairs around the central atom",
      "the same, because both nitrogen and carbon are in the second period",
      "the same, because in each case there are the same number of electron pairs around the central atom",
      "different or the same, depending on the conditions leading to maximum repulsion"
    ],
    correctIndex: 3,
    whyRightEn: "Notice the wording: 'arrangement of ELECTRON PAIRS' (electron-domain geometry, NOT molecular shape!). Both NH₃ (3 BP + 1 LP = 4) and CH₄ (4 BP + 0 LP = 4) have FOUR electron pairs around the central atom → SAME tetrahedral electron-pair arrangement!",
    whyRightAr: "ركز في الصياغة: السؤال عن ترتيب أزواج الإلكترونات (الهندسة الإلكترونية) مش الشكل الجزيئي! الاتنين NH₃ (3+1=4) وCH₄ (4+0=4) عندهم نفس عدد الأزواج الإلكترونية (4) ← نفس الترتيب رباعي الأوجه (D).",
    whyWrong: [
      "Different numbers of atoms make their MOLECULAR SHAPES different (pyramidal vs tetrahedral), NOT their electron-pair arrangement! (ده بيغيّر الشكل الجزيئي مش الهندسة الإلكترونية)",
      "False: both have 4 total electron pairs around the central atom. (الاتنين عندهم 4 أزواج)",
      "Being in Period 2 does not guarantee the same VSEPR geometry (e.g., CO₂ is linear while CH₄ is tetrahedral!). (الدورة التانية مش السبب)",
      null,
      "The tetrahedral electron arrangement for 4 domains is fixed by VSEPR. (الترتيب ثابت وهو رباعي الأوجه)"
    ]
  },
  {
    id: "z8-102",
    zNum: 102,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "The Cl−Kr−Cl bond angle in KrCl₄ is closest to:",
    options: ["90°", "109°", "120°", "150°", "360°"],
    correctIndex: 0,
    whyRightEn: "KrCl₄ (8 + 4×7 = 36 e⁻) has 4 bonding pairs + 2 lone pairs on Kr (AX₄E₂, octahedral electron geometry, square planar molecular shape) → adjacent Cl−Kr−Cl angles are 90°!",
    whyRightAr: "KrCl₄ (36 إلكترون، AX₄E₂ زي XeF₄) شكله مربع مستوي (Square planar)، فالزوايا بين الروابط المتجاورة 90°.",
    whyWrong: [
      null,
      "109° ignores the 2 lone pairs on Kr (would be tetrahedral AX₄). (نسي الزوجين الحرين على Kr)",
      "120° is trigonal planar (AX₃). (ده للمثلث المستوي)",
      "150° is not a standard VSEPR angle. (زاوية غير قياسية)",
      "360° is a full circle, not a bond angle. (غلط)"
    ]
  },
  {
    id: "z8-103",
    zNum: 103,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "How many of the following molecules — SF₂, SF₄, SF₆, SiO₂ (molecular gas, like CO₂) — are POLAR?",
    options: ["0", "1", "2", "3", "4"],
    correctIndex: 2,
    whyRightEn: "TWO are polar: SF₂ (AX₂E₂, bent like H₂O → polar) and SF₄ (AX₄E, see-saw → polar). The other two are nonpolar: SF₆ (AX₆, octahedral symmetric) and molecular SiO₂ (O=Si=O, linear symmetric) → 2 (C).",
    whyRightAr: "اتنين بس هم اللي قطبيين: SF₂ (منحني زي الماء) وSF₄ (أرجوحة See-saw). أما SF₆ (ثماني أوجه متماثل) وSiO₂ (خطي متماثل زي CO₂) فغير قطبيين ← 2.",
    whyWrong: [
      "SF₂ and SF₄ are both clearly polar. (فيه اتنين قطبيين)",
      "Missed either SF₂ or SF₄. (نسي واحد منهم)",
      null,
      "Both SF₆ and linear SiO₂ are symmetric and nonpolar. (اتنين بس مش 3)",
      "SF₆ and SiO₂ are nonpolar. (اتنين بس مش 4)"
    ]
  },
  {
    id: "z8-104",
    zNum: 104,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Which of the following molecules is NON-POLAR overall?",
    options: ["SF₄", "SF₂", "CCl₄", "H₂S", "OCl₂"],
    correctIndex: 2,
    whyRightEn: "CCl₄ (AX₄, tetrahedral with 4 identical C−Cl bonds and 0 lone pairs) is completely symmetric → dipoles cancel → NONPOLAR!",
    whyRightAr: "CCl₄ رباعي الأوجه منتظم ومتماثل بدون أزواج حرة ← العزوم بتلغي بعضها ← غير قطبي.",
    whyWrong: [
      "SF₄ (AX₄E, see-saw) is polar. (قطبي)",
      "SF₂ (AX₂E₂, bent) is polar. (منحني قطبي)",
      null,
      "H₂S (AX₂E₂, bent like H₂O) is polar. (منحني قطبي)",
      "OCl₂ (AX₂E₂, bent like H₂O) is polar. (منحني قطبي)"
    ]
  },
  {
    id: "z8-105",
    zNum: 105,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Which of the following is the correct order for molecules from MOST to LEAST polar?",
    options: [
      "CH₄ > CF₂Cl₂ > CF₂H₂ > CCl₄ > CCl₂H₂",
      "CH₄ > CF₂H₂ > CF₂Cl₂ > CCl₄ > CCl₂H₂",
      "CF₂Cl₂ > CF₂H₂ > CCl₂H₂ > CH₄ = CCl₄",
      "CF₂H₂ > CCl₂H₂ > CF₂Cl₂ > CH₄ = CCl₄",
      "CF₂Cl₂ > CF₂H₂ > CCl₄ > CCl₂H₂ > CH₄"
    ],
    correctIndex: 3,
    whyRightEn: "Both CH₄ and CCl₄ are symmetric tetrahedral → NONPOLAR (dipole = 0, so CH₄ = CCl₄ at the bottom!). Among the 3 polar ones: CF₂H₂ has the biggest pull difference (F = 4.0 vs H = 2.1, Δ = 1.9); CCl₂H₂ has Cl = 3.0 vs H = 2.1 (Δ = 0.9); CF₂Cl₂ has F = 4.0 partially opposed by Cl = 3.0 (difference ~1.0, experimental μ: CF₂H₂ 1.97 D > CCl₂H₂ 1.60 D > CF₂Cl₂ 0.51 D) → D!",
    whyRightAr: "أول حاجة CH₄ وCCl₄ الاتنين متماثلين غير قطبيين (= 0 في الآخر!). وفي التلاتة القطبيين: CF₂H₂ أعلى قطبية (F ضد H)، بعده CCl₂H₂ (Cl ضد H)، بعده CF₂Cl₂ (عزوم F وCl بتعاكس بعض جزئياً فتقلل المحصلة!) ← اختيار D.",
    whyWrong: [
      "CH₄ and CCl₄ are nonpolar (0 D), so CH₄ cannot be the MOST polar! (CH₄ غير قطبي!)",
      "CH₄ is nonpolar (0 D)! (CH₄ غير قطبي!)",
      "In CF₂Cl₂, the polar C−Cl bonds pull AGAINST the C−F bonds (partial cancellation, μ = 0.51 D), making it LESS polar than CF₂H₂ and CCl₂H₂! (في CF₂Cl₂ الكلور بيعاكس الفلور فبيقلل القطبية!)",
      null,
      "CCl₄ is nonpolar (0 D), cannot be more polar than polar CCl₂H₂! (CCl₄ غير قطبي!)"
    ]
  },
  {
    id: "z8-106",
    zNum: 106,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Which of the following molecules has a NONLINEAR structure?",
    options: ["XeF₂", "BeCl₂", "O₃", "CO₂", "N₂O (central atom is N)"],
    correctIndex: 2,
    whyRightEn: "Ozone (O₃, 18 e⁻) has 2 bonding domains + 1 lone pair on the central O (AX₂E) → BENT (nonlinear, ~117°)! All other four are linear (180°).",
    whyRightAr: "الأوزون O₃ صيغته AX₂E (زوج حر على الأكسجين الوسطي) فشكله منحنٍ غير خطي (Bent)، بينما الأربعة الباقيين كلهم خطيين!",
    whyWrong: [
      "XeF₂ (22 e⁻, AX₂E₃) is LINEAR (180°). (خطي)",
      "BeCl₂ (16 e⁻, AX₂) is LINEAR (180°). (خطي)",
      null,
      "CO₂ (16 e⁻, AX₂) is LINEAR (180°). (خطي)",
      "N₂O (16 e⁻, :N≡N−O:, AX₂, isoelectronic with CO₂) is LINEAR (180°). (خطي زي CO₂)"
    ]
  },
  {
    id: "z8-107",
    zNum: 107,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Which of the following molecules/ions are NONLINEAR?\nNO₂⁻,  C₂H₂,  N₃⁻,  HCN,  CO₂,  H₂O₂",
    options: ["C₂H₂, HCN", "CO₂, N₃⁻", "NO₂⁻, H₂O₂", "N₃⁻, NO₂⁻", "all are linear"],
    correctIndex: 2,
    whyRightEn: "NO₂⁻ (18 e⁻, AX₂E → bent) and H₂O₂ (H−O−O−H, 2 lone pairs on each O → bent around both O atoms) are NONLINEAR. Meanwhile C₂H₂, N₃⁻ (16 e⁻), HCN, and CO₂ (16 e⁻) are all strictly linear!",
    whyRightAr: "NO₂⁻ (منحني زي O₃) وH₂O₂ (كل أكسجين عليه زوجين حرين فالجزيء منحنٍ) هم الاتنين غير الخطيين؛ أما C₂H₂ وN₃⁻ وHCN وCO₂ كلهم خطيين ← C.",
    whyWrong: [
      "Both C₂H₂ (H−C≡C−H) and HCN (H−C≡N:) are strictly LINEAR! (الاتنين خطيين)",
      "Both CO₂ and N₃⁻ (16 e⁻, AX₂) are strictly LINEAR! (الاتنين خطيين)",
      null,
      "N₃⁻ (azide, 16 e⁻, isoelectronic with CO₂) is LINEAR, not nonlinear! (N₃⁻ خطي زي CO₂)",
      "NO₂⁻ and H₂O₂ are definitely nonlinear! (الاتنين غير خطيين)"
    ]
  },
  {
    id: "z8-108",
    zNum: 108,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "How many of the following molecules are LINEAR?\nNH₃,   OF₂,   HCN,   CO₂,   NO₂",
    options: ["0", "1", "2", "3", "4"],
    correctIndex: 2,
    whyRightEn: "ONLY TWO are linear: HCN (AX₂) and CO₂ (AX₂). NH₃ is trigonal pyramidal (AX₃E), OF₂ is bent (AX₂E₂), and NO₂ is bent (odd electron on N, ~134°) → 2 (C).",
    whyRightAr: "اتنين بس هم الخطيين: HCN وCO₂. أما NH₃ (هرم ثلاثي)، OF₂ (منحني)، وNO₂ (منحني بسبب الإلكترون المفرد على N) فمش خطيين ← 2.",
    whyWrong: [
      "HCN and CO₂ are both linear. (فيه اتنين خطيين)",
      "Missed either HCN or CO₂. (نسي واحد منهم)",
      null,
      "NO₂ is BENT (~134°), NOT linear (it has 17 e⁻, 1 unpaired e⁻ on N)! (فخ: NO₂ منحني مش خطي!)",
      "Only 2 are linear. (اتنين بس)"
    ]
  },
  {
    id: "z8-109",
    zNum: 109,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "The molecular structure of SOCl₂ (thionyl chloride, S central) is:",
    options: ["pyramidal", "none of these", "octahedral", "trigonal planar", "bent"],
    correctIndex: 0,
    whyRightEn: "SOCl₂ has 6(S) + 6(O) + 2(7)(Cl) = 26 valence e⁻ → S is bonded to 3 atoms (O, Cl, Cl) plus 1 lone pair on S = 4 domains (AX₃E) → TRIGONAL PYRAMIDAL!",
    whyRightAr: "SOCl₂ فيه 26 إلكترون تكافؤ: الكبريت في النص مرتبط بـ 3 ذرات + زوج حر واحد = 4 مجالات (AX₃E زي NH₃) ← هرم ثلاثي القاعدة (pyramidal)!",
    whyWrong: [
      null,
      "Trigonal pyramidal (A) is the exact VSEPR shape. (A هي الصح)",
      "Octahedral requires 6 domains, not 4. (محتاج 6 مجالات)",
      "Trigonal planar ignores the lone pair on sulfur! (نسي الزوج الحر على الكبريت!)",
      "Bent has only 2 bonded atoms, whereas S is bonded to 3 atoms (O, Cl, Cl). (الكبريت مرتبط بـ 3 ذرات مش 2)"
    ]
  },
  {
    id: "z8-110",
    zNum: 110,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "The molecular structure of OF₂ is:",
    options: ["pyramidal", "none of these", "octahedral", "trigonal planar", "bent"],
    correctIndex: 4,
    whyRightEn: "OF₂ (6 + 14 = 20 e⁻) has 2 bonding pairs + 2 lone pairs on central O (AX₂E₂, just like H₂O) → BENT (~103°)!",
    whyRightAr: "OF₂ صيغته AX₂E₂ (زي H₂O بالظبط: رابطتين + زوجين حرين على الأكسجين) ← منحنٍ (bent).",
    whyWrong: [
      "Pyramidal requires 3 bonded atoms (AX₃E). (محتاج 3 ذرات طرفية)",
      "Bent (E) is right there! (موجودة في E)",
      "Octahedral requires 6 domains. (غلط)",
      "Trigonal planar requires 3 bonded atoms and 0 LPs. (غلط)",
      null
    ]
  },
  {
    id: "z8-111",
    zNum: 111,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "The molecular structure of NCl₃ is:",
    options: ["pyramidal", "none of these", "octahedral", "trigonal planar", "bent"],
    correctIndex: 0,
    whyRightEn: "NCl₃ (5 + 21 = 26 e⁻) has 3 bonding pairs + 1 lone pair on N (AX₃E, just like NH₃) → TRIGONAL PYRAMIDAL!",
    whyRightAr: "NCl₃ زي NH₃ بالظبط (AX₃E: 3 روابط + زوج حر على النيتروجين) ← هرم ثلاثي القاعدة (pyramidal).",
    whyWrong: [
      null,
      "Pyramidal (A) is exact. (A صح)",
      "Octahedral requires 6 domains. (غلط)",
      "Trigonal planar ignores the lone pair on N! (نسي الزوج الحر على N)",
      "Bent has only 2 bonded atoms. (غلط)"
    ]
  },
  {
    id: "z8-112",
    zNum: 112,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "The molecular structure of BeF₃⁻ is:",
    options: ["pyramidal", "none of these", "octahedral", "trigonal planar", "bent"],
    correctIndex: 3,
    whyRightEn: "BeF₃⁻ has 2(Be) + 3(7)(F) + 1(charge) = 24 valence e⁻ (isoelectronic with BF₃!). Central Be has 3 bonding pairs + 0 lone pairs (AX₃) → TRIGONAL PLANAR (120°)!",
    whyRightAr: "BeF₃⁻ فيه 2 + 21 + 1 = 24 إلكترون (زي BF₃ بالظبط!): البريليوم عليه 3 روابط بدون أزواج حرة (AX₃) ← مثلث مستوي (trigonal planar).",
    whyWrong: [
      "Pyramidal requires a lone pair on the central atom (26 e⁻, not 24 e⁻). (مفيش زوج حر على البريليوم)",
      "Trigonal planar (D) is exact. (D صح)",
      "Octahedral requires 6 domains. (غلط)",
      null,
      "Bent has only 2 bonded atoms. (غلط)"
    ]
  },
  {
    id: "z8-113",
    zNum: 113,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "The molecular structure of BrF₆⁺ is:",
    options: ["pyramidal", "none of these", "octahedral", "trigonal planar", "bent"],
    correctIndex: 2,
    whyRightEn: "BrF₆⁺ has 7(Br) + 6(7)(F) − 1(charge) = 48 valence e⁻ (isoelectronic with SF₆!). Six Br−F bonds + 6 F octets use all 48 e⁻ → 6 BP + 0 LP (AX₆) → OCTAHEDRAL!",
    whyRightAr: "BrF₆⁺ فيه 7 + 42 − 1 = 48 إلكترون (زي SF₆ بالظبط!): 6 روابط بدون أزواج حرة على البروم (AX₆) ← ثماني الأوجه (octahedral).",
    whyWrong: [
      "Pyramidal has only 3 bonded atoms. (غلط)",
      "Octahedral (C) is exact. (C صح)",
      null,
      "Trigonal planar has 3 bonded atoms. (غلط)",
      "Bent has 2 bonded atoms. (غلط)"
    ]
  },
  {
    id: "z8-114",
    zNum: 114,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "The molecular structure of AsCl₅ is:",
    options: ["trigonal bipyramidal", "square pyramidal", "distorted tetrahedral", "octahedral", "none of these"],
    correctIndex: 0,
    whyRightEn: "As (Group 5A) + 5 Cl = 5 + 35 = 40 valence e⁻ → 5 bonding pairs + 0 lone pairs (AX₅, like PCl₅) → TRIGONAL BIPYRAMIDAL!",
    whyRightAr: "AsCl₅ زي PCl₅ بالظبط (40 إلكترون، AX₅ بدون أزواج حرة) ← هرم ثلاثي مزدوج (trigonal bipyramidal).",
    whyWrong: [
      null,
      "Square pyramidal is AX₅E (6 domains, like BrF₅, 42 e⁻), not AX₅! (ده لو فيه زوج حر على المركزية)",
      "Distorted tetrahedral (see-saw) is AX₄E (4 bonded atoms, like SF₄). (ده لـ 4 ذرات + زوج حر)",
      "Octahedral requires 6 bonded atoms (AX₆). (محتاج 6 ذرات)",
      "Trigonal bipyramidal (A) is exact. (A صح)"
    ]
  },
  {
    id: "z8-115",
    zNum: 115,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "The molecular structure of XeF₅⁺ is:",
    options: ["trigonal bipyramidal", "square pyramidal", "distorted tetrahedral", "octahedral", "none of these"],
    correctIndex: 1,
    whyRightEn: "XeF₅⁺ has 8(Xe) + 5(7)(F) − 1(charge) = 42 valence e⁻ (isoelectronic with IF₅/BrF₅!). Five bonds + 5 F octets use 40 e⁻, leaving 2 e⁻ = 1 lone pair on Xe → 5 BP + 1 LP = 6 domains (AX₅E) → SQUARE PYRAMIDAL!",
    whyRightAr: "XeF₅⁺ فيه 8 + 35 − 1 = 42 إلكترون (زي IF₅): 5 روابط + زوج حر واحد على الزينون = 6 مجالات (AX₅E) ← هرم رباعي القاعدة (square pyramidal).",
    whyWrong: [
      "Trigonal bipyramidal is AX₅ (0 LPs, 40 e⁻) — forgot the lone pair on Xe! (نسي الزوج الحر على الزينون!)",
      null,
      "Distorted tetrahedral (see-saw) has only 4 bonded atoms. (محتاج 4 ذرات بس)",
      "Octahedral is the ELECTRON geometry of XeF₅⁺, NOT its molecular structure! (دي الهندسة الإلكترونية مش الشكل الجزيئي!)",
      "Square pyramidal (B) is exact. (B صح)"
    ]
  },
  {
    id: "z8-116",
    zNum: 116,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "What type of molecular structure does the XeOF₂ molecule have?",
    options: ["pyramidal", "tetrahedral", "T-shaped", "trigonal planar", "octahedral"],
    correctIndex: 2,
    whyRightEn: "XeOF₂ has 8(Xe) + 6(O) + 2(7)(F) = 28 valence e⁻ (isoelectronic with ClF₃!). Central Xe is bonded to 3 atoms (O, F, F) and holds 2 lone pairs → 3 BP + 2 LP = 5 domains (AX₃E₂) → T-SHAPED!",
    whyRightAr: "XeOF₂ فيه 8 + 6 + 14 = 28 إلكترون (زي ClF₃ بالظبط!): الزينون مرتبط بـ 3 ذرات وعليه زوجين حرين = 5 مجالات (AX₃E₂) ← شكل حرف T (T-shaped)!",
    whyWrong: [
      "Pyramidal is AX₃E (only 1 lone pair, 26 e⁻). (ده لو زوج حر واحد بس)",
      "Tetrahedral has 4 bonded atoms and 0 LPs. (غلط)",
      null,
      "Trigonal planar is AX₃ (0 LPs, 24 e⁻). (نسي الزوجين الحرين)",
      "Octahedral has 6 bonded atoms. (غلط)"
    ]
  },
  {
    id: "z8-117",
    zNum: 117,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "The bond angles about the carbon atom in the formaldehyde molecule, H₂C=O, are about:",
    options: ["120°", "60°", "109°", "180°", "90°"],
    correctIndex: 0,
    whyRightEn: "Carbon in H₂C=O has 3 electron domains (2 single C−H + 1 double C=O, 0 lone pairs → AX₃, trigonal planar) ⇒ bond angles ≈ 120°!",
    whyRightAr: "ذرة الكربون في H₂C=O حولها 3 مجالات إلكترونية بدون أزواج حرة (AX₃، مثلث مستوي) ← الزوايا ~120°.",
    whyWrong: [
      null,
      "60° occurs only in strained 3-membered rings like cyclopropane. (غلط)",
      "109° is tetrahedral (4 domains), mistaking the C=O double bond for 2 domains! (فخ: حسب الرابطة الثنائية مجالين!)",
      "180° is linear (2 domains). (خطي)",
      "90° is octahedral/square planar. (غلط)"
    ]
  },
  {
    id: "z8-118",
    zNum: 118,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Which of the following species has a TRIGONAL BIPYRAMID molecular structure?",
    options: ["NH₃", "IF₅", "I₃⁻", "PCl₅", "none of these"],
    correctIndex: 3,
    whyRightEn: "PCl₅ (40 e⁻) is AX₅ (5 bonding pairs, 0 lone pairs) → trigonal bipyramidal molecular structure!",
    whyRightAr: "PCl₅ صيغته AX₅ (5 روابط بدون أزواج حرة) ← هرم ثلاثي مزدوج (trigonal bipyramid).",
    whyWrong: [
      "NH₃ is AX₃E → trigonal pyramidal. (هرم ثلاثي القاعدة)",
      "IF₅ is AX₅E → square pyramidal. (هرم رباعي القاعدة)",
      "I₃⁻ is AX₂E₃ → trigonal bipyramidal ELECTRON arrangement, but LINEAR molecular structure! (شكله الجزيئي خطي!)",
      null,
      "PCl₅ (D) is the textbook example of trigonal bipyramidal! (D صح)"
    ]
  },
  {
    id: "z8-119",
    zNum: 119,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "The bond angle in H₂Se (based on VSEPR electron-pair geometry) is closest to (from the given idealized choices):",
    options: ["120°", "60°", "180°", "109°", "90°"],
    correctIndex: 3,
    whyRightEn: "H₂Se (like H₂O and H₂S) is AX₂E₂ (2 BP + 2 LP = 4 domains, tetrahedral electron geometry). Under introductory VSEPR idealized angles (and Zumdahl's official key D), the predicted reference angle is < 109.5° (~109°). (Note: experimentally heavy H₂Se is ~91°, so watch Zumdahl's VSEPR key D!)",
    whyRightAr: "في نموذج VSEPR الأساسي، H₂Se صيغته AX₂E₂ (زي الماء: 4 مجالات رباعية الأوجه)، فزاوية المرجع القياسية لـ VSEPR هي ~109° (اختيار D المعتمد في مفتاح Zumdahl).",
    whyWrong: [
      "120° is for 3 domains (trigonal planar). (ده لـ 3 مجالات)",
      "60° is not a VSEPR angle. (غلط)",
      "180° is linear (2 domains, ignoring both lone pairs on Se). (نسي الزوجين الحرين)",
      null,
      "While experimentally H₂Se is ~91° due to poor sp³ hybridization in Period 4, Zumdahl Q119 explicitly tests the idealized tetrahedral VSEPR angle D (109°). (مفتاح Zumdahl معتمد D للزاوية المرجعية لـ VSEPR)"
    ]
  },
  {
    id: "z8-120",
    zNum: 120,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Which ion is PLANAR?",
    options: ["NH₄⁺", "CO₃²⁻", "SO₃²⁻", "ClO₃⁻", "all are planar"],
    correctIndex: 1,
    whyRightEn: "CO₃²⁻ (24 e⁻) has 3 bonding domains + 0 lone pairs on C (AX₃) → TRIGONAL PLANAR (all 4 atoms lie in one flat plane)! The others are 3D tetrahedral or pyramidal.",
    whyRightAr: "CO₃²⁻ (24 إلكترون، AX₃ بدون أزواج حرة) شكله مثلث مستوي (Trigonal planar) فكل ذراته في مستوى واحد!",
    whyWrong: [
      "NH₄⁺ (AX₄) is 3D tetrahedral (not planar). (رباعي أوجه 3D)",
      null,
      "SO₃²⁻ (26 e⁻, AX₃E — 1 lone pair on S!) is 3D trigonal pyramidal (not planar)! (فخ: عليه زوج حر فهو هرم ثلاثي مش مستوي!)",
      "ClO₃⁻ (26 e⁻, AX₃E — 1 lone pair on Cl!) is 3D trigonal pyramidal (not planar)! (عليه زوج حر فهو هرم ثلاثي!)",
      "Only CO₃²⁻ is planar. (CO₃²⁻ بس)"
    ]
  },
  {
    id: "z8-121",
    zNum: 121,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Select the correct molecular structure for PF₆⁻:",
    options: ["pyramidal", "tetrahedral", "square planar", "octahedral", "none of these"],
    correctIndex: 3,
    whyRightEn: "PF₆⁻ has 5 + 6(7) + 1 = 48 valence e⁻ → 6 bonding pairs + 0 lone pairs on P (AX₆, like SF₆) → OCTAHEDRAL!",
    whyRightAr: "PF₆⁻ فيه 48 إلكترون (AX₆ زي SF₆ بدون أزواج حرة) ← ثماني الأوجه (octahedral).",
    whyWrong: [
      "Pyramidal has only 3 bonded atoms. (غلط)",
      "Tetrahedral has only 4 bonded atoms. (غلط)",
      "Square planar has 4 bonded atoms + 2 lone pairs. (غلط)",
      null,
      "Octahedral (D) is exact. (D صح)"
    ]
  },
  {
    id: "z8-122",
    zNum: 122,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Select the correct molecular structure for PCl₄⁺:",
    options: ["pyramidal", "tetrahedral", "square planar", "octahedral", "none of these"],
    correctIndex: 1,
    whyRightEn: "PCl₄⁺ has 5 + 4(7) − 1 = 32 valence e⁻ (isoelectronic with CCl₄!) → 4 bonding pairs + 0 lone pairs on P (AX₄) → TETRAHEDRAL!",
    whyRightAr: "PCl₄⁺ فيه 5 + 28 − 1 = 32 إلكترون (زي CCl₄!): 4 روابط بدون أزواج حرة (AX₄) ← رباعي الأوجه (tetrahedral).",
    whyWrong: [
      "Pyramidal has 3 bonded atoms + 1 LP. (غلط)",
      null,
      "Square planar requires 2 lone pairs (36 e⁻, like XeF₄). (غلط)",
      "Octahedral requires 6 bonded atoms. (غلط)",
      "Tetrahedral (B) is exact. (B صح)"
    ]
  },
  {
    id: "z8-123",
    zNum: 123,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Select the correct molecular structure for XeF₆:",
    options: ["pyramidal", "tetrahedral", "square planar", "octahedral", "none of these"],
    correctIndex: 4,
    whyRightEn: "TRAP! XeF₆ has 8 + 6(7) = 50 valence e⁻! Six bonds + 6 F octets use 48 e⁻, leaving 2 e⁻ = 1 LONE PAIR on Xe → 6 BP + 1 LP = 7 electron domains (AX₆E, DISTORTED OCTAHEDRAL) → none of these (E)!",
    whyRightAr: "فخ عبقري! XeF₆ فيه 8 + 42 = 50 إلكترون! يعني 6 روابط + زوج حر واحد على الزينون = 7 مجالات (AX₆E، ثماني أوجه مشوّه Distorted octahedral) ومش Octahedral منتظم ← اختيار E (none of these)!",
    whyWrong: [
      "Not pyramidal. (غلط)",
      "Not tetrahedral. (غلط)",
      "Not square planar (that's XeF₄, not XeF₆). (ده بتاع XeF₄)",
      "CLASSIC TRAP! XeF₆ has 1 lone pair on Xe (50 e⁻ vs 48 e⁻ in SF₆), so it is DISTORTED octahedral, NOT regular octahedral! (فخ: فيه زوج حر على Xe فمش ثماني أوجه منتظم!)",
      null
    ]
  },
  {
    id: "z8-124",
    zNum: 124,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Select the correct molecular structure for NI₃:",
    options: ["pyramidal", "tetrahedral", "square planar", "octahedral", "none of these"],
    correctIndex: 0,
    whyRightEn: "NI₃ (5 + 21 = 26 e⁻, AX₃E like NH₃) has 3 bonding pairs + 1 lone pair on N → TRIGONAL PYRAMIDAL!",
    whyRightAr: "NI₃ زي NH₃ (AX₃E: 3 روابط + زوج حر على النيتروجين) ← هرم ثلاثي القاعدة (pyramidal).",
    whyWrong: [
      null,
      "Tetrahedral is the ELECTRON geometry, not the molecular structure! (دي الهندسة الإلكترونية)",
      "Square planar requires 4 bonded atoms + 2 LPs. (غلط)",
      "Octahedral requires 6 bonded atoms. (غلط)",
      "Pyramidal (A) is exact. (A صح)"
    ]
  },
  {
    id: "z8-125",
    zNum: 125,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Select the correct molecular structure for SiH₄:",
    options: ["pyramidal", "tetrahedral", "square planar", "octahedral", "none of these"],
    correctIndex: 1,
    whyRightEn: "SiH₄ (4 + 4 = 8 valence e⁻, AX₄ like CH₄) has 4 bonding pairs + 0 lone pairs on Si → TETRAHEDRAL!",
    whyRightAr: "SiH₄ زي CH₄ بالظبط (4 روابط بدون أزواج حرة، AX₄) ← رباعي الأوجه (tetrahedral).",
    whyWrong: [
      "Pyramidal has 3 bonded atoms + 1 LP. (غلط)",
      null,
      "Square planar requires 2 lone pairs on the central atom. (غلط)",
      "Octahedral requires 6 bonded atoms. (غلط)",
      "Tetrahedral (B) is exact. (B صح)"
    ]
  },
  {
    id: "z8-126",
    zNum: 126,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Select the correct molecular structure for ClO₂:",
    options: ["pyramidal", "tetrahedral", "square planar", "octahedral", "none of these"],
    correctIndex: 4,
    whyRightEn: "ClO₂ has 7 + 2(6) = 19 valence e⁻ (odd-electron molecule: 2 bonded O atoms + 1 lone pair + 1 unpaired e⁻ on Cl) → BENT (V-shaped, ~118°), which is NOT among choices A–D → none of these (E)!",
    whyRightAr: "ClO₂ فيه 19 إلكترون (ذرتين أكسجين + إلكترونات غير رابطة على Cl) فشكله منحنٍ (Bent) ومش موجود في A–D ← اختيار E (none of these)!",
    whyWrong: [
      "Pyramidal needs 3 bonded atoms. (غلط)",
      "Tetrahedral needs 4 bonded atoms. (غلط)",
      "Square planar needs 4 bonded atoms. (غلط)",
      "Octahedral needs 6 bonded atoms. (غلط)",
      null
    ]
  },
  {
    id: "z8-127",
    zNum: 127,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Select the correct molecular structure for IF₄⁻:",
    options: ["pyramidal", "tetrahedral", "square planar", "octahedral", "none of these"],
    correctIndex: 2,
    whyRightEn: "IF₄⁻ has 7 + 4(7) + 1 = 36 valence e⁻ (isoelectronic with XeF₄!) → 4 bonding pairs + 2 lone pairs on I (AX₄E₂) → SQUARE PLANAR!",
    whyRightAr: "IF₄⁻ فيه 7 + 28 + 1 = 36 إلكترون (زي XeF₄ بالظبط!): 4 روابط + زوجين حرين على اليود (AX₄E₂) ← مربع مستوي (square planar).",
    whyWrong: [
      "Pyramidal has 3 bonded atoms. (غلط)",
      "Tetrahedral ignores the 2 lone pairs on I! (نسي الزوجين الحرين!)",
      null,
      "Octahedral is the ELECTRON geometry, not the molecular shape! (دي الهندسة الإلكترونية بس!)",
      "Square planar (C) is exact. (C صح)"
    ]
  },
  {
    id: "z8-128",
    zNum: 128,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Select the correct molecular structure for SO₃²⁻ (sulfite ion):",
    options: ["pyramidal", "tetrahedral", "square planar", "octahedral", "none of these"],
    correctIndex: 0,
    whyRightEn: "SO₃²⁻ has 6 + 3(6) + 2 = 26 valence e⁻ → 3 bonding domains + 1 lone pair on S (AX₃E) → TRIGONAL PYRAMIDAL!",
    whyRightAr: "أيون الكبريتيت SO₃²⁻ فيه 26 إلكترون: 3 روابط + زوج حر على الكبريت (AX₃E) ← هرم ثلاثي القاعدة (pyramidal).",
    whyWrong: [
      null,
      "Tetrahedral is the ELECTRON geometry (4 domains), not the molecular shape! (دي الهندسة الإلكترونية)",
      "Square planar requires 4 bonded atoms. (غلط)",
      "Octahedral requires 6 bonded atoms. (غلط)",
      "Pyramidal (A) is exact. (A صح)"
    ]
  },
  {
    id: "z8-129",
    zNum: 129,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Select the correct molecular structure for H₂O:",
    options: ["linear", "trigonal planar", "tetrahedral", "bent", "none of these"],
    correctIndex: 3,
    whyRightEn: "H₂O is AX₂E₂ (2 bonding pairs + 2 lone pairs = 4 domains) → BENT (V-shaped, ~104.5°).",
    whyRightAr: "الماء H₂O صيغته AX₂E₂ (رابطتين + زوجين حرين) ← منحنٍ (bent، ~104.5°).",
    whyWrong: [
      "Linear ignores the 2 lone pairs on O! (نسي الزوجين الحرين)",
      "Trigonal planar has 3 bonded atoms. (غلط)",
      "Tetrahedral is the ELECTRON geometry of H₂O, not its molecular shape! (دي الهندسة الإلكترونية)",
      null,
      "Bent (D) is exact. (D صح)"
    ]
  },
  {
    id: "z8-130",
    zNum: 130,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Select the correct molecular structure for CO₂:",
    options: ["linear", "trigonal planar", "tetrahedral", "bent", "none of these"],
    correctIndex: 0,
    whyRightEn: "CO₂ (:O=C=O:) has 2 double-bond domains and 0 lone pairs on C (AX₂) → LINEAR (180°).",
    whyRightAr: "CO₂ فيه مجالين إلكترونيين بدون أزواج حرة (AX₂) ← خطي (linear، 180°).",
    whyWrong: [
      null,
      "Trigonal planar requires 3 domains. (غلط)",
      "Tetrahedral requires 4 domains (double bonds count as 1 domain each!). (غلط)",
      "Bent requires at least 1 lone pair on the central atom. (مفيش أزواج حرة على C)",
      "Linear (A) is exact. (A صح)"
    ]
  },
  {
    id: "z8-131",
    zNum: 131,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Select the correct molecular structure for BeCl₂:",
    options: ["linear", "trigonal planar", "tetrahedral", "bent", "none of these"],
    correctIndex: 0,
    whyRightEn: "BeCl₂ (2 + 14 = 16 e⁻) has 2 single bonds and 0 lone pairs on Be (AX₂, octet-deficient) → LINEAR (180°).",
    whyRightAr: "BeCl₂ فيه رابطتين أحاديتين بدون أزواج حرة على البريليوم (AX₂) ← خطي (linear، 180°).",
    whyWrong: [
      null,
      "Trigonal planar requires 3 domains. (غلط)",
      "Tetrahedral requires 4 domains. (غلط)",
      "Bent requires lone pairs on Be (Be has 0 LPs!). (مفيش أزواج حرة على Be)",
      "Linear (A) is exact. (A صح)"
    ]
  },
  {
    id: "z8-132",
    zNum: 132,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Select the correct molecular structure for SF₄:",
    options: ["linear", "trigonal planar", "tetrahedral", "bent", "none of these"],
    correctIndex: 4,
    whyRightEn: "SF₄ (6 + 28 = 34 e⁻) has 4 bonding pairs + 1 lone pair on S (AX₄E, 5 domains) → SEE-SAW (distorted tetrahedral), which is NOT among choices A–D → none of these (E)!",
    whyRightAr: "SF₄ صيغته AX₄E (4 روابط + زوج حر) فشكله أرجوحة (See-saw) ومش موجود في A–D ← اختيار E (none of these)!",
    whyWrong: [
      "Not linear. (غلط)",
      "Not trigonal planar. (غلط)",
      "TRAP! Tetrahedral ignores the 1 lone pair on S (that would be 32 e⁻ like CF₄, not 34 e⁻ SF₄)! (فخ: نسي الزوج الحر على الكبريت!)",
      "Not bent. (غلط)",
      null
    ]
  },
  {
    id: "z8-133",
    zNum: 133,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Select the correct molecular structure for NO₃⁻:",
    options: ["linear", "trigonal planar", "tetrahedral", "bent", "none of these"],
    correctIndex: 1,
    whyRightEn: "NO₃⁻ (5 + 18 + 1 = 24 e⁻) has 3 bonding domains and 0 lone pairs on N (AX₃) → TRIGONAL PLANAR (120°)!",
    whyRightAr: "أيون النترات NO₃⁻ فيه 24 إلكترون: 3 مجالات بدون أزواج حرة (AX₃) ← مثلث مستوي (trigonal planar).",
    whyWrong: [
      "Linear has 2 bonded atoms. (غلط)",
      null,
      "Tetrahedral requires 4 domains (multiple bond = 1 domain!). (غلط)",
      "Bent has 2 bonded atoms. (غلط)",
      "Trigonal planar (B) is exact. (B صح)"
    ]
  },
  {
    id: "z8-134",
    zNum: 134,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Select the correct molecular structure for I₃⁻ (triiodide ion):",
    options: ["linear", "trigonal planar", "tetrahedral", "bent", "none of these"],
    correctIndex: 0,
    whyRightEn: "I₃⁻ has 3(7) + 1 = 22 valence e⁻ (isoelectronic with XeF₂!) → 2 bonding pairs + 3 equatorial lone pairs on the central I (AX₂E₃) → LINEAR (180°)!",
    whyRightAr: "I₃⁻ فيه 22 إلكترون (زي XeF₂ بالظبط!): رابطتين + 3 أزواج حرة استوائية على اليود الوسطي (AX₂E₃) ← خطي (linear، 180°)!",
    whyWrong: [
      null,
      "Trigonal planar has 3 outer atoms. (غلط)",
      "Tetrahedral has 4 outer atoms. (غلط)",
      "Bent would occur with 1 or 2 lone pairs (AX₂E or AX₂E₂), NOT 3 lone pairs (AX₂E₃ is linear!). (مع 3 أزواج حرة بيبقى خطي مش منحنٍ!)",
      "Linear (A) is exact. (A صح)"
    ]
  },
  {
    id: "z8-135",
    zNum: 135,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Select the correct molecular structure for PF₅:",
    options: ["linear", "trigonal planar", "tetrahedral", "bent", "none of these"],
    correctIndex: 4,
    whyRightEn: "PF₅ (5 + 35 = 40 e⁻, AX₅) is TRIGONAL BIPYRAMIDAL, which is not listed among A–D → none of these (E)!",
    whyRightAr: "PF₅ صيغته AX₅ فشكله هرم ثلاثي مزدوج (Trigonal bipyramidal) ومش موجود في الاختيارات A–D ← اختيار E (none of these)!",
    whyWrong: [
      "Not linear. (غلط)",
      "Not trigonal planar (5 F atoms, not 3). (غلط)",
      "Not tetrahedral (5 F atoms, not 4). (غلط)",
      "Not bent. (غلط)",
      null
    ]
  },
  {
    id: "z8-136",
    zNum: 136,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "Select the correct molecular structure for ClF₂⁺:",
    options: ["linear", "trigonal planar", "tetrahedral", "bent", "none of these"],
    correctIndex: 3,
    whyRightEn: "ClF₂⁺ has 7(Cl) + 2(7)(F) − 1(charge) = 20 valence e⁻ (isoelectronic with OF₂ & H₂O!). Two bonds + 2 F octets = 16 e⁻, leaving 4 e⁻ = 2 lone pairs on Cl → AX₂E₂ → BENT!",
    whyRightAr: "ClF₂⁺ فيه 7 + 14 − 1 = 20 إلكترون (زي OF₂ وH₂O!): رابطتين + زوجين حرين على الكلور (AX₂E₂) ← منحنٍ (bent).",
    whyWrong: [
      "Linear would require 22 e⁻ (like ClF₂⁻, AX₂E₃), NOT 20 e⁻ (ClF₂⁺)! (فخ: الخطي هو ClF₂⁻ مش ClF₂⁺!)",
      "Trigonal planar needs 3 outer atoms. (غلط)",
      "Tetrahedral is the ELECTRON geometry (4 domains), not molecular shape. (دي الهندسة الإلكترونية)",
      null,
      "Bent (D) is exact. (D صح)"
    ]
  },
  {
    id: "z8-137",
    zNum: 137,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "In the molecule XeF₂, how many pairs of electrons surround Xe and what is the molecular geometry?",
    options: ["4, bent", "4, pyramidal", "5, linear", "5, bent", "6, linear"],
    correctIndex: 2,
    whyRightEn: "XeF₂ (8 + 14 = 22 e⁻): 2 bonding pairs + 3 lone pairs = 5 pairs surrounding Xe (AX₂E₃, trigonal bipyramidal electron geometry) → LINEAR molecular geometry (180°)!",
    whyRightAr: "في XeF₂ (22 إلكترون): رابطتين + 3 أزواج حرة = 5 أزواج حول الزينون، ولأن الـ 3 أزواج حرة استوائية فالشكل الجزيئي خطي ← 5 وlinear (C).",
    whyWrong: [
      "4 pairs misses one lone pair on Xe (22 e⁻, not 20). (نسي زوج حر)",
      "Pyramidal requires 3 bonded atoms, not 2. (غلط)",
      null,
      "With 5 pairs (2 BP + 3 LP), all 3 LPs sit in the equatorial triangle, forcing the 2 F atoms 180° apart (LINEAR, not bent!). (3 أزواج حرة في 5 مجالات بيدوا خطي مش منحنٍ)",
      "6 pairs would require 24 valence e⁻ around Xe (too many). (زيادة زوج)"
    ]
  },
  {
    id: "z8-138",
    zNum: 138,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "According to VSEPR theory, which of the following species has a SQUARE PLANAR molecular structure?",
    options: ["TeBr₄", "BrF₃", "IF₅", "XeF₄", "SCl₂"],
    correctIndex: 3,
    whyRightEn: "XeF₄ (8 + 28 = 36 e⁻) has 4 bonding pairs + 2 trans lone pairs (AX₄E₂) → SQUARE PLANAR!",
    whyRightAr: "XeF₄ (36 إلكترون، AX₄E₂) شكله مربع مستوي (square planar).",
    whyWrong: [
      "TeBr₄ (34 e⁻, AX₄E like SF₄) is see-saw. (أرجوحة)",
      "BrF₃ (28 e⁻, AX₃E₂) is T-shaped. (حرف T)",
      "IF₅ (42 e⁻, AX₅E) is square pyramidal. (هرم رباعي القاعدة)",
      null,
      "SCl₂ (20 e⁻, AX₂E₂) is bent. (منحنٍ)"
    ]
  },
  {
    id: "z8-139",
    zNum: 139,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Moderate",
    ref: "8.13",
    questionEn: "How many of the following molecules have ALL of their atoms in the same plane?\nH₂C=CH₂,   OF₂,   H₂CO,   NH₃,   CO₂,   BeCl₂",
    options: ["3", "4", "5", "6", "7"],
    correctIndex: 2,
    whyRightEn: "FIVE of the six are planar: H₂C=CH₂ (planar alkene, two sp² C), OF₂ (ANY 3-atom molecule is always planar!), H₂CO (trigonal planar), CO₂ (linear → planar), and BeCl₂ (linear → planar). ONLY NH₃ (trigonal pyramidal) is non-planar (3D) → 5 (C)!",
    whyRightAr: "خمسة من الستة كل ذراتهم في نفس المستوى: H₂C=CH₂ (مستوي)، OF₂ (أي جزيء من 3 ذرات دايماً مستوي!)، H₂CO (مثلث مستوي)، CO₂ (خطي)، BeCl₂ (خطي). الوحيد اللي 3D مش مستوي هو NH₃ (هرم ثلاثي) ← 5!",
    whyWrong: [
      "Missed two planar molecules (e.g., forgot that any bent 3-atom molecule like OF₂ lies in a single plane!). (نسي إن أي 3 ذرات بيقعوا في مستوى واحد)",
      "Probably excluded OF₂ (bent, 3 atoms) — remember ANY 3 points define a plane! (فخ شهير: OF₂ فيها 3 ذرات بس فدايماً مستوية!)",
      null,
      "NH₃ is 3D trigonal pyramidal — the N sits above the plane of the 3 H atoms! (NH₃ هرم ثلاثي مش مستوي!)",
      "There are only 6 molecules listed! (هم 6 جزيئات بس!)"
    ]
  },
  {
    id: "z8-140",
    zNum: 140,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Easy",
    ref: "8.13",
    questionEn: "True or False: The shape of an ammonia molecule (NH₃) is tetrahedral.",
    options: ["True", "False"],
    correctIndex: 1,
    whyRightEn: "False! The ELECTRON-PAIR geometry of NH₃ is tetrahedral, but its molecular SHAPE is TRIGONAL PYRAMIDAL (because of the 1 lone pair on N)!",
    whyRightAr: "غلط (False)! الهندسة الإلكترونية لـ NH₃ هي رباعي الأوجه، لكن شكل الجزيء (shape) هو هرم ثلاثي القاعدة (Trigonal pyramidal)!",
    whyWrong: [
      "Classic VSEPR trap: shape describes ONLY atoms (trigonal pyramidal), not lone pairs! (فخ شهير بين الشكل الجزيئي والهندسة الإلكترونية)",
      null
    ]
  },
  {
    id: "z8-141",
    zNum: 141,
    chapterId: "ch4",
    topicId: "ch4-vsepr",
    dif: "Easy",
    ref: "8.13",
    questionEn: "True or False: The shape of a carbon dioxide molecule (CO₂) is linear.",
    options: ["True", "False"],
    correctIndex: 0,
    whyRightEn: "True! CO₂ (:O=C=O:) has 2 electron domains and 0 lone pairs on C (AX₂) → strictly linear (180°).",
    whyRightAr: "صح (True)! جزيء ثاني أكسيد الكربون CO₂ خطي بزاوية 180°.",
    whyWrong: [
      null,
      "CO₂ is the textbook example of a linear molecule. (CO₂ خطي 180°)"
    ]
  },
  {
    id: "z8-155",
    zNum: 155,
    chapterId: "ch4",
    topicId: "ch4-trends",
    dif: "Moderate",
    ref: "8.2",
    context: "Choose the member of each set that best matches the label:\n1) More metallic: Be or Ba\n2) More covalent: N₂O(g) or MgO(s)\n3) Highest electronegativity: O, S, or Br",
    questionEn: "Which option gives all three correct answers in order?",
    options: [
      "Be, N₂O, O",
      "Ba, MgO, Br",
      "Ba, N₂O, S",
      "Be, MgO, O",
      "Ba, N₂O, O"
    ],
    correctIndex: 4,
    whyRightEn: "1) Metallic character increases DOWN a group → Ba > Be. 2) Two nonmetals (N₂O) are far more covalent than metal+nonmetal MgO (ionic). 3) EN: O (3.5) > Br (2.8) > S (2.5) → Ba, N₂O, O (E).",
    whyRightAr: "1) الصفة الفلزية تزيد لتحت ← Ba. 2) التساهمية بين اللافلزات ← N₂O. 3) أعلى سالبية: O (3.5) أعلى من Br (2.8) وS (2.5) ← Ba, N₂O, O (E).",
    whyWrong: [
      "Ba is much more metallic than Be (lower in Group 2A). (Ba أكتر فلزية من Be)",
      "MgO is ionic (not covalent) and O > Br in EN. (MgO أيوني وO أعلى سالبية)",
      "O (3.5) is much more electronegative than S (2.5). (الأكسجين أعلى من الكبريت)",
      "Both Be and MgO are wrong. (Be وMgO غلط)",
      null
    ]
  },
  {
    id: "z8-156",
    zNum: 156,
    chapterId: "ch4",
    topicId: "ch4-trends",
    dif: "Easy",
    ref: "8.2",
    questionEn: "Which set contains the atoms listed in order of INCREASING electronegativity?",
    options: [
      "F < N < C < Si",
      "P < N < O < F",
      "N < O < Cl < F",
      "F > O > S > Si",
      "S > O > Cl > F"
    ],
    correctIndex: 1,
    whyRightEn: "EN increases bottom → top (P 2.1 < N 3.0) and left → right (N 3.0 < O 3.5 < F 4.0) ⇒ P < N < O < F!",
    whyRightAr: "السالبية تزيد لأعلى (P < N) ولليمين (N < O < F) ← الترتيب التصاعدي P < N < O < F (B).",
    whyWrong: [
      "Backwards! F (4.0) is the highest, not the lowest! (ترتيب مقلوب)",
      null,
      "O (3.5) is MORE electronegative than Cl (3.0), so O < Cl is wrong! (الأكسجين 3.5 أعلى من الكلور 3.0!)",
      "Uses '>' (decreasing order), whereas INCREASING order was requested! (ده تنازلي مش تصاعدي)",
      "Both uses '>' and is out of order (F is highest). (غلط تماماً)"
    ]
  },
  {
    id: "z8-157",
    zNum: 157,
    chapterId: "ch4",
    topicId: "ch4-trends",
    dif: "Easy",
    ref: "8.2",
    questionEn: "Which bond is MOST polar?",
    options: ["C−F", "S−F", "O−F", "Si−F", "C−O"],
    correctIndex: 3,
    whyRightEn: "Compare ΔEN: Si−F = 4.0 − 1.8 = 2.2 (largest!); C−F = 1.5; S−F = 1.5; C−O = 1.0; O−F = 0.5. Si is farthest down and left from F → most polar bond!",
    whyRightAr: "أكبر فرق سالبية مع الفلور (4.0) هو مع أقل عنصر سالبية هنا وهو السيليكون Si (1.8) ← فرق 2.2 (Si−F)!",
    whyWrong: [
      "C−F has ΔEN = 4.0 − 2.5 = 1.5 < 2.2. (فرق 1.5 أقل من 2.2)",
      "S−F has ΔEN = 4.0 − 2.5 = 1.5 < 2.2. (فرق 1.5 أقل من 2.2)",
      "O−F has ΔEN = 4.0 − 3.5 = 0.5 (least polar here!). (أقل واحدة هنا)",
      null,
      "C−O has ΔEN = 3.5 − 2.5 = 1.0 < 2.2. (فرق 1.0)"
    ]
  },
  {
    id: "z8-158",
    zNum: 158,
    chapterId: "ch4",
    topicId: "ch4-trends",
    dif: "Easy",
    ref: "8.2",
    questionEn: "In a phosphorus–chlorine (P−Cl) bond, the bond is ___ and the ___ atom bears ___ charge.",
    options: [
      "polar, P, a partial negative",
      "nonpolar, Cl, no partial",
      "polar, P, a partial positive",
      "nonpolar, P, no partial",
      "polar, Cl, a partial positive"
    ],
    correctIndex: 2,
    whyRightEn: "Cl (EN = 3.0) is more electronegative than P (EN = 2.1), so ΔEN = 0.9 (POLAR covalent), with Cl pulling electrons (δ⁻) and P bearing a PARTIAL POSITIVE charge (δ⁺)!",
    whyRightAr: "الكلور (3.0) أعلى سالبية من الفوسفور (2.1) ← الرابطة قطبية (polar)، والكلور بياخد شحنة جزئية سالبة δ⁻ والفوسفور شحنة جزئية موجبة δ⁺ ← اختيار C.",
    whyWrong: [
      "P has LOWER EN than Cl, so P is partial POSITIVE, not negative. (الفوسفور موجب جزئي مش سالب)",
      "ΔEN = 0.9 ≠ 0, so the bond is polar, not nonpolar. (الرابطة قطبية)",
      null,
      "The bond is polar (ΔEN = 0.9). (قطبية)",
      "Cl is the MORE electronegative atom, so Cl bears partial NEGATIVE (not positive) charge! (الكلور سالب جزئي مش موجب)"
    ]
  },
  {
    id: "z8-159",
    zNum: 159,
    chapterId: "ch4",
    topicId: "ch4-trends",
    dif: "Moderate",
    ref: "8.4",
    questionEn: "Which ion is LARGER in each pair?\ni) O²⁻ or S²⁻    ii) Fe²⁺ or Fe³⁺    iii) S²⁻ or K⁺",
    options: [
      "S²⁻, Fe²⁺, S²⁻",
      "S²⁻, Fe³⁺, S²⁻",
      "O²⁻, Fe³⁺, K⁺",
      "S²⁻, Fe²⁺, K⁺",
      "O²⁻, Fe²⁺, S²⁻"
    ],
    correctIndex: 0,
    whyRightEn: "(i) S²⁻ is below O²⁻ (extra shell n = 3 vs n = 2) → S²⁻ is larger. (ii) Less positive charge means more electrons & less net pull → Fe²⁺ > Fe³⁺. (iii) S²⁻ and K⁺ are isoelectronic (18 e⁻), and S²⁻ has fewer protons (16 vs 19) → S²⁻ is larger → S²⁻, Fe²⁺, S²⁻ (A)!",
    whyRightAr: "(i) S²⁻ تحت O²⁻ في المجموعة (مستوى زيادة) فأكبر. (ii) Fe²⁺ شحنته الموجبة أقل من Fe³⁺ فأكبر. (iii) S²⁻ وK⁺ متساويين إلكترونياً (18) وS²⁻ بروتوناته أقل (16 قصاد 19) فأكبر ← A.",
    whyWrong: [
      null,
      "Fe³⁺ has fewer electrons than Fe²⁺, so Fe³⁺ is SMALLER, not larger. (Fe³⁺ أصغر مش أكبر)",
      "All three choices are backwards! (التلاتة معكوسين)",
      "In the 18-e⁻ pair, anion S²⁻ (16 p) is MUCH larger than cation K⁺ (19 p). (الأنيون S²⁻ أكبر من الكاتيون K⁺)",
      "S²⁻ (Period 3) is larger than O²⁻ (Period 2). (S²⁻ أكبر من O²⁻)"
    ]
  },
  {
    id: "z8-160",
    zNum: 160,
    chapterId: "ch4",
    topicId: "ch4-trends",
    dif: "Moderate",
    ref: "8.4",
    questionEn: "Consider the set of isoelectronic atoms and ions: A²⁻, B⁻, C, D⁺, and E²⁺. Which arrangement of relative radii is CORRECT?",
    options: [
      "A²⁻ > B⁻ > C < D⁺ > E²⁺",
      "A²⁻ < B⁻ < C > D⁺ < E²⁺",
      "A²⁻ > B⁻ > C > D⁺ > E²⁺",
      "E²⁺ > D⁺ > C > B⁻ > A²⁻",
      "E²⁺ < D⁺ < C < B⁻ < A²⁻"
    ],
    correctIndex: 2,
    whyRightEn: "Because all five are isoelectronic (same e⁻ count), nuclear charge Z increases smoothly from A²⁻ (lowest Z) to E²⁺ (highest Z). Radius decreases smoothly as Z rises: A²⁻ > B⁻ > C > D⁺ > E²⁺! (Note: choice E writes the exact same mathematical ordering in reverse; Zumdahl keys C.)",
    whyRightAr: "كلهم متساويين في عدد الإلكترونات، فعدد البروتونات بيزيد بالترتيب من A²⁻ (أقل بروتونات = أكبر حجم) إلى E²⁺ (أكبر بروتونات = أصغر حجم) ← A²⁻ > B⁻ > C > D⁺ > E²⁺ (مفتاح Zumdahl معتمد C).",
    whyWrong: [
      "Non-monotonic sign flip ('C < D⁺') is wrong! (قلب العلامة غلط)",
      "Non-monotonic sign flips are wrong! (قلب العلامات غلط)",
      null,
      "Reversed! E²⁺ has the MOST protons, so it is the SMALLEST, not the largest! (معكوسة!)",
      "Mathematically equivalent to C (increasing order), though Zumdahl's official key lists C (decreasing order, matching the question's A²⁻ to E²⁺ sequence). (مكافئة رياضياً لـ C لكن مفتاح الكتاب معتمد C)"
    ]
  },
  {
    id: "z8-161",
    zNum: 161,
    chapterId: "ch4",
    topicId: "ch4-bonds",
    dif: "Difficult",
    ref: "8.5",
    context: "Born-Haber data for MCl₂(s):\n• ΔH°_f MCl₂(s) = −342 kJ/mol\n• IE₁(M) = +600 kJ/mol;  IE₂(M) = +1150 kJ/mol\n• Cl₂(g) → 2 Cl(g) : +244 kJ\n• Cl(g) + e⁻ → Cl⁻(g) : −349 kJ\n• M(s) → M(g) : +150 kJ",
    questionEn: "Calculate the lattice energy (formation convention) of the ionic compound MCl₂:",
    options: ["−2136 kJ", "−2015 kJ", "−1446 kJ", "−1788 kJ", "−1666 kJ"],
    correctIndex: 3,
    whyRightEn: "Remember 2 Cl⁻ ions are formed! Sum non-lattice steps: 150 (sub) + 600 (IE₁) + 1150 (IE₂) + 244 (Cl₂→2Cl) + 2(−349) (2 × EA) = +1446 kJ. Then ΔH°_f = +1446 + U ⇒ −342 = 1446 + U ⇒ U = −342 − 1446 = −1788 kJ!",
    whyRightAr: "انتبه: في MCl₂ بنضرب الألفة الإلكترونية EA في 2 (لذرتين كلور)! مجموع الخطوات = 150 + 600 + 1150 + 244 + 2(−349) = +1446 kJ. إذن −342 = 1446 + U ← U = −342 − 1446 = −1788 kJ!",
    whyWrong: [
      "−2136 kJ forgot to multiply EA(−349) by 2 (only added −349 once instead of −698)! (فخ شهير: نسي يضرب EA في 2!)",
      "−2015 kJ multiplied Cl₂→2Cl by 2 or miscounted Cl₂! (ضرب كسر Cl₂ في 2 بالغلط)",
      "−1446 kJ forgot to include ΔH°_f = −342 kJ! (نسي يدخل ΔH_f)",
      null,
      "−1666 kJ used ½ BE(Cl₂) instead of full Cl₂→2Cl! (أخد نص كسر Cl₂ مع إن الصيغة MCl₂ فيها ذرتين Cl!)"
    ]
  },
  {
    id: "z8-162",
    zNum: 162,
    chapterId: "ch4",
    topicId: "ch4-bonds",
    dif: "Difficult",
    ref: "8.5",
    context: "Born-Haber data for RbCl(s) (kJ/mol):\n• Rb(s) → Rb(g) : +85.8\n• IE₁(Rb) : +397.5\n• BE(Cl₂) : +226\n• EA(Cl) : −332\n• ΔH°_f(RbCl) : −431",
    questionEn: "Select the lattice energy (formation convention) for rubidium chloride (RbCl):",
    options: ["−53.7", "+53.7", "−695", "−808", "+808"],
    correctIndex: 2,
    whyRightEn: "RbCl needs only ONE Cl atom, so use ½ BE(Cl₂) = ½(226) = +113 kJ! Sum steps: 85.8 + 397.5 + 113 − 332 = +264.3 kJ. Then −431 = 264.3 + U ⇒ U = −431 − 264.3 = −695.3 ≈ −695 kJ/mol!",
    whyRightAr: "في RbCl بنحتاج ذرة كلور واحدة بس يعني نص BE(Cl₂) = 113 kJ! مجموع الخطوات = 85.8 + 397.5 + 113 − 332 = +264.3 kJ. إذن U = −431 − 264.3 = −695 kJ/mol!",
    whyWrong: [
      "−53.7 subtracted instead of adding the lattice steps properly. (غلط إشارة)",
      "+53.7 has the wrong magnitude and sign. (غلط إشارة وقيمة)",
      null,
      "−808 kJ used FULL BE(Cl₂) = 226 instead of ½ BE(Cl₂) = 113! (فخ شهير: نسي يقسم طاقة رابطة Cl₂ على 2!)",
      "+808 used full BE(Cl₂) AND flipped the sign! (نسي القسمة على 2 وعكس الإشارة)"
    ]
  },
  {
    id: "z8-163",
    zNum: 163,
    chapterId: "ch4",
    topicId: "ch4-bonds",
    dif: "Easy",
    ref: "8.8",
    questionEn: "Which choice has the bonds listed in the order of INCREASING bond energy?",
    options: [
      "HF < HCl < HBr",
      "C−O < C=O < C≡O",
      "F₂ < Cl₂ < Br₂",
      "N₂ < C−C bond in C₂H₄ < C−C bond in C₂H₆",
      "all the same"
    ],
    correctIndex: 1,
    whyRightEn: "Bond energy increases smoothly with bond multiplicity: single C−O (358 kJ/mol) < double C=O (799) < triple C≡O (1072 kJ/mol)!",
    whyRightAr: "طاقة الرابطة تزيد بزيادة رتبة الرابطة: أحادية C−O < ثنائية C=O < ثلاثية C≡O ← اختيار B.",
    whyWrong: [
      "Backwards! HF (565) > HCl (427) > HBr (363) — that is DECREASING! (ده تنازلي مش تصاعدي)",
      null,
      "False: Cl₂ (243) is STRONGER than Br₂ (193), so Cl₂ < Br₂ is wrong! (Cl₂ أقوى من Br₂!)",
      "Backwards! N≡N (941) > C=C in C₂H₄ (614) > C−C in C₂H₆ (347)! (ترتيب تنازلي معكوس)",
      "Choice B is strictly increasing. (اختيار B صح)"
    ]
  },
  {
    id: "z8-164",
    zNum: 164,
    chapterId: "ch4",
    topicId: "ch4-bonds",
    dif: "Moderate",
    ref: "8.8",
    context: "Bond energies (kJ/mol): H−H = 432, C−H = 413, C−N = 305, C=N = 615, C≡N = 891, N−H = 391",
    questionEn: "Use the bond energies above to calculate the enthalpy change (ΔH) for the reaction: HCN(g) + 2 H₂(g) → CH₃NH₂(g)",
    options: ["−590 kJ", "−158 kJ", "+18 kJ", "+133 kJ", "+158 kJ"],
    correctIndex: 1,
    whyRightEn: "Broken (H−C≡N + 2 H−H): 1(C−H) + 1(C≡N) + 2(H−H) = 413 + 891 + 2(432) = 2168 kJ. Formed (H₃C−NH₂): 3(C−H) + 1(C−N) + 2(N−H) = 3(413) + 305 + 2(391) = 2326 kJ. ΔH = 2168 − 2326 = −158 kJ!",
    whyRightAr: "المكسور = 413 + 891 + 2(432) = 2168 kJ. المتكون (في CH₃NH₂: 3 روابط C−H + رابطة C−N + رابطتين N−H) = 3(413) + 305 + 2(391) = 2326 kJ. إذن ΔH = 2168 − 2326 = −158 kJ!",
    whyWrong: [
      "−590 kJ forgot one of the 2 H−H bonds (used 1×432 instead of 2×432)! (نسي يضرب H−H في 2!)",
      null,
      "+18 kJ miscounted C−H or N−H bonds. (غلط في عدّ الروابط)",
      "+133 kJ misread C≡N as C=N or miscounted bonds. (غلط في قراءة الرابطة الثلاثية)",
      "+158 kJ flipped the formula (Formed − Broken instead of Broken − Formed)! (عكس القانون!)"
    ]
  },
  {
    id: "z8-165",
    zNum: 165,
    chapterId: "ch4",
    topicId: "ch4-bonds",
    dif: "Moderate",
    ref: "8.8",
    context: "Given bond energies in this problem (kJ/mol): H−H = 432, C−H = 314 (printed table value), H−Cl = 427, C−C = 347, Cl−Cl = 243, C−Cl = 339",
    questionEn: "Calculate the value of ΔH° for the reaction: C₂H₆ + 2 Cl₂ → C₂H₄Cl₂ + 2 HCl",
    options: ["−209 kJ", "−418 kJ", "+318 kJ", "−318 kJ", "−518 kJ"],
    correctIndex: 1,
    whyRightEn: "Comparing C₂H₆ + 2 Cl₂ → C₂H₄Cl₂ + 2 HCl (the C−C bond and 4 C−H bonds stay intact!): Net broken = 2(C−H) + 2(Cl−Cl) = 2(314) + 2(243) = 1114 kJ. Net formed = 2(C−Cl) + 2(H−Cl) = 2(339) + 2(427) = 1532 kJ. ΔH° = 1114 − 1532 = −418 kJ! (Note: Uses the question's printed C−H = 314 kJ/mol.)",
    whyRightAr: "بالصافي: كسرنا 2(C−H) + 2(Cl−Cl) = 2(314) + 2(243) = 1114 kJ (بقيمة الجدول المعطاة في السؤال 314)، وكوّنا 2(C−Cl) + 2(H−Cl) = 2(339) + 2(427) = 1532 kJ ← ΔH° = 1114 − 1532 = −418 kJ!",
    whyWrong: [
      "−209 kJ is exactly HALF of −418 kJ (only counted 1 Cl₂ / 1 HCl instead of 2)! (نسي يضرب في 2!)",
      null,
      "+318 kJ has both wrong magnitude and wrong sign. (غلط قيمة وإشارة)",
      "−318 kJ is an arithmetic error (off by 100). (غلط طرح بـ 100)",
      "−518 kJ is an arithmetic error (off by 100). (غلط طرح بـ 100)"
    ]
  }
);