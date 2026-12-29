/* =========================================================
   Zumdahl Question Bank — Chapter 1: Chemical Foundations
   ⭐ By Gpa 4 | 50 Verified MCQs & T/F (Q1–Q9, Q15–Q46, Q102–Q110)
   Every option explained (why right is right & why each distractor fails)
   ========================================================= */

window.CHEM_DATA = window.CHEM_DATA || {};
window.CHEM_DATA.zumdahlChapters = window.CHEM_DATA.zumdahlChapters || {};

window.CHEM_DATA.zumdahlChapters.z_ch1 = {
  num: 1,
  color: "#0f766e",
  courseChapterId: "ch1",
  titleEn: "Chapter 1: Chemical Foundations",
  titleAr: "الفصل 1: الأساسيات الكيميائية (Zumdahl)",
  questions: [
    {
      id: "z1-1",
      zNum: 1,
      chapterId: "ch1",
      topicId: "ch1-matter",
      dif: "Easy",
      ref: "1.2",
      questionEn: "Which of the following is an example of a quantitative observation?",
      options: [
        "The piece of metal is longer than the piece of wood.",
        "Solution 1 is much darker than solution 2.",
        "The liquid in beaker A is blue.",
        "The temperature of the liquid is 60 °C.",
        "At least two of the above (A–D) are quantitative observations."
      ],
      correctIndex: 3,
      whyRightEn: "A quantitative observation (measurement) involves BOTH a number and a unit (60 and °C).",
      whyRightAr: "الملاحظة الكمية (Quantitative) لازم تحتوي على رقم ووحدة قياس، وده موجود بس في 60 °C.",
      whyWrong: [
        "Qualitative comparison only — no numerical value or unit is given. (مقارنة وصفية بدون رقم أو وحدة)",
        "Qualitative description of color intensity — no number or unit. (وصف لشدة اللون فقط بدون رقم)",
        "Color ('blue') is a classic qualitative observation. (اللون ملاحظة وصفية وليست كمية)",
        null,
        "Only choice D contains a number and unit, not two or more. (اختيار D فقط هو الكمي)"
      ]
    },
    {
      id: "z1-2",
      zNum: 2,
      chapterId: "ch1",
      topicId: "ch1-matter",
      dif: "Easy",
      ref: "1.2",
      questionEn: "A quantitative observation:",
      options: [
        "contains a number and a unit",
        "does not contain a number",
        "always makes a comparison",
        "must be obtained through experimentation",
        "is none of these"
      ],
      correctIndex: 0,
      whyRightEn: "By definition, every quantitative observation (measurement) consists of two parts: a numerical value and a unit.",
      whyRightAr: "بالتعريف، أي ملاحظة كمية (قياس) بتتكوّن من حاجتين: رقم + وحدة قياس.",
      whyWrong: [
        null,
        "An observation without a number is qualitative, not quantitative. (بدون رقم تبقى وصفية مش كمية)",
        "Comparisons like 'darker than' can be purely qualitative without numbers. (المقارنة مش شرط تكون كمية)",
        "Direct observations (e.g., counting objects or reading ambient temperature) don't require a formal experiment. (مش لازم تجربة معملية عشان تكون كمية)",
        "Choice A is the exact textbook definition. (اختيار A هو التعريف الصحيح)"
      ]
    },
    {
      id: "z1-3",
      zNum: 3,
      chapterId: "ch1",
      topicId: "ch1-matter",
      dif: "Easy",
      ref: "1.2",
      questionEn: "Generally, observed behavior that can be formulated into a statement, sometimes mathematical in nature, is called a(n):",
      options: ["observation", "measurement", "theory", "natural law", "experiment"],
      correctIndex: 3,
      whyRightEn: "A natural law summarizes consistently observed behavior (WHAT happens), often expressed concisely or mathematically (e.g., PV = nRT, Conservation of Mass).",
      whyRightAr: "القانون الطبيعي (Natural Law) هو صياغة مختصرة — أحياناً رياضية — لسلوك متكرر وملاحظ في الطبيعة (بيوصف إيه اللي بيحصل).",
      whyWrong: [
        "An observation is a single piece of data, not a general summary statement. (الملاحظة بيان واحد مش قانون عام)",
        "A measurement is a quantitative observation (number + unit). (القياس رقم ووحدة فقط)",
        "A theory explains WHY or HOW nature behaves, rather than merely summarizing observed behavior. (النظرية بتفسر ليه، مش مجرد وصف للسلوك)",
        null,
        "An experiment is a controlled procedure to test a hypothesis. (التجربة إجراء عملي للاختبار)"
      ]
    },
    {
      id: "z1-4",
      zNum: 4,
      chapterId: "ch1",
      topicId: "ch1-matter",
      dif: "Easy",
      ref: "1.2",
      questionEn: "The statement 'The total mass of materials is not affected by a chemical change in those materials' is called a(n):",
      options: ["observation", "measurement", "theory", "natural law", "experiment"],
      correctIndex: 3,
      whyRightEn: "This is the Law of Conservation of Mass — a natural law summarizing what is universally observed without attempting to explain why.",
      whyRightAr: "دي صيغة قانون بقاء الكتلة (قانون طبيعي Natural Law) لأنه بيوصف حقيقة متكررة بدون تفسير سببها.",
      whyWrong: [
        "It generalizes countless results into a universal rule, beyond a single observation. (ده تعميم شامل مش ملاحظة فردية)",
        "No specific numerical measurement is stated here. (مفيش رقم ووحدة قياس)",
        "A theory (like Dalton's atomic theory) explains WHY mass is conserved; this statement only states THAT it is conserved. (النظرية بتفسر السبب؛ الجملة دي بتوصف بس)",
        null,
        "It is a scientific statement, not a lab procedure. (ده نص علمي مش تجربة)"
      ]
    },
    {
      id: "z1-5",
      zNum: 5,
      chapterId: "ch1",
      topicId: "ch1-matter",
      dif: "Easy",
      ref: "1.2",
      questionEn: "True or False: A chemical theory that has been known for a long time becomes a law.",
      options: ["True", "False"],
      correctIndex: 1,
      whyRightEn: "False! Theories and laws serve completely different scientific roles: laws summarize WHAT happens, while theories explain WHY/HOW it happens. Age never turns a theory into a law.",
      whyRightAr: "غلط (False)! النظرية عمرها ما تتحول لقانون مهما مر عليها وقت؛ القانون بيوصف إيه اللي بيحصل والنظرية بتفسر ليه.",
      whyWrong: [
        "A very common misconception: laws are NOT 'promoted' theories. (خطأ شائع جداً؛ النظريات مبتترقاش وتبقى قوانين)",
        null
      ]
    },
    {
      id: "z1-6",
      zNum: 6,
      chapterId: "ch1",
      topicId: "ch1-si",
      dif: "Easy",
      ref: "1.3",
      questionEn: "Which of the following metric relationships is INCORRECT?",
      options: [
        "1 microliter = 10⁻⁶ liters",
        "1 gram = 10³ kilograms",
        "10³ milliliters = 1 liter",
        "1 gram = 10² centigrams",
        "10 decimeters = 1 meter"
      ],
      correctIndex: 1,
      whyRightEn: "A kilogram is 1000 times LARGER than a gram (1 kg = 10³ g), so 1 g = 10⁻³ kg, NOT 10³ kg!",
      whyRightAr: "الكيلوجرام الواحد فيه 1000 جرام، مش الجرام فيه 1000 كيلوجرام! الصح 1 g = 10⁻³ kg.",
      whyWrong: [
        "Correct: micro (μ) = 10⁻⁶, so 1 μL = 10⁻⁶ L. (علاقة صحيحة)",
        null,
        "Correct: milli (m) = 10⁻³, so 1000 mL = 1 L. (علاقة صحيحة)",
        "Correct: centi (c) = 10⁻², so 100 cg = 1 g. (علاقة صحيحة)",
        "Correct: deci (d) = 10⁻¹, so 10 dm = 1 m. (علاقة صحيحة)"
      ]
    },
    {
      id: "z1-7",
      zNum: 7,
      chapterId: "ch1",
      topicId: "ch1-si",
      dif: "Easy",
      ref: "1.3",
      questionEn: "For which pair is the SI prefix NOT matched correctly with its meaning?",
      options: [
        "mega = 10⁶",
        "kilo = 1000",
        "deci = 10",
        "nano = 10⁻⁹",
        "centi = 0.01"
      ],
      correctIndex: 2,
      whyRightEn: "deci (d) means 10⁻¹ = 0.1 (one-tenth), NOT 10! The prefix for 10¹ is deka (da).",
      whyRightAr: "بادئة deci معناها 10⁻¹ (عُشر = 0.1) مش 10! اللي معناها 10 هي deka (da).",
      whyWrong: [
        "Correct: mega (M) = 10⁶. (صحيحة)",
        "Correct: kilo (k) = 10³ = 1000. (صحيحة)",
        null,
        "Correct: nano (n) = 10⁻⁹. (صحيحة)",
        "Correct: centi (c) = 10⁻² = 0.01. (صحيحة)"
      ]
    },
    {
      id: "z1-8",
      zNum: 8,
      chapterId: "ch1",
      topicId: "ch1-si",
      dif: "Easy",
      ref: "1.3",
      questionEn: "A metric unit for length is:",
      options: ["gram", "milliliter", "yard", "kilometer", "pound"],
      correctIndex: 3,
      whyRightEn: "The meter (m) and its prefixed multiples such as kilometer (km = 10³ m) are metric units of length.",
      whyRightAr: "الكيلومتر (km) هو وحدة قياس الطول في النظام المتري.",
      whyWrong: [
        "Gram is a metric unit of MASS, not length. (الجرام للكتلة مش للطول)",
        "Milliliter is a metric unit of VOLUME, not length. (الملليلتر للحجم مش للطول)",
        "Yard is an English/Imperial unit of length, not metric. (الياردة نظام إنجليزي مش متري)",
        null,
        "Pound is an English/Imperial unit of mass/weight. (الباوند نظام إنجليزي للكتلة/الوزن)"
      ]
    },
    {
      id: "z1-9",
      zNum: 9,
      chapterId: "ch1",
      topicId: "ch1-si",
      dif: "Easy",
      ref: "1.3",
      questionEn: "Which of the following is NOT a unit in the SI system?",
      options: ["ampere", "candela", "Kelvin", "meter", "calorie"],
      correctIndex: 4,
      whyRightEn: "The SI unit of energy is the joule (J = kg·m²/s²), NOT the calorie. Ampere, candela, kelvin, and meter are all SI base units.",
      whyRightAr: "السعر الحراري (calorie) مش في النظام الدولي SI (وحدة الطاقة في SI هي الجول J)، بينما الأربعة التانيين كلهم وحدات أساسية في SI.",
      whyWrong: [
        "Ampere (A) IS the SI base unit of electric current. (الأمبير وحدة أساسية في SI)",
        "Candela (cd) IS the SI base unit of luminous intensity. (الكانديلا وحدة أساسية في SI)",
        "Kelvin (K) IS the SI base unit of temperature. (الكلفن وحدة أساسية في SI)",
        "Meter (m) IS the SI base unit of length. (المتر وحدة أساسية في SI)",
        null
      ]
    },
    {
      id: "z1-15",
      zNum: 15,
      chapterId: "ch1",
      topicId: "ch1-si",
      dif: "Easy",
      ref: "1.3",
      questionEn: "The distance of 21 km equals:",
      options: ["0.021 m", "0.21 m", "210 m", "2100 m", "2.1 × 10⁴ m"],
      correctIndex: 4,
      whyRightEn: "21 km × (10³ m / 1 km) = 21,000 m = 2.1 × 10⁴ m.",
      whyRightAr: "21 كيلومتر × 1000 = 21,000 متر = 2.1 × 10⁴ m.",
      whyWrong: [
        "Divided by 1000 instead of multiplying by 1000. (قسم على 1000 بدل ما يضرب)",
        "Divided by 100 instead of multiplying by 1000. (قسم على 100)",
        "Multiplied by 10 instead of 1000. (ضرب في 10 بس)",
        "Multiplied by 100 instead of 1000. (ضرب في 100 بس)",
        null
      ]
    },
    {
      id: "z1-16",
      zNum: 16,
      chapterId: "ch1",
      topicId: "ch1-si",
      dif: "Easy",
      ref: "1.3",
      questionEn: "What is the measure of resistance an object has to a change in its state of motion?",
      options: ["mass", "weight", "volume", "length", "none of these"],
      correctIndex: 0,
      whyRightEn: "Mass is the measure of inertia — an object's resistance to a change in its state of motion.",
      whyRightAr: "الكتلة (Mass) هي مقياس القصور الذاتي، يعني مقاومة الجسم لأي تغيير في حالة حركته.",
      whyWrong: [
        null,
        "Weight is the gravitational force exerted on an object, not inertia. (الوزن قوة الجاذبية)",
        "Volume measures the 3D space occupied by matter. (الحجم مقياس الحيز المشغول)",
        "Length measures linear distance. (الطول مقياس المسافة)",
        "Choice A (mass) is the exact definition. (الكتلة هي الإجابة الصحيحة)"
      ]
    },
    {
      id: "z1-17",
      zNum: 17,
      chapterId: "ch1",
      topicId: "ch1-uncertainty",
      dif: "Easy",
      ref: "1.4",
      questionEn: "The degree of agreement among several measurements of the same quantity is called ___. It reflects the reproducibility of a given type of measurement.",
      options: ["accuracy", "error", "precision", "significance", "certainty"],
      correctIndex: 2,
      whyRightEn: "Precision refers to how closely repeated measurements agree with one another (reproducibility).",
      whyRightAr: "الإحكام (Precision) هو مدى تقارب عدة قياسات متكررة لنفس الكمية (قابلية التكرار Reproducibility).",
      whyWrong: [
        "Accuracy measures closeness to the TRUE value, not agreement among readings. (الدقة قرب من القيمة الحقيقية)",
        "Error is the difference between a measured value and the true value. (الخطأ هو الفرق عن القيمة الحقيقية)",
        null,
        "Significance relates to significant digits, not reproducibility directly. (ليست المصطلح المقصود)",
        "Certainty is not the technical term for reproducibility. (ليست المصطلح العلمي)"
      ]
    },
    {
      id: "z1-18",
      zNum: 18,
      chapterId: "ch1",
      topicId: "ch1-uncertainty",
      dif: "Easy",
      ref: "1.4",
      context: "True standard mass = 1.000 g\nTrial 1: 1.201 ± 0.001 g\nTrial 2: 1.202 ± 0.001 g\nTrial 3: 1.200 ± 0.001 g",
      questionEn: "As part of the calibration of a new laboratory balance, a 1.000-g mass is weighed with the results above. The balance is:",
      options: [
        "Both accurate and precise.",
        "Accurate but imprecise.",
        "Precise but inaccurate.",
        "Both inaccurate and imprecise.",
        "Accuracy and precision are impossible to determine with the available information."
      ],
      correctIndex: 2,
      whyRightEn: "The three readings (1.201, 1.202, 1.200 g) are tightly clustered (±0.001 g → high precision), but their average (1.201 g) is far from the true mass of 1.000 g (inaccurate due to systematic calibration offset).",
      whyRightAr: "القراءات التلاتة قريبين جداً من بعض (إحكام عالي Precise) لكنهم كلهم بعيد عن القيمة الحقيقية 1.000 g (غير دقيق Inaccurate بسبب خطأ معايرة نظامي).",
      whyWrong: [
        "Not accurate because 1.201 g is off from 1.000 g by +0.201 g. (مش دقيقة لأنها بعيدة عن 1.000)",
        "Exact opposite of the data! (عكس البيانات تماماً)",
        null,
        "It IS precise because all three readings agree within ±0.001 g. (الإحكام عالي جداً بين القراءات)",
        "We know BOTH the true value (1.000 g) and repeated readings, so both can be determined! (المعلومات كافية تماماً للحكم)"
      ]
    },
    {
      id: "z1-19",
      zNum: 19,
      chapterId: "ch1",
      topicId: "ch1-uncertainty",
      dif: "Easy",
      ref: "1.4",
      context: "Three archery targets:\n• Figure I: 4 arrows scattered widely all over the target, far from center and far from each other.\n• Figure II: 4 arrows tightly grouped together near the outer upper-right edge (away from center).\n• Figure III: 4 arrows tightly grouped together right inside the bullseye center.",
      questionEn: "Which of the following figure(s) represent a result having HIGH PRECISION?",
      options: [
        "Figure I only",
        "Figure II only",
        "Figure III only",
        "Figure I and Figure II",
        "Figure II and Figure III"
      ],
      correctIndex: 4,
      whyRightEn: "High precision means the hits are tightly clustered together. BOTH Figure II (precise but inaccurate) and Figure III (precise and accurate) show tightly grouped hits.",
      whyRightAr: "الإحكام العالي (High Precision) يعني الأسهم متجمعة قريب من بعضها، وده متحقق في الشكل التاني (متجمعين بعيد عن المركز) والشكل التالت (متجمعين في المركز).",
      whyWrong: [
        "Figure I is widely scattered (very LOW precision). (الشكل الأول مبعثر يعني إحكام ضعيف)",
        "Misses Figure III, which is ALSO tightly clustered (high precision). (نسي الشكل التالت)",
        "Misses Figure II, which has high precision even though it is inaccurate! (نسي الشكل التاني لأن الإحكام لا يشترط إصابة المركز)",
        "Figure I has poor precision. (الشكل الأول غير محكم)",
        null
      ]
    },
    {
      id: "z1-20",
      zNum: 20,
      chapterId: "ch1",
      topicId: "ch1-uncertainty",
      dif: "Easy",
      ref: "1.4",
      context: "Archery targets: Figure I = widely scattered randomly; Figure II = tightly clustered off-center; Figure III = tightly clustered in bullseye.",
      questionEn: "Which of the following statements concerning these three target figures is correct?",
      options: [
        "Figure I represents systematic error and Figure II represents random error.",
        "Figure I represents random error and Figure II represents systematic error.",
        "Figure I and Figure II represent random error.",
        "Figure I and Figure II represent systematic error.",
        "Figure III represents no errors."
      ],
      correctIndex: 1,
      whyRightEn: "Figure I shows unpredictable scatter in all directions (large random error). Figure II shows all shots shifted consistently in the same direction (systematic error).",
      whyRightAr: "الشكل الأول مبعثر في كل اتجاه = خطأ عشوائي (Random error). الشكل التاني متزاح كله في اتجاه واحد = خطأ نظامي (Systematic error).",
      whyWrong: [
        "Swapped the definitions of random and systematic error! (عكس الخطأ العشوائي والنظامي)",
        null,
        "Figure II has very small scatter (small random error) and a consistent directional bias (systematic error). (الشكل التاني خطأ نظامي مش عشوائي)",
        "Figure I is scattered in all directions (random), not shifted in one single direction. (الشكل الأول عشوائي)",
        "No real measurement has literally ZERO error; even Figure III has small random scatter inside the bullseye. (مفيش قياس حقيقي بدون أي خطأ تماماً)"
      ]
    },
    {
      id: "z1-21",
      zNum: 21,
      chapterId: "ch1",
      topicId: "ch1-uncertainty",
      dif: "Easy",
      ref: "1.4",
      questionEn: "Which of the following is the LEAST probable concerning five measurements taken in the lab?",
      options: [
        "The measurements are accurate and precise.",
        "The measurements are accurate but not precise.",
        "The measurements are precise but not accurate.",
        "The measurements are neither accurate nor precise.",
        "All of these are equally probable."
      ],
      correctIndex: 1,
      whyRightEn: "Having widely scattered (imprecise) readings whose random errors magically cancel out to hit the exact true average is statistically the least probable outcome in the lab.",
      whyRightAr: "إن 5 قراءات مبعثرة (غير محكمة) أخطاؤها العشوائية تلغي بعضها بالصدفة وتطلع متوسطها دقيق بالظبط هو أقل احتمال حدوثاً في المعمل.",
      whyWrong: [
        "Good technique + calibrated instrument readily gives accurate and precise results. (محتمل جداً مع جهاز معاير)",
        null,
        "Very common whenever an instrument has a calibration offset (systematic error). (شائع جداً لما الجهاز مش متعاير)",
        "Common with sloppy technique and poor equipment. (محتمل مع قراءة غير دقيقة)",
        "The four scenarios are definitely NOT equally probable. (احتمالاتهم مش متساوية)"
      ]
    },
    {
      id: "z1-22",
      zNum: 22,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Moderate",
      ref: "1.4",
      questionEn: "You measure water in two containers: a 10-mL graduated cylinder with marks at every 1 mL, and a 1-mL pipet marked at every 0.1 mL. If you add the water from both containers together, to what decimal place could you report the total volume?",
      options: ["0.01 mL", "0.1 mL", "1 mL", "10 mL", "none of these"],
      correctIndex: 1,
      whyRightEn: "We always estimate ONE digit beyond the smallest scale mark: the cylinder (marked every 1 mL) is read to 0.1 mL (1 d.p.); the pipet (marked every 0.1 mL) is read to 0.01 mL (2 d.p.). Adding them keeps the fewest decimal places → 0.1 mL!",
      whyRightAr: "دايماً بنسجل رقم واحد تقديري بعد أصغر شرطة: المخبار المدرج كل 1 mL يتقري لـ 0.1 mL، والماصة المدرجة كل 0.1 mL تتقري لـ 0.01 mL. في الجمع نلتزم بأقل خانات عشرية ← 0.1 mL!",
      whyWrong: [
        "0.01 mL is the precision of the pipet alone, too precise for the cylinder (0.1 mL). (دقة الماصة بس مش المخبار)",
        null,
        "1 mL forgets that you estimate one tenth of the smallest 1-mL division (0.1 mL). (نسي الرقم التقديري بعد شرطة الـ 1 mL)",
        "10 mL is the total capacity of the cylinder, not its reading precision. (ده سعة المخبار مش دقته)",
        "Choice B (0.1 mL) is exact. (الإجابة 0.1 mL موجودة)"
      ]
    },
    {
      id: "z1-23",
      zNum: 23,
      chapterId: "ch1",
      topicId: "ch1-uncertainty",
      dif: "Easy",
      ref: "1.4",
      questionEn: "The agreement of a particular value with the true value is called:",
      options: ["accuracy", "error", "precision", "significance", "certainty"],
      correctIndex: 0,
      whyRightEn: "Accuracy is defined as how close a measured value is to the true (accepted) value.",
      whyRightAr: "الدقة (Accuracy) هي مدى قرب القيمة المقاسة من القيمة الحقيقية.",
      whyWrong: [
        null,
        "Error is the difference/deviation from the true value, not the agreement. (الخطأ هو الفرق مش التقارب)",
        "Precision is agreement among repeated measurements, not with the true value. (الإحكام هو تقارب القياسات من بعضها)",
        "Significance refers to significant figures. (ملهاش علاقة بالتعريف)",
        "Certainty is not the standard term here. (ليست المصطلح العلمي)"
      ]
    },
    {
      id: "z1-24",
      zNum: 24,
      chapterId: "ch1",
      topicId: "ch1-uncertainty",
      dif: "Easy",
      ref: "1.4",
      questionEn: "The amount of uncertainty in a measured quantity is determined by:",
      options: [
        "both the skill of the observer and the limitations of the measuring instrument",
        "neither the skill of the observer nor the limitations of the measuring instrument",
        "the limitations of the measuring instrument only",
        "the skill of the observer only",
        "none of these"
      ],
      correctIndex: 0,
      whyRightEn: "Measurement uncertainty arises from BOTH systematic limitations of the instrument AND random limitations in the observer's skill.",
      whyRightAr: "عدم اليقين في أي قياس بيتحدد بحاجتين مع بعض: حدود الجهاز (خطأ نظامي) + مهارة الشخص اللي بيقرأ (خطأ عشوائي).",
      whyWrong: [
        null,
        "Both factors directly cause uncertainty. (العكس تماماً)",
        "Ignores random reading error caused by the experimenter's skill. (أهمل مهارة القارئ)",
        "Ignores the built-in resolution/sensitivity limit of the instrument. (أهمل حدود الجهاز)",
        "Choice A is completely correct. (اختيار A صحيح)"
      ]
    },
    {
      id: "z1-25",
      zNum: 25,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "A scientist obtains the number 0.045006700 on a calculator. If this number actually has four (4) significant figures, how should it be written?",
      options: ["0.4567", "0.4501", "0.0450", "0.04500", "0.04501"],
      correctIndex: 4,
      whyRightEn: "Leading zeros (0.0) do not count. The first 4 significant digits are 4, 5, 0, 0. The next digit is 6 (> 5), so round the 4th digit up: 0.04501.",
      whyRightAr: "الأصفار على الشمال (0.0) مبتتعدش. أول 4 أرقام معنوية هم 4-5-0-0، والرقم الخامس 6 (>5) فبنقرّب لفوق ← 0.04501.",
      whyWrong: [
        "Changed the magnitude by 10× and dropped captive zeros! (غيّر قيمة الرقم وشال أصفار في النص)",
        "Dropped one leading zero, making the number 10× too big (0.45 instead of 0.045). (شال صفر من الشمال فكبر الرقم 10 مرات)",
        "0.0450 has only 3 significant figures, not 4. (فيه 3 أرقام معنوية بس)",
        "0.04500 failed to round up even though the dropped digit is 6 (> 5). (مقرّبش لفوق رغم إن الرقم المحذوف 6)",
        null
      ]
    },
    {
      id: "z1-26",
      zNum: 26,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "Express the number 0.000333 in scientific notation:",
      options: ["333 × 10⁻⁶", "3.33 × 10²", "3.33 × 10⁴", "3.33 × 10⁻⁴", "0.333 × 10⁻³"],
      correctIndex: 3,
      whyRightEn: "Move the decimal point 4 places to the RIGHT to get a coefficient between 1 and 10 (3.33) → negative exponent −4: 3.33 × 10⁻⁴.",
      whyRightAr: "بنحرك العلامة العشرية 4 خانات لليمين عشان الرقم يبقى بين 1 و10 (3.33) فيبقى الأس سالب (−4) ← 3.33 × 10⁻⁴.",
      whyWrong: [
        "333 is not between 1 and 10 (not proper scientific notation). (المعامل لازم يكون بين 1 و10)",
        "3.33 × 10² = 333 (wrong sign and wrong exponent). (رقم كبير موجب غلط)",
        "3.33 × 10⁴ = 33,300 (positive exponent instead of negative). (أس موجب بدل سالب)",
        null,
        "0.333 is less than 1 (not proper scientific notation, which requires 1 ≤ |a| < 10). (0.333 أقل من 1 فمش صورة علمية قياسية)"
      ]
    },
    {
      id: "z1-27",
      zNum: 27,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "Express 165,000 in exponential (scientific) notation (preserving its 3 unambiguous significant figures):",
      options: ["1.65000 × 10⁵", "1.65 × 10⁵", "1.65000 × 10⁻⁵", "1.65 × 10⁻⁵", "165 × 10³"],
      correctIndex: 1,
      whyRightEn: "Trailing zeros without a decimal point are not counted as significant, so 165,000 has 3 s.f. Moving the decimal 5 places left gives 1.65 × 10⁵.",
      whyRightAr: "الأصفار على اليمين بدون علامة عشرية مش معنوية (3 أرقام معنوية)، وبنحرك العلامة 5 خانات شمال ← 1.65 × 10⁵.",
      whyWrong: [
        "1.65000 × 10⁵ implies 6 significant figures, which is not justified without a decimal point. (بيوحي إنهم 6 أرقام معنوية)",
        null,
        "Negative exponent (−5) makes the number tiny (0.0000165), not 165,000. (أس سالب غلط)",
        "Negative exponent (−5) equals 0.0000165. (أس سالب غلط)",
        "165 is not between 1 and 10. (مش صورة علمية قياسية)"
      ]
    },
    {
      id: "z1-28",
      zNum: 28,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "Express the number 0.0810 in scientific notation:",
      options: ["810 × 10⁻⁴", "8.10 × 10²", "8.1 × 10⁻²", "8.10 × 10⁻²", "0.810 × 10⁻¹"],
      correctIndex: 3,
      whyRightEn: "0.0810 has 3 significant figures (the trailing zero after the decimal IS significant!). Moving decimal 2 places right → 8.10 × 10⁻².",
      whyRightAr: "الرقم 0.0810 فيه 3 أرقام معنوية (الصفر الأخير بعد العلامة العشرية بيتعد!)، بنحرك العلامة خانتين يمين ← 8.10 × 10⁻².",
      whyWrong: [
        "810 is not between 1 and 10. (مش صورة علمية قياسية)",
        "8.10 × 10² = 810 (positive exponent instead of negative). (أس موجب غلط)",
        "8.1 × 10⁻² dropped the significant trailing zero (only 2 s.f. instead of 3). (حذف الصفر المعنوي الأخير!)",
        null,
        "0.810 is less than 1 (not proper scientific notation). (أقل من 1)"
      ]
    },
    {
      id: "z1-29",
      zNum: 29,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "Express the number 6.49 × 10⁻³ in common decimal form:",
      options: ["0.00649", "6.49", "6490", "0.0649", "0.000649"],
      correctIndex: 0,
      whyRightEn: "Exponent −3 means move the decimal point 3 places to the LEFT: 6.49 → 0.00649.",
      whyRightAr: "الأس −3 يعني نحرك العلامة 3 خانات شمال ← 0.00649.",
      whyWrong: [
        null,
        "6.49 = 6.49 × 10⁰ (didn't apply 10⁻³). (مطبقش 10⁻³)",
        "6490 = 6.49 × 10⁺³ (moved right instead of left). (حرّك يمين بدل شمال)",
        "0.0649 = 6.49 × 10⁻² (only moved 2 places). (حرّك خانتين بس)",
        "0.000649 = 6.49 × 10⁻⁴ (moved 4 places). (حرّك 4 خانات)"
      ]
    },
    {
      id: "z1-30",
      zNum: 30,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "Express the number 2.37 × 10⁴ in common decimal form:",
      options: ["237000", "0.0000237", "0.000237", "23700", "2370"],
      correctIndex: 3,
      whyRightEn: "Exponent +4 means move the decimal point 4 places to the RIGHT: 2.37 → 23,700.",
      whyRightAr: "الأس +4 يعني نحرك العلامة 4 خانات يمين ← 23700.",
      whyWrong: [
        "237,000 = 2.37 × 10⁵ (moved 5 places). (حرّك 5 خانات)",
        "0.0000237 = 2.37 × 10⁻⁵ (moved left 5 places). (أس سالب غلط)",
        "0.000237 = 2.37 × 10⁻⁴ (moved left instead of right). (حرّك شمال بدل يمين)",
        null,
        "2370 = 2.37 × 10³ (only moved 3 places). (حرّك 3 خانات بس)"
      ]
    },
    {
      id: "z1-31",
      zNum: 31,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "We generally report a measurement by recording all of the certain digits plus ___ uncertain digit(s).",
      options: ["no", "one", "two", "three", "four"],
      correctIndex: 1,
      whyRightEn: "Standard scientific convention records every certain digit from the scale PLUS exactly ONE estimated (uncertain) final digit.",
      whyRightAr: "القاعدة القياسية في أي قياس: بنسجل كل الأرقام المؤكدة + رقم واحد فقط تقديري/غير مؤكد (one uncertain digit).",
      whyWrong: [
        "Leaving out the estimated digit wastes valid precision between scale marks. (بنهدر دقة متاحة)",
        null,
        "Estimating two uncertain digits is meaningless guesswork. (تخمين بلا معنى)",
        "Three uncertain digits is completely invalid. (غير صحيح)",
        "Four uncertain digits is completely invalid. (غير صحيح)"
      ]
    },
    {
      id: "z1-32",
      zNum: 32,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Moderate",
      ref: "1.5",
      context: "Three beakers of water are poured into one container:\n• Beaker 1 (marked every 10 mL: 20, 30, 40) reads ~26 mL (0 d.p.).\n• Beaker 2 (marked every 1 mL: 27, 28) reads ~26.4 mL (1 d.p.).\n• Beaker 3 (marked every 0.1 mL: 26.4, 26.5, 26.6) reads ~26.42 mL (2 d.p.).",
      questionEn: "Suppose you pour the water from these three beakers into one container. What would be the total volume reported to the correct number of significant figures?",
      options: ["78.817 mL", "78.82 mL", "78.8 mL", "80 mL", "79 mL"],
      correctIndex: 4,
      whyRightEn: "Raw sum ≈ 26 + 26.4 + 26.42 = 78.82 mL. Beaker 1 is marked every 10 mL, so estimating 1 digit gives the ones place (0 d.p., ±1 mL). In addition, keep fewest decimal places (0 d.p.) → 79 mL!",
      whyRightAr: "المجموع الخام ≈ 78.82 mL. أقل كأس في الدقة هو الأول (مدرج كل 10 mL فيتقري لأقرب 1 mL يعني 0 خانات عشرية). نقرّب 78.82 لـ 0 خانات عشرية ← 79 mL!",
      whyWrong: [
        "78.817 mL claims 3 decimal places, far beyond even the finest beaker. (دقة مبالغ فيها جداً)",
        "78.82 mL matches Beaker 3 (2 d.p.), ignoring the much coarser Beaker 1. (أخد دقة أدق كأس وتجاهل الأقل دقة)",
        "78.8 mL matches Beaker 2 (1 d.p.), still too precise for Beaker 1 (0 d.p.). (أخد دقة الكأس التاني ونسي الأول)",
        "80 mL ignores that Beaker 1 (marked every 10 mL) IS read to the ones place (±1 mL). (الكأس الأول بيتقري لخانة الآحاد مش العشرات)",
        null
      ]
    },
    {
      id: "z1-33",
      zNum: 33,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Moderate",
      ref: "1.5",
      questionEn: "You are asked to determine the perimeter of the cover of your textbook. You measure the length as 39.36 cm and the width as 24.83 cm. How many significant figures should you report for the perimeter?",
      options: ["1", "2", "3", "4", "5"],
      correctIndex: 4,
      whyRightEn: "Perimeter = 39.36 + 39.36 + 24.83 + 24.83 = 128.38 cm (or exact 2 × (39.36 + 24.83) = 128.38 cm). By the addition rule, keep 2 decimal places → 128.38 has FIVE (5) significant figures!",
      whyRightAr: "المحيط = 39.36 + 39.36 + 24.83 + 24.83 = 128.38 cm. بقاعدة الجمع نحتفظ بخانتين عشريتين ← 128.38 فيها 5 أرقام معنوية!",
      whyWrong: [
        "1 s.f. would discard nearly all precision. (غلط)",
        "2 s.f. is far too low. (غلط)",
        "3 s.f. is incorrect. (غلط)",
        "4 s.f. mistakenly applied the multiplication rule (4 s.f.) instead of the addition rule (2 d.p. → 128.38 has 5 s.f.!). (فخ شهير: طبّق قاعدة الضرب ونسي إن المحيط جمع!)",
        null
      ]
    },
    {
      id: "z1-34",
      zNum: 34,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "Consider the numbers 23.68 and 4.12. The sum of these numbers has ___ significant figures, and the product of these numbers has ___ significant figures.",
      options: ["3, 3", "4, 4", "3, 4", "4, 3", "none of these"],
      correctIndex: 3,
      whyRightEn: "Sum: 23.68 (2 d.p.) + 4.12 (2 d.p.) = 27.80 (keep 2 d.p. → 4 s.f.). Product: 23.68 (4 s.f.) × 4.12 (3 s.f.) = 97.56... → keep fewest s.f. (3 s.f. = 97.6).",
      whyRightAr: "المجموع 27.80 (خانتين عشريتين = 4 أرقام معنوية)، وحاصل الضرب يلتزم بأقل أرقام معنوية (3 عند 4.12) ← 4 و3.",
      whyWrong: [
        "Incorrectly limits the sum to 3 s.f. (استخدم قاعدة الضرب على الجمع)",
        "Incorrectly gives 4 s.f. for the product even though 4.12 has only 3 s.f. (4.12 فيها 3 أرقام معنوية بس)",
        "Swapped the two answers! (عكس الإجابتين)",
        null,
        "Choice D (4, 3) is exact. (اختيار D هو الصح)"
      ]
    },
    {
      id: "z1-35",
      zNum: 35,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "Using the rules of significant figures, calculate: (6.167 + 68) / 5.10",
      options: ["14.5", "16", "15", "82", "14.54"],
      correctIndex: 2,
      whyRightEn: "Numerator: 6.167 (3 d.p.) + 68 (0 d.p.) = 74.167, precise to 0 d.p. (74 → 2 s.f.). Divide unrounded 74.167 / 5.10 (3 s.f.) = 14.5425... → round to 2 s.f. = 15.",
      whyRightAr: "البسط 6.167 + 68 = 74.167، وأقل خانات عشرية 0 (عند 68) يعني دقته رقمين معنويين (74). القسمة = 14.54، تتقرّب لرقمين معنويين ← 15.",
      whyWrong: [
        "14.5 has 3 s.f., forgetting that adding 68 (0 d.p.) limited the numerator to 2 s.f. (نسي إن 68 حددت البسط برقمين معنويين)",
        "16 is a rounding error (14.54 rounds to 15, not 16). (غلطة تقريب)",
        null,
        "82 is an order-of-operations error (6.167 + 68/5.10 = 19.5; 82 is completely off). (خطأ حسابي)",
        "14.54 keeps 4 s.f., far too many. (4 أرقام معنوية زيادة عن المسموح)"
      ]
    },
    {
      id: "z1-36",
      zNum: 36,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "Using the rules of significant figures, calculate: 4.0021 − 0.179",
      options: ["3.823", "4", "3.8231", "3.82", "3.8"],
      correctIndex: 0,
      whyRightEn: "4.0021 (4 d.p.) − 0.179 (3 d.p.) = 3.8231. For subtraction, keep the fewest decimal places (3 d.p.) → 3.823.",
      whyRightAr: "الناتج الخام 3.8231. في الطرح نلتزم بأقل خانات عشرية (3 عند 0.179) ← 3.823.",
      whyWrong: [
        null,
        "4 has 0 decimal places (over-rounded). (تقريب مبالغ فيه)",
        "3.8231 kept 4 d.p. instead of 3 d.p. (احتفظ بـ 4 خانات عشرية بدل 3)",
        "3.82 mistakenly kept 3 s.f. (multiplication rule!) instead of 3 decimal places. (استخدم قاعدة الضرب بدل الطرح!)",
        "3.8 kept only 1 d.p. (خانة عشرية واحدة بس)"
      ]
    },
    {
      id: "z1-37",
      zNum: 37,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "How many significant figures are there in the number 0.04560700?",
      options: ["4", "5", "7", "8", "9"],
      correctIndex: 2,
      whyRightEn: "Leading zeros (0.0) never count. Counting from 4: 4, 5, 6, captive 0, 7, and two trailing zeros after the decimal (0, 0) → 7 s.f.",
      whyRightAr: "بنستبعد الصفرين على الشمال ونعد من أول الـ 4 (الأصفار في النص وعلى اليمين بعد العلامة بتتعد) ← 7 أرقام معنوية.",
      whyWrong: [
        "4 ignores all zeros! (تجاهل كل الأصفار)",
        "5 drops the two trailing zeros after the decimal point. (تجاهل الصفرين الأخيرين بعد العلامة)",
        null,
        "8 erroneously counts one of the leading zeros. (عدّ صفر من الشمال)",
        "9 erroneously counts both leading zeros. (عدّ الصفرين على الشمال)"
      ]
    },
    {
      id: "z1-38",
      zNum: 38,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "How many significant figures are there in the number 0.0006428?",
      options: ["7", "3", "8", "4", "0"],
      correctIndex: 3,
      whyRightEn: "All four leading zeros (0.000) only locate the decimal point and are NOT significant. Only 6, 4, 2, 8 count → 4 s.f.",
      whyRightAr: "الأصفار اللي على الشمال (0.000) مبتتعدش؛ الأرقام المعنوية هي 6 و4 و2 و8 فقط = 4 أرقام معنوية.",
      whyWrong: [
        "7 mistakenly counts the three zeros after the decimal point. (عدّ الأصفار اللي على الشمال بعد العلامة)",
        "3 missed one non-zero digit. (نسي رقم غير صفري)",
        "8 counted ALL digits including all leading zeros. (عدّ كل الأصفار على الشمال)",
        null,
        "Every non-zero digit is significant, so it cannot be 0. (مستحيل 0)"
      ]
    },
    {
      id: "z1-39",
      zNum: 39,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "How many significant figures are there in the number 3.1400?",
      options: ["1", "2", "3", "4", "5"],
      correctIndex: 4,
      whyRightEn: "Non-zero digits (3, 1, 4) AND both trailing zeros to the right of the decimal point (0, 0) are significant → 5 s.f.",
      whyRightAr: "الأرقام غير الصفرية (3-1-4) + الصفرين اللي على اليمين بعد العلامة العشرية كلهم بيتعدوا = 5 أرقام معنوية.",
      whyWrong: [
        "Ignores 4 digits. (غلط)",
        "Ignores 3 digits. (غلط)",
        "3 ignores BOTH trailing zeros after the decimal point (which ARE significant!). (تجاهل الصفرين بعد العلامة العشرية)",
        "4 drops one of the significant trailing zeros. (تجاهل صفر واحد)",
        null
      ]
    },
    {
      id: "z1-40",
      zNum: 40,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      context: "⚠️ Scientific Verification Note: Zumdahl's printed key erroneously lists B (2), confusing '2 decimal places' with '2 significant figures'. Below is the verified exact scientific answer.",
      questionEn: "How many significant figures should be reported for the difference between 18.6172 mL and 18.57 mL?",
      options: ["1", "2", "3", "4", "6"],
      correctIndex: 0,
      whyRightEn: "18.6172 (4 d.p.) − 18.57 (2 d.p.) = 0.0472 mL. Rounding to 2 decimal places gives 0.05 mL, which has ONLY 1 significant figure (leading zeros 0.0 do not count)! (Note: Printed Zumdahl key mistakenly says B = 2.)",
      whyRightAr: "18.6172 − 18.57 = 0.0472 mL. بالتقريب لأقل خانات عشرية (خانتين) الناتج 0.05 mL وده فيه رقم معنوي واحد (1) بس! (تنبيه: مفتاح Zumdahl فيه غلطة مطبعية كاتب 2 عشان اتلخبط بين خانتين عشريتين ورقمين معنويين).",
      whyWrong: [
        null,
        "2 is the number of DECIMAL PLACES (0.05), NOT the number of significant figures (leading zeros do not count)! (خانتين عشريتين مش رقمين معنويين!)",
        "3 s.f. (0.0472 → 0.0472 has 4 d.p.) exceeds the 2 d.p. precision of 18.57. (تعدى دقة 18.57)",
        "4 s.f. ignores the subtraction decimal-place rule completely. (تجاهل قاعدة الطرح)",
        "6 s.f. matches 18.6172 alone, completely wrong for the difference. (غلط)"
      ]
    },
    {
      id: "z1-41",
      zNum: 41,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "What is the best answer to report for: (3.478 × 1.164) / 2.00 − 0.169 (in g/mL)?",
      options: ["1.8510 g/mL", "1.851 g/mL", "1.85 g/mL", "1.9 g/mL", "2 g/mL"],
      correctIndex: 2,
      whyRightEn: "Step 1: (3.478 × 1.164) / 2.00 (3 s.f.) = 2.024 → precise to 3 s.f., which is 2 decimal places (2.02). Step 2: 2.02 (2 d.p.) − 0.169 (3 d.p.) = 1.851 → round to 2 d.p. = 1.85 g/mL.",
      whyRightAr: "القسمة والضرب الأول: (3.478×1.164)÷2.00 = 2.024، وأقل أرقام معنوية 3 (عند 2.00) يعني دقتها لخانتين عشريتين (2.02). نطرح 0.169 ← 1.851، ولأقل خانات عشرية (2) تبقى 1.85 g/mL.",
      whyWrong: [
        "4 d.p. is way too precise for 2.02 (2 d.p.). (خانات عشرية زيادة)",
        "3 d.p. ignores that the quotient is only precise to 2 d.p. (2.02). (دقة ناتج القسمة خانتين عشريتين بس)",
        null,
        "1.9 loses a valid hundredths digit (only 1 d.p.). (فقد خانة صحيحة)",
        "2 has only 1 s.f. (over-rounded). (تقريب مبالغ فيه)"
      ]
    },
    {
      id: "z1-42",
      zNum: 42,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "What is the best answer to report for: (513 × 0.0039) + 25.35?",
      options: ["27.351", "27.35", "27.3507", "27", "27.4"],
      correctIndex: 4,
      whyRightEn: "Step 1: 513 (3 s.f.) × 0.0039 (2 s.f.) = 2.0007, which is precise to 2 s.f. (2.0 → 1 d.p.). Step 2: 2.0007 (1 d.p.) + 25.35 (2 d.p.) = 27.3507 → round to 1 d.p. = 27.4.",
      whyRightAr: "الأول 513 × 0.0039 = 2.0007، وأقل أرقام معنوية 2 (عند 0.0039) يعني 2.0 (خانة عشرية واحدة). نجمع 25.35 يطلع 27.3507، ونقرّب لخانة عشرية واحدة ← 27.4.",
      whyWrong: [
        "27.351 keeps 3 d.p., ignoring 1 d.p. from 2.0. (خانات زيادة)",
        "27.35 keeps 2 d.p. (from 25.35), forgetting 2.0 only has 1 d.p. (نسي إن 2.0 فيها خانة عشرية واحدة)",
        "27.3507 is the unrounded calculator display. (الرقم من الآلة بدون تقريب)",
        "27 mistakenly rounded the final sum to 2 s.f. instead of 1 d.p. (طبّق قاعدة الضرب على الجمع!)",
        null
      ]
    },
    {
      id: "z1-43",
      zNum: 43,
      chapterId: "ch1",
      topicId: "ch1-si",
      dif: "Easy",
      ref: "1.7",
      questionEn: "Convert 2751.4 g to mg:",
      options: ["2.7514 mg", "27.514 mg", "275.14 mg", "2.7514 × 10³ mg", "2.7514 × 10⁶ mg"],
      correctIndex: 4,
      whyRightEn: "Since 1 g = 10³ mg: 2751.4 g × (10³ mg / 1 g) = 2,751,400 mg = 2.7514 × 10⁶ mg (5 s.f.).",
      whyRightAr: "1 جرام = 1000 ملليجرام، إذن 2751.4 × 10³ = 2.7514 × 10⁶ mg.",
      whyWrong: [
        "Divided by 1000 instead of multiplying by 1000 (converted g → kg!). (قسم على 1000 فحوّل لكيلوجرام مش ملليجرام!)",
        "Divided by 100. (قسم على 100)",
        "Divided by 10. (قسم على 10)",
        "2.7514 × 10³ is just 2751.4 in scientific notation (forgot ×10³ for mg). (نسي يضرب في 1000 للتحويل لـ mg)",
        null
      ]
    },
    {
      id: "z1-44",
      zNum: 44,
      chapterId: "ch1",
      topicId: "ch1-si",
      dif: "Easy",
      ref: "1.7",
      questionEn: "Express the volume 781.2 cm³ in liters:",
      options: ["781.2 L", "78.12 L", "7.812 L", "0.7812 L", "0.07812 L"],
      correctIndex: 3,
      whyRightEn: "1 cm³ = 1 mL and 1 L = 1000 mL = 1000 cm³. Thus 781.2 cm³ ÷ 1000 = 0.7812 L.",
      whyRightAr: "اللتر الواحد = 1000 cm³، نقسم 781.2 ÷ 1000 = 0.7812 L.",
      whyWrong: [
        "Treated 1 cm³ as 1 L (off by 1000×). (افترض 1 cm³ = 1 L)",
        "Only divided by 10. (قسم على 10 بس)",
        "Only divided by 100. (قسم على 100 بس)",
        null,
        "Divided by 10,000 instead of 1000. (قسم على 10,000)"
      ]
    },
    {
      id: "z1-45",
      zNum: 45,
      chapterId: "ch1",
      topicId: "ch1-si",
      dif: "Moderate",
      ref: "1.7",
      questionEn: "Convert 44.7 m³ to mm³:",
      options: ["4.47 × 10⁷ mm³", "4.47 × 10¹⁰ mm³", "4.47 × 10⁴ mm³", "4.47 × 10⁻⁵ mm³", "4.47 × 10⁻⁸ mm³"],
      correctIndex: 1,
      whyRightEn: "1 m = 10³ mm ⇒ 1 m³ = (10³ mm)³ = 10⁹ mm³. So 44.7 m³ × 10⁹ = 44.7 × 10⁹ = 4.47 × 10¹⁰ mm³.",
      whyRightAr: "1 m = 10³ mm ← إذن 1 m³ = (10³)³ = 10⁹ mm³. نضرب 44.7 × 10⁹ = 4.47 × 10¹⁰ mm³.",
      whyWrong: [
        "Only squared the factor (10⁶) instead of cubing it (10⁹). (ربّع المعامل بدل ما يكعّبه)",
        null,
        "Used the linear factor (10³) without cubing! (نسي التكعيب تماماً)",
        "Divided instead of multiplying (mm³ is smaller, so the number must grow). (قسم بدل ما يضرب)",
        "Divided by 10⁹ instead of multiplying. (قسم على 10⁹)"
      ]
    },
    {
      id: "z1-46",
      zNum: 46,
      chapterId: "ch1",
      topicId: "ch1-si",
      dif: "Moderate",
      ref: "1.7",
      context: "Note: In the attached selected pages PDF, options D & E were cut off at the page break, while visible options A–C include the verified exact answer.",
      questionEn: "The pressure of the earth's atmosphere at sea level is 14.7 lb/in². What is the pressure expressed in g/m²? (2.54 cm = 1 in., 2.205 lb = 1 kg)",
      options: ["2.62 × 10⁵ g/m²", "1.03 × 10⁷ g/m²", "5.02 × 10⁴ g/m²"],
      correctIndex: 1,
      whyRightEn: "Mass: 14.7 lb × (1 kg / 2.205 lb) × (1000 g / 1 kg) = 6666.7 g. Area: 1 in² = (2.54 cm)² = 6.4516 cm² = 6.4516 × 10⁻⁴ m². Pressure = 6666.7 / (6.4516 × 10⁻⁴) = 1.033 × 10⁷ ≈ 1.03 × 10⁷ g/m².",
      whyRightAr: "نحول 14.7 lb لـ g: (14.7 ÷ 2.205) × 1000 = 6666.7 g. ونحول 1 in² لـ m²: (2.54 × 10⁻²)² = 6.4516 × 10⁻⁴ m². نقسمهم ← 1.03 × 10⁷ g/m².",
      whyWrong: [
        "Forgot to square 2.54 cm/in (only converted linearly instead of area!). (نسي يربّع 2.54 عشان دي مساحة in²!)",
        null,
        "Inverted or dropped powers of 10 in the m² conversion. (خطأ في تحويل cm² إلى m²)"
      ]
    },
    {
      id: "z1-102",
      zNum: 102,
      chapterId: "ch1",
      topicId: "ch1-si",
      dif: "Easy",
      ref: "1.7",
      questionEn: "Which of the following unit factors is INCORRECT?",
      options: ["1 microliter / 1000 nL", "1 cg / 100 g", "1 L / 1000 mL", "1000 m / 1 km"],
      correctIndex: 1,
      whyRightEn: "100 cg = 1 g (since 1 cg = 10⁻² g). Writing '1 cg / 100 g' wrongly implies 1 centigram equals 100 grams!",
      whyRightAr: "الصح إن 100 cg = 1 g (لأن السنتيجرام أصغر من الجرام بـ 100 مرة)، فكتابة 1 cg / 100 g مقلوبة وغلط!",
      whyWrong: [
        "Correct: 1 μL = 10⁻⁶ L and 1000 nL = 1000 × 10⁻⁹ L = 10⁻⁶ L. (معامل صحيح)",
        null,
        "Correct: 1 L = 1000 mL. (معامل صحيح)",
        "Correct: 1000 m = 1 km. (معامل صحيح)"
      ]
    },
    {
      id: "z1-103",
      zNum: 103,
      chapterId: "ch1",
      topicId: "ch1-si",
      dif: "Easy",
      ref: "1.3",
      questionEn: "Which of the following is NOT a fundamental (base) SI metric unit?",
      options: ["meter", "second", "gram", "mole"],
      correctIndex: 2,
      whyRightEn: "The SI base unit of mass is the KILOGRAM (kg), NOT the gram (g)!",
      whyRightAr: "الوحدة الأساسية للكتلة في النظام الدولي SI هي الكيلوجرام (kg) مش الجرام (g)!",
      whyWrong: [
        "Meter (m) IS an SI base unit (length). (وحدة أساسية)",
        "Second (s) IS an SI base unit (time). (وحدة أساسية)",
        null,
        "Mole (mol) IS an SI base unit (amount of substance). (وحدة أساسية)"
      ]
    },
    {
      id: "z1-104",
      zNum: 104,
      chapterId: "ch1",
      topicId: "ch1-si",
      dif: "Easy",
      ref: "1.3",
      questionEn: "Which of the following is NOT a fundamental (base) SI metric unit?",
      options: ["meter", "second", "kilogram", "liter"],
      correctIndex: 3,
      whyRightEn: "Volume is a DERIVED quantity (m³ in SI), and the liter (L = 1 dm³) is an accepted non-SI unit, NOT an SI base unit.",
      whyRightAr: "اللتر (liter) مش من الـ 7 وحدات الأساسية في SI (الحجم كمية مشتقة m³).",
      whyWrong: [
        "Meter (m) IS an SI base unit. (وحدة أساسية)",
        "Second (s) IS an SI base unit. (وحدة أساسية)",
        "Kilogram (kg) IS the SI base unit of mass. (وحدة أساسية)",
        null
      ]
    },
    {
      id: "z1-105",
      zNum: 105,
      chapterId: "ch1",
      topicId: "ch1-si",
      dif: "Easy",
      ref: "1.3",
      questionEn: "Which of the following has a different value on the moon compared to Earth?",
      options: ["mass", "weight", "time", "moles"],
      correctIndex: 1,
      whyRightEn: "Weight is gravitational force (depends on gravity → ~1/6 on the moon), while mass and moles are intrinsic amounts of matter.",
      whyRightAr: "الوزن (Weight) بيعتمد على الجاذبية فبيقل على القمر، بعكس الكتلة والمولات.",
      whyWrong: [
        "Mass is constant everywhere regardless of gravity. (الكتلة ثابتة)",
        null,
        "Time interval is independent of lunar vs. Earth gravity here. (الزمن ثابت)",
        "Moles simply count particles, independent of gravity. (عدد المولات ثابت)"
      ]
    },
    {
      id: "z1-106",
      zNum: 106,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "How should the number 1.230 × 10³ be properly expressed as a decimal (preserving 4 significant figures)?",
      options: ["1230", "0.001230", "1230.0", "1230."],
      correctIndex: 3,
      whyRightEn: "1.230 × 10³ = 1230 with FOUR significant figures. Adding an explicit decimal point at the end ('1230.') makes the trailing zero significant without adding a 5th digit.",
      whyRightAr: "1.230 × 10³ فيها 4 أرقام معنوية؛ لما نكتبها 1230. (بنقطة عشرية في الآخر) بتأكد إن الصفر الأخير معنوي فيبقوا 4 أرقام بالظبط.",
      whyWrong: [
        "1230 without a decimal point has an ambiguous trailing zero (usually treated as 3 s.f.). (بدون نقطة الصفر مبهم فكأنهم 3 بس)",
        "0.001230 is 1.230 × 10⁻³, wrong exponent sign! (ده أس سالب −3)",
        "1230.0 has FIVE significant figures instead of 4. (فيه 5 أرقام معنوية مش 4)",
        null
      ]
    },
    {
      id: "z1-107",
      zNum: 107,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "Calculate 5.1234 + 0.033 ÷ 1.650 and report to the correct number of significant figures:",
      options: ["3.1", "3.125", "5.143", "5.1"],
      correctIndex: 2,
      whyRightEn: "Division first: 0.033 (2 s.f.) ÷ 1.650 (4 s.f.) = 0.020 (2 s.f. → 3 d.p.). Then addition: 5.1234 (4 d.p.) + 0.020 (3 d.p.) = 5.1434 → round to 3 d.p. = 5.143.",
      whyRightAr: "القسمة الأول: 0.033 ÷ 1.650 = 0.020 (رقمين معنويين = 3 خانات عشرية). الجمع: 5.1234 + 0.020 = 5.1434، وبأقل خانات عشرية (3) ← 5.143.",
      whyWrong: [
        "3.1 violated order of operations by adding (5.1234 + 0.033) BEFORE dividing by 1.650! (خالف ترتيب العمليات وجمع قبل ما يقسم)",
        "3.125 also violated order of operations! (خالف ترتيب العمليات)",
        null,
        "5.1 mistakenly rounded the final sum to 2 s.f. instead of 3 d.p. (استخدم قاعدة القسمة على الجمع)"
      ]
    },
    {
      id: "z1-108",
      zNum: 108,
      chapterId: "ch1",
      topicId: "ch1-sigfigs",
      dif: "Easy",
      ref: "1.5",
      questionEn: "When 87.7 is added to 73.841, the result should be reported with ___ significant figures. And when 87.7 is divided by 73.841, the result should be reported with ___ significant figures.",
      options: ["3, 3", "3, 5", "4, 3", "4, 4"],
      correctIndex: 2,
      whyRightEn: "Addition: 87.7 (1 d.p.) + 73.841 (3 d.p.) = 161.541 → 1 d.p. = 161.5 (4 s.f.). Division: 87.7 (3 s.f.) ÷ 73.841 (5 s.f.) → fewest s.f. = 3 s.f. (1.19).",
      whyRightAr: "في الجمع: 87.7 + 73.841 = 161.541 ← لأقل خانات عشرية (1) تبقى 161.5 (4 أرقام معنوية). في القسمة: أقل أرقام معنوية 3 (عند 87.7) ← 4 و3.",
      whyWrong: [
        "3 for the sum forgets that 87.7 + 73.841 crosses 100 (161.5 has 4 s.f.!). (المجموع عدّى الـ 100 فبقى 4 أرقام معنوية مش 3)",
        "Both numbers are wrong (5 s.f. is the larger count, not the fewest). (أخد الأكبر بدل الأصغر في القسمة)",
        null,
        "4 for division ignores that 87.7 has only 3 s.f. (87.7 فيها 3 أرقام معنوية بس)"
      ]
    },
    {
      id: "z1-109",
      zNum: 109,
      chapterId: "ch1",
      topicId: "ch1-si",
      dif: "Easy",
      ref: "1.7",
      questionEn: "A wavelength of red light is measured at 655 nm. What is this measurement in cm?",
      options: ["6.55 cm", "0.00655 cm", "6.55 × 10⁻⁵ cm", "6.55 × 10⁻⁷ cm"],
      correctIndex: 2,
      whyRightEn: "655 nm × (10⁻⁹ m / 1 nm) × (10² cm / 1 m) = 655 × 10⁻⁷ cm = 6.55 × 10⁻⁵ cm.",
      whyRightAr: "655 × 10⁻⁹ m = 6.55 × 10⁻⁷ m، نضرب في 100 للتحويل لـ cm ← 6.55 × 10⁻⁵ cm.",
      whyWrong: [
        "6.55 cm is 100,000× too large. (كبير جداً)",
        "0.00655 cm = 6.55 × 10⁻³ cm (off by 10²). (فرق 10²)",
        null,
        "6.55 × 10⁻⁷ is in METRES (m), forgetting to multiply by 100 for cm! (ده بالمتر مش بالسنتيمتر)"
      ]
    },
    {
      id: "z1-110",
      zNum: 110,
      chapterId: "ch1",
      topicId: "ch1-class",
      dif: "Easy",
      ref: "1.1",
      questionEn: "Which separation technique is based on differences in the volatility of the substances to be separated?",
      options: ["filtration", "distillation", "solvent extraction", "paper chromatography"],
      correctIndex: 1,
      whyRightEn: "Distillation heats a liquid mixture so the more volatile (lower boiling-point) component vaporizes first and is then condensed and collected.",
      whyRightAr: "التقطير (Distillation) بيعتمد على اختلاف التطاير (Volatility) ودرجات الغليان.",
      whyWrong: [
        "Filtration separates an insoluble solid from a liquid by particle size. (الترشيح للمواد غير الذائبة)",
        null,
        "Solvent extraction separates components based on differing solubility. (الاستخلاص بيعتمد على الذوبانية)",
        "Paper chromatography relies on differing attraction to mobile vs. stationary phases. (الكروماتوجرافيا بتعتمد على الانجذاب للطور المتحرك والثابت)"
      ]
    }
  ]
};