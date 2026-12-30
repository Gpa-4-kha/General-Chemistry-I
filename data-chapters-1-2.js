/* =========================================================
   General Chemistry I — Chapters 1 & 2 Full Content
   ⭐ By Gpa 4 | From-Scratch Explanations, Quick Summaries,
   Formulas, Worked Problems, Common Mistakes & MCQ Quizzes
   ========================================================= */

window.CHEM_DATA = window.CHEM_DATA || {};
window.CHEM_DATA.chapters = window.CHEM_DATA.chapters || {};

/* =========================================================
   CHAPTER 1: MATTER AND MEASUREMENT
   ========================================================= */
window.CHEM_DATA.chapters.ch1 = {
  id: "ch1",
  number: 1,
  icon: "🧪",
  color: "#0f766e",
  titleEn: "Chapter 1: Matter and Measurement",
  titleAr: "شابتر 1: المادة والقياسات والأرقام المعنوية",
  shortTitleEn: "Ch. 1: Measurement",
  shortTitleAr: "شابتر 1 (القياسات)",
  subtitleEn: "Matter classification, physical/chemical changes, SI units & prefixes, accuracy vs. precision, significant figures & dimensional analysis.",
  subtitleAr: "تصنيف المادة، التغيرات الفيزيائية والكيميائية، وحدات SI والبادئات، الدقة والإحكام، الأرقام المعنوية، وتحويل الوحدات.",

  objectivesAr: [
    "التمييز بدقة بين الخواص والتغيرات الفيزيائية والكيميائية، والخواص المركزة (Intensive) والممتدة (Extensive).",
    "تصنيف أي مادة: عنصر (Element) ولا مركب (Compound) ولا مخلوط متجانس (Homogeneous) ولا غير متجانس (Heterogeneous)، ومعرفة طرق فصل المخاليط.",
    "حفظ الوحدات الأساسية الـ 7 في النظام الدولي (SI) والبادئات (من Tera إلى Femto) وتحويل أي وحدة بسهولة.",
    "الفرق بين Accuracy وPrecision، وبين الخطأ العشوائي (Random) والخطأ النظامي (Systematic).",
    "تطبيق قواعد الأرقام المعنوية (Significant Figures) والتقريب للزوجي في الجمع والطرح والضرب والقسمة والعمليات المختلطة."
  ],
  objectivesEn: [
    "Distinguish physical vs. chemical properties/changes and intensive vs. extensive properties.",
    "Classify matter into elements, compounds, homogeneous mixtures, and heterogeneous mixtures, plus separation techniques.",
    "Master the 7 SI base units, metric prefixes, temperature conversions, and dimensional analysis.",
    "Differentiate accuracy vs. precision and random vs. systematic measurement errors.",
    "Apply significant-figure counting, rounding (including round-to-even), and mixed arithmetic rules."
  ],

  lessons: [
    {
      id: "ch1-matter",
      titleEn: "1.1 Scientific Method, States & Properties of Matter",
      titleAr: "المنهج العلمي، حالات المادة، والخواص الفيزيائية والكيميائية",
      source: "Lectures Slides 1–9 | Zumdahl §1.2",
      arExplanation:
        "ببساطة كده: الكيمياء هي علم دراسة <strong>المادة (Matter)</strong> — يعني أي حاجة ليها كتلة وبتشغل حيز من الفراغ — والتغيرات اللي بتحصلها.<br/>" +
        "• في المنهج العلمي، فرّق كويس بين حاجتين بيتلخبط فيهم ناس كتير: <strong>القانون (Natural Law)</strong> بيوصف <em>إيه اللي بيحصل</em> في الطبيعة (زي قانون بقاء الكتلة)، أما <strong>النظرية (Theory)</strong> فبتفسّر <em>ليه وإزاي</em> ده بيحصل (زي نظرية دالتون الذرية) — وخلي بالك النظرية عمرها ما تترقّى وتبقى قانون!<br/>" +
        "• أي خاصية أو تغيّر في المادة نوعين: <strong>فيزيائي (Physical)</strong> بيغيّر الشكل أو الحالة بس من غير ما يغيّر التركيب الكيميائي (زي انصهار الثلج أو ذوبان الملح في المية — المية لسه H₂O)، و<strong>كيميائي (Chemical)</strong> بينتج مادة جديدة تماماً بتركيب مختلف (زي صدأ الحديد أو تفاعل الخارصين مع HCl أو الاحتراق).<br/>" +
        "• كمان عندنا تقسيمة مهمة حسب اعتماد الخاصية على الكمية: <strong>Intensive</strong> (مبتعتمدش على الكمية زي الكثافة ودرجة الغليان واللون)، و<strong>Extensive</strong> (بتعتمد على الكمية زي الكتلة والحجم والطول).",
      definitions: [
        { term: "Quantitative vs. Qualitative Observation", text: "A quantitative observation (measurement) ALWAYS contains both a number and a unit (e.g., 60 °C), whereas a qualitative observation has no numerical value (e.g., 'the solution is blue')." },
        { term: "Physical Change", text: "Alters the physical form or state of matter without changing its chemical identity (e.g., melting, boiling, dissolving NaCl in water, crushing)." },
        { term: "Chemical Change", text: "Converts one or more substances into new substances with different chemical compositions (e.g., rusting, combustion, Zn reacting with HCl)." },
        { term: "Intensive vs. Extensive Property", text: "Intensive properties are independent of sample size (density, temperature, melting point, color); extensive properties depend on sample size (mass, volume, length, total energy)." }
      ],
      table: {
        headers: ["State of Matter", "Shape", "Volume", "Compressibility", "Particle Packing"],
        rows: [
          ["Solid (s)", "Fixed (definite)", "Fixed (definite)", "Virtually incompressible", "Tightly packed, vibrate in fixed positions"],
          ["Liquid (l)", "Takes container shape", "Fixed (definite)", "Slightly compressible", "Close together, flow past one another"],
          ["Gas (g)", "Fills container", "Fills container", "Highly compressible", "Far apart, rapid random motion"]
        ]
      },
      examTip: {
        en: "Heating/boiling water with a Bunsen burner is a PHYSICAL change producing H₂O(g) steam — NOT decomposing it into H₂ and O₂!",
        ar: "غليان الماء أو ذوبان الملح في الماء دايماً تغير فيزيائي (Physical)، مش كيميائي!"
      }
    },
    {
      id: "ch1-class",
      titleEn: "1.2 Classification of Matter & Separation Techniques",
      titleAr: "تصنيف المادة (عناصر، مركبات، مخاليط) وطرق الفصل",
      source: "Lectures Slides 10–12 | Zumdahl §1.1 & §1.10",
      arExplanation:
        "عشان متتلخبطش في أي سؤال تصنيف، اسأل نفسك سؤالين بالترتيب:<br/>" +
        "<strong>1) هل المادة تركيبها ثابت ولا ممكن يختلف؟</strong><br/>" +
        "• لو ثابت → <strong>مادة نقية (Pure Substance)</strong>: لو نوع واحد من الذرات تبقى <strong>عنصر (Element)</strong> حتى لو جزيء ثنائي زي H₂ أو O₂ أو O₃؛ ولو عنصرين أو أكتر متحدين كيميائياً بنسبة ثابتة تبقى <strong>مركب (Compound)</strong> زي H₂O وNaCl.<br/>" +
        "• لو مكونة من مادتين أو أكتر مختلطين فيزيائياً بدون تفاعل → <strong>مخلوط (Mixture)</strong>: لو شكله واحد ومتجانس (محلول Solution زي الهواء، المية بملح، سبيكة النحاس الأصفر Brass) يبقى <strong>Homogeneous</strong>؛ ولو تقدر تميّز مكوناته أو طبقاته (زي رمل في مية أو زيت ومية) يبقى <strong>Heterogeneous</strong>.<br/>" +
        "<strong>2) طرق فصل المخاليط (فيزيائية):</strong> الترشيح (Filtration) لفصل صلب غير ذائب، التقطير (Distillation) لفصل سوائل باختلاف التطاير/الغليان (Volatility)، والكروماتوجرافيا (Chromatography) باختلاف الانجذاب للطور المتحرك والثابت.",
      definitions: [
        { term: "Element", text: "A pure substance made of only one kind of atom; cannot be broken down chemically into simpler substances (e.g., Fe, H₂, S₈)." },
        { term: "Compound", text: "A pure substance composed of two or more different elements chemically combined in fixed whole-number ratios (e.g., NaCl, H₂O, CO₂)." },
        { term: "Homogeneous Mixture (Solution)", text: "Uniform composition throughout with visibly indistinguishable parts (e.g., air, salt water, brass alloy)." },
        { term: "Heterogeneous Mixture", text: "Non-uniform composition with visibly distinct regions or phases (e.g., sand in water, oil and water, granite)." },
        { term: "Distillation", text: "A physical separation technique based on differences in volatility (boiling points) of components in a mixture." }
      ],
      examTip: {
        en: "Watch the classic trap: H₂, O₂, and S₈ are ELEMENTS (only 1 kind of atom), while air and brass are HOMOGENEOUS MIXTURES (not compounds)!",
        ar: "فخ متكرر جداً: H₂ عنصر مش مركب، والهواء والنحاس الأصفر (Brass) مخاليط متجانسة مش مركبات!"
      }
    },
    {
      id: "ch1-si",
      titleEn: "1.3 SI Units, Metric Prefixes, Mass vs. Weight & Conversions",
      titleAr: "النظام الدولي SI، البادئات المترية، الكتلة والوزن، وتحويل الوحدات",
      source: "Lectures Slides 13–18 | Zumdahl §1.3 & §1.7",
      arExplanation:
        "في الكيمياء كل رقم من غير وحدة مالوش معنى! النظام الدولي (SI) فيه <strong>7 وحدات أساسية فقط</strong>، وأشهر فخ في الامتحانات إن الوحدة الأساسية للكتلة هي <strong>الكيلوجرام (kg)</strong> مش الجرام (g)، وإن <strong>اللتر (L)</strong> و<strong>السعر (calorie)</strong> مش وحدات أساسية في SI!<br/>" +
        "• فرّق كمان بين <strong>الكتلة (Mass)</strong> و<strong>الوزن (Weight)</strong>: الكتلة مقياس القصور الذاتي وكمية المادة وبتفضل ثابتة في أي مكان في الكون، أما الوزن فهو قوة جذب الجاذبية وبيتغير على القمر (بيقل للسدس).<br/>" +
        "• في تحويل الوحدات (Dimensional Analysis): لو بتحوّل <strong>مساحة (m² → cm²)</strong> لازم تربع معامل التحويل، ولو بتحوّل <strong>حجم (m³ → mm³)</strong> لازم تكعّبه! يعني 1 m³ = (10³ mm)³ = 10⁹ mm³.",
      definitions: [
        { term: "Mass vs. Weight", text: "Mass is the measure of an object's resistance to change in motion (inertia) and stays constant everywhere; weight is the gravitational force on an object and changes on the Moon." },
        { term: "SI Base Unit of Mass", text: "The kilogram (kg) — NOT the gram! The SI unit of energy is the joule (J), NOT the calorie; volume (m³) and liter (L) are derived/non-SI." },
        { term: "Density (d = m / V)", text: "An intensive property defined as mass per unit volume (commonly g/cm³ or g/mL for solids/liquids, g/L for gases). Note: 1 mL = 1 cm³." }
      ],
      table: {
        headers: ["Prefix", "Symbol", "Factor", "Example"],
        rows: [
          ["Tera", "T", "10¹²", "1 Tm = 10¹² m"],
          ["Giga", "G", "10⁹", "1 GHz = 10⁹ Hz"],
          ["Mega", "M", "10⁶", "1 Mg = 10⁶ g"],
          ["Kilo", "k", "10³", "1 km = 10³ m"],
          ["Deci", "d", "10⁻¹", "10 dm = 1 m (0.1 m)"],
          ["Centi", "c", "10⁻²", "100 cm = 1 m (0.01 m)"],
          ["Milli", "m", "10⁻³", "1000 mL = 1 L"],
          ["Micro", "μ", "10⁻⁶", "1 μL = 10⁻⁶ L"],
          ["Nano", "n", "10⁻⁹", "1 nm = 10⁻⁹ m (visible light)"],
          ["Pico", "p", "10⁻¹²", "1 pm = 10⁻¹² m (atomic radii)"],
          ["Femto", "f", "10⁻¹⁵", "1 fs = 10⁻¹⁵ s"]
        ]
      },
      warning: {
        en: "NEVER reverse prefix ratios! 1 kg = 10³ g (so 1 g = 10⁻³ kg, NOT 10³ kg), and 100 cg = 1 g (NOT 1 cg = 100 g).",
        ar: "إياك تعكس التحويل: الكبيرة بتساوي رقم موجب × الصغيرة (1 kg = 10³ g)، يعني 1 g = 10⁻³ kg!"
      }
    },
    {
      id: "ch1-uncertainty",
      titleEn: "1.4 Uncertainty in Measurement: Accuracy, Precision & Errors",
      titleAr: "عدم اليقين في القياس: الدقة (Accuracy) والإحكام (Precision) والأخطاء",
      source: "Lectures Slides 19–21 | Zumdahl §1.4",
      arExplanation:
        "أي قياس في المعمل بيكون فيه نسبة عدم يقين (Uncertainty) بتعتمد على حاجتين: <strong>حدود الجهاز + مهارة الشخص اللي بيقرأ</strong>. القاعدة الذهبية لقراءة أي تدريج: بنكتب كل الأرقام المؤكدة + <strong>رقم واحد فقط تقديري (uncertain digit)</strong> — يعني لو المخبار المدرج مقسّم كل 1 mL بتقراه لـ 0.1 mL!<br/>" +
        "• <strong>Accuracy (الدقة):</strong> مدى قرب قياسك من القيمة الحقيقية (إصابة مركز الهدف).<br/>" +
        "• <strong>Precision (الإحكام):</strong> مدى تقارب القراءات المتكررة من بعضها (Reproducibility) — ممكن القراءات تكون قريبة جداً من بعض (Precise) لكن بعيدة عن القيمة الحقيقية (Inaccurate) بسبب <strong>خطأ نظامي (Systematic error)</strong> زي ميزان مش متعاير.<br/>" +
        "• <strong>Random error (الخطأ العشوائي):</strong> تشتت في كل الاتجاهات (مرة فوق ومرة تحت) بيقلّل الإحكام.",
      definitions: [
        { term: "Accuracy", text: "The agreement of a particular measured value with the true (accepted) value." },
        { term: "Precision", text: "The degree of agreement among several repeated measurements of the same quantity (reproducibility)." },
        { term: "Random Error", text: "An error that has an equal probability of being high or low; scatters measurements and degrades precision." },
        { term: "Systematic Error", text: "An error that occurs in the SAME direction each time (e.g., miscalibrated balance); shifts all readings away from the true value, degrading accuracy while readings may stay precise." }
      ],
      examTip: {
        en: "An analytical balance (±0.0001 g) is more PRECISE than a pan balance (±0.1 g) because its repeated readings have far smaller deviations and more significant figures.",
        ar: "الميزان التحليلي (±0.0001 g) أكثر إحكاماً (Precise) من الميزان العادي (±0.1 g) لأن قراءاته المتكررة أقرب لبعض بكتير."
      }
    },
    {
      id: "ch1-sigfigs",
      titleEn: "1.5 Significant Figures, Rounding & Mixed Arithmetic Rules",
      titleAr: "الأرقام المعنوية (Significant Figures) وقواعد التقريب والحسابات",
      source: "Lectures Slides 22–28 | Zumdahl §1.5",
      arExplanation:
        "دي من أضمن درجات شابتر 1 لو ركّزت في 3 قواعد للأصفار وقاعدتين للحسابات:<br/>" +
        "<strong>أولاً — عدّ الأرقام المعنوية:</strong><br/>" +
        "1) كل الأرقام غير الصفرية (1–9) معنوية دايماً.<br/>" +
        "2) <strong>أصفار الشمال (Leading zeros)</strong> زي <span class='mono'>0.0045</span> <strong>عمرها ما تتعد</strong> (دول بس لتحديد العلامة → رقمين معنويين).<br/>" +
        "3) <strong>أصفار النص (Captive zeros)</strong> زي <span class='mono'>105.002</span> <strong>بتتعد دايماً</strong>.<br/>" +
        "4) <strong>أصفار اليمين (Trailing zeros)</strong>: لو فيه <strong>علامة عشرية</strong> (<span class='mono'>3.1400</span> أو <span class='mono'>1230.</span>) <strong>تتعد</strong>؛ لو مفيش علامة عشرية (<span class='mono'>165,000</span>) <strong>مبتتعدش</strong> (الأفضل تكتبها بالصورة العلمية <span class='mono'>1.65 × 10⁵</span>).<br/>" +
        "5) <strong>الأرقام الدقيقة (Exact numbers)</strong> زي العدّ (3 تفاحات) أو التعريفات (1 km = 1000 m) ليها عدد لا نهائي من الأرقام المعنوية ومبتحدّدش الناتج!<br/>" +
        "<strong>ثانياً — قواعد الحسابات (إياك تخلط بينهم!):</strong><br/>" +
        "• <strong>الضرب والقسمة (× و ÷):</strong> الناتج ياخد <strong>أقل عدد أرقام معنوية (fewest sig figs)</strong>.<br/>" +
        "• <strong>الجمع والطرح (+ و −):</strong> الناتج ياخد <strong>أقل عدد خانات عشرية (fewest decimal places)</strong>!<br/>" +
        "• <strong>قاعدة التقريب للزوجي (Round-to-even في المحاضرات):</strong> لو الجزء المحذوف 50 بالظبط، لو الرقم اللي قبله <strong>فردي</strong> نزوّده 1 (<span class='mono'>2.5350 → 2.54</span>)، ولو <strong>زوجي</strong> نسيبه زي ما هو (<span class='mono'>2.5250 → 2.52</span>).",
      definitions: [
        { term: "Multiplication / Division Rule", text: "The result has the SAME number of SIGNIFICANT FIGURES as the least precise measurement (fewest s.f.)." },
        { term: "Addition / Subtraction Rule", text: "The result has the SAME number of DECIMAL PLACES as the least precise measurement (fewest d.p.)." },
        { term: "Mixed Operations Rule", text: "Follow order of operations (parentheses, ×/÷, then +/−). Track the last significant digit after each step, but do NOT round off until the very final step to avoid rounding error." }
      ],
      warning: {
        en: "Course Errata Alert (Lectures Slide 27): 0.01208 ÷ 0.236 = 0.0512 (5.12 × 10⁻²), NOT 0.512 (5.12 × 10⁻¹)!",
        ar: "تنبيه غلطة طباعة في سلايد 27: ناتج 0.01208 ÷ 0.236 هو 0.0512 (أس −2) مش 0.512!"
      }
    }
  ],

  quickSummary: [
    { en: "Law = WHAT happens; Theory = WHY it happens (a theory NEVER turns into a law).", ar: "القانون بيوصف إيه اللي بيحصل، والنظرية بتفسّر ليه (النظرية عمرها ما تبقى قانون)." },
    { en: "Pure substances = Elements (1 atom type: H₂, Fe) & Compounds (fixed ratio: NaCl). Mixtures = Homogeneous (air, brass, salt water) & Heterogeneous (sand + water).", ar: "النقي: عنصر (نوع ذرات واحد حتى لو H₂) أو مركب (NaCl). المخلوط: متجانس (هواء، سبيكة Brass) أو غير متجانس." },
    { en: "7 SI Base Units: m, kg (NOT g!), s, K, mol, A, cd. Calorie & liter are NOT SI base units.", ar: "الوحدة الأساسية للكتلة هي kg مش g؛ واللتر والسعر مش وحدات أساسية في SI." },
    { en: "Mass is constant everywhere (inertia); Weight depends on gravity (changes on the Moon).", ar: "الكتلة ثابتة في أي مكان، أما الوزن فبيتغير على القمر." },
    { en: "Accuracy = closeness to true value (hurt by systematic error). Precision = reproducibility among readings (hurt by random error).", ar: "Accuracy قرب من الحقيقة (يضربها الخطأ النظامي)؛ Precision تقارب القراءات (يضربها الخطأ العشوائي)." },
    { en: "Sig Figs: Leading zeros NEVER count; captive zeros ALWAYS count; trailing zeros count ONLY if a decimal point is present.", ar: "أصفار الشمال لأ، أصفار النص آه، أصفار اليمين آه بشرط وجود علامة عشرية." },
    { en: "× / ÷ → fewest sig figs.  + / − → fewest decimal places.  Area/Volume conversions → square or cube the factor!", ar: "في الضرب والقسمة أقل أرقام معنوية؛ في الجمع والطرح أقل خانات عشرية؛ وفي المساحة/الحجم نربع/نكعّب معامل التحويل." }
  ],

  comparisons: [
    { pair: "Law vs. Theory", first: "Law: concise summary of observed behavior (WHAT happens)", second: "Theory: explanatory model of nature (WHY/HOW it happens)" },
    { pair: "Physical vs. Chemical Change", first: "Physical: same chemical composition (melting, boiling, dissolving)", second: "Chemical: new substances formed (burning, rusting, Zn + HCl)" },
    { pair: "Intensive vs. Extensive", first: "Intensive: independent of amount (density, T, b.p., color)", second: "Extensive: depends on amount (mass, volume, length)" },
    { pair: "Accuracy vs. Precision", first: "Accuracy: closeness to true value (affected by systematic error)", second: "Precision: agreement among repeated trials (affected by random error)" },
    { pair: "Sig Figs: (+/−) vs. (×/÷)", first: "Addition/Subtraction: keep fewest DECIMAL PLACES", second: "Multiplication/Division: keep fewest SIGNIFICANT FIGURES" }
  ],

  formulas: [
    {
      eq: "d = m / V",
      nameEn: "Density Formula",
      nameAr: "قانون الكثافة",
      source: "Lectures Slide 17",
      symbols: [
        { sym: "d", meaning: "Density (intensive property)", unit: "g/cm³ or g/mL" },
        { sym: "m", meaning: "Mass of sample", unit: "g or kg" },
        { sym: "V", meaning: "Volume (1 mL = 1 cm³)", unit: "mL, cm³, or L" }
      ],
      noteAr: "الكثافة خاصية مركّزة (Intensive) لا تتغير بتغير حجم العينة."
    },
    {
      eq: "T(K) = T(°C) + 273.15",
      nameEn: "Kelvin–Celsius Temperature Conversion",
      nameAr: "التحويل بين السيليزيوس والكلفن",
      source: "Lectures Slide 16 | Zumdahl §1.8",
      symbols: [
        { sym: "T(K)", meaning: "Absolute temperature (SI base unit)", unit: "K (no ° sign)" },
        { sym: "T(°C)", meaning: "Celsius temperature", unit: "°C" }
      ],
      noteAr: "في قوانين الغازات والحرارة دايماً حوّل إلى كلفن بإضافة 273.15."
    },
    {
      eq: "T(°F) = (9/5) T(°C) + 32",
      nameEn: "Fahrenheit–Celsius Conversion",
      nameAr: "التحويل بين الفهرنهايت والسيليزيوس",
      source: "Zumdahl §1.8",
      symbols: [
        { sym: "T(°F)", meaning: "Fahrenheit temperature", unit: "°F" },
        { sym: "T(°C)", meaning: "Celsius temperature", unit: "°C" }
      ],
      noteAr: "9/5 و32 أرقام دقيقة (Exact) لا تحدّد عدد الأرقام المعنوية."
    },
    {
      eq: "1 m³ = (10³ mm)³ = 10⁹ mm³",
      nameEn: "Cubic / Area Dimensional Analysis",
      nameAr: "تحويل المساحات والحجوم",
      source: "Zumdahl Ch.1 Q45–46",
      symbols: [
        { sym: "Area (L²)", meaning: "Square the linear conversion factor", unit: "m², cm², in²" },
        { sym: "Volume (L³)", meaning: "Cube the linear conversion factor", unit: "m³, cm³, mm³" }
      ],
      noteAr: "لو نسيت تربع في المساحة أو تكعّب في الحجم هتطلعلك إحدى الإجابات الفخ في الاختيارات!"
    }
  ],

  problems: [
    {
      typeEn: "Mixed Significant-Figures Calculation",
      typeAr: "مسألة عمليات حسابية مختلطة بالأرقام المعنوية",
      source: "Zumdahl Ch.1 Q107",
      howToSpotAr: "لما تلاقي جمع/طرح مع ضرب/قسمة في نفس السؤال ويطلب الناتج بالـ correct significant figures.",
      howToSpotEn: "Look for both +/− and ×/÷ in one expression asking for 'correct significant figures'.",
      questionEn: "Calculate 5.1234 + (0.033 ÷ 1.650) and report the result to the correct number of significant figures.",
      steps: [
        "Step 1 (Order of operations — Division first): 0.033 (2 s.f.) ÷ 1.650 (4 s.f.) = 0.020.",
        "Step 2 (Track precision): Fewest sig figs in division = 2 s.f., so 0.020 is precise to 3 decimal places (thousandths).",
        "Step 3 (Addition — Fewest decimal places): 5.1234 (4 d.p.) + 0.020 (3 d.p.) = 5.1434.",
        "Step 4 (Final rounding): Round to 3 decimal places → 5.143."
      ],
      finalAnswer: "5.143"
    },
    {
      typeEn: "Metric Prefix Chain Conversion (nm → cm)",
      typeAr: "تحويل بادئات مترية متتالية (نانومتر إلى سنتيمتر)",
      source: "Zumdahl Ch.1 Q109",
      howToSpotAr: "تحويل بين بادئتين مختلفتين (مثلاً nm إلى cm أو mg إلى kg)؛ عدّي دايماً على الوحدة الأساسية (m أو g) في النص.",
      howToSpotEn: "Converting between two prefixed units: always bridge through the base unit (m, g, L).",
      questionEn: "A wavelength of red light is measured at 655 nm. Express this wavelength in centimetres (cm).",
      steps: [
        "Step 1: Convert nm to base unit m using 1 nm = 10⁻⁹ m: 655 nm × (10⁻⁹ m / 1 nm) = 6.55 × 10⁻⁷ m.",
        "Step 2: Convert m to cm using 1 m = 10² cm: (6.55 × 10⁻⁷ m) × (10² cm / 1 m) = 6.55 × 10⁻⁵ cm.",
        "Step 3: Check sig figs — 655 has 3 s.f., so report 6.55 × 10⁻⁵ cm (3 s.f.)."
      ],
      finalAnswer: "6.55 × 10⁻⁵ cm"
    },
    {
      typeEn: "Volume Unit Conversion (Cubic Factor)",
      typeAr: "تحويل وحدات الحجم التكعيبية",
      source: "Zumdahl Ch.1 Q45",
      howToSpotAr: "لما تلاقي أس ³ فوق الوحدة (m³, cm³, mm³) — كعّب الرقم والوحدة مع بعض!",
      howToSpotEn: "Whenever units are cubed (m³, cm³, mm³), cube the entire conversion factor.",
      questionEn: "Convert 44.7 m³ to mm³.",
      steps: [
        "Step 1: Write the linear relation: 1 m = 10³ mm.",
        "Step 2: Cube both sides: 1 m³ = (10³ mm)³ = 10⁹ mm³.",
        "Step 3: Multiply: 44.7 m³ × (10⁹ mm³ / 1 m³) = 44.7 × 10⁹ mm³ = 4.47 × 10¹⁰ mm³."
      ],
      finalAnswer: "4.47 × 10¹⁰ mm³"
    }
  ],

  mistakes: [
    {
      wrong: "Treating 'gram' or 'liter' as SI base units.",
      right: "SI base unit of mass is KILOGRAM (kg); volume is derived (m³), not liter.",
      arTip: "خلي بالك: الـ gram والـ liter مش وحدات أساسية في SI؛ الوحدة الأساسية للكتلة هي kg، والحجم كمية مشتقة ووحدته m³.",
      source: "Zumdahl Ch.1 Q103–104"
    },
    {
      wrong: "Counting leading zeros as significant (e.g., saying 0.05 has 2 or 3 s.f.).",
      right: "Leading zeros NEVER count: 0.05 has ONLY 1 significant figure!",
      arTip: "الأصفار اللي قبل أول رقم مش صفر مبتتحسبش significant figures؛ عشان كده 0.05 فيه رقم معنوي واحد بس.",
      source: "Zumdahl Ch.1 Q38 & Q40"
    },
    {
      wrong: "Using fewest sig figs for addition/subtraction (e.g., 12.11 + 18.0 = 30.1 → ok by chance, but 87.7 + 73.841 = 161.5 has 4 s.f., NOT 3!).",
      right: "Addition/subtraction ALWAYS uses fewest DECIMAL PLACES, which can increase or decrease total sig figs!",
      arTip: "في الجمع والطرح قرّب على أقل عدد خانات عشرية، مش أقل عدد significant figures؛ وبعدها احسب الأرقام المعنوية من جديد.",
      source: "Zumdahl Ch.1 Q33–34 & Q108"
    },
    {
      wrong: "Forgetting to square/cube unit conversion factors in area/volume problems (e.g., 1 m³ = 10³ mm³).",
      right: "1 m³ = (10³)³ mm³ = 10⁹ mm³, and 1 in² = (2.54)² cm² = 6.4516 cm².",
      arTip: "لو بتحوّل مساحة أو حجم، ارفع معامل التحويل لنفس الأس: تربيع للمساحة وتكعيب للحجم؛ مثلاً 1 m³ = 10⁹ mm³.",
      source: "Zumdahl Ch.1 Q45–46"
    }
  ],

  quiz: [
    {
      id: "ch1-q1",
      topicId: "ch1-class",
      source: "Final Revision F4 Q1",
      questionEn: "Which of the following is classified as a PURE COMPOUND?",
      options: ["O₂ gas", "Salt water", "NaCl crystals", "Brass alloy"],
      correctIndex: 2,
      whyRightEn: "NaCl is a pure substance made of two different elements (Na and Cl) chemically combined in a fixed 1:1 ratio.",
      whyRightAr: "NaCl مادة نقية متكونة من عنصرين مختلفين بنسبة ثابتة (مركب).",
      whyWrong: [
        "An O₂ molecule has two atoms, but both are oxygen, so O₂ is a molecular element. A compound must contain at least two different elements. (O₂ جزيء من ذرتين أكسجين، لكنه عنصر جزيئي مش مركب؛ المركب لازم يضم عنصرين مختلفين على الأقل.)",
        "Salt water is a homogeneous mixture whose composition can vary. (مخلوط متجانس)",
        null,
        "Brass (Cu–Zn) is an alloy (homogeneous mixture). (سبيكة/مخلوط متجانس)"
      ]
    },
    {
      id: "ch1-q2",
      topicId: "ch1-si",
      source: "Zumdahl Ch.1 Q6",
      questionEn: "Which of the following metric relationships is INCORRECT?",
      options: ["1 μL = 10⁻⁶ L", "1 g = 10³ kg", "10³ mL = 1 L", "10 dm = 1 m"],
      correctIndex: 1,
      whyRightEn: "1 kg = 10³ g, so 1 g = 10⁻³ kg, NOT 10³ kg!",
      whyRightAr: "الكيلوجرام أكبر من الجرام بـ 1000 مرة، إذن 1 g = 10⁻³ kg مش 10³ kg.",
      whyWrong: [
        "Correct: micro = 10⁻⁶. (صحيحة)",
        null,
        "Correct: milli = 10⁻³ so 1000 mL = 1 L. (صحيحة)",
        "Correct: deci = 10⁻¹ so 10 dm = 1 m. (صحيحة)"
      ]
    },
    {
      id: "ch1-q3",
      topicId: "ch1-uncertainty",
      source: "Zumdahl Ch.1 Q18",
      questionEn: "A standard 1.000-g mass is weighed three times giving 1.201 g, 1.202 g, and 1.200 g. The balance is:",
      options: [
        "Both accurate and precise",
        "Accurate but imprecise",
        "Precise but inaccurate",
        "Neither accurate nor precise"
      ],
      correctIndex: 2,
      whyRightEn: "The three trials agree within ±0.001 g (high precision), but their average (1.201 g) is far from the true 1.000 g (inaccurate due to systematic error).",
      whyRightAr: "القراءات قريبة جداً من بعضها (إحكام عالي Precise) لكنها بعيدة عن القيمة الحقيقية 1.000 g (غير دقيقة Inaccurate).",
      whyWrong: [
        "Not accurate — off by +0.201 g from 1.000 g. (مش دقيقة)",
        "Backwards! (معكوسة)",
        null,
        "It IS precise (±0.001 g scatter). (الإحكام عالي)"
      ]
    },
    {
      id: "ch1-q4",
      topicId: "ch1-sigfigs",
      source: "Zumdahl Ch.1 Q37",
      questionEn: "How many significant figures are in the measured value 0.04560700?",
      options: ["4", "5", "7", "9"],
      correctIndex: 2,
      whyRightEn: "Leading zeros (0.0) do not count; starting from 4: 4, 5, 6, 0, 7, 0, 0 → 7 significant figures.",
      whyRightAr: "بنستبعد الصفرين على الشمال ونعد من أول الـ 4 (أصفار النص واليمين بعد العلامة بتتعد) = 7 أرقام معنوية.",
      whyWrong: [
        "4 ignored all zeros. (تجاهل كل الأصفار)",
        "5 dropped the two significant trailing zeros after the decimal point. (نسي الصفرين في الآخر)",
        null,
        "9 wrongly counted the two leading zeros! (عدّ أصفار الشمال!)"
      ]
    },
    {
      id: "ch1-q5",
      topicId: "ch1-sigfigs",
      source: "Zumdahl Ch.1 Q35",
      questionEn: "Using the rules of significant figures, calculate (6.167 + 68) / 5.10:",
      options: ["14.5", "15", "14.54", "16"],
      correctIndex: 1,
      whyRightEn: "Step 1 — Add: 6.167 + 68 = 74.167. Since 68 is given to the ones place, keep 74.167 as guard digits during the calculation; the rounded sum is 74 (2 s.f.). Step 2 — Divide: 74.167 / 5.10 = 14.54. Step 3 — The final result has 2 s.f. (from 74), so 14.54 rounds to 15.",
      whyRightAr: "١) نجمع: 6.167 + 68 = 74.167. بما إن 68 لحد الآحاد، نحتفظ بـ74.167 كأرقام حارسة أثناء الحساب، لكن مجموعنا المقرّب هو 74 (رقمين معنويين). ٢) نقسم: 74.167 ÷ 5.10 = 14.54. ٣) الناتج برقمين معنويين، فـ14.54 تتقرّب إلى 15.",
      whyWrong: [
        "14.5 has 3 s.f., forgetting that 68 limited the numerator to 2 s.f.! (نسي إن البسط رقمين معنويين بس)",
        null,
        "14.54 keeps 4 s.f., far too precise. (زيادة في الأرقام)",
        "14.54 rounds to 15, not 16. (14.54 تتقرّب لـ 15 مش 16)"
      ]
    },
    {
      id: "ch1-q6",
      topicId: "ch1-matter",
      source: "Zumdahl Ch.1 Q5 & Q110",
      questionEn: "Which separation technique separates components based on volatility, and can a theory ever become a law?",
      options: [
        "Filtration; Yes",
        "Distillation; No",
        "Distillation; Yes",
        "Chromatography; No"
      ],
      correctIndex: 1,
      whyRightEn: "Distillation separates based on volatility (boiling point differences), and a theory NEVER becomes a law (they have different scientific functions).",
      whyRightAr: "التقطير (Distillation) بيعتمد على اختلاف التطاير، والنظرية عمرها ما تتحول لقانون (No).",
      whyWrong: [
        "Filtration separates insoluble solids by size, and theories don't become laws. (الاتنين غلط)",
        null,
        "A theory explains WHY and never becomes a law. (النظرية مبتبقاش قانون)",
        "Chromatography separates by differential affinity/partitioning, not volatility. (الكروماتوجرافيا مش بالتطاير)"
      ]
    }
  ]
};


