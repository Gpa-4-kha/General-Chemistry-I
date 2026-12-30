/* =========================================================
   General Chemistry I — Chapters 3, 4 & Ch. 20 Extras
   ⭐ By Gpa 4 | From-Scratch Explanations, Quick Summaries,
   Formulas, Worked Problems, Common Mistakes & MCQ Quizzes
   ========================================================= */

window.CHEM_DATA = window.CHEM_DATA || {};
window.CHEM_DATA.chapters = window.CHEM_DATA.chapters || {};

/* =========================================================
   CHAPTER 3: QUANTUM THEORY & ELECTRONIC STRUCTURE OF ATOMS
   ========================================================= */
window.CHEM_DATA.chapters.ch3 = {
  id: "ch3",
  number: 3,
  icon: "🌈",
  color: "#6d28d9",
  titleEn: "Chapter 3: Quantum Theory & Electronic Structure of Atoms",
  titleAr: "شابتر 3: نظرية الكم والتركيب الإلكتروني للذرات",
  shortTitleEn: "Ch. 3: Quantum",
  shortTitleAr: "شابتر 3 (الكم والتوزيع)",
  subtitleEn: "Electromagnetic waves, Planck & photoelectric effect, Bohr/Rydberg H-spectrum, de Broglie, Heisenberg, quantum numbers & electron configurations.",
  subtitleAr: "الإشعاع الكهرومغناطيسي، بلانك والتأثير الكهروضوئي، بور وطيف الهيدروجين، دي برولي وهايزنبرج، أعداد الكم الأربعة، والتوزيع الإلكتروني واستثناءاته.",

  objectivesAr: [
    "ترتيب الطيف الكهرومغناطيسي وحساب الطول الموجي (λ) والتردد (ν) وطاقة الفوتون (E) مع تحويل nm إلى m.",
    "فهم تكميم الطاقة عند بلانك وشروط التأثير الكهروضوئي (تردد العتبة ν₀ مقابل شدة الإضاءة).",
    "حساب طاقة وطول موجة انتقالات الهيدروجين (بور وريدبرج) والتمييز بين الامتصاص والانبعاث وسلاسل ليمان وبالمر وباشن.",
    "تطبيق معادلة دي برولي (باستخدام الكتلة بالكيلوجرام kg!) ومبدأ عدم التأكد لهايزنبرج.",
    "إتقان قواعد أعداد الكم الأربعة (n, l, mₗ, mₛ)، التوزيع الإلكتروني، استثناءات Cr وCu، وحساب الإلكترونات المفردة والبارا/دايامغناطيسية."
  ],
  objectivesEn: [
    "Relate wavelength (λ), frequency (ν), and photon energy (E) across the electromagnetic spectrum.",
    "Explain Planck's quantization and Einstein's photoelectric effect (threshold frequency ν₀ vs. intensity).",
    "Calculate hydrogen line spectra using the Bohr and Rydberg equations, including Z² scaling for one-electron ions.",
    "Apply de Broglie's matter-wave equation (mass in kg!) and Heisenberg's uncertainty principle.",
    "Assign valid quantum numbers (n, l, mₗ, mₛ), write ground-state configurations (including Cr/Cu exceptions), and predict magnetism."
  ],

  lessons: [
    {
      id: "ch3-emr",
      titleEn: "3.1 Electromagnetic Radiation, Planck's Quanta & Photoelectric Effect",
      titleAr: "الإشعاع الكهرومغناطيسي، تكميم بلانك، والتأثير الكهروضوئي",
      source: "Lectures Slides 93–106 | Zumdahl §7.1–7.2",
      arExplanation:
        "كل موجات الضوء (من جاما للراديو) بتمشي في الفراغ بنفس السرعة بالظبط: <strong>c = 2.998 × 10⁸ m/s</strong>. الفرق بينهم في <strong>الطول الموجي (λ)</strong> و<strong>التردد (ν)</strong> والعلاقة بينهم <strong>عكسية</strong>: كل ما λ يطول، التردد ν يقل وطاقة الفوتون E تقل!<br/>" +
        "• <strong>ترتيب الطاقة والتردد (من الأعلى للأقل):</strong> Gamma rays > X-rays > UV > Visible (Violet 400 nm → Red 700 nm) > Infrared (IR) > Microwaves > Radio waves (أطول طول موجي!).<br/>" +
        "• <strong>بلانك وأينشتاين:</strong> الطاقة مش مستمرة، بتيجي في 'باكتات' اسمها <strong>Quanta / Photons</strong> طاقة الواحد فيها <span class='mono'>E = hν = hc/λ</span>.<br/>" +
        "• <strong>فخ التأثير الكهروضوئي (Photoelectric Effect):</strong> كل فوتون واحد بيخبط إلكترون واحد. لو تردد الضوء أقل من تردد العتبة (<strong>ν < ν₀</strong>)، <strong>مش هيطلع ولا إلكترون مهما زوّدت شدة الإضاءة (Intensity)</strong>! الشدة بتزوّد عدد الإلكترونات فقط لما يكون ν > ν₀.",
      definitions: [
        { term: "Wave Speed Relation", text: "c = λν, where c = 2.998 × 10⁸ m/s in vacuum. SI unit of frequency is hertz (Hz = s⁻¹)." },
        { term: "Photon Energy (Planck–Einstein)", text: "E = hν = hc / λ, where h = 6.626 × 10⁻³⁴ J·s. Higher frequency / shorter wavelength = higher photon energy." },
        { term: "Photoelectric Effect", text: "Electrons are ejected from a metal surface ONLY if incident frequency ν ≥ threshold frequency ν₀. Excess energy becomes kinetic energy: KE = hν − hν₀." }
      ],
      table: {
        headers: ["EM Region", "Relative λ", "Relative ν & E", "Key Exam Note"],
        rows: [
          ["Gamma rays", "Shortest (< 0.01 nm)", "Highest", "NOT X-rays! Gamma has shortest λ"],
          ["X-rays", "0.01 – 10 nm", "Very high", "High penetrating energy"],
          ["Ultraviolet (UV)", "10 – 400 nm", "High", "Hydrogen Lyman series (n₁ = 1)"],
          ["Visible light", "400 (Violet) – 700 nm (Red)", "Medium", "Hydrogen Balmer series (n₁ = 2)"],
          ["Infrared (IR)", "700 nm – 1 mm", "Low", "Paschen (n₁ = 3) & Brackett (n₁ = 4)"],
          ["Microwaves / Radio", "Longest (> 1 mm / > 1 m)", "Lowest", "Radio waves have LONGEST λ"]
        ]
      },
      warning: {
        en: "ALWAYS convert wavelength from nm to metres (× 10⁻⁹ m) before using c = λν or E = hc/λ — forgetting this puts your answer off by 10⁹!",
        ar: "إياك تعوّض بالنانومتر مباشرة في c = λν أو E = hc/λ! اضرب دايماً في 10⁻⁹ عشان تبقى بالمتر!"
      }
    },
    {
      id: "ch3-bohr",
      titleEn: "3.2 Atomic Line Spectra, Rydberg Equation & Bohr Model of Hydrogen",
      titleAr: "الطيف الخطي للهيدروجين، معادلة ريدبرج، ونموذج بور",
      source: "Lectures Slides 107–123 | Zumdahl §7.3–7.4",
      arExplanation:
        "لما بنسخّن غاز الهيدروجين مش بيطلّع ألوان قوس قزح متصلة (Continuous spectrum)، لأ بيطلّع <strong>خطوط منفصلة محددة (Discrete line spectrum)</strong> — وده كان الدليل المباشر إن طاقة الإلكترون في الذرة <strong>مكمّاة (Quantized)</strong> يعني مسموحله بمستويات محددة بس (<span class='mono'>n = 1, 2, 3...</span>).<br/>" +
        "• <strong>الإشارة في بور (<span class='mono'>ΔE = E_f − E_i</span>):</strong><br/>" +
        "  – لو الإلكترون <strong>هبط</strong> لمستوى أقل (مثلاً n = 3 → 2): بيفقد طاقة (<strong>ΔE سالبة</strong>) وتنبعث كفوتون (<strong>Emission</strong>).<br/>" +
        "  – لو الإلكترون <strong>صعد</strong> لمستوى أبعد عن النواة (مثلاً n = 2 → 3): بيكسب طاقة (<strong>ΔE موجبة</strong>) بامتصاص فوتون (<strong>Absorption</strong>).<br/>" +
        "• <strong>احفظ الـ 4 سلاسل:</strong> <strong>Lyman</strong> (ينتهي عند n₁ = 1، UV، أكبر طاقة وأقصر λ)، <strong>Balmer</strong> (ينتهي عند n₁ = 2، Visible: أحمر 656 nm عند 3→2، أزرق مخضر 486 nm عند 4→2)، <strong>Paschen</strong> (n₁ = 3، IR)، <strong>Brackett</strong> (n₁ = 4، IR).<br/>" +
        "• <strong>حدود نموذج بور:</strong> بينجح بدقة فقط للذرات والأيونات <strong>وحيدة الإلكترون</strong> (H, He⁺, Li²⁺ حيث <span class='mono'>Eₙ = −KZ²/n²</span>)، وبيفشل تماماً حتى مع الهيليوم المتعادل (He, 2 e⁻)!",
      definitions: [
        { term: "Bohr Energy Levels (One-Electron Species)", text: "Eₙ = −K (Z² / n²), where K = 2.18 × 10⁻¹⁸ J and Z = nuclear charge (1 for H, 2 for He⁺, 3 for Li²⁺)." },
        { term: "Ground State vs. Excited State", text: "Ground state is the lowest possible energy level (n = 1 for H); excited states have n ≥ 2; ionization means n → ∞ (E_∞ = 0, so IE = KZ²/n²)." },
        { term: "Z² Scaling Trick", text: "For the same transition in a one-electron ion with atomic number Z (e.g., Li²⁺, Z = 3), ΔE is Z² (9×) larger, so wavelength λ = hc/|ΔE| is 1/Z² (1/9) as large!" }
      ],
      examTip: {
        en: "When finding wavelength from ΔE, ALWAYS use the POSITIVE magnitude |ΔE| in λ = hc / |ΔE| (wavelength is never negative!).",
        ar: "لما تحسب الطول الموجي λ من ΔE، خد القيمة الموجبة |ΔE| دايماً لأن الطول الموجي عمره ما يكون بالسالب!"
      }
    },
    {
      id: "ch3-waves",
      titleEn: "3.3 Wave-Particle Duality: de Broglie & Heisenberg Uncertainty",
      titleAr: "الطبيعة المزدوجة: موجات دي برولي ومبدأ عدم التأكد لهايزنبرج",
      source: "Lectures Slides 124–133 | Zumdahl §7.2 & §7.5",
      arExplanation:
        "بما إن الضوء (موجة) طلع ليه خواص جسيمية (فوتونات في التأثير الكهروضوئي)، دي برولي قال: طب ما العكس صحيح — <strong>أي جسيم متحرك (إلكترون، بروتون، حتى عربية!) ليه موجة مصاحبة</strong> طولها <span class='mono'>λ = h / (mv)</span>! والدليل العملي على موجية الإلكترون هو ظاهرة <strong>الحيود (Diffraction)</strong> عبر البلورات.<br/>" +
        "• ليه مش بنشوف موجات الأجسام الكبيرة زي كرة البيسبول؟ لأن كتلتها m ضخمة جداً فطولها الموجي أصغر بكتير من إنه يتقاس؛ بعكس الإلكترون والبروتون كتلهم صغيرة جداً!<br/>" +
        "• <strong>هايزنبرج (Heisenberg Uncertainty Principle):</strong> مستحيل نعرف بدقة تامة <strong>المكان (position, x) والزخم/السرعة (momentum p = mv)</strong> للإلكترون في نفس اللحظة (<span class='mono'>Δx · mΔv ≥ h / 4π</span>). وعشان كده لغينا فكرة 'المدار الدائري المحدد' لبور واستبدلناها بـ <strong>الأوربيتال (Orbital = خريطة احتمالات ψ²)</strong>!",
      definitions: [
        { term: "de Broglie Relation", text: "λ = h / (mv), where h = 6.626 × 10⁻³⁴ J·s (= kg·m²/s), v is in m/s, and mass m MUST be in KILOGRAMS (kg)!" },
        { term: "Heisenberg Uncertainty Principle", text: "Δx · Δp = Δx · (mΔv) ≥ h / (4π). It is fundamentally impossible to know both the exact position and exact momentum of a particle simultaneously." },
        { term: "Diffraction", text: "Scattering of waves (light OR electrons) from a regular array of points/slits producing constructive and destructive interference — direct proof of wave nature." }
      ],
      warning: {
        en: "In λ = h/(mv), mass MUST be in KILOGRAMS (kg) because 1 J = 1 kg·m²/s²! Using grams gives an error of 10³!",
        ar: "في معادلة دي برولي وهايزنبرج الكتلة لازم بالكيلوجرام (kg) مش بالجرام عشان الجول فيه kg!"
      }
    },
    {
      id: "ch3-quantum",
      titleEn: "3.4 Quantum Numbers (n, l, mₗ, mₛ), Orbitals, Nodes & Penetration",
      titleAr: "أعداد الكم الأربعة، أشكال الأوربيتالات، العقد، وتأثير الاختراق",
      source: "Lectures Slides 134–162 | Zumdahl §7.6–7.9",
      arExplanation:
        "كل إلكترون جوه الذرة ليه 'عنوان رقمي فريد' من <strong>4 أعداد كم</strong> (ممنوع إلكترونين في نفس الذرة يتطابقوا في الأربعة — ده <strong>مبدأ باولي</strong>!):<br/>" +
        "1) <strong>العدد الكمي الرئيسي n (1, 2, 3...):</strong> يحدد <strong>الطاقة والحجم (Energy & Size)</strong>. عدد الأوربيتالات في المستوى = <strong>n²</strong>، وأقصى عدد إلكترونات = <strong>2n²</strong>.<br/>" +
        "2) <strong>العدد الكمي الثانوي l (من 0 إلى n−1):</strong> يحدد <strong>الشكل (Shape)</strong>: <span class='mono'>l=0 (s كروي), l=1 (p فصّين), l=2 (d), l=3 (f)</span>. انتبه: <strong>l لازم تكون أصغر من n وموجبة/صفر</strong> (فمستحيل 1p أو 2d أو 3f أو l سالب!).<br/>" +
        "3) <strong>العدد الكمي المغناطيسي mₗ (من −l إلى +l):</strong> يحدد <strong>الاتجاه في الفراغ (Orientation)</strong>. عدد أوربيتالات المستوى الفرعي = <strong>2l + 1</strong> (s: 1, p: 3, d: 5, f: 7).<br/>" +
        "4) <strong>العدد الكمي المغزلي mₛ (+½ أو −½ فقط):</strong> يحدد اتجاه غزل الإلكترون.<br/>" +
        "• <strong>العقدة (Node):</strong> مكان احتمالية وجود الإلكترون فيه = صفر (ψ = 0). ولـ <strong>تأثير الاختراق (Penetration)</strong>: أوربيتال 2s بيخترق قرب النواة أكتر من 2p، فعشان كده في الذرات متعددة الإلكترونات طاقة <span class='mono'>ns < np < nd < nf</span>.",
      definitions: [
        { term: "Atomic Orbital", text: "A 3D wave function (ψ) defining the region of space where an electron is most likely to be found (arbitrarily bounded at 90% probability; probability density ∝ ψ²)." },
        { term: "Allowed Quantum Numbers", text: "n = 1, 2, 3... | l = 0, 1, ..., n − 1 | mₗ = −l, ..., 0, ..., +l | mₛ = +1/2 or −1/2." },
        { term: "Penetration Effect", text: "In multi-electron atoms, s orbitals penetrate closer to the nucleus (higher probability inside inner shells) than p, d, or f orbitals, causing energy splitting: E(3s) < E(3p) < E(3d)." }
      ],
      table: {
        headers: ["l value", "Subshell Letter", "mₗ values", "Orbitals (2l + 1)", "Max Electrons (2(2l+1))"],
        rows: [
          ["l = 0", "s", "0", "1", "2"],
          ["l = 1", "p", "−1, 0, +1", "3", "6"],
          ["l = 2", "d", "−2, −1, 0, +1, +2", "5", "10"],
          ["l = 3", "f", "−3, −2, −1, 0, +1, +2, +3", "7", "14"]
        ]
      },
      warning: {
        en: "Zumdahl Errata Note (Ch. 7 Q37): Principal quantum number n determines BOTH energy and SIZE; orbital SHAPE is determined by l (NOT n)!",
        ar: "تأكيد هام: n يحدد الطاقة والحجم (Size & Energy)، بينما l يحدد الشكل (Shape)، وmₗ يحدد الاتجاه (Orientation)!"
      }
    },
    {
      id: "ch3-config",
      titleEn: "3.5 Electron Configurations, Aufbau Exceptions & Magnetism",
      titleAr: "التوزيع الإلكتروني، قاعدة هوند، استثناءات Cr وCu، والمغناطيسية",
      source: "Lectures Slides 163–201 | Zumdahl §7.11",
      arExplanation:
        "عشان توزع إلكترونات أي ذرة صح، بتمشي على 3 قواعد:<br/>" +
        "1) <strong>مبدأ البناء التصاعدي (Aufbau):</strong> نملى الأقل طاقة الأول: <span class='mono'>1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p → 5s → 4d → 5p → 6s → 4f → 5d → 6p</span>.<br/>" +
        "2) <strong>مبدأ الاستبعاد لباولي (Pauli):</strong> الأوربيتال الواحد يشيل إلكترونين بحد أقصى بغزل متعاكس [↑↓].<br/>" +
        "3) <strong>قاعدة هوند (Hund's Rule):</strong> في الأوربيتالات المتساوية (زي الـ 3 مربعات بتوع p أو الـ 5 بتوع d) بنحط الإلكترونات <strong>فرادى بنفس الاتجاه الأول</strong> قبل ما نعمل ازدواج!<br/>" +
        "• <strong>الاستثناءات الأشهر في الامتحان:</strong><br/>" +
        "  – <strong>الكروم Cr (Z = 24):</strong> <span class='mono'>[Ar] 4s¹ 3d⁵</span> (مش 4s² 3d⁴ — نصف ممتلئ مستقر ← <strong>6 إلكترونات مفردة</strong>!).<br/>" +
        "  – <strong>النحاس Cu (Z = 29):</strong> <span class='mono'>[Ar] 4s¹ 3d¹⁰</span> (مش 4s² 3d⁹ — تام الامتلاء مستقر ← <strong>1 إلكترون مفرد، و3d ممتلئ بالكامل</strong>!). ومثله Mo (5s¹4d⁵) وAg (5s¹4d¹⁰).<br/>" +
        "• <strong>أيونات الفلزات الانتقالية (مهم جداً!):</strong> لما تفقد إلكترونات، دايماً <strong>تشيل من أعلى n (يعني 4s) قبل 3d</strong>! مثلاً Fe = [Ar] 4s² 3d⁶ (4 مفردين)، فـ Fe²⁺ = [Ar] 3d⁶ (4 مفردين)، وFe³⁺ = [Ar] 3d⁵ (5 مفردين!).<br/>" +
        "• <strong>المغناطيسية:</strong> لو فيه <strong>أي إلكترون مفرد</strong> ← <strong>Paramagnetic</strong> (ينجذب للمغناطيس). لو <strong>كل الإلكترونات مزدوجة</strong> (0 مفرد) ← <strong>Diamagnetic</strong>.",
      definitions: [
        { term: "Hund's Rule", text: "The lowest-energy configuration for an atom has the maximum number of unpaired electrons with parallel spins in a set of degenerate orbitals." },
        { term: "Transition Metal Cations", text: "Always remove outer ns electrons BEFORE (n−1)d electrons (e.g., Fe = [Ar]4s²3d⁶ → Fe²⁺ = [Ar]3d⁶ → Fe³⁺ = [Ar]3d⁵; Ti²⁺ = [Ar]3d²)." },
        { term: "Paramagnetic vs. Diamagnetic", text: "Paramagnetic species contain one or more unpaired electrons (attracted into a magnetic field); diamagnetic species have ALL electrons paired (weakly repelled)." }
      ],
      examTip: {
        en: "Common exam traps: Cr has 6 unpaired e⁻ (1 in 4s + 5 in 3d); Mn has 5 unpaired e⁻; Fe has 4; Fe³⁺ has 5; Cu has a COMPLETELY FILLED 3d¹⁰ (NOT partially filled!) and 1 unpaired 4s e⁻; Zn and Zn²⁺ are diamagnetic (0 unpaired).",
        ar: "احفظ الأرقام دي زي اسمك: Cr (6 مفردة)، Mn (5)، Fe (4)، Fe³⁺ (5)، Cu (1 في 4s و3d ممتلئ بالكامل!)، Zn (0 دايا)."
      }
    }
  ],

  quickSummary: [
    { en: "c = λν (2.998×10⁸ m/s); E = hν = hc/λ (h = 6.626×10⁻³⁴ J·s). Shorter λ = higher ν = higher E. Gamma has shortest λ; Radio has longest λ.", ar: "الطول الموجي عكس التردد والطاقة: جاما أقصر λ وأعلى طاقة، والراديو أطول λ وأقل طاقة." },
    { en: "Photoelectric effect: if ν < ν₀, ZERO electrons are ejected regardless of brightness!", ar: "لو التردد أقل من تردد العتبة ν₀ مش هيطلع ولا إلكترون مهما زادت شدة الإضاءة." },
    { en: "H series: Lyman (n₁=1, UV), Balmer (n₁=2, Visible), Paschen (n₁=3, IR), Brackett (n₁=4, IR). Downward = emission (ΔE < 0); upward = absorption (ΔE > 0).", ar: "ليمان (n=1، UV)، بالمر (n=2، مرئي)، باشن (n=3، IR). الهبوط انبعاث (ΔE سالبة) والصعود امتصاص (موجبة)." },
    { en: "Bohr works ONLY for 1-electron systems (H, He⁺, Li²⁺): ΔE ∝ Z² and λ ∝ 1/Z².", ar: "بور للأنظمة وحيدة الإلكترون فقط (H, He⁺, Li²⁺): الطاقة × Z² والطول الموجي ÷ Z²." },
    { en: "de Broglie λ = h/(mv) (mass in kg!). Heisenberg: cannot know exact position AND momentum simultaneously.", ar: "دي برولي الكتلة لازم kg! هايزنبرج يستحيل معرفة المكان والسرعة/الزخم بدقة معاً." },
    { en: "Quantum numbers: l ≤ n − 1 (non-negative!); |mₗ| ≤ l; mₛ = ±1/2. Orbitals in shell = n²; max e⁻ = 2n²; orbitals in subshell = 2l + 1.", ar: "l لازم من 0 لـ n−1 (مستحيل سالب أو يساوي n!)؛ عدد أوربيتالات المستوى n² وإلكتروناته 2n²." },
    { en: "Exceptions: Cr = [Ar]4s¹3d⁵ (6 unpaired); Cu = [Ar]4s¹3d¹⁰ (1 unpaired, filled 3d). Ionizing transition metals removes ns BEFORE (n−1)d!", ar: "استثناءات: Cr (4s¹3d⁵) وCu (4s¹3d¹⁰). وعند تأين الانتقالية بنشيل 4s قبل 3d!" }
  ],

  comparisons: [
    { pair: "Emission vs. Absorption", first: "Emission: higher n → lower n (electron loses energy, ΔE < 0, photon released)", second: "Absorption: lower n → higher n (electron gains energy, ΔE > 0, photon absorbed)" },
    { pair: "n vs. l vs. mₗ", first: "n = energy & SIZE | l = orbital SHAPE (0=s, 1=p, 2=d, 3=f)", second: "mₗ = spatial ORIENTATION | mₛ = electron spin (±1/2)" },
    { pair: "Paramagnetic vs. Diamagnetic", first: "Paramagnetic: ≥ 1 unpaired e⁻ (O, N, Fe, Mn, Cr, Cu) — attracted by magnet", second: "Diamagnetic: 0 unpaired e⁻ (He, Ne, Zn, Mg, S²⁻) — weakly repelled" },
    { pair: "Neutral Fe vs. Fe³⁺", first: "Fe (26 e⁻): [Ar] 4s² 3d⁶ → 4 unpaired e⁻", second: "Fe³⁺ (23 e⁻): [Ar] 3d⁵ (loses 4s² + one 3d) → 5 unpaired e⁻" }
  ],

  formulas: [
    {
      eq: "c = λν    |    E = hν = hc / λ",
      nameEn: "Wave Speed & Photon Energy",
      nameAr: "سرعة الموجة وطاقة الفوتون",
      source: "Lectures Slides 94 & 100",
      symbols: [
        { sym: "c", meaning: "Speed of light = 2.998 × 10⁸", unit: "m/s" },
        { sym: "h", meaning: "Planck's constant = 6.626 × 10⁻³⁴", unit: "J·s" },
        { sym: "λ", meaning: "Wavelength (MUST convert nm → m!)", unit: "m" },
        { sym: "ν", meaning: "Frequency", unit: "s⁻¹ (Hz)" }
      ],
      noteAr: "ثابت مفيد للسرعة: hc = 1.986 × 10⁻²⁵ J·m."
    },
    {
      eq: "ΔE = K Z² (1/n_i² − 1/n_f²)",
      nameEn: "Bohr Transition Energy",
      nameAr: "طاقة الانتقال الإلكتروني في نموذج بور",
      source: "Lectures Slide 117 | Zumdahl §7.4",
      symbols: [
        { sym: "K", meaning: "Bohr constant = 2.18 × 10⁻¹⁸", unit: "J" },
        { sym: "Z", meaning: "Atomic number (1 for H, 2 for He⁺, 3 for Li²⁺)", unit: "integer" },
        { sym: "n_i, n_f", meaning: "Initial and final principal levels", unit: "integer" }
      ],
      noteAr: "للتأين من المستوى n للانهاية: IE = KZ²/n². وللطول الموجي: λ = hc / |ΔE|."
    },
    {
      eq: "1 / λ = R (1/n₁² − 1/n₂²)   (n₂ > n₁)",
      nameEn: "Rydberg Equation (Hydrogen)",
      nameAr: "معادلة ريدبرج لطيف الهيدروجين",
      source: "Lectures Slide 111",
      symbols: [
        { sym: "R", meaning: "Rydberg constant = 1.097 × 10⁷", unit: "m⁻¹" },
        { sym: "n₁, n₂", meaning: "Lower and upper principal quantum numbers", unit: "integer" }
      ],
      noteAr: "إياك تنسى تقلب الناتج (1 ÷ الناتج) عشان تجيب λ مش 1/λ!"
    },
    {
      eq: "λ = h / (m v)    |    Δx · (m Δv) ≥ h / (4π)",
      nameEn: "de Broglie Wavelength & Heisenberg Principle",
      nameAr: "طول موجة دي برولي ومبدأ هايزنبرج",
      source: "Lectures Slides 126–131",
      symbols: [
        { sym: "m", meaning: "Particle mass (mₑ = 9.109×10⁻³¹, mₚ = 1.673×10⁻²⁷)", unit: "kg (MUST!)" },
        { sym: "v", meaning: "Particle speed", unit: "m/s" }
      ],
      noteAr: "الكتلة دايماً بالكيلوجرام kg، والسرعة بالمتر/ثانية m/s!"
    }
  ],

  problems: [
    {
      typeEn: "Frequency & Photon Energy from Wavelength (nm)",
      typeAr: "حساب التردد وطاقة الفوتون من الطول الموجي بالنانومتر",
      source: "Final Revision F4 Q27",
      howToSpotAr: "لما يديك طول موجي بالنانومتر (nm) ويطلب frequency (ν) أو photon energy (E).",
      howToSpotEn: "Given wavelength in nm; asked for frequency (Hz/s⁻¹) and/or single-photon energy (J).",
      questionEn: "Blue light has a wavelength of 450 nm. Calculate its frequency (ν) and the energy (E) of one photon.",
      steps: [
        "Step 1 (Convert to SI metres!): λ = 450 nm × (10⁻⁹ m / 1 nm) = 4.50 × 10⁻⁷ m.",
        "Step 2 (Frequency): ν = c / λ = (2.998 × 10⁸ m/s) / (4.50 × 10⁻⁷ m) = 6.66 × 10¹⁴ s⁻¹.",
        "Step 3 (Energy): E = hν = (6.626 × 10⁻³⁴ J·s)(6.662 × 10¹⁴ s⁻¹) = 4.41 × 10⁻¹⁹ J."
      ],
      finalAnswer: "ν = 6.66 × 10¹⁴ s⁻¹  |  E = 4.41 × 10⁻¹⁹ J"
    },
    {
      typeEn: "Bohr Transition Energy & Emitted Wavelength",
      typeAr: "حساب طاقة وطول موجة انتقال إلكتروني في ذرة الهيدروجين",
      source: "Lectures Slide 118 | Zumdahl Ch.7 Q23 & Q26",
      howToSpotAr: "لما يديك انتقال من مستوى n_i إلى n_f في الهيدروجين ويطلب ΔE ونوع العملية وλ.",
      howToSpotEn: "Given an electron transition n_i → n_f in hydrogen (or He⁺/Li²⁺).",
      questionEn: "Calculate ΔE and the wavelength (in nm) of light emitted when a hydrogen electron falls from n = 4 to n = 2.",
      steps: [
        "Step 1 (ΔE): ΔE = 2.18 × 10⁻¹⁸ (1/4² − 1/2²) = 2.18 × 10⁻¹⁸ (1/16 − 1/4) = 2.18 × 10⁻¹⁸ (−3/16) = −4.09 × 10⁻¹⁹ J.",
        "Step 2 (Sign check): Negative ΔE confirms EMISSION (falling from n = 4 to n = 2).",
        "Step 3 (Wavelength): λ = hc / |ΔE| = (6.626×10⁻³⁴ × 2.998×10⁸) / (4.087×10⁻¹⁹) = 4.86 × 10⁻⁷ m = 486 nm (blue-green Balmer line)."
      ],
      finalAnswer: "ΔE = −4.09 × 10⁻¹⁹ J (emission)  |  λ = 486 nm"
    },
    {
      typeEn: "de Broglie Wavelength of a Moving Particle",
      typeAr: "حساب طول موجة دي برولي لجسيم متحرك",
      source: "Lectures Slide 128 Q1",
      howToSpotAr: "لما يديك كتلة وسرعة إلكترون أو بروتون أو ذرة ويطلب de Broglie wavelength.",
      howToSpotEn: "Given particle mass and velocity; asked for de Broglie wavelength.",
      questionEn: "Calculate the de Broglie wavelength (in nm) of a proton (m = 1.673 × 10⁻²⁷ kg) moving at 2.90 × 10⁸ m/s.",
      steps: [
        "Step 1 (Check SI units): m = 1.673 × 10⁻²⁷ kg ✓, v = 2.90 × 10⁸ m/s ✓.",
        "Step 2 (Compute λ in metres): λ = h / (mv) = (6.626 × 10⁻³⁴) / [(1.673 × 10⁻²⁷)(2.90 × 10⁸)] = 1.366 × 10⁻¹⁵ m.",
        "Step 3 (Convert m → nm): 1.366 × 10⁻¹⁵ m × 10⁹ nm/m = 1.37 × 10⁻⁶ nm."
      ],
      finalAnswer: "1.37 × 10⁻⁶ nm"
    }
  ],

  mistakes: [
    {
      wrong: "Forgetting to convert nm → m in c = λν or E = hc/λ, OR forgetting to convert g → kg in λ = h/(mv).",
      right: "Always use SI base units: λ in m (×10⁻⁹ from nm), m in kg (×10⁻³ from g), v in m/s.",
      arTip: "أشهر غلطة هنا إنك تدخل nm أو g في القانون زي ما هما؛ حوّل الطول لـ m والكتلة لـ kg الأول عشان تستخدم SI units.",
      source: "Zumdahl Ch.7 Q10 & Q28"
    },
    {
      wrong: "Writing Cr as [Ar]4s²3d⁴ or Cu as [Ar]4s²3d⁹, or removing 3d electrons before 4s when forming Fe²⁺/Fe³⁺.",
      right: "Cr = [Ar]4s¹3d⁵, Cu = [Ar]4s¹3d¹⁰; transition metal cations ALWAYS lose 4s BEFORE 3d (Fe³⁺ = [Ar]3d⁵)!",
      arTip: "خد بالك إن Cr وCu استثناءين في electron configuration، ولما يعملوا cations الإلكترونات بتطلع من 4s قبل 3d.",
      source: "Zumdahl Ch.7 Q88–90 & Q168"
    },
    {
      wrong: "Allowing l = n (e.g., 1p or n=3, l=3) or negative l values (e.g., l = −5).",
      right: "l MUST satisfy 0 ≤ l ≤ n − 1 (never negative and never equal to n!).",
      arTip: "قبل ما تختار orbital، راجع الشروط: l ≥ 0، وl < n، و|mₗ| ≤ l، وmₛ = ±½؛ لو شرط وقع يبقى الاختيار مستحيل.",
      source: "Zumdahl Ch.7 Q42, Q49, Q54, Q56"
    },
    {
      wrong: "Confusing number of orbitals (2l+1 or n²) with maximum number of electrons (2(2l+1) or 2n²).",
      right: "Shell n: n² ORBITALS and 2n² ELECTRONS. Subshell l: (2l+1) ORBITALS and 2(2l+1) ELECTRONS.",
      arTip: "اقرأ المطلوب: عدد orbitals ولا عدد electrons؟ عدد الإلكترونات ضعف عدد الـ orbitals، فماتنساش تضرب في 2.",
      source: "Zumdahl Ch.7 Q40, Q48, Q50, Q55"
    }
  ],

  quiz: [
    {
      id: "ch3-q1",
      topicId: "ch3-emr",
      source: "Zumdahl Ch.7 Q6",
      questionEn: "An atomic mercury line has wavelength 254 nm. What is its frequency? (c = 2.998 × 10⁸ m/s)",
      options: ["8.47 × 10⁻¹⁶ s⁻¹", "1.18 × 10¹⁵ s⁻¹", "7.82 × 10⁻¹⁹ s⁻¹", "76.1 s⁻¹"],
      correctIndex: 1,
      whyRightEn: "ν = c / λ = (2.998 × 10⁸ m/s) / (254 × 10⁻⁹ m) = 1.18 × 10¹⁵ s⁻¹.",
      whyRightAr: "ν = c/λ = (2.998 × 10⁸) ÷ (254 × 10⁻⁹) = 1.18 × 10¹⁵ s⁻¹.",
      whyWrong: [
        "Inverted formula (λ / c instead of c / λ). (عكس القانون)",
        null,
        "That is the photon energy E in joules, not frequency! (دي الطاقة بالجول مش التردد)",
        "Multiplied c × λ instead of dividing! (ضرب بدل ما يقسم)"
      ]
    },
    {
      id: "ch3-q2",
      topicId: "ch3-bohr",
      source: "Zumdahl Ch.7 Q22",
      questionEn: "Which hydrogen emission transition emits light with the LONGEST wavelength?",
      options: ["n = 4 → n = 3", "n = 4 → n = 2", "n = 3 → n = 2", "n = 2 → n = 1"],
      correctIndex: 0,
      whyRightEn: "Longest wavelength = SMALLEST energy gap |ΔE|. Because Bohr levels get closer as n increases, n = 4 → 3 has the smallest gap.",
      whyRightAr: "أطول طول موجي = أصغر فرق طاقة |ΔE|، وهو الانتقال n = 4 → n = 3.",
      whyWrong: [
        null,
        "Larger gap than 4 → 3 (visible Balmer). (فرق طاقة أكبر)",
        "Larger gap than 4 → 3 (~3× larger). (فرق طاقة أكبر)",
        "Huge UV Lyman jump → very short wavelength! (أقصر طول موجي هنا)"
      ]
    },
    {
      id: "ch3-q3",
      topicId: "ch3-waves",
      source: "Zumdahl Ch.7 Q14 & Q35",
      questionEn: "Which observation proves electrons have wave properties, and what pair of quantities cannot be known simultaneously by Heisenberg's principle?",
      options: [
        "Photoelectric effect; charge and mass",
        "Diffraction; position and momentum",
        "Alpha scattering; energy and spin",
        "Line spectra; mass and velocity"
      ],
      correctIndex: 1,
      whyRightEn: "Crystal diffraction directly proves electron wave behavior, and Heisenberg's principle limits simultaneous exact knowledge of position (x) and momentum (p = mv).",
      whyRightAr: "الحيود (Diffraction) بيثبت موجية الإلكترون، ومبدأ هايزنبرج يمنع معرفة المكان والزخم بدقة في نفس اللحظة.",
      whyWrong: [
        "Photoelectric effect proves photon (particle) nature of light; charge and mass ARE known precisely. (الاتنين غلط)",
        null,
        "Alpha scattering proved the nucleus. (رذرفورد)",
        "Line spectra prove quantized atomic energies; mass is precisely known. (غلط)"
      ]
    },
    {
      id: "ch3-q4",
      topicId: "ch3-quantum",
      source: "Zumdahl Ch.7 Q49 & Q56",
      questionEn: "How many electrons in an atom can have the quantum numbers n = 3, l = 3, mₗ = 1?",
      options: ["0", "2", "6", "14"],
      correctIndex: 0,
      whyRightEn: "When n = 3, l can ONLY be 0, 1, or 2 (l ≤ n − 1). Thus l = 3 (3f) is impossible → 0 electrons!",
      whyRightAr: "عند n = 3 أقصى قيمة لـ l هي 2 (l < n)، فـ l = 3 مستحيلة ← 0 إلكترونات!",
      whyWrong: [
        null,
        "2 applies only to a VALID orbital — here l = n = 3 violates l ≤ n − 1! (فخ: نسي شرط l < n!)",
        "Invalid quantum number set → 0. (مستحيلة)",
        "14 is for a valid f subshell (starting at n = 4, NOT n = 3!). (f تبدأ من n = 4 مش 3)"
      ]
    },
    {
      id: "ch3-q5",
      topicId: "ch3-config",
      source: "Zumdahl Ch.7 Q88 & Q90",
      questionEn: "Which element has a ground-state configuration with 6 unpaired electrons, and which element has 10 electrons in 3d with 1 unpaired 4s electron?",
      options: ["Mn and Zn", "Cr and Cu", "Fe and Ni", "Cr and Zn"],
      correctIndex: 1,
      whyRightEn: "Cr = [Ar]4s¹3d⁵ has 1 + 5 = 6 unpaired electrons; Cu = [Ar]4s¹3d¹⁰ has 10 electrons in 3d and 1 unpaired electron in 4s!",
      whyRightAr: "الكروم Cr ([Ar]4s¹3d⁵) عنده 6 إلكترونات مفردة، والنحاس Cu ([Ar]4s¹3d¹⁰) عنده 10 في 3d وإلكترون مفرد في 4s!",
      whyWrong: [
        "Mn has 5 unpaired (4s²3d⁵) and Zn has 0 unpaired (4s²3d¹⁰). (Mn عنده 5 وZn صفر)",
        null,
        "Fe has 4 unpaired (3d⁶) and Ni has 2 unpaired (3d⁸). (غلط)",
        "Zn has 4s² (0 unpaired), not 1 unpaired 4s electron! (Zn عنده 0 مفردين)"
      ]
    },
    {
      id: "ch3-q6",
      topicId: "ch3-config",
      source: "Lectures Slide 198",
      questionEn: "What is the ground-state electron configuration and number of unpaired electrons for Fe³⁺ (Z = 26)?",
      options: [
        "[Ar] 4s² 3d³ — 3 unpaired",
        "[Ar] 3d⁵ — 5 unpaired",
        "[Ar] 4s¹ 3d⁴ — 5 unpaired",
        "[Ar] 3d⁶ — 4 unpaired"
      ],
      correctIndex: 1,
      whyRightEn: "Neutral Fe is [Ar]4s²3d⁶. Removing 3 electrons takes the two 4s electrons FIRST, then one 3d electron → [Ar]3d⁵ with 5 unpaired electrons!",
      whyRightAr: "الحديد المتعادل [Ar]4s²3d⁶؛ عند فقد 3 إلكترونات بنشيل الـ 4s² الأول ثم إلكترون من 3d ← [Ar]3d⁵ (5 إلكترونات مفردة)!",
      whyWrong: [
        "Removed from 3d before 4s — violates the ns-first ionization rule! (شال من 3d قبل 4s وده غلط!)",
        null,
        "Still leaves an electron in 4s; 4s empties completely before 3d! (4s لازم يفضى الأول)",
        "[Ar]3d⁶ is Fe²⁺ (lost only 2 electrons), not Fe³⁺! (ده Fe²⁺ مش Fe³⁺)"
      ]
    }
  ]
};


