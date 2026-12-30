/* =========================================================
   General Chemistry I — 60-Question Comprehensive Final Exam
   ⭐ By Gpa 4 | 100% Multiple Choice (60 MCQs × 1 Mark = 60 Marks)
   Duration: 120 Minutes (2 Hours)
   Every question includes full option-by-option rationales
   (why the right option is correct AND why every wrong option fails).
   ========================================================= */

window.CHEM_DATA = window.CHEM_DATA || {};

window.CHEM_DATA.finalExam = {
  titleEn: "General Chemistry I — Comprehensive Final Exam Simulator (60 MCQs)",
  titleAr: "محاكي الامتحان النهائي الشامل — 60 سؤال اختيار من متعدد (MCQ)",
  durationMinutes: 120,
  totalQuestions: 60,
  totalMarks: 60,
  questions: [
    // ==================== CHAPTER 1 (Q1 – Q8) ====================
    {
      id: "fin-1",
      type: "mcq",
      marks: 1,
      chapterId: "ch1",
      topicId: "ch1-class",
      source: "Final Revision F4 Q1",
      questionEn: "Which of the following is a chemical compound?",
      options: ["Air", "H₂", "NaCl", "Brass"],
      correctIndex: 2,
      whyRightEn: "NaCl is a pure substance composed of two different elements (Na and Cl) chemically combined in a fixed 1:1 ratio.",
      whyRightAr: "ملح الطعام NaCl مادة نقية بتتكون من عنصرين مختلفين متحدين كيميائياً بنسبة ثابتة، يعني مركب (Compound).",
      whyWrong: [
        "Air is a homogeneous mixture of gases (N₂, O₂, Ar, CO₂), separable physically. O₂ itself is a molecular element, not a compound, because it contains only oxygen atoms; a compound contains atoms of at least two different elements. (الهواء مخلوط متجانس مش مركب. وخلي بالك: O₂ عنصر جزيئي مش مركب لأنه مكوّن من ذرات أكسجين بس؛ المركب لازم يحتوي على نوعين مختلفين من العناصر على الأقل.)",
        "H₂ contains only one kind of atom, so it is a molecular element. (H₂ عنصر لأنه نوع واحد من الذرات)",
        null,
        "Brass (Cu–Zn) is a substitutional alloy (homogeneous mixture), not a compound. (النحاس الأصفر سبيكة/مخلوط متجانس)"
      ]
    },
    {
      id: "fin-2",
      type: "mcq",
      marks: 1,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      source: "Final Revision F4 Q2 | Lectures Slide 22",
      questionEn: "How many significant figures are in the measured value 105.0020?",
      options: ["4", "5", "6", "7"],
      correctIndex: 3,
      whyRightEn: "All non-zero digits (1, 5, 2), all captive zeros between non-zero digits (0, 0, 0), and the trailing zero after the decimal point (0) are significant → 7 s.f.",
      whyRightAr: "كل الأرقام غير الصفرية والأصفار اللي في النص والصفر الأخير بعد العلامة العشرية بيتعدّوا = 7 أرقام معنوية.",
      whyWrong: [
        "4 drops three significant zeros (both captive and trailing). (ده أهمل 3 أصفار معنوية)",
        "5 drops two significant zeros. (أهمل صفرين معنويين)",
        "6 forgets that trailing zeros to the right of a decimal point ARE significant. (نسي إن الصفر الأخير بعد العلامة العشرية بيتعد)",
        null
      ]
    },
    {
      id: "fin-3",
      type: "mcq",
      marks: 1,
      chapterId: "ch1",
      topicId: "ch1-si",
      source: "Final Revision F4 Q3 | Lectures Slide 15",
      questionEn: "One picometre (1 pm) is equal to:",
      options: ["10⁻⁹ m", "10⁻¹² m", "10⁻¹⁵ m", "10¹² m"],
      correctIndex: 1,
      whyRightEn: "By SI prefix definitions, pico (p) = 10⁻¹², so 1 pm = 10⁻¹² m (and 1 m = 10¹² pm).",
      whyRightAr: "بادئة pico (p) معناها 10⁻¹²، يعني 1 pm = 10⁻¹² m.",
      whyWrong: [
        "10⁻⁹ m is 1 nanometre (1 nm), not 1 pm. (10⁻⁹ ده النانومتر)",
        null,
        "10⁻¹⁵ m is 1 femtometre (1 fm). (10⁻¹⁵ ده الفيمتومتر)",
        "10¹² m is 1 terametre (1 Tm); 1 m equals 10¹² pm, not the reverse. (ده عكس التحويل، 10¹² يعني تيرا)"
      ]
    },
    {
      id: "fin-4",
      type: "mcq",
      marks: 1,
      chapterId: "ch1",
      topicId: "ch1-si",
      source: "Zumdahl Ch.1 Q6",
      questionEn: "Which of the following metric relationships is INCORRECT?",
      options: [
        "1 microliter = 10⁻⁶ liters",
        "1 gram = 10³ kilograms",
        "10³ milliliters = 1 liter",
        "1 gram = 10² centigrams"
      ],
      correctIndex: 1,
      whyRightEn: "A kilogram is LARGER than a gram (1 kg = 10³ g), so 1 g = 10⁻³ kg, NOT 10³ kg.",
      whyRightAr: "الكيلوجرام أكبر من الجرام (1 kg = 1000 g)، فالجرام يساوي 10⁻³ kg مش 10³ kg!",
      whyWrong: [
        "Correct: micro (μ) = 10⁻⁶, so 1 μL = 10⁻⁶ L. (علاقة صحيحة)",
        null,
        "Correct: milli (m) = 10⁻³, so 1000 mL = 1 L. (علاقة صحيحة)",
        "Correct: centi (c) = 10⁻², so 1 g = 100 cg. (علاقة صحيحة)"
      ]
    },
    {
      id: "fin-5",
      type: "mcq",
      marks: 1,
      chapterId: "ch1",
      topicId: "ch1-si",
      source: "Zumdahl Ch.1 Q105 | YOVEX Review §1.3",
      questionEn: "Which of the following quantities has a different value on the moon compared to Earth?",
      options: ["Mass", "Weight", "Time", "Number of moles"],
      correctIndex: 1,
      whyRightEn: "Weight is the gravitational force acting on an object and changes with gravity (smaller on the moon), whereas mass measures inertia and stays constant everywhere.",
      whyRightAr: "الوزن (Weight) هو قوة جذب الجاذبية فبيتغير على القمر، بينما الكتلة (Mass) وعدد المولات ثابتين في أي مكان.",
      whyWrong: [
        "Mass measures resistance to change in motion (inertia) and does not depend on gravity. (الكتلة ثابتة لا تتغير بالجاذبية)",
        null,
        "Time duration of an event is independent of lunar vs. terrestrial gravity here. (الزمن مش بيتغير بالمعنى الكيميائي)",
        "Moles count the number of particles, which stays identical anywhere. (عدد المولات مجرد عدّ للجسيمات فثابت)"
      ]
    },
    {
      id: "fin-6",
      type: "mcq",
      marks: 1,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      source: "Zumdahl Ch.1 Q34",
      questionEn: "Consider the measured numbers 23.68 and 4.12. Their SUM should be reported with ___ significant figures, and their PRODUCT with ___ significant figures.",
      options: ["3, 3", "4, 4", "3, 4", "4, 3"],
      correctIndex: 3,
      whyRightEn: "Sum: 23.68 (2 d.p.) + 4.12 (2 d.p.) = 27.80 (keep 2 d.p. → 4 s.f.). Product: 23.68 (4 s.f.) × 4.12 (3 s.f.) = 97.56... → keep fewest s.f. (3 s.f. = 97.6).",
      whyRightAr: "في الجمع: 23.68 + 4.12 = 27.80 (خانتين عشريتين ← 4 أرقام معنوية). في الضرب: أقل عدد أرقام معنوية هو 3 (عند 4.12) ← 3 أرقام معنوية.",
      whyWrong: [
        "3 for the sum mistakenly applies the multiplication rule instead of counting decimal places. (استخدم قاعدة الضرب للجمع وده غلط)",
        "4 for the product ignores that 4.12 has only 3 significant figures. (4.12 فيها 3 أرقام معنوية بس مش 4)",
        "Swapped the two rules! (عكس القاعدتين)",
        null
      ]
    },
    {
      id: "fin-7",
      type: "mcq",
      marks: 1,
      chapterId: "ch1",
      topicId: "ch1-si",
      source: "Zumdahl Ch.1 Q109",
      questionEn: "A wavelength of red light is measured at 655 nm. What is this wavelength expressed in centimetres (cm)?",
      options: ["6.55 cm", "0.00655 cm", "6.55 × 10⁻⁵ cm", "6.55 × 10⁻⁷ cm"],
      correctIndex: 2,
      whyRightEn: "655 nm × (10⁻⁹ m / 1 nm) × (10² cm / 1 m) = 655 × 10⁻⁷ cm = 6.55 × 10⁻⁵ cm.",
      whyRightAr: "بنحول من nm لـ m (×10⁻⁹) ثم لـ cm (×10²)، يعني نضرب في 10⁻⁷: 655 × 10⁻⁷ = 6.55 × 10⁻⁵ cm.",
      whyWrong: [
        "6.55 cm only divided by 100, far too large for visible light wavelength. (رقم ضخم جداً)",
        "0.00655 cm = 6.55 × 10⁻³ cm (off by 10²). (ناقص أس 10⁻²)",
        null,
        "6.55 × 10⁻⁷ is the wavelength in METRES (m), forgetting to multiply by 100 to convert to cm! (ده بالمتر مش بالسنتيمتر!)"
      ]
    },
    {
      id: "fin-8",
      type: "mcq",
      marks: 1,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      source: "Zumdahl Ch.1 Q107",
      questionEn: "Calculate 5.1234 + (0.033 ÷ 1.650) and report the result to the correct number of significant figures:",
      options: ["5.1", "5.14", "5.143", "5.1434"],
      correctIndex: 2,
      whyRightEn: "Order of operations: first 0.033 (2 s.f.) ÷ 1.650 (4 s.f.) = 0.020 (2 s.f. = 3 decimal places). Then 5.1234 (4 d.p.) + 0.020 (3 d.p.) = 5.1434 → round to 3 d.p. = 5.143.",
      whyRightAr: "الأول نقسم 0.033 ÷ 1.650 = 0.020 (رقمين معنويين يعني 3 خانات عشرية). نجمع 5.1234 + 0.020 = 5.1434، وبأقل خانات عشرية (3) تبقى 5.143.",
      whyWrong: [
        "5.1 mistakenly rounded the final sum to 2 s.f. instead of tracking decimal places in addition. (استخدم قاعدة القسمة على الجمع النهائي)",
        "5.14 keeps only 2 d.p., even though 0.020 has 3 d.p. (0.020 فيها 3 خانات عشرية مش 2)",
        null,
        "5.1434 keeps 4 d.p., ignoring that 0.020 is only precise to the thousandths place (3 d.p.). (الخانة الرابعة غير مؤكدة)"
      ]
    },

    // ==================== CHAPTER 2 (Q9 – Q17) ====================
    {
      id: "fin-9",
      type: "mcq",
      marks: 1,
      chapterId: "ch2",
      topicId: "ch2-isotopes",
      source: "Final Revision F4 Q5",
      questionEn: "How many neutrons are present in an atom of ⁸⁰₃₄Se?",
      options: ["34", "46", "80", "114"],
      correctIndex: 1,
      whyRightEn: "Neutrons N = A − Z = 80 − 34 = 46.",
      whyRightAr: "عدد النيوترونات = العدد الكتلي A − العدد الذري Z = 80 − 34 = 46.",
      whyWrong: [
        "34 is the atomic number Z (protons), not neutrons. (34 ده عدد البروتونات)",
        null,
        "80 is the mass number A (protons + neutrons combined). (80 ده مجموع البروتونات والنيوترونات)",
        "114 erroneously added A + Z instead of subtracting A − Z. (جمع بدل ما يطرح)"
      ]
    },
    {
      id: "fin-10",
      type: "mcq",
      marks: 1,
      chapterId: "ch2",
      topicId: "ch2-mole",
      source: "Final Revision F4 Q6",
      questionEn: "How many moles of water (H₂O, M = 18.02 g/mol) are in 36.0 g of water?",
      options: ["1.00 mol", "2.00 mol", "3.00 mol", "36.0 mol"],
      correctIndex: 1,
      whyRightEn: "n = m / M = 36.0 g / 18.02 g·mol⁻¹ = 1.998 ≈ 2.00 mol.",
      whyRightAr: "عدد المولات = الكتلة ÷ الكتلة المولية = 36.0 ÷ 18.02 = 2.00 مول.",
      whyWrong: [
        "1.00 mol of water has a mass of 18.02 g, not 36.0 g. (1 مول = 18 جرام بس)",
        null,
        "3.00 mol of water weighs ~54.1 g. (3 مول = 54 جرام)",
        "36.0 is the mass in grams, not the number of moles. (ده الكتلة بالجرام مش المولات)"
      ]
    },
    {
      id: "fin-11",
      type: "mcq",
      marks: 1,
      chapterId: "ch2",
      topicId: "ch2-discoveries",
      source: "Final Revision F4 Q7 | Lectures Slide 47",
      questionEn: "Ernest Rutherford's gold-foil alpha-scattering experiment directly revealed the existence of the:",
      options: ["Electron", "Neutron", "Nucleus", "Isotope"],
      correctIndex: 2,
      whyRightEn: "Because a tiny fraction of positive α-particles deflected at huge angles or bounced back, Rutherford concluded all positive charge and most mass sit in a tiny dense nucleus.",
      whyRightAr: "انحراف وارتداد عدد قليل جداً من جسيمات ألفا الموجبة أثبت وجود نواة صغيرة وكثيفة وموجبة الشحنة في مركز الذرة.",
      whyWrong: [
        "The electron was discovered by J. J. Thomson using a cathode-ray tube. (الإلكترون اكتشفه طومسون)",
        "The neutron was discovered later by J. Chadwick using beryllium bombardment. (النيوترون اكتشفه شادويك)",
        null,
        "Isotopes were not the discovery of Rutherford's gold-foil experiment. (النظائر مش اكتشاف تجربة رقاقة الذهب)"
      ]
    },
    {
      id: "fin-12",
      type: "mcq",
      marks: 1,
      chapterId: "ch2",
      topicId: "ch2-isotopes",
      source: "Zumdahl Ch.2 Q35",
      questionEn: "What are the numbers of protons, neutrons, and electrons in ³⁹₁₉K⁺?",
      options: [
        "19 p, 20 n, 20 e",
        "19 p, 20 n, 19 e",
        "19 p, 20 n, 18 e",
        "20 p, 19 n, 18 e"
      ],
      correctIndex: 2,
      whyRightEn: "Z = 19 protons; N = 39 − 19 = 20 neutrons; for a 1+ cation, e⁻ = 19 − 1 = 18 electrons.",
      whyRightAr: "البروتونات = 19، النيوترونات = 39 − 19 = 20، والإلكترونات = 19 − 1 (لأنه كاتيون +1 فقد إلكترون) = 18.",
      whyWrong: [
        "20 electrons would give a 1− anion (K⁻), not K⁺. (20 إلكترون لو كسب إلكترون مش فقد)",
        "19 electrons describes a neutral K atom, ignoring the 1+ charge. (ده للذرة المتعادلة ونسي الشحنة +1)",
        null,
        "Swapped protons (19) and neutrons (20); Z = 19 is always protons. (عكس البروتونات والنيوترونات)"
      ]
    },
    {
      id: "fin-13",
      type: "mcq",
      marks: 1,
      chapterId: "ch2",
      topicId: "ch2-dalton",
      source: "Zumdahl Ch.2 Q8",
      questionEn: "A sample of compound X contains 5.0 g O, 10.0 g C, and 20.0 g N. By the Law of Definite Proportions, a 70.0 g sample of X should contain how many grams of carbon?",
      options: ["10.0 g", "15.0 g", "20.0 g", "35.0 g"],
      correctIndex: 2,
      whyRightEn: "Total mass of first sample = 5.0 + 10.0 + 20.0 = 35.0 g. Since 70.0 g is exactly 2× as large, the mass of C doubles from 10.0 g to 20.0 g (constant mass fraction = 10/35).",
      whyRightAr: "مجموع كتل العينة الأولى = 5 + 10 + 20 = 35 جرام. العينة التانية 70 جرام يعني الضعف بالظبط، فكتلة الكربون تتضاعف من 10 لـ 20 جرام.",
      whyWrong: [
        "10.0 g is the carbon mass in the 35.0 g sample, not the 70.0 g sample. (دي كتلة الكربون في عينة 35 جرام)",
        "15.0 g does not preserve the 10.0 / 35.0 mass ratio. (مبيحافظش على النسبة الثابتة)",
        null,
        "35.0 g would be 50% carbon, whereas compound X is 10/35 = 28.6% carbon. (35 جرام يعني النص وده غلط)"
      ]
    },
    {
      id: "fin-14",
      type: "mcq",
      marks: 1,
      chapterId: "ch2",
      topicId: "ch2-isotopes",
      source: "Zumdahl Ch.3 Q1",
      questionEn: "The average atomic mass of rhenium (Z = 75) is 186.2 u. Given that 37.1% of natural rhenium is ¹⁸⁵Re, what is the other stable isotope?",
      options: ["¹⁸³₇₅Re", "¹⁸⁷₇₅Re", "¹⁸⁹₇₅Re", "¹⁹⁰₇₅Re"],
      correctIndex: 1,
      whyRightEn: "Other abundance = 100% − 37.1% = 62.9%. 186.2 = (0.371)(185) + (0.629)(M) ⇒ M = (186.2 − 68.64) / 0.629 = 186.9 ≈ 187 → ¹⁸⁷₇₅Re.",
      whyRightAr: "نسبة النظير التاني = 62.9%. نعوّض: 186.2 = (0.371×185) + (0.629×M) ← M ≈ 187 يعني النظير ¹⁸⁷₇₅Re.",
      whyWrong: [
        "¹⁸³Re is lighter than 185, which would make the average below 185, not 186.2! (نظير أخف من 185 هيخلي المتوسط أقل من 185)",
        null,
        "¹⁸⁹Re with 62.9% abundance would push the average up to ~187.5 u. (هيدي متوسط أعلى من 186.2)",
        "¹⁹⁰Re with 62.9% abundance would give an average of ~188.1 u. (هيدي متوسط كبير جداً)"
      ]
    },
    {
      id: "fin-15",
      type: "mcq",
      marks: 1,
      chapterId: "ch2",
      topicId: "ch2-mole",
      source: "Zumdahl Ch.3 Q138",
      questionEn: "What is the mass in grams of 9.00 × 10²² atoms of magnesium (Mg, M = 24.31 g/mol)?",
      options: ["0.150 g", "0.363 g", "3.63 g", "36.3 g"],
      correctIndex: 2,
      whyRightEn: "n = (9.00 × 10²²) / (6.022 × 10²³) = 0.1495 mol. Mass m = n × M = 0.1495 × 24.31 = 3.63 g.",
      whyRightAr: "المولات = (9.00 × 10²²) ÷ (6.022 × 10²³) = 0.1495 مول. الكتلة = 0.1495 × 24.31 = 3.63 جرام.",
      whyWrong: [
        "0.150 is the number of MOLES, forgetting to multiply by the molar mass 24.31 g/mol. (0.15 ده عدد المولات ونسي يضرب في الكتلة المولية)",
        "0.363 g is off by a factor of 10 (decimal error with 10²² vs 10²³). (خطأ في الأس بفاصل 10)",
        null,
        "36.3 g corresponds to 1.50 mol (9.00 × 10²³ atoms), 10× too large. (ده بتاع 9.00 × 10²³ ذرة مش 10²²)"
      ]
    },
    {
      id: "fin-16",
      type: "mcq",
      marks: 1,
      chapterId: "ch2",
      topicId: "ch2-mole",
      source: "Zumdahl Ch.3 Q142",
      questionEn: "Which of the following samples contains the GREATEST number of moles of carbon atoms?",
      options: [
        "58 g of C₄H₁₀ (M = 58.1 g/mol)",
        "46 g of C₂H₅OH (M = 46.1 g/mol)",
        "44 g of CO₂ (M = 44.0 g/mol)",
        "180 g of C₆H₁₂O₆ (M = 180.2 g/mol)"
      ],
      correctIndex: 3,
      whyRightEn: "Each sample equals ~1.0 mol of compound, so moles of C atoms = 1.0 × (C subscript): C₄H₁₀ gives 4 mol C, C₂H₅OH gives 2 mol C, CO₂ gives 1 mol C, and C₆H₁₂O₆ gives 6 mol C (greatest!).",
      whyRightAr: "كل عينة بتساوي 1 مول من المركب، إذن مولات ذرات الكربون = عدد ذرات C في الصيغة: الجلوكوز C₆H₁₂O₆ فيه 6 مول كربون (الأكبر!).",
      whyWrong: [
        "1 mol C₄H₁₀ has 4 mol C atoms, less than 6 mol in C₆H₁₂O₆. (فيه 4 مول كربون بس)",
        "1 mol C₂H₅OH has 2 mol C atoms. (فيه 2 مول كربون بس)",
        "1 mol CO₂ has only 1 mol C atom. (فيه 1 مول كربون بس)",
        null
      ]
    },
    {
      id: "fin-17",
      type: "mcq",
      marks: 1,
      chapterId: "ch2",
      topicId: "ch2-stoich",
      source: "Zumdahl Ch.3 Q144",
      questionEn: "Balance the equation using the smallest whole-number integers: S + HNO₃ → H₂SO₄ + NO₂ + H₂O. What is the coefficient of H₂O?",
      options: ["1", "2", "4", "6"],
      correctIndex: 1,
      whyRightEn: "Balanced equation: 1 S + 6 HNO₃ → 1 H₂SO₄ + 6 NO₂ + 2 H₂O. Check: 1 S, 6 H (2+4), 6 N, 18 O (4+12+2) on both sides. Coefficient of H₂O = 2.",
      whyRightAr: "المعادلة الموزونة: S + 6 HNO₃ → H₂SO₄ + 6 NO₂ + 2 H₂O (راجِع كل ذرة: 1 S و6 H و6 N و18 O في الطرفين). معامل الماء = 2.",
      whyWrong: [
        "With 1 H₂O, H on the right is 4 (requiring 4 HNO₃), which gives 12 O on the left vs. 13 O on the right (unbalanced). (الأكسجين والهيدروجين مش بيتوزنوا مع 1)",
        null,
        "4 H₂O corresponds to doubling the entire balanced equation (not smallest integers). (ده ضعف أصغر أعداد صحيحة)",
        "6 is the coefficient of HNO₃ and NO₂, not H₂O. (6 ده معامل HNO₃ وNO₂ مش الماء)"
      ]
    },

    // ==================== CHAPTER 3 (Q18 – Q26) ====================
    {
      id: "fin-18",
      type: "mcq",
      marks: 1,
      chapterId: "ch3",
      topicId: "ch3-bohr",
      source: "Final Revision F4 Q9",
      questionEn: "In the atomic emission spectrum of hydrogen, all lines in the visible Balmer series end at which principal energy level?",
      options: ["n = 1", "n = 2", "n = 3", "n = 4"],
      correctIndex: 1,
      whyRightEn: "The Balmer series consists of electronic transitions ending at n₁ = 2 (from n₂ = 3, 4, 5, 6...), producing the visible hydrogen lines.",
      whyRightAr: "سلسلة بالمر (الضوء المرئي) كل انتقالاتها بتنتهي عند المستوى n = 2.",
      whyWrong: [
        "n = 1 is the Lyman series (ultraviolet). (n = 1 دي سلسلة ليمان في UV)",
        null,
        "n = 3 is the Paschen series (near infrared). (n = 3 دي سلسلة باشن في IR)",
        "n = 4 is the Brackett series (infrared). (n = 4 دي سلسلة براكت في IR)"
      ]
    },
    {
      id: "fin-19",
      type: "mcq",
      marks: 1,
      chapterId: "ch3",
      topicId: "ch3-quantum",
      source: "Final Revision F4 Q10",
      questionEn: "What is the total number of atomic orbitals in the principal shell with n = 3?",
      options: ["3", "5", "9", "18"],
      correctIndex: 2,
      whyRightEn: "Total orbitals in shell n = n² = 3² = 9 (one 3s + three 3p + five 3d = 9).",
      whyRightAr: "عدد الأوربيتالات في المستوى n يساوي n² = 3² = 9 (واحد 3s + تلاتة 3p + خمسة 3d).",
      whyWrong: [
        "3 is the number of subshells (3s, 3p, 3d), not orbitals. (3 ده عدد المستويات الفرعية بس)",
        "5 is the number of orbitals in the 3d subshell alone. (5 ده بتاع 3d لوحده)",
        null,
        "18 is the maximum number of ELECTRONS (2n²), not orbitals. (18 ده أقصى عدد إلكترونات مش أوربيتالات)"
      ]
    },
    {
      id: "fin-20",
      type: "mcq",
      marks: 1,
      chapterId: "ch3",
      topicId: "ch3-config",
      source: "Final Revision F4 Q11 | Zumdahl Ch.7 Q168",
      questionEn: "What is the correct ground-state electron configuration for Copper (Cu, Z = 29)?",
      options: ["[Ar] 4s² 3d⁹", "[Ar] 4s¹ 3d¹⁰", "[Ar] 3d¹¹", "[Ar] 4s² 4p⁹"],
      correctIndex: 1,
      whyRightEn: "Cu is an Aufbau exception: promoting one 4s electron into 3d gives a completely filled 3d¹⁰ subshell with extra stability → [Ar] 4s¹ 3d¹⁰.",
      whyRightAr: "النحاس (29) استثناء مشهور: بينتقل إلكترون من 4s إلى 3d عشان يبقى تام الامتلاء وأكثر استقراراً ← [Ar] 4s¹ 3d¹⁰.",
      whyWrong: [
        "[Ar] 4s² 3d⁹ is the naive expected configuration, NOT the actual ground state of Cu. (ده التوزيع المتوقع الغلط؛ النحاس استثناء)",
        null,
        "A d subshell holds a maximum of 10 electrons, never 11! (المستوى الفرعي d أقصاه 10 إلكترونات بس)",
        "A p subshell holds a maximum of 6 electrons, never 9, and 3d fills before 4p. (المستوى p أقصاه 6 إلكترونات بس)"
      ]
    },
    {
      id: "fin-21",
      type: "mcq",
      marks: 1,
      chapterId: "ch3",
      topicId: "ch3-emr",
      source: "Final Revision F4 Q12",
      questionEn: "As the wavelength (λ) of electromagnetic radiation increases, the energy (E) of each photon:",
      options: ["Increases", "Decreases", "Remains constant", "Doubles"],
      correctIndex: 1,
      whyRightEn: "Since E = hc/λ, photon energy is INVERSELY proportional to wavelength: longer λ means lower frequency and lower energy.",
      whyRightAr: "من القانون E = hc/λ العلاقة عكسية بين الطول الموجي والطاقة: لما λ تزيد، طاقة الفوتون بتقل.",
      whyWrong: [
        "Energy increases when FREQUENCY increases, not when wavelength increases. (الطاقة تزيد بزيادة التردد مش الطول الموجي)",
        null,
        "Only the SPEED of light c stays constant in vacuum; energy varies with λ. (السرعة c بس اللي ثابتة في الفراغ)",
        "Energy is inversely proportional to λ, never doubling when λ increases. (علاقة عكسية مش مضاعفة)"
      ]
    },
    {
      id: "fin-22",
      type: "mcq",
      marks: 1,
      chapterId: "ch3",
      topicId: "ch3-emr",
      source: "Zumdahl Ch.7 Q7",
      questionEn: "What is the wavelength (in nm) of red light whose frequency is 4.55 × 10¹⁴ Hz? (c = 2.998 × 10⁸ m/s)",
      options: ["659 nm", "152 nm", "455 nm", "1.52 × 10⁶ nm"],
      correctIndex: 0,
      whyRightEn: "λ = c / ν = (2.998 × 10⁸ m/s) / (4.55 × 10¹⁴ s⁻¹) = 6.589 × 10⁻⁷ m = 659 nm (right in the red visible region, ~650–700 nm!).",
      whyRightAr: "λ = c / ν = (2.998 × 10⁸) ÷ (4.55 × 10¹⁴) = 6.59 × 10⁻⁷ m = 659 nm (فعلاً في نطاق الضوء الأحمر!).",
      whyWrong: [
        null,
        "152 nm is in the UV region (inverted calculation). (152 nm ده في الأشعة فوق البنفسجية)",
        "455 nm is blue light and just copied the digits of the frequency! (ده مجرد نقل أرقام التردد)",
        "1.52 × 10⁶ nm is far infrared (arithmetic inversion of ν/c). (ده نتيجة قسمة معكوسة)"
      ]
    },
    {
      id: "fin-23",
      type: "mcq",
      marks: 1,
      chapterId: "ch3",
      topicId: "ch3-bohr",
      source: "Zumdahl Ch.7 Q24",
      questionEn: "The wavelength for the n = 2 → n = 1 transition in H (Z = 1) is 1.216 × 10⁻⁷ m. By what factor must this wavelength be multiplied to get the wavelength of the same transition in Li²⁺ (Z = 3)?",
      options: ["1/9", "1/3", "3", "9"],
      correctIndex: 0,
      whyRightEn: "In Bohr's model, ΔE ∝ Z². For Li²⁺ (Z = 3), ΔE is 3² = 9 times LARGER than in H. Because λ = hc/|ΔE|, the wavelength is 1/9 as large.",
      whyRightAr: "في بور الطاقة بتتناسب مع Z²، ففي Li²⁺ (Z=3) الطاقة بتكبر 9 مرات (3²)، ولأن الطول الموجي عكس الطاقة، فـ λ بتضرب في 1/9.",
      whyWrong: [
        null,
        "1/3 forgot to square Z (used Z instead of Z²). (نسي يربع Z)",
        "3 would make the wavelength longer instead of shorter and forgot to square Z. (المفروض يقل مش يزيد ونسي التربيع)",
        "9 is the factor for ENERGY (ΔE), not wavelength (λ = hc/ΔE). (9 ده معامل الطاقة مش الطول الموجي!)"
      ]
    },
    {
      id: "fin-24",
      type: "mcq",
      marks: 1,
      chapterId: "ch3",
      topicId: "ch3-bohr",
      source: "Zumdahl Ch.7 Q25",
      questionEn: "When an electron in a hydrogen atom transitions from n = 3 to n = 1, which statement is TRUE?",
      options: [
        "Energy is absorbed and the electron gains energy",
        "Energy is emitted and the electron loses energy",
        "Energy is emitted and the electron gains energy",
        "No energy change occurs"
      ],
      correctIndex: 1,
      whyRightEn: "Moving from a higher energy level (n = 3) down to a lower level (n = 1) causes the electron to LOSE energy (ΔE < 0), releasing that exact energy difference as an emitted photon.",
      whyRightAr: "هبوط الإلكترون من مستوى أعلى (n=3) لمستوى أقل (n=1) معناه إن الإلكترون بيفقد طاقة (ΔE سالبة) وتنبعث على شكل فوتون.",
      whyWrong: [
        "Absorption and energy gain occur when moving UP (e.g., n = 1 → 3). (الامتصاص بيحصل في الصعود لمستوى أعلى)",
        null,
        "Conservation of energy: if a photon is emitted, the electron must lose (not gain) energy. (مستحيل يفقد فوتون ويكسب طاقة في نفس الوقت)",
        "Different principal levels in H always have different energies (Eₙ = −K/n²). (كل مستوى n ليه طاقة مختلفة)"
      ]
    },
    {
      id: "fin-25",
      type: "mcq",
      marks: 1,
      chapterId: "ch3",
      topicId: "ch3-quantum",
      source: "Zumdahl Ch.7 Q54",
      questionEn: "Which of the following combinations of quantum numbers (n, l, mₗ, mₛ) is NOT allowed?",
      options: [
        "(9, 8, −4, +1/2)",
        "(8, 2, 2, +1/2)",
        "(6, −5, −1, +1/2)",
        "(6, 5, −5, +1/2)"
      ],
      correctIndex: 2,
      whyRightEn: "The angular momentum quantum number l can ONLY be a non-negative integer from 0 to n − 1. Therefore l = −5 is impossible!",
      whyRightAr: "قيمة عدد الكم الثانوي l لازم تكون عدد صحيح غير سالب (من 0 إلى n−1)، فمستحيل l تكون سالبة (−5)!",
      whyWrong: [
        "(9, 8, −4, +1/2) satisfies 0 ≤ 8 ≤ 8, −8 ≤ −4 ≤ +8, and mₛ = +1/2 → valid. (مجموعة صحيحة)",
        "(8, 2, 2, +1/2) satisfies 0 ≤ 2 ≤ 7, −2 ≤ 2 ≤ +2, and mₛ = +1/2 → valid. (مجموعة صحيحة)",
        null,
        "(6, 5, −5, +1/2) satisfies 0 ≤ 5 ≤ 5, −5 ≤ −5 ≤ +5, and mₛ = +1/2 → valid. (مجموعة صحيحة)"
      ]
    },
    {
      id: "fin-26",
      type: "mcq",
      marks: 1,
      chapterId: "ch3",
      topicId: "ch3-config",
      source: "Lectures Slide 198 Q1 | Zumdahl Ch.7 Q75",
      questionEn: "A neutral ground-state atom of iron (Fe, Z = 26) has ___ unpaired electrons and is ___.",
      options: [
        "0, diamagnetic",
        "2, paramagnetic",
        "4, paramagnetic",
        "5, paramagnetic"
      ],
      correctIndex: 2,
      whyRightEn: "Fe is [Ar] 4s² 3d⁶. The 4s² pair is paired; the 6 electrons in five 3d orbitals fill as (↑↓)(↑)(↑)(↑)(↑) by Hund's rule → 4 unpaired electrons → paramagnetic.",
      whyRightAr: "الحديد المتعادل Fe = [Ar] 4s² 3d⁶. الـ 6 إلكترونات في الـ 5 أوربيتالات 3d بتتوزع زوج واحد + 4 مفردين ← 4 إلكترونات مفردة، بارامغناطيسي.",
      whyWrong: [
        "3d⁶ is not filled, so it cannot have 0 unpaired electrons. (3d⁶ مش ممتلئ ففيه إلكترونات مفردة)",
        "Only 2 unpaired electrons would violate Hund's rule by pairing electrons prematurely. (ده بيخالف قاعدة هوند)",
        null,
        "5 unpaired electrons belongs to Fe³⁺ ([Ar] 3d⁵) or Mn ([Ar] 4s² 3d⁵), NOT neutral Fe! (5 إلكترونات مفردة ده في Fe³⁺ أو Mn مش Fe المتعادل)"
      ]
    },

    // ==================== CHAPTER 4 (Q27 – Q36) ====================
    {
      id: "fin-27",
      type: "mcq",
      marks: 1,
      chapterId: "ch4",
      topicId: "ch4-trends",
      source: "Zumdahl Ch.7 Q97 & Q150",
      questionEn: "Which of the following atoms has the LARGEST SECOND ionization energy (IE₂)?",
      options: ["Mg", "Cl", "S", "Na"],
      correctIndex: 3,
      whyRightEn: "Na ([Ne]3s¹) loses its only valence electron in IE₁ to reach the tightly bound [Ne] noble-gas core. Removing a 2nd electron (IE₂) breaks into the inner 2p core shell, causing a massive jump!",
      whyRightAr: "الصوديوم Na ([Ne]3s¹) لما يفقد أول إلكترون بيوصل لتركيب النيون المستقر؛ فنزع الإلكترون التاني (IE₂) بيكسر مستوى داخلي مكتمل وده بيحتاج طاقة ضخمة جداً!",
      whyWrong: [
        "Mg ([Ne]3s²) still removes a 3s valence electron in IE₂, so IE₂ is much smaller than Na's. (الماغنسيوم لسه بيشيل من غلاف التكافؤ 3s)",
        "Cl ([Ne]3s²3p⁵) removes a valence 3p electron in IE₂, not an inner core electron. (الكلور بيشيل إلكترون تكافؤ عادي)",
        "S ([Ne]3s²3p⁴) removes a valence 3p electron in IE₂. (الكبريت بيشيل إلكترون تكافؤ عادي)",
        null
      ]
    },
    {
      id: "fin-28",
      type: "mcq",
      marks: 1,
      chapterId: "ch4",
      topicId: "ch4-trends",
      source: "Zumdahl Ch.8 Q12 | Lectures Slide 309 Q2",
      questionEn: "In the gaseous phase, which of the following diatomic molecules is the MOST polar (largest ΔEN)?",
      options: ["LiF", "NaF", "CsF", "NaCl"],
      correctIndex: 2,
      whyRightEn: "Polarity increases with ΔEN. Cs (bottom-left, EN = 0.7) has the lowest EN and F (top-right, EN = 4.0) has the highest EN → ΔEN(CsF) = 3.3 (largest!).",
      whyRightAr: "أكبر فرق في السالبية الكهربائية بين أقل عنصر سالبية (السيزيوم Cs = 0.7) وأعلى عنصر سالبية (الفلور F = 4.0) ← فرق 3.3!",
      whyWrong: [
        "Li has higher EN (1.0) than Cs (0.7), so ΔEN(LiF) = 3.0 < 3.3. (سالبية الليثيوم أعلى من السيزيوم)",
        "Na has higher EN (0.9) than Cs (0.7), so ΔEN(NaF) = 3.1 < 3.3. (سالبية الصوديوم أعلى من السيزيوم)",
        null,
        "NaCl has ΔEN = 3.0 − 0.9 = 2.1, much smaller than CsF (3.3). (فرق السالبية في NaCl أقل بكتير)"
      ]
    },
    {
      id: "fin-29",
      type: "mcq",
      marks: 1,
      chapterId: "ch4",
      topicId: "ch4-lewis",
      source: "Zumdahl Ch.8 Q84 | Lectures Slide 309 Q3",
      questionEn: "In the Lewis structure of the cyanide ion (CN⁻, [:C≡N:]⁻), what is the formal charge on the nitrogen atom?",
      options: ["−2", "−1", "0", "+1"],
      correctIndex: 2,
      whyRightEn: "Total valence e⁻ = 4 + 5 + 1 = 10 → [:C≡N:]⁻. On N: V = 5, lone-pair e⁻ = 2, bonding e⁻ = 6 (3 bonds) ⇒ FC(N) = 5 − (2 + 3) = 0.",
      whyRightAr: "في [:C≡N:]⁻ النيتروجين (تكافؤ 5) عليه زوج حر واحد (2 إلكترون) ورابطة ثلاثية (3 خطوط): FC = 5 − (2 + 3) = 0.",
      whyWrong: [
        "−2 does not sum with carbon to give the −1 ion charge. (غير صحيح حسابياً)",
        "−1 is the formal charge on CARBON (4 − 2 − 3 = −1), not nitrogen! (السالب واحد على الكربون مش النيتروجين)",
        null,
        "+1 would require 4 bonds on N (like NH₄⁺), whereas N has 3 bonds + 1 lone pair here. (النيتروجين عامل 3 روابط وزوج حر فيبقى 0)"
      ]
    },
    {
      id: "fin-30",
      type: "mcq",
      marks: 1,
      chapterId: "ch4",
      topicId: "ch4-lewis",
      source: "Zumdahl Ch.8 Q85",
      questionEn: "Which ion has the GREATER (longer) N−O bond length: nitrite (NO₂⁻) or nitrate (NO₃⁻)?",
      options: [
        "NO₂⁻",
        "NO₃⁻",
        "Both have identical N−O bond lengths",
        "Cannot be compared because neither shows resonance"
      ],
      correctIndex: 1,
      whyRightEn: "NO₂⁻ has 2 resonance forms sharing 3 bonds over 2 O atoms (average BO = 3/2 = 1.5). NO₃⁻ has 3 resonance forms sharing 4 bonds over 3 O atoms (average BO = 4/3 = 1.33). Lower bond order ⇒ LONGER bond → NO₃⁻!",
      whyRightAr: "في NO₂⁻ متوسط رتبة الرابطة = 1.5، أما في NO₃⁻ فمتوسط الرتبة = 1.33 (4 روابط على 3 أكسجينات). الرتبة الأقل معناها رابطة أطول ← NO₃⁻!",
      whyWrong: [
        "NO₂⁻ has a HIGHER average bond order (1.5 vs 1.33), making its N−O bonds SHORTER and stronger. (NO₂⁻ رتبتها أعلى فرابطتها أقصر)",
        null,
        "Different average bond orders (1.5 vs 1.33) produce different bond lengths. (الرتبة مختلفة فالطول مختلف)",
        "BOTH NO₂⁻ and NO₃⁻ exhibit resonance! (الاتنين عندهم رنين)"
      ]
    },
    {
      id: "fin-31",
      type: "mcq",
      marks: 1,
      chapterId: "ch4",
      topicId: "ch4-vsepr",
      source: "Zumdahl Ch.8 Q102 | Lectures Slide 309 Q5",
      questionEn: "The Cl−Kr−Cl bond angle between adjacent Cl atoms in KrCl₄ is closest to:",
      options: ["90°", "109.5°", "120°", "180°"],
      correctIndex: 0,
      whyRightEn: "Treat KrCl₄ as a hypothetical VSEPR exercise: 8 + 4(7) = 36 valence e⁻ → 4 bonding pairs + 2 lone pairs on Kr (AX₄E₂, octahedral electron geometry, square planar molecular shape like XeF₄) → adjacent Cl−Kr−Cl angles are 90°. This is a formal geometry model, not a claim that stable KrCl₄ is an established compound.",
      whyRightAr: "اعتبر KrCl₄ هنا مثالًا افتراضيًا للتدريب على VSEPR: 36 إلكترون تكافؤ، وصيغته AX₄E₂؛ هندسة الإلكترونات ثمانيّة الأوجه والشكل الجزيئي مربع مستوٍ، فالزاوية بين ذرتي كلور متجاورتين 90°. ده نموذج هندسي افتراضي، مش تأكيد إن KrCl₄ مركب مستقر ومعروف.",
      whyWrong: [
        null,
        "109.5° is tetrahedral (AX₄ with 0 lone pairs), ignoring the 2 lone pairs on Kr. (ده للرباعي الأوجه لما مفيش أزواج حرة)",
        "120° is trigonal planar (AX₃). (ده للمثلث المستوي)",
        "180° applies only to opposite (trans) Cl atoms, whereas the standard adjacent angle in square planar is 90° (as keyed in Zumdahl Q102). (الزاوية الأساسية بين الروابط المتجاورة 90°)"
      ]
    },
    {
      id: "fin-32",
      type: "mcq",
      marks: 1,
      chapterId: "ch4",
      topicId: "ch4-vsepr",
      source: "Zumdahl Ch.8 Q118 | Lectures Slide 310 Q7",
      questionEn: "Which of the following species has a trigonal bipyramidal molecular geometry?",
      options: ["NH₃", "IF₅", "I₃⁻", "PCl₅"],
      correctIndex: 3,
      whyRightEn: "PCl₅ has 5 bonding pairs and 0 lone pairs (AX₅) around central P → trigonal bipyramidal molecular geometry (90°, 120°, 180°).",
      whyRightAr: "PCl₅ صيغته AX₅ (5 روابط بدون أزواج حرة) فشكله الجزيئي هرم ثلاثي مزدوج (Trigonal bipyramidal).",
      whyWrong: [
        "NH₃ is AX₃E (4 domains, 1 LP) → trigonal pyramidal. (هرم ثلاثي القاعدة)",
        "IF₅ is AX₅E (6 domains, 1 LP) → square pyramidal. (هرم رباعي القاعدة)",
        "I₃⁻ is AX₂E₃ (5 domains, 3 LPs) → trigonal bipyramidal ELECTRON geometry, but LINEAR molecular shape! (هندسته الإلكترونية بس، لكن شكله الجزيئي خطي!)",
        null
      ]
    },
    {
      id: "fin-33",
      type: "mcq",
      marks: 1,
      chapterId: "ch4",
      topicId: "ch4-vsepr",
      source: "Zumdahl Ch.9 Q115",
      questionEn: "Which of the following molecules or ions does NOT have an sp²-hybridized central atom?",
      options: ["NO₃⁻ (nitrate)", "CO₃²⁻ (carbonate)", "SO₃²⁻ (sulfite)", "BF₃"],
      correctIndex: 2,
      whyRightEn: "SO₃²⁻ has 6 + 3(6) + 2 = 26 valence e⁻ → 3 bonding pairs + 1 lone pair on S = 4 domains (AX₃E, trigonal pyramidal) → sp³ hybridization (NOT sp²!).",
      whyRightAr: "أيون الكبريتيت SO₃²⁻ فيه 26 إلكترون، فالكبريت عليه 3 روابط + زوج حر = 4 مجالات إلكترونية ← تهجين sp³ (مش sp²!).",
      whyWrong: [
        "NO₃⁻ (24 e⁻) is AX₃ (3 domains, 0 LP) → sp². (3 مجالات ← sp²)",
        "CO₃²⁻ (24 e⁻) is AX₃ (3 domains, 0 LP) → sp². (3 مجالات ← sp²)",
        null,
        "BF₃ (24 e⁻) is AX₃ (3 domains, 0 LP) → sp². (3 مجالات ← sp²)"
      ]
    },
    {
      id: "fin-34",
      type: "mcq",
      marks: 1,
      chapterId: "ch4",
      topicId: "ch4-vsepr",
      source: "Zumdahl Ch.9 Q32 | Final Revision §4.9",
      questionEn: "Which of the following molecules contains TWO π (pi) bonds?",
      options: ["C₂H₄", "C₂H₆", "C₂H₂", "CH₄"],
      correctIndex: 2,
      whyRightEn: "Acetylene (H−C≡C−H) has a carbon-carbon TRIPLE bond consisting of 1 σ bond and 2 π bonds.",
      whyRightAr: "الأسيتيلين C₂H₂ فيه رابطة ثلاثية بين ذرتي الكربون بتتكوّن من رابطة σ واحدة ورابطتين π.",
      whyWrong: [
        "Ethene (C₂H₄) has one double bond → only 1 π bond. (الإيثين فيه رابطة باي واحدة بس)",
        "Ethane (C₂H₆) has only single bonds → 0 π bonds. (الإيثان مفيهوش ولا رابطة باي)",
        null,
        "Methane (CH₄) has four single C−H bonds → 0 π bonds. (الميثان كله روابط سيجما أحادية)"
      ]
    },
    {
      id: "fin-35",
      type: "mcq",
      marks: 1,
      chapterId: "ch4",
      topicId: "ch4-mot",
      source: "Zumdahl Ch.9 Q47",
      questionEn: "A diatomic species has the valence MO configuration (σ₂s)²(σ*₂s)²(σ₂p)²(π₂p)⁴(π*₂p)². What is its bond order?",
      options: ["1.5", "2", "2.5", "3"],
      correctIndex: 1,
      whyRightEn: "Bonding e⁻ = 2(σ₂s) + 2(σ₂p) + 4(π₂p) = 8. Antibonding e⁻ = 2(σ*₂s) + 2(π*₂p) = 4. BO = ½(8 − 4) = 2 (this is O₂).",
      whyRightAr: "إلكترونات الربط = 2+2+4 = 8، وإلكترونات ضد الربط = 2+2 = 4. رتبة الرابطة = ½(8 − 4) = 2 (وده جزيء O₂).",
      whyWrong: [
        "1.5 corresponds to (π*₂p)³ (O₂⁻), not (π*₂p)². (1.5 لو كان فيه 3 في π*₂p)",
        null,
        "2.5 corresponds to (π*₂p)¹ (NO or O₂⁺). (2.5 لو فيه إلكترون واحد في π*₂p)",
        "3 corresponds to 0 electrons in π*₂p (N₂ or CO). (3 لو مفيش ولا إلكترون في π*₂p)"
      ]
    },
    {
      id: "fin-36",
      type: "mcq",
      marks: 1,
      chapterId: "ch4",
      topicId: "ch4-mot",
      source: "Zumdahl Ch.9 Q58",
      questionEn: "Which of the following oxygen species has the LARGEST bond dissociation energy (strongest bond)?",
      options: ["O₂²⁻", "O₂⁻", "O₂", "O₂²⁺"],
      correctIndex: 3,
      whyRightEn: "Higher bond order = larger bond dissociation energy. BO values: O₂²⁻ (18 e⁻) = 1; O₂⁻ (17 e⁻) = 1.5; O₂ (16 e⁻) = 2; O₂²⁺ (14 e⁻, both antibonding π*₂p e⁻ removed!) = 3 → strongest bond!",
      whyRightAr: "أقوى رابطة = أكبر رتبة رابطة. O₂²⁺ اتشال منه إلكترونين من المدار ضد الترابطي π*₂p فبقى 14 إلكترون برتبة رابطة 3 (أقوى واحدة!).",
      whyWrong: [
        "O₂²⁻ has 2 extra antibonding e⁻ → BO = 1 (weakest bond). (رتبتها 1 أضعف واحدة)",
        "O₂⁻ has 1 extra antibonding e⁻ → BO = 1.5. (رتبتها 1.5)",
        "O₂ has BO = 2, weaker than O₂²⁺ (BO = 3). (رتبتها 2 أقل من 3)",
        null
      ]
    },

    // ==================== CHAPTER 5 / ZUMDAHL CH.20 (Q37 – Q40) ====================
    {
      id: "fin-37",
      type: "mcq",
      marks: 1,
      chapterId: "ch5",
      topicId: "ch5-g12",
      source: "Zumdahl Ch.20 Q3 & Q156",
      questionEn: "Which of the following alkali metals exhibits the GREATEST metallic character and smallest ionization energy?",
      options: ["Na", "K", "Rb", "Cs"],
      correctIndex: 3,
      whyRightEn: "Metallic character increases and ionization energy decreases going DOWN a group (larger radius, valence electron farther from nucleus) → Cs (bottom-left) is most metallic.",
      whyRightAr: "الصفة الفلزية بتزيد وطاقة التأين بتقل كل ما نزلنا لتحت في المجموعة (أسفل يسار الجدول) ← السيزيوم Cs.",
      whyWrong: [
        "Na is higher in Group 1A with a smaller radius and higher IE₁ than Cs. (أعلى في المجموعة فصفة فلزية أقل)",
        "K is above Rb and Cs, so less metallic than Cs. (أقل فلزية من Cs)",
        "Rb is just above Cs; Cs has one more electron shell. (Cs تحته فذرته أكبر وفلزيته أعلى)",
        null
      ]
    },
    {
      id: "fin-38",
      type: "mcq",
      marks: 1,
      chapterId: "ch5",
      topicId: "ch5-g12",
      source: "Zumdahl Ch.20 Q34 & Q162",
      questionEn: "Ionic hydrides (which act as excellent reducing agents, such as NaH and CaH₂) are formed when hydrogen combines with elements from:",
      options: [
        "Groups 1A and 2A",
        "Groups 6A and 7A",
        "Transition metals only",
        "Noble gases"
      ],
      correctIndex: 0,
      whyRightEn: "Active metals in Groups 1A and 2A transfer electrons to H to form the hydride ion (H⁻), yielding salt-like ionic hydrides.",
      whyRightAr: "الفلزات النشطة في المجموعتين 1A و2A بتفقد إلكترونات للهيدروجين فيتكون أيون الهيدريد H⁻ وتنتج هيدريدات أيونية (عوامل مختزلة ممتازة).",
      whyWrong: [
        null,
        "Nonmetals in Groups 6A and 7A form COVALENT hydrides (like H₂O, HCl), not ionic. (اللافلزات بتعمل هيدريدات تساهمية)",
        "Transition metals form METALLIC (interstitial) hydrides. (الفلزات الانتقالية بتعمل هيدريدات فلزية)",
        "Noble gases do not form ionic hydrides. (الغازات النبيلة مبتعملش هيدريدات أيونية)"
      ]
    },
    {
      id: "fin-39",
      type: "mcq",
      marks: 1,
      chapterId: "ch5",
      topicId: "ch5-g34",
      source: "Zumdahl Ch.20 Q64",
      questionEn: "Order the following single bonds from HIGHEST to LOWEST bond energy: carbon–carbon (C−C), silicon–silicon (Si−Si), and silicon–oxygen (Si−O).",
      options: [
        "C−C > Si−Si > Si−O",
        "Si−O > C−C > Si−Si",
        "Si−Si > Si−O > C−C",
        "C−C > Si−O > Si−Si"
      ],
      correctIndex: 1,
      whyRightEn: "Silicon chemistry is dominated by the exceptionally strong Si−O bond; meanwhile C−C is stronger than Si−Si because smaller C atoms overlap better → Si−O > C−C > Si−Si.",
      whyRightAr: "أقوى رابطة فيهم هي Si−O (هي أساس كيمياء السيليكون والسيليكات)، وتليها C−C لصغر حجم الكربون، وأضعفها Si−Si.",
      whyWrong: [
        "Puts Si−O last when it is actually the strongest bond of the three. (Si−O هي الأقوى مش الأضعف)",
        null,
        "Si−Si is the weakest bond here because two large Si atoms have poor overlap. (Si−Si هي الأضعف)",
        "Underestimates the strength of the highly polar, strong Si−O bond. (Si−O أقوى من C−C)"
      ]
    },
    {
      id: "fin-40",
      type: "mcq",
      marks: 1,
      chapterId: "ch5",
      topicId: "ch5-g5678",
      source: "Zumdahl Ch.20 Q129 & Q130",
      questionEn: "Which of the following statements about halogens and their acids is TRUE?",
      options: [
        "The acid HClO₄ is a stronger acid than HClO₂",
        "The bond strength of HCl is greater than that of HF",
        "F₂ has a larger bond dissociation energy than Cl₂",
        "F⁻ has a larger ionic radius than I⁻"
      ],
      correctIndex: 0,
      whyRightEn: "For oxyacids of the same central atom, acid strength INCREASES with the number of oxygen atoms: HClO₄ (4 O) > HClO₃ > HClO₂ (2 O) > HClO.",
      whyRightAr: "في الأحماض الأكسجينية لنفس العنصر، قوة الحمض بتزيد بزيادة عدد ذرات الأكسجين ← HClO₄ أقوى من HClO₂.",
      whyWrong: [
        null,
        "HF has a much shorter, stronger bond than HCl (bond energy HF > HCl > HBr > HI). (رابطة HF أقوى من HCl)",
        "Cl₂ has a higher bond energy than F₂ due to lone-pair repulsion in tiny F₂. (Cl₂ أقوى رابطة من F₂)",
        "Ionic radius increases down Group 7A, so I⁻ is much larger than F⁻. (I⁻ أكبر بكتير من F⁻)"
      ]
    },

    // ==================== APPLIED PROBLEMS & CONCEPTS MCQs (Q41 – Q60) ====================
    {
      id: "fin-41",
      type: "mcq",
      marks: 1,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      source: "Final Revision F4 Q23",
      questionEn: "Evaluate 12.11 + 18.0 + 1.013 and report the answer with the correct precision:",
      options: ["31.123", "31.12", "31.1", "31"],
      correctIndex: 2,
      whyRightEn: "Raw sum = 31.123. For addition, keep the FEWEST decimal places: 18.0 has 1 d.p., so round 31.123 to 1 d.p. → 31.1.",
      whyRightAr: "المجموع الخام = 31.123. في الجمع بنلتزم بأقل عدد خانات عشرية (خانة واحدة عند 18.0) ← الناتج 31.1.",
      whyWrong: [
        "31.123 keeps 3 d.p., ignoring that 18.0 is only known to 1 d.p. (احتفظ بـ 3 خانات عشرية رغم إن 18.0 فيها خانة واحدة بس)",
        "31.12 keeps 2 d.p. (from 12.11), not the fewest (1 d.p. from 18.0). (أخد خانتين بدل خانة واحدة)",
        null,
        "31 rounds to 0 d.p., losing the valid tenths digit. (حذف الخانة العشرية الأولى المسموحة)"
      ]
    },
    {
      id: "fin-42",
      type: "mcq",
      marks: 1,
      chapterId: "ch1",
      topicId: "ch1-uncertainty",
      source: "Lectures Slide 20 | Final Revision §1.5",
      questionEn: "Why is an analytical balance (±0.0001 g) considered more PRECISE than a pan balance (±0.1 g)?",
      options: [
        "Its repeated readings are far more reproducible (closer to one another)",
        "It completely eliminates all measurement error",
        "It only measures weight, not mass",
        "Its readings always have fewer significant figures"
      ],
      correctIndex: 0,
      whyRightEn: "Precision means reproducibility (small deviations among repeated readings). An analytical balance gives ±0.0001 g reproducibility versus ±0.1 g for a pan balance.",
      whyRightAr: "الإحكام (Precision) معناه تقارب القراءات المتكررة (Reproducibility)، والميزان التحليلي قراءاته أدق بـ ±0.0001 g مقارنة بـ ±0.1 g في الميزان العادي.",
      whyWrong: [
        null,
        "Every real measurement still has some uncertainty; error can never be zero. (أي قياس فيه نسبة عدم يقين حتى في الميزان الحساس)",
        "Balances compare mass, and this does not define precision. (الميزان بيقيس الكتلة وملوش علاقة بتعريف الإحكام)",
        "Higher precision produces MORE significant figures (e.g., 10.4978 g has 6 s.f. vs 10.5 g with 3 s.f.). (بالعكس الإحكام الأعلى بيدي أرقام معنوية أكتر)"
      ]
    },
    {
      id: "fin-43",
      type: "mcq",
      marks: 1,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      source: "Lectures Slide 26 | Final Revision §1.6.1",
      questionEn: "Using the course round-to-even rule for exact halves, rounding 2.5350 and 2.5250 to THREE significant figures gives, respectively:",
      options: [
        "2.54 and 2.53",
        "2.53 and 2.52",
        "2.54 and 2.52",
        "2.53 and 2.53"
      ],
      correctIndex: 2,
      whyRightEn: "When the dropped part is exactly 50: in 2.5350 the last kept digit is 3 (ODD) → round up to 2.54. In 2.5250 the last kept digit is 2 (EVEN) → leave unchanged as 2.52.",
      whyRightAr: "في قاعدة التقريب للزوجي لما المحذوف 50: في 2.5350 الرقم 3 فردي فيزيد لـ 2.54؛ وفي 2.5250 الرقم 2 زوجي فيفضل 2.52.",
      whyWrong: [
        "2.53 ignores the round-to-even rule on 2.5250 (2 is already even). (قرّب 2.5250 لفوق رغم إن الـ 2 زوجي)",
        "2.53 fails to round the odd digit 3 up to even 4 in 2.5350. (مقرّبش الـ 3 الفردي لـ 4)",
        null,
        "Both numbers end in odd 3 instead of rounding to the nearest even digit. (الاتنين طلعوا فردي عكس القاعدة!)"
      ]
    },
    {
      id: "fin-44",
      type: "mcq",
      marks: 1,
      chapterId: "ch2",
      topicId: "ch2-isotopes",
      source: "Final Revision F4 Q24",
      questionEn: "Naturally occurring boron consists of ¹⁰B (10.013 u, 19.9%) and ¹¹B (11.009 u, 80.1%). What is the average atomic mass of boron?",
      options: ["10.51 u", "10.21 u", "10.81 u", "10.91 u"],
      correctIndex: 2,
      whyRightEn: "M̄ = (0.199)(10.013) + (0.801)(11.009) = 1.9926 + 8.8182 = 10.8108 ≈ 10.81 u.",
      whyRightAr: "المتوسط الموزون = (0.199 × 10.013) + (0.801 × 11.009) = 1.993 + 8.818 = 10.81 u.",
      whyWrong: [
        "10.51 u is the unweighted 50/50 average, ignoring that ¹¹B is 80.1% abundant. (ده متوسط عادي تجاهل إن نسبة ¹¹B هي 80.1%)",
        "10.21 u mistakenly swapped the abundances (80.1% on ¹⁰B and 19.9% on ¹¹B). (ده عكس النسب بين النظيرين)",
        null,
        "10.91 u corresponds to ~90% ¹¹B, not 80.1%. (حساب غير دقيق)"
      ]
    },
    {
      id: "fin-45",
      type: "mcq",
      marks: 1,
      chapterId: "ch2",
      topicId: "ch2-stoich",
      source: "Final Revision F4 Q25",
      questionEn: "5.00 g of H₂ (2.016 g/mol) reacts with 32.0 g of O₂ (32.00 g/mol): 2 H₂ + O₂ → 2 H₂O. Which is the limiting reagent and what is the theoretical mass of H₂O (18.02 g/mol)?",
      options: [
        "H₂ is limiting; 44.7 g H₂O",
        "O₂ is limiting; 36.0 g H₂O",
        "O₂ is limiting; 18.0 g H₂O",
        "H₂ is limiting; 36.0 g H₂O"
      ],
      correctIndex: 1,
      whyRightEn: "n(H₂) = 5.00/2.016 = 2.48 mol; n(O₂) = 32.0/32.00 = 1.00 mol. 1.00 mol O₂ needs 2.00 mol H₂ (we have 2.48 mol H₂) ⇒ O₂ is LIMITING. H₂O formed = 2 × 1.00 mol × 18.02 g/mol = 36.0 g.",
      whyRightAr: "مولات H₂ = 2.48 ومولات O₂ = 1.00. كل 1 مول O₂ يحتاج 2 مول H₂ وإحنا عندنا 2.48 مول ← إذن O₂ هو المتفاعل المحدد! وينتج 2 مول ماء = 2 × 18.02 = 36.0 g.",
      whyWrong: [
        "H₂ has the smaller mass (5 g vs 32 g), which is a classic trap! In moles, H₂ is in EXCESS (2.48 vs 2.00 needed). (فخ اختيار الأقل في الجرامات؛ H₂ فائض مش محدد!)",
        null,
        "18.0 g forgot the stoichiometric coefficient 2 in front of H₂O (1 mol O₂ yields 2 mol H₂O, not 1). (نسي معامل الماء 2 في المعادلة الموزونة)",
        "Correct mass (36.0 g) but wrong limiting reagent (O₂ runs out first, not H₂). (الكتلة صح بس المحدد هو O₂ مش H₂)"
      ]
    },
    {
      id: "fin-46",
      type: "mcq",
      marks: 1,
      chapterId: "ch2",
      topicId: "ch2-stoich",
      source: "Final Revision F4 Q25 & Q26",
      questionEn: "Continuing Q45 (5.00 g H₂ + 32.0 g O₂ → theoretical yield 36.0 g H₂O): how much excess H₂ remains unreacted, and what is the percent yield if 32.4 g of H₂O is actually collected?",
      options: [
        "0.97 g excess H₂; 90.0% yield",
        "0.48 g excess H₂; 90.0% yield",
        "0.97 g excess H₂; 111% yield",
        "2.00 g excess H₂; 85.0% yield"
      ],
      correctIndex: 0,
      whyRightEn: "Excess H₂ = 2.480 − 2.000 = 0.480 mol ⇒ mass = 0.480 × 2.016 = 0.968 ≈ 0.97 g. % yield = (32.4 / 36.0) × 100% = 90.0%.",
      whyRightAr: "الفائض من H₂ = 0.480 مول × 2.016 = 0.97 جرام. ونسبة المردود = (32.4 ÷ 36.0) × 100 = 90.0%.",
      whyWrong: [
        null,
        "0.48 is the excess in MOLES, forgetting to multiply by molar mass 2.016 g/mol to get grams! (0.48 ده مولات ونسي يضرب في الكتلة المولية 2.016)",
        "111% inverted the yield formula (36.0 / 32.4 instead of actual / theoretical). (قلب قانون المردود وقسم النظري على الفعلي)",
        "Both excess mass and percent yield are incorrect. (الرقمين غلط)"
      ]
    },
    {
      id: "fin-47",
      type: "mcq",
      marks: 1,
      chapterId: "ch2",
      topicId: "ch2-dalton",
      source: "Lectures Slide 37 | Final Revision §2.2",
      questionEn: "0.455 g of Mg burns completely in 2.315 g of O₂ to form MgO as the sole product. After the reaction, 2.015 g of O₂ remains unreacted. What mass of MgO is produced?",
      options: ["0.300 g", "0.755 g", "2.770 g", "1.560 g"],
      correctIndex: 1,
      whyRightEn: "By Conservation of Mass: total mass before = 0.455 + 2.315 = 2.770 g = m(MgO) + 2.015 g ⇒ m(MgO) = 2.770 − 2.015 = 0.755 g. (Check: O₂ reacted = 0.300 g; 0.300 + 0.455 = 0.755 g.)",
      whyRightAr: "بقانون بقاء الكتلة: مجموع الكتل قبل = 0.455 + 2.315 = 2.770 g، نطرح منها الأكسجين المتبقي 2.015 g يطلع كتلة MgO = 0.755 g.",
      whyWrong: [
        "0.300 g is ONLY the mass of oxygen consumed (2.315 − 2.015), forgetting to add the 0.455 g of Mg. (دي كتلة الأكسجين المتفاعل بس ونسي يجمع Mg)",
        null,
        "2.770 g is the total mass before reaction, forgetting to subtract the 2.015 g of unreacted O₂. (نسي يطرح الأكسجين المتبقي)",
        "1.560 g subtracted Mg from unreacted O₂ (2.015 − 0.455), which makes no chemical sense. (طرح غلط)"
      ]
    },
    {
      id: "fin-48",
      type: "mcq",
      marks: 1,
      chapterId: "ch2",
      topicId: "ch2-stoich",
      source: "Lectures Slide 78 | Final Revision Ch.2 Q5",
      questionEn: "For the combustion of octane: 2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O, what mass of O₂ (32.00 g/mol) is required to burn 702 g of octane (114.2 g/mol)?",
      options: ["197 g", "2.46 × 10³ g", "4.92 × 10³ g", "1.23 × 10³ g"],
      correctIndex: 1,
      whyRightEn: "n(C₈H₁₈) = 702 / 114.2 = 6.147 mol. n(O₂) = 6.147 × (25 / 2) = 76.84 mol. m(O₂) = 76.84 × 32.00 = 2459 g = 2.46 × 10³ g.",
      whyRightAr: "مولات الأوكتان = 702 ÷ 114.2 = 6.147 مول. مولات الأكسجين = 6.147 × (25 ÷ 2) = 76.84 مول. الكتلة = 76.84 × 32 = 2459 g = 2.46 × 10³ g.",
      whyWrong: [
        "197 g assumed a 1:1 mole ratio instead of 25:2. (نسي نسبة المولات 25 إلى 2)",
        null,
        "4.92 × 10³ g forgot to divide by the coefficient 2 of C₈H₁₈. (نسي يقسم على معامل الأوكتان 2)",
        "1.23 × 10³ g divided by 2 twice. (قسم على 2 مرتين غلط)"
      ]
    },
    {
      id: "fin-49",
      type: "mcq",
      marks: 1,
      chapterId: "ch3",
      topicId: "ch3-emr",
      source: "Final Revision F4 Q27",
      questionEn: "For blue light of wavelength 450 nm, what are its frequency (ν) and single-photon energy (E)? (c = 2.998 × 10⁸ m/s, h = 6.626 × 10⁻³⁴ J·s)",
      options: [
        "ν = 6.66 × 10¹⁴ s⁻¹; E = 4.41 × 10⁻¹⁹ J",
        "ν = 6.66 × 10⁵ s⁻¹; E = 4.41 × 10⁻²⁸ J",
        "ν = 1.50 × 10⁻¹⁵ s⁻¹; E = 9.94 × 10⁻⁴⁹ J",
        "ν = 4.50 × 10¹⁴ s⁻¹; E = 2.98 × 10⁻¹⁹ J"
      ],
      correctIndex: 0,
      whyRightEn: "λ = 450 × 10⁻⁹ m. ν = c/λ = (2.998 × 10⁸)/(450 × 10⁻⁹) = 6.66 × 10¹⁴ s⁻¹. E = hν = (6.626 × 10⁻³⁴)(6.662 × 10¹⁴) = 4.41 × 10⁻¹⁹ J.",
      whyRightAr: "نحول 450 nm لـ 450 × 10⁻⁹ m: التردد ν = c/λ = 6.66 × 10¹⁴ s⁻¹، وطاقة الفوتون E = hν = 4.41 × 10⁻¹⁹ J.",
      whyWrong: [
        null,
        "Forgot to convert nm to m (divided by 450 instead of 450 × 10⁻⁹, off by 10⁹!). (نسي يحوّل من نانومتر لمتر!)",
        "Inverted ν = λ/c instead of c/λ. (عكس القانون وقسم λ على c)",
        "Used λ's digits (4.50) directly as the frequency. (استخدم رقم الطول الموجي كتردد)"
      ]
    },
    {
      id: "fin-50",
      type: "mcq",
      marks: 1,
      chapterId: "ch3",
      topicId: "ch3-bohr",
      source: "Final Revision F4 Q28",
      questionEn: "For the hydrogen transition n = 3 → n = 2 (K = 2.18 × 10⁻¹⁸ J), what are ΔE, the process type, and the wavelength λ?",
      options: [
        "ΔE = +3.03 × 10⁻¹⁹ J (absorption); λ = 656 nm",
        "ΔE = −3.03 × 10⁻¹⁹ J (emission); λ = 656 nm",
        "ΔE = −3.03 × 10⁻¹⁹ J (emission); λ = 486 nm",
        "ΔE = −1.94 × 10⁻¹⁸ J (emission); λ = 103 nm"
      ],
      correctIndex: 1,
      whyRightEn: "ΔE = 2.18 × 10⁻¹⁸ (1/3² − 1/2²) = 2.18 × 10⁻¹⁸ (1/9 − 1/4) = −3.03 × 10⁻¹⁹ J (negative ⇒ emission). λ = hc/|ΔE| = 6.56 × 10⁻⁷ m = 656 nm (red Balmer line).",
      whyRightAr: "ΔE = 2.18×10⁻¹⁸(1/9 − 1/4) = −3.03×10⁻¹⁹ J (بالسالب يعني انبعاث)، والطول الموجي λ = hc/|ΔE| = 656 nm (الخط الأحمر في بالمر).",
      whyWrong: [
        "n = 3 → n = 2 drops to a LOWER level, so ΔE must be NEGATIVE (emission, not absorption). (الهبوط لمستوى أقل انبعاث بإشارة سالبة مش امتصاص)",
        null,
        "486 nm is the n = 4 → n = 2 Balmer line (blue-green), not n = 3 → n = 2. (486 nm ده بتاع n=4 → 2)",
        "−1.94 × 10⁻¹⁸ J and 103 nm correspond to the Lyman transition n = 3 → n = 1. (ده بتاع n=3 → 1 مش n=3 → 2)"
      ]
    },
    {
      id: "fin-51",
      type: "mcq",
      marks: 1,
      chapterId: "ch3",
      topicId: "ch3-waves",
      source: "Lectures Slide 128 Q1",
      questionEn: "Estimate the de Broglie wavelength (in nm) of a proton (mass = 1.673 × 10⁻²⁷ kg) moving at 2.90 × 10⁸ m/s (h = 6.626 × 10⁻³⁴ J·s):",
      options: [
        "1.37 × 10⁻³ nm",
        "1.37 × 10⁻⁶ nm",
        "1.37 × 10⁻⁹ nm",
        "1.37 × 10⁻¹⁵ nm"
      ],
      correctIndex: 1,
      whyRightEn: "Using the nonrelativistic de Broglie relation taught in the course, λ = h/(mv) = (6.626 × 10⁻³⁴) / [(1.673 × 10⁻²⁷)(2.90 × 10⁸)] = 1.366 × 10⁻¹⁵ m = 1.37 × 10⁻⁶ nm. Note: 2.90 × 10⁸ m/s is about 0.967c, so this is the course's classical approximation; a physically accurate value at this speed requires relativistic momentum.",
      whyRightAr: "باستخدام علاقة de Broglie غير النسبية اللي في المقرر: λ = h/(mv) = 1.366 × 10⁻¹⁵ m = 1.37 × 10⁻⁶ nm. ملاحظة: السرعة المعطاة تساوي تقريبًا 0.967 من سرعة الضوء، فالناتج ده تقريب المقرر الكلاسيكي؛ الحساب الفيزيائي الدقيق عند السرعة دي يحتاج الزخم النسبي.",
      whyWrong: [
        "1.37 × 10⁻³ nm is off by 10³ (used 10¹² pm conversion instead of 10⁹ nm). (حوّل لبيكومتر بدل نانومتر)",
        null,
        "1.37 × 10⁻⁹ nm only multiplied by 10⁶ instead of 10⁹. (ضرب في 10⁶ بدل 10⁹)",
        "1.37 × 10⁻¹⁵ is the wavelength in METRES (m), forgetting to convert to nm! (ده بالمتر ونسي يحوّل لنانومتر!)"
      ]
    },
    {
      id: "fin-52",
      type: "mcq",
      marks: 1,
      chapterId: "ch3",
      topicId: "ch3-config",
      source: "Final Revision F4 Q29 | Lectures Slide 173",
      questionEn: "In its ground state, how many unpaired electrons does an oxygen atom (O, Z = 8) have, and what is its magnetic behavior?",
      options: [
        "0 unpaired electrons — diamagnetic",
        "1 unpaired electron — paramagnetic",
        "2 unpaired electrons — paramagnetic",
        "4 unpaired electrons — paramagnetic"
      ],
      correctIndex: 2,
      whyRightEn: "O is 1s² 2s² 2p⁴. By Hund's rule, the four 2p electrons occupy the three 2p boxes as [↑↓] [↑] [↑] → 2 unpaired electrons → paramagnetic.",
      whyRightAr: "الأكسجين O (8 إلكترونات) توزيعه 1s² 2s² 2p⁴؛ في أوربيتالات 2p التلاتة: [↑↓][↑][↑] يعني 2 إلكترون مفرد ← بارامغناطيسي.",
      whyWrong: [
        "0 unpaired electrons would violate Hund's rule by pairing all four 2p electrons into two orbitals ([↑↓][↑↓][ ]). (مخالفة لقاعدة هوند)",
        "1 unpaired electron corresponds to fluorine (2p⁵), not oxygen (2p⁴). (ده بتاع الفلور F مش الأكسجين)",
        null,
        "Three 2p orbitals can hold at most 3 unpaired electrons (as in N, 2p³), never 4! (مستحيل 4 مفردين في 3 أوربيتالات 2p)"
      ]
    },
    {
      id: "fin-53",
      type: "mcq",
      marks: 1,
      chapterId: "ch3",
      topicId: "ch3-emr",
      source: "Lectures Slides 105–106 | Final Revision §3.2",
      questionEn: "In the photoelectric effect, what happens if very bright (high-intensity) light strikes a metal surface with frequency ν BELOW the threshold frequency ν₀?",
      options: [
        "Many electrons are ejected because brightness supplies extra energy",
        "No electrons are ejected regardless of the light intensity",
        "Electrons are ejected slowly after a few seconds",
        "The threshold frequency ν₀ drops to zero"
      ],
      correctIndex: 1,
      whyRightEn: "One single photon interacts with one electron. If ν < ν₀, each photon lacks the minimum energy needed to free an electron, so NO electrons are ejected no matter how bright the light is.",
      whyRightAr: "في التأثير الكهروضوئي كل فوتون واحد يتصادم مع إلكترون واحد؛ لو التردد أقل من تردد العتبة (ν < ν₀) مش هيطلع ولا إلكترون مهما زادت شدة الإضاءة!",
      whyWrong: [
        "Intensity increases the number of ejected electrons ONLY when ν > ν₀. (الشدة تزود عدد الإلكترونات فقط لما ν > ν₀)",
        null,
        "Electrons cannot accumulate energy slowly from sub-threshold photons in the photoelectric effect. (مفيش تراكم طاقة بطيء؛ يا طاقة الفوتون تكفي يا لأ)",
        "The threshold frequency ν₀ is a fixed property of the metal itself and never drops to zero. (تردد العتبة خاصية ثابتة للفلز)"
      ]
    },
    {
      id: "fin-54",
      type: "mcq",
      marks: 1,
      chapterId: "ch4",
      topicId: "ch4-trends",
      source: "Final Revision F4 Q19 & §4.3",
      questionEn: "Why is the first ionization energy (IE₁) of Aluminum (Al) lower than that of Magnesium (Mg)?",
      options: [
        "Al has fewer protons in its nucleus than Mg",
        "Al loses a higher-energy, better-shielded 3p electron compared to Mg's filled 3s²",
        "Al is a nonmetal while Mg is a metal",
        "Al has a larger atomic radius than Mg"
      ],
      correctIndex: 1,
      whyRightEn: "Mg is [Ne]3s² while Al is [Ne]3s²3p¹. The single 3p electron in Al is higher in energy and better shielded by the filled 3s² subshell, making it easier to remove.",
      whyRightAr: "الألومنيوم [Ne]3s²3p¹ بيفقد إلكترون واحد من 3p الأعلى طاقة والأكثر حجباً بـ 3s² الممتلئ، فبيحتاج طاقة أقل من نزع إلكترون من 3s² في Mg.",
      whyWrong: [
        "Al has MORE protons (Z = 13) than Mg (Z = 12), not fewer. (الألومنيوم عنده بروتونات أكتر مش أقل)",
        null,
        "Both Al and Mg are metals! (الاتنين فلزات)",
        "Al is to the right of Mg in Period 3, so Al actually has a SMALLER atomic radius than Mg. (نصف قطر Al أصغر من Mg)"
      ]
    },
    {
      id: "fin-55",
      type: "mcq",
      marks: 1,
      chapterId: "ch4",
      topicId: "ch4-bonds",
      source: "Final Revision F4 Q20 | Lectures Slide 263",
      questionEn: "Why is the lattice energy of MgO (3795 kJ/mol) nearly five times larger than that of NaCl (788 kJ/mol)?",
      options: [
        "MgO has covalent bonds while NaCl has ionic bonds",
        "Mg²⁺ and O²⁻ carry larger charges (2+/2−) and smaller ionic radii (smaller d) in U ∝ |Q₁Q₂|/d",
        "NaCl has larger charges than MgO",
        "MgO has a larger internuclear distance d than NaCl"
      ],
      correctIndex: 1,
      whyRightEn: "Since U ∝ |Q₁Q₂|/d, MgO has 4× the charge product (|(+2)(−2)| = 4 vs |(+1)(−1)| = 1) AND smaller ionic radii (smaller d), producing a dramatically larger lattice energy.",
      whyRightAr: "طبقاً لـ U ∝ |Q₁Q₂|/d: شحنات MgO هي +2/−2 (حاصل الضرب 4 أضعاف NaCl اللي +1/−1) وكمان أيوناته أصغر (مسافة d أقل)، فطاقة الشبكة أكبر بكتير.",
      whyWrong: [
        "Both MgO and NaCl are ionic solids. (الاتنين مركبات أيونية)",
        null,
        "NaCl has only +1/−1 charges, smaller than MgO's +2/−2. (شحنات NaCl أصغر مش أكبر)",
        "A LARGER distance d would DECREASE lattice energy; MgO actually has a smaller d. (المسافة الأكبر بتقلل طاقة الشبكة مش تزودها)"
      ]
    },
    {
      id: "fin-56",
      type: "mcq",
      marks: 1,
      chapterId: "ch4",
      topicId: "ch4-lewis",
      source: "Final Revision F4 Q30 | Lectures Slide 282",
      questionEn: "In a standard octet-obeying resonance structure of the nitrate ion (NO₃⁻), what are the total valence electrons, number of equivalent resonance forms, and formal charges?",
      options: [
        "24 e⁻; 3 forms; N (+1), double-bonded O (0), each single-bonded O (−1)",
        "22 e⁻; 2 forms; all atoms have formal charge 0",
        "24 e⁻; 3 forms; N (0), all three O atoms (−1/3)",
        "23 e⁻; 3 forms; N (−1), double-bonded O (0), single-bonded O (0)"
      ],
      correctIndex: 0,
      whyRightEn: "Valence e⁻ = 5 + 3(6) + 1 = 24 e⁻. One N=O and two N−O give 3 equivalent resonance forms. FC: N = 5−(0+4) = +1; double O = 6−(4+2) = 0; each single O = 6−(6+1) = −1. Sum = −1 ✓.",
      whyRightAr: "إجمالي التكافؤ = 5 + 18 + 1 = 24 إلكترون؛ 3 صور رنين متكافئة؛ والشحنات الشكلية في كل صورة: N (+1)، الأكسجين الثنائي (0)، وكل أكسجين أحادي (−1).",
      whyWrong: [
        null,
        "22 e⁻ subtracted the 1− charge instead of adding 1 e⁻! (طرح الشحنة السالبة بدل ما يجمعها)",
        "In an individual Lewis resonance structure, formal charges are integers (+1, 0, −1, −1), not fractional −1/3. (في تركيب لويس الواحد الشحنات أعداد صحيحة)",
        "23 e⁻ forgot to add 1 e⁻ for the 1− anion charge. (نسي يضيف إلكترون للشحنة السالبة)"
      ]
    },
    {
      id: "fin-57",
      type: "mcq",
      marks: 1,
      chapterId: "ch4",
      topicId: "ch4-vsepr",
      source: "Final Revision F4 Q31 | Lectures Slide 338",
      questionEn: "Which row correctly lists the electron-domain geometry, molecular shape, hybridization, and approximate bond angle of H₂O?",
      options: [
        "Linear; bent; sp; 180°",
        "Tetrahedral; bent; sp³; ~104.5°",
        "Tetrahedral; tetrahedral; sp³; 109.5°",
        "Trigonal planar; bent; sp²; ~118°"
      ],
      correctIndex: 1,
      whyRightEn: "H₂O is AX₂E₂ (2 bonding pairs + 2 lone pairs = 4 domains) → tetrahedral electron geometry, sp³ hybridization, BENT molecular shape, and bond angle compressed to ~104.5° by LP–LP and LP–BP repulsions.",
      whyRightAr: "الماء H₂O صيغته AX₂E₂ (4 مجالات): هندسة إلكترونية رباعية الأوجه، تهجين sp³، شكل جزيئي منحنٍ (Bent)، وزاوية ~104.5° بسبب تنافر الزوجين الحرين.",
      whyWrong: [
        "Ignores both lone pairs on O (4 domains, not 2). (تجاهل الزوجين الحرين على الأكسجين)",
        null,
        "Confuses electron geometry with molecular shape and ignores lone-pair compression from 109.5° to 104.5°. (خلط الهندسة الإلكترونية بالشكل الجزيئي)",
        "Trigonal planar / sp² applies to AX₂E (3 domains, like SO₂), not H₂O (4 domains). (ده بتاع SO₂ اللي عنده زوج حر واحد بس)"
      ]
    },
    {
      id: "fin-58",
      type: "mcq",
      marks: 1,
      chapterId: "ch4",
      topicId: "ch4-bonds",
      source: "Zumdahl Ch.8 Q34",
      questionEn: "Calculate the lattice energy (formation convention) of LiCl(s) from the Born-Haber data: ΔH_sub(Li) = +166, ΔH_f(Cl(g)) = +119, IE₁(Li) = +520, EA(Cl) = −349, ΔH_f(LiCl(s)) = −409 (all in kJ/mol).",
      options: ["+47 kJ/mol", "−580 kJ/mol", "−865 kJ/mol", "+865 kJ/mol"],
      correctIndex: 2,
      whyRightEn: "By Hess's law: ΔH_f(LiCl) = ΔH_sub + ΔH_f(Cl) + IE₁ + EA + U ⇒ −409 = 166 + 119 + 520 − 349 + U ⇒ −409 = +456 + U ⇒ U = −409 − 456 = −865 kJ/mol.",
      whyRightAr: "بقانون هس في دورة بورن-هابر: −409 = (166 + 119 + 520 − 349) + U ← −409 = 456 + U ← إذن U = −409 − 456 = −865 kJ/mol.",
      whyWrong: [
        "+47 kJ/mol added 456 − 409 instead of −409 − 456 (sign error!). (غلطة إشارة في نقل 456 للطرف التاني)",
        "−580 kJ/mol forgot the ΔH_f(Cl(g)) or ΔH_sub step. (نسي يجمع خطوة من خطوات الدورة)",
        null,
        "+865 kJ/mol has the opposite sign (separation convention); Zumdahl Ch.8 Q34 keys the exothermic formation value −865 kJ/mol. (عكس الإشارة؛ في Zumdahl طاقة تكوين الشبكة سالبة −865)"
      ]
    },
    {
      id: "fin-59",
      type: "mcq",
      marks: 1,
      chapterId: "ch5",
      topicId: "ch5-g34",
      source: "Zumdahl Ch.20 Q22 & Q23",
      questionEn: "Why does CO₂ exist as discrete linear molecules at room temperature whereas SiO₂ exists as a 3D network solid (silica)?",
      options: [
        "Silicon's 3p valence orbitals overlap poorly with oxygen's smaller 2p orbitals to form π bonds",
        "Carbon cannot form sigma bonds with oxygen",
        "SiO₂ is an ionic compound while CO₂ is covalent",
        "Silicon is smaller than carbon"
      ],
      correctIndex: 0,
      whyRightEn: "Carbon (2p) forms strong 2p–2p π bonds with O (2p) to stabilize O=C=O molecules, while larger Si 3p orbitals overlap very poorly sideways with O 2p orbitals, favoring a 3D network of strong Si−O single bonds.",
      whyRightAr: "أوربيتالات 3p الكبيرة للسيليكون تداخلها الجانبي ضعيف جداً مع 2p الصغيرة للأكسجين، فمبيعملش رابطة باي (π) قوية زي الكربون وبيكوّن شبكة صلبة من روابط Si−O أحادية.",
      whyWrong: [
        null,
        "CO₂ definitely forms two C−O σ bonds (plus two π bonds)! (CO₂ فيه رابطتين سيجما ورابطتين باي)",
        "SiO₂ is a covalent network solid, not an ionic salt. (السيليكا شبكة تساهمية مش مركب أيوني)",
        "Si (Period 3) is LARGER than C (Period 2), not smaller. (السيليكون أكبر من الكربون مش أصغر)"
      ]
    },
    {
      id: "fin-60",
      type: "mcq",
      marks: 1,
      chapterId: "ch5",
      topicId: "ch5-g5678",
      source: "Zumdahl Ch.20 Q79 & Q88",
      questionEn: "Why can phosphorus form five covalent bonds (e.g., PCl₅) whereas nitrogen CANNOT form NCl₅, and what is nitrogen's maximum oxidation state?",
      options: [
        "Nitrogen is too large; maximum oxidation state is +3",
        "Nitrogen is small and lacks available valence d orbitals (Period 2 octet limit); maximum oxidation state is +5",
        "Nitrogen has a lower electronegativity than phosphorus; maximum oxidation state is +4",
        "Nitrogen is a noble gas; maximum oxidation state is 0"
      ],
      correctIndex: 1,
      whyRightEn: "Nitrogen (Period 2) has only 2s and 2p valence orbitals (max 8 e⁻) and small size, so it cannot form 5 covalent bonds. Being in Group 5A, its maximum oxidation state is +5 (e.g., N₂O₅, NaNO₃, HNO₃).",
      whyRightAr: "النيتروجين في الدورة التانية حجمه صغير ومعندوش أوربيتالات d فارغة فمستحيل يعمل 5 روابط تساهمية؛ وبما إنه في المجموعة 5A فأقصى حالة تأكسد ليه هي +5 (زي N₂O₅ وNaNO₃).",
      whyWrong: [
        "Nitrogen is SMALLER than phosphorus (not larger), and its max oxidation state is +5, not +3. (النيتروجين أصغر مش أكبر، وأقصى تأكسد +5)",
        null,
        "Nitrogen (EN = 3.0) is MORE electronegative than phosphorus (2.1), and max state is +5. (سالبية N أعلى من P وأقصى تأكسد +5)",
        "Nitrogen is a Group 5A nonmetal, not a noble gas. (النيتروجين في 5A مش غاز نبيل)"
      ]
    }
  ]
};