/* =========================================================
   CHAPTER 2: ATOMS, MOLECULES, IONS & STOICHIOMETRY
   ========================================================= */
window.CHEM_DATA.chapters.ch2 = {
  id: "ch2",
  number: 2,
  icon: "⚛️",
  color: "#1d4ed8",
  titleEn: "Chapter 2: Atoms, Molecules, Ions & Stoichiometry",
  titleAr: "شابتر 2: الذرات، النظائر، المول، والحسابات الكيميائية",
  shortTitleEn: "Ch. 2: Atoms & Mole",
  shortTitleAr: "شابتر 2 (الذرات والمول)",
  subtitleEn: "Dalton's laws, subatomic discoveries, isotopes & average atomic mass, nomenclature, the mole, balancing, limiting reagent & % yield.",
  subtitleAr: "قوانين دالتون، اكتشافات الذرة، النظائر والكتلة الذرية المتوسطة، التسمية، المول، وزن المعادلات، المتفاعل المحدد، ونسبة المردود.",

  objectivesAr: [
    "التمييز بين قوانين الكيمياء الأساسية الثلاثة: بقاء الكتلة (Lavoisier)، النسب الثابتة (Proust)، والنسب المتضاعفة (Dalton).",
    "ربط كل عالم باكتشافه وتجربته: Thomson (الإلكترون)، Millikan (شحنة الإلكترون)، Rutherford (النواة)، Chadwick (النيوترون).",
    "حساب البروتونات والنيوترونات والإلكترونات لأي نظير أو أيون، وحساب الكتلة الذرية المتوسطة أو كتلة/نسبة نظير مجهول.",
    "إتقان تحويلات المول والكتلة وعدد الجسيمات (N = n Nₐ) وإيجاد الصيغة الأولية والجزيئية.",
    "وزن المعادلات وحل مسائل المتفاعل المحدد (Limiting Reagent) والكمية الفائضة ونسبة المردود (% Yield)."
  ],
  objectivesEn: [
    "Apply Conservation of Mass, Definite Proportions, Multiple Proportions, and Dalton's atomic postulates.",
    "Connect classic atomic experiments (Thomson, Millikan, Rutherford, Chadwick) to subatomic particles.",
    "Determine protons, neutrons, and electrons in isotopes/ions and compute weighted average atomic masses.",
    "Perform mole–mass–particle conversions, percent composition, and empirical/molecular formula determinations.",
    "Balance equations and solve limiting-reagent, excess-reactant, and percent-yield stoichiometry problems."
  ],

  lessons: [
    {
      id: "ch2-dalton",
      titleEn: "2.1 Fundamental Chemical Laws & Dalton's Atomic Theory",
      titleAr: "القوانين الكيميائية الأساسية ونظرية دالتون الذرية",
      source: "Lectures Slides 35–41 | Zumdahl §2.2–2.3",
      arExplanation:
        "قبل ما نعرف الذرة من جوه، التلات قوانين دول هما أساس الكيمياء الحديثة:<br/>" +
        "1) <strong>قانون بقاء الكتلة (Lavoisier):</strong> الكتلة لا تفنى ولا تستحدث — مجموع كتل المتفاعلات = مجموع كتل النواتج (بما فيها أي متفاعل فائض متبقي!).<br/>" +
        "2) <strong>قانون النسب الثابتة (Proust — Definite Proportions):</strong> أي عينة نقية من <em>نفس المركب</em> (مثلاً H₂O أو خام الجالينا PbS) دايماً ليها نفس نسب الكتل مهما كان مصدرها.<br/>" +
        "3) <strong>قانون النسب المتضاعفة (Dalton — Multiple Proportions):</strong> لازم يكون عندك <em>مركبين مختلفين من نفس العنصرين بالظبط</em> (زي NO وNO₂، أو SO وSO₂، أو H₂O وH₂O₂) — ساعتها كتل العنصر التاني المتحدة مع كتلة ثابتة من الأول تكون بنسبة أعداد صحيحة بسيطة.<br/>" +
        "• خلي بالك في فروض دالتون: <strong>فرضين اتعدّلوا</strong> في النظرية الحديثة (إن كل ذرات العنصر متطابقة → غلط بسبب <strong>النظائر</strong>؛ وإن الذرة لا تنقسم مطلقاً → غلط في التفاعلات <strong>النووية</strong>، لكن في التفاعلات الكيميائية العادية لسه صح!).",
      definitions: [
        { term: "Law of Conservation of Mass (Lavoisier)", text: "Total mass of materials is unaffected by a chemical change (mass before = mass after)." },
        { term: "Law of Definite Proportions (Proust)", text: "A given pure compound always contains exactly the same proportion of elements by mass regardless of source." },
        { term: "Law of Multiple Proportions (Dalton)", text: "When TWO elements form a series of compounds, the mass ratios of the second element combining with 1 g of the first can be reduced to small whole numbers (e.g., CO vs CO₂, SO vs SO₂)." },
        { term: "Avogadro's Hypothesis", text: "At the same temperature and pressure, equal volumes of different gases contain equal numbers of particles." }
      ],
      examTip: {
        en: "To spot a Law of Multiple Proportions pair in MCQs, check that BOTH compounds contain the EXACT SAME TWO elements (e.g., NO & NO₂ ✓; CO & CaCO₃ ✗).",
        ar: "عشان تختار زوج النسب المتضاعفة في ثانية: لازم المركبين يكونوا من نفس العنصرين بالظبط من غير أي عنصر تالت!"
      }
    },
    {
      id: "ch2-discoveries",
      titleEn: "2.2 Discovery of Subatomic Particles & Nuclear Atom",
      titleAr: "اكتشاف الإلكترون والنواة والنيوترون وتركيب الذرة",
      source: "Lectures Slides 42–55 | Zumdahl §2.4",
      arExplanation:
        "احفظ جدول الـ 4 علماء دول زي اسمك عشان بيجي منهم سؤال مضمون كل سنة:<br/>" +
        "• <strong>J. J. Thomson (1897):</strong> أنبوبة أشعة الكاثود (Cathode-ray tube) ← اكتشف <strong>الإلكترون</strong> السالب وقاس نسبة شحنته لكتلته (e/m)، واقترح نموذج فطيرة البرقوق (Plum-pudding).<br/>" +
        "• <strong>R. A. Millikan (1909):</strong> تجربة قطرة الزيت (Oil-drop) ← قاس <strong>شحنة الإلكترون</strong> الدقيقة (−1.602 × 10⁻¹⁹ C) ومنها اتحسبت كتلته (9.11 × 10⁻³¹ kg).<br/>" +
        "• <strong>Ernest Rutherford (1911):</strong> تجربة رقاقة الذهب وجسيمات ألفا (α = He²⁺) ← <strong>هدم نموذج طومسون</strong>! لأن معظم ألفا عدّت مستقيمة (معظم الذرة فراغ)، ونسبة ضئيلة جداً انحرفت بشدة أو ارتدت ← أثبت وجود <strong>نواة صغيرة جداً وكثيفة وموجبة الشحنة</strong>.<br/>" +
        "• <strong>James Chadwick (1932):</strong> قصف البريليوم بجسيمات ألفا ← اكتشف <strong>النيوترون</strong> المتعادل.",
      definitions: [
        { term: "Rutherford's Key Conclusion", text: "An atom is mostly empty space (atomic diameter ~10⁻¹⁰ m vs. nuclear diameter ~10⁻¹⁵ m, a 10⁵ ratio), with nearly all mass and all positive charge packed in a tiny dense nucleus." },
        { term: "Subatomic Masses", text: "Proton ≈ 1.0073 amu (+1); Neutron ≈ 1.0087 amu (0); Electron ≈ 0.00055 amu (−1). Protons and neutrons are ~1836× heavier than electrons." }
      ],
      table: {
        headers: ["Scientist", "Experiment", "Discovery / Result"],
        rows: [
          ["J. J. Thomson", "Cathode-ray discharge tube", "Electron (−) and charge-to-mass ratio (e/m)"],
          ["R. A. Millikan", "Oil-drop experiment", "Exact charge of electron (−1.602×10⁻¹⁹ C) → mass"],
          ["E. Rutherford", "Gold-foil α-scattering", "Tiny dense positive nucleus; atom is mostly empty space"],
          ["J. Chadwick", "α bombardment of Be", "Neutron (neutral, mass ≈ proton)"]
        ]
      }
    },
    {
      id: "ch2-isotopes",
      titleEn: "2.3 Atomic Notation, Isotopes, Ions & Average Atomic Mass",
      titleAr: "الرمز الذري، النظائر، الأيونات، وحساب الكتلة الذرية المتوسطة",
      source: "Lectures Slides 56–65 | Zumdahl §2.5–2.6 & §3.2",
      arExplanation:
        "في أي رمز ذري <strong>ᴬ_Z X^q</strong>:<br/>" +
        "• الرقم اللي تحت <strong>Z</strong> = عدد البروتونات (Atomic Number) وده اللي بيحدد <strong>هوية العنصر</strong> ومبيغيرش أبداً في التفاعلات الكيميائية!<br/>" +
        "• الرقم اللي فوق <strong>A</strong> = العدد الكتلي = بروتونات + نيوترونات ← إذن <strong>النيوترونات N = A − Z</strong>.<br/>" +
        "• <strong>الإلكترونات:</strong> في الذرة المتعادلة = Z؛ في الكاتيون الموجب (+q) بنطرح (<strong>Z − q</strong>)؛ في الأنيون السالب (−q) بنجمع (<strong>Z + q</strong>). وخلي بالك: الأيون بيتكوّن بتغيير <strong>الإلكترونات فقط</strong> مش البروتونات!<br/>" +
        "• <strong>النظائر (Isotopes):</strong> نفس Z (نفس البروتونات ونفس الخواص الكيميائية) وA مختلف (نيوترونات مختلفة). الكتلة الذرية في الجدول الدوري (زي الكربون 12.011) هي <strong>متوسط موزون</strong> لنظائر العنصر — مفيش ذرة كربون واحدة وزنها 12.011 بالظبط!",
      definitions: [
        { term: "Isotopes", text: "Atoms of the SAME element (same atomic number Z / protons) with DIFFERENT numbers of neutrons (different mass number A), e.g., ¹²₆C and ¹⁴₆C." },
        { term: "Cation vs. Anion", text: "Cations (+) form when neutral atoms LOSE electrons (typical of metals); anions (−) form when neutral atoms GAIN electrons (typical of nonmetals)." },
        { term: "Atomic Mass Unit (1 amu / u)", text: "Defined as exactly 1/12 the mass of one carbon-12 (¹²C) atom." }
      ],
      examTip: {
        en: "Always double-check what a question asks: 'in the NUCLEUS' means protons + neutrons ONLY (never electrons)! And for MCl₂ where M²⁺ has 26 e⁻, neutral M has 26 + 2 = 28 protons (Ni, NOT Fe!).",
        ar: "فخين شهيرين جداً: (1) كلمة 'في النواة' مفيهاش إلكترونات! (2) لو كاتيون M²⁺ فيه 26 إلكترون، يبقى الذرة الأصلية Z = 26 + 2 = 28 (النيكل Ni مش الحديد Fe!)."
      }
    },
    {
      id: "ch2-mole",
      titleEn: "2.4 Nomenclature, The Mole, Molar Mass & Chemical Formulas",
      titleAr: "تسمية المركبات، المول، الكتلة المولية، والصيغ الأولية والجزيئية",
      source: "Lectures Slides 66–73 | Zumdahl §2.8 & §3.3–3.7",
      arExplanation:
        "<strong>أولاً — التسمية السريعة:</strong><br/>" +
        "• مركب <strong>أيوني لفلز ثابت التكافؤ</strong> (1A, 2A, Al³⁺, Zn²⁺, Ag⁺): لا بنحط أرقام رومانية ولا بادئات (LiCl = lithium chloride مش monolithium ومش lithium(I)، وMg(OH)₂ = magnesium hydroxide مش dihydroxide!).<br/>" +
        "• مركب <strong>أيوني لفلز انتقالي</strong>: بنحط رقم روماني للشحنة (CoCl₂ = cobalt(II) chloride).<br/>" +
        "• مركب <strong>تساهمي (لافلز + لافلز)</strong>: بنستخدم البادئات اليونانية di-, tri-, tetra-, penta-, hexa-, deca- (زي P₂O₅ = diphosphorus pentoxide وP₄O₁₀ = tetraphosphorus decaoxide).<br/>" +
        "<strong>ثانياً — المول (The Mole):</strong> المول هو 'دستة الكيمياء' = <strong>6.022 × 10²³</strong> جسيم (ذرة أو جزيء أو وحدة صيغة). افتكر السلسلة الذهبية: <strong>كتلة (g) ⇄ [÷ M] ⇄ مولات (mol) ⇄ [× Nₐ] ⇄ جسيمات</strong>؛ ولو طلب ذرات عنصر جوه جزيء (زي ذرات H في NH₃ أو ذرات N في NH₄NO₃) متنساش تضرب في عدد ذرات العنصر جوه الصيغة!",
      definitions: [
        { term: "Mole (mol)", text: "The SI unit of amount of substance containing Avogadro's number (Nₐ = 6.022 × 10²³) of elementary entities — equal to the number of atoms in exactly 12 g of ¹²C." },
        { term: "Empirical vs. Molecular Formula", text: "Empirical formula gives the simplest whole-number ratio of atoms (e.g., CH₂Cl); molecular formula gives the actual number of atoms in a molecule (e.g., C₃H₆Cl₃ = 3 × CH₂Cl)." },
        { term: "Mass Percent Composition", text: "% element = (mass of element in 1 mol compound / molar mass of compound) × 100%." }
      ],
      warning: {
        en: "SulfITE is SO₃²⁻ (BaSO₃ = 217.40 g/mol), while sulfATE is SO₄²⁻ (BaSO₄ = 233.40 g/mol)! And NH₄NO₃ has TWO N atoms per formula unit!",
        ar: "ركز في النهايات والعدّ: كبريتيت (-ite) هي SO₃²⁻ وكبريتات (-ate) هي SO₄²⁻؛ وفي NH₄NO₃ فيه ذرتين نيتروجين مش واحدة!"
      }
    },
    {
      id: "ch2-stoich",
      titleEn: "2.5 Balancing Equations, Limiting Reagent & Percent Yield",
      titleAr: "وزن المعادلات، المتفاعل المحدد، الفائض، ونسبة المردود",
      source: "Lectures Slides 74–85 | Zumdahl §3.9–3.11",
      arExplanation:
        "في مسائل المعادلات الكيميائية (Stoichiometry) امشِ على 4 خطوات ثابتة ومستحيل تغلط:<br/>" +
        "1) <strong>اوزن المعادلة الأول</strong> بأصغر أعداد صحيحة (لو طلع معاك كسر زي 2.5 N₂ اضرب المعادلة كلها في 2).<br/>" +
        "2) <strong>حوّل كل المعطيات بالجرامات إلى مولات</strong> (<span class='mono'>n = m / M</span>) — إياك أبداً تقارن بالجرامات!<br/>" +
        "3) <strong>إيجاد المتفاعل المحدد (Limiting Reagent):</strong> اقسم مولات كل متفاعل على معامله في المعادلة الموزونة (أو احسب الناتج اللي هيطلعه كل متفاعل لوحده) — <strong>الأصغر</strong> هو المتفاعل المحدد (مش الأقل في الجرامات ومش الأقل في المولات لوحدها!).<br/>" +
        "4) <strong>نسبة المردود (% Yield):</strong> دايماً <strong>(الفعلي ÷ النظري) × 100%</strong> وعمرها ما تزيد عن 100% في التفاعلات الطبيعية (لو طلعت 111% اعرف إنك قلبت الكسر!).",
      definitions: [
        { term: "Limiting Reactant (Reagent)", text: "The reactant that is completely consumed first and produces the SMALLEST theoretical amount of product, thereby limiting how much product can form." },
        { term: "Theoretical vs. Actual Yield", text: "Theoretical yield is the maximum product calculated from the limiting reactant; actual yield is the measured amount obtained experimentally." },
        { term: "Percent Yield", text: "% Yield = (Actual yield / Theoretical yield) × 100%." }
      ],
      examTip: {
        en: "In 2 H₂ + O₂ → 2 H₂O with 5.00 g H₂ (2.48 mol) and 32.0 g O₂ (1.00 mol), O₂ is limiting even though H₂ has far fewer grams (5 g vs 32 g)!",
        ar: "دايماً حوّل لمولات وقارن بالمعاملات؛ في 5 g H₂ مع 32 g O₂، الأكسجين هو المحدد رغم إن جراماته أكبر بـ 6 مرات!"
      }
    }
  ],

  quickSummary: [
    { en: "Lavoisier = Conservation of Mass; Proust = Definite Proportions; Dalton = Multiple Proportions (same 2 elements, different compounds).", ar: "لافوازييه بقاء الكتلة؛ براوست النسب الثابتة؛ دالتون النسب المتضاعفة (مركبين من نفس العنصرين)." },
    { en: "Thomson = e⁻ (cathode ray); Millikan = e⁻ charge (oil drop); Rutherford = nucleus (gold foil); Chadwick = neutron.", ar: "طومسون الإلكترون؛ ميليكان الشحنة؛ رذرفورد النواة؛ شادويك النيوترون." },
    { en: "Isotopes = same Z (protons), different N (neutrons). Ions change ONLY electrons, NEVER protons!", ar: "النظائر نفس Z ونيوترونات مختلفة؛ والأيونات تغيّر الإلكترونات فقط." },
    { en: "Average atomic mass: M̄ = Σ(fᵢ × Mᵢ), where fᵢ = (% abundance) / 100.", ar: "الكتلة الذرية المتوسطة = مجموع (النسبة العشرية × كتلة النظير)." },
    { en: "Ionic fixed-charge metals (1A, 2A, Al) use NO Greek prefixes and NO Roman numerals (LiCl = lithium chloride; Mg(OH)₂ = magnesium hydroxide).", ar: "الأيوني ثابت التكافؤ بدون بادئات (di-/mono-) وبدون أرقام رومانية." },
    { en: "n = m / M = N / Nₐ (Nₐ = 6.022 × 10²³ mol⁻¹). Multiply by subscript for atoms inside a molecule!", ar: "n = m/M = N/Nₐ، ومتنساش تضرب في عدد الذرات جوه الصيغة لو طلب ذرات مش جزيئات." },
    { en: "Limiting reagent = smallest (n / coefficient) → controls theoretical yield. % Yield = (Actual / Theoretical) × 100%.", ar: "المحدد هو صاحب أصغر (مولات ÷ معامل)، ونسبة المردود = (فعلي ÷ نظري) × 100%." }
  ],

  comparisons: [
    { pair: "Definite vs. Multiple Proportions", first: "Definite (Proust): ONE compound always has the same % mass", second: "Multiple (Dalton): TWO compounds of the SAME 2 elements (NO & NO₂)" },
    { pair: "Isotopes vs. Ions", first: "Isotopes: same protons, DIFFERENT neutrons (same element)", second: "Ions: same protons, DIFFERENT electrons (charged species)" },
    { pair: "Empirical vs. Molecular Formula", first: "Empirical: simplest whole-number ratio (CH₂Cl)", second: "Molecular: actual atom count per molecule (C₃H₆Cl₃)" },
    { pair: "Ionic vs. Covalent Naming", first: "Ionic: no Greek prefixes; Roman numerals ONLY for variable-charge metals", second: "Covalent (binary): Greek prefixes (di-, tri-, penta-) on both (no mono- on 1st)" }
  ],

  formulas: [
    {
      eq: "N = A − Z   |   e⁻ = Z − charge",
      nameEn: "Subatomic Particle Counts",
      nameAr: "حساب البروتونات والنيوترونات والإلكترونات",
      source: "Lectures Slide 58",
      symbols: [
        { sym: "Z", meaning: "Atomic number = number of protons", unit: "integer" },
        { sym: "A", meaning: "Mass number = protons + neutrons", unit: "integer" },
        { sym: "charge", meaning: "Signed ion charge (+2 for Ca²⁺, −2 for O²⁻)", unit: "integer" }
      ],
      noteAr: "في الكاتيون (+q) اطرح الإلكترونات، وفي الأنيون (−q) اجمع الإلكترونات."
    },
    {
      eq: "M̄ = Σ (fᵢ · Mᵢ)",
      nameEn: "Weighted Average Atomic Mass",
      nameAr: "الكتلة الذرية المتوسطة للنظائر",
      source: "Lectures Slide 62 | Zumdahl §3.2",
      symbols: [
        { sym: "fᵢ", meaning: "Fractional abundance (% / 100); Σfᵢ = 1", unit: "unitless" },
        { sym: "Mᵢ", meaning: "Exact isotopic mass of isotope i", unit: "amu (u)" }
      ],
      noteAr: "لو فيه نظيرين بس: f₂ = 1 − f₁."
    },
    {
      eq: "n = m / M = N / Nₐ",
      nameEn: "Master Mole Triangle",
      nameAr: "قانون المول الشامل",
      source: "Lectures Slides 68–70",
      symbols: [
        { sym: "n", meaning: "Number of moles", unit: "mol" },
        { sym: "m", meaning: "Sample mass", unit: "g" },
        { sym: "M", meaning: "Molar mass", unit: "g/mol" },
        { sym: "N", meaning: "Number of particles (atoms/molecules)", unit: "particles" },
        { sym: "Nₐ", meaning: "Avogadro's number = 6.022 × 10²³", unit: "mol⁻¹" }
      ],
      noteAr: "كتلة جزيء واحد بالجرام = M / Nₐ."
    },
    {
      eq: "% Yield = (Actual / Theoretical) × 100%",
      nameEn: "Reaction Percent Yield",
      nameAr: "نسبة المردود المئوي",
      source: "Lectures Slide 84 | Zumdahl §3.11",
      symbols: [
        { sym: "Actual", meaning: "Measured product collected in lab", unit: "g or mol" },
        { sym: "Theoretical", meaning: "Max product calculated from limiting reactant", unit: "g or mol" }
      ],
      noteAr: "الفعلي فوق والنظري تحت دايماً (مستحيل تزيد عن 100%)."
    }
  ],

  problems: [
    {
      typeEn: "Unknown Isotope Mass from Average Atomic Mass",
      typeAr: "إيجاد كتلة نظير مجهول من الكتلة الذرية المتوسطة",
      source: "Lectures Slide 63 | Zumdahl Ch.3 Q1",
      howToSpotAr: "لما يديك الكتلة الذرية المتوسطة ونسبة وكتلة نظير واحد ويطلب النظير التاني.",
      howToSpotEn: "Given average atomic mass and one isotope's abundance/mass; solve for the second isotope.",
      questionEn: "Bromine has an average atomic mass of 79.904 u and consists of ⁷⁹Br (78.9183 u, 50.69%) and ⁸¹Br. Calculate the exact isotopic mass of ⁸¹Br.",
      steps: [
        "Step 1: Find abundance of ⁸¹Br: 100% − 50.69% = 49.31% → f₂ = 0.4931.",
        "Step 2: Set up weighted average: 79.904 = (0.5069)(78.9183) + (0.4931)(M₂).",
        "Step 3: Compute first term: (0.5069)(78.9183) = 40.0037.",
        "Step 4: Solve for M₂: M₂ = (79.904 − 40.0037) / 0.4931 = 39.9003 / 0.4931 = 80.917 u."
      ],
      finalAnswer: "80.917 u (⁸¹Br)"
    },
    {
      typeEn: "Limiting Reagent, Theoretical Yield & Excess Mass",
      typeAr: "مسألة المتفاعل المحدد والناتج النظري والفائض",
      source: "Final Revision F4 Q25",
      howToSpotAr: "لما يديك كميات (جرامات أو مولات) متفاعلين اتنين مع بعض ويسأل عن الناتج!",
      howToSpotEn: "Whenever amounts of TWO (or more) reactants are both given, you MUST find the limiting reactant first.",
      questionEn: "5.00 g of H₂ (2.016 g/mol) reacts with 32.0 g of O₂ (32.00 g/mol) via 2 H₂ + O₂ → 2 H₂O. Find the limiting reagent, theoretical mass of H₂O (18.02 g/mol), and mass of excess reactant left.",
      steps: [
        "Step 1: Convert masses to moles: n(H₂) = 5.00 / 2.016 = 2.480 mol; n(O₂) = 32.0 / 32.00 = 1.000 mol.",
        "Step 2: Divide by coefficients: H₂ → 2.480 / 2 = 1.240; O₂ → 1.000 / 1 = 1.000 (SMALLER → O₂ is limiting!).",
        "Step 3: Theoretical H₂O = 1.000 mol O₂ × (2 mol H₂O / 1 mol O₂) × 18.02 g/mol = 36.04 ≈ 36.0 g H₂O.",
        "Step 4: H₂ consumed = 2 × 1.000 = 2.000 mol → Excess H₂ = 2.480 − 2.000 = 0.480 mol × 2.016 g/mol = 0.968 ≈ 0.97 g."
      ],
      finalAnswer: "Limiting: O₂ | Theoretical H₂O: 36.0 g | Excess H₂: 0.97 g"
    },
    {
      typeEn: "Empirical & Molecular Formula from % Composition",
      typeAr: "إيجاد الصيغة الأولية والجزيئية من النسب المئوية",
      source: "Zumdahl Ch.3 Q143",
      howToSpotAr: "لما يديك نسب مئوية بالكتلة للعناصر + الكتلة المولية التقريبية للمركب.",
      howToSpotEn: "Given mass percentages of elements and approximate molar mass.",
      questionEn: "An unknown compound contains 24.2% C, 4.0% H, and the remainder Cl, with molar mass ≈ 150 g/mol. Find its molecular formula.",
      steps: [
        "Step 1: Find %Cl = 100 − 24.2 − 4.0 = 71.8%. Assume a 100 g sample.",
        "Step 2: Convert to moles: C = 24.2/12.01 = 2.015; H = 4.0/1.008 = 3.97; Cl = 71.8/35.45 = 2.025.",
        "Step 3: Divide by smallest (2.015): C = 1.00, H = 1.97 ≈ 2, Cl = 1.00 → Empirical formula = CH₂Cl (M_emp = 49.48 g/mol).",
        "Step 4: Multiplier n = 150 / 49.48 = 3.03 ≈ 3 → Molecular formula = C₃H₆Cl₃."
      ],
      finalAnswer: "Empirical: CH₂Cl | Molecular: C₃H₆Cl₃"
    }
  ],

  mistakes: [
    {
      wrong: "Saying 'fewer moles' or 'fewer grams' automatically makes a reactant limiting.",
      right: "Always divide moles by the balanced equation's stoichiometric coefficient (smallest n / coeff is limiting).",
      arTip: "ما تحكمش من الجرامات أو المولات لوحدها مين limiting reactant؛ حوّل لمولات واقسم على معامل كل مادة في المعادلة الموزونة.",
      source: "Zumdahl Ch.3 Q121–122"
    },
    {
      wrong: "Counting electrons inside the nucleus (e.g., saying nucleus of ¹¹²In has 49 p, 63 n, 49 e).",
      right: "The nucleus contains ONLY protons and neutrons (electrons are outside!).",
      arTip: "لو السؤال قال in its nucleus، احسب protons وneutrons بس؛ الإلكترونات برّه النواة وماتدخلش في العدد.",
      source: "Zumdahl Ch.3 Q2"
    },
    {
      wrong: "Forgetting to multiply by atom subscripts when asked for ATOMS in a compound (e.g., 3 H in NH₃, 2 N in NH₄NO₃, 8 O in Ca₃(PO₄)₂).",
      right: "Always multiply moles of molecules/formula units by the exact number of atoms of that element in the formula!",
      arTip: "لو المطلوب عدد ذرات عنصر في المركب، اضرب في الـ subscript بعد ما توزّع الأقواس؛ في Ca₃(PO₄)₂ عندك 8 ذرات O مش 4.",
      source: "Zumdahl Ch.3 Q20, Q22, Q140"
    },
    {
      wrong: "Adding Greek prefixes or Roman numerals to fixed-charge ionic compounds (e.g., aluminum(III) oxide or magnesium dihydroxide).",
      right: "Use NO Roman numerals for Group 1A, 2A, Al³⁺ and NO Greek prefixes for any ionic compound!",
      arTip: "في ionic compounds ذات الشحنة الثابتة، زي عناصر Group 1A و2A وAl³⁺، ما تستخدمش Roman numerals ولا Greek prefixes.",
      source: "Zumdahl Ch.2 Q49, Q51, Q106"
    }
  ],

  quiz: [
    {
      id: "ch2-q1",
      topicId: "ch2-dalton",
      source: "Zumdahl Ch.2 Q5",
      questionEn: "Which pair of compounds illustrates the Law of Multiple Proportions?",
      options: ["H₂O and HCl", "CH₄ and CO₂", "NO and NO₂", "CO and CaCO₃"],
      correctIndex: 2,
      whyRightEn: "NO and NO₂ contain the exact same two elements (N and O) with oxygen masses combining with a fixed mass of N in a 1:2 whole-number ratio.",
      whyRightAr: "NO وNO₂ متكونين من نفس العنصرين فقط (N وO) بنسبة 1:2 للأكسجين.",
      whyWrong: [
        "Different elements (O vs Cl). (عناصر مختلفة)",
        "Different elements (H vs O). (عناصر مختلفة)",
        null,
        "CaCO₃ adds a third element (Ca). (فيه عنصر تالت)"
      ]
    },
    {
      id: "ch2-q2",
      topicId: "ch2-discoveries",
      source: "Zumdahl Ch.2 Q15–16",
      questionEn: "Which scientist's gold-foil experiment disproved Thomson's plum-pudding model and revealed the atomic nucleus?",
      options: ["R. A. Millikan", "Ernest Rutherford", "James Chadwick", "John Dalton"],
      correctIndex: 1,
      whyRightEn: "Ernest Rutherford's 1911 α-scattering gold-foil experiment showed large deflections only explainable by a tiny, dense positive nucleus.",
      whyRightAr: "إرنست رذرفورد هو صاحب تجربة رقاقة الذهب اللي هدمت نموذج طومسون واكتشفت النواة.",
      whyWrong: [
        "Millikan measured the electron's charge via the oil-drop experiment. (ميليكان قاس شحنة الإلكترون)",
        null,
        "Chadwick discovered the neutron. (شادويك اكتشف النيوترون)",
        "Dalton proposed the early solid-sphere atomic theory in 1805. (دالتون أقدم)"
      ]
    },
    {
      id: "ch2-q3",
      topicId: "ch2-isotopes",
      source: "Zumdahl Ch.2 Q48",
      questionEn: "In the ionic compound MCl₂, the metal ion M²⁺ has 26 electrons. What is the identity of metal M?",
      options: ["Fe", "Co", "Ni", "Zn"],
      correctIndex: 2,
      whyRightEn: "M²⁺ lost 2 electrons to reach 26 e⁻, so neutral M has Z = 26 + 2 = 28 protons → Nickel (Ni)!",
      whyRightAr: "الأيون M²⁺ فقد إلكترونين وفضل 26، إذن الذرة الأصلية فيها 26 + 2 = 28 بروتون ← النيكل (Ni)!",
      whyWrong: [
        "TRAP! Fe (Z = 26) forms Fe²⁺ with 24 electrons, not 26! (فخ شهير: Fe²⁺ عنده 24 إلكترون!)",
        "Co (Z = 27) forms Co²⁺ with 25 electrons. (25 إلكترون)",
        null,
        "Zn (Z = 30) forms Zn²⁺ with 28 electrons. (28 إلكترون)"
      ]
    },
    {
      id: "ch2-q4",
      topicId: "ch2-mole",
      source: "Zumdahl Ch.3 Q140",
      questionEn: "How many nitrogen ATOMS are in 240. g of ammonium nitrate (NH₄NO₃, M = 80.05 g/mol)?",
      options: ["6.02 × 10²³", "1.81 × 10²⁴", "3.61 × 10²⁴", "1.20 × 10²⁴"],
      correctIndex: 2,
      whyRightEn: "n(NH₄NO₃) = 240 / 80.05 = 3.00 mol. Each formula unit contains TWO N atoms → 6.00 mol N × 6.022 × 10²³ = 3.61 × 10²⁴ N atoms.",
      whyRightAr: "مولات NH₄NO₃ = 240 ÷ 80.05 = 3 مول، وفي الصيغة ذرتين نيتروجين = 6 مول N × أفوجادرو = 3.61 × 10²⁴ ذرة.",
      whyWrong: [
        "Only 1 mol of N atoms. (1 مول بس)",
        "1.81 × 10²⁴ forgot there are TWO N atoms in NH₄NO₃! (نسي يضرب في 2!)",
        null,
        "1.20 × 10²⁴ corresponds to 80 g, not 240 g. (ده لـ 80 جرام بس)"
      ]
    },
    {
      id: "ch2-q5",
      topicId: "ch2-stoich",
      source: "Lectures Slide 76",
      questionEn: "According to 2 Al(s) + 3 I₂(s) → Al₂I₆(s), what mass of Al₂I₆ (M = 815.4 g/mol) is produced from 4.50 g of Al (26.98 g/mol) with excess I₂?",
      options: ["34.0 g", "68.0 g", "136 g", "272 g"],
      correctIndex: 1,
      whyRightEn: "n(Al) = 4.50 / 26.98 = 0.1668 mol. From 2:1 stoichiometry, n(Al₂I₆) = 0.1668 / 2 = 0.08340 mol. Mass = 0.08340 × 815.4 = 68.0 g.",
      whyRightAr: "مولات Al = 4.50 ÷ 26.98 = 0.1668 مول. نقسم على 2 (معامل Al) = 0.0834 مول Al₂I₆ × 815.4 = 68.0 g.",
      whyWrong: [
        "34.0 g divided by 4 instead of 2. (قسم على 4 بدل 2)",
        null,
        "136 g forgot to divide by the coefficient 2 of Al! (نسي يقسم على معامل Al وهو 2!)",
        "272 g multiplied by 2 instead of dividing by 2! (ضرب في 2 بدل ما يقسم)"
      ]
    },
    {
      id: "ch2-q6",
      topicId: "ch2-stoich",
      source: "Zumdahl Ch.3 Q120",
      questionEn: "For Mg₃N₂ + 6 H₂O → 3 Mg(OH)₂ + 2 NH₃, if the process is 80% efficient, what mass of NH₃ (17.03 g/mol) is obtained from 19.0 kg of Mg₃N₂ (100.93 g/mol)?",
      options: ["2.6 kg", "5.1 kg", "6.4 kg", "3.2 kg"],
      correctIndex: 1,
      whyRightEn: "Theoretical NH₃ = (19.0 / 100.93) × 2 × 17.03 = 6.41 kg. At 80% efficiency: 6.41 × 0.80 = 5.13 ≈ 5.1 kg.",
      whyRightAr: "الناتج النظري = (19.0 ÷ 100.93) × 2 × 17.03 = 6.41 kg، وبكفاءة 80% ← 6.41 × 0.80 = 5.1 kg.",
      whyWrong: [
        "2.6 kg forgot the coefficient 2 of NH₃. (نسي معامل النشادر 2)",
        null,
        "6.4 kg is 100% theoretical yield — forgot the 80% efficiency! (نسي يضرب في 80%!)",
        "3.2 kg missed both the coefficient 2 and the 80% yield. (غلط في الاتنين)"
      ]
    }
  ]
};