/* =========================================================
   CHAPTER 4: PERIODIC TRENDS, CHEMICAL BONDING, VSEPR & MOT
   ========================================================= */
window.CHEM_DATA.chapters.ch4 = {
  id: "ch4",
  number: 4,
  icon: "🔗",
  color: "#be123c",
  titleEn: "Chapter 4: Periodic Trends, Chemical Bonding, VSEPR & MOT",
  titleAr: "شابتر 4: الدورية، الروابط الكيميائية، لويس، VSEPR، التهجين وMOT",
  shortTitleEn: "Ch. 4: Bonding",
  shortTitleAr: "شابتر 4 (الروابط)",
  subtitleEn: "Periodic trends & IE exceptions, ionic/covalent bonding, Born-Haber & bond energies, Lewis/formal charge/resonance, VSEPR, hybridization & MO theory.",
  subtitleAr: "التدرج الدوري واستثناءات التأين، الروابط الأيونية والتساهمية، بورن-هابر وطاقة الرابطة، لويس والشحنة الشكلية والرنين، VSEPR والتهجين، ونظرية الأوربيتالات الجزيئية MOT.",

  objectivesAr: [
    "ترتيب العناصر والأيونات (وخاصة السلسلة متساوية الإلكترونات Isoelectronic) حسب نصف القطر وطاقة التأين والألفة والسالبية.",
    "حفظ وتفسير استثناءات طاقة التأين الأولى (Be > B، Mg > Al، N > O، P > S) والقفزة الضخمة في IE₂ لعناصر 1A (زي Na).",
    "التمييز بين أنواع الروابط بفرق السالبية (ΔEN)، وحساب طاقة الشبكة البلورية (U ∝ |Q₁Q₂|/d ودورة بورن-هابر) وΔH من طاقات الروابط.",
    "رسم تراكيب لويس، استثناءات الثمانية، حساب الشحنة الشكلية (Formal Charge)، والرنين ورتبة الرابطة المتوسطة.",
    "تحديد الهندسة الإلكترونية، الشكل الجزيئي، الزاوية، القطبية، والتهجين (sp إلى sp³d²) وعدد روابط σ وπ لأي جزيء.",
    "تطبيق نظرية الأوربيتالات الجزيئية (MOT) لجزيئات الدورة التانية وأيوناتها (B₂/C₂/N₂ مقابل O₂/F₂، وNO/CO/CN⁻) لمعرفة رتبة الرابطة والبارا/دايامغناطيسية."
  ],
  objectivesEn: [
    "Rank atoms and isoelectronic ions by radius, ionization energy, electron affinity, and electronegativity.",
    "Explain IE₁ anomalies (2A > 3A, 5A > 6A) and massive core-shell jumps (e.g., IE₂ of Na).",
    "Classify bonds by ΔEN, compare lattice energies, and solve Born-Haber and bond-enthalpy problems.",
    "Draw Lewis structures (including octet exceptions), assign formal charges, and evaluate resonance bond orders.",
    "Predict electron geometry, molecular shape, bond angles, molecular polarity, hybridization, and σ/π counts.",
    "Construct MO configurations for homonuclear and heteronuclear diatomics to find bond order, relative length/strength, and magnetism."
  ],

  lessons: [
    {
      id: "ch4-trends",
      titleEn: "4.1 Effective Nuclear Charge (Z_eff) & Periodic Trends + Exceptions",
      titleAr: "الشحنة النووية الفعالة والتدرج الدوري واستثناءات طاقة التأين",
      source: "Lectures Slides 205–226 | Zumdahl §7.12 & §8.4",
      arExplanation:
        "كل التدرج الدوري متلخّص في سهمين عكس بعض:<br/>" +
        "• <strong>من اليسار لليمين عبر الدورة (→):</strong> الشحنة النووية الفعالة <strong>Z_eff بتزيد</strong> ← بتشد الإلكترونات لجوه ← <strong>نصف القطر يقل</strong>، و<strong>طاقة التأين IE₁ تزيد</strong>، و<strong>السالبية EN تزيد</strong>.<br/>" +
        "• <strong>من فوق لتحت في المجموعة (↓):</strong> مستويات الطاقة بتزيد ← <strong>نصف القطر والصفة الفلزية يزيدوا</strong>، و<strong>IE₁ وEN يقلوا</strong>.<br/>" +
        "• <strong>الأيونات متساوية الإلكترونات (Isoelectronic Series — فخ مضمون!):</strong> مثلاً <span class='mono'>N³⁻, O²⁻, F⁻, Ne, Na⁺, Mg²⁺, Al³⁺</span> كلهم 10 إلكترونات! اللي عنده <strong>بروتونات أكتر (أكبر Z)</strong> يشد أقوى ← <strong>أصغر نصف قطر وأعلى طاقة تأين</strong> (<span class='mono'>Al³⁺ < Mg²⁺ < Na⁺ < Ne < F⁻ < O²⁻ < N³⁻</span>). ودايماً الكاتيون أصغر من ذرته (<span class='mono'>Fe³⁺ < Fe²⁺ < Fe</span>) والأنيون أكبر من ذرته (<span class='mono'>Cl⁻ > Cl</span>).<br/>" +
        "• <strong>استثناءات طاقة التأين الأولى IE₁ (لازم تتحفظ!):</strong><br/>" +
        "  1) <strong>2A > 3A (Be > B و Mg > Al):</strong> لأن عنصر 3A بيفقد إلكترون واحد من p الأعلى طاقة والأكثر حجباً بـ s² الممتلئ!<br/>" +
        "  2) <strong>5A > 6A (N > O و P > S):</strong> لأن عنصر 6A (p⁴) فيه أوربيتال واحد مزدوج [↑↓] فالتنافر بيسهّل نزع الإلكترون مقارنة بـ 5A (p³ نصف ممتلئ بدون ازدواج)!<br/>" +
        "• <strong>القفزة في التأين التاني IE₂:</strong> الصوديوم Na ([Ne]3s¹) عنده <strong>أضخم IE₂</strong> لأنه بيكسر غلاف النيون المكتمل. وافتكر: <strong>أي تأين (حتى للصوديوم!) عملية ماصة للحرارة (Endothermic)</strong>، و<strong>الألفة الثانية للأكسجين EA₂ ماصة للحرارة</strong> بسبب تنافر O⁻ مع e⁻!",
      definitions: [
        { term: "Ionization Energy (IE)", text: "Energy required (ALWAYS endothermic, > 0) to remove an electron from a gaseous atom/ion: X(g) → X⁺(g) + e⁻. Successive IEs always increase (IE₁ < IE₂ < IE₃)." },
        { term: "Electron Affinity (EA)", text: "Energy change when a gaseous atom gains an electron: X(g) + e⁻ → X⁻(g). Verified course value: EA(Cl) = −349 kJ/mol (NOT −439!)." },
        { term: "Pauling Electronegativity (EN)", text: "Ability of an atom in a molecule to attract shared electrons: F (4.0) > O (3.5) > N = Cl (3.0) > C = S (2.5) > H = P (2.1) > ... > Cs (0.7)." }
      ],
      table: {
        headers: ["Property", "Across Period (→)", "Down Group (↓)", "Key Exam Exceptions"],
        rows: [
          ["Atomic Radius", "Decreases (↓)", "Increases (↑)", "Smooth — NO N/O exception in radius!"],
          ["First Ionization Energy (IE₁)", "Increases (↑)", "Decreases (↓)", "Be > B, Mg > Al (2A>3A) & N > O, P > S (5A>6A)"],
          ["Electronegativity (EN)", "Increases (↑)", "Decreases (↓)", "F = 4.0 (highest), Cs = 0.7 (lowest), Noble gases N/A"],
          ["Isoelectronic Radius", "Shrinks as Z increases", "—", "O²⁻ > F⁻ > Ne > Na⁺ > Mg²⁺ > Al³⁺ (all 10 e⁻)"]
        ]
      }
    },
    {
      id: "ch4-bonds",
      titleEn: "4.2 Chemical Bonds, Lattice Energy, Born-Haber & Bond Energies",
      titleAr: "الروابط الأيونية والتساهمية، طاقة الشبكة، بورن-هابر، وطاقة الرابطة",
      source: "Lectures Slides 227–266 | Zumdahl §8.1–8.8",
      arExplanation:
        "• <strong>تصنيف الرابطة حسب فرق السالبية ΔEN (قاعدة الكورس):</strong><br/>" +
        "  – <strong>ΔEN = 0</strong> (زي Br−Br أو F₂): <strong>Nonpolar covalent</strong> (مشاركة متساوية).<br/>" +
        "  – <strong>0 < ΔEN < 2</strong> (زي HF = 1.9، HCl = 0.9، Si−O = 1.7): <strong>Polar covalent</strong> (الأعلى سالبية ياخد δ⁻ والأقل δ⁺).<br/>" +
        "  – <strong>ΔEN ≥ 2</strong> (زي NaCl = 2.1، LiF = 3.0، CsF = 3.3): <strong>Ionic</strong> (انتقال إلكترونات من فلز للافلز).<br/>" +
        "• <strong>طاقة الشبكة البلورية (Lattice Energy):</strong> بتتناسب مع <span class='mono'>|Q₁Q₂| / d</span>! يعني <strong>أولاً بص على الشحنات</strong> (شحنات +2/−2 زي MgO بتضرب الطاقة في <strong>4 أضعاف</strong> مقارنة بـ +1/−1 زي NaF!)، <strong>ثانياً بص على الحجم</strong> (الأيونات الأصغر = مسافة d أقصر = طاقة شبكة أكبر: BeO > MgO > CaO > BaO، وأصغر واحدة في ±1 هي CsI!).<br/>" +
        "• <strong>دورة بورن-هابر (Born-Haber Cycle):</strong> تطبيق لقانون هس: <span class='mono'>ΔH_f = ΔH_sub + ½BE(X₂) + IE + EA + U</span> (مع مراعاة ضرب BE وEA في 2 لو الصيغة MCl₂، ومراعاة إن كسر الرابطة دايماً <strong>موجب +</strong>!).<br/>" +
        "• <strong>حرارة التفاعل من طاقات الروابط:</strong> احفظها أغنية: <strong>ΔH = المكسور (المتفاعلات) − المتكوّن (النواتج)</strong> — عكس قانون ΔH_f!<br/>" +
        "• <strong>الشذوذ الأشهر في الهالوجينات:</strong> أقوى رابطة في جزيئات الهالوجين هي <strong>Cl₂ (243 kJ/mol)</strong> مش F₂ (154 kJ/mol) بسبب تنافر الأزواج الحرة على ذرتي الفلور الصغيرتين! أما في هاليدات الهيدروجين فـ <strong>HF (565) > HCl > HBr > HI</strong>.",
      definitions: [
        { term: "Lattice Energy (U)", text: "Energy change when separated gaseous ions pack together to form 1 mol of an ionic solid (exothermic/negative in Zumdahl's formation convention; |U| ∝ |Q₁Q₂| / d)." },
        { term: "Bond Enthalpy Reaction Rule", text: "ΔH° ≈ Σ BE(bonds broken in reactants) − Σ BE(bonds formed in products). Breaking bonds is ALWAYS endothermic (+); forming bonds is ALWAYS exothermic (−)." },
        { term: "Bond Multiplicity vs. Length & Energy", text: "Single (C−C) → Double (C=C) → Triple (C≡C): shared electrons INCREASE, bond energy INCREASES, and bond length DECREASES." }
      ],
      warning: {
        en: "Course Errata Alert (Lectures Slide 261): ½ ΔH_d for ½Cl₂(g) → Cl(g) is POSITIVE (+121.1 or +122 kJ/mol), NEVER negative — breaking a bond always absorbs energy!",
        ar: "تنبيه غلطة طباعة في سلايد 261: كسر ½Cl₂ دايماً موجب (+122 kJ/mol) مش سالب!"
      }
    },
    {
      id: "ch4-lewis",
      titleEn: "4.3 Lewis Structures, Octet Exceptions, Formal Charge & Resonance",
      titleAr: "تراكيب لويس، استثناءات الثمانية، الشحنة الشكلية، والرنين",
      source: "Lectures Slides 267–296 | Zumdahl §8.10–8.12",
      arExplanation:
        "عشان ترسم أي تركيب لويس صح من غير تخمين:<br/>" +
        "1) احسب إجمالي إلكترونات التكافؤ (<strong>زود</strong> للأنيون السالب، <strong>اطرح</strong> للكاتيون الموجب!).<br/>" +
        "2) حط الذرة الأقل سالبية في النص (ماعدا H دايماً طرفي)، وصل روابط أحادية، كمّل ثمانية الطرفيات، والباقي حطه أزواج حرة على المركزية (أو اعمل روابط ثنائية/ثلاثية لو المركزية ناقصة).<br/>" +
        "• <strong>استثناءات قاعدة الثمانية الـ 3:</strong><br/>" +
        "  1) <strong>أقل من 8 (Incomplete octet):</strong> Be (4 e⁻ زي BeCl₂)، B وAl (6 e⁻ زي BF₃, BH₃, H₃BO₃, AlBr₃).<br/>" +
        "  2) <strong>عدد فردي (Odd electrons):</strong> زي NO (11 e⁻) وNO₂ (17 e⁻) وClO₂ (19 e⁻).<br/>" +
        "  3) <strong>أكتر من 8 (Expanded octet):</strong> مسموح فقط لعناصر <strong>الدورة 3 فما فوق</strong> (PCl₅, SF₄, SF₆, XeF₂, XeF₄, I₃⁻, ICl₂⁻). <strong>عناصر الدورة التانية (C, N, O, F) مستحيل تتعدى 8 أبداً!</strong><br/>" +
        "• <strong>الشحنة الشكلية (Formal Charge):</strong> <span class='mono'>FC = V − (L + B)</span> حيث V = إلكترونات التكافؤ، L = الإلكترونات الحرة (النقط)، B = عدد خطوط الروابط! التركيب الأفضل هو اللي شحناته أقرب للصفر، ولو فيه شحنة سالبة تبقى على <strong>الأعلى سالبية</strong> (زي [N≡C−O]⁻ الأفضل لـ NCO⁻ عشان −1 على O!).<br/>" +
        "• <strong>الرنين (Resonance):</strong> لما تقدر ترسم الرابطة الثنائية في أكتر من مكان متكافئ (O₃ صورتين BO=1.5؛ NO₂⁻ صورتين BO=1.5؛ NO₃⁻ وCO₃²⁻ تلات صور BO=1.33؛ البنزين BO=1.5) — كل الروابط في الحقيقة <strong>متساوية تماماً في الطول</strong>، والرتبة الأقل = رابطة <strong>أطول</strong> (مثلاً N−O أطول في NO₃⁻ من NO₂⁻!).",
      definitions: [
        { term: "Formal Charge Formula", text: "FC = (Valence e⁻) − (Nonbonding e⁻) − ½(Bonding e⁻) = V − (L + number of bonds). Sum of all FCs MUST equal the overall charge of the molecule/ion." },
        { term: "Resonance & Delocalization", text: "When multiple equivalent Lewis structures exist, the true structure is a single resonance hybrid with delocalized π electrons and identical intermediate bond lengths." }
      ]
    },
    {
      id: "ch4-vsepr",
      titleEn: "4.4 VSEPR Geometry, Polarity, Hybridization & σ/π Bonds",
      titleAr: "نظرية VSEPR، القطبية، التهجين (Hybridization)، وروابط سيجما وباي",
      source: "Lectures Slides 297–365 | Zumdahl §8.13 & §9.1",
      arExplanation:
        "المفتاح السحري لـ VSEPR والتهجين معاً هو رقم واحد بس: <strong>عدد المجالات الإلكترونية (Steric Number = الذرات المرتبطة بالمركزية + الأزواج الحرة على المركزية)</strong> — وخلي بالك الرابطة الثنائية أو الثلاثية بتتحسب <strong>مجال واحد فقط!</strong><br/>" +
        "• <strong>فرّق دايماً بين:</strong> <strong>الهندسة الإلكترونية (Electron Geometry)</strong> اللي بتعدّ الروابط + الأزواج الحرة، وبين <strong>الشكل الجزيئي (Molecular Shape)</strong> اللي بيبص على الذرات بس! مثلاً NH₃ (AX₃E) هندسته الإلكترونية Tetrahedral لكن شكله الجزيئي <strong>Trigonal pyramidal (~107°)</strong>؛ وH₂O (AX₂E₂) شكله <strong>Bent (~104.5°)</strong> لأن تنافر <strong>LP–LP > LP–BP > BP–BP</strong> بيضغط الزاوية!<br/>" +
        "• <strong>متى يكون الجزيء غير قطبي (Nonpolar، عزم = 0)؟</strong> لو الذرات الطرفية متماثلة والشكل متماثل تماماً فالعزوم بتلغي بعضها: كل أشكال <strong>AX₂, AX₃, AX₄, AX₅, AX₆</strong> (بدون أزواج حرة) + استثنائين مهمين جداً رغم وجود أزواج حرة: <strong>AX₂E₃ (خطي زي XeF₂, I₃⁻)</strong> و<strong>AX₄E₂ (مربع مستوي زي XeF₄, ICl₄⁻)</strong>! أما Bent, Pyramidal, See-saw (SF₄), T-shaped (ClF₃), Square pyramidal (IF₅) فكلهم <strong>قطبيين (Polar)</strong>.<br/>" +
        "• <strong>التهجين في ثانية:</strong> 2 مجالات = <strong>sp</strong> | 3 = <strong>sp²</strong> | 4 = <strong>sp³</strong> | 5 = <strong>dsp³ (sp³d)</strong> | 6 = <strong>d²sp³ (sp³d²)</strong>.<br/>" +
        "• <strong>روابط σ و π:</strong> الرابطة الأحادية = 1σ | الثنائية = 1σ + 1π | الثلاثية = 1σ + 2π. رابطة σ تداخل بالرأس (على المحور)، ورابطة π تداخل جانبي لأوربيتالات p غير مهجنة!",
      definitions: [
        { term: "VSEPR Repulsion Order", text: "Lone pair–Lone pair (LP–LP) > Lone pair–Bonding pair (LP–BP) > Bonding pair–Bonding pair (BP–BP), compressing bond angles (CH₄ 109.5° > NH₃ 107° > H₂O 104.5°)." },
        { term: "Sigma (σ) vs. Pi (π) Bonds", text: "σ bonds arise from head-on overlap along the internuclear axis (using hybrid or s/p orbitals); π bonds arise from sidewise overlap of parallel UNHYBRIDIZED p orbitals." }
      ],
      table: {
        headers: ["Domains", "Hybrid", "Formula", "Molecular Shape", "Angles", "Examples & Polarity"],
        rows: [
          ["2", "sp", "AX₂", "Linear", "180°", "CO₂, BeCl₂ (NP); HCN (P)"],
          ["3", "sp²", "AX₃ / AX₂E", "Trigonal planar / Bent", "120° / <120°", "BF₃, NO₃⁻ (NP) / SO₂, O₃ (P)"],
          ["4", "sp³", "AX₄ / AX₃E / AX₂E₂", "Tetrahedral / Pyramidal / Bent", "109.5° / ~107° / ~104.5°", "CH₄ (NP) / NH₃, SO₃²⁻ (P) / H₂O (P)"],
          ["5", "dsp³ (sp³d)", "AX₅ / AX₄E / AX₃E₂ / AX₂E₃", "Trig. bipyramidal / See-saw / T-shaped / Linear", "90°,120° / <90°,<120° / <90° / 180°", "PCl₅ (NP) / SF₄ (P) / ClF₃, XeOF₂ (P) / XeF₂, I₃⁻ (NP)"],
          ["6", "d²sp³ (sp³d²)", "AX₆ / AX₅E / AX₄E₂", "Octahedral / Square pyramidal / Square planar", "90° / <90° / 90°", "SF₆ (NP) / IF₅, XeF₅⁺ (P) / XeF₄, KrCl₄ (NP)"]
        ]
      }
    },
    {
      id: "ch4-mot",
      titleEn: "4.5 Molecular Orbital Theory (MOT), Bond Order & O₂ Paramagnetism",
      titleAr: "نظرية الأوربيتالات الجزيئية (MOT)، رتبة الرابطة، ومغناطيسية O₂",
      source: "Lectures Slides 366–395 | Zumdahl §9.2–9.4",
      arExplanation:
        "ليه احتجنا نظرية MOT رغم وجود لويس والتهجين؟ لأن لويس فشل يتنبأ إن <strong>الأكسجين O₂ بارامغناطيسي</strong> (عنده إلكترونين مفردين)! في MOT، دمج N أوربيتال ذري يدي بالظبط <strong>N أوربيتال جزيئي</strong>: نصهم ترابطي (<strong>Bonding: σ, π</strong> — أقل طاقة) ونصهم ضد ترابطي (<strong>Antibonding: σ*, π*</strong> — أعلى طاقة وكثافتهم خارج المنطقة بين النواتين).<br/>" +
        "• <strong>الفرق الذهبي في ترتيب المدارات (لازم تحفظه!):</strong><br/>" +
        "  – للجزيئات اللي عدد إلكتروناتها الكلي <strong>≤ 14 (B₂, C₂, N₂, CO, CN⁻, BN):</strong> مستوى <strong>π₂p أقل من σ₂p</strong>! عشان كده <strong>B₂ بارامغناطيسي (BO = 1)</strong> و<strong>C₂ دايامغناطيسي (BO = 2)</strong>!<br/>" +
        "  – للجزيئات اللي عدد إلكتروناتها الكلي <strong>> 14 (O₂, F₂, Ne₂, NO):</strong> مستوى <strong>σ₂p أقل من π₂p</strong>! عشان كده آخر إلكترونين في O₂ بيدخلوا فرادى في <strong>(π*₂p)²</strong> ← <strong>بارامغناطيسي وBO = 2</strong>!<br/>" +
        "• <strong>حيلة سريعة للامتحان (منحنى رتبة الرابطة حسب إجمالي الإلكترونات):</strong><br/>" +
        "  <span class='mono'>10 e⁻ (B₂): BO = 1</span> | <span class='mono'>12 e⁻ (C₂, BN): BO = 2</span> | <span class='mono'>14 e⁻ (N₂, CO, CN⁻, NO⁺, O₂²⁺): BO = 3 (القمة!)</span> | <span class='mono'>15 e⁻ (NO, O₂⁺): BO = 2.5</span> | <span class='mono'>16 e⁻ (O₂, NO⁻): BO = 2</span> | <span class='mono'>17 e⁻ (O₂⁻): BO = 1.5</span> | <span class='mono'>18 e⁻ (F₂, O₂²⁻): BO = 1</span> | <span class='mono'>20 e⁻ (Ne₂): BO = 0</span>.<br/>" +
        "• كل ما تشيل إلكترون من مدار <strong>ضد ترابطي (*)</strong> (زي O₂ → O₂⁺ أو F₂ → F₂⁺)، <strong>رتبة الرابطة بتزيد</strong> والرابطة بتقوى وتقصر! وكل ما تشيل من مدار <strong>ترابطي</strong> (زي N₂ → N₂⁺)، رتبة الرابطة بتقل!",
      definitions: [
        { term: "Bond Order (BO)", text: "BO = ½ (number of bonding e⁻ − number of antibonding e⁻). Higher BO = greater bond dissociation energy (stronger) and SHORTER bond length. BO = 0 (He₂, Be₂, Ne₂) means unstable / does not exist." },
        { term: "MO Ordering Switch", text: "Z ≤ 7 (B₂, C₂, N₂): σ₂s < σ*₂s < π₂p < σ₂p < π*₂p < σ*₂p.   Z ≥ 8 (O₂, F₂, Ne₂): σ₂s < σ*₂s < σ₂p < π₂p < π*₂p < σ*₂p." }
      ],
      table: {
        headers: ["Species", "Total e⁻ (Valence)", "Bond Order", "Unpaired e⁻", "Magnetism"],
        rows: [
          ["B₂", "10 (6)", "1.0", "2 (in π₂p)", "Paramagnetic"],
          ["C₂ / BN", "12 (8)", "2.0", "0 (π₂p⁴)", "Diamagnetic"],
          ["N₂ / CO / CN⁻ / NO⁺ / O₂²⁺", "14 (10)", "3.0 (Strongest!)", "0", "Diamagnetic"],
          ["NO / O₂⁺ / N₂⁺ / N₂⁻", "15 or 13", "2.5", "1", "Paramagnetic"],
          ["O₂ / NO⁻ / F₂²⁺", "16 (12)", "2.0", "2 (in π*₂p)", "Paramagnetic"],
          ["O₂⁻", "17 (13)", "1.5", "1 (in π*₂p)", "Paramagnetic"],
          ["F₂ / O₂²⁻", "18 (14)", "1.0", "0 (π*₂p⁴)", "Diamagnetic"],
          ["He₂ / Be₂ / Ne₂", "4 / 8 / 20", "0.0 (Unstable)", "0", "Does not exist"]
        ]
      }
    }
  ],

  quickSummary: [
    { en: "Trends (→): Z_eff ↑, IE₁ ↑, EN ↑, Radius ↓. Exceptions: IE₁(Be)>IE₁(B), IE₁(Mg)>IE₁(Al), IE₁(N)>IE₁(O), IE₁(P)>IE₁(S). Huge IE₂ jump for Na!", ar: "استثناءات IE₁: Mg > Al، Be > B، N > O، P > S. وقفزة ضخمة في IE₂ للصوديوم Na." },
    { en: "Isoelectronic ions: more protons (higher Z) = SMALLER radius and HIGHER IE (Al³⁺ < Mg²⁺ < Na⁺ < Ne < F⁻ < O²⁻).", ar: "الأيونات متساوية الإلكترونات: بروتونات أكتر = حجم أصغر وطاقة تأين أعلى." },
    { en: "ΔEN cutoffs: 0 = nonpolar; 0 < ΔEN < 2 = polar covalent; ΔEN ≥ 2 = ionic. Lattice energy |U| ∝ |Q₁Q₂|/d (charges 2+/2− give ~4× effect!).", ar: "طاقة الشبكة البلورية تعتمد على حاصل ضرب الشحنات أولاً (MgO ≈ 5× NaCl) ثم صغر الحجم." },
    { en: "Bond energy ΔH = ΣBE(Broken) − ΣBE(Formed). Halogen anomaly: Cl₂ > Br₂ > F₂ > I₂; Hydrogen halides: HF > HCl > HBr > HI.", ar: "ΔH = المكسور − المتكون. وفي الهالوجينات Cl₂ أقوى من F₂!" },
    { en: "Formal Charge = V − (L + bonds). Preferred Lewis minimizes |FC| and puts negative FC on the most electronegative atom.", ar: "الشحنة الشكلية = التكافؤ − (الإلكترونات الحرة + عدد الروابط)؛ والسالبة على الأعلى سالبية." },
    { en: "Steric Number (bonded atoms + LPs) gives Hybridization: 2 sp, 3 sp², 4 sp³, 5 dsp³, 6 d²sp³. Nonpolar symmetric shapes include AX₂E₃ (XeF₂, I₃⁻) & AX₄E₂ (XeF₄)!", ar: "2=sp، 3=sp²، 4=sp³، 5=dsp³، 6=d²sp³. وخد بالك XeF₂ وXeF₄ غير قطبيين رغم الأزواج الحرة!" },
    { en: "MOT: B₂ (BO 1, para), C₂ (BO 2, dia), N₂/CO/CN⁻ (BO 3, dia), NO/O₂⁺ (BO 2.5, para), O₂ (BO 2, para), F₂ (BO 1, dia). Removing antibonding e⁻ strengthens bond!", ar: "O₂ وB₂ وNO بارامغناطيسيين؛ C₂ وN₂ وCO وCN⁻ وF₂ دايامغناطيسيين. إزالة إلكترون ضد ترابطي تقوّي الرابطة!" }
  ],

  comparisons: [
    { pair: "Electron Geometry vs. Molecular Shape", first: "Electron Geometry counts ALL domains (bonds + lone pairs): NH₃ & H₂O = tetrahedral", second: "Molecular Shape counts ONLY bonded atoms: NH₃ = trigonal pyramidal, H₂O = bent" },
    { pair: "Single vs. Double vs. Triple Bond", first: "Single = 1σ (longest, weakest) | Double = 1σ + 1π", second: "Triple = 1σ + 2π (shortest, strongest)" },
    { pair: "Bonding vs. Antibonding MO", first: "Bonding (σ, π): lower energy, e⁻ density BETWEEN nuclei, stabilizes bond", second: "Antibonding (σ*, π*): higher energy, node between nuclei, weakens bond" },
    { pair: "N₂ → N₂⁺ vs. O₂ → O₂⁺", first: "N₂ → N₂⁺ removes BONDING σ₂p e⁻ → BO drops 3 → 2.5 (weaker, longer)", second: "O₂ → O₂⁺ removes ANTIBONDING π*₂p e⁻ → BO rises 2 → 2.5 (stronger, shorter)" }
  ],

  formulas: [
    {
      eq: "U ∝ (Q₁ · Q₂) / d",
      nameEn: "Coulomb Lattice Energy Relation",
      nameAr: "علاقة طاقة الشبكة البلورية",
      source: "Lectures Slide 263 | Zumdahl §8.5",
      symbols: [
        { sym: "Q₁, Q₂", meaning: "Cation and anion charges", unit: "elementary charge" },
        { sym: "d", meaning: "Distance between ion centers (r₊ + r₋)", unit: "pm or Å" }
      ],
      noteAr: "زيادة الشحنات من ±1 إلى ±2 تضاعف طاقة الشبكة 4 أضعاف (مش ضعفين!)."
    },
    {
      eq: "ΔH°_rxn = Σ BE(broken) − Σ BE(formed)",
      nameEn: "Reaction Enthalpy from Bond Energies",
      nameAr: "حساب حرارة التفاعل من طاقات الروابط",
      source: "Zumdahl §8.8",
      symbols: [
        { sym: "BE(broken)", meaning: "Sum of bond energies in reactants (always +)", unit: "kJ/mol" },
        { sym: "BE(formed)", meaning: "Sum of bond energies in products", unit: "kJ/mol" }
      ],
      noteAr: "المتفاعلات ناقص النواتج (المكسور − المتكوّن) — عكس قانون حرارة التكوين!"
    },
    {
      eq: "FC = V − L − B",
      nameEn: "Formal Charge Formula",
      nameAr: "قانون الشحنة الشكلية",
      source: "Lectures Slide 285 | Zumdahl §8.12",
      symbols: [
        { sym: "V", meaning: "Valence electrons of free neutral atom", unit: "e⁻" },
        { sym: "L", meaning: "Nonbonding (lone-pair) electrons on atom", unit: "e⁻" },
        { sym: "B", meaning: "Number of covalent bond lines (= ½ bonding e⁻)", unit: "bonds" }
      ],
      noteAr: "مجموع الشحنات الشكلية لكل الذرات لازم يساوي شحنة الجزيء أو الأيون."
    },
    {
      eq: "BO = ½ (N_bonding − N_antibonding)",
      nameEn: "MO Bond Order Formula",
      nameAr: "قانون رتبة الرابطة في MOT",
      source: "Lectures Slide 373 | Zumdahl §9.2",
      symbols: [
        { sym: "N_bonding", meaning: "Electrons in bonding MOs (σ, π)", unit: "e⁻" },
        { sym: "N_antibonding", meaning: "Electrons in antibonding MOs (σ*, π*)", unit: "e⁻" }
      ],
      noteAr: "رتبة أعلى = رابطة أقوى وأقصر؛ BO = 0 يعني الجزيء لا يوجد."
    }
  ],

  problems: [
    {
      typeEn: "Born-Haber Cycle Lattice Energy Calculation",
      typeAr: "حساب طاقة الشبكة البلورية بدورة بورن-هابر",
      source: "Lectures Slide 261 | Zumdahl Ch.8 Q34 & Q161",
      howToSpotAr: "لما يديك ΔH_sub وBE(X₂) وIE وEA وΔH_f ويطلب lattice energy.",
      howToSpotEn: "Given sublimation, bond dissociation, IE, EA, and ΔH_f; asked for lattice energy U.",
      questionEn: "Calculate the lattice energy (formation convention) of NaCl(s) given: ΔH_sub(Na) = +108, ½BE(Cl₂) = +122, IE₁(Na) = +496, EA(Cl) = −349, ΔH_f(NaCl) = −411 (all in kJ/mol).",
      steps: [
        "Step 1 (Hess's Law sum): ΔH_f(NaCl) = ΔH_sub + ½BE(Cl₂) + IE₁ + EA + U.",
        "Step 2 (Sum known steps): +108 + 122 + 496 − 349 = +377 kJ/mol.",
        "Step 3 (Solve for U): −411 = +377 + U ⇒ U = −411 − 377 = −788 kJ/mol (magnitude = 788 kJ/mol)."
      ],
      finalAnswer: "U = −788 kJ/mol (exothermic formation; +788 kJ/mol to separate)"
    },
    {
      typeEn: "Estimating ΔH° from Average Bond Energies",
      typeAr: "حساب ΔH° للتفاعل باستخدام جدول طاقات الروابط",
      source: "Zumdahl Ch.8 Q164",
      howToSpotAr: "لما يديك معادلة وجدول Bond Energies (kJ/mol) ويطلب ΔH للتفاعل.",
      howToSpotEn: "Given a reaction and a table of bond energies; draw Lewis structures first to count every single/double/triple bond!",
      questionEn: "Calculate ΔH° for HCN(g) + 2 H₂(g) → CH₃NH₂(g) using: H−H 432, C−H 413, C−N 305, C≡N 891, N−H 391 (kJ/mol).",
      steps: [
        "Step 1 (Draw structures): H−C≡N + 2 H−H → H₃C−NH₂.",
        "Step 2 (Bonds broken): 1(C−H) + 1(C≡N) + 2(H−H) = 413 + 891 + 2(432) = 2168 kJ.",
        "Step 3 (Bonds formed): 3(C−H) + 1(C−N) + 2(N−H) = 3(413) + 305 + 2(391) = 2326 kJ.",
        "Step 4 (Subtract Broken − Formed): ΔH° = 2168 − 2326 = −158 kJ."
      ],
      finalAnswer: "ΔH° = −158 kJ"
    },
    {
      typeEn: "Complete VSEPR, Polarity & Hybridization Analysis",
      typeAr: "تحديد الشكل الهندسي والقطبية والتهجين لأي جزيء أو أيون",
      source: "Zumdahl Ch.8 Q116 & Ch.9 Q23",
      howToSpotAr: "أكتر سؤال متكرر في شابتر 4: يديك صيغة (زي ClF₃, SF₄, XeF₄, I₃⁻) ويطلب الشكل أو التهجين أو القطبية.",
      howToSpotEn: "Always count total valence e⁻ → find lone pairs on central atom → count domains → assign hybridization & shape.",
      questionEn: "Determine the lone pairs on central Cl, electron geometry, molecular shape, hybridization, and polarity of ClF₃.",
      steps: [
        "Step 1 (Valence e⁻): 7(Cl) + 3(7)(F) = 28 e⁻.",
        "Step 2 (Assign e⁻): 3 Cl−F single bonds (6 e⁻) + 3 F octets (18 e⁻) = 24 e⁻ → remaining 4 e⁻ = 2 lone pairs on Cl.",
        "Step 3 (Steric number): 3 bonded atoms + 2 lone pairs = 5 domains (AX₃E₂) → trigonal bipyramidal electron geometry & dsp³ (sp³d) hybridization.",
        "Step 4 (Shape & Polarity): Both lone pairs sit equatorially → T-shaped molecular geometry, asymmetric → POLAR."
      ],
      finalAnswer: "2 LPs | Trigonal bipyramidal e⁻ | T-shaped | dsp³ (sp³d) | Polar"
    }
  ],

  mistakes: [
    {
      wrong: "Saying IE₁(Al) > IE₁(Mg) or IE₁(O) > IE₁(N) by blindly following the left-to-right trend.",
      right: "Always remember the two dips: Mg > Al (Be > B) and N > O (P > S)!",
      arTip: "في ionization energy افتكر الاستثناءين: Mg أعلى من Al، وN أعلى من O؛ ماتمشيش على الاتجاه العام من غير ما تراجعهم.",
      source: "Zumdahl Ch.7 Q100, Q111, Q170"
    },
    {
      wrong: "Calling NH₃ 'tetrahedral' or I₃⁻ 'sp hybridized' by confusing electron geometry with molecular shape.",
      right: "NH₃ has tetrahedral ELECTRON geometry but TRIGONAL PYRAMIDAL shape; I₃⁻ is LINEAR in shape but has 5 domains (dsp³ hybridized)!",
      arTip: "في electron geometry والـ hybridization عدّ كل electron domains، ومنها lone pairs؛ molecular shape بيبص على أماكن الذرات المرتبطة بس.",
      source: "Zumdahl Ch.8 Q140 & Ch.9 Q6"
    },
    {
      wrong: "Assuming XeF₂ or XeF₄ is polar just because the central atom has lone pairs.",
      right: "AX₂E₃ (XeF₂, I₃⁻ — linear) and AX₄E₂ (XeF₄, ICl₄⁻ — square planar) have symmetrically opposite bonds and ARE NONPOLAR!",
      arTip: "وجود lone pairs لوحده مش معناه إن الجزيء polar؛ XeF₂ وI₃⁻ خطيين، وXeF₄ وICl₄⁻ مربعين مستويين، فالعزوم بتتلغي.",
      source: "Zumdahl Ch.8 Q79, Q92, Q138"
    },
    {
      wrong: "Thinking C₂ is paramagnetic or F₂ is paramagnetic, or that removing an e⁻ from O₂ weakens the bond.",
      right: "C₂ is DIAMAGNETIC (π₂p⁴); F₂ is DIAMAGNETIC (π*₂p⁴); O₂ → O₂⁺ removes an ANTIBONDING π*₂p e⁻, making O₂⁺ STRONGER (BO 2.5) and SHORTER!",
      arTip: "في MOT، C₂ وF₂ diamagnetic؛ ولما تشيل إلكترون من O₂ بتشيل إلكترون antibonding، فالرابطة تقوى ويصير BO = 2.5.",
      source: "Zumdahl Ch.9 Q58, Q67, Q73–74"
    }
  ],

  quiz: [
    {
      id: "ch4-q1",
      topicId: "ch4-trends",
      source: "Zumdahl Ch.8 Q27",
      questionEn: "Which of the following 10-electron isoelectronic species has the SMALLEST radius?",
      options: ["O²⁻", "F⁻", "Na⁺", "Mg²⁺"],
      correctIndex: 3,
      whyRightEn: "All four have 10 electrons; Mg²⁺ has the highest nuclear charge (Z = 12 protons), pulling the 10 electrons closest → smallest radius!",
      whyRightAr: "الأربعة كلهم 10 إلكترونات، والأعلى في البروتونات هو Mg²⁺ (12 بروتون) فيشد الإلكترونات أقوى ويبقى الأصغر!",
      whyWrong: [
        "O²⁻ (Z = 8) has the fewest protons → LARGEST ion here! (الأكبر هنا)",
        "F⁻ (Z = 9) is a larger anion. (أكبر)",
        "Na⁺ (Z = 11) has one fewer proton than Mg²⁺. (أكبر من Mg²⁺)",
        null
      ]
    },
    {
      id: "ch4-q2",
      topicId: "ch4-bonds",
      source: "Zumdahl Ch.8 Q32",
      questionEn: "Which ionic compound has the LARGEST lattice energy?",
      options: ["CsI", "NaBr", "BaO", "BeO"],
      correctIndex: 3,
      whyRightEn: "By |U| ∝ |Q₁Q₂|/d, 2+/2− oxides (BeO, BaO) far exceed 1+/1− salts (CsI, NaBr), and tiny Be²⁺ makes d much smaller in BeO than in BaO → BeO!",
      whyRightAr: "مركبات ±2 أعلى بكتير من ±1، وأيون Be²⁺ أصغر بكتير من Ba²⁺ فالمسافة d أقصر ← BeO أكبر طاقة شبكة!",
      whyWrong: [
        "CsI (±1, huge ions) has the SMALLEST lattice energy here! (الأصغر)",
        "NaBr has only ±1 charges. (شحنات ±1 بس)",
        "Ba²⁺ is much larger than Be²⁺ → smaller lattice energy than BeO. (الباريوم أكبر من البريليوم)",
        null
      ]
    },
    {
      id: "ch4-q3",
      topicId: "ch4-lewis",
      source: "Zumdahl Ch.8 Q88",
      questionEn: "Which species has a Lewis structure (and 3 resonance forms) MOST like that of CO₃²⁻?",
      options: ["CO₂", "SO₃²⁻", "NO₃⁻", "O₃"],
      correctIndex: 2,
      whyRightEn: "Both CO₃²⁻ and NO₃⁻ have 4 atoms and 24 valence electrons (isoelectronic), giving 3 equivalent trigonal planar resonance structures!",
      whyRightAr: "CO₃²⁻ وNO₃⁻ الاتنين 4 ذرات و24 إلكترون تكافؤ فليهم نفس تركيب لويس و3 صور رنين متكافئة!",
      whyWrong: [
        "CO₂ has only 3 atoms and 16 valence e⁻. (3 ذرات و16 إلكترون)",
        "SO₃²⁻ has 26 valence e⁻ (1 lone pair on S → pyramidal, not planar!). (فيه 26 إلكترون وزوج حر)",
        null,
        "O₃ has only 3 atoms and 18 e⁻ (bent). (3 ذرات و18 إلكترون)"
      ]
    },
    {
      id: "ch4-q4",
      topicId: "ch4-vsepr",
      source: "Zumdahl Ch.8 Q92 & Ch.9 Q109",
      questionEn: "What are the molecular shape, hybridization, and polarity of SF₄?",
      options: [
        "Tetrahedral, sp³, nonpolar",
        "See-saw, dsp³ (sp³d), polar",
        "Square planar, d²sp³, nonpolar",
        "Trigonal bipyramidal, dsp³, nonpolar"
      ],
      correctIndex: 1,
      whyRightEn: "SF₄ (34 e⁻) has 4 bonding pairs + 1 lone pair = 5 domains (AX₄E) → dsp³ (sp³d) hybridization, see-saw shape, and asymmetric → POLAR!",
      whyRightAr: "SF₄ (34 إلكترون، AX₄E): 5 مجالات ← تهجين dsp³، شكل أرجوحة (See-saw)، وقطبي (Polar)!",
      whyWrong: [
        "Ignores the lone pair on sulfur! (نسي الزوج الحر على الكبريت!)",
        null,
        "Square planar / d²sp³ / nonpolar describes XeF₄ (36 e⁻, 2 LPs), not SF₄! (ده بتاع XeF₄)",
        "Trigonal bipyramidal is the ELECTRON geometry of SF₄ (or shape of PF₅), not SF₄'s molecular shape! (دي الهندسة الإلكترونية مش الشكل الجزيئي)"
      ]
    },
    {
      id: "ch4-q5",
      topicId: "ch4-vsepr",
      source: "Zumdahl Ch.9 Q93 & Q95",
      questionEn: "In benzene (C₆H₆), what is the hybridization of each carbon, how many π ELECTRONS exist, and which orbitals form the π bonds?",
      options: [
        "sp³; 3 π electrons; sp³ orbitals",
        "sp²; 6 π electrons; unhybridized 2p orbitals",
        "sp²; 3 π electrons; sp² orbitals",
        "sp; 12 π electrons; unhybridized 2p orbitals"
      ],
      correctIndex: 1,
      whyRightEn: "Every C in benzene is sp² hybridized (3 σ domains), leaving 6 parallel unhybridized 2p orbitals sharing 6 π electrons (3 delocalized π bonds)!",
      whyRightAr: "كل كربون في البنزين sp² (يعمل سيجما)، وتتبقى 6 أوربيتالات 2p غير مهجنة بتشترك فيها 6 إلكترونات باي!",
      whyWrong: [
        "Carbons in benzene are sp² (planar), not sp³. (sp² مش sp³)",
        null,
        "3 is the number of π BONDS (not electrons), and sp² orbitals form σ bonds, NEVER π bonds! (3 روابط = 6 إلكترونات، وsp² للسيجما بس!)",
        "12 is the number of σ bonds, and C is sp², not sp. (غلط)"
      ]
    },
    {
      id: "ch4-q6",
      topicId: "ch4-mot",
      source: "Zumdahl Ch.9 Q67 & Q81",
      questionEn: "Which oxygen species has the SHORTEST bond length, and which of (O₂, B₂, NO, F₂) is DIAMAGNETIC?",
      options: [
        "O₂²⁻; O₂",
        "O₂⁺; F₂",
        "O₂; B₂",
        "O₂⁻; NO"
      ],
      correctIndex: 1,
      whyRightEn: "Among O₂²⁻ (BO 1), O₂⁻ (1.5), O₂ (2), and O₂⁺ (2.5), O₂⁺ has the highest BO → shortest bond! And F₂ (π*₂p⁴, all paired) is the ONLY diamagnetic molecule among O₂, B₂, NO, F₂.",
      whyRightAr: "أقصر رابطة هي صاحبة أعلى رتبة ← O₂⁺ (رتبة 2.5)، والوحيد الدايامغناطيسي (كل إلكتروناته مزدوجة) هو F₂!",
      whyWrong: [
        "O₂²⁻ (BO = 1) is the LONGEST, and O₂ is paramagnetic! (معكوسة تماماً)",
        null,
        "B₂ has 2 unpaired e⁻ in π₂p → paramagnetic! (B₂ بارا)",
        "NO has 15 electrons (odd) → paramagnetic! (NO بارا)"
      ]
    }
  ]
};


