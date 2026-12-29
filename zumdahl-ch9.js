/* =========================================================
   Zumdahl Question Bank — Chapter 9: Covalent Bonding: Orbitals
   ⭐ By Gpa 4 | All 105 Verified MCQs & T/F (Q1–95, Q109–118)
   Every option explained (why right is right & why each distractor fails)
   ========================================================= */

window.CHEM_DATA = window.CHEM_DATA || {};
window.CHEM_DATA.zumdahlChapters = window.CHEM_DATA.zumdahlChapters || {};

window.CHEM_DATA.zumdahlChapters.z_ch9 = {
  num: 9,
  color: "#7c3aed",
  courseChapterId: "ch4",
  titleEn: "Chapter 9: Covalent Bonding: Orbitals",
  titleAr: "الفصل 9: التهجين ونظرية الأوربيتالات الجزيئية (Zumdahl)",
  questions: [
    {
      id: "z9-1", zNum: 1, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      questionEn: "The hybridization of the carbon atom in the cation CH₃⁺ is:",
      options: ["sp²", "sp³", "dsp", "sp", "none of these"],
      correctIndex: 0,
      whyRightEn: "CH₃⁺ has 4 + 3 − 1 = 6 valence e⁻ → 3 single C−H bonds and 0 lone pairs on C (3 electron domains, trigonal planar) → sp².",
      whyRightAr: "كاتيون CH₃⁺ فيه 6 إلكترونات (3 روابط بدون أزواج حرة = 3 مجالات) ← تهجين sp².",
      whyWrong: [
        null,
        "sp³ requires 4 domains (like CH₄ or CH₃⁻ with a lone pair). (sp³ محتاج 4 مجالات)",
        "dsp is not a standard carbon hybridization. (غير قياسي)",
        "sp requires only 2 domains (linear). (sp لمجالين فقط)",
        "sp² (A) is exact. (A صح)"
      ]
    },
    {
      id: "z9-2", zNum: 2, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      questionEn: "In the molecule C₂H₄ (ethene), the valence orbitals of the carbon atoms are assumed to be:",
      options: ["not hybridized", "sp hybridized", "sp² hybridized", "sp³ hybridized", "dsp hybridized"],
      correctIndex: 2,
      whyRightEn: "Each C in H₂C=CH₂ has 3 domains (2 C−H single + 1 C=C double) → sp² hybridized (leaving 1 unhybridized p orbital for the π bond).",
      whyRightAr: "كل ذرة كربون في الإيثين H₂C=CH₂ حولها 3 مجالات (رابطتين C−H + رابطة مزدوجة) ← تهجين sp².",
      whyWrong: [
        "Unhybridized orbitals cannot explain the 120° trigonal planar bond angles. (ميفسرش الزاوية 120°)",
        "sp belongs to acetylene (C₂H₂, triple bond). (sp للأسيتيلين)",
        null,
        "sp³ belongs to ethane (C₂H₆, all single bonds). (sp³ للإيثان)",
        "Carbon (Period 2) has no valence d orbitals. (الكربون معندوش d)"
      ]
    },
    {
      id: "z9-3", zNum: 3, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      questionEn: "Atoms that are sp² hybridized typically form ___ pi (π) bond(s).",
      options: ["0", "1", "2", "3", "4"],
      correctIndex: 1,
      whyRightEn: "Mixing one s + two p orbitals creates three sp² hybrids and leaves ONE unhybridized p orbital available to form 1 π bond.",
      whyRightAr: "تهجين sp² بيستخدم s واتنين p، فيتبقى أوربيتال p واحد غير مهجن يعمل رابطة باي (π) واحدة ← 1.",
      whyWrong: [
        "0 π bonds corresponds to sp³ (all three p orbitals hybridized). (0 لـ sp³)",
        null,
        "2 π bonds corresponds to sp (two unhybridized p orbitals). (2 لـ sp)",
        "An atom cannot form 3 π bonds using a single leftover p orbital. (مستحيل)",
        "Impossible. (مستحيل)"
      ]
    },
    {
      id: "z9-4", zNum: 4, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      questionEn: "The hybridization of the central atom in XeF₅⁺ is:",
      options: ["sp", "sp²", "sp³", "dsp³", "d²sp³"],
      correctIndex: 4,
      whyRightEn: "XeF₅⁺ has 8 + 35 − 1 = 42 valence e⁻ → 5 bonding pairs + 1 lone pair = 6 electron domains (AX₅E) → d²sp³ (sp³d²).",
      whyRightAr: "XeF₅⁺ فيه 42 إلكترون (5 روابط + زوج حر = 6 مجالات) ← تهجين d²sp³ (sp³d²).",
      whyWrong: [
        "sp is 2 domains. (لمجالين)",
        "sp² is 3 domains. (لـ 3 مجالات)",
        "sp³ is 4 domains. (لـ 4 مجالات)",
        "dsp³ is 5 domains — forgot the lone pair on Xe! (نسي الزوج الحر على Xe!)",
        null
      ]
    },
    {
      id: "z9-5", zNum: 5, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      questionEn: "The hybridization of the central atom in ClF₂⁺ is:",
      options: ["sp", "sp²", "sp³", "dsp³", "d²sp³"],
      correctIndex: 2,
      whyRightEn: "ClF₂⁺ has 7 + 14 − 1 = 20 valence e⁻ → 2 bonding pairs + 2 lone pairs on Cl = 4 domains (AX₂E₂) → sp³.",
      whyRightAr: "ClF₂⁺ فيه 20 إلكترون (رابطتين + زوجين حرين على Cl = 4 مجالات) ← تهجين sp³.",
      whyWrong: [
        "sp (2 domains) ignores both lone pairs on Cl. (نسي الزوجين الحرين)",
        "sp² (3 domains) misses one lone pair. (نسي زوج حر)",
        null,
        "dsp³ (5 domains) applies to ClF₂⁻ (22 e⁻), NOT ClF₂⁺ (20 e⁻)! (فخ: dsp³ لـ ClF₂⁻ مش ClF₂⁺!)",
        "d²sp³ requires 6 domains. (لـ 6 مجالات)"
      ]
    },
    {
      id: "z9-6", zNum: 6, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      questionEn: "The hybridization of the central atom in I₃⁻ is:",
      options: ["sp", "sp²", "sp³", "dsp³", "d²sp³"],
      correctIndex: 3,
      whyRightEn: "I₃⁻ has 3(7) + 1 = 22 valence e⁻ → 2 bonding pairs + 3 lone pairs on central I = 5 electron domains (AX₂E₃) → dsp³ (sp³d)!",
      whyRightAr: "I₃⁻ فيه 22 إلكترون (رابطتين + 3 أزواج حرة = 5 مجالات) ← تهجين dsp³ (sp³d) رغم إن شكله الجزيئي خطي!",
      whyWrong: [
        "TRAP! Even though I₃⁻ is linear in molecular shape, it has 5 electron domains (not 2!), so it is dsp³, NOT sp! (فخ شهير: خطي بـ 5 مجالات فتهجينه dsp³ مش sp!)",
        "sp² is 3 domains. (لـ 3 مجالات)",
        "sp³ is 4 domains. (لـ 4 مجالات)",
        null,
        "d²sp³ is 6 domains. (لـ 6 مجالات)"
      ]
    },
    {
      id: "z9-7", zNum: 7, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      questionEn: "The hybridization of the central atom in O₃ (ozone) is:",
      options: ["sp", "sp²", "sp³", "dsp³", "d²sp³"],
      correctIndex: 1,
      whyRightEn: "O₃ (18 e⁻, :O=O−O: resonance) has 2 bonding domains + 1 lone pair on the central O = 3 domains (AX₂E) → sp².",
      whyRightAr: "الأوزون O₃ حول الأكسجين الوسطي مجالين ربط + زوج حر = 3 مجالات ← تهجين sp².",
      whyWrong: [
        "sp (2 domains) ignores the lone pair on central O. (نسي الزوج الحر)",
        null,
        "sp³ (4 domains) treats the double bond as 2 domains or adds an extra LP. (غلط)",
        "Period 2 oxygen cannot use d orbitals. (الأكسجين معندوش d)",
        "Period 2 oxygen cannot use d orbitals. (الأكسجين معندوش d)"
      ]
    },
    {
      id: "z9-8", zNum: 8, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      questionEn: "Which of the following molecules contains a central atom with sp² hybridization?",
      options: [
        "H₃Al−PCl₃ (Al has 4 bonds; P has 4 bonds)",
        "BF₃ (B has 3 single bonds, 0 lone pairs)",
        "PH₃ (P has 3 bonds + 1 lone pair)",
        "H₂N−NH₂ (each N has 3 bonds + 1 lone pair)",
        "Cl−Be−Cl (Be has 2 bonds, 0 lone pairs)"
      ],
      correctIndex: 1,
      whyRightEn: "BF₃ has 3 bonding domains and 0 lone pairs around B (AX₃, trigonal planar) → sp² hybridization!",
      whyRightAr: "BF₃ حول البورون 3 روابط بدون أزواج حرة (3 مجالات) ← تهجين sp².",
      whyWrong: [
        "Both Al and P have 4 domains → sp³. (sp³)",
        null,
        "PH₃ has 3 BP + 1 LP = 4 domains → sp³. (sp³)",
        "Each N in N₂H₄ has 3 BP + 1 LP = 4 domains → sp³. (sp³)",
        "BeCl₂ has 2 domains (linear) → sp. (sp)"
      ]
    },
    {
      id: "z9-9", zNum: 9, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      questionEn: "What hybridization is predicted for the nitrogen atom in the NO₃⁻ ion?",
      options: ["sp²", "sp³", "dsp³", "d²sp³", "none of these"],
      correctIndex: 0,
      whyRightEn: "NO₃⁻ (24 e⁻) has 3 bonding domains (1 N=O + 2 N−O) and 0 lone pairs on N (AX₃, trigonal planar) → sp².",
      whyRightAr: "أيون النترات NO₃⁻ حول النيتروجين 3 مجالات بدون أزواج حرة ← تهجين sp².",
      whyWrong: [
        null,
        "sp³ (4 domains) wrongly counts the N=O double bond as 2 domains. (حسب الثنائية مجالين)",
        "Period 2 N has no d orbitals. (النيتروجين معندوش d)",
        "Period 2 N has no d orbitals. (النيتروجين معندوش d)",
        "sp² (A) is exact. (A صح)"
      ]
    },
    {
      id: "z9-10", zNum: 10, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      questionEn: "Which of the following does NOT contain at least one pi (π) bond?",
      options: ["H₂CO", "CO₂", "C₂H₄", "C₂H₆", "All of the above (A–D) contain at least one pi bond."],
      correctIndex: 3,
      whyRightEn: "Ethane (C₂H₆, H₃C−CH₃) is a saturated alkane containing ONLY single bonds (7 σ bonds and 0 π bonds)!",
      whyRightAr: "الإيثان C₂H₆ كل روابطه أحادية (7 سيجما و0 باي) ومفيهوش ولا رابطة باي!",
      whyWrong: [
        "H₂C=O contains 1 π bond (in C=O). (فيه 1 باي)",
        "O=C=O contains 2 π bonds (two C=O double bonds). (فيه 2 باي)",
        "H₂C=CH₂ contains 1 π bond (in C=C). (فيه 1 باي)",
        null,
        "C₂H₆ has 0 π bonds. (C₂H₆ مفيهوش باي)"
      ]
    },
    {
      id: "z9-11", zNum: 11, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      context: "Lewis structure shown (methyl vinyl ketone, C₄H₆O):  H₃C − C₃(=O) − C₂(H) = C₁(H₂)",
      questionEn: "Which statement about this molecule is FALSE?",
      options: [
        "There are 10 sigma and 2 pi bonds.",
        "C-2 is sp² hybridized with bond angles of ~120°.",
        "Oxygen is sp³ hybridized.",
        "This molecule contains 28 valence electrons.",
        "There are some H−C−H bond angles of about 109° in the molecule."
      ],
      correctIndex: 2,
      whyRightEn: "Oxygen (=O:) has 1 double bond + 2 lone pairs = 3 electron domains → it is sp² hybridized, NOT sp³!",
      whyRightAr: "ذرة الأكسجين (=O:) عليها رابطة ثنائية + زوجين حرين = 3 مجالات إلكترونية ← تهجينها sp² مش sp³! فـ C غلط.",
      whyWrong: [
        "True: 6 C−H + 3 C−C + 1 C−O = 10 σ bonds; 1 C=O + 1 C=C = 2 π bonds. (صحيحة)",
        "True: C-2 has 3 domains (C=C, C−C, C−H) → sp², ~120°. (صحيحة)",
        null,
        "True: 4(4) + 6(1) + 6 = 28 valence e⁻. (صحيحة)",
        "True: the −CH₃ carbon is sp³ tetrahedral (~109.5°). (صحيحة)"
      ]
    },
    {
      id: "z9-12", zNum: 12, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      questionEn: "Which statement about N₂ is FALSE?",
      options: [
        "It is a gas at room temperature.",
        "The oxidation state is +3 on one N and −3 on the other.",
        "It has one sigma and two pi bonds between the two atoms.",
        "It can combine with H₂ to form NH₃.",
        "It has two pairs of nonbonding electrons."
      ],
      correctIndex: 1,
      whyRightEn: "In elemental N₂ (:N≡N:), both atoms are identical so the oxidation state of EACH nitrogen atom is ZERO (0), NOT +3 and −3!",
      whyRightAr: "في الجزيء العنصري N₂، عدد التأكسد لكل ذرة نيتروجين = 0 مش +3 و−3! فـ B غلط.",
      whyWrong: [
        "True: N₂ makes up ~78% of air (gas at room temp). (صحيحة)",
        null,
        "True: N≡N triple bond = 1 σ + 2 π bonds. (صحيحة)",
        "True: Haber process (N₂ + 3 H₂ → 2 NH₃). (صحيحة)",
        "True: one lone pair on each N = 2 nonbonding pairs total. (صحيحة)"
      ]
    },
    {
      id: "z9-13", zNum: 13, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      context: "Lewis structure shown:  H₃C − O − C₁(H₂) − C₂ ≡ C₃ − C₄(H) = N − H",
      questionEn: "What is the hybridization of the atoms O, C-1, C-2, and C-4, respectively?",
      options: [
        "sp³,  sp³,  sp,  sp²",
        "sp,  sp³,  sp,  sp",
        "sp,  sp²,  sp,  sp²",
        "sp²,  sp³,  sp²,  sp³",
        "sp³,  sp,  sp,  sp²"
      ],
      correctIndex: 0,
      whyRightEn: "O (2 single bonds + 2 LPs = 4 domains) → sp³; C-1 (4 single bonds = 4) → sp³; C-2 (1 triple + 1 single = 2) → sp; C-4 (1 double + 2 single = 3) → sp² ⇒ sp³, sp³, sp, sp² (A)!",
      whyRightAr: "O (رابطتين + زوجين حرين = 4 ← sp³)، C-1 (4 أحادية ← sp³)، C-2 (ثلاثية وأحادية = 2 ← sp)، C-4 (ثنائية واتنين أحادية = 3 ← sp²) ← اختيار A.",
      whyWrong: [
        null,
        "O is sp³ (not sp) and C-4 is sp² (not sp). (غلط في O وC-4)",
        "O is sp³ and C-1 is sp³. (غلط في O وC-1)",
        "O is sp³, C-2 is sp, and C-4 is sp². (غلط)",
        "C-1 has 4 single bonds (sp³, not sp). (C-1 تهجينها sp³)"
      ]
    },
    {
      id: "z9-14", zNum: 14, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      context: "Molecule shown:  H₃C − C(=O) − CH(Cl) − C≡N",
      questionEn: "What is the hybridization of the carbon atom that is double-bonded to oxygen?",
      options: ["sp", "sp²", "sp³", "dsp³", "d²sp³"],
      correctIndex: 1,
      whyRightEn: "The carbonyl C(=O) has 3 domains (1 C=O double + 2 C−C single, 0 LPs) → sp².",
      whyRightAr: "كربون مجموعة C=O حوله 3 مجالات إلكترونية ← تهجين sp².",
      whyWrong: [
        "sp requires 2 domains (like the −C≡N carbon). (ده بتاع كربون السيانيد)",
        null,
        "sp³ requires 4 domains (all single bonds). (ده لـ 4 روابط أحادية)",
        "Carbon has no d orbitals. (الكربون معندوش d)",
        "Carbon has no d orbitals. (الكربون معندوش d)"
      ]
    },
    {
      id: "z9-15", zNum: 15, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      context: "Molecule shown:  H₃C − C(=O) − CH(Cl) − C≡N",
      questionEn: "What is the hybridization of the carbon atom that is bonded to chlorine?",
      options: ["sp", "sp²", "sp³", "dsp³", "d²sp³"],
      correctIndex: 2,
      whyRightEn: "The −CH(Cl)− carbon has 4 single bonds (C−Cl, C−H, and two C−C) = 4 domains → sp³.",
      whyRightAr: "ذرة الكربون المرتبطة بالكلور عاملة 4 روابط أحادية (4 مجالات) ← تهجين sp³.",
      whyWrong: [
        "sp is 2 domains. (لمجالين)",
        "sp² is 3 domains. (لـ 3 مجالات)",
        null,
        "Carbon cannot use d orbitals. (معندوش d)",
        "Carbon cannot use d orbitals. (معندوش d)"
      ]
    },
    {
      id: "z9-16", zNum: 16, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      context: "Molecule shown:  H₃C − C(=O) − CH(Cl) − C≡N:",
      questionEn: "What is the hybridization of the nitrogen atom?",
      options: ["sp", "sp²", "sp³", "dsp³", "d²sp³"],
      correctIndex: 0,
      whyRightEn: "The terminal −C≡N: nitrogen has 1 triple bond + 1 lone pair = 2 electron domains → sp hybridization!",
      whyRightAr: "النيتروجين الطرفي (−C≡N:) عليه رابطة ثلاثية + زوج حر = مجالين إلكترونيين ← تهجين sp.",
      whyWrong: [
        null,
        "sp² requires 3 domains (e.g., C=N−H). (لـ 3 مجالات)",
        "sp³ requires 4 domains (e.g., −NH₂). (لـ 4 مجالات)",
        "Period 2 N has no d orbitals. (معندوش d)",
        "Period 2 N has no d orbitals. (معندوش d)"
      ]
    },
    {
      id: "z9-17", zNum: 17, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      context: "Molecule shown:  H₃C − C(=O:) − CH(Cl) − C≡N",
      questionEn: "What is the hybridization of the oxygen atom?",
      options: ["sp", "sp²", "sp³", "dsp³", "d²sp³"],
      correctIndex: 1,
      whyRightEn: "The carbonyl oxygen (=O:) has 1 double bond + 2 lone pairs = 3 electron domains → sp² hybridization!",
      whyRightAr: "الأكسجين (=O:) عليه رابطة ثنائية + زوجين حرين = 3 مجالات ← تهجين sp².",
      whyWrong: [
        "sp is 2 domains. (لمجالين)",
        null,
        "sp³ is 4 domains (e.g., H−O−H with 2 single bonds + 2 LPs). (ده لأكسجين الروابط الأحادية زي H₂O)",
        "Period 2 O has no d orbitals. (معندوش d)",
        "Period 2 O has no d orbitals. (معندوش d)"
      ]
    },
    {
      id: "z9-18", zNum: 18, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      questionEn: "The hybridization of I in IF₄⁻ is:",
      options: ["sp", "sp²", "sp³", "dsp³", "d²sp³"],
      correctIndex: 4,
      whyRightEn: "IF₄⁻ (7 + 28 + 1 = 36 e⁻) has 4 bonding pairs + 2 lone pairs on I = 6 domains (AX₄E₂, square planar) → d²sp³ (sp³d²).",
      whyRightAr: "IF₄⁻ فيه 36 إلكترون (4 روابط + زوجين حرين = 6 مجالات) ← تهجين d²sp³.",
      whyWrong: [
        "sp is 2 domains. (لمجالين)",
        "sp² is 3 domains. (لـ 3 مجالات)",
        "sp³ ignores the 2 lone pairs on I! (نسي الزوجين الحرين!)",
        "dsp³ is 5 domains (missed one lone pair). (نسي زوج حر)",
        null
      ]
    },
    {
      id: "z9-19", zNum: 19, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      questionEn: "The hybridization of Cl in ClF₂⁺ is:",
      options: ["sp", "sp²", "sp³", "dsp³", "d²sp³"],
      correctIndex: 2,
      whyRightEn: "ClF₂⁺ (20 valence e⁻) has 2 bonding pairs + 2 lone pairs = 4 domains (AX₂E₂, bent) → sp³.",
      whyRightAr: "ClF₂⁺ (20 إلكترون): رابطتين + زوجين حرين = 4 مجالات ← تهجين sp³.",
      whyWrong: [
        "sp ignores both lone pairs. (نسي الزوجين الحرين)",
        "sp² misses one lone pair. (نسي زوج حر)",
        null,
        "dsp³ is for ClF₂⁻ (22 e⁻), not ClF₂⁺ (20 e⁻). (ده لـ ClF₂⁻)",
        "d²sp³ is 6 domains. (لـ 6 مجالات)"
      ]
    },
    {
      id: "z9-20", zNum: 20, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      context: "Molecule shown:  H₂C₁ = C₂H − C₃(=O) − C₄H₂ − C₅≡N",
      questionEn: "Specify the hybridization of each carbon atom (C-1, C-2, C-3, C-4, C-5):",
      options: [
        "sp²,  sp²,  sp²,  sp³,  sp",
        "sp²,  sp²,  sp²,  sp³,  sp³",
        "sp²,  sp²,  sp³,  sp³,  sp²",
        "sp²,  sp²,  sp³,  sp³,  sp³",
        "sp²,  sp,  sp,  sp²,  sp"
      ],
      correctIndex: 0,
      whyRightEn: "C-1 (=CH₂, 3 domains) = sp²; C-2 (=CH−, 3 domains) = sp²; C-3 (C=O, 3 domains) = sp²; C-4 (−CH₂−, 4 single) = sp³; C-5 (−C≡N, 2 domains) = sp → choice A!",
      whyRightAr: "C-1 وC-2 وC-3 كل واحد فيهم عنده رابطة ثنائية (3 مجالات ← sp²)، C-4 أربع أحادية (← sp³)، C-5 ثلاثية (← sp) ← اختيار A.",
      whyWrong: [
        null,
        "C-5 has a triple bond (sp, not sp³). (C-5 ثلاثية فتهجينها sp)",
        "C-3 is sp² (C=O) and C-5 is sp (C≡N). (غلط في C-3 وC-5)",
        "Both C-3 and C-5 are wrong. (غلط)",
        "C-2, C-3, and C-4 are all wrong. (غلط)"
      ]
    },
    {
      id: "z9-21", zNum: 21, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      questionEn: "The hybridization of the central atom, Al, in AlBr₃ (gaseous monomer) is:",
      options: ["sp", "sp²", "sp³", "dsp³", "d²sp³"],
      correctIndex: 1,
      whyRightEn: "Al (Group 3A) forms 3 single bonds with Br and has 0 lone pairs (3 domains, AX₃, trigonal planar like BF₃) → sp².",
      whyRightAr: "AlBr₃ (زي BF₃): الألومنيوم عامل 3 روابط أحادية بدون أزواج حرة (3 مجالات) ← تهجين sp².",
      whyWrong: [
        "sp is 2 domains. (لمجالين)",
        null,
        "sp³ requires 4 domains (Al has no lone pair!). (مفيش زوج حر على Al)",
        "dsp³ is 5 domains. (لـ 5 مجالات)",
        "d²sp³ is 6 domains. (لـ 6 مجالات)"
      ]
    },
    {
      id: "z9-22", zNum: 22, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      questionEn: "The hybridization of Se in SeF₆ is:",
      options: ["sp", "sp²", "sp³", "dsp³", "d²sp³"],
      correctIndex: 4,
      whyRightEn: "SeF₆ (6 + 42 = 48 e⁻) has 6 bonding pairs and 0 lone pairs on Se (AX₆, octahedral) → d²sp³ (sp³d²).",
      whyRightAr: "SeF₆ (زي SF₆): 6 روابط بدون أزواج حرة (6 مجالات) ← تهجين d²sp³.",
      whyWrong: [
        "sp is 2 domains. (لمجالين)",
        "sp² is 3 domains. (لـ 3 مجالات)",
        "sp³ is 4 domains. (لـ 4 مجالات)",
        "dsp³ is 5 domains. (لـ 5 مجالات)",
        null
      ]
    },
    {
      id: "z9-23", zNum: 23, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      questionEn: "The hybridization of Br in BrF₃ is:",
      options: ["sp", "sp²", "sp³", "dsp³", "d²sp³"],
      correctIndex: 3,
      whyRightEn: "BrF₃ (7 + 21 = 28 e⁻) has 3 bonding pairs + 2 lone pairs on Br = 5 electron domains (AX₃E₂, T-shaped) → dsp³ (sp³d)!",
      whyRightAr: "BrF₃ فيه 28 إلكترون: 3 روابط + زوجين حرين على البروم = 5 مجالات ← تهجين dsp³.",
      whyWrong: [
        "sp is 2 domains. (لمجالين)",
        "sp² ignores both lone pairs on Br! (نسي الزوجين الحرين!)",
        "sp³ misses one lone pair. (نسي زوج حر)",
        null,
        "d²sp³ is 6 domains. (لـ 6 مجالات)"
      ]
    },
    {
      id: "z9-24", zNum: 24, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      questionEn: "The hybridization of the lead atom in PbCl₄ is:",
      options: ["dsp²", "sp²", "d²sp³", "dsp³", "none of these"],
      correctIndex: 4,
      whyRightEn: "Pb (Group 4A) in PbCl₄ has 4 single bonds and 0 lone pairs = 4 domains (AX₄, tetrahedral) → sp³, which is NOT listed among A–D → none of these (E)!",
      whyRightAr: "الرصاص في PbCl₄ حوله 4 روابط بدون أزواج حرة ← تهجين sp³، وده مش موجود في A–D ← اختيار E (none of these)!",
      whyWrong: [
        "dsp² is for square planar transition-metal complexes, not tetrahedral PbCl₄. (غلط)",
        "sp² is 3 domains, not 4. (لـ 3 مجالات)",
        "d²sp³ is 6 domains. (لـ 6 مجالات)",
        "dsp³ is 5 domains. (لـ 5 مجالات)",
        null
      ]
    },
    {
      id: "z9-25", zNum: 25, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      questionEn: "The hybridization of the central atom in NO₃⁻ is:",
      options: ["p³", "sp²", "sp³", "sp", "dsp²"],
      correctIndex: 1,
      whyRightEn: "NO₃⁻ has 3 bonding domains and 0 lone pairs on N (trigonal planar) → sp².",
      whyRightAr: "NO₃⁻ حول النيتروجين 3 مجالات بدون أزواج حرة ← تهجين sp².",
      whyWrong: [
        "p³ is not a valid hybridization scheme. (مفيش تهجين اسمه p³)",
        null,
        "sp³ requires 4 domains (multiple bond counts as 1 domain). (محتاج 4 مجالات)",
        "sp is 2 domains. (لمجالين)",
        "Period 2 N has no valence d orbitals. (النيتروجين معندوش d)"
      ]
    },
    {
      id: "z9-26", zNum: 26, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      context: "Tetracyanoethylene: (N≡C)₂C=C(C≡N)₂   (central C=C double bond attached to four −C≡N groups)",
      questionEn: "How many sigma (σ) and pi (π) bonds are in tetracyanoethylene?",
      options: ["4 sigma and 5 pi", "6 sigma and 8 pi", "9 sigma and 8 pi", "9 sigma and 9 pi", "5 sigma and 8 pi"],
      correctIndex: 3,
      whyRightEn: "Connections: 1 C=C (1σ + 1π) + 4 C−C single (4σ) + 4 C≡N triple (4σ + 8π) ⇒ total = 9 σ bonds and 9 π bonds!",
      whyRightAr: "نعدّ: رابطة C=C (1σ+1π) + أربع روابط C−C (4σ) + أربع روابط C≡N ثلاثية (4σ+8π) = 9 سيجما و9 باي ← اختيار D!",
      whyWrong: [
        "Severely undercounted both σ and π bonds. (ناقص جداً)",
        "Undercounted both σ and π bonds. (ناقص)",
        "9 sigma is right, but forgot the 1 π bond in the central C=C double bond (8 + 1 = 9 π)! (نسي رابطة الباي بتاعة C=C الوسطية!)",
        null,
        "Missed the 4 C−C σ bonds and the C=C π bond. (نسي روابط)"
      ]
    },
    {
      id: "z9-27", zNum: 27, chapterId: "ch4", topicId: "ch4-lewis", dif: "Moderate", ref: "9.1",
      context: "Tetracyanoethylene: (:N≡C)₂C=C(C≡N:)₂",
      questionEn: "How many nonbonded electron PAIRS (lone pairs) are in tetracyanoethylene?",
      options: ["0", "2", "4", "5", "8"],
      correctIndex: 2,
      whyRightEn: "All 6 carbons have 4 bonds (0 LPs). Each of the 4 terminal nitrogen atoms (:N≡C−) has 1 lone pair → 4 lone pairs total!",
      whyRightAr: "الكربونات كلها 0 أزواج حرة، وكل ذرة نيتروجين من الأربعة عليها زوج حر واحد ← 4 أزواج حرة (C).",
      whyWrong: [
        "Forgot the lone pairs on all 4 nitrogen atoms! (نسي الأزواج الحرة على النيتروجين!)",
        "There are 4 N atoms, not 2. (فيه 4 نيتروجين مش 2)",
        null,
        "Only 4 N atoms carry lone pairs. (4 بس)",
        "8 is the number of nonbonding ELECTRONS, not PAIRS! (فخ: 8 ده عدد الإلكترونات مش عدد الأزواج!)"
      ]
    },
    {
      id: "z9-28", zNum: 28, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      context: "Tetracyanoethylene: (:N≡C)₂C=C(C≡N:)₂",
      questionEn: "How many of the atoms in tetracyanoethylene are sp² hybridized?",
      options: ["2", "4", "6", "8", "10"],
      correctIndex: 0,
      whyRightEn: "ONLY the 2 central carbons of the C=C double bond have 3 electron domains → 2 sp²-hybridized atoms! (All 4 cyano C and 4 cyano N are sp.)",
      whyRightAr: "ذرتي الكربون الوسطيتين بتوع الرابطة الثنائية C=C بس هم اللي حواليهم 3 مجالات ← 2 ذرة مهجنة sp².",
      whyWrong: [
        null,
        "4 counts the cyano carbons (which are sp, not sp²!). (الـ 4 كربونات سيانيد تهجينهم sp)",
        "Only 2 of the 6 carbons are sp²; the other 4 are sp. (اتنين بس مش 6)",
        "8 is the number of sp-hybridized atoms! (8 ده عدد ذرات sp!)",
        "10 is the total number of atoms in the entire molecule. (10 ده كل الذرات)"
      ]
    },
    {
      id: "z9-29", zNum: 29, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      context: "Tetracyanoethylene: (:N≡C)₂C=C(C≡N:)₂",
      questionEn: "How many of the atoms in tetracyanoethylene are sp hybridized?",
      options: ["2", "4", "6", "8", "10"],
      correctIndex: 3,
      whyRightEn: "Each of the 4 cyano carbons (−C≡N, 2 domains) AND each of the 4 cyano nitrogens (≡N:, 1 triple + 1 LP = 2 domains) is sp hybridized → 4 + 4 = 8 atoms!",
      whyRightAr: "الـ 4 ذرات كربون سيانيد + الـ 4 ذرات نيتروجين (كل واحدة ليها رابطة ثلاثية + زوج حر = مجالين) ← المجموع 8 ذرات مهجنة sp!",
      whyWrong: [
        "2 is the number of sp² atoms. (2 ده عدد sp²)",
        "4 counts only the cyano carbons and forgets the 4 sp-hybridized N atoms! (نسي الـ 4 ذرات نيتروجين!)",
        "6 is the total number of carbons (2 are sp², 4 are sp). (غلط)",
        null,
        "10 includes the 2 sp² central carbons. (شمل الـ 2 sp²)"
      ]
    },
    {
      id: "z9-30", zNum: 30, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      context: "I. CH₃CH₂CH₂CH₃\nII. CH₃CH=CHCH₃\nIII. CH₂=CH−CH=CH₂\nIV. H−C≡C−H",
      questionEn: "In which of the compounds above is there MORE THAN ONE kind of hybridization (sp, sp², sp³) for carbon?",
      options: ["II and III", "II only", "III and IV", "I, II, and III", "III only"],
      correctIndex: 1,
      whyRightEn: "In II (2-butene, CH₃−CH=CH−CH₃), the two outer CH₃ carbons are sp³ while the two inner =CH− carbons are sp² → TWO kinds of C hybridization! (I is all sp³; III is all sp²; IV is all sp.)",
      whyRightAr: "في II (CH₃−CH=CH−CH₃) فيه كربونات sp³ (الطرفين) وكربونات sp² (في النص)! أما I كله sp³، وIII كله sp²، وIV كله sp ← II فقط (B).",
      whyWrong: [
        "In III (1,3-butadiene), EVERY carbon has a double bond, so ALL 4 carbons are sp² (only one kind!). (في III كل الكربونات sp²!)",
        null,
        "III is all sp² and IV is all sp. (كل واحد فيه نوع واحد بس)",
        "I is all sp³ and III is all sp². (I وIII فيهم نوع واحد)",
        "III has only sp² carbons. (III كله sp²)"
      ]
    },
    {
      id: "z9-31", zNum: 31, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      context: "Molecule skeleton:  CH₃−CH(CH₃)−C(=O)−C≡N",
      questionEn: "When you complete the Lewis structure for this molecule, it has ___ sigma (σ) and ___ pi (π) bonds.",
      options: ["4, 5", "6, 3", "11, 5", "13, 2", "13, 3"],
      correctIndex: 4,
      whyRightEn: "Every atom-to-atom link has 1 σ bond: 7 C−H + 4 C−C + 1 C−O + 1 C−N = 13 σ bonds! Pi bonds: 1 (in C=O) + 2 (in C≡N) = 3 π bonds → (13, 3)!",
      whyRightAr: "روابط سيجما: 7 C−H + 4 C−C + 1 C−O + 1 C−N = 13 رابطة σ. وروابط باي: 1 (في C=O) + 2 (في C≡N) = 3 روابط π ← (13, 3)!",
      whyWrong: [
        "Missed C−H bonds and miscounted π bonds. (غلط)",
        "Missed the 7 C−H σ bonds! (نسي الـ 7 روابط C−H)",
        "11 is only the single bonds (forgot the σ inside C=O and C≡N!) and 5 counted total lines instead of π bonds. (نسي سيجما جوه الثنائية والثلاثية)",
        "13 σ is right, but C=O (1π) + C≡N (2π) = 3 π bonds, NOT 2! (عدّ 2 باي بدل 3!)",
        null
      ]
    },
    {
      id: "z9-32", zNum: 32, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      questionEn: "Which of the following substances contains TWO pi (π) bonds?",
      options: ["C₂H₄", "C₃H₈", "C₂H₂", "C₂H₆", "CH₄"],
      correctIndex: 2,
      whyRightEn: "Acetylene (H−C≡C−H) has a triple bond consisting of 1 σ bond and 2 π bonds!",
      whyRightAr: "الأسيتيلين C₂H₂ فيه رابطة ثلاثية = 1 سيجما + 2 باي.",
      whyWrong: [
        "C₂H₄ (double bond) has only 1 π bond. (فيه 1 باي بس)",
        "C₃H₈ (alkane) has 0 π bonds. (0 باي)",
        null,
        "C₂H₆ (alkane) has 0 π bonds. (0 باي)",
        "CH₄ (alkane) has 0 π bonds. (0 باي)"
      ]
    },
    {
      id: "z9-33", zNum: 33, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      questionEn: "Consider the molecule C₂H₄. The hybridization of each C atom is:",
      options: ["sp", "sp²", "sp³", "dsp³", "d²sp³"],
      correctIndex: 1,
      whyRightEn: "Each C in H₂C=CH₂ has 3 electron domains (2 single + 1 double) → sp².",
      whyRightAr: "كل ذرة كربون في الإيثين حولها 3 مجالات ← تهجين sp².",
      whyWrong: [
        "sp is for C₂H₂ (2 domains). (ده لـ C₂H₂)",
        null,
        "sp³ is for C₂H₆ (4 domains). (ده لـ C₂H₆)",
        "Carbon has no valence d orbitals. (معندوش d)",
        "Carbon has no valence d orbitals. (معندوش d)"
      ]
    },
    {
      id: "z9-34", zNum: 34, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      questionEn: "A π (pi) bond is the result of the:",
      options: [
        "overlap of two s orbitals",
        "overlap of an s orbital and a p orbital",
        "overlap of two p orbitals along their axes",
        "sidewise overlap of two parallel p orbitals",
        "sidewise overlap of two s orbitals"
      ],
      correctIndex: 3,
      whyRightEn: "A π bond forms from sideways (lateral) overlap of two parallel unhybridized p orbitals, placing electron density ABOVE and BELOW the internuclear axis.",
      whyRightAr: "رابطة باي (π) بتنتج من التداخل الجانبي لأوربيتالين p متوازيين (sidewise overlap of two parallel p orbitals).",
      whyWrong: [
        "s–s overlap is head-on → ALWAYS a σ bond! (تداخل بالرأس = سيجما)",
        "s–p overlap along the axis forms a σ bond. (سيجما)",
        "End-to-end (head-on) p–p overlap along the bond axis forms a σ bond, NOT a π bond! (تداخل بالرأس = سيجما)",
        null,
        "Spherical s orbitals have no lobes to overlap sidewise; they only form σ bonds. (s كروي بيعمل سيجما بس)"
      ]
    },
    {
      id: "z9-35", zNum: 35, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      questionEn: "When a carbon atom has sp³ hybridization, it has:",
      options: [
        "four π bonds",
        "three π bonds and one σ bond",
        "two π bonds and two σ bonds",
        "one π bond and three σ bonds",
        "four σ bonds"
      ],
      correctIndex: 4,
      whyRightEn: "In sp³ hybridization, all four valence orbitals (2s + three 2p) are hybridized into four equivalent sp³ orbitals — leaving ZERO unhybridized p orbitals for π bonding → 4 σ bonds!",
      whyRightAr: "في تهجين sp³ كل أوربيتالات الكربون الأربعة مهجنة ومفيش ولا أوربيتال p فاضي يعمل باي ← 4 روابط سيجما (four σ bonds).",
      whyWrong: [
        "Zero unhybridized p orbitals → 0 π bonds! (مفيش ولا باي)",
        "0 π bonds in sp³. (مفيش باي)",
        "2 π + 2 σ describes an sp carbon (e.g., CO₂ or C₂H₂). (ده لـ sp)",
        "1 π + 3 σ describes an sp² carbon (e.g., C₂H₄). (ده لـ sp²)",
        null
      ]
    },
    {
      id: "z9-36", zNum: 36, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      context: "Skeletal structure of cyanogen:  N−C−C−N   → Complete Lewis structure:  :N≡C−C≡N:",
      questionEn: "How many of the atoms in cyanogen (:N≡C−C≡N:) are sp hybridized?",
      options: ["0", "1", "2", "3", "4"],
      correctIndex: 4,
      whyRightEn: "Each C has 1 triple + 1 single = 2 domains (sp), AND each N has 1 triple + 1 LP = 2 domains (sp) → ALL 4 atoms are sp hybridized!",
      whyRightAr: "كل ذرة كربون حولها مجالين (sp)، وكل ذرة نيتروجين عليها ثلاثية + زوج حر = مجالين (sp) ← كل الذرات الـ 4 مهجنة sp!",
      whyWrong: [
        "All 4 atoms are sp! (الأربعة كلهم sp)",
        "All 4 are sp. (غلط)",
        "2 counts only the carbons and forgets the 2 sp-hybridized nitrogens! (نسي ذرتين النيتروجين!)",
        "Symmetric molecule — cannot be 3! (الجزيء متماثل)",
        null
      ]
    },
    {
      id: "z9-37", zNum: 37, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      context: "Complete Lewis structure of cyanogen:  :N≡C−C≡N:",
      questionEn: "How many pi (π) bonds does cyanogen (:N≡C−C≡N:) contain?",
      options: ["0", "2", "4", "6", "7"],
      correctIndex: 2,
      whyRightEn: "Two triple bonds (C≡N), each containing 2 π bonds → 2 × 2 = 4 π bonds (and 3 σ bonds).",
      whyRightAr: "فيه رابطتين ثلاثيتين (C≡N)، كل ثلاثية فيها رابطتين باي ← 2 × 2 = 4 روابط باي!",
      whyWrong: [
        "Triple bonds contain 2 π bonds each. (غلط)",
        "2 is the number of π bonds in ONE triple bond (forgot there are two C≡N groups!). (نسي إن فيه رابطتين ثلاثيتين)",
        null,
        "6 counts all lines in both triple bonds (including the 2 σ bonds!). (عدّ السيجما مع الباي)",
        "7 is the total number of bond lines (3σ + 4π). (ده إجمالي سيجما + باي)"
      ]
    },
    {
      id: "z9-38", zNum: 38, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      context: "Three 6-carbon ring molecules:\n(I) C₆H₆ (benzene: 3 C=C double bonds)\n(II) C₆H₈ (1,3-cyclohexadiene: 2 C=C double bonds)\n(III) C₆H₁₀ (cyclohexene: 1 C=C double bond)",
      questionEn: "Which molecule(s) have p orbitals that share an electron pair to create π bonding?",
      options: ["I", "II", "III", "all of the above", "none of the above"],
      correctIndex: 3,
      whyRightEn: "ALL THREE molecules contain at least one C=C double bond (3 in benzene, 2 in C₆H₈, 1 in C₆H₁₀), and EVERY C=C double bond has a π bond formed by sideways p-orbital overlap → D!",
      whyRightAr: "التلات جزيئات فيهم روابط ثنائية C=C (3 في البنزين، 2 في II، و1 في III)، وكل رابطة ثنائية فيها رابطة باي من تداخل أوربيتالات p ← all of the above (D).",
      whyWrong: [
        "II and III also contain C=C π bonds. (II وIII فيهم باي برضه)",
        "I and III also contain π bonds. (I وIII فيهم باي)",
        "I and II also contain π bonds. (I وII فيهم باي)",
        null,
        "All three have π bonds. (التلاتة فيهم باي)"
      ]
    },
    {
      id: "z9-39", zNum: 39, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      context: "Three 6-carbon ring molecules: (I) C₆H₆ (benzene), (II) C₆H₈ (1,3-cyclohexadiene), (III) C₆H₁₀ (cyclohexene)",
      questionEn: "Which molecule(s) have at least one carbon atom that is sp hybridized?",
      options: ["I", "II", "III", "all of the above", "none of the above"],
      correctIndex: 4,
      whyRightEn: "sp carbon requires a triple bond (C≡C) or cumulated double bonds (=C=). Here EVERY carbon is either sp² (=CH−) or sp³ (−CH₂−) → NONE of them has an sp carbon (E)!",
      whyRightAr: "التهجين sp محتاج رابطة ثلاثية أو رابطتين ثنائيتين على نفس الكربون؛ لكن في التلات حلقات كل الكربونات يا sp² يا sp³ ← none of the above (E).",
      whyWrong: [
        "All 6 carbons in benzene are sp². (كل كربونات البنزين sp²)",
        "C₆H₈ has four sp² and two sp³ carbons. (sp² وsp³ فقط)",
        "C₆H₁₀ has two sp² and four sp³ carbons. (sp² وsp³ فقط)",
        "None of them contains an sp carbon. (ولا واحد فيهم sp)",
        null
      ]
    },
    {
      id: "z9-40", zNum: 40, chapterId: "ch4", topicId: "ch4-lewis", dif: "Easy", ref: "9.5",
      context: "Three 6-carbon ring molecules: (I) C₆H₆ (benzene), (II) C₆H₈ (1,3-cyclohexadiene), (III) C₆H₁₀ (cyclohexene)",
      questionEn: "Which molecule(s) have EQUIVALENT C−C bonds throughout the entire molecule?",
      options: ["I", "II", "III", "all of the above", "none of the above"],
      correctIndex: 0,
      whyRightEn: "ONLY benzene (I, C₆H₆) has complete cyclic π-electron delocalization (resonance) around the entire ring, making all six C−C bonds identical (BO = 1.5, 139 pm)! II and III have distinct single and double C−C bonds.",
      whyRightAr: "البنزين (I) فقط عنده رنين وعدم تمركز كامل لـ π حول الحلقة كلها فكل الروابط الـ 6 متساوية (رتبة 1.5)؛ أما II وIII ففيهم روابط أحادية طويلة وثنائية قصيرة.",
      whyWrong: [
        null,
        "C₆H₈ has two −CH₂− (sp³) carbons breaking ring resonance, so single and double bonds have different lengths. (فيه روابط أحادية وثنائية مختلفة)",
        "C₆H₁₀ has one short C=C double bond and five longer C−C single bonds. (فيه 5 أحادية و1 ثنائية)",
        "Only benzene (I) has all equal C−C bonds. (البنزين بس)",
        "Benzene (I) is the classic example of equivalent delocalized bonds. (البنزين صح)"
      ]
    },
    {
      id: "z9-41", zNum: 41, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      questionEn: "True or False: Whenever a set of equivalent tetrahedral atomic orbitals is required, an atom will adopt a set of sp³ orbitals.",
      options: ["True", "False"],
      correctIndex: 0,
      whyRightEn: "True! Four equivalent tetrahedral bonding orbitals (109.5°) are always generated by sp³ hybridization.",
      whyRightAr: "صح (True)! الترتيب الرباعي الأوجه المتكافئ (109.5°) دايماً يقابله تهجين sp³.",
      whyWrong: [null, "This is a verbatim true principle from Zumdahl §9.1. (صحيحة نصاً)"]
    },
    {
      id: "z9-42", zNum: 42, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      questionEn: "True or False: The hybridization of the B in BH₃ is sp³.",
      options: ["True", "False"],
      correctIndex: 1,
      whyRightEn: "False! BH₃ has 3 bonding pairs and 0 lone pairs on B (trigonal planar, 120°) → sp² hybridization, NOT sp³!",
      whyRightAr: "غلط (False)! البورون في BH₃ حوله 3 مجالات بدون أزواج حرة ← تهجين sp² مش sp³!",
      whyWrong: ["BH₃ has only 3 electron domains around B (sp²). (3 مجالات فقط = sp²)", null]
    },
    {
      id: "z9-43", zNum: 43, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      questionEn: "True or False: The hybridization of a molecule is measured experimentally in order to determine the shape of the molecule.",
      options: ["True", "False"],
      correctIndex: 1,
      whyRightEn: "False! It is the EXACT OPPOSITE: hybridization is a theoretical bonding model — we determine/measure the molecular SHAPE first (or predict it with VSEPR), and THEN assign the hybridization to match that shape!",
      whyRightAr: "غلط (False)! العكس تماماً: التهجين نموذج نظري مبنيتقفاسش مباشرة في المعمل؛ إحنا بنقيس أو نحدد الشكل الهندسي الأول وبعدين نختار التهجين المناسب ليه!",
      whyWrong: ["Hybridization cannot be directly measured experimentally; geometry is determined first. (الشكل بيتحدد الأول مش العكس)", null]
    },
    {
      id: "z9-44", zNum: 44, chapterId: "ch4", topicId: "ch4-mot", dif: "Easy", ref: "9.2",
      questionEn: "Which of the following statements about molecular orbitals (MOs) is TRUE?",
      options: [
        "Electrons are never found in an antibonding MO.",
        "All antibonding MOs are higher in energy than the atomic orbitals of which they are composed.",
        "Antibonding MOs have electron density mainly outside the space between the two nuclei.",
        "None of the above is true.",
        "Two of the above statements are true."
      ],
      correctIndex: 4,
      whyRightEn: "BOTH B and C are true! Antibonding MOs (σ*, π*) are higher in energy than their parent atomic orbitals (B) AND have a node between the nuclei so electron density lies mainly outside the internuclear region (C). Statement A is false (e.g., O₂, F₂, N₂ all have electrons in σ*2s / π*2p) → E!",
      whyRightAr: "العبارتين B وC صح مع بعض (المدارات ضد الترابطية أعلى طاقة من الأوربيتالات الذرية وكثافتها الإلكترونية خارج المنطقة بين النواتين)، أما A فغلط لأن O₂ وF₂ فيهم إلكترونات في المدارات ضد الترابطية ← E (عبارتان مما سبق).",
      whyWrong: [
        "False: O₂, F₂, and even Li₂/N₂ have electrons occupying antibonding MOs like σ*2s or π*2p! (غلط)",
        "True, AND C is also true → choose E. (صح بس C صح كمان)",
        "True, AND B is also true → choose E. (صح بس B صح كمان)",
        "Both B and C are true. (B وC صح)",
        null
      ]
    },
    {
      id: "z9-45", zNum: 45, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.2",
      context: "I. The hybridization of boron in BF₃ is sp².\nII. The molecule XeF₄ is nonpolar.\nIII. The bond order of N₂ is three.\nIV. The molecule HCN has two pi bonds and two sigma bonds.",
      questionEn: "Which of the above statements is (are) INCORRECT?",
      options: [
        "All four statements are correct.",
        "II is incorrect.",
        "I and IV are incorrect.",
        "II and III are incorrect.",
        "II, III, and IV are incorrect."
      ],
      correctIndex: 0,
      whyRightEn: "Check every single one: (I) BF₃ = 3 domains = sp² ✓; (II) XeF₄ = square planar symmetric = nonpolar ✓; (III) N₂ = 14 e⁻ = BO 3 ✓; (IV) H−C≡N = 2σ + 2π ✓ → ALL FOUR ARE CORRECT (A)!",
      whyRightAr: "الأربع عبارات كلها صحيحة 100%: BF₃ (sp²)، XeF₄ (مربع مستوي غير قطبي)، N₂ (رتبة 3)، HCN (2 سيجما و2 باي) ← اختيار A!",
      whyWrong: [
        null,
        "XeF₄ IS nonpolar (square planar symmetry cancels all 4 dipoles). (XeF₄ غير قطبي فعلاً)",
        "Both I and IV are completely true. (الاتنين صح)",
        "Both II and III are completely true. (الاتنين صح)",
        "All four are true! (الأربعة صح)"
      ]
    },
    {
      id: "z9-46", zNum: 46, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.2",
      questionEn: "Which of the following molecules contains the SHORTEST C−C bond?",
      options: ["C₂H₂", "C₂H₄", "C₂H₆", "C₂Cl₄", "b and d"],
      correctIndex: 0,
      whyRightEn: "Higher bond order = SHORTER bond! C₂H₂ has a C≡C TRIPLE bond (BO = 3, 120 pm) — shorter than C=C double bonds in C₂H₄ & C₂Cl₄ (BO = 2, ~134 pm) and C−C single bond in C₂H₆ (BO = 1, 154 pm).",
      whyRightAr: "أعلى رتبة رابطة = أقصر رابطة: C₂H₂ فيه رابطة ثلاثية (رتبة 3) فهي الأقصر مقارنة بالثنائية في C₂H₄ وC₂Cl₄ والأحادية في C₂H₆.",
      whyWrong: [
        null,
        "C₂H₄ has a double bond (BO = 2, longer than triple). (ثنائية أطول من الثلاثية)",
        "C₂H₆ has a single bond (BO = 1, LONGEST here!). (أحادية أطول واحدة)",
        "C₂Cl₄ has a double bond (BO = 2). (ثنائية)",
        "Both C₂H₄ and C₂Cl₄ are double bonds, longer than triple-bonded C₂H₂. (الاتنين ثنائية أطول من C₂H₂)"
      ]
    },
    {
      id: "z9-47", zNum: 47, chapterId: "ch4", topicId: "ch4-mot", dif: "Easy", ref: "9.2",
      questionEn: "The valence MO configuration of a diatomic species is (σ₂s)²(σ*₂s)²(σ₂p)²(π₂p)⁴(π*₂p)². What is its bond order?",
      options: ["3.5", "3", "2.5", "2", "1.5"],
      correctIndex: 3,
      whyRightEn: "Bonding e⁻ = 2 + 2 + 4 = 8; Antibonding e⁻ = 2 + 2 = 4 ⇒ BO = ½(8 − 4) = 2 (this is O₂).",
      whyRightAr: "الربط = 2+2+4 = 8؛ ضد الربط = 2+2 = 4 ← رتبة الرابطة = ½(8 − 4) = 2 (جزيء O₂).",
      whyWrong: [
        "3.5 is impossible for a 2nd-row diatomic. (مستحيل)",
        "3 requires 0 electrons in π*₂p (like N₂). (ده لـ N₂)",
        "2.5 requires 1 electron in π*₂p (like O₂⁺). (ده لـ O₂⁺)",
        null,
        "1.5 requires 3 electrons in π*₂p (like O₂⁻). (ده لـ O₂⁻)"
      ]
    },
    {
      id: "z9-48", zNum: 48, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.2",
      questionEn: "What is the bond order of He₂⁺?",
      options: ["0", "1/2", "1", "1½", "2"],
      correctIndex: 1,
      whyRightEn: "He₂⁺ has 2 + 2 − 1 = 3 electrons: (σ₁s)²(σ*₁s)¹ ⇒ BO = ½(2 − 1) = 1/2 (0.5) — unlike neutral He₂ (BO = 0), He₂⁺ CAN exist transiently!",
      whyRightAr: "أيون He₂⁺ فيه 3 إلكترونات: (σ₁s)²(σ*₁s)¹ ← رتبة الرابطة = ½(2 − 1) = 1/2.",
      whyWrong: [
        "0 is the bond order of neutral He₂ (4 e⁻), not He₂⁺! (0 لـ He₂ المتعادل)",
        null,
        "1 is the bond order of H₂ (2 e⁻). (1 لـ H₂)",
        "1½ requires more than 3 electrons. (غلط)",
        "2 is impossible in the 1s shell. (مستحيل)"
      ]
    },
    {
      id: "z9-49", zNum: 49, chapterId: "ch4", topicId: "ch4-mot", dif: "Easy", ref: "9.2",
      questionEn: "If four orbitals on one atom overlap four orbitals on a second atom, how many molecular orbitals will form?",
      options: ["1", "4", "8", "16", "none of these"],
      correctIndex: 2,
      whyRightEn: "Conservation of orbitals: total MOs formed ALWAYS equals total atomic orbitals combined ⇒ 4 + 4 = 8 molecular orbitals!",
      whyRightAr: "عدد الأوربيتالات الجزيئية الناتجة = مجموع الأوربيتالات الذرية المندمجة = 4 + 4 = 8!",
      whyWrong: [
        "Orbitals are always conserved (4 + 4 = 8, not 1). (غلط)",
        "4 counts only one atom's orbitals! (نسيت الذرة التانية)",
        null,
        "You ADD the atomic orbitals (4 + 4 = 8), NOT multiply them (4 × 4 = 16)! (بنجمع مش بنضرب!)",
        "8 (C) is exact. (C صح)"
      ]
    },
    {
      id: "z9-50", zNum: 50, chapterId: "ch4", topicId: "ch4-mot", dif: "Easy", ref: "9.2",
      questionEn: "True or False: Larger bond order means greater bond strength.",
      options: ["True", "False"],
      correctIndex: 0,
      whyRightEn: "True! Larger bond order indicates more net bonding electrons holding the nuclei together → greater bond dissociation energy (stronger bond) and shorter bond length.",
      whyRightAr: "صح (True)! كل ما رتبة الرابطة تزيد، قوة الرابطة تزيد وطولها يقل.",
      whyWrong: [null, "Higher BO directly increases bond strength. (العبارة صحيحة)"]
    },
    {
      id: "z9-51", zNum: 51, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.2",
      questionEn: "True or False: When an electron pair is shared in the area centered on a line joining the atoms, a σ (sigma) bond is formed.",
      options: ["True", "False"],
      correctIndex: 0,
      whyRightEn: "True! A σ bond concentrates electron density directly along the internuclear axis connecting the two bonded atoms.",
      whyRightAr: "صح (True)! رابطة سيجما (σ) بتتركز كثافتها الإلكترونية على طول المحور الواصل بين النواتين.",
      whyWrong: [null, "That is the exact definition of a σ bond. (ده تعريف رابطة سيجما)"]
    },
    {
      id: "z9-52", zNum: 52, chapterId: "ch4", topicId: "ch4-mot", dif: "Easy", ref: "9.2",
      questionEn: "As the bond order of a bond increases, the bond energy ___ and the bond length ___.",
      options: [
        "increases, increases",
        "decreases, decreases",
        "increases, decreases",
        "decreases, increases",
        "More information is needed."
      ],
      correctIndex: 2,
      whyRightEn: "Higher bond order pulls the two nuclei closer and holds them more tightly ⇒ bond energy INCREASES and bond length DECREASES.",
      whyRightAr: "زيادة رتبة الرابطة تخلي الرابطة أقوى (طاقة الرابطة تزيد) وأقصر (طول الرابطة يقل) ← increases, decreases (C).",
      whyWrong: [
        "Bond length DECREASES, not increases! (الطول بيقل مش بيزيد)",
        "Bond energy INCREASES, not decreases! (الطاقة بتزيد مش بتقل)",
        null,
        "Completely reversed! (معكوسة تماماً)",
        "Universal inverse relationship between BO/energy and bond length. (قاعدة ثابتة)"
      ]
    },
    {
      id: "z9-53", zNum: 53, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      context: "Comparing Be₂ and H₂:\nI. Be₂ is more stable because it contains both bonding and antibonding valence electrons.\nII. H₂ has a higher bond order than Be₂.\nIII. H₂ is more stable because it only contains σ₁s electrons.\nIV. H₂ is more stable because it is diamagnetic, whereas Be₂ is paramagnetic.",
      questionEn: "Which statements are TRUE?",
      options: ["I, II", "III only", "II, III", "II, III, IV", "III, IV"],
      correctIndex: 2,
      whyRightEn: "H₂ is (σ₁s)² → BO = 1 (stable, diamagnetic). Be₂ is (σ₂s)²(σ*₂s)² → BO = 0 (unstable, does not exist, ALSO diamagnetic!). Thus II and III are true, while I and IV are false → C!",
      whyRightAr: "H₂ رتبته 1 ويحتوي فقط على إلكترونات ربط (σ₁s)² فهو مستقر (II وIII صح)؛ بينما Be₂ رتبته 0 ومش موجود، ودايامغناطيسي برضه مش بارا (I وIV غلط) ← C.",
      whyWrong: [
        "I is false: antibonding electrons cancel bonding ones in Be₂ (BO = 0, unstable!). (I غلط)",
        "Misses true statement II (BO 1 > BO 0). (نسي II)",
        null,
        "IV is false: Be₂ has all paired electrons (σ₂s² σ*₂s²), so it is NOT paramagnetic! (IV غلط: Be₂ مش بارا)",
        "IV is false and misses II. (IV غلط)"
      ]
    },
    {
      id: "z9-54", zNum: 54, chapterId: "ch4", topicId: "ch4-mot", dif: "Easy", ref: "9.3",
      context: "If a molecule demonstrates paramagnetism, then:\nI. The substance can have both paired and unpaired electrons.\nII. The bond order is not a whole number.\nIII. It can be determined by drawing a Lewis structure.\nIV. It must be an ion.",
      questionEn: "Which statement(s) MUST be true?",
      options: ["I, II", "I, II, IV", "II, III", "I only", "All of the above are correct."],
      correctIndex: 3,
      whyRightEn: "ONLY I is true (e.g., O₂ has 14 paired e⁻ and 2 unpaired e⁻). Counterexamples disprove the rest: O₂ and B₂ are neutral molecules (IV false) with WHOLE-number bond orders 2 and 1 (II false), and Lewis structures falsely predict O₂ is diamagnetic (III false) → I only (D)!",
      whyRightAr: "فقط I صحيحة (البارامغناطيسي بيكون فيه إلكترونات مزدوجة ومفردة معاً، زي O₂)! أما II وIII وIV فكلهم غلط بدليل جزيء الأكسجين O₂ (متعادل، رتبته عدد صحيح = 2، ولويس فشل يتوقع بارامغناطيسيته) ← D.",
      whyWrong: [
        "II is false: O₂ (BO = 2) and B₂ (BO = 1) are paramagnetic with whole-number bond orders! (II غلط)",
        "II and IV are both false (O₂ is neutral, BO = 2). (II وIV غلط)",
        "Both II and III are false (Lewis fails for O₂!). (الاتنين غلط)",
        null,
        "II, III, and IV are all false! (التلاتة غلط)"
      ]
    },
    {
      id: "z9-55", zNum: 55, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "For which of the following diatomic molecules would the bond order become GREATER if an electron is REMOVED (forming M₂⁺)?",
      options: ["B₂", "C₂", "P₂", "F₂", "Na₂"],
      correctIndex: 3,
      whyRightEn: "Removing an electron INCREASES bond order ONLY if that electron comes from an ANTIBONDING MO! Among these five, ONLY F₂ has its HOMO in an antibonding orbital (π*₂p⁴ → π*₂p³, raising BO from 1 to 1.5)! All others remove from bonding MOs.",
      whyRightAr: "إزالة إلكترون تزود رتبة الرابطة بس لو اتشال من مدار ضد ترابطي (*): وده بيحصل في F₂ بس (بيتشال من π*₂p فترتفع الرتبة من 1 إلى 1.5)؛ الباقيين كلهم بيشيلوا من مدارات ترابطية فالرتبة تقل!",
      whyWrong: [
        "B₂ removes from bonding π₂p (BO drops 1 → 0.5). (الرتبة تقل)",
        "C₂ removes from bonding π₂p (BO drops 2 → 1.5). (الرتبة تقل)",
        "P₂ (like N₂, 10 val e⁻) removes from bonding σ₃p (BO drops 3 → 2.5). (الرتبة تقل)",
        null,
        "Na₂ (like Li₂, σ₃s²) removes from bonding σ₃s (BO drops 1 → 0.5). (الرتبة تقل)"
      ]
    },
    {
      id: "z9-56", zNum: 56, chapterId: "ch4", topicId: "ch4-mot", dif: "Easy", ref: "9.3",
      questionEn: "The configuration (σ₂s)²(σ*₂s)²(π₂pᵧ)¹(π₂pₓ)¹ is the molecular orbital description for the ground state of:",
      options: ["Li₂⁺", "Be₂", "B₂", "B₂²⁻", "C₂"],
      correctIndex: 2,
      whyRightEn: "Count valence electrons: 2 + 2 + 1 + 1 = 6 valence e⁻ ⇒ B₂ (3 + 3 = 6 valence e⁻, paramagnetic with 2 unpaired e⁻ in π₂p)!",
      whyRightAr: "نعدّ إلكترونات التكافؤ: 2 + 2 + 1 + 1 = 6 إلكترونات تكافؤ ← B₂ (3 + 3 = 6، بارامغناطيسي)!",
      whyWrong: [
        "Li₂⁺ has only 1 valence electron! (إلكترون واحد بس)",
        "Be₂ has only 4 valence electrons. (4 إلكترونات)",
        null,
        "B₂²⁻ has 6 + 2 = 8 valence electrons (like C₂, π₂p⁴). (8 إلكترونات)",
        "C₂ has 8 valence electrons (π₂p⁴, diamagnetic). (8 إلكترونات)"
      ]
    },
    {
      id: "z9-57", zNum: 57, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "Which of the following species is PARAMAGNETIC?",
      options: ["C₂", "O₂", "F₂", "Li₂", "none of these"],
      correctIndex: 1,
      whyRightEn: "O₂ (12 valence e⁻) ends in (π*₂p)² → two degenerate π*₂p orbitals hold 1 electron each ([↑][↑]) → PARAMAGNETIC! C₂, F₂, and Li₂ all have completely paired electrons.",
      whyRightAr: "الأكسجين O₂ ينتهي بـ (π*₂p)² يعني إلكترونين مفردين ← بارامغناطيسي؛ بينما C₂ وF₂ وLi₂ كلهم دايامغناطيسيين.",
      whyWrong: [
        "C₂ ends in (π₂p)⁴ (all paired → diamagnetic!). (دايامغناطيسي)",
        null,
        "F₂ ends in (π*₂p)⁴ (all paired → diamagnetic!). (دايامغناطيسي)",
        "Li₂ ends in (σ₂s)² (all paired → diamagnetic!). (دايامغناطيسي)",
        "O₂ is famously paramagnetic! (O₂ بارامغناطيسي)"
      ]
    },
    {
      id: "z9-58", zNum: 58, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "Which of the following species has the LARGEST bond dissociation energy?",
      options: ["O₂", "O₂⁻", "O₂²⁻", "O₂⁺", "O₂²⁺"],
      correctIndex: 4,
      whyRightEn: "Largest dissociation energy = HIGHEST bond order! Removing antibonding π*₂p electrons raises BO: O₂²⁻ (1.0) < O₂⁻ (1.5) < O₂ (2.0) < O₂⁺ (2.5) < O₂²⁺ (3.0 — isoelectronic with N₂!) → O₂²⁺ (E).",
      whyRightAr: "أكبر طاقة تفكك = أعلى رتبة رابطة: O₂²⁺ شلنا منه الإلكترونين بتوع π*₂p فبقى زي N₂ برتبة رابطة 3 ← الأقوى على الإطلاق (E)!",
      whyWrong: [
        "O₂ has BO = 2.0 < 3.0. (رتبة 2)",
        "O₂⁻ has BO = 1.5 < 3.0. (رتبة 1.5)",
        "O₂²⁻ has BO = 1.0 (weakest!). (الأضعف)",
        "O₂⁺ has BO = 2.5 < 3.0. (رتبة 2.5)",
        null
      ]
    },
    {
      id: "z9-59", zNum: 59, chapterId: "ch4", topicId: "ch4-mot", dif: "Easy", ref: "9.3",
      questionEn: "The fact that O₂ is paramagnetic can be explained by:",
      options: [
        "the Lewis structure of O₂",
        "resonance",
        "a violation of the octet rule",
        "the molecular orbital diagram for O₂",
        "hybridization of atomic orbitals in O₂"
      ],
      correctIndex: 3,
      whyRightEn: "Lewis structures and VBT/hybridization predict :Ö=Ö: with all electrons paired (diamagnetic). ONLY the MO energy-level diagram places the last two electrons unpaired in the degenerate π*₂p orbitals!",
      whyRightAr: "نظرية الأوربيتالات الجزيئية (MO diagram) هي الوحيدة اللي فسّرت بارامغناطيسية O₂ بوضع آخر إلكترونين فرادى في أوربيتالي π*₂p المتساويين في الطاقة.",
      whyWrong: [
        "Lewis structure (:Ö=Ö:) wrongly predicts O₂ is diamagnetic! (لويس فشل)",
        "O₂ has no resonance structures that explain its 2 unpaired e⁻. (ملوش علاقة بالرنين)",
        "Lewis O₂ obeys the octet rule (and still fails on magnetism). (غلط)",
        null,
        "Hybridization (sp²) still pairs all electrons in O₂. (التهجين فشل في تفسيرها)"
      ]
    },
    {
      id: "z9-60", zNum: 60, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "For how many of the following does the bond order DECREASE if you ADD one electron to the neutral molecule?\nB₂,   C₂,   P₂,   F₂",
      options: ["0", "1", "2", "3", "4"],
      correctIndex: 2,
      whyRightEn: "Adding 1 e⁻ DECREASES BO when the added e⁻ enters an ANTIBONDING MO: B₂ adds to bonding π₂p (BO↑ 1→1.5); C₂ adds to bonding σ₂p (BO↑ 2→2.5); P₂ (like N₂, 10 val e⁻) adds to antibonding π*₃p (BO↓ 3→2.5); F₂ adds to antibonding σ*₂p (BO↓ 1→0.5) → TWO (P₂ and F₂) = C!",
      whyRightAr: "إضافة إلكترون تقلل الرتبة بس لو دخل مدار ضد ترابطي (*): في B₂ وC₂ بيدخل مدار ترابطي فالرتبة بتزيد؛ أما في P₂ (زي N₂) وF₂ فبيدخل ضد ترابطي فالرتبة بتقل ← اتنين (2) = C!",
      whyWrong: [
        "Both P₂ and F₂ drop in BO. (غلط)",
        "Missed either P₂ or F₂. (نسي واحد منهم)",
        null,
        "Only 2 drop; B₂ and C₂ both INCREASE in BO! (اتنين بس مش 3)",
        "B₂ and C₂ both increase in BO. (اتنين بس مش 4)"
      ]
    },
    {
      id: "z9-61", zNum: 61, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "Which of the following diatomic molecules has a bond order of 2?",
      options: ["B₂", "C₂", "P₂", "F₂", "Li₂"],
      correctIndex: 1,
      whyRightEn: "C₂ (8 valence e⁻): (σ₂s)²(σ*₂s)²(π₂p)⁴ ⇒ BO = ½(6 − 2) = 2!",
      whyRightAr: "C₂ (8 إلكترونات تكافؤ): 6 ربط و2 ضد ربط ← رتبة الرابطة = ½(6 − 2) = 2.",
      whyWrong: [
        "B₂ has BO = 1. (رتبة 1)",
        null,
        "P₂ (like N₂, 10 val e⁻) has BO = 3! (رتبة 3 زي N₂)",
        "F₂ has BO = 1. (رتبة 1)",
        "Li₂ has BO = 1. (رتبة 1)"
      ]
    },
    {
      id: "z9-62", zNum: 62, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "Which of the following has the LARGEST bond order?",
      options: ["N₂", "N₂⁻", "N₂²⁻", "N₂⁺", "N₂²⁺"],
      correctIndex: 0,
      whyRightEn: "N₂ (14 total e⁻) sits right at the PEAK of the MO bond-order curve (BO = 3.0)! Adding electrons puts them into antibonding π*₂p (N₂⁻ = 2.5, N₂²⁻ = 2.0), and removing electrons takes them from bonding σ₂p (N₂⁺ = 2.5, N₂²⁺ = 2.0) — ANY change lowers BO below 3!",
      whyRightAr: "N₂ (14 إلكترون) في قمة منحنى رتبة الرابطة (BO = 3)! أي إضافة بتدخل في π*₂p وتقلل الرتبة، وأي إزالة بتشيل من σ₂p وتقلل الرتبة ← N₂ هو الأعلى (A)!",
      whyWrong: [
        null,
        "N₂⁻ has BO = 2.5 < 3. (رتبة 2.5)",
        "N₂²⁻ has BO = 2.0 < 3. (رتبة 2)",
        "N₂⁺ has BO = 2.5 < 3. (رتبة 2.5)",
        "N₂²⁺ has BO = 2.0 < 3. (رتبة 2)"
      ]
    },
    {
      id: "z9-63", zNum: 63, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "How many of the following — F₂, B₂, O₂, N₂ — are PARAMAGNETIC?",
      options: ["0", "1", "2", "3", "4"],
      correctIndex: 2,
      whyRightEn: "TWO are paramagnetic: B₂ (2 unpaired e⁻ in π₂p) and O₂ (2 unpaired e⁻ in π*₂p). Both F₂ and N₂ have all electrons paired (diamagnetic) → 2 (C)!",
      whyRightAr: "اتنين بارامغناطيسيين: B₂ (إلكترونين مفردين في π₂p) وO₂ (إلكترونين مفردين في π*₂p)؛ أما F₂ وN₂ فدايامغناطيسيين ← 2.",
      whyWrong: [
        "B₂ and O₂ are both paramagnetic. (فيه اتنين)",
        "Missed B₂ (remember π₂p is below σ₂p in B₂, giving 2 unpaired e⁻!). (نسي B₂!)",
        null,
        "Both F₂ and N₂ are diamagnetic. (اتنين بس مش 3)",
        "F₂ and N₂ are diamagnetic. (اتنين بس مش 4)"
      ]
    },
    {
      id: "z9-64", zNum: 64, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "Order the following from SHORTEST to LONGEST bond: C₂, B₂, H₂, N₂",
      options: [
        "H₂, N₂, C₂, B₂",
        "N₂, C₂, B₂, H₂",
        "C₂, N₂, H₂, B₂",
        "C₂, B₂, H₂, N₂",
        "none of these"
      ],
      correctIndex: 0,
      whyRightEn: "H₂ uses tiny 1s orbitals (only 74 pm — shortest!). For Period 2 diatomics (using larger n = 2 orbitals), bond length increases as BO decreases: N₂ (BO 3, 110 pm) < C₂ (BO 2, 131 pm) < B₂ (BO 1, 159 pm) ⇒ H₂ < N₂ < C₂ < B₂ (A)!",
      whyRightAr: "H₂ ذراته صغيرة جداً (1s، طوله 74 pm فقط ← الأقصر!). وفي جزيئات الدور التاني الطول بيزيد بنقص رتبة الرابطة: N₂ (رتبة 3، 110 pm) < C₂ (رتبة 2، 131 pm) < B₂ (رتبة 1، 159 pm) ← اختيار A!",
      whyWrong: [
        null,
        "TRAP! Put H₂ longest because BO = 1, forgetting H is tiny (Period 1, 74 pm << 110 pm of N₂)! (فخ: H₂ أصغر من N₂ رغم إن رتبته 1 عشان ذراته في الدور الأول!)",
        "N₂ (BO 3) is shorter than C₂ (BO 2). (N₂ أقصر من C₂)",
        "Out of order on both H₂ and N₂. (ترتيب غلط)",
        "Choice A is exact. (اختيار A صح)"
      ]
    },
    {
      id: "z9-65", zNum: 65, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "Which charge(s) on an O₂ ion would give a bond order of 2.5?",
      options: ["−2", "−1", "+1", "two of these", "none of these"],
      correctIndex: 2,
      whyRightEn: "Neutral O₂ has BO = 2.0 with (π*₂p)². Removing 1 antibonding electron gives O₂⁺ (charge +1) → BO = 2.5! (Adding 1 e⁻ gives O₂⁻ with BO = 1.5, NOT 2.5!)",
      whyRightAr: "O₂ رتبته 2؛ عشان تطلع لـ 2.5 لازم نشيل إلكترون من π*₂p ضد الترابطي ← شحنة +1 (O₂⁺) فقط!",
      whyWrong: [
        "O₂²⁻ has BO = 1.0. (رتبة 1)",
        "O₂⁻ has BO = 1.5, NOT 2.5! (رتبة 1.5 مش 2.5)",
        null,
        "Unlike N₂ (where both +1 and −1 give 2.5), for O₂ ONLY +1 gives 2.5! (فخ: في O₂ بس +1 اللي بيدي 2.5!)",
        "Charge +1 (C) gives 2.5. (C صح)"
      ]
    },
    {
      id: "z9-66", zNum: 66, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "For how many of the following does bond order DECREASE if you TAKE AWAY one electron from the neutral molecule?\nB₂,   C₂,   P₂,   F₂",
      options: ["0", "1", "2", "3", "4"],
      correctIndex: 3,
      whyRightEn: "Removing 1 e⁻ DECREASES BO when removed from a BONDING MO: B₂ (π₂p, ↓), C₂ (π₂p, ↓), and P₂ (σ₃p, ↓) ALL decrease! Only F₂ removes from antibonding π*₂p (↑) → THREE (D)!",
      whyRightAr: "إزالة إلكترون تقلل الرتبة لما يتشال من مدار ترابطي: B₂ وC₂ وP₂ التلاتة بتقل رتبتهم؛ وF₂ بس اللي بتزيد رتبته ← 3 (D)!",
      whyWrong: [
        "Three of them decrease. (تلاتة بيقلوا)",
        "F₂ is the 1 that INCREASES, not decreases! (1 ده اللي بيزيد مش اللي بيقل!)",
        "Missed one of B₂, C₂, P₂. (تلاتة مش اتنين)",
        null,
        "F₂ INCREASES from 1 to 1.5 when ionized! (F₂ بتزيد مش بتقل)"
      ]
    },
    {
      id: "z9-67", zNum: 67, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "Which of the following has the SHORTEST bond length?",
      options: ["O₂²⁻", "O₂", "O₂⁻", "O₂⁺", "Two of these have the shortest bond length."],
      correctIndex: 3,
      whyRightEn: "Shortest bond = HIGHEST bond order! BOs: O₂²⁻ = 1.0, O₂⁻ = 1.5, O₂ = 2.0, O₂⁺ = 2.5 → O₂⁺ (D) is shortest!",
      whyRightAr: "أقصر رابطة = أعلى رتبة رابطة ← O₂⁺ (رتبة 2.5).",
      whyWrong: [
        "O₂²⁻ (BO = 1.0) is the LONGEST! (أطول واحدة)",
        "O₂ (BO = 2.0) is longer than O₂⁺ (2.5). (أطول من O₂⁺)",
        "O₂⁻ (BO = 1.5) is longer than O₂ and O₂⁺. (أطول)",
        null,
        "O₂⁺ uniquely has the highest BO (2.5) here. (O₂⁺ لوحده الأعلى)"
      ]
    },
    {
      id: "z9-68", zNum: 68, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "Which of the following has a bond order of 1.5?",
      options: ["O₂⁺", "N₂", "O₂⁻", "C₂", "none of these"],
      correctIndex: 2,
      whyRightEn: "O₂⁻ (17 total e⁻, 13 val e⁻) has 8 bonding e⁻ and 5 antibonding e⁻ → BO = ½(8 − 5) = 1.5!",
      whyRightAr: "O₂⁻ (17 إلكترون): 8 ربط و5 ضد ربط ← رتبة الرابطة = ½(8 − 5) = 1.5.",
      whyWrong: [
        "O₂⁺ has BO = 2.5, not 1.5! (رتبة 2.5)",
        "N₂ has BO = 3.0. (رتبة 3)",
        null,
        "C₂ has BO = 2.0. (رتبة 2)",
        "O₂⁻ (C) has BO = 1.5. (C صح)"
      ]
    },
    {
      id: "z9-69", zNum: 69, chapterId: "ch4", topicId: "ch4-mot", dif: "Easy", ref: "9.3",
      questionEn: "How many unpaired electrons are in the F₂²⁺ ion based on MO theory? Order: (σ₂s)(σ*₂s)(σ₂p)(π₂p)(π*₂p)(σ*₂p)",
      options: ["0", "1", "2", "3", "4"],
      correctIndex: 2,
      whyRightEn: "F₂²⁺ has 14 − 2 = 12 valence e⁻ (isoelectronic with O₂!): (σ₂s)²(σ*₂s)²(σ₂p)²(π₂p)⁴(π*₂p)². The last 2 electrons go singly into the two degenerate π*₂p orbitals → 2 unpaired electrons!",
      whyRightAr: "F₂²⁺ فيه 12 إلكترون تكافؤ (زي O₂ بالظبط!): آخر إلكترونين فرادى في أوربيتالي π*₂p ← 2 إلكترون مفرد.",
      whyWrong: [
        "0 unpaired belongs to neutral F₂ (π*₂p⁴), not F₂²⁺! (0 لـ F₂ المتعادل)",
        "1 unpaired belongs to F₂⁺ (π*₂p³). (1 لـ F₂⁺)",
        null,
        "Two degenerate π*₂p orbitals hold at most 2 unpaired e⁻. (أقصاهم 2)",
        "Impossible in degenerate π*₂p. (مستحيل)"
      ]
    },
    {
      id: "z9-70", zNum: 70, chapterId: "ch4", topicId: "ch4-mot", dif: "Easy", ref: "9.3",
      context: "MO configuration: (σ₁s)²(σ₁s*)²(σ₂s)²(σ₂s*)²(σ₂p)²(π₂p)²",
      questionEn: "This substance is:",
      options: [
        "paramagnetic with one unpaired electron",
        "paramagnetic with two unpaired electrons",
        "paramagnetic with three unpaired electrons",
        "paramagnetic with four unpaired electrons",
        "diamagnetic"
      ],
      correctIndex: 1,
      whyRightEn: "The π₂p level consists of TWO degenerate orbitals (π₂pₓ and π₂pᵧ). By Hund's rule, 2 electrons occupy them singly ([↑][↑]) → PARAMAGNETIC with 2 unpaired electrons!",
      whyRightAr: "مستوى π₂p بيتكون من أوربيتالين متساويين في الطاقة، وبقاعدة هوند الإلكترونين بيتوزعوا فرادى [↑][↑] ← بارامغناطيسي بإلكترونين مفردين (B)!",
      whyWrong: [
        "There are 2 electrons in π₂p, not 1. (إلكترونين مش واحد)",
        null,
        "Only 2 electrons are in π₂p. (اتنين بس)",
        "Only 2 electrons are in π₂p. (اتنين بس)",
        "Pairing them into one π₂p orbital would violate Hund's rule! (توزيعهم مزدوجين يخالف قاعدة هوند!)"
      ]
    },
    {
      id: "z9-71", zNum: 71, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "What is the bond order of Ne₂?",
      options: ["0", "1/2", "1", "1½", "2"],
      correctIndex: 0,
      whyRightEn: "Ne₂ has 16 valence e⁻ filling EVERY n = 2 bonding and antibonding MO equally: 8 bonding, 8 antibonding ⇒ BO = ½(8 − 8) = 0 (does not exist as a stable molecule)!",
      whyRightAr: "Ne₂ فيه 8 إلكترونات ربط و8 ضد ربط ← رتبة الرابطة = ½(8 − 8) = 0 (لا يوجد كجزيء مستقر).",
      whyWrong: [
        null,
        "Ne₂⁺ (19 e⁻) has BO = 0.5, not neutral Ne₂. (ده لـ Ne₂⁺)",
        "BO = 1 is F₂ (18 e⁻). (ده لـ F₂)",
        "BO = 1.5 is O₂⁻. (ده لـ O₂⁻)",
        "BO = 2 is O₂. (ده لـ O₂)"
      ]
    },
    {
      id: "z9-72", zNum: 72, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "What is the bond order of C₂⁺?",
      options: ["0", "1/2", "1", "1½", "2"],
      correctIndex: 3,
      whyRightEn: "C₂⁺ has 8 − 1 = 7 valence e⁻: (σ₂s)²(σ*₂s)²(π₂p)³ ⇒ Bonding = 5, Antibonding = 2 ⇒ BO = ½(5 − 2) = 1.5 (1½)!",
      whyRightAr: "C₂⁺ فيه 7 إلكترونات تكافؤ: 5 ربط و2 ضد ربط ← رتبة الرابطة = ½(5 − 2) = 1.5 (1½).",
      whyWrong: [
        "BO = 0 is Be₂/Ne₂. (غلط)",
        "BO = 0.5 is B₂⁺. (غلط)",
        "BO = 1 is B₂ or C₂²⁺. (غلط)",
        null,
        "BO = 2 is neutral C₂ (8 val e⁻), not C₂⁺! (2 ده لـ C₂ المتعادل)"
      ]
    },
    {
      id: "z9-73", zNum: 73, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "Which of the following statements is FALSE?",
      options: [
        "C₂ is paramagnetic.",
        "C₂ is diamagnetic.",
        "The carbon–carbon bond in C₂²⁻ is stronger than the one in CH₃CH₃.",
        "The carbon–carbon bond in C₂²⁻ is shorter than the one in CH₃CH₃.",
        "Two of the above."
      ],
      correctIndex: 0,
      whyRightEn: "In C₂ (8 val e⁻), π₂p is BELOW σ₂p so all 4 electrons fill (π₂p)⁴ completely paired → C₂ is DIAMAGNETIC! Thus A ('C₂ is paramagnetic') is FALSE! (Meanwhile C₂²⁻ has 10 val e⁻ like N₂, BO = 3, much stronger & shorter than single-bonded CH₃CH₃, BO = 1.)",
      whyRightAr: "في C₂ (8 إلكترونات تكافؤ) مستوى π₂p تحت σ₂p فيتملي بالكامل (π₂p)⁴ وكل إلكتروناته مزدوجة يعني دايامغناطيسي! فالعبارة A ('C₂ بارامغناطيسي') غلط.",
      whyWrong: [
        null,
        "True: C₂ is diamagnetic! (صحيحة)",
        "True: C₂²⁻ (acetylide, BO = 3) is far stronger than C−C in ethane (BO = 1). (صحيحة)",
        "True: C₂²⁻ (BO = 3) is much shorter than C−C in ethane (BO = 1). (صحيحة)",
        "Only statement A is false! (A فقط غلط)"
      ]
    },
    {
      id: "z9-74", zNum: 74, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "True or False: According to MO theory, F₂ should be diamagnetic.",
      options: ["True", "False"],
      correctIndex: 0,
      whyRightEn: "True! F₂ (14 valence e⁻) ends in (π*₂p)⁴ — all electrons are completely paired → diamagnetic.",
      whyRightAr: "صح (True)! كل إلكترونات F₂ مزدوجة فهو دايامغناطيسي.",
      whyWrong: [null, "F₂ has 0 unpaired electrons, so it is definitely diamagnetic. (مفيش إلكترونات مفردة في F₂)"]
    },
    {
      id: "z9-75", zNum: 75, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "True or False: The H₂⁻ ion is more stable than H₂ since it has an additional electron to produce a net lowering of energy.",
      options: ["True", "False"],
      correctIndex: 1,
      whyRightEn: "False! The extra electron in H₂⁻ MUST enter the higher-energy ANTIBONDING σ*₁s orbital: (σ₁s)²(σ*₁s)¹, which REDUCES bond order from 1 to 0.5 and makes H₂⁻ LESS stable than H₂!",
      whyRightAr: "غلط (False)! الإلكترون الإضافي في H₂⁻ بيدخل في المدار ضد الترابطي σ*₁s فيقلل رتبة الرابطة من 1 إلى 0.5 ويخلي H₂⁻ أقل استقراراً من H₂!",
      whyWrong: ["Adding an electron to an antibonding orbital destabilizes the molecule! (إضافة إلكترون في مدار ضد ترابطي بيقلل الاستقرار)", null]
    },
    {
      id: "z9-76", zNum: 76, chapterId: "ch4", topicId: "ch4-mot", dif: "Easy", ref: "9.3",
      questionEn: "True or False: Paramagnetism is associated with paired electrons.",
      options: ["True", "False"],
      correctIndex: 1,
      whyRightEn: "False! Paramagnetism is caused by UNPAIRED electrons (attracted to a magnetic field). Paired electrons are associated with DIAMAGNETISM.",
      whyRightAr: "غلط (False)! البارامغناطيسية سببها الإلكترونات المفردة (Unpaired)، أما المزدوجة فدي الدايامغناطيسية.",
      whyWrong: ["Paired = diamagnetic; unpaired = paramagnetic! (المفردة = بارا، والمزدوجة = دايا)", null]
    },
    {
      id: "z9-77", zNum: 77, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.4",
      questionEn: "Which of the following statements about the molecule BN is FALSE?",
      options: [
        "It is paramagnetic.",
        "Its bond order is 2.",
        "The total number of electrons is 12.",
        "It has two pi bonds.",
        "All of these are true."
      ],
      correctIndex: 0,
      whyRightEn: "BN has 5(B) + 7(N) = 12 total electrons (8 valence e⁻ — ISOELECTRONIC with C₂!): (σ₂s)²(σ*₂s)²(π₂p)⁴. Thus BO = 2, it has 2 π bonds, and ALL electrons are paired → DIAMAGNETIC! Statement A ('paramagnetic') is FALSE!",
      whyRightAr: "جزيء BN فيه 5 + 7 = 12 إلكترون (متساوي إلكترونياً مع C₂!): توزيعه ينتهي بـ (π₂p)⁴ يعني رتبة 2 ورابطتين باي وكل إلكتروناته مزدوجة (دايامغناطيسي)! إذن A ('بارامغناطيسي') غلط.",
      whyWrong: [
        null,
        "True: BO = ½(6 − 2) = 2. (صحيحة)",
        "True: 5 + 7 = 12 total electrons. (صحيحة)",
        "True: the 4 net bonding electrons are in the two π₂p orbitals → 2 π bonds! (صحيحة)",
        "Statement A is false (BN is diamagnetic). (A غلط)"
      ]
    },
    {
      id: "z9-78", zNum: 78, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.4",
      questionEn: "Which of the following statements about the species CN⁻ is FALSE?",
      options: [
        "It is paramagnetic.",
        "The total number of electrons is 14.",
        "Its bond order is 3.",
        "It has two pi bonds.",
        "All of these are true."
      ],
      correctIndex: 0,
      whyRightEn: "CN⁻ has 6(C) + 7(N) + 1 = 14 total e⁻ (isoelectronic with N₂ and CO!): BO = 3 (1 σ + 2 π) and ALL electrons are paired → DIAMAGNETIC! Thus A ('paramagnetic') is FALSE!",
      whyRightAr: "أيون CN⁻ فيه 14 إلكترون (زي N₂ بالظبط!): رتبة 3 ورابطتين باي وكل إلكتروناته مزدوجة (دايامغناطيسي) ← إذن A غلط!",
      whyWrong: [
        null,
        "True: 6 + 7 + 1 = 14 total e⁻. (صحيحة)",
        "True: BO = ½(8 − 2) = 3. (صحيحة)",
        "True: triple bond = 1 σ + 2 π bonds. (صحيحة)",
        "Statement A is false (CN⁻ is diamagnetic). (A غلط)"
      ]
    },
    {
      id: "z9-79", zNum: 79, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.4",
      questionEn: "Which of the nitrogen-containing molecules below is PARAMAGNETIC in its lowest energy state?",
      options: ["N₂", "NO", "NH₃", "N₂H₄", "none of these"],
      correctIndex: 1,
      whyRightEn: "NO has 5 + 6 = 11 valence electrons (15 total — ODD number!), so it MUST have 1 unpaired electron (in π*₂p) → PARAMAGNETIC!",
      whyRightAr: "NO فيه عدد فردي من الإلكترونات (15 إلكترون كلي / 11 تكافؤ) فلازم يكون فيه إلكترون مفرد في π*₂p ← بارامغناطيسي!",
      whyWrong: [
        "N₂ (14 e⁻) is diamagnetic. (دايا)",
        null,
        "NH₃ (8 val e⁻, all paired) is diamagnetic. (دايا)",
        "N₂H₄ (14 val e⁻, all paired) is diamagnetic. (دايا)",
        "NO is definitely paramagnetic! (NO بارا)"
      ]
    },
    {
      id: "z9-80", zNum: 80, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.4",
      questionEn: "Which of the following statements is INCORRECT?",
      options: [
        "For the molecule NO, the molecular orbital model is preferred over the localized electron model because NO contains an unpaired electron.",
        "Electrons in antibonding orbitals will cause a molecule to be paramagnetic.",
        "According to the molecular orbital model, when bonding occurs between hydrogen and bromine to make HBr, the 1s orbital of the hydrogen atom no longer exists.",
        "Antibonding electrons are higher in energy than the atomic orbitals from which they came.",
        "At least two of the above are incorrect."
      ],
      correctIndex: 1,
      whyRightEn: "FALSE! Having electrons in antibonding orbitals does NOT automatically make a molecule paramagnetic — only UNPAIRED electrons do! For example, F₂ has 4 electrons in π*₂p (and N₂ has 2 in σ*₂s), yet BOTH are diamagnetic because all antibonding electrons are paired!",
      whyRightAr: "العبارة B غلط! وجود إلكترونات في المدارات ضد الترابطية مش بيخلي الجزيء بارامغناطيسي تلقائياً؛ مثلاً F₂ عنده 4 إلكترونات في π*₂p وN₂ عنده 2 في σ*₂s والاتنين دايامغناطيسيين لأن كلهم مزدوجين!",
      whyWrong: [
        "True: MO theory handles odd-electron molecules like NO naturally (BO = 2.5). (صحيحة)",
        null,
        "True in MO theory: atomic orbitals combine to form new molecular orbitals belonging to the whole molecule. (صحيحة في MOT)",
        "True: antibonding MOs are always higher in energy than their parent AOs. (صحيحة)",
        "Only B is incorrect! (B فقط غلط)"
      ]
    },
    {
      id: "z9-81", zNum: 81, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.4",
      questionEn: "Which of the following molecules or ions is NOT paramagnetic in its ground state?",
      options: ["O₂", "O₂⁺", "B₂", "NO", "F₂"],
      correctIndex: 4,
      whyRightEn: "F₂ (18 total e⁻, 14 val e⁻) ends in (π*₂p)⁴ with ALL electrons paired → DIAMAGNETIC! All other four have unpaired electrons.",
      whyRightAr: "F₂ (18 إلكترون) كل إلكتروناته مزدوجة (دايامغناطيسي)، بينما O₂ وO₂⁺ وB₂ وNO كلهم بارامغناطيسيين.",
      whyWrong: [
        "O₂ has 2 unpaired e⁻ in π*₂p → paramagnetic. (بارا)",
        "O₂⁺ (15 e⁻, odd) has 1 unpaired e⁻ in π*₂p → paramagnetic. (بارا)",
        "B₂ has 2 unpaired e⁻ in π₂p → paramagnetic. (بارا)",
        "NO (15 e⁻, odd) has 1 unpaired e⁻ in π*₂p → paramagnetic. (بارا)",
        null
      ]
    },
    {
      id: "z9-82", zNum: 82, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.4",
      context: "MO columns:  σ₂s  |  σ*₂s  |  π₂pᵧ=π₂pₓ  |  σ₂p_z  |  π*₂pᵧ=π*₂pₓ  |  σ*₂p_z",
      questionEn: "Which of the following valence electron distributions best describes the NO molecule (11 valence e⁻)?",
      options: [
        "2,  2,  4,  2,  4,  2",
        "2,  2,  4,  2,  4,  1",
        "2,  2,  4,  1,  3,  0",
        "2,  2,  4,  2,  2,  0",
        "2,  2,  4,  2,  1,  0"
      ],
      correctIndex: 4,
      whyRightEn: "NO has 5(N) + 6(O) = 11 valence electrons! Fill lowest MOs in order: 2 + 2 + 4 + 2 + 1 + 0 = 11 → choice E (BO = ½(8−3) = 2.5, 1 unpaired e⁻ in π*₂p)!",
      whyRightAr: "جزيء NO فيه 5 + 6 = 11 إلكترون تكافؤ: نوزعهم بالترتيب (2, 2, 4, 2, 1, 0) = 11 إلكترون ← اختيار E!",
      whyWrong: [
        "Sum = 16 valence e⁻ (that's Ne₂, not NO!). (مجموعهم 16)",
        "Sum = 15 valence e⁻ (too many). (مجموعهم 15)",
        "Sum = 12 (wrong count AND excited — σ₂p wasn't filled before π*₂p!). (مجموعهم 12 وحالة مثارة)",
        "Sum = 12 valence e⁻ (that's O₂ or NO⁻, not NO!). (مجموعهم 12 = O₂)",
        null
      ]
    },
    {
      id: "z9-83", zNum: 83, chapterId: "ch4", topicId: "ch4-mot", dif: "Difficult", ref: "9.4",
      context: "Comparing MO diagrams for O₂ and NO:\nI. Both molecules are paramagnetic.\nII. The bond strength of O₂ is greater than the bond strength of NO.\nIII. NO is an example of a homonuclear diatomic molecule.\nIV. The ionization energy of NO is smaller than the ionization energy of NO⁺.",
      questionEn: "Which of the above statements are TRUE?",
      options: ["I only", "I and II", "I and IV", "II and III", "I, II, and IV"],
      correctIndex: 2,
      whyRightEn: "I is true (O₂ has 2 unpaired e⁻, NO has 1 unpaired e⁻). IV is true (IE₁ of neutral NO removes an antibonding π*₂p e⁻, while IE of NO⁺ removes a bonding σ₂p e⁻ from a positive cation → IE(NO) << IE(NO⁺)!). II is FALSE (NO has BO = 2.5 > O₂ BO = 2.0, so NO is stronger!). III is FALSE (NO is HETERONUCLEAR, two different elements!) → I and IV (C).",
      whyRightAr: "I صح (الاتنين بارامغناطيسيين) وIV صح (تأين NO المتعادل أسهل بكتير من تأين الكاتيون NO⁺ اللي بيشيل من مدار ترابطي). أما II فغلط لأن رتبة NO = 2.5 أكبر من O₂ = 2، وIII غلط لأن NO غير متجانس النوى (Heteronuclear) ← C.",
      whyWrong: [
        "Misses true statement IV. (نسي IV)",
        "II is false: NO (BO = 2.5) is STRONGER than O₂ (BO = 2.0)! (II غلط)",
        null,
        "Both II and III are false! (الاتنين غلط)",
        "II is false! (II غلط)"
      ]
    },
    {
      id: "z9-84", zNum: 84, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.4",
      questionEn: "In the molecular orbital description of CO (14 total e⁻, 10 valence e⁻):",
      options: [
        "The highest energy electrons occupy antibonding orbitals.",
        "Six molecular orbitals contain electrons.",
        "There are two unpaired electrons.",
        "The bond order is 3.",
        "All of the above are false."
      ],
      correctIndex: 3,
      whyRightEn: "CO (4 + 6 = 10 valence e⁻) is isoelectronic with N₂: (σ₂s)²(σ*₂s)²(π₂p)⁴(σ₂p)² ⇒ BO = ½(8 − 2) = 3!",
      whyRightAr: "أول أكسيد الكربون CO فيه 14 إلكترون (زي N₂ بالظبط!) فرتبة الرابطة = 3 ← اختيار D.",
      whyWrong: [
        "Highest occupied orbital in CO is BONDING σ₂p (not antibonding). (أعلى مدار مشغول هو σ₂p الترابطي)",
        "Counting MOs with electrons: 5 valence MOs (σ₂s, σ*₂s, 2×π₂p, σ₂p) or 7 total MOs (including σ₁s, σ*₁s) — NOT 6! (عددهم 5 للتكافؤ أو 7 كلي، مش 6)",
        "All 14 electrons in CO are paired (0 unpaired, diamagnetic). (دايامغناطيسي مفيش مفردين)",
        null,
        "Statement D (BO = 3) is true! (D صح)"
      ]
    },
    {
      id: "z9-85", zNum: 85, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.4",
      questionEn: "Consider the molecular orbital description of the NO⁻ anion. Which of the following statements is FALSE?",
      options: [
        "NO⁻ is paramagnetic.",
        "NO⁻ is isoelectronic with CO.",
        "The bond energy in NO⁺ is greater than the bond energy in NO⁻.",
        "The bond order in NO⁻ is 2.",
        "Statements A through D are false."
      ],
      correctIndex: 1,
      whyRightEn: "NO⁻ has 7 + 8 + 1 = 16 total electrons (isoelectronic with O₂, NOT CO!). CO has 14 total electrons (isoelectronic with NO⁺, not NO⁻)! Thus B is FALSE.",
      whyRightAr: "NO⁻ فيه 16 إلكترون (متساوي إلكترونياً مع O₂ مش CO اللي فيه 14 إلكترون!)؛ اللي متساوي مع CO هو NO⁺! فالعبارة B غلط.",
      whyWrong: [
        "True: like O₂ (16 e⁻), NO⁻ has (π*₂p)² → 2 unpaired e⁻ → paramagnetic. (صحيحة)",
        null,
        "True: NO⁺ (14 e⁻, BO = 3) is much stronger than NO⁻ (16 e⁻, BO = 2). (صحيحة)",
        "True: BO of NO⁻ (16 e⁻) = ½(8 − 4) = 2. (صحيحة)",
        "A, C, and D are all true! (A وC وD صح)"
      ]
    },
    {
      id: "z9-86", zNum: 86, chapterId: "ch4", topicId: "ch4-mot", dif: "Difficult", ref: "9.4",
      questionEn: "Which of the following has the GREATEST bond strength?",
      options: ["B₂", "O₂⁻", "CN⁻", "O₂⁺", "NO⁻"],
      correctIndex: 2,
      whyRightEn: "Greatest bond strength = HIGHEST bond order! Compare BOs: B₂ (1.0), O₂⁻ (1.5), NO⁻ (2.0), O₂⁺ (2.5), CN⁻ (14 e⁻, BO = 3.0!) → CN⁻ (C)!",
      whyRightAr: "أقوى رابطة = أكبر رتبة رابطة: CN⁻ فيه 14 إلكترون زي N₂ برتبة رابطة 3 ← الأقوى (C)!",
      whyWrong: [
        "B₂ has BO = 1.0 (weakest here). (رتبة 1)",
        "O₂⁻ has BO = 1.5. (رتبة 1.5)",
        null,
        "O₂⁺ has BO = 2.5 < 3.0. (رتبة 2.5)",
        "NO⁻ has BO = 2.0 < 3.0. (رتبة 2)"
      ]
    },
    {
      id: "z9-87", zNum: 87, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.4",
      questionEn: "The bond order in the NO molecule is:",
      options: ["1", "1½", "2", "2½", "3"],
      correctIndex: 3,
      whyRightEn: "NO has 11 valence e⁻ (8 bonding, 3 antibonding) ⇒ BO = ½(8 − 3) = 2.5 (2½)!",
      whyRightAr: "جزيء NO فيه 11 إلكترون تكافؤ (8 ربط و3 ضد ربط) ← رتبة الرابطة = ½(8 − 3) = 2.5 (2½).",
      whyWrong: [
        "1 is F₂/B₂. (غلط)",
        "1½ is O₂⁻. (غلط)",
        "2 is O₂/NO⁻. (غلط)",
        null,
        "3 is NO⁺/N₂/CO. (3 ده لـ NO⁺ مش NO)"
      ]
    },
    {
      id: "z9-88", zNum: 88, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.4",
      questionEn: "The CO molecule has the bond order:",
      options: ["0", "1", "2", "3", "4"],
      correctIndex: 3,
      whyRightEn: "CO (14 total e⁻, 10 valence e⁻, isoelectronic with N₂) has 8 bonding e⁻ and 2 antibonding e⁻ → BO = ½(8 − 2) = 3!",
      whyRightAr: "CO فيه 14 إلكترون (متساوي إلكترونياً مع N₂) ← رتبة الرابطة = 3.",
      whyWrong: [
        "0 is Ne₂/He₂. (غلط)",
        "1 is F₂/Li₂. (غلط)",
        "2 is C₂/O₂. (غلط)",
        null,
        "Max BO for 2nd-row diatomics is 3 (never 4). (أقصى رتبة 3)"
      ]
    },
    {
      id: "z9-89", zNum: 89, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.4",
      questionEn: "True or False: The bond order for CN⁻ is 2.",
      options: ["True", "False"],
      correctIndex: 1,
      whyRightEn: "False! CN⁻ has 6 + 7 + 1 = 14 total electrons (isoelectronic with N₂ and CO), so its bond order is 3 (triple bond :C≡N:⁻), NOT 2!",
      whyRightAr: "غلط (False)! CN⁻ فيه 14 إلكترون زي N₂ فرتبة رابطته 3 مش 2!",
      whyWrong: ["Don't forget the 1− charge! Neutral CN has BO = 2.5, CN⁺ has BO = 2, and CN⁻ has BO = 3! (CN⁻ رتبته 3 مش 2)", null]
    },
    {
      id: "z9-90", zNum: 90, chapterId: "ch4", topicId: "ch4-lewis", dif: "Moderate", ref: "9.5",
      questionEn: "Which of the following statements about the CO₃²⁻ ion is FALSE?",
      options: [
        "The orbitals on the carbon atom are sp² hybridized.",
        "The ion is expected to be diamagnetic.",
        "The C−O bonds are different lengths.",
        "The ion has a total of 24 valence electrons.",
        "All the above statements are true."
      ],
      correctIndex: 2,
      whyRightEn: "Because of resonance (delocalized π bonding across all three oxygens), ALL THREE C−O bonds in CO₃²⁻ are IDENTICAL in length (average BO = 1.33), NOT different lengths! Thus C is FALSE.",
      whyRightAr: "بسبب الرنين وعدم تمركز إلكترونات باي، كل روابط C−O التلاتة في CO₃²⁻ متساوية تماماً في الطول والقوة (رتبة 1.33) مش مختلفة! فـ C غلط.",
      whyWrong: [
        "True: 3 domains around C (AX₃) → sp². (صحيحة)",
        "True: 24 valence e⁻, all paired → diamagnetic. (صحيحة)",
        null,
        "True: 4 + 3(6) + 2 = 24 valence e⁻. (صحيحة)",
        "Statement C is false! (C غلط)"
      ]
    },
    {
      id: "z9-91", zNum: 91, chapterId: "ch4", topicId: "ch4-lewis", dif: "Easy", ref: "9.5",
      questionEn: "The following statements concern molecules that require resonance. Which is TRUE?",
      options: [
        "The pi bonding is most clearly delocalized.",
        "The sigma bonding is most clearly delocalized.",
        "Both the sigma and pi bonding are delocalized.",
        "The benzene molecule is best described by the MO theory alone.",
        "The benzene molecule is best described by the localized electron model alone."
      ],
      correctIndex: 0,
      whyRightEn: "In Zumdahl's combined bonding model (§9.5), the σ-bond framework is treated as localized (hybrid orbitals between adjacent atoms), while the π electrons (in parallel p orbitals) are DELOCALIZED across the molecule!",
      whyRightAr: "في الجزيئات اللي فيها رنين (زي البنزين وNO₃⁻)، هيكل سيجما (σ) متمركز بين الذرات، بينما روابط باي (π) هي اللي بتكون غير متمركزة (delocalized) ← اختيار A.",
      whyWrong: [
        null,
        "Sigma bonds stay localized between pairs of bonded atoms. (سيجما متمركزة)",
        "Only the π system is delocalized in the standard combined model. (باي فقط غير متمركزة)",
        "Zumdahl emphasizes combining localized σ orbitals WITH delocalized π MOs for benzene (not purely one model alone). (بنجمع بين النموذجين)",
        "Localized electron model alone needs artificial resonance structures for benzene. (النموذج المتمركز لوحده قاصر)"
      ]
    },
    {
      id: "z9-92", zNum: 92, chapterId: "ch4", topicId: "ch4-lewis", dif: "Moderate", ref: "9.5",
      context: "Sulfur trioxide (SO₃) is planar with all three oxygen atoms equidistant from the central sulfur atom:\nI. It can be represented by three equivalent resonance structures.\nII. The dipoles associated with each S−O bond are equal in magnitude.\nIII. The sulfur atom is sp² hybridized.",
      questionEn: "Which of the above conclusions may be drawn concerning SO₃?",
      options: ["I only", "II only", "III only", "I and II only", "I, II, and III"],
      correctIndex: 4,
      whyRightEn: "All three follow directly: equal S−O bonds → 3 equivalent resonance forms (I) with identical S−O bond dipole magnitudes (II), and trigonal planar 3-domain geometry → sp² hybridized sulfur (III) → E!",
      whyRightAr: "التلات استنتاجات صح: 3 صور رنين متكافئة (I)، تساوي عزم كل رابطة S−O في المقدار (II)، وتهجين الكبريت sp² عشان مثلث مستوي (III) ← اختيار E.",
      whyWrong: [
        "II and III are also true. (II وIII صح كمان)",
        "I and III are also true. (I وIII صح كمان)",
        "I and II are also true. (I وII صح كمان)",
        "III (sp²) is also true. (III صح كمان)",
        null
      ]
    },
    {
      id: "z9-93", zNum: 93, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.5",
      questionEn: "How many ELECTRONS are involved in pi (π) bonding in benzene, C₆H₆?",
      options: ["12", "30", "3", "6", "18"],
      correctIndex: 3,
      whyRightEn: "Benzene has 3 C=C double bonds (3 π bonds, or 6 parallel unhybridized 2p orbitals each contributing 1 e⁻) → 3 × 2 = 6 π electrons!",
      whyRightAr: "البنزين C₆H₆ فيه 3 روابط باي (إلكترون واحد في أوربيتال p غير المهجن لكل ذرة كربون من الستة) ← 6 إلكترونات باي!",
      whyWrong: [
        "12 is the number of σ bonds in benzene (6 C−C + 6 C−H), not π electrons! (12 ده عدد روابط سيجما)",
        "30 is the TOTAL valence electrons in C₆H₆ (6×4 + 6×1 = 30). (30 ده كل إلكترونات التكافؤ)",
        "3 is the number of π BONDS (electron PAIRS), NOT the number of π ELECTRONS! (فخ: 3 ده عدد روابط باي مش عدد إلكترونات باي!)",
        null,
        "18 is wrong. (غلط)"
      ]
    },
    {
      id: "z9-94", zNum: 94, chapterId: "ch4", topicId: "ch4-lewis", dif: "Moderate", ref: "9.5",
      questionEn: "Which of these statements about benzene (C₆H₆) is TRUE?",
      options: [
        "All carbon atoms in benzene are sp³ hybridized.",
        "Benzene contains only π bonds between C atoms.",
        "The bond order of each C−C bond in benzene is 1.5.",
        "Benzene is an example of a molecule that displays ionic bonding.",
        "All of these statements are false."
      ],
      correctIndex: 2,
      whyRightEn: "Benzene has 6 σ bonds + 3 delocalized π bonds shared equally over 6 C−C links ⇒ bond order = (6 + 3) / 6 = 1.5 for every C−C bond!",
      whyRightAr: "في البنزين 6 روابط سيجما + 3 روابط باي موزعة بالتساوي على 6 أضلاع ← رتبة كل رابطة C−C تساوي 1.5 (C).",
      whyWrong: [
        "All six carbons in benzene are sp² hybridized, NOT sp³! (كلهم sp² مش sp³)",
        "Every C−C link has a σ bond PLUS ½ of a delocalized π bond (cannot have π without σ!). (فيها سيجما + نص باي)",
        null,
        "Benzene is purely covalent (nonpolar hydrocarbon). (تساهمي نقي)",
        "Statement C is true! (C صح)"
      ]
    },
    {
      id: "z9-95", zNum: 95, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.5",
      questionEn: "Consider the benzene molecule (C₆H₆). Which of the following statements about the molecule is FALSE?",
      options: [
        "All six C−C bonds are known to be equivalent.",
        "Each carbon atom is sp² hybridized.",
        "The localized electron model must invoke resonance to account for the six equal C−C bonds.",
        "It has delocalized pi bonding in the molecule.",
        "The pi bonds of carbon involve sp² orbitals."
      ],
      correctIndex: 4,
      whyRightEn: "FALSE! The sp² hybrid orbitals form ONLY the planar σ-bond framework! The π bonds in benzene are formed by the UNHYBRIDIZED 2p orbitals perpendicular to the ring, NEVER sp² orbitals!",
      whyRightAr: "غلط! أوربيتالات sp² بتعمل روابط سيجما (σ) فقط؛ أما روابط باي (π) فبتتكون من أوربيتالات 2p غير المهجنة العمودية على الحلقة! فـ E غلط.",
      whyWrong: [
        "True: all six C−C bonds are identical (139 pm, BO = 1.5). (صحيحة)",
        "True: each C has 3 domains (120°) → sp². (صحيحة)",
        "True: localized Lewis structures require 2 Kekulé resonance forms. (صحيحة)",
        "True: 6 π electrons are delocalized over the ring. (صحيحة)",
        null
      ]
    },
    {
      id: "z9-109", zNum: 109, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      questionEn: "The hybridization of the central atom in SF₄ is:",
      options: ["sp", "sp²", "sp³", "dsp³", "d²sp³"],
      correctIndex: 3,
      whyRightEn: "SF₄ (34 e⁻) has 4 bonding pairs + 1 lone pair = 5 electron domains (AX₄E, see-saw) → dsp³ (sp³d).",
      whyRightAr: "SF₄ فيه 4 روابط + زوج حر = 5 مجالات إلكترونية ← تهجين dsp³ (sp³d).",
      whyWrong: [
        "sp is 2 domains. (لمجالين)",
        "sp² is 3 domains. (لـ 3 مجالات)",
        "sp³ ignores the lone pair on S! (نسي الزوج الحر!)",
        null,
        "d²sp³ is 6 domains (like SF₆). (لـ 6 مجالات)"
      ]
    },
    {
      id: "z9-110", zNum: 110, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "Which of the following contains the STRONGEST bond?",
      options: ["N₂", "N₂⁻", "N₂²⁻", "N₂⁺", "N₂²⁺"],
      correctIndex: 0,
      whyRightEn: "N₂ has BO = 3.0 (maximum possible), stronger than N₂⁻ (2.5), N₂⁺ (2.5), N₂²⁻ (2.0), and N₂²⁺ (2.0).",
      whyRightAr: "N₂ رتبته 3 (أكبر رتبة رابطة ممكنة) فهو أقوى رابطة فيهم كلهم!",
      whyWrong: [
        null,
        "N₂⁻ has BO = 2.5 < 3. (رتبة 2.5)",
        "N₂²⁻ has BO = 2.0 < 3. (رتبة 2)",
        "N₂⁺ has BO = 2.5 < 3. (رتبة 2.5)",
        "N₂²⁺ has BO = 2.0 < 3. (رتبة 2)"
      ]
    },
    {
      id: "z9-111", zNum: 111, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "Which of the following contains the SHORTEST bond?",
      options: ["N₂", "N₂⁻", "N₂²⁻", "N₂⁺", "N₂²⁺"],
      correctIndex: 0,
      whyRightEn: "Highest bond order = SHORTEST bond! N₂ (BO = 3.0) has a shorter bond than all of its cations and anions (BO = 2.5 or 2.0).",
      whyRightAr: "أعلى رتبة رابطة = أقصر رابطة ← N₂ (رتبة 3).",
      whyWrong: [
        null,
        "N₂⁻ has BO = 2.5 (longer). (أطول)",
        "N₂²⁻ has BO = 2.0 (longer). (أطول)",
        "N₂⁺ has BO = 2.5 (longer). (أطول)",
        "N₂²⁺ has BO = 2.0 (longer). (أطول)"
      ]
    },
    {
      id: "z9-112", zNum: 112, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "Which of the following has the HIGHEST bond dissociation energy?",
      options: ["N₂", "N₂⁻", "N₂²⁻", "N₂⁺", "N₂²⁺"],
      correctIndex: 0,
      whyRightEn: "Bond dissociation energy directly tracks bond order: N₂ (BO = 3.0, 941 kJ/mol) is the highest!",
      whyRightAr: "أعلى طاقة تفكك رابطة = أعلى رتبة رابطة ← N₂ (رتبة 3).",
      whyWrong: [
        null,
        "N₂⁻ has BO = 2.5 (lower energy). (أقل)",
        "N₂²⁻ has BO = 2.0 (lower energy). (أقل)",
        "N₂⁺ has BO = 2.5 (lower energy). (أقل)",
        "N₂²⁺ has BO = 2.0 (lower energy). (أقل)"
      ]
    },
    {
      id: "z9-113", zNum: 113, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "Which charge(s) on an N₂ ion would give a bond order of 2.5?",
      options: ["−2", "−1", "+1", "+2", "two of the choices"],
      correctIndex: 4,
      whyRightEn: "Starting from N₂ (BO = 3.0): adding 1 e⁻ to antibonding π*₂p gives N₂⁻ (charge −1, BO = 2.5), AND removing 1 e⁻ from bonding σ₂p gives N₂⁺ (charge +1, BO = 2.5) → TWO of the choices (B and C) = E!",
      whyRightAr: "لأن N₂ في القمة (رتبة 3): إضافة إلكترون (N₂⁻، −1) تنزله لـ 2.5، وإزالة إلكترون (N₂⁺، +1) تنزله لـ 2.5 برضه ← اختيارين صح (E: two of the choices)!",
      whyWrong: [
        "N₂²⁻ has BO = 2.0. (رتبة 2)",
        "−1 works, AND +1 ALSO works → choose E! (صح بس +1 صح كمان)",
        "+1 works, AND −1 ALSO works → choose E! (صح بس −1 صح كمان)",
        "N₂²⁺ has BO = 2.0. (رتبة 2)",
        null
      ]
    },
    {
      id: "z9-114", zNum: 114, chapterId: "ch4", topicId: "ch4-mot", dif: "Moderate", ref: "9.3",
      questionEn: "For how many of the following does the bond order INCREASE if you ADD one electron to the neutral molecule?\nB₂,   C₂,   P₂,   F₂",
      options: ["0", "1", "2", "3", "4"],
      correctIndex: 2,
      whyRightEn: "Adding 1 e⁻ INCREASES BO when it enters a BONDING MO: B₂ adds into bonding π₂p (BO 1 → 1.5 ↑) and C₂ adds into bonding σ₂p (BO 2 → 2.5 ↑). P₂ and F₂ add into antibonding MOs (↓) → TWO (B₂ and C₂) = C!",
      whyRightAr: "إضافة إلكترون تزود الرتبة لما يدخل مدار ترابطي: B₂ (في π₂p ← 1.5) وC₂ (في σ₂p ← 2.5)؛ بينما P₂ وF₂ بيدخلوا في ضد ترابطي فتقل ← اتنين (2) = C!",
      whyWrong: [
        "B₂ and C₂ both increase. (اتنين بيزيدوا)",
        "Missed either B₂ or C₂. (نسي واحد منهم)",
        null,
        "P₂ (like N₂) and F₂ both DECREASE when gaining an e⁻. (اتنين بس مش 3)",
        "P₂ and F₂ decrease. (اتنين بس مش 4)"
      ]
    },
    {
      id: "z9-115", zNum: 115, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      questionEn: "Which of the following molecules or ions does NOT contain a central atom with sp² hybridization?",
      options: ["nitrate (NO₃⁻)", "carbonate (CO₃²⁻)", "sulfite (SO₃²⁻)", "C₂H₄", "BF₃"],
      correctIndex: 2,
      whyRightEn: "Sulfite (SO₃²⁻) has 6 + 18 + 2 = 26 valence e⁻ → 3 bonding pairs + 1 lone pair on S = 4 domains (AX₃E, pyramidal) → sp³ (NOT sp²)!",
      whyRightAr: "أيون الكبريتيت SO₃²⁻ فيه 26 إلكترون (3 روابط + زوج حر = 4 مجالات) ← تهجين sp³ مش sp²!",
      whyWrong: [
        "NO₃⁻ (24 e⁻, 3 domains) is sp². (sp²)",
        "CO₃²⁻ (24 e⁻, 3 domains) is sp². (sp²)",
        null,
        "C₂H₄ (3 domains per C) is sp². (sp²)",
        "BF₃ (24 e⁻, 3 domains) is sp². (sp²)"
      ]
    },
    {
      id: "z9-116", zNum: 116, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      questionEn: "Which of the following molecules or ions contains a central atom with dsp³ hybridization?",
      options: ["SO₄²⁻", "SF₄", "SiF₄", "ClO₄⁻", "all of these contain a central atom with sp³ hybridization"],
      correctIndex: 1,
      whyRightEn: "SF₄ (34 e⁻) has 4 bonding pairs + 1 lone pair = 5 domains → dsp³ (sp³d)! All other three (SO₄²⁻, SiF₄, ClO₄⁻) have 32 e⁻ = 4 domains → sp³.",
      whyRightAr: "SF₄ فيه 34 إلكترون (4 روابط + زوج حر = 5 مجالات) ← تهجين dsp³؛ والباقيين كلهم 32 إلكترون (4 مجالات ← sp³).",
      whyWrong: [
        "SO₄²⁻ (32 e⁻, 4 domains) is sp³. (sp³)",
        null,
        "SiF₄ (32 e⁻, 4 domains) is sp³. (sp³)",
        "Perchlorate (32 e⁻, 4 domains) is sp³. (sp³)",
        "SF₄ has 5 domains (dsp³), NOT sp³! (SF₄ عنده زوج حر زيادة = 5 مجالات)"
      ]
    },
    {
      id: "z9-117", zNum: 117, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Easy", ref: "9.1",
      questionEn: "Which of the following molecules or ions does NOT contain a central atom with sp² hybridization?",
      options: ["nitrate (NO₃⁻)", "ozone (O₃)", "H₃O⁺", "CH₃⁺", "SO₂"],
      correctIndex: 2,
      whyRightEn: "Hydronium (H₃O⁺) has 3 + 6 − 1 = 8 valence e⁻ → 3 bonding pairs + 1 lone pair on O = 4 domains (AX₃E, trigonal pyramidal) → sp³ (NOT sp²)!",
      whyRightAr: "أيون الهيدرونيوم H₃O⁺ فيه 3 روابط + زوج حر على الأكسجين = 4 مجالات ← تهجين sp³ مش sp²!",
      whyWrong: [
        "NO₃⁻ (3 domains, AX₃) is sp². (sp²)",
        "O₃ (2 BP + 1 LP = 3 domains, AX₂E) is sp². (sp²)",
        null,
        "CH₃⁺ (3 BP + 0 LP = 3 domains, AX₃) is sp². (sp²)",
        "SO₂ (2 BP + 1 LP = 3 domains, AX₂E) is sp². (sp²)"
      ]
    },
    {
      id: "z9-118", zNum: 118, chapterId: "ch4", topicId: "ch4-vsepr", dif: "Moderate", ref: "9.1",
      questionEn: "Which of the following molecules or ions does NOT contain a central atom with d²sp³ hybridization?",
      options: [
        "XeF₅⁺",
        "IF₄⁻",
        "SF₆",
        "SeF₅⁻",
        "all of these contain a central atom with d²sp³ hybridization"
      ],
      correctIndex: 4,
      whyRightEn: "Count domains for ALL FOUR: XeF₅⁺ (42 e⁻: 5 BP + 1 LP = 6), IF₄⁻ (36 e⁻: 4 BP + 2 LP = 6), SF₆ (48 e⁻: 6 BP + 0 LP = 6), SeF₅⁻ (6 + 35 + 1 = 42 e⁻: 5 BP + 1 LP = 6) → ALL FOUR have 6 domains = d²sp³ (E)!",
      whyRightAr: "الأربعة كلهم عندهم 6 مجالات إلكترونية حول الذرة المركزية: XeF₅⁺ (5+1)، IF₄⁻ (4+2)، SF₆ (6+0)، وSeF₅⁻ (5+1) ← الأربعة كلهم تهجينهم d²sp³ (اختيار E)!",
      whyWrong: [
        "XeF₅⁺ has 6 domains (5 BP + 1 LP) → d²sp³. (6 مجالات)",
        "IF₄⁻ has 6 domains (4 BP + 2 LP) → d²sp³. (6 مجالات)",
        "SF₆ has 6 domains (6 BP + 0 LP) → d²sp³. (6 مجالات)",
        "SeF₅⁻ has 42 e⁻ → 6 domains (5 BP + 1 LP) → d²sp³. (6 مجالات)",
        null
      ]
    }
  ]
};