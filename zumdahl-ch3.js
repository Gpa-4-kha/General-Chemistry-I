/* =========================================================
   Zumdahl Question Bank — Chapter 3: Stoichiometry
   ⭐ By Gpa 4 | 43 Verified MCQs & T/F (Q1–29, Q120–123, Q136–145)
   Every calculation double-checked & every option explained
   ========================================================= */

window.CHEM_DATA = window.CHEM_DATA || {};
window.CHEM_DATA.zumdahlChapters = window.CHEM_DATA.zumdahlChapters || {};

window.CHEM_DATA.zumdahlChapters.z_ch3 = {
  num: 3,
  color: "#0369a1",
  courseChapterId: "ch2",
  titleEn: "Chapter 3: Stoichiometry",
  titleAr: "الفصل 3: الحسابات الكيميائية والمول (Zumdahl)",
  questions: [
    {
      id: "z3-1",
      zNum: 1,
      chapterId: "ch2",
      topicId: "ch2-isotopes",
      dif: "Moderate",
      ref: "3.2",
      questionEn: "The atomic mass of rhenium is 186.2. Given that 37.1% of natural rhenium is rhenium-185, what is the other stable isotope?",
      options: ["¹⁸³₇₅Re", "¹⁸⁷₇₅Re", "¹⁸⁹₇₅Re", "¹⁸¹₇₅Re", "¹⁹⁰₇₅Re"],
      correctIndex: 1,
      whyRightEn: "Abundance of the 2nd isotope = 100% − 37.1% = 62.9%. Using 186.2 = (0.371)(185) + (0.629)(M) ⇒ M = (186.2 − 68.64) / 0.629 = 186.9 ≈ 187 ⇒ ¹⁸⁷₇₅Re.",
      whyRightAr: "نسبة النظير التاني = 100% − 37.1% = 62.9%. نعوّض: 186.2 = (0.371×185) + (0.629×M) ← M ≈ 187 ← ¹⁸⁷₇₅Re.",
      whyWrong: [
        "¹⁸³Re is lighter than 185, so the average would have to be BELOW 185, not 186.2. (نظير أخف من 185 هيخلي المتوسط أقل من 185)",
        null,
        "¹⁸⁹Re at 62.9% would give an average of ~187.5, too high. (هيدي متوسط أعلى من 186.2)",
        "¹⁸¹Re is lighter than 185, impossible for an average of 186.2. (أخف من 185 فمستحيل)",
        "¹⁹⁰Re at 62.9% would give ~188.1, too high. (متوسط كبير جداً)"
      ]
    },
    {
      id: "z3-2",
      zNum: 2,
      chapterId: "ch2",
      topicId: "ch2-isotopes",
      dif: "Easy",
      ref: "3.2",
      questionEn: "Consider the element indium, atomic number 49, atomic mass 114.8 g. The nucleus of an atom of indium-112 contains:",
      options: [
        "49 protons, 63 neutrons, 49 electrons",
        "49 protons, 49 neutrons",
        "49 protons, 49 alpha particles",
        "49 protons, 63 neutrons",
        "49 protons, 112 neutrons"
      ],
      correctIndex: 3,
      whyRightEn: "The question asks specifically what is IN THE NUCLEUS (protons and neutrons ONLY, NOT electrons!). Z = 49 protons and N = 112 − 49 = 63 neutrons.",
      whyRightAr: "خد بالك من كلمة 'في النواة' (in its nucleus): النواة فيها بروتونات ونيوترونات بس (مفيهاش إلكترونات!). Z = 49 بروتون، وN = 112 − 49 = 63 نيوترون.",
      whyWrong: [
        "TRAP! Electrons orbit OUTSIDE the nucleus, not inside it! (فخ شهير: الإلكترونات مش جوه النواة!)",
        "49 + 49 = 98 ≠ 112 (wrong neutron count). (مجموعهم 98 مش 112)",
        "Nuclei consist of protons and neutrons, not 49 separate alpha particles. (النواة فيها بروتونات ونيوترونات مش جسيمات ألفا)",
        null,
        "112 is the mass number (protons + neutrons), not neutrons alone. (112 ده العدد الكتلي كله)"
      ]
    },
    {
      id: "z3-3",
      zNum: 3,
      chapterId: "ch2",
      topicId: "ch2-isotopes",
      dif: "Easy",
      ref: "3.2",
      questionEn: "A hypothetical element consists of two isotopes of masses 69.95 amu and 71.95 amu with abundances of 25.7% and 74.3%, respectively. What is the average atomic mass of this element?",
      options: ["70.95 amu", "69.95 amu", "70.5 amu", "71.4 amu", "71.95 amu"],
      correctIndex: 3,
      whyRightEn: "M̄ = (0.257)(69.95) + (0.743)(71.95) = 17.977 + 53.459 = 71.436 → 71.4 amu (3 s.f.).",
      whyRightAr: "المتوسط الموزون = (0.257 × 69.95) + (0.743 × 71.95) = 17.98 + 53.46 = 71.44 ≈ 71.4 amu.",
      whyWrong: [
        "70.95 amu is the unweighted 50/50 average, ignoring abundances. (متوسط عادي تجاهل النسب)",
        "69.95 amu is the lighter isotope alone (100% abundance). (كتلة النظير الأول لوحده)",
        "70.5 amu swapped the abundances (74.3% on 69.95 and 25.7% on 71.95). (عكس النسب بين النظيرين)",
        null,
        "71.95 amu is the heavier isotope alone (100% abundance). (كتلة النظير التاني لوحده)"
      ]
    },
    {
      id: "z3-4",
      zNum: 4,
      chapterId: "ch2",
      topicId: "ch2-isotopes",
      dif: "Moderate",
      ref: "3.2",
      questionEn: "Naturally occurring copper exists in two isotopic forms: ⁶³Cu and ⁶⁵Cu. The atomic mass of copper is 63.55 amu. What is the approximate natural abundance of ⁶³Cu?",
      options: ["63%", "90%", "70%", "50%", "30%"],
      correctIndex: 2,
      whyRightEn: "Let x = fraction of ⁶³Cu: 63.55 = 63x + 65(1 − x) ⇒ 2x = 65 − 63.55 = 1.45 ⇒ x = 0.725 ≈ 70% (with exact isotopic masses 62.93 & 64.93, x = 69.2% ≈ 70%).",
      whyRightAr: "بما إن 63.55 أقرب بكتير لـ 63 (فرق 0.55 بس من إجمالي فرق 2): نسبة ⁶³Cu = (65 − 63.55) ÷ 2 = 72.5% (وبالكتل الدقيقة 69.2%) ≈ 70%.",
      whyWrong: [
        "63% just copied the mass number 63; gives average ~63.74, too high. (مجرد نقل رقم 63)",
        "90% ⁶³Cu would pull the average down to ~63.20 amu. (هينزل المتوسط لـ 63.2)",
        null,
        "50% would give an average of 64.0 amu (exact midpoint). (50% هيدي 64.0 بالظبط)",
        "30% is the approximate abundance of the OTHER isotope, ⁶⁵Cu! (30% دي نسبة ⁶⁵Cu مش ⁶³Cu!)"
      ]
    },
    {
      id: "z3-5",
      zNum: 5,
      chapterId: "ch2",
      topicId: "ch2-isotopes",
      dif: "Easy",
      ref: "3.2",
      questionEn: "Naturally occurring element X exists in three isotopic forms: X-28 (27.977 amu, 92.23%), X-29 (28.976 amu, 4.67%), and X-30 (29.974 amu, 3.10%). Calculate the atomic weight of X.",
      options: ["28.09 amu", "48.63 amu", "27.16 amu", "28.97 amu", "86.93 amu"],
      correctIndex: 0,
      whyRightEn: "M̄ = (0.9223)(27.977) + (0.0467)(28.976) + (0.0310)(29.974) = 25.803 + 1.353 + 0.929 = 28.085 ≈ 28.09 amu.",
      whyRightAr: "المتوسط الموزون = (0.9223×27.977) + (0.0467×28.976) + (0.0310×29.974) = 25.803 + 1.353 + 0.929 = 28.09 amu.",
      whyWrong: [
        null,
        "48.63 amu is outside the range of all three isotopes (27.98–29.97), impossible! (مستحيل يكون بره مدى كتل النظائر)",
        "27.16 amu is below even the lightest isotope (27.977 amu), impossible! (أقل من أخف نظير فمستحيل)",
        "28.97 amu is the unweighted simple average of the three masses, ignoring abundances. (ده متوسط عادي بدون نسب)",
        "86.93 amu simply ADDED the three isotopic masses together! (ده جمع التلات كتل مع بعض!)"
      ]
    },
    {
      id: "z3-6",
      zNum: 6,
      chapterId: "ch2",
      topicId: "ch2-isotopes",
      dif: "Moderate",
      ref: "3.2",
      questionEn: "Naturally occurring element X exists in three isotopic forms: X-28 (27.977 amu, 92.23%), X-29 (28.976 amu, 4.67%), and X-30 (29.974 amu, 3.10%). What is the identity of element X?",
      options: ["Cu", "Al", "Ni", "Si", "Sr"],
      correctIndex: 3,
      whyRightEn: "From Q5, the average atomic mass is 28.09 amu, which matches Silicon (Si, Z = 14, atomic mass = 28.09 u) on the periodic table.",
      whyRightAr: "الكتلة الذرية المتوسطة طلعت 28.09 amu، ومن الجدول الدوري العنصر اللي كتلته الذرية 28.09 هو السيليكون (Si)!",
      whyWrong: [
        "Cu has atomic mass 63.55 u (Z = 29). (النحاس 63.55)",
        "Al has atomic mass 26.98 u (too light). (الألومنيوم 26.98)",
        "Ni has atomic number 28 (trap!), NOT atomic mass 28 (its mass is 58.69 u). (فخ شهير: 28 ده العدد الذري للنيكل مش كتلته الذرية!)",
        null,
        "Sr has atomic mass 87.62 u (matches the wrong sum 86.93 from Q5!). (فخ للي جمع الكتل في السؤال اللي قبله)"
      ]
    },
    {
      id: "z3-7",
      zNum: 7,
      chapterId: "ch2",
      topicId: "ch2-isotopes",
      dif: "Easy",
      ref: "3.2",
      questionEn: "The average mass of a carbon atom is 12.011. Assuming you were able to pick up only one carbon atom, the chances that you would randomly get one with a mass of 12.011 is:",
      options: ["0%", "0.011%", "about 12%", "12.011%", "greater than 50%"],
      correctIndex: 0,
      whyRightEn: "12.011 amu is the WEIGHTED AVERAGE of ¹²C (12.0000 amu, ~98.9%) and ¹³C (13.0034 amu, ~1.1%). No individual carbon atom actually weighs 12.011 amu, so the chance is strictly 0%!",
      whyRightAr: "12.011 ده متوسط حسابي موزون لنظائر الكربون (¹²C و¹³C)، ومفيش أي ذرة كربون فردية كتلتها 12.011 بالظبط؛ إذن الاحتمال 0%!",
      whyWrong: [
        null,
        "0.011% confuses the decimal part of the average mass with a probability. (خلط بين الكسر العشري والاحتمال)",
        "No single isotope has mass 12.011 amu. (مفيش نظير بالكتلة دي)",
        "Simply turns the atomic mass into a percent — meaningless. (تحويل عشوائي للرقم لنسبة)",
        "~98.9% of C atoms weigh 12.0000 amu, NOT 12.011 amu. (معظمهم 12.0000 بالظبط مش 12.011)"
      ]
    },
    {
      id: "z3-8",
      zNum: 8,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Easy",
      ref: "3.3",
      questionEn: "What is the mass of 4 atoms of copper in grams? (Cu = 63.55 g/mol)",
      options: ["254.2 g", "2.37 × 10²¹ g", "9.57 × 10⁻²⁴ g", "6.022 × 10²³ g", "4.22 × 10⁻²² g"],
      correctIndex: 4,
      whyRightEn: "m = (4 atoms / 6.022 × 10²³ atoms·mol⁻¹) × 63.55 g·mol⁻¹ = 4.221 × 10⁻²² g.",
      whyRightAr: "الكتلة = (4 ÷ 6.022 × 10²³) × 63.55 = 4.22 × 10⁻²² g.",
      whyWrong: [
        "254.2 g is the mass of 4 MOLES of Cu, not 4 atoms! (دي كتلة 4 مول مش 4 ذرات!)",
        "2.37 × 10²¹ g is an impossibly huge mass (multiplied by Nₐ instead of dividing). (ضرب في أفوجادرو بدل ما يقسم)",
        "9.57 × 10⁻²⁴ g inverted the molar mass. (قسم على الكتلة المولية بدل ما يضرب)",
        "6.022 × 10²³ is Avogadro's number itself, not the mass. (ده عدد أفوجادرو نفسه)",
        null
      ]
    },
    {
      id: "z3-9",
      zNum: 9,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Moderate",
      ref: "3.3",
      questionEn: "In the blood of an adult human, there are approximately 2.64 × 10¹³ red blood cells with a total of 2.90 g of iron. On the average, how many iron atoms are present in each red blood cell? (molar mass Fe = 55.85 g/mol)",
      options: ["8.44 × 10⁻¹⁰", "1.18 × 10⁹", "3.13 × 10²²", "2.64 × 10¹³", "6.14 × 10⁻²"],
      correctIndex: 1,
      whyRightEn: "Total Fe atoms = (2.90 g / 55.85 g·mol⁻¹) × 6.022 × 10²³ = 3.127 × 10²² atoms. Divide by 2.64 × 10¹³ red blood cells → 1.18 × 10⁹ Fe atoms per cell.",
      whyRightAr: "إجمالي ذرات الحديد = (2.90 ÷ 55.85) × 6.022 × 10²³ = 3.13 × 10²² ذرة. نقسم على عدد كرات الدم (2.64 × 10¹³) ← 1.18 × 10⁹ ذرة في كل خلية.",
      whyWrong: [
        "Inverted the final division (cells ÷ atoms instead of atoms ÷ cells). (قلب القسمة)",
        null,
        "3.13 × 10²² is the TOTAL number of Fe atoms in the whole body, forgetting to divide by the number of cells! (نسي يقسم على عدد كرات الدم الحمراء)",
        "2.64 × 10¹³ is just the given number of red blood cells. (ده المعطى نفسه)",
        "6.14 × 10⁻² is an arithmetic error (and you can't have 0.06 atoms per cell). (ناتج غير منطقي)"
      ]
    },
    {
      id: "z3-10",
      zNum: 10,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Easy",
      ref: "3.3",
      questionEn: "You have a sample of zinc (Zn) and a sample of aluminum (Al). You have an equal number of atoms in each sample. Which of the following statements concerning the masses of the samples is TRUE?",
      options: [
        "The mass of the zinc sample is more than twice as great as the mass of the aluminum sample.",
        "The mass of the zinc sample is more than the mass of the aluminum sample, but it is not twice as great.",
        "The mass of the aluminum sample is more than twice as great as the mass of the zinc sample.",
        "The mass of the aluminum sample is more than the mass of the zinc sample, but it is not twice as great.",
        "The masses of each sample are equal."
      ],
      correctIndex: 0,
      whyRightEn: "Equal numbers of atoms = equal moles, so mass ratio = molar mass ratio: M(Zn) / M(Al) = 65.38 / 26.98 = 2.42 (> 2). Thus Zn has more than TWICE the mass of Al.",
      whyRightAr: "نفس عدد الذرات = نفس عدد المولات، فنسبة الكتلة = نسبة الكتلة المولية: 65.38 ÷ 26.98 = 2.42، يعني كتلة الخارصين Zn أكبر من ضعف كتلة الألومنيوم Al!",
      whyWrong: [
        null,
        "2.42 IS more than twice as great (2 × 26.98 = 53.96 < 65.38). (فعلاً أكبر من الضعف)",
        "Al is MUCH lighter than Zn, not heavier! (الألومنيوم أخف بكتير من الخارصين)",
        "Al is lighter than Zn. (الألومنيوم أخف)",
        "Equal atoms only have equal masses if they have the same molar mass. (الكتل مش متساوية لاختلاف الكتلة الذرية)"
      ]
    },
    {
      id: "z3-11",
      zNum: 11,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Moderate",
      ref: "3.4",
      questionEn: "A sample of ammonia (NH₃) has a mass of 43.5 g. How many molecules are in this sample?",
      options: [
        "2.55 molecules",
        "2.62 × 10²⁵ molecules",
        "2.36 × 10²³ molecules",
        "1.54 × 10²⁴ molecules",
        "8.63 × 10⁻¹⁶ molecules"
      ],
      correctIndex: 3,
      whyRightEn: "M(NH₃) = 14.01 + 3(1.008) = 17.03 g/mol. Moles = 43.5 / 17.03 = 2.554 mol. Molecules = 2.554 × 6.022 × 10²³ = 1.54 × 10²⁴ molecules.",
      whyRightAr: "الكتلة المولية للنشادر = 17.03 g/mol. المولات = 43.5 ÷ 17.03 = 2.554 مول. نضرب في أفوجادرو ← 1.54 × 10²⁴ جزيء.",
      whyWrong: [
        "2.55 is the number of MOLES, forgetting to multiply by Nₐ! (2.55 ده عدد المولات مش الجزيئات)",
        "2.62 × 10²⁵ multiplied 43.5 g directly by Nₐ without dividing by molar mass 17.03! (ضرب الجرامات في أفوجادرو من غير ما يقسم على 17.03)",
        "2.36 × 10²³ inverted moles (17.03 / 43.5 × Nₐ). (عكس القسمة)",
        null,
        "Less than 1 molecule is physically impossible for 43.5 g! (رقم مستحيل فيزيائياً)"
      ]
    },
    {
      id: "z3-12",
      zNum: 12,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Easy",
      ref: "3.4",
      questionEn: "How many moles of hydrogen sulfide (H₂S) are contained in a 49.7-g sample of this gas?",
      options: ["0.686 mol", "1.46 mol", "83.8 mol", "24.7 mol", "2.92 mol"],
      correctIndex: 1,
      whyRightEn: "M(H₂S) = 2(1.008) + 32.07 = 34.08 g/mol. n = 49.7 g / 34.08 g·mol⁻¹ = 1.46 mol.",
      whyRightAr: "الكتلة المولية لـ H₂S هي 2(1.008) + 32.07 = 34.08 g/mol. عدد المولات = 49.7 ÷ 34.08 = 1.46 مول.",
      whyWrong: [
        "0.686 inverted the ratio (34.08 / 49.7). (عكس القانون)",
        null,
        "83.8 added 49.7 + 34.08 instead of dividing! (جمع بدل ما يقسم)",
        "24.7 divided by ~2 (used H₂ molar mass instead of H₂S). (استخدم كتلة H₂ بس)",
        "2.92 mol is 2 × 1.46 (moles of H atoms, not H₂S molecules). (ده عدد مولات ذرات H مش جزيئات H₂S)"
      ]
    },
    {
      id: "z3-13",
      zNum: 13,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Easy",
      ref: "3.4",
      questionEn: "What is the molar mass of ethanol (C₂H₅OH)?",
      options: ["45.06 g/mol", "34.06 g/mol", "46.07 g/mol", "30.03 g/mol", "105.03 g/mol"],
      correctIndex: 2,
      whyRightEn: "C₂H₅OH = C₂H₆O: 2(12.011) + 6(1.008) + 1(15.999) = 24.022 + 6.048 + 15.999 = 46.07 g/mol.",
      whyRightAr: "الإيثانول فيه 2 كربون + 6 هيدروجين (5 + 1!) + 1 أكسجين = 24.02 + 6.05 + 16.00 = 46.07 g/mol.",
      whyWrong: [
        "45.06 forgot the 6th hydrogen atom in the −OH group (counted only 5 H)! (فخ شهير: نسي ذرة H اللي في مجموعة OH!)",
        "34.06 omitted one carbon atom (12.01). (نسي ذرة كربون)",
        null,
        "30.03 omitted the oxygen atom (16.00). (نسي الأكسجين)",
        "105.03 misread or multiplied subscripts incorrectly. (حساب غلط)"
      ]
    },
    {
      id: "z3-14",
      zNum: 14,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Easy",
      ref: "3.4",
      questionEn: "For which compound does 0.256 mole weigh 12.8 g?",
      options: ["C₂H₄O", "CO₂", "CH₃Cl", "C₂H₆", "none of these"],
      correctIndex: 2,
      whyRightEn: "M = m / n = 12.8 g / 0.256 mol = 50.0 g/mol. Comparing molar masses: C₂H₄O = 44.05, CO₂ = 44.01, CH₃Cl = 12.01 + 3(1.008) + 35.45 = 50.49 ≈ 50 g/mol, C₂H₆ = 30.07 → CH₃Cl (C).",
      whyRightAr: "الكتلة المولية = 12.8 ÷ 0.256 = 50.0 g/mol. نراجع الاختيارات: CH₃Cl كتلته 12 + 3 + 35.45 ≈ 50.5 g/mol (الأقرب والمقصود في الكتاب).",
      whyWrong: [
        "M(C₂H₄O) = 44.05 g/mol (0.256 mol weighs 11.3 g). (كتلته 44 مش 50)",
        "M(CO₂) = 44.01 g/mol (0.256 mol weighs 11.3 g). (كتلته 44 مش 50)",
        null,
        "M(C₂H₆) = 30.07 g/mol (0.256 mol weighs 7.70 g). (كتلته 30 مش 50)",
        "Zumdahl keys C (CH₃Cl, ~50 g/mol). (CH₃Cl هي الإجابة المعتمدة)"
      ]
    },
    {
      id: "z3-15",
      zNum: 15,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Easy",
      ref: "3.4",
      questionEn: "Roundup, an herbicide manufactured by Monsanto, has the formula C₃H₈NO₅P. How many moles of molecules are there in a 295.1-g sample of Roundup?",
      options: ["0.5729", "2.137", "1.745", "16.39", "none of these"],
      correctIndex: 2,
      whyRightEn: "M(C₃H₈NO₅P) = 3(12.011) + 8(1.008) + 14.007 + 5(15.999) + 30.974 = 169.07 g/mol. n = 295.1 / 169.07 = 1.745 mol.",
      whyRightAr: "الكتلة المولية = 3(12.01) + 8(1.008) + 14.01 + 5(16.00) + 30.97 = 169.07 g/mol. المولات = 295.1 ÷ 169.07 = 1.745 مول.",
      whyWrong: [
        "0.5729 inverted the division (169.07 / 295.1). (عكس القانون وقسم M على m)",
        "2.137 omitted phosphorus (30.97) from the molar mass! (نسي يحسب الفوسفور في الكتلة المولية)",
        null,
        "16.39 divided by ~18 (wrong molar mass). (كتلة مولية غلط)",
        "1.745 (choice C) is exact to 4 s.f. (اختيار C هو الدقيق)"
      ]
    },
    {
      id: "z3-16",
      zNum: 16,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Moderate",
      ref: "3.4",
      questionEn: "Calculate the molar mass of barium sulfite.",
      options: ["233.40 g/mol", "201.40 g/mol", "354.73 g/mol", "514.87 g/mol", "217.40 g/mol"],
      correctIndex: 4,
      whyRightEn: "Watch the name! Barium sulfITE is BaSO₃ (Ba²⁺ + SO₃²⁻), NOT BaSO₄! M(BaSO₃) = 137.33 + 32.07 + 3(16.00) = 217.40 g/mol.",
      whyRightAr: "خد بالك من الاسم: كبريتيت الباريوم (sulfite) صيغته BaSO₃ مش BaSO₄! الكتلة المولية = 137.33 + 32.07 + 3(16) = 217.40 g/mol.",
      whyWrong: [
        "TRAP! 233.40 g/mol is barium sulfATE (BaSO₄), not sulfITE (BaSO₃)! (فخ شهير: 233.40 ده كبريتات BaSO₄ مش كبريتيت BaSO₃!)",
        "201.40 g/mol is BaSO₂ (missing one oxygen). (ناقص ذرة أكسجين)",
        "354.73 g/mol used Ba₂SO₃ (wrong charge for Ba²⁺). (كتب Ba₂SO₃ غلط)",
        "514.87 g/mol used wrong subscripts. (صيغة غلط)",
        null
      ]
    },
    {
      id: "z3-17",
      zNum: 17,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Moderate",
      ref: "3.4",
      questionEn: "Phosphorus has the molecular formula P₄, and sulfur has the molecular formula S₈. How many grams of phosphorus contain the same number of molecules as 4.23 g of sulfur?",
      options: ["2.04 g", "0.490 g", "4.08 g", "4.23 g", "none of these"],
      correctIndex: 0,
      whyRightEn: "Same number of molecules = same moles of molecules! M(S₈) = 8(32.065) = 256.52 g/mol; n(S₈) = 4.23 / 256.52 = 0.01649 mol. M(P₄) = 4(30.974) = 123.90 g/mol ⇒ m(P₄) = 0.01649 × 123.90 = 2.04 g.",
      whyRightAr: "نفس عدد الجزيئات = نفس عدد المولات! مولات S₈ = 4.23 ÷ (8×32.07) = 0.01649 مول. كتلة P₄ = 0.01649 × (4×30.97) = 2.04 g.",
      whyWrong: [
        null,
        "0.490 g inverted the ratio or miscalculated molar masses. (عكس النسبة)",
        "4.08 g compared single atoms (P vs S) instead of molecules (P₄ vs S₈), doubling the answer! (قارن ذرات بدل جزيئات P₄ وS₈!)",
        "4.23 g would only work if P₄ and S₈ had the same molar mass. (كتلهم المولية مختلفة تماماً)",
        "2.04 g (choice A) is exact. (اختيار A صح)"
      ]
    },
    {
      id: "z3-18",
      zNum: 18,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Moderate",
      ref: "3.4",
      questionEn: "A given sample of a xenon fluoride compound contains molecules of a single type XeFₙ, where n is some whole number. Given that 8.06 × 10²⁰ molecules of XeFₙ weigh 0.227 g, calculate n.",
      options: ["1", "6", "4", "3", "2"],
      correctIndex: 4,
      whyRightEn: "Moles = (8.06 × 10²⁰) / (6.022 × 10²³) = 1.338 × 10⁻³ mol. Molar mass M = 0.227 / 1.338 × 10⁻³ = 169.6 g/mol. Subtract Xe (131.3): mass of F = 169.6 − 131.3 = 38.3 g/mol. Divide by F (19.00): n = 38.3 / 19.00 = 2.02 ≈ 2 (XeF₂).",
      whyRightAr: "المولات = 8.06×10²⁰ ÷ 6.022×10²³ = 1.338×10⁻³ مول ← الكتلة المولية = 0.227 ÷ 1.338×10⁻³ = 169.6 g/mol. نطرح الزينون (131.3) يتبقى 38.3 للفلور ÷ 19 = 2 ← XeF₂.",
      whyWrong: [
        "n = 1 gives M = 150.3 g/mol (too low). (كتلتها 150 بس)",
        "n = 6 (XeF₆) gives M = 245.3 g/mol (too high). (كتلتها 245)",
        "n = 4 (XeF₄) gives M = 207.3 g/mol (too high). (كتلتها 207)",
        "n = 3 gives M = 188.3 g/mol (too high). (كتلتها 188)",
        null
      ]
    },
    {
      id: "z3-19",
      zNum: 19,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Easy",
      ref: "3.4",
      context: "Ca₃(PO₄)₂ + 3 H₂SO₄ → 3 CaSO₄ + 2 H₃PO₄",
      questionEn: "What is the molar mass of Ca₃(PO₄)₂?",
      options: ["310.18 g/mol", "87.05 g/mol", "278.18 g/mol", "215.21 g/mol", "166.02 g/mol"],
      correctIndex: 0,
      whyRightEn: "Ca₃(PO₄)₂ has 3 Ca + 2 P + 8 O: 3(40.08) + 2(30.97) + 8(16.00) = 120.24 + 61.94 + 128.00 = 310.18 g/mol.",
      whyRightAr: "فوسفات الكالسيوم فيها 3 Ca + 2 P + 8 O: 3(40.08) + 2(30.97) + 8(16.00) = 310.18 g/mol.",
      whyWrong: [
        null,
        "87.05 added only 1 Ca + 1 P + 1 O! (جمع ذرة واحدة من كل عنصر)",
        "278.18 subtracted 32 (missed 2 O atoms). (نسي ذرتين أكسجين)",
        "215.21 counted only ONE PO₄ group instead of TWO! (فخ شهير: نسي يضرب مجموعة الفوسفات في 2!)",
        "166.02 counted only 1 Ca + 1 P + 6 O (wrong subscripts). (أخطأ في فك الأقواس)"
      ]
    },
    {
      id: "z3-20",
      zNum: 20,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Moderate",
      ref: "3.4",
      context: "Ca₃(PO₄)₂ + 3 H₂SO₄ → 3 CaSO₄ + 2 H₃PO₄  (M of Ca₃(PO₄)₂ = 310.18 g/mol)",
      questionEn: "How many oxygen atoms are there in 1.75 ng of Ca₃(PO₄)₂?",
      options: ["3.40 × 10¹²", "1.36 × 10¹³", "8.43 × 10¹⁵", "2.72 × 10²²", "2.72 × 10¹³"],
      correctIndex: 4,
      whyRightEn: "1.75 ng = 1.75 × 10⁻⁹ g. Formula units = (1.75 × 10⁻⁹ / 310.18) × 6.022 × 10²³ = 3.398 × 10¹². Each unit has 8 O atoms → 8 × 3.398 × 10¹² = 2.72 × 10¹³ O atoms!",
      whyRightAr: "نحول 1.75 ng لـ 1.75×10⁻⁹ g. عدد الوحدات = (1.75×10⁻⁹ ÷ 310.18) × 6.022×10²³ = 3.40×10¹². نضرب في 8 ذرات أكسجين في الصيغة ← 2.72 × 10¹³ ذرة أكسجين!",
      whyWrong: [
        "3.40 × 10¹² is the number of Ca₃(PO₄)₂ formula units — forgot to multiply by 8 O atoms! (نسي يضرب في 8 ذرات أكسجين)",
        "1.36 × 10¹³ multiplied by 4 O atoms instead of 8 (forgot the subscript 2 outside PO₄!). (ضرب في 4 بدل 8!)",
        "8.43 × 10¹⁵ is an arithmetic error. (غلط حسابي)",
        "2.72 × 10²² forgot to convert ng to g (used 1.75 g instead of 1.75 × 10⁻⁹ g)! (نسي يحوّل من نانوجرام لجرام!)",
        null
      ]
    },
    {
      id: "z3-21",
      zNum: 21,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Easy",
      ref: "3.4",
      questionEn: "What is the mass of a 6.761-mol sample of sodium hydroxide (NaOH)?",
      options: ["40.00 g", "270.4 g", "162.3 g", "5.916 g", "0.1690 g"],
      correctIndex: 1,
      whyRightEn: "M(NaOH) = 22.99 + 16.00 + 1.008 = 40.00 g/mol. m = n × M = 6.761 × 40.00 = 270.4 g.",
      whyRightAr: "الكتلة المولية لـ NaOH = 40.00 g/mol. الكتلة = 6.761 × 40.00 = 270.4 g.",
      whyWrong: [
        "40.00 g is the mass of 1 mole of NaOH, not 6.761 moles. (دي كتلة مول واحد بس)",
        null,
        "162.3 g omitted the oxygen atom (used 24.00 g/mol instead of 40.00). (نسي الأكسجين)",
        "5.916 g divided 40.00 by 6.761 instead of multiplying! (قسم بدل ما يضرب)",
        "0.1690 g divided 6.761 by 40.00 instead of multiplying! (قسم بدل ما يضرب)"
      ]
    },
    {
      id: "z3-22",
      zNum: 22,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Moderate",
      ref: "3.4",
      questionEn: "How many atoms of hydrogen are present in 7.63 g of ammonia (NH₃)?",
      options: ["2.70 × 10²³", "1.52 × 10²⁴", "1.38 × 10²⁵", "8.09 × 10²³", "1.12 × 10²⁰"],
      correctIndex: 3,
      whyRightEn: "n(NH₃) = 7.63 / 17.03 = 0.4480 mol. Each NH₃ has 3 H atoms ⇒ n(H) = 3 × 0.4480 = 1.344 mol H ⇒ atoms = 1.344 × 6.022 × 10²³ = 8.09 × 10²³ H atoms.",
      whyRightAr: "مولات النشادر = 7.63 ÷ 17.03 = 0.448 مول. نضرب في 3 ذرات H في الجزيء = 1.344 مول H × عدد أفوجادرو ← 8.09 × 10²³ ذرة هيدروجين.",
      whyWrong: [
        "2.70 × 10²³ is the number of NH₃ MOLECULES — forgot to multiply by 3 H atoms! (نسي يضرب في 3 ذرات هيدروجين!)",
        "1.52 × 10²⁴ is off by nearly a factor of 2. (ناتج غير صحيح)",
        "1.38 × 10²⁵ multiplied by 17.03 instead of dividing by it. (ضرب في الكتلة المولية بدل ما يقسم)",
        null,
        "1.12 × 10²⁰ has a major power-of-10 error. (خطأ في الأس)"
      ]
    },
    {
      id: "z3-23",
      zNum: 23,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Moderate",
      ref: "3.4",
      questionEn: "The molar mass of the compound formed by potassium and selenium is:",
      options: ["157.2 g/mol", "197.0 g/mol", "118.1 g/mol", "276.0 g/mol", "196.3 g/mol"],
      correctIndex: 0,
      whyRightEn: "K is Group 1A (K⁺) and Se is Group 6A (Se²⁻), so the neutral ionic compound is K₂Se! M(K₂Se) = 2(39.10) + 78.96 = 157.2 g/mol.",
      whyRightAr: "البوتاسيوم +1 والسيلينيوم −2 فالصيغة هي K₂Se! الكتلة المولية = 2(39.10) + 78.96 = 157.2 g/mol.",
      whyWrong: [
        null,
        "197.0 g/mol used KSe₂ (swapped the charges!). (عكس التكافؤات وكتب KSe₂)",
        "118.1 g/mol used KSe (1:1 ratio, ignoring Se²⁻). (كتب KSe ونسي إن السيلينيوم ثنائي)",
        "276.0 g/mol used K₃Se₂. (صيغة غلط)",
        "196.3 g/mol used K₃Se. (صيغة غلط)"
      ]
    },
    {
      id: "z3-24",
      zNum: 24,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Easy",
      ref: "3.4",
      questionEn: "What is the molar mass of cryolite (Na₃AlF₆)?",
      options: ["209.9 g/mol", "185.3 g/mol", "210.0 g/mol", "104.2 g/mol", "68.97 g/mol"],
      correctIndex: 2,
      whyRightEn: "Using Zumdahl's standard 4-s.f. periodic table values (Na = 22.99, Al = 26.98, F = 19.00): 3(22.99) + 26.98 + 6(19.00) = 68.97 + 26.98 + 114.00 = 209.95 → rounds to 210.0 g/mol (ANS: C).",
      whyRightAr: "باستخدام قيم جدول Zumdahl (Na = 22.99, Al = 26.98, F = 19.00): 3(22.99) + 26.98 + 6(19.00) = 209.95 بتتقرّب إلى 210.0 g/mol (إجابة C في مفتاح الكتاب).",
      whyWrong: [
        "209.9 g/mol results from unrounded F = 18.9984 (209.94), but Zumdahl's table rounds F to 19.00 giving 209.95 → 210.0 g/mol. (ملحوظة: بجدول Zumdahl الفلور 19.00 فالناتج 209.95 ← 210.0)",
        "185.3 g/mol missed part of Al or F. (حساب ناقص)",
        null,
        "104.2 g/mol is roughly half the true molar mass. (نص الكتلة المولية)",
        "68.97 g/mol is ONLY the mass of 3 Na atoms! (دي كتلة الـ 3 صوديوم بس!)"
      ]
    },
    {
      id: "z3-25",
      zNum: 25,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Moderate",
      ref: "3.4",
      questionEn: "One molecule of a compound weighs 2.93 × 10⁻²² g. The molar mass of this compound is:",
      options: ["2.06 g/mol", "567 g/mol", "168 g/mol", "176 g/mol", "none of these"],
      correctIndex: 3,
      whyRightEn: "Molar mass = mass of 1 molecule × Nₐ = (2.93 × 10⁻²² g) × (6.022 × 10²³ mol⁻¹) = 176.4 ≈ 176 g/mol.",
      whyRightAr: "الكتلة المولية = كتلة الجزيء الواحد × عدد أفوجادرو = (2.93 × 10⁻²²) × (6.022 × 10²³) = 176 g/mol.",
      whyWrong: [
        "2.06 is way too small (divided instead of multiplying). (ناتج قسمة غلط)",
        "567 g/mol is an arithmetic error (~3× too high). (ناتج غير صحيح)",
        "168 g/mol is an arithmetic error. (ناتج غير صحيح)",
        null,
        "176 g/mol (choice D) is exact to 3 s.f. (اختيار D هو الصح)"
      ]
    },
    {
      id: "z3-26",
      zNum: 26,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Easy",
      ref: "3.4",
      questionEn: "NaHCO₃ is the active ingredient in baking soda. How many grams of oxygen are in 0.52 g of NaHCO₃?",
      options: ["0.099 g", "0.019 g", "6.19 × 10³ g", "0.033 g", "0.30 g"],
      correctIndex: 4,
      whyRightEn: "M(NaHCO₃) = 22.99 + 1.008 + 12.01 + 3(16.00) = 84.01 g/mol. Mass fraction of O = 48.00 / 84.01 = 0.5714. Mass of O = 0.52 g × 0.5714 = 0.297 ≈ 0.30 g.",
      whyRightAr: "الكتلة المولية لـ NaHCO₃ = 84.01 g/mol، وكتلة الأكسجين فيها 3×16 = 48.00 g. إذن كتلة الأكسجين = 0.52 × (48 ÷ 84.01) = 0.30 g.",
      whyWrong: [
        "0.099 g counted only ONE oxygen atom (16/84 × 0.52) instead of THREE! (نسي يضرب الأكسجين في 3!)",
        "0.019 is the moles of O atoms, forgetting to multiply by 16.00 g/mol! (ده عدد مولات O مش الجرامات)",
        "6.19 × 10³ g is larger than the entire 0.52-g sample — impossible! (أكبر من العينة كلها فمستحيل)",
        "0.033 g is an arithmetic error. (غلط حسابي)",
        null
      ]
    },
    {
      id: "z3-27",
      zNum: 27,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Difficult",
      ref: "3.6",
      questionEn: "A compound is composed of element X and hydrogen. Analysis shows the compound to be 80% X by mass, with three times as many hydrogen atoms as X atoms per molecule. Which element is element X?",
      options: ["He", "C", "F", "S", "none of these"],
      correctIndex: 1,
      whyRightEn: "Empirical formula is XH₃ (80% X, 20% H). Mass ratio: M(X) / [3 × 1.008] = 80 / 20 = 4 ⇒ M(X) = 4 × 3.024 = 12.1 g/mol → Carbon (C = 12.01 g/mol; the molecule is ethane, C₂H₆)!",
      whyRightAr: "نسبة الذرات XH₃ (80% X و20% H). إذن كتلة X ÷ (3×1.008) = 80 ÷ 20 = 4 ← الكتلة الذرية لـ X = 4 × 3.024 = 12.1 ← الكربون (C، والجزيء هو الإيثان C₂H₆)!",
      whyWrong: [
        "He (4.00 g/mol) is a noble gas and gives 4 / (4+3) = 57% He, not 80%. (هيدي 57% مش 80%)",
        null,
        "F (19.00 g/mol) gives 19 / (19+3) = 86% F (and F doesn't form FH₃). (هيدي 86%)",
        "S (32.07 g/mol) gives 32 / (32+3) = 91% S. (هيدي 91%)",
        "Carbon (choice B) matches 80.0% exactly (24.02 / 30.07 = 79.9% ≈ 80%). (الكربون بيحقق النسبة بالظبط)"
      ]
    },
    {
      id: "z3-28",
      zNum: 28,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Easy",
      ref: "3.6",
      questionEn: "Which compound contains the highest percent by mass of hydrogen?",
      options: ["HCl", "H₂O", "H₂SO₄", "H₂S", "HF"],
      correctIndex: 1,
      whyRightEn: "Compute %H = (mass H / molar mass) × 100%: H₂O = 2.016/18.02 = 11.2% (highest!), H₂S = 5.92%, HF = 5.04%, HCl = 2.76%, H₂SO₄ = 2.06%.",
      whyRightAr: "نحسب نسبة الهيدروجين بالكتلة في كل واحد: H₂O = 2.016 ÷ 18.02 = 11.2% (الأعلى على الإطلاق!).",
      whyWrong: [
        "HCl has only 1.008 / 36.46 = 2.76% H. (2.76% بس)",
        null,
        "H₂SO₄ has heavy S and 4 O atoms: 2.016 / 98.08 = 2.06% H (lowest!). (2.06% أقل واحدة)",
        "H₂S has heavier S (32) instead of O (16): 2.016 / 34.08 = 5.92% H. (5.92% بس)",
        "HF has only 1 H atom: 1.008 / 20.01 = 5.04% H. (5.04% بس)"
      ]
    },
    {
      id: "z3-29",
      zNum: 29,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Easy",
      ref: "3.6",
      context: "Note: In the attached selected pages PDF, option E was cut off at the page break to Q120, while visible options A–D include the verified exact answer.",
      questionEn: "A substance contains 35.0 g nitrogen, 5.05 g hydrogen, and 60.0 g of oxygen. How many grams of hydrogen are there in a 153-g sample of this substance?",
      options: ["7.72 g", "767 g", "15.4 g", "5.05 g"],
      correctIndex: 0,
      whyRightEn: "Total mass of first sample = 35.0 + 5.05 + 60.0 = 100.05 g. Mass fraction of H = 5.05 / 100.05 = 0.050475. In 153 g: 153 × 0.050475 = 7.72 g.",
      whyRightAr: "إجمالي العينة الأولى = 35.0 + 5.05 + 60.0 = 100.05 g. نسبة H = 5.05 ÷ 100.05 ← في عينة 153 g نضرب: 153 × (5.05 ÷ 100.05) = 7.72 g.",
      whyWrong: [
        null,
        "767 g is larger than the entire 153-g sample (forgot to divide by 100.05)! (أكبر من العينة كلها — نسي يقسم على 100.05!)",
        "15.4 g doubled the answer (2 × 7.72). (ضرب في 2 زيادة)",
        "5.05 g is the H mass in the 100.05-g sample, not in the 153-g sample. (دي كتلة الهيدروجين في العينة الأولى مش التانية)"
      ]
    },
    {
      id: "z3-120",
      zNum: 120,
      chapterId: "ch2",
      topicId: "ch2-stoich",
      dif: "Difficult",
      ref: "3.11",
      context: "Unbalanced: Mg₃N₂(s) + H₂O(l) → Mg(OH)₂(s) + NH₃(g)",
      questionEn: "If this process is 80% efficient, what mass of ammonia (NH₃) can be prepared from 19.0 kg of magnesium nitride (Mg₃N₂)?",
      options: ["2.6 kg NH₃", "6.4 kg NH₃", "5.1 kg NH₃", "3.2 kg NH₃", "15 kg NH₃"],
      correctIndex: 2,
      whyRightEn: "Balance first: Mg₃N₂ + 6 H₂O → 3 Mg(OH)₂ + 2 NH₃. M(Mg₃N₂) = 100.93 g/mol; M(NH₃) = 17.03 g/mol. Theoretical NH₃ = (19.0 kg / 100.93) × 2 × 17.03 = 6.41 kg. At 80% yield: 6.41 × 0.80 = 5.13 ≈ 5.1 kg NH₃.",
      whyRightAr: "نوزن المعادلة: كل 1 مول Mg₃N₂ (100.93) بيدي 2 مول NH₃ (34.06). النظري = 19.0 × (34.06 ÷ 100.93) = 6.41 kg. وبكفاءة 80%: 6.41 × 0.80 = 5.1 kg NH₃.",
      whyWrong: [
        "2.6 kg forgot the coefficient 2 on NH₃ (used 1:1 ratio instead of 1:2). (نسي معامل النشادر 2 في المعادلة الموزونة)",
        "6.4 kg is the 100% THEORETICAL yield — forgot to multiply by 80% efficiency! (نسي يضرب في كفاءة 80%!)",
        null,
        "3.2 kg used a 1:1 ratio AND skipped 80% efficiency. (غلط في الوزن والكفاءة)",
        "15 kg is a gross stoichiometry error. (خطأ حسابي كبير)"
      ]
    },
    {
      id: "z3-121",
      zNum: 121,
      chapterId: "ch2",
      topicId: "ch2-stoich",
      dif: "Easy",
      ref: "3.11",
      questionEn: "True or False: Given the equation 3 A + B → C + D, you react 1 mole of A with 3 moles of B. A is the limiting reactant BECAUSE you have fewer moles of A than B.",
      options: ["True", "False"],
      correctIndex: 1,
      whyRightEn: "False! Although A happens to be limiting here, the REASON stated ('because you have fewer moles of A than B') is WRONG! Fewer moles alone never decides the limiting reactant — you MUST divide by the stoichiometric coefficients (1/3 vs 3/1).",
      whyRightAr: "غلط (False)! صح إن A هنا فعلاً هيخلص الأول، لكن السبب المكتوب ('عشان مولاته أقل من B') سبب غلط علمياً! اللي بيحدد المتفاعل المحدد هو نسبة المولات مقارنة بمعاملات المعادلة الموزونة، مش قلة المولات لوحدها.",
      whyWrong: [
        "Classic conceptual trap! If the equation were A + 4 B → C + D, 1 mol A vs 3 mol B would make B limiting even though A has fewer moles! (فخ مفاهيمي شهير: قلة المولات لوحدها لا تثبت إنه المتفاعل المحدد)",
        null
      ]
    },
    {
      id: "z3-122",
      zNum: 122,
      chapterId: "ch2",
      topicId: "ch2-stoich",
      dif: "Easy",
      ref: "3.11",
      questionEn: "True or False: The reactant with the highest molar mass is always the limiting reactant.",
      options: ["True", "False"],
      correctIndex: 1,
      whyRightEn: "False! Molar mass alone cannot determine the limiting reactant; it depends on initial quantities (masses/moles) AND the stoichiometric coefficients in the balanced equation.",
      whyRightAr: "غلط (False)! الكتلة المولية لوحدها عمرها ما تحدد المتفاعل المحدد؛ لازم تعرف الكميات المتفاعلة ومعاملات المعادلة الموزونة.",
      whyWrong: [
        "You can easily supply a huge excess of a high-molar-mass reactant so that a lighter reactant runs out first. (ممكن نحط كمية فائضة من المادة الأثقل عادي)",
        null
      ]
    },
    {
      id: "z3-123",
      zNum: 123,
      chapterId: "ch2",
      topicId: "ch2-stoich",
      dif: "Easy",
      ref: "3.11",
      questionEn: "True or False: The reactant which, when used up completely, can produce the least amount of product is the limiting reactant.",
      options: ["True", "False"],
      correctIndex: 0,
      whyRightEn: "True! Computing the product formed from each reactant independently and selecting the reactant that yields the SMALLEST amount of product is the exact definition and method for finding the limiting reactant.",
      whyRightAr: "صح (True)! المتفاعل اللي لو اتستهلك بالكامل يطلع أقل كمية من الناتج هو بالظبط المتفاعل المحدد (Limiting reactant).",
      whyWrong: [
        null,
        "That is the exact textbook definition of the limiting reactant. (ده التعريف الدقيق للمتفاعل المحدد)"
      ]
    },
    {
      id: "z3-136",
      zNum: 136,
      chapterId: "ch2",
      topicId: "ch2-isotopes",
      dif: "Moderate",
      ref: "3.2",
      questionEn: "Tellurium consists of 3 common isotopes. Half (0.50) of tellurium atoms have a mass of 127, and another 0.45 of tellurium atoms weigh 128. What is the mass of the remaining isotope? (Atomic mass of Te = 127.6)",
      options: ["126", "127", "129", "130", "131"],
      correctIndex: 3,
      whyRightEn: "Remaining fraction = 1 − 0.50 − 0.45 = 0.05. Set up weighted average: 127.6 = (0.50)(127) + (0.45)(128) + (0.05)(M) ⇒ 127.6 = 63.5 + 57.6 + 0.05M = 121.1 + 0.05M ⇒ M = 6.5 / 0.05 = 130.",
      whyRightAr: "نسبة النظير التالت = 1 − 0.50 − 0.45 = 0.05. نعوّض: 127.6 = (0.50×127) + (0.45×128) + 0.05M = 121.1 + 0.05M ← إذن M = 6.5 ÷ 0.05 = 130.",
      whyWrong: [
        "126 would give average 127.4, too low. (هيدي متوسط 127.4)",
        "127 would give average 127.45, too low. (هيدي 127.45)",
        "129 would give average 127.55, slightly too low. (هيدي 127.55)",
        null,
        "131 would give average 127.65, slightly too high. (هيدي 127.65)"
      ]
    },
    {
      id: "z3-137",
      zNum: 137,
      chapterId: "ch2",
      topicId: "ch2-isotopes",
      dif: "Easy",
      ref: "3.2",
      questionEn: "Magnesium (Z = 12) has an atomic mass of 24.3. There are two isotopes of magnesium — one contains 12 neutrons and the other contains 13 neutrons in the nucleus. What is the fractional abundance of the one that contains 12 neutrons?",
      options: ["0.3", "0.5", "0.67", "0.7", "0.75"],
      correctIndex: 3,
      whyRightEn: "Mg has Z = 12, so the two isotopes have mass numbers A = 12+12 = 24 and A = 12+13 = 25. Let x = fraction of ²⁴Mg: 24.3 = 24x + 25(1 − x) ⇒ x = 25 − 24.3 = 0.7.",
      whyRightAr: "الماغنسيوم Z = 12، إذن النظيرين هم A = 24 (12 نيوترون) وA = 25 (13 نيوترون). 24.3 = 24x + 25(1−x) ← x = 0.7.",
      whyWrong: [
        "0.3 is the fractional abundance of the OTHER isotope (²⁵Mg, with 13 neutrons)! (0.3 دي نسبة نظير 13 نيوترون مش 12!)",
        "0.5 would give an average of 24.5, not 24.3. (هيدي 24.5)",
        "0.67 would give 24.33. (هيدي 24.33)",
        null,
        "0.75 would give 24.25. (هيدي 24.25)"
      ]
    },
    {
      id: "z3-138",
      zNum: 138,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Easy",
      ref: "3.3",
      questionEn: "What is the mass of 9.00 × 10²² atoms of magnesium, Mg (24.31 g/mol)?",
      options: ["0.150 g", "0.363 g", "1.80 g", "3.63 g", "36.3 g"],
      correctIndex: 3,
      whyRightEn: "n = (9.00 × 10²²) / (6.022 × 10²³) = 0.1495 mol. m = 0.1495 × 24.31 = 3.63 g.",
      whyRightAr: "المولات = 9.00×10²² ÷ 6.022×10²³ = 0.1495 مول. الكتلة = 0.1495 × 24.31 = 3.63 g.",
      whyWrong: [
        "0.150 is the number of MOLES, forgetting to multiply by 24.31 g/mol! (ده عدد المولات ونسي يضرب في 24.31)",
        "0.363 g is off by a factor of 10 (decimal error). (خطأ فاصل عشري بـ 10)",
        "1.80 g used Z = 12 instead of atomic mass 24.31! (استخدم العدد الذري 12 بدل الكتلة الذرية 24.31!)",
        null,
        "36.3 g corresponds to 9.00 × 10²³ atoms (10× too large). (أكبر بـ 10 مرات)"
      ]
    },
    {
      id: "z3-139",
      zNum: 139,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Easy",
      ref: "3.4",
      questionEn: "What is the molar mass of tetraphosphorus decaoxide?",
      options: ["140 g/mol", "410 g/mol", "253 g/mol", "204 g/mol", "284 g/mol"],
      correctIndex: 4,
      whyRightEn: "Tetraphosphorus decaoxide = P₄O₁₀ (tetra = 4, deca = 10). M = 4(30.97) + 10(16.00) = 123.9 + 160.0 = 283.9 ≈ 284 g/mol.",
      whyRightAr: "الصيغة هي P₄O₁₀ (tetra = 4، deca = 10). الكتلة المولية = 4(30.97) + 10(16.00) = 283.9 ≈ 284 g/mol.",
      whyWrong: [
        "140 g/mol is roughly P₂O₅ (half of P₄O₁₀, empirical formula). (ده بتاع P₂O₅ مش P₄O₁₀)",
        "410 g/mol swapped the subscripts (P₁₀O₄)! (عكس الأرقام!)",
        "253 g/mol omitted one P atom (P₃O₁₀). (نسي ذرة فوسفور)",
        "204 g/mol misread deca- as 5 (P₄O₅). (اعتبر deca = 5 مش 10)",
        null
      ]
    },
    {
      id: "z3-140",
      zNum: 140,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Moderate",
      ref: "3.4",
      questionEn: "Calculate the number of nitrogen atoms in 240. g of ammonium nitrate (NH₄NO₃).",
      options: [
        "2.01 × 10²³ nitrogen atoms",
        "6.02 × 10²³ nitrogen atoms",
        "1.20 × 10²⁴ nitrogen atoms",
        "1.81 × 10²⁴ nitrogen atoms",
        "3.61 × 10²⁴ nitrogen atoms"
      ],
      correctIndex: 4,
      whyRightEn: "M(NH₄NO₃) = 2(14.01) + 4(1.008) + 3(16.00) = 80.05 g/mol. n = 240 / 80.05 = 3.00 mol NH₄NO₃. Notice TWO N atoms per formula unit (in NH₄⁺ and NO₃⁻)! So n(N) = 6.00 mol → 6.00 × 6.022 × 10²³ = 3.61 × 10²⁴ N atoms.",
      whyRightAr: "الكتلة المولية لـ NH₄NO₃ = 80.05 g/mol ← عدد المولات = 240 ÷ 80.05 = 3 مول. وفي كل صيغة ذرتين نيتروجين (واحدة في NH₄ وواحدة في NO₃) = 6 مول N × أفوجادرو = 3.61 × 10²⁴ ذرة!",
      whyWrong: [
        "2.01 × 10²³ divided Nₐ by 3 instead of multiplying by 6. (قسم بدل ما يضرب)",
        "6.02 × 10²³ is only 1 mole of N atoms. (1 مول بس)",
        "1.20 × 10²⁴ is only 2 moles of N atoms (1 mol NH₄NO₃). (ده بتاع 80 g مش 240 g)",
        "1.81 × 10²⁴ is 3 moles — forgot there are TWO N atoms in NH₄NO₃! (فخ شهير: نسي إن فيه ذرتين نيتروجين في الصيغة!)",
        null
      ]
    },
    {
      id: "z3-141",
      zNum: 141,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Easy",
      ref: "3.4",
      questionEn: "32.0 grams of the element oxygen:",
      options: [
        "contain 6.02 × 10²³ atoms of oxygen",
        "contain 1.204 × 10²⁴ molecules of oxygen",
        "contain the same number of oxygen atoms as 18.0 g of water",
        "contain the same number of oxygen atoms as 36.0 g of water",
        "contain the same number of oxygen atoms as 72.0 g of water"
      ],
      correctIndex: 3,
      whyRightEn: "32.0 g of oxygen = 32.0 / 16.00 = 2.00 mol of O ATOMS (= 1.00 mol O₂ molecules). Each mole of H₂O (18.0 g) has 1 mol O atoms, so 2.00 mol H₂O = 36.0 g H₂O contains the exact same 2.00 mol of O atoms!",
      whyRightAr: "32.0 جرام أكسجين = 2 مول ذرات أكسجين (= 1 مول جزيئات O₂). ولأن كل مول ماء (18 g) فيه 1 مول ذرات O، فـ 2 مول ماء (36.0 g) فيهم نفس الـ 2 مول ذرات أكسجين!",
      whyWrong: [
        "32.0 g contains 2 moles of O ATOMS (1.204 × 10²⁴ atoms), or 1 mole of O₂ MOLECULES — not 6.02 × 10²³ atoms! (32 جرام فيها 6.02×10²³ جزيء O₂ مش ذرة!)",
        "32.0 g O₂ is 1 mole of O₂ molecules (6.02 × 10²³ molecules), not 2 moles! (دول 1 مول جزيئات مش 2)",
        "18.0 g H₂O (1 mol) has only 1 mol of O atoms (16.0 g O), half of 32.0 g. (18 g ماء فيها 16 g أكسجين بس)",
        null,
        "72.0 g H₂O (4 mol) contains 4 mol O atoms (64.0 g O), twice as much. (72 g ماء فيها 4 مول أكسجين)"
      ]
    },
    {
      id: "z3-142",
      zNum: 142,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Easy",
      ref: "3.4",
      questionEn: "Which of the following samples contains the greatest number of moles of carbon atoms?",
      options: [
        "58 g of C₄H₁₀",
        "46 g of C₂H₅OH",
        "44 g of CO₂",
        "180 g of C₆H₁₂O₆",
        "all contain the same number of moles of carbon atoms"
      ],
      correctIndex: 3,
      whyRightEn: "Every sample is ~1.0 mol of compound (M = 58.1, 46.1, 44.0, 180.2 g/mol respectively). Moles of C atoms = 1.0 × (number of C in formula): C₄H₁₀ = 4, C₂H₅OH = 2, CO₂ = 1, C₆H₁₂O₆ = 6 mol C (greatest!).",
      whyRightAr: "كل عينة من الأربعة بتساوي 1 مول من المركب، إذن مولات ذرات الكربون = عدد ذرات C في الصيغة: الجلوكوز C₆H₁₂O₆ فيه 6 مول كربون (الأكبر!).",
      whyWrong: [
        "1 mol C₄H₁₀ gives 4 mol C atoms (< 6). (4 مول بس)",
        "1 mol C₂H₅OH gives 2 mol C atoms (< 6). (2 مول بس)",
        "1 mol CO₂ gives only 1 mol C atom (< 6). (1 مول بس)",
        null,
        "They contain the same moles of MOLECULES (1 mol each), NOT the same moles of carbon ATOMS! (متساويين في مولات الجزيئات مش ذرات الكربون!)"
      ]
    },
    {
      id: "z3-143",
      zNum: 143,
      chapterId: "ch2",
      topicId: "ch2-mole",
      dif: "Moderate",
      ref: "3.7",
      questionEn: "An unknown molecule is found to consist of 24.2% carbon by mass, 4.0% hydrogen by mass, and the remaining mass is due to chlorine. What is the molecular formula of the molecule given that the molar mass is found to be approximately 150?",
      options: ["CH₂Cl", "C₂H₄Cl₂", "CH₂Cl₄", "C₃H₆Cl₃", "C₆H₁₀Cl₂"],
      correctIndex: 3,
      whyRightEn: "%Cl = 100 − 24.2 − 4.0 = 71.8%. In 100 g: C = 24.2/12.01 = 2.015; H = 4.0/1.008 = 3.97; Cl = 71.8/35.45 = 2.025 → ratio 1:2:1 → empirical CH₂Cl (49.48 g/mol). n = 150 / 49.48 ≈ 3 → C₃H₆Cl₃.",
      whyRightAr: "نسبة Cl = 71.8%. بحساب المولات في 100g تطلع نسبة C:H:Cl = 1:2:1 يعني الصيغة الأولية CH₂Cl (49.48 g/mol). المضاعف n = 150 ÷ 49.48 = 3 ← C₃H₆Cl₃.",
      whyWrong: [
        "CH₂Cl is the EMPIRICAL formula (molar mass ≈ 49.5 g/mol), not ~150! (دي الصيغة الأولية بس)",
        "C₂H₄Cl₂ has molar mass ≈ 99 g/mol (n = 2), too low for 150. (كتلتها 99 مش 150)",
        "CH₂Cl₄ does not match the 1:2:1 mole ratio (and C can't make 6 bonds!). (مبتحققش النسبة 1:2:1)",
        null,
        "C₆H₁₀Cl₂ does not match the 1:2:1 empirical ratio (24.2% C vs ~47% C here). (مبتحققش النسب المئوية)"
      ]
    },
    {
      id: "z3-144",
      zNum: 144,
      chapterId: "ch2",
      topicId: "ch2-stoich",
      dif: "Moderate",
      ref: "3.9",
      questionEn: "Balance this equation using the smallest possible integers: S + HNO₃ → H₂SO₄ + NO₂ + H₂O. What is the coefficient of water?",
      options: ["1", "2", "4", "6", "10"],
      correctIndex: 1,
      whyRightEn: "Balanced equation: 1 S + 6 HNO₃ → 1 H₂SO₄ + 6 NO₂ + 2 H₂O. Atom check: 1 S, 6 H (2+4), 6 N, 18 O (4+12+2) on both sides ⇒ coefficient of H₂O = 2.",
      whyRightAr: "المعادلة الموزونة: S + 6 HNO₃ → H₂SO₄ + 6 NO₂ + 2 H₂O (1 S و6 H و6 N و18 O في الطرفين) ← معامل الماء = 2.",
      whyWrong: [
        "1 H₂O gives 4 H (requiring 4 HNO₃ = 12 O vs 13 O on right — unbalanced!). (مش موزونة للأكسجين)",
        null,
        "4 H₂O corresponds to doubling the entire balanced equation (not smallest integers). (ده ضعف أصغر أعداد صحيحة)",
        "6 is the coefficient of HNO₃ and NO₂, not H₂O. (6 ده معامل HNO₃ وNO₂)",
        "10 is completely unbalanced. (غير موزونة)"
      ]
    },
    {
      id: "z3-145",
      zNum: 145,
      chapterId: "ch2",
      topicId: "ch2-stoich",
      dif: "Moderate",
      ref: "3.9",
      context: "Note: In the attached selected pages PDF, option E and the printed key were cut off at the page break to Ch. 7, while visible options A–D include the verified exact answer.",
      questionEn: "Balance this equation using the smallest possible integers: NO + NH₃ → N₂ + H₂O. What is the coefficient of the water?",
      options: ["1", "2", "3", "6"],
      correctIndex: 3,
      whyRightEn: "Balance H first: 2 NH₃ → 3 H₂O requires 3 NO, giving 5 N atoms (odd for N₂!). Double everything to get smallest whole integers: 6 NO + 4 NH₃ → 5 N₂ + 6 H₂O. Check: 10 N, 6 O, 12 H on both sides ⇒ coefficient of H₂O = 6.",
      whyRightAr: "لما نوزن H بـ 2 NH₃ ← 3 H₂O هنحتاج 3 NO فيطلع 5 ذرات نيتروجين (فردي على N₂!). نضرب المعادلة كلها في 2 ← 6 NO + 4 NH₃ → 5 N₂ + 6 H₂O ← معامل الماء = 6!",
      whyWrong: [
        "1 H₂O cannot balance the 3 H atoms in NH₃. (مش موزونة للهيدروجين)",
        "2 H₂O gives 4 H, which cannot balance NH₃ in whole numbers. (مش موزونة)",
        "3 H₂O leads to 2.5 N₂ (fractional coefficient!), so you must double it to 6! (فخ شهير: 3 ماء بتطلع 2.5 N₂ فلازم نضرب المعادلة كلها في 2 فتبقى 6!)",
        null
      ]
    }
  ]
};