/* =========================================================
   CHAPTER 5: REPRESENTATIVE ELEMENTS (ZUMDAHL CH. 20 EXTRAS)
   ========================================================= */
window.CHEM_DATA.chapters.ch5 = {
  id: "ch5",
  number: 5,
  icon: "📚",
  color: "#0284c7",
  titleEn: "Chapter 5 (Zumdahl Ch. 20): The Representative Elements",
  titleAr: "ملحق شابتر 20: العناصر الممثلة (مجموعات 1A إلى 8A)",
  shortTitleEn: "Ch. 20 Extras",
  shortTitleAr: "ملحق Ch. 20",
  subtitleEn: "Main-group chemistry from Zumdahl Ch. 20: abundance, alkali/alkaline-earth metals, hydrides, B/Al, C/Si, N/P, O/S, halogens & noble gases.",
  subtitleAr: "كيمياء المجموعات الرئيسية من Zumdahl Ch. 20: الوفرة، القلوية والقلوية الأرضية، الهيدريدات، البورون والألومنيوم، الكربون والسيليكون، النيتروجين والفوسفور، الأكسجين والكبريت، الهالوجينات، والغازات النبيلة.",

  objectivesAr: [
    "حفظ عناصر الوفرة في جسم الإنسان (O 65% الأول) وقشرة الأرض (O الأول، Si التاني، Al الفلز الأول، Fe الفلز التاني).",
    "فهم خصائص المجموعة 1A (Li أقوى عامل مختزل وأعلى انصهار لكنه أبطأهم مع المية! وK⁺ أعلى داخل الخلية) والهيدريدات التلاتة والمجموعة 2A وعسر الماء.",
    "التمييز بين B شبه الفلز (B₂H₆ رابطة 3-center 2-e⁻) وAl الفلز (خام البوكسيت)، وGa، وتأثير الزوج الخامل في In/Tl وSn/Pb.",
    "تفسير ليه CO₂ غاز جزيئي وSiO₂ شبكة صلبة (ضعف تداخل Si 3p مع O 2p)، وليه N مبيعملش 5 روابط بعكس P.",
    "حفظ العمليات الصناعية (هابر NH₃، أوستفالد HNO₃، فراش S)، فخ H₃PO₃ (ثنائي البروتون!)، شذوذ الهالوجينات (Cl₂ > F₂)، ومركبات الغازات النبيلة (XeF₄, KrF₂, HArF)."
  ],
  objectivesEn: [
    "Recall element abundances (human body vs. Earth's crust) and diagonal/metallic trends across main groups.",
    "Master Group 1A (Li anomalies, K⁺ intracellular), the 3 hydride classes, and Group 2A (BeO amphoteric, hard-water softening).",
    "Contrast Group 3A (B metalloid/B₂H₆, Al metal/bauxite, Ga liquid range, Tl⁺) and Group 4A (C vs. SiO₂ π-overlap, Pb galena/batteries).",
    "Distinguish Haber, Ostwald, and Frasch processes, nitrogen fixation, H₃PO₃ diprotic trap, and P allotropes.",
    "Apply Group 6A–8A facts (O₃, Se/Te/Po, Cl₂ > F₂ bond energy, HClO₄ > HClO₂ acidity, Ar/Kr/Xe/Rn compounds)."
  ],

  lessons: [
    {
      id: "ch5-g12",
      titleEn: "5.1 Abundance, Group 1A (Alkali), Hydrogen & Group 2A (Alkaline Earth)",
      titleAr: "الوفرة، المجموعة 1A، الهيدروجين والهيدريدات، والمجموعة 2A وعسر الماء",
      source: "Zumdahl §20.1–20.4",
      arExplanation:
        "• <strong>الوفرة (بتيجي في الاختيارات كتير!):</strong> في <strong>جسم الإنسان</strong> أكثر عنصر بالكتلة هو <strong>الأكسجين O (65%)</strong> (خد بالك: الماء مركب مش عنصر!). في <strong>قشرة الأرض والجو والمحيطات</strong>: الأول O (~49%)، <strong>التاني السيليكون Si (~26%)</strong>، وأكثر <strong>فلزين</strong> وفرة هما <strong>الألومنيوم Al (#1) والحديد Fe (#2)</strong>.<br/>" +
        "• <strong>المجموعة 1A (Alkali Metals — أنشط الفلزات وأكبر نصف قطر في الدورة):</strong><br/>" +
        "  – <strong>فخ الليثيوم (Li):</strong> أعلى درجة انصهار في 1A (180.5 °C) و<strong>أقوى عامل مختزل</strong> في المحاليل المائية (بسبب كثافة الشحنة العالية لـ Li⁺ وطاقة إماهته الضخمة)، <strong>لكنه الأبطأ تفاعلاً مع الماء!</strong><br/>" +
        "  – <strong>السيزيوم (Cs):</strong> الأكثر فلزية، أقل سالبية (0.7)، وأقل درجة انصهار (28.5 °C).<br/>" +
        "  – <strong>البوتاسيوم (K⁺):</strong> الأعلى تركيزاً <strong>داخل الخلية البشرية</strong> (وNa⁺ أعلى خارج الخلية). وأكاسيد 1A (زي K₂O) تدي أقوى محلول قاعدي في الماء.<br/>" +
        "• <strong>الهيدروجين و3 أنواع هيدريدات:</strong> H لافلز صغير جداً مختلف تماماً عن Li بسبب الفرق الضخم في نصف القطر! بيكون: (1) <strong>Ionic hydrides</strong> مع 1A و2A (فيها H⁻ — <strong>عوامل مختزلة ممتازة</strong> وأملاح زي NaH وCaH₂)، (2) <strong>Covalent hydrides</strong> مع اللافلزات (H₂O, HCl)، (3) <strong>Metallic/interstitial hydrides</strong> مع الفلزات الانتقالية. وإنتاجه الصناعي: <span class='mono'>CH₄ + H₂O → CO + 3 H₂</span>.<br/>" +
        "• <strong>المجموعة 2A (Alkaline Earth):</strong> بتفقد إلكترونين (MH₂, MF₂)، أقل نشاطاً مع الماء من 1A (و<strong>Mg الأقل نشاطاً مع الماء</strong> فيهم)، وكلهم بيتحضروا بالتحليل الكهربي لمصهور كلوريداتها. <strong>BeO هو الأكسيد المتردد (Amphoteric)</strong> وغير أيوني بشدة. <strong>عسر الماء (Hard water)</strong> سببه <strong>Ca²⁺ وMg²⁺</strong>، وفي أجهزة تيسير الماء (Cation-exchange resin) بتتبدل بأيونات <strong>Na⁺</strong>!",
      definitions: [
        { term: "Three Classes of Hydrides", text: "Ionic (saltlike, H⁻ with Groups 1A & 2A — strong reducing agents); Covalent (H with nonmetals); Metallic/Interstitial (H₂ in transition-metal lattices)." },
        { term: "Hard Water & Water Softeners", text: "Ca²⁺ and Mg²⁺ precipitate soaps/detergents; cation-exchange resins trap Ca²⁺/Mg²⁺ and release Na⁺ ions into the softened water." }
      ]
    },
    {
      id: "ch5-g34",
      titleEn: "5.2 Group 3A (B, Al, Ga, In, Tl) & Group 4A (C, Si, Ge, Sn, Pb)",
      titleAr: "المجموعة 3A (البورون والألومنيوم والجاليوم) والمجموعة 4A (الكربون والسيليكون والرصاص)",
      source: "Zumdahl §20.5–20.6",
      arExplanation:
        "• <strong>المجموعة 3A:</strong> مش كلهم فلزات — <strong>البورون (B) شبه فلز/لافلز</strong> (أعلى IE₁ في 3A)، بينما <strong>الألومنيوم (Al) فلز حقيقي</strong> (مش شبه فلز! خامه الرئيسي <strong>Bauxite</strong>، يتفاعل مع N₂ ليكون AlN، وأيونه Al³⁺ متساوي إلكترونياً مع Ne).<br/>" +
        "  – <strong>الدايبوران (B₂H₆):</strong> ناقص إلكترونات ففي كل جسر <strong>B−H−B (3-center bond)</strong> بيتشارك <strong>إلكترونين اتنين بس (3-center 2-electron bond)</strong>!<br/>" +
        "  – <strong>الجاليوم (Ga):</strong> أقل درجة انصهار (29.8 °C) و<strong>أوسع مدى سائل</strong> في المجموعة 3A.<br/>" +
        "  – <strong>تأثير الزوج الخامل (Inert-pair effect):</strong> أسفل 3A (<strong>In</strong> وخاصة <strong>Tl</strong>) حالة التأكسد <strong>+1</strong> بتبقى مستقرة جداً (Tl⁺ أكثر استقراراً من Tl³⁺!).<br/>" +
        "• <strong>المجموعة 4A:</strong> بتضم أهم عنصرين على الأرض (<strong>C وSi</strong>).<br/>" +
        "  – <strong>الكربون:</strong> 3 صور تأصلية: <strong>Graphite, Diamond, Fullerenes</strong>. بيكون روابط 2p–2p π قوية فـ CO₂ غاز جزيئي.<br/>" +
        "  – <strong>السيليكون:</strong> <strong>شبه فلز</strong>، كيمياؤه يسيطر عليها ارتباطه القوي بـ <strong>الأكسجين</strong> (ترتيب قوة الرابطة: <strong>Si−O > C−C > Si−Si</strong>). ولأن أوربيتال <strong>Si 3p</strong> تداخله الجانبي ضعيف مع <strong>O 2p</strong>، فـ <strong>SiO₂ (Silica)</strong> شبكة صلبة مش جزيئات منفصلة.<br/>" +
        "  – <strong>Sn وPb:</strong> بيظهروا حالتي التأكسد <strong>+2 و+4</strong>؛ <strong>الرصاص (Pb)</strong> الأكثر فلزية في 4A، خامه <strong>Galena (PbS)</strong>، وأكبر استخدام تجاري ليه <strong>بطاريات السيارات</strong>!",
      definitions: [
        { term: "Silica vs. Silicates vs. Silicones", text: "Silica = solid network SiO₂; Silicates = ionic minerals with Si–O anions; Silicones = synthetic Si−O−Si organic polymers." },
        { term: "Inert-Pair Effect", text: "Heavy p-block metals retain their ns² electrons, stabilizing oxidation states 2 below the group number: +1 in Group 3A (In, Tl — most stable for Tl) and +2 in Group 4A (Sn, Pb)." }
      ]
    },
    {
      id: "ch5-g5678",
      titleEn: "5.3 Groups 5A, 6A, 7A & 8A (N, P, O, S, Halogens & Noble Gases)",
      titleAr: "المجموعات 5A و6A و7A و8A (النيتروجين، الفوسفور، الكبريت، الهالوجينات، والنبيلة)",
      source: "Zumdahl §20.7–20.14",
      arExplanation:
        "• <strong>المجموعة 5A (النيتروجين والفوسفور):</strong><br/>" +
        "  – <strong>النيتروجين (N):</strong> أعلى سالبية وIE₁ في 5A؛ <strong>مستحيل يعمل 5 روابط</strong> (حجم صغير + مفيش d)؛ حالات تأكسده من <strong>−3 إلى +5</strong> (أقصى حالة +5 في N₂O₅ وNaNO₃ — مستحيل −4!). قوة الرابطة الثلاثية N≡N مهمة <strong>حركياً وديناميكياً حرارياً</strong>. <strong>تثبيت النيتروجين (Nitrogen Fixation)</strong> بيتم بالبرق (حتى 50%!)، بكتيريا البقوليات، محركات السيارات، و<strong>عملية هابر (Haber → NH₃)</strong>؛ أما <strong>أوستفالد (Ostwald → HNO₃)</strong> فمبتثبتش N₂ لأنها بتبدأ بالأمونيا! <strong>الهيدرازين (N₂H₄)</strong> وقود صواريخ، و<strong>N₂O</strong> هو الغاز الضاحك (Nitrous oxide) وغاز دفيء.<br/>" +
        "  – <strong>الفوسفور (P):</strong> موجود في الطبيعة كـ <strong>PO₄³⁻ في صخر الفوسفات</strong>. <strong>الفوسفور الأبيض (P₄)</strong> هو الأنشط والأشد سمّية. وفخ مهم جداً: <strong>حمض الفوسفوروز H₃PO₃ ثنائي البروتون (Diprotic — قفزتين معايرة فقط!)</strong> لأن فيه رابطة P−H غير حمضية! وفي البزموت: Bi(+5) جزيئي بينما Bi(+3) أيوني.<br/>" +
        "• <strong>المجموعة 6A (الأكسجين والكبريت):</strong> <strong>الأوزون (O₃)</strong> بيمنع سرطان الجلد (بامتصاص UV) ويُستخدم لتنقية الماء. <strong>السيلينيوم (Se — لافلز)</strong> اتدرس للوقاية من السرطان، و<strong>Se وTe</strong> أشباه موصلات، و<strong>البولونيوم (Po)</strong> اكتشفه آل كوري في البتشبلند ومشع وسام جداً. <strong>الكبريت (S)</strong> بيُستخرج بـ <strong>عملية فراش (Frasch process)</strong>، وجزيء SO غير مستقر لضعف رابطة باي 3p–2p.<br/>" +
        "• <strong>المجموعة 7A (الهالوجينات — أنشط اللافلزات):</strong> F₂ الأنشط، F أعلى سالبية وIE₁، <strong>Cl₂ أقوى رابطة جزيئية</strong>، HF أقوى من HCl، I⁻ أكبر نصف قطر وأصغر |طاقة إماهة|، F⁻ أكثر سالبية في ΔH_hyd وΔS_hyd. والأحماض الأكسجينية: <strong>HClO₄ > HClO₃ > HClO₂ > HClO</strong>!<br/>" +
        "• <strong>المجموعة 8A (الغازات النبيلة):</strong> الهيليوم (He) مبيكونش مركبات ويُستخدم كمبرّد (Coolant) ومصدره الغاز الطبيعي (الإضاءة المضيئة لـ Ne/Ar/Kr). الغازات الثقيلة <strong>بتكوّن مركبات</strong>: <strong>Ar (HArF), Kr (KrF₂), Xe (XeF₂, XeF₄ مربع مستوي, XeO₃), Rn</strong> — لكن مفيش مركب اسمه ArBr₄!",
      definitions: [
        { term: "Key Industrial Processes", text: "Haber: N₂ + 3 H₂ → 2 NH₃  |  Ostwald: NH₃ → HNO₃  |  Frasch: underground S recovery  |  Steam Reforming: CH₄ + H₂O → CO + 3 H₂." },
        { term: "Diprotic Trap of H₃PO₃", text: "Phosphorous acid has structure H−P(=O)(OH)₂ (only TWO acidic O−H protons → 2 titration equivalence points), whereas H₃PO₄ is triprotic." }
      ]
    }
  ],

  quickSummary: [
    { en: "Abundance: Human body #1 = O (65%); Earth crust/oceans/air #1 = O, #2 = Si; #1 metal = Al (bauxite), #2 metal = Fe.", ar: "الوفرة: الجسم O (65%)؛ الأرض O ثم Si؛ الفلزات Al (بوكسيت) ثم Fe." },
    { en: "Group 1A: Li = strongest reducing agent & highest m.p., yet SLOWEST with water! Cs = most metallic & lowest m.p. K⁺ highest inside cells.", ar: "1A: الليثيوم أقوى مختزل وأبطأهم مع المية؛ السيزيوم الأكثر فلزية؛ البوتاسيوم K⁺ داخل الخلية." },
    { en: "Hydrides: Ionic (1A & 2A, strong reducing agents), Covalent (nonmetals), Metallic (transition metals). Hard water = Ca²⁺/Mg²⁺ replaced by Na⁺.", ar: "الهيدريدات: أيونية (1A و2A مختزلة)، تساهمية، فلزية. عسر الماء Ca²⁺/Mg²⁺ يتبدل بـ Na⁺." },
    { en: "Group 3A/4A: B is metalloid (B₂H₆ has 3-center 2-e⁻ bonds); Al is metal; Ga has widest liquid range; Tl⁺ & Sn²⁺/Pb²⁺ show inert-pair effect; SiO₂ is a network solid (poor 3p–2p π overlap; Si−O > C−C > Si−Si).", ar: "B شبه فلز وAl فلز؛ رابطة B₂H₆ ثلاثية المراكز فيها إلكترونين؛ Si−O > C−C > Si−Si؛ Pb من الجالينا للبطاريات." },
    { en: "Group 5A/6A: Haber → NH₃, Ostwald → HNO₃, Frasch → S. N max state +5 (no 5 covalent bonds); H₃PO₃ is DIPROTIC; white P is most reactive & toxic; Po discovered by Curies.", ar: "هابر NH₃، أوستفالد HNO₃، فراش S؛ H₃PO₃ ثنائي البروتون؛ الفوسفور الأبيض الأنشط والأسم." },
    { en: "Group 7A/8A: Halogens = most reactive nonmetals; bond energy Cl₂ > Br₂ > F₂ > I₂; HClO₄ > HClO₂; Ar/Kr/Xe/Rn form compounds (XeF₄ square planar; no ArBr₄!).", ar: "الهالوجينات Cl₂ > F₂؛ HClO₄ > HClO₂؛ وAr وKr وXe وRn بتكون مركبات (بس مفيش ArBr₄)." }
  ],

  comparisons: [
    { pair: "Haber vs. Ostwald vs. Frasch", first: "Haber → NH₃ (fixes N₂)  |  Ostwald → HNO₃ (from NH₃, NOT fixation!)", second: "Frasch → elemental Sulfur (S) recovery from underground" },
    { pair: "CO₂ vs. SiO₂", first: "CO₂: discrete linear gas (strong C 2p – O 2p π bonds)", second: "SiO₂ (silica): 3D covalent network solid (poor Si 3p – O 2p π overlap)" },
    { pair: "White P vs. Red/Black P", first: "White P (P₄, strained 60°): pyrophoric, MOST reactive, HIGHLY toxic", second: "Red/Black P (polymeric/layered): much less reactive, nontoxic" },
    { pair: "H₃PO₄ vs. H₃PO₃", first: "H₃PO₄ (phosphoric acid): 3 O−H groups → TRIPROTIC (3 titration jumps)", second: "H₃PO₃ (phosphorous acid): 1 P−H + 2 O−H → DIPROTIC (2 titration jumps!)" }
  ],

  formulas: [
    {
      eq: "CH₄(g) + H₂O(g) → CO(g) + 3 H₂(g)",
      nameEn: "Industrial Hydrogen Production (Steam Reforming)",
      nameAr: "إنتاج الهيدروجين الصناعي من الميثان وبخار الماء",
      source: "Zumdahl §20.3 (Q38 & Q161)",
      symbols: [
        { sym: "Conditions", meaning: "800–1000 °C, 10–15 atm, Ni catalyst", unit: "industrial" }
      ],
      noteAr: "1 مول CH₄ + 1 مول H₂O ينتج 3 مول H₂ (استخدم PV = nRT لحساب الحجم)."
    },
    {
      eq: "N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)",
      nameEn: "Haber Process (Ammonia Synthesis)",
      nameAr: "عملية هابر لإنتاج الأمونيا",
      source: "Zumdahl §20.8 (Q92)",
      symbols: [
        { sym: "Role", meaning: "Industrial nitrogen fixation (N₂ → NH₃)", unit: "process" }
      ],
      noteAr: "تتبعها عملية أوستفالد لتحويل الأمونيا إلى حمض النيتريك HNO₃."
    },
    {
      eq: "PV = nRT   (R = 0.08206 L·atm·mol⁻¹·K⁻¹)",
      nameEn: "Ideal Gas Law (Used in Ch. 20 Gas Yield Problems)",
      nameAr: "قانون الغاز المثالي (لمسائل حجم الغازات في Ch. 20)",
      source: "Zumdahl Ch.20 Q38 & Q101",
      symbols: [
        { sym: "P, V", meaning: "Pressure (atm) and Volume (L)", unit: "atm, L" },
        { sym: "T", meaning: "Absolute temperature = °C + 273.15 (MUST be K!)", unit: "K" }
      ],
      noteAr: "أكتر فخ في Q38 وQ101 هو نسيان تحويل درجة الحرارة من °C إلى كلفن!"
    }
  ],

  problems: [
    {
      typeEn: "Steam Reforming Limiting Reactant + Ideal Gas Volume",
      typeAr: "مسألة إنتاج الهيدروجين (متفاعل محدد + حجم الغاز)",
      source: "Zumdahl Ch.20 Q38",
      howToSpotAr: "لما يديك جرامات متفاعلين مع درجة حرارة (°C) وضغط (atm) ويطلب حجم الغاز باللتر.",
      howToSpotEn: "Find limiting reactant in moles → compute gas moles → plug into V = nRT/P with T in Kelvin!",
      questionEn: "171.5 g of CH₄ (16.04 g/mol) and 171.5 g of H₂O (18.02 g/mol) react via CH₄ + H₂O → CO + 3 H₂ at 945 °C and 11.0 atm. What volume of H₂ is produced?",
      steps: [
        "Step 1 (Moles): n(CH₄) = 171.5 / 16.04 = 10.69 mol; n(H₂O) = 171.5 / 18.02 = 9.52 mol → H₂O is limiting (1:1).",
        "Step 2 (H₂ moles): n(H₂) = 3 × 9.52 = 28.56 mol.",
        "Step 3 (Kelvin): T = 945 + 273 = 1218 K.",
        "Step 4 (Volume): V = nRT/P = (28.56)(0.08206)(1218) / 11.0 = 259 L."
      ],
      finalAnswer: "259 L of H₂"
    }
  ],

  mistakes: [
    {
      wrong: "Saying Lithium reacts the fastest with water because it is the strongest reducing agent.",
      right: "Li is the strongest reducing agent (thermodynamics) yet reacts the SLOWEST with water in Group 1A (kinetics)!",
      arTip: "ما تخلطش بين reducing strength وسرعة التفاعل: Li أقوى reducing agent في Group 1A، لكنه أبطأ واحد مع المية.",
      source: "Zumdahl Ch.20 Q31–33 & Q68"
    },
    {
      wrong: "Classifying Aluminum (Al) or Selenium (Se) as metalloids, or saying all Group 3A elements are metals.",
      right: "Al is a TRUE METAL; Se is a NONMETAL; Boron (B) in Group 3A is a METALLOID!",
      arTip: "ثبّت التصنيف: Al metal، وSe nonmetal، وB metalloid؛ ماتعتبرش كل عناصر Group 3A فلزات.",
      source: "Zumdahl Ch.20 Q6, Q11, Q62, Q158"
    },
    {
      wrong: "Treating H₃PO₃ as triprotic (3 equivalence points) or thinking Ostwald fixes N₂.",
      right: "H₃PO₃ is DIPROTIC (2 equivalence points, one non-acidic P−H bond); Ostwald starts from NH₃ (NOT N₂ fixation)!",
      arTip: "H₃PO₃ diprotic يعني له نقطتا تكافؤ بس، مش 3؛ وعملية Ostwald بتبدأ من NH₃، مش تثبيت N₂.",
      source: "Zumdahl Ch.20 Q93 & Q103"
    }
  ],

  quiz: [
    {
      id: "ch5-q1",
      topicId: "ch5-g12",
      source: "Zumdahl Ch.20 Q26, Q28 & Q33",
      questionEn: "Which alkali metal is the strongest reducing agent (yet reacts slowest with water), and which alkali ion has the highest concentration INSIDE human cells?",
      options: ["Cs and Na⁺", "Li and K⁺", "Li and Na⁺", "K and K⁺"],
      correctIndex: 1,
      whyRightEn: "Li is the strongest reducing agent (high charge density / hydration energy of Li⁺) yet slowest with water, and K⁺ has the highest intracellular concentration (Na⁺ is highest outside cells).",
      whyRightAr: "الليثيوم Li أقوى عامل مختزل وأبطأهم مع المية، وأيون البوتاسيوم K⁺ الأعلى تركيزاً داخل الخلية!",
      whyWrong: [
        "Cs reacts explosively (fastest), and Na⁺ is highest outside cells. (غلط)",
        null,
        "Na⁺ is highest OUTSIDE cells, not inside! (الصوديوم خارج الخلية)",
        "Li (not K) is the strongest reducing agent. (الليثيوم مش البوتاسيوم)"
      ]
    },
    {
      id: "ch5-q2",
      topicId: "ch5-g34",
      source: "Zumdahl Ch.20 Q60, Q70 & Q164",
      questionEn: "Which set correctly matches: (1) ore of aluminum, (2) ore of lead, and (3) electrons shared in one 3-center B−H−B bond of B₂H₆?",
      options: [
        "Galena; Bauxite; 3 electrons",
        "Bauxite; Galena; 2 electrons",
        "Bauxite; Silica; 2 electrons",
        "Gypsum; Galena; 4 electrons"
      ],
      correctIndex: 1,
      whyRightEn: "Bauxite is aluminum ore (Al₂O₃·xH₂O), galena is lead ore (PbS), and each 3-center B−H−B bridge in diborane (B₂H₆) shares 2 electrons!",
      whyRightAr: "البوكسيت خام الألومنيوم، الجالينا خام الرصاص، وكل رابطة ثلاثية المراكز في B₂H₆ فيها إلكترونين فقط (2)!",
      whyWrong: [
        "Swapped bauxite and galena, and 3 is atoms (not electrons)! (عكس الخامين وغلط في الإلكترونات)",
        null,
        "Silica is SiO₂ (silicon, not lead). (السيليكا للسيليكون)",
        "Gypsum is CaSO₄·2H₂O, and 4 electrons is for BOTH bridges combined. (غلط)"
      ]
    },
    {
      id: "ch5-q3",
      topicId: "ch5-g5678",
      source: "Zumdahl Ch.20 Q103 & Q104",
      questionEn: "How many equivalence points appear when titrating H₃PO₃ with NaOH, and which allotrope of phosphorus is the most reactive and highly toxic?",
      options: [
        "3 equivalence points; Red phosphorus",
        "2 equivalence points; White phosphorus",
        "3 equivalence points; White phosphorus",
        "1 equivalence point; Black phosphorus"
      ],
      correctIndex: 1,
      whyRightEn: "H₃PO₃ is diprotic (only 2 acidic O−H protons → 2 equivalence points), and strained P₄ white phosphorus is pyrophoric, most reactive, and highly toxic!",
      whyRightAr: "H₃PO₃ ثنائي البروتون (قفزتين معايرة فقط)، والفوسفور الأبيض (P₄) هو الأنشط والأشد سمّية!",
      whyWrong: [
        "H₃PO₃ has 2 (not 3) acidic H atoms, and red P is relatively unreactive/nontoxic. (غلط)",
        null,
        "3 equivalence points belongs to H₃PO₄, not H₃PO₃! (3 قفزات لـ H₃PO₄ مش H₃PO₃!)",
        "1 jump is H₃PO₂, and black P is the least reactive allotrope. (غلط)"
      ]
    },
    {
      id: "ch5-q4",
      topicId: "ch5-g5678",
      source: "Zumdahl Ch.20 Q120 & Q135",
      questionEn: "Which halide has the largest radius, which halogen has the highest bond energy, and which noble-gas formula is NOT a known compound?",
      options: [
        "F⁻; F₂; XeF₄",
        "I⁻; Cl₂; ArBr₄",
        "I⁻; F₂; KrF₂",
        "Cl⁻; Cl₂; XeO₃"
      ],
      correctIndex: 1,
      whyRightEn: "I⁻ is the largest halide anion, Cl₂ (243 kJ/mol) has the strongest halogen bond, and ArBr₄ does NOT exist (unlike known XeF₄, KrF₂, XeO₃)!",
      whyRightAr: "I⁻ أكبر هاليد، Cl₂ أقوى رابطة هالوجين، وArBr₄ مركب غير موجود!",
      whyWrong: [
        "F⁻ is smallest, Cl₂ > F₂, and XeF₄ IS a known compound. (التلاتة غلط)",
        null,
        "Cl₂ > F₂ in bond energy, and KrF₂ IS a known compound. (غلط)",
        "I⁻ > Cl⁻ in radius, and XeO₃ IS a known compound. (غلط)"
      ]
    }
  ]
};
