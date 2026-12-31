/* =========================================================
   General Chemistry I — Core Application Engine (100% MCQ)
   ⭐ By Gpa 4 | Audio, Canvas, 25-Q Placement, Chapters,
   Full Zumdahl MCQ Bank, 60-MCQ Final Simulator,
   Interactive Periodic Table, Reports & localStorage State
   ========================================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "chem1_gpa4_mcq_v2";
  const EXAM_DATE = new Date("2026-12-31T09:00:00+02:00"); // الخميس 31 ديسمبر 2026، 9:00 صباحاً بتوقيت مصر
  const EXAM_END = new Date("2026-12-31T11:00:00+02:00");
  const CHAPTER_ORDER = ["ch1", "ch2", "ch3", "ch4", "ch5"];
  const ZUMDAHL_ORDER = ["z_ch1", "z_ch2", "z_ch3", "z_ch7", "z_ch8", "z_ch9", "z_ch20"];
  const LETTERS = ["A", "B", "C", "D", "E"];

  const CHAPTER_PROBLEM_AR = {
    ch1: [
      { question: "احسب 5.1234 + (0.033 ÷ 1.650)، واكتب الناتج بعدد الأرقام المعنوية الصحيح.", steps: [
        "نبدأ بالقسمة لأنها داخل الأقواس: 0.033 ÷ 1.650 = 0.020. الناتج هنا دقته رقمين معنويين.",
        "في القسمة نلتزم بأقل عدد من الأرقام المعنوية؛ لذلك 0.020 دقيق حتى خانة الألف، أي 3 منازل عشرية.",
        "دلوقتي نجمع: 5.1234 + 0.020 = 5.1434. في الجمع نلتزم بأقل عدد من المنازل العشرية، وهو 3.",
        "نقرّب إلى 3 منازل عشرية: 5.1434 تصبح 5.143."
      ] },
      { question: "حوّل طول موجي مقداره 655 nm إلى سنتيمتر (cm).", steps: [
        "الأول نحوّل من نانومتر إلى المتر: 655 nm × (10⁻⁹ m / 1 nm) = 6.55 × 10⁻⁷ m.",
        "بعدها نحوّل من متر إلى سنتيمتر: (6.55 × 10⁻⁷ m) × (10² cm / 1 m) = 6.55 × 10⁻⁵ cm.",
        "نراجع الأرقام المعنوية: 655 فيها 3 أرقام معنوية، فالإجابة 6.55 × 10⁻⁵ cm."
      ] },
      { question: "حوّل 44.7 m³ إلى mm³.", steps: [
        "نكتب علاقة الوحدات العادية الأول: 1 m = 10³ mm.",
        "عشان الوحدة مكعبة، نكعّب الطرفين: 1 m³ = (10³ mm)³ = 10⁹ mm³.",
        "نضرب في عامل التحويل: 44.7 m³ × (10⁹ mm³ / 1 m³) = 44.7 × 10⁹ mm³ = 4.47 × 10¹⁰ mm³."
      ] }
    ],
    ch2: [
      { question: "البروم كتلته الذرية المتوسطة 79.904 u. لو نسبة ⁷⁹Br هي 50.69%، احسب كتلة النظير ⁸¹Br.", steps: [
        "نطلع نسبة النظير التاني: 100% − 50.69% = 49.31%، وبالعدد العشري f₂ = 0.4931.",
        "نكتب المتوسط الوزني: 79.904 = (0.5069)(78.9183) + (0.4931)(M₂).",
        "نحسب الجزء المعروف: (0.5069)(78.9183) = 40.0037.",
        "نعزل كتلة النظير المجهول: M₂ = (79.904 − 40.0037) / 0.4931 = 80.917 u."
      ] },
      { question: "يتفاعل 5.00 g من H₂ مع 32.0 g من O₂. حدّد المتفاعل المحدد، وكتلة الماء الناتجة، وكتلة H₂ الفائضة.", steps: [
        "نحوّل الكتل إلى مولات: n(H₂) = 5.00 / 2.016 = 2.480 mol، و n(O₂) = 32.0 / 32.00 = 1.000 mol.",
        "نقسم مولات كل متفاعل على معامله: H₂ → 2.480 / 2 = 1.240، و O₂ → 1.000 / 1 = 1.000. الأصغر هو O₂، إذن هو المحدِّد.",
        "نحسب الماء من O₂ المحدِّد: 1.000 mol O₂ × (2 mol H₂O / 1 mol O₂) × 18.02 g/mol = 36.0 g H₂O.",
        "نحسب H₂ المستهلك ثم الفائض: 2 × 1.000 = 2.000 mol؛ الفائض = 2.480 − 2.000 = 0.480 mol × 2.016 g/mol ≈ 0.97 g."
      ] },
      { question: "مركّب يحتوي على 24.2% كربون و4.0% هيدروجين، وكتلته المولية 150 g/mol. أوجد الصيغة الأولية والجزيئية.", steps: [
        "نحسب نسبة الكلور: 100 − 24.2 − 4.0 = 71.8%. نفترض عينة كتلتها 100 g عشان النسب تبقى جرامات.",
        "نحوّل كل كتلة إلى مولات: C = 24.2/12.01 = 2.015؛ H = 4.0/1.008 = 3.97؛ Cl = 71.8/35.45 = 2.025.",
        "نقسم على أصغر عدد، 2.015: النسب تقريباً C = 1 و H = 2 و Cl = 1؛ إذن الصيغة الأولية CH₂Cl وكتلتها 49.48 g/mol.",
        "نقارن بالكتلة المولية: n = 150 / 49.48 = 3.03 ≈ 3. نضرب الأرقام في 3، فالصيغة الجزيئية C₃H₆Cl₃."
      ] }
    ],
    ch3: [
      { question: "ضوء طوله الموجي 450 nm. احسب تردده وطاقة الفوتون الواحد.", steps: [
        "نحوّل الطول الموجي إلى متر: λ = 450 nm × (10⁻⁹ m / 1 nm) = 4.50 × 10⁻⁷ m.",
        "نستخدم ν = c / λ: (2.998 × 10⁸ m/s) / (4.50 × 10⁻⁷ m) = 6.66 × 10¹⁴ s⁻¹.",
        "نحسب الطاقة من E = hν: (6.626 × 10⁻³⁴ J·s)(6.662 × 10¹⁴ s⁻¹) = 4.41 × 10⁻¹⁹ J."
      ] },
      { question: "إلكترون في ذرة هيدروجين يهبط من n = 4 إلى n = 2. احسب تغيّر الطاقة والطول الموجي للضوء الناتج.", steps: [
        "نعوّض في معادلة فرق الطاقة: ΔE = 2.18 × 10⁻¹⁸ (1/4² − 1/2²) = −4.09 × 10⁻¹⁹ J.",
        "الإشارة سالبة معناها الإلكترون فقد طاقة وهو نازل من n = 4 إلى n = 2؛ إذن العملية انبعاث.",
        "نحسب الطول الموجي بالمقدار الموجب للطاقة: λ = hc / |ΔE| = 4.86 × 10⁻⁷ m = 486 nm."
      ] },
      { question: "احسب طول موجة دي برولي لجسيم كتلته 1.673 × 10⁻²⁷ kg وسرعته 2.90 × 10⁸ m/s، ثم حوّله إلى nm.", steps: [
        "نتأكد من الوحدات قبل التعويض: الكتلة بالكيلوجرام والسرعة بالمتر لكل ثانية، فالوحدات مناسبة.",
        "نستخدم λ = h / (mv): (6.626 × 10⁻³⁴) / [(1.673 × 10⁻²⁷)(2.90 × 10⁸)] = 1.366 × 10⁻¹⁵ m.",
        "نحوّل المتر إلى نانومتر بضرب في 10⁹: 1.366 × 10⁻¹⁵ m × 10⁹ nm/m = 1.37 × 10⁻⁶ nm."
      ] }
    ],
    ch4: [
      { question: "باستخدام دورة بورن-هابر وبيانات تكوين NaCl، احسب طاقة الشبكة البلورية U.", steps: [
        "نكتب قانون هس للدورة: ΔH_f(NaCl) = ΔH_sub + ½BE(Cl₂) + IE₁ + EA + U.",
        "نجمع القيم المعروفة: +108 + 122 + 496 − 349 = +377 kJ/mol.",
        "نعوّض بقيمة ΔH_f ونحل للمجهول: −411 = +377 + U؛ إذن U = −788 kJ/mol، ومقدارها 788 kJ/mol."
      ] },
      { question: "احسب ΔH° للتفاعل من طاقات الروابط المعطاة.", steps: [
        "نكتب شكل المتفاعلات والنواتج عشان نعرف الروابط اللي هتتكسر واللي هتتكوّن: H−C≡N + 2 H−H → H₃C−NH₂.",
        "نجمع طاقات الروابط المكسورة: 1(C−H) + 1(C≡N) + 2(H−H) = 413 + 891 + 2(432) = 2168 kJ.",
        "نجمع طاقات الروابط المتكوّنة: 3(C−H) + 1(C−N) + 2(N−H) = 3(413) + 305 + 2(391) = 2326 kJ.",
        "نطرح طاقة الروابط المتكوّنة من المكسورة: ΔH° = 2168 − 2326 = −158 kJ."
      ] },
      { question: "للجزيء ClF₃، حدّد الشكل الهندسي والتهجين وهل الجزيء قطبي.", steps: [
        "نحسب إلكترونات التكافؤ: 7(Cl) + 3(7)(F) = 28 e⁻.",
        "نوزّع الإلكترونات: 3 روابط Cl−F تستهلك 6 e⁻، وثمانيات الفلور تستهلك 18 e⁻؛ يتبقى 4 e⁻ كزوجين منفردين على Cl.",
        "نعدّ مناطق الإلكترونات: 3 ذرات مرتبطة + زوجان منفردان = 5 مناطق؛ الرمز AX₃E₂، وهندسة الإلكترونات ثنائية الهرم ثلاثي القاعدة والتهجين dsp³ (sp³d).",
        "الزوجان المنفردان في الموضعين الاستوائيين؛ شكل الجزيء T وغير متماثل، لذلك ClF₃ قطبي."
      ] }
    ],
    ch5: [
      { question: "يتفاعل 171.5 g من CH₄ مع 171.5 g من H₂O عند 945 °C و11.0 atm. احسب حجم H₂ الناتج.", steps: [
        "نحوّل الكتل إلى مولات: n(CH₄) = 171.5 / 16.04 = 10.69 mol؛ و n(H₂O) = 171.5 / 18.02 = 9.52 mol. النسبة 1:1، فالماء هو المحدِّد.",
        "من المعادلة، كل 1 mol من H₂O المحدِّد ينتج 3 mol من H₂: n(H₂) = 3 × 9.52 = 28.56 mol.",
        "نحوّل الحرارة إلى كلفن: T = 945 + 273 = 1218 K.",
        "نستخدم قانون الغاز المثالي: V = nRT/P = (28.56)(0.08206)(1218) / 11.0 = 259 L."
      ] }
    ]
  };

  /* =========================================================
     1. WEB AUDIO SOUND ENGINE (Unlocked after "Start" click)
     ========================================================= */
  const SoundEngine = {
    ctx: null,
    enabled: false,
    unlocked: false,

    init(enableAudio) {
      this.enabled = !!enableAudio;
      if (enableAudio) {
        this.unlock();
      }
      this.updateIcon();
    },

    unlock() {
      try {
        if (!this.ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === "suspended") {
          this.ctx.resume();
        }
        this.unlocked = true;
      } catch (e) {
        this.unlocked = false;
      }
    },

    toggle() {
      this.enabled = !this.enabled;
      if (this.enabled) {
        this.unlock();
        this.playTransition();
      }
      State.data.soundEnabled = this.enabled;
      State.save();
      this.updateIcon();
      UI.toast(this.enabled ? "🔊 تم تشغيل المؤثرات الصوتية" : "🔇 تم كتم الصوت");
    },

    updateIcon() {
      const ico = document.getElementById("soundIcon");
      const btn = document.getElementById("toggleSoundBtn");
      if (ico) ico.textContent = this.enabled ? "🔊" : "🔇";
      if (btn) btn.classList.toggle("active", !this.enabled);
    },

    tone(freq, duration, type = "sine", vol = 0.08, delay = 0) {
      if (!this.enabled || !this.unlocked || !this.ctx) return;
      try {
        const now = this.ctx.currentTime + delay;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (e) {}
    },

    playTransition() {
      this.tone(480, 0.07, "sine", 0.045, 0);
      this.tone(660, 0.08, "triangle", 0.035, 0.035);
    },

    playCorrect() {
      this.tone(523.25, 0.12, "triangle", 0.08, 0);     // C5
      this.tone(659.25, 0.12, "triangle", 0.08, 0.08);  // E5
      this.tone(783.99, 0.22, "sine", 0.09, 0.16);      // G5
    },

    playWrong() {
      this.tone(330, 0.13, "sine", 0.06, 0);
      this.tone(293.66, 0.18, "sine", 0.055, 0.1);
    },

    playCelebrate() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      const times = [0, 0.09, 0.18, 0.28, 0.42, 0.52];
      notes.forEach((n, i) => {
        this.tone(n, i === notes.length - 1 ? 0.35 : 0.14, "triangle", 0.085, times[i]);
      });
    }
  };

  /* =========================================================
     2. ANIMATED CHEMISTRY BACKGROUND (Subtle Atoms & Bonds)
     ========================================================= */
  const ChemCanvas = {
    canvas: null,
    ctx: null,
    nodes: [],
    rafId: null,

    init() {
      this.canvas = document.getElementById("chemCanvas");
      if (!this.canvas) return;
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }
      this.ctx = this.canvas.getContext("2d");
      this.resize();
      window.addEventListener("resize", () => this.resize());
      this.spawn();
      this.loop();
    },

    resize() {
      if (!this.canvas) return;
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    },

    spawn() {
      const count = Math.min(26, Math.max(12, Math.floor(window.innerWidth / 60)));
      const palette = ["#2563eb", "#0f766e", "#7c3aed", "#be123c", "#0284c7", "#f59e0b"];
      const labels = ["H", "O", "C", "N", "Cl", "Na", "Fe", "Xe", "e⁻"];
      this.nodes = [];
      for (let i = 0; i < count; i++) {
        this.nodes.push({
          x: Math.random() * this.canvas.width,
          y: Math.random() * this.canvas.height,
          vx: (Math.random() - 0.5) * 0.38,
          vy: (Math.random() - 0.5) * 0.38,
          r: 6 + Math.random() * 8,
          color: palette[i % palette.length],
          label: labels[i % labels.length],
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.015,
          isAtom: i % 4 === 0
        });
      }
    },

    loop() {
      const ctx = this.ctx;
      const w = this.canvas.width;
      const h = this.canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < this.nodes.length; i++) {
        const a = this.nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        a.angle += a.spin;
        if (a.x < -30) a.x = w + 30;
        if (a.x > w + 30) a.x = -30;
        if (a.y < -30) a.y = h + 30;
        if (a.y > h + 30) a.y = -30;

        for (let j = i + 1; j < this.nodes.length; j++) {
          const b = this.nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(37, 99, 235, ${(1 - dist / 145) * 0.16})`;
            ctx.lineWidth = 1.2;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const n of this.nodes) {
        if (n.isAtom) {
          ctx.save();
          ctx.translate(n.x, n.y);
          ctx.rotate(n.angle);
          ctx.strokeStyle = "rgba(109, 40, 217, 0.22)";
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.ellipse(0, 0, n.r * 2.4, n.r * 0.9, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.ellipse(0, 0, n.r * 2.4, n.r * 0.9, Math.PI / 3, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        ctx.beginPath();
        ctx.fillStyle = n.color + "33";
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = n.color + "99";
        ctx.font = "700 9px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(n.label, n.x, n.y);
      }

      this.rafId = requestAnimationFrame(() => this.loop());
    }
  };

  /* =========================================================
     3. PERSISTENT STATE (localStorage)
     ========================================================= */
  const State = {
    data: null,

    defaultState() {
      return {
        hideAr: false,
        soundEnabled: true,
        placementDone: false,
        placementSkipped: false,
        placementScore: null, // { correct, total, pct, byChapter: {} }
        chapterScores: {},    // chId: { correct, total, pct, attempts }
        chapterStudied: {},   // chId: true
        chapterActiveTab: {}, // chId: "scratch" | "summary" | "formulas" | "problems" | "mistakes" | "quiz"
        zumdahlAnswers: {},   // zChKey: { qId: optIdx }
        finalBest: null,      // { earned, total, pct }
        finalAttempt: null    // { mode, status, currentIndex, secondsLeft, mcqAnswers: {} }
      };
    },

    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          this.data = Object.assign(this.defaultState(), JSON.parse(raw));
          if (!this.data.zumdahlAnswers) this.data.zumdahlAnswers = {};
          return;
        }
      } catch (e) {}
      this.data = this.defaultState();
    },

    save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      } catch (e) {}
    },

    reset() {
      if (!confirm("هل أنت متأكد من مسح كل التقدم والدرجات المحفوظة (بما فيها بنك Zumdahl والفاينل) والبدء من جديد؟")) return;
      this.data = this.defaultState();
      this.save();
      UI.toast("🗑️ تم مسح التقدم بنجاح");
      App.refreshGlobalUI();
      App.navigate("home");
    }
  };

  /* =========================================================
     4. UI HELPERS (Toast, Escaping, Full Option Explanations)
     ========================================================= */
  const UI = {
    toastTimer: null,

    toast(msg) {
      const box = document.getElementById("toastBox");
      if (!box) return;
      box.textContent = msg;
      box.classList.add("show");
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => box.classList.remove("show"), 2600);
    },

    esc(str) {
      return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    },

    formatChemistryText(escaped) {
      const sup = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁺": "+", "⁻": "−", "⁼": "=", "⁽": "(", "⁾": ")", "ⁿ": "n" };
      const sub = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9", "₊": "+", "₋": "−", "₌": "=", "₍": "(", "₎": ")", "ₐ": "a", "ₑ": "e", "ₕ": "h", "ᵢ": "i", "ⱼ": "j", "ₖ": "k", "ₗ": "l", "ₘ": "m", "ₙ": "n", "ₒ": "o", "ₚ": "p", "ᵣ": "r", "ₛ": "s", "ₜ": "t", "ᵤ": "u", "ᵥ": "v", "ₓ": "x" };
      return String(escaped)
        .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿ]+/gu, (run) => `<sup>${Array.from(run, (ch) => sup[ch]).join("")}</sup>`)
        .replace(/[₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ]+/gu, (run) => `<sub>${Array.from(run, (ch) => sub[ch]).join("")}</sub>`);
    },


    ltr(str) {
      return `<bdi dir="ltr">${this.formatChemistryText(this.esc(str))}</bdi>`;
    },

    mixed(str) {
      return this.esc(str).replace(/(?:\(|\[)?[A-Za-z0-9][A-Za-z0-9 _.,+−\-*/=<>≤≥≈×÷%()\[\]{}|^₂₃₄₅₆₇₈₉₀₁⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻→⇌°μΩÅ]+/g, (run) => {
        const content = run.replace(/\s+$/u, "");
        return `<bdi dir="ltr">${this.formatChemistryText(content)}</bdi>${run.slice(content.length)}`;
      });
    },

    contextNote(str) {
      const value = String(str ?? "");
      if (/[\u0590-\u08FF]/u.test(value)) {
        return `<div class="ar-block" dir="rtl"><strong>ملاحظة / معطيات:</strong><br>${this.mixed(value)}</div>`;
      }
      return `<div class="en-block" dir="ltr"><strong>Context / Given:</strong><br>${this.ltr(value)}</div>`;
    },

    explanationText(str) {
      const value = String(str ?? "");
      const hasArabic = /[\u0590-\u08FF]/u.test(value);
      const arabicGloss = value.match(/^(.*?)\s*\(([^()]*[\u0590-\u08FF][^()]*)\)\s*$/u);
      if (document.body.classList.contains("hide-ar")) {
        const english = arabicGloss ? arabicGloss[1].trim() : value;
        return `<div class="en-block" dir="ltr">${this.ltr(english)}</div>`;
      }
      if (arabicGloss) {
        const arabicFirst = `${arabicGloss[2].trim()} — ${arabicGloss[1].trim()}`;
        return `<div class="ar-block" dir="rtl">${this.mixed(arabicFirst)}</div>`;
      }
      return hasArabic
        ? `<div class="ar-block" dir="rtl">${this.mixed(value)}</div>`
        : `<div class="en-block" dir="ltr">${this.ltr(value)}</div>`;
    },

    lessonBlocks(html) {
      const parts = String(html || "").split(/<br\s*\/?\s*>/i).map((part) => part.trim()).filter(Boolean);
      return parts.map((part, index) => {
        const isBullet = /^(?:•|–|\d+[.)])\s*/.test(part);
        const content = part.replace(/^(?:•|–|\d+[.)])\s*/, "");
        return `<article class="lesson-step-card ${index === 0 ? "is-intro" : ""} ${isBullet ? "has-marker" : ""}">
          <span class="lesson-step-index">${String(index + 1).padStart(2, "0")}</span>
          <div class="lesson-step-copy ar-block">${content}</div>
        </article>`;
      }).join("");
    },

    renderOptionExplanation(q, userIdx) {
      const isRight = userIdx === q.correctIndex;
      const correctLetter = LETTERS[q.correctIndex] || "?";
      const wrongItemsHtml = q.options
        .map((opt, idx) => {
          if (idx === q.correctIndex) return "";
          const reason = (q.whyWrong && q.whyWrong[idx]) || "Incorrect option.";
          const pickedMark = idx === userIdx ? " <strong style='color:#dc2626;'><span class='ar'>(اختيارك)</span><span class='en-only-label en'>(Your choice)</span></strong>" : "";
          return `
            <div class="wrong-reason-item">
              <strong class="en" dir="ltr">❌ ${LETTERS[idx]} (${this.ltr(opt)}):</strong>${pickedMark}
              <div style="margin-top:2px;">${this.explanationText(reason)}</div>
            </div>`;
        })
        .join("");

      return `
        <div class="explain-panel ${isRight ? "is-right" : "is-wrong"}">
          <div class="explain-verdict">
            ${
              isRight
                ? `✅ <span class="ar">إجابة صحيحة! عاش يا بطل — وده السبب عشان تتأكد إنك فاهم مش هابد:</span><span class="en-only-label en">Correct! Here is the full reasoning:</span>`
                : `💡 <span class="ar">قريبة! الإجابة الصح هي <strong><bdi dir="ltr">${correctLetter}</bdi></strong> — ركّز في السبب عشان متغلطش فيها في الفاينل:</span><span class="en-only-label en">Not quite — Correct answer is <strong><bdi dir="ltr">${correctLetter}</bdi></strong>:</span>`
            }
          </div>

          <div class="explain-why-right">
            <div style="font-weight:800;color:#15803d;margin-bottom:4px;">
              ✅ <span class="ar">ليه الإجابة (${correctLetter}) صح؟</span><span class="en-only-label en">Why (${correctLetter}) is Correct:</span>
            </div>
            <div class="en-block explanation-en-text" dir="ltr" style="margin-bottom:4px;">${this.ltr(q.whyRightEn)}</div>
            <div class="ar-block" style="color:#065f46;font-size:0.88rem;">${this.mixed(q.whyRightAr)}</div>
          </div>

          <div style="font-weight:800;color:#991b1b;font-size:0.86rem;margin:8px 0 6px;">
            🔍 <span class="ar">وليه باقي الاختيارات غلط؟</span><span class="en-only-label en">Why the other options are wrong:</span>
          </div>
          <div class="explain-why-wrong-list">
            ${wrongItemsHtml}
          </div>
        </div>`;
    }
  };

  /* =========================================================
     5. COUNTDOWN & DYNAMIC STUDY PLAN
     ========================================================= */
  const Scheduler = {
    getRemainingMs() {
      return EXAM_DATE.getTime() - Date.now();
    },

    updateClock() {
      const now = Date.now();
      const diff = EXAM_DATE.getTime() - now;
      const navEl = document.getElementById("navCountdown");
      const ovEl = document.getElementById("overlayCountdown");
      const dEl = document.getElementById("cdDays");
      const hEl = document.getElementById("cdHours");
      const mEl = document.getElementById("cdMins");
      const sEl = document.getElementById("cdSecs");

      if (diff <= 0) {
        const msg = now <= EXAM_END.getTime() ? "EXAM IN PROGRESS!" : "EXAM COMPLETED ✓";
        if (navEl) navEl.textContent = msg;
        if (ovEl) ovEl.textContent = msg;
        [dEl, hEl, mEl, sEl].forEach((el) => { if (el) el.textContent = "00"; });
        return;
      }

      const totalSec = Math.floor(diff / 1000);
      const days = Math.floor(totalSec / 86400);
      const hours = Math.floor((totalSec % 86400) / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      const pad = (n) => String(n).padStart(2, "0");

      if (dEl) dEl.textContent = pad(days);
      if (hEl) hEl.textContent = pad(hours);
      if (mEl) mEl.textContent = pad(mins);
      if (sEl) sEl.textContent = pad(secs);

      const compact = days > 0 ? `${days}d ${pad(hours)}h ${pad(mins)}m` : `${pad(hours)}:${pad(mins)}:${pad(secs)}`;
      if (navEl) navEl.textContent = compact;
      if (ovEl) ovEl.textContent = `${pad(days)}d : ${pad(hours)}h : ${pad(mins)}m : ${pad(secs)}s`;
    },

    renderStudyPlan() {
      const box = document.getElementById("studyPlanContainer");
      const badge = document.getElementById("studyPlanBadge");
      if (!box || !badge) return;

      const hoursLeft = Math.max(0, this.getRemainingMs() / 3600000);
      const weakChapters = CHAPTER_ORDER.filter((id) => {
        const sc = App.getChapterEffectivePct(id);
        return sc !== null && sc < 70;
      });

      let modeTitleAr = "";
      let modeTitleEn = "";
      let steps = [];

      if (hoursLeft > 24) {
        modeTitleAr = `خطة الإنقاذ الكاملة (باقي ~${Math.round(hoursLeft)} ساعة)`;
        modeTitleEn = `Full Mastery Plan (~${Math.round(hoursLeft)}h left)`;
        steps = [
          { time: "المرحلة 1 (3 ساعات)", title: "تحديد المستوى + شابتر 1 و2", desc: "اعمل تحديد المستوى (25 سؤال)، ابدأ بشابتر 1 و2 (الأرقام المعنوية والمول والمتفاعل المحدد) وحل أسئلتهم في بنك Zumdahl.", action: "App.navigate('placement')" },
          { time: "المرحلة 2 (3.5 ساعات)", title: "الكم والتركيب الإلكتروني: شابتر 3", desc: "اتقن بور وريدبرج ودي برولي وأعداد الكم واستثناءات Cr وCu، وطبق على Zumdahl Ch.7.", action: "App.navigate('chapter','ch3')" },
          { time: "المرحلة 3 (4 ساعات)", title: "الدورية والروابط: شابتر 4 + Ch.20", desc: "ركز على استثناءات IE₁ وبورن-هابر ولويس وVSEPR والتهجين وMOT، وطبق على Zumdahl Ch.8 وCh.9 وCh.20.", action: "App.navigate('chapter','ch4')" },
          { time: "المرحلة 4 (ساعتين + مراجعة)", title: "محاكي الفاينل (60 MCQ) + بنك الأخطاء", desc: "اقفل العربي، ادخل محاكي الفاينل بتايمر ساعتين، وراجع كل غلطة مع صفحة الثوابت والأخطاء الشائعة.", action: "App.navigate('final')" }
        ];
      } else if (hoursLeft > 8) {
        modeTitleAr = `خطة ليلة الامتحان المركزة (باقي ~${Math.round(hoursLeft)} ساعة)`;
        modeTitleEn = `Focused Eve-of-Exam Plan (~${Math.round(hoursLeft)}h left)`;
        steps = [
          { time: "أول ساعتين", title: "تحديد المستوى + ملخصات الشباتر الضعيفة", desc: "اعمل اختبار الـ 25 سؤال، وابدأ فوراً بملخص المراجعة والقوانين للشباتر الحمراء/الصفراء.", action: "App.navigate('placement')" },
          { time: "تاني 3 ساعات", title: "تدريب مكثف على بنك Zumdahl (MCQ)", desc: "حل أسئلة الاختيارات في بنك Zumdahl واقرأ ليه كل اختيار صح أو غلط عشان تثبّت كل التريكات.", action: "App.navigate('zumdahl')" },
          { time: "تالت ساعتين", title: "محاكي الفاينل (60 سؤال MCQ)", desc: "اقفل العربي وحل امتحان الفاينل الكامل بتايمر ساعتين عشان تعيش جو اللجنة الحقيقي.", action: "App.navigate('final')" },
          { time: "آخر ساعة قبل النوم", title: "صفحة الثوابت + الأخطاء الشائعة", desc: "مراجعة سريعة للثوابت (c, h, R, K, Nₐ) وتصحيحات أخطاء الطباعة والاستثناءات (Cr, Cu, N>O, Mg>Al, Cl₂>F₂).", action: "App.navigate('mistakes')" }
        ];
      } else {
        modeTitleAr = hoursLeft > 0 ? `خطة الساعات الأخيرة قبل اللجنة (باقي ${Math.ceil(hoursLeft)} س)` : "خطة المراجعة السريعة";
        modeTitleEn = hoursLeft > 0 ? `Final Sprint Plan (${Math.ceil(hoursLeft)}h left)` : "Rapid Sprint Review";
        steps = [
          { time: "أول 30 دقيقة", title: "الثوابت + القوانين + الاستثناءات", desc: "عدّي على صفحة الثوابت والأخطاء الشائعة وتأكد إنك حافظ التحويلات (nm→m, g→kg) واستثناءات IE والتوزيع.", action: "App.navigate('constants')" },
          { time: "تاني 60 دقيقة", title: "مراجعة أخطائك في بنك Zumdahl", desc: "افتح فلتر (الأخطاء فقط) في بنك Zumdahl وراجع الأسئلة اللي وقعت فيها قبل كده.", action: "App.navigate('zumdahl')" },
          { time: "آخر 60 دقيقة", title: "محاكي الفاينل (60 MCQ) بوضع التدريب", desc: "اقفل العربي وحل أكبر عدد ممكن من أسئلة الفاينل مع قراءة شرح كل اختيار.", action: "App.navigate('final')" }
        ];
      }

      badge.innerHTML = `<span class="ar">${modeTitleAr}</span><span class="en-only-label en">${modeTitleEn}</span>`;

      const weakBanner = weakChapters.length
        ? `<div class="warn-box ar" style="margin-bottom:12px;">
            🎯 <strong>أولوية مخصصة لمستواك الحالي:</strong> نتائجك بتقول إنك محتاج تركز الأول على:
            ${weakChapters.map((id) => `<button class="btn btn-sm btn-outline" style="margin:2px 4px;" onclick="App.navigate('chapter','${id}')">${window.CHEM_DATA.chapters[id].shortTitleAr}</button>`).join("")}
           </div>`
        : "";

      box.innerHTML = `
        ${weakBanner}
        <div class="study-plan-steps">
          ${steps.map((s) => `
            <div class="plan-step">
              <div class="plan-step-time">${s.time}</div>
              <h4 class="ar">${s.title}</h4>
              <p class="ar">${s.desc}</p>
              <button class="btn btn-sm btn-outline" style="margin-top:10px;" onclick="${s.action}">ابدأ الخطوة ←</button>
            </div>
          `).join("")}
        </div>`;
    }
  };

  /* =========================================================
     6. MAIN APPLICATION CONTROLLER
     ========================================================= */
  const App = {
    currentView: "home",
    currentChapterId: "ch1",
    activeQuiz: null,
    placementState: null,
    finalTimerId: null,
    ptFilter: "all",
    ptSearch: "",
    ptSelectedZ: 24,
    mistakesFilter: "all",

    // Zumdahl Bank active session
    zumdahlActiveKey: null,
    zumdahlFilter: "all", // all | unanswered | wrong | right
    zumdahlIndex: 0,

    init() {
      State.load();
      this.applySavedPreferences();
      this.bindGlobalEvents();
      ChemCanvas.init();
      Scheduler.updateClock();
      setInterval(() => Scheduler.updateClock(), 1000);
      this.refreshGlobalUI();
      this.renderHomeChapters();
      Scheduler.renderStudyPlan();
    },

    applySavedPreferences() {
      if (State.data.hideAr) {
        document.body.classList.add("hide-ar");
        const t = document.getElementById("toggleArText");
        const btn = document.getElementById("toggleArBtn");
        if (t) t.textContent = "إظهار العربي";
        if (btn) btn.classList.add("active");
      }
      SoundEngine.enabled = !!State.data.soundEnabled;
      SoundEngine.updateIcon();
    },

    bindGlobalEvents() {
      const startAudio = document.getElementById("startWithAudioBtn");
      const overlay = document.getElementById("startOverlay");

      const dismissOverlay = (enableSound) => {
        State.data.soundEnabled = enableSound;
        State.save();
        SoundEngine.init(enableSound);
        if (enableSound) SoundEngine.playCelebrate();
        if (overlay) overlay.classList.add("dismissed");
      };

      if (startAudio) startAudio.addEventListener("click", () => dismissOverlay(true));

      const brandBtn = document.getElementById("brandHomeBtn");
      if (brandBtn) {
        brandBtn.addEventListener("click", () => this.navigate("home"));
        brandBtn.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this.navigate("home"); }
        });
      }

      const toggleAr = document.getElementById("toggleArBtn");
      if (toggleAr) {
        toggleAr.addEventListener("click", () => {
          SoundEngine.playTransition();
          const hidden = document.body.classList.toggle("hide-ar");
          State.data.hideAr = hidden;
          State.save();
          const txt = document.getElementById("toggleArText");
          if (txt) txt.textContent = hidden ? "إظهار العربي" : "إخفاء العربي";
          toggleAr.classList.toggle("active", hidden);
          this.applyChapterLanguageMode(hidden);
          UI.toast(hidden ? "🌐 English Exam Mode ON (العربي مخفي)" : "🌐 تم إظهار الشرح العربي");
        });
      }

      const toggleSound = document.getElementById("toggleSoundBtn");
      if (toggleSound) toggleSound.addEventListener("click", () => SoundEngine.toggle());

      const resetBtn = document.getElementById("resetProgressBtn");
      if (resetBtn) resetBtn.addEventListener("click", () => State.reset());

      const nav = document.getElementById("mainNav");
      if (nav) {
        nav.addEventListener("click", (e) => {
          const btn = e.target.closest(".nav-pill");
          if (!btn) return;
          const view = btn.dataset.view;
          const ch = btn.dataset.ch || null;
          this.navigate(view, ch);
        });
      }

      const closeModal = document.getElementById("closeReportModal");
      const modalBg = document.getElementById("reportModal");
      if (closeModal) closeModal.addEventListener("click", () => this.closeReport());
      if (modalBg) {
        modalBg.addEventListener("click", (e) => {
          if (e.target === modalBg) this.closeReport();
        });
      }
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") this.closeReport();
      });
    },

    navigate(view, chId = null, tabOverride = null) {
      SoundEngine.playTransition();
      this.currentView = view;
      if (chId) this.currentChapterId = chId;

      document.querySelectorAll(".view").forEach((s) => s.classList.remove("active"));
      const target = document.getElementById(`view-${view}`);
      if (target) target.classList.add("active");

      document.querySelectorAll(".nav-pill").forEach((p) => {
        const match = p.dataset.view === view && (!chId || p.dataset.ch === chId);
        p.classList.toggle("active", match);
      });

      if (view === "home") {
        this.renderHomeChapters();
        Scheduler.renderStudyPlan();
      } else if (view === "placement") {
        this.renderPlacementView();
      } else if (view === "chapter") {
        const ch = chId || this.currentChapterId || "ch1";
        if (tabOverride) State.data.chapterActiveTab[ch] = tabOverride;
        this.renderChapterView(ch);
      } else if (view === "zumdahl") {
        this.renderZumdahlView();
      } else if (view === "final") {
        this.renderFinalView();
      } else if (view === "periodic") {
        this.renderPeriodicView();
      } else if (view === "constants") {
        this.renderConstantsView();
      } else if (view === "mistakes") {
        this.renderMistakesView();
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    goToTopic(chapterId, topicId) {
      this.closeReport();
      this.navigate("chapter", chapterId, "scratch");
      setTimeout(() => {
        const el = document.getElementById(`lesson-${topicId}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          el.style.boxShadow = "0 0 0 4px rgba(37, 99, 235, 0.35)";
          setTimeout(() => { el.style.boxShadow = ""; }, 2200);
        }
      }, 150);
    },

    /* ---------- Global Status Banner & Score Computation ---------- */
    getChapterEffectivePct(chId) {
      if (State.data.chapterScores[chId]) return State.data.chapterScores[chId].pct;
      if (State.data.placementScore && State.data.placementScore.byChapter && State.data.placementScore.byChapter[chId] != null) {
        return State.data.placementScore.byChapter[chId];
      }
      return null;
    },

    refreshGlobalUI() {
      const chPcts = CHAPTER_ORDER.map((id) => this.getChapterEffectivePct(id)).filter((v) => v !== null);
      const completedCount = CHAPTER_ORDER.filter((id) => {
        const pct = this.getChapterEffectivePct(id);
        return State.data.chapterStudied[id] || (pct !== null && pct >= 70);
      }).length;

      let overallPct = null;
      if (chPcts.length > 0) {
        const avgCh = chPcts.reduce((a, b) => a + b, 0) / chPcts.length;
        overallPct = State.data.finalBest ? Math.round(avgCh * 0.5 + State.data.finalBest.pct * 0.5) : Math.round(avgCh);
      } else if (State.data.finalBest) {
        overallPct = State.data.finalBest.pct;
      }

      const overallEl = document.getElementById("overallLevelBadge");
      const estEl = document.getElementById("estimatedGradeBadge");
      const compEl = document.getElementById("completedCountBadge");

      if (overallEl) {
        if (overallPct === null) overallEl.textContent = "لم يبدأ بعد";
        else if (overallPct >= 85) overallEl.textContent = `جاهز للتقفيل • ${overallPct}%`;
        else if (overallPct >= 70) overallEl.textContent = `جيد جداً • ${overallPct}%`;
        else if (overallPct >= 50) overallEl.textContent = `متوسط • ${overallPct}%`;
        else overallEl.textContent = `محتاج تأسيس • ${overallPct}%`;
      }

      if (estEl) {
        estEl.textContent = overallPct === null ? "--% (تقديرية)" : `${overallPct}% (تقديرية)`;
      }
      if (compEl) {
        compEl.textContent = `${completedCount} / ${CHAPTER_ORDER.length}`;
      }

      const row = document.getElementById("bannerChaptersRow");
      if (row) {
        row.innerHTML = CHAPTER_ORDER.map((id) => {
          const ch = window.CHEM_DATA.chapters[id];
          const pct = this.getChapterEffectivePct(id);
          let cls = "lvl-none";
          let dot = "⚪";
          let label = "غير مُختبر";
          if (pct !== null) {
            if (pct >= 80) { cls = "lvl-high"; dot = "🟢"; label = `${pct}%`; }
            else if (pct >= 60) { cls = "lvl-mid"; dot = "🟡"; label = `${pct}%`; }
            else { cls = "lvl-low"; dot = "🔴"; label = `${pct}%`; }
          }
          return `<button class="ch-status-pill ${cls}" onclick="App.navigate('chapter','${id}')" title="${UI.esc(ch.titleEn)}">${dot} ${ch.number === 5 ? "Ch.20" : "Ch." + ch.number}: ${label}</button>`;
        }).join("");
      }
    },

    renderHomeChapters() {
      const grid = document.getElementById("homeChaptersGrid");
      if (!grid) return;
      grid.innerHTML = CHAPTER_ORDER.map((id) => {
        const ch = window.CHEM_DATA.chapters[id];
        const pct = this.getChapterEffectivePct(id);
        const pillCls = pct === null ? "" : pct >= 80 ? "good" : pct >= 60 ? "mid" : "low";
        const pillText = pct === null ? (State.data.chapterStudied[id] ? "✓ تمت المذاكرة" : "لم يُختبر بعد") : `مستواك: ${pct}%`;
        const fill = pct !== null ? pct : State.data.chapterStudied[id] ? 50 : 0;

        return `
          <div class="ch-card" style="--ch-color:${ch.color};">
            <div>
              <div class="ch-card-head">
                <span class="ch-badge">${ch.icon} ${ch.number === 5 ? "Zumdahl Ch.20" : "Chapter " + ch.number}</span>
                <span class="ch-score-pill ${pillCls}">${pillText}</span>
              </div>
              <h4 class="en-block" style="margin-top:10px;">${UI.esc(ch.titleEn)}</h4>
              <div class="ar-block" style="font-weight:700;color:${ch.color};font-size:0.92rem;margin:3px 0 6px;">${UI.esc(ch.titleAr)}</div>
              <p class="ch-card-sub ar">${UI.esc(ch.subtitleAr)}</p>
              <p class="ch-card-sub en-only-label en">${UI.esc(ch.subtitleEn)}</p>
            </div>
            <div>
              <div class="ch-progress-bar" style="margin-bottom:12px;">
                <div class="ch-progress-fill" style="width:${fill}%;"></div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-sm btn-primary" style="background:${ch.color};flex:1;" onclick="App.navigate('chapter','${id}','scratch')">
                  📖 <span class="ar">ابدأ من الصفر</span><span class="en-only-label en">Study</span>
                </button>
                <button class="btn btn-sm btn-outline" onclick="App.navigate('chapter','${id}','summary')">
                  ⚡ <span class="ar">ملخص</span><span class="en-only-label en">Summary</span>
                </button>
                <button class="btn btn-sm btn-outline" onclick="App.navigate('chapter','${id}','quiz')">
                  ✅ <span class="ar">اختبار</span><span class="en-only-label en">Quiz</span>
                </button>
              </div>
            </div>
          </div>`;
      }).join("");
    },

    /* =========================================================
       7. PLACEMENT DIAGNOSTIC TEST VIEW (25 MCQs: 5 PER CHAPTER)
       ========================================================= */
    renderPlacementView() {
      const box = document.getElementById("placementContainer");
      const pt = window.CHEM_DATA.placementTest;
      if (!box || !pt) return;

      if (!this.placementState) {
        const doneHtml = State.data.placementScore
          ? `<div class="tip-box ar">✅ آخر نتيجة في تحديد المستوى: <strong>${State.data.placementScore.correct} / ${State.data.placementScore.total} (${State.data.placementScore.pct}%)</strong> — يمكنك إعادته في أي وقت أو الدخول مباشرة على الشباتر.</div>`
          : "";

        box.innerHTML = `
          <div class="card">
            <div class="card-header-flex">
              <div>
                <h2 class="ar">🎯 ${pt.titleAr}</h2>
                <h2 class="en-only-label en" dir="ltr">🎯 ${pt.titleEn}</h2>
              </div>
              <span class="gpa-badge-sm">25 MCQs • 5/Chapter • ⭐ By Gpa 4</span>
            </div>
            <p class="ar" style="margin-bottom:8px;">${pt.descAr}</p>
            <p class="en-block" style="color:var(--text-muted);font-size:0.9rem;margin-bottom:16px;">${pt.descEn}</p>
            ${doneHtml}
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">
              <button class="btn btn-primary btn-lg" onclick="App.startPlacement()">🚀 <span class="ar">ابدأ اختبار تحديد المستوى (25 سؤال MCQ)</span><span class="en-only-label en">Start 25-MCQ Placement Test</span></button>
              <button class="btn btn-outline btn-lg" onclick="App.skipPlacement()">⏭️ <span class="ar">تخطي الاختبار واختيار الشباتر بنفسي</span><span class="en-only-label en">Skip &amp; Pick Chapters</span></button>
            </div>
          </div>`;
        return;
      }

      const st = this.placementState;
      const q = pt.questions[st.index];
      const answered = st.answers[st.index] !== undefined;
      const pctBar = Math.round(((st.index + (answered ? 1 : 0)) / pt.questions.length) * 100);

      box.innerHTML = `
        <div class="quiz-wrapper">
          <div class="quiz-topbar">
            <div>
              <strong class="ar">🎯 اختبار تحديد المستوى (5 أسئلة لكل شابتر)</strong>
              <strong class="en-only-label en">🎯 Placement Diagnostic (25 MCQs)</strong>
              <span class="source-tag" style="margin-right:8px;">Q ${st.index + 1} / ${pt.questions.length}</span>
            </div>
            <button class="btn btn-sm btn-outline" onclick="App.skipPlacement()">⏭️ <span class="ar">تخطي</span><span class="en-only-label en">Skip</span></button>
          </div>
          <div class="quiz-progress-track"><div class="quiz-progress-fill" style="width:${pctBar}%;"></div></div>

          <div class="quiz-question-card" id="placementQCard">
            <div class="quiz-meta">
              <span class="ch-badge" style="background:${window.CHEM_DATA.chapters[q.chapterId].color};">${window.CHEM_DATA.chapters[q.chapterId].shortTitleEn}</span>
              <span class="source-tag">${UI.esc(q.source)}</span>
            </div>
            <div class="quiz-q-text">${st.index + 1}. ${UI.ltr(q.questionEn)}</div>
            <div class="quiz-options">
              ${q.options.map((opt, idx) => {
                let cls = "";
                if (answered) {
                  if (idx === q.correctIndex) cls = "correct";
                  else if (idx === st.answers[st.index]) cls = "wrong";
                }
                return `
                  <button class="quiz-opt-btn ${cls}" ${answered ? "disabled" : ""} onclick="App.answerPlacement(${idx})">
                    <span class="opt-letter">${LETTERS[idx]}</span>
                    <span>${UI.ltr(opt)}</span>
                  </button>`;
              }).join("")}
            </div>
            ${answered ? UI.renderOptionExplanation(q, st.answers[st.index]) : ""}
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="ar" style="font-size:0.86rem;color:var(--text-muted);">النتيجة حتى الآن: <strong>${st.correctCount}</strong> / ${Object.keys(st.answers).length}</span>
            ${answered ? `<button class="btn btn-primary" onclick="App.nextPlacement()">${st.index + 1 < pt.questions.length ? "السؤال التالي ←" : "عرض التقرير والتوصية 🏆"}</button>` : ""}
          </div>
        </div>`;
    },

    startPlacement() {
      SoundEngine.playTransition();
      this.placementState = { index: 0, answers: {}, correctCount: 0 };
      this.renderPlacementView();
    },

    skipPlacement() {
      State.data.placementSkipped = true;
      State.save();
      this.placementState = null;
      UI.toast("⏭️ تم تخطي الاختبار — اختر الشابتر اللي تحب تبدأ منه!");
      this.navigate("home");
    },

    answerPlacement(idx) {
      const st = this.placementState;
      const q = window.CHEM_DATA.placementTest.questions[st.index];
      if (st.answers[st.index] !== undefined) return;
      st.answers[st.index] = idx;
      if (idx === q.correctIndex) {
        st.correctCount++;
        SoundEngine.playCorrect();
      } else {
        SoundEngine.playWrong();
      }
      this.renderPlacementView();
      if (idx !== q.correctIndex) {
        const card = document.getElementById("placementQCard");
        if (card) card.classList.add("shake");
      }
    },

    nextPlacement() {
      const st = this.placementState;
      const pt = window.CHEM_DATA.placementTest;
      if (st.index + 1 < pt.questions.length) {
        st.index++;
        SoundEngine.playTransition();
        this.renderPlacementView();
        return;
      }

      const byChapterCounts = {};
      CHAPTER_ORDER.forEach((id) => { byChapterCounts[id] = { c: 0, t: 0 }; });
      pt.questions.forEach((q, i) => {
        byChapterCounts[q.chapterId].t++;
        if (st.answers[i] === q.correctIndex) byChapterCounts[q.chapterId].c++;
      });

      const byChapterPct = {};
      CHAPTER_ORDER.forEach((id) => {
        const d = byChapterCounts[id];
        byChapterPct[id] = d.t > 0 ? Math.round((d.c / d.t) * 100) : 0;
      });

      const pct = Math.round((st.correctCount / pt.questions.length) * 100);
      State.data.placementDone = true;
      State.data.placementScore = { correct: st.correctCount, total: pt.questions.length, pct, byChapter: byChapterPct };
      State.save();
      this.refreshGlobalUI();
      SoundEngine.playCelebrate();

      const breakdownHtml = `
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
          ${CHAPTER_ORDER.map((id) => {
            const ch = window.CHEM_DATA.chapters[id];
            const d = byChapterCounts[id];
            const cp = byChapterPct[id];
            const bg = cp >= 80 ? "#dcfce7" : cp >= 60 ? "#fef3c7" : "#fee2e2";
            const fg = cp >= 80 ? "#166534" : cp >= 60 ? "#92400e" : "#991b1b";
            return `<span style="background:${bg};color:${fg};padding:5px 11px;border-radius:999px;font-weight:800;font-size:0.8rem;">${ch.shortTitleAr}: ${d.c}/${d.t} (${cp}%)</span>`;
          }).join("")}
        </div>`;

      const weakIds = CHAPTER_ORDER.filter((id) => byChapterPct[id] < 80);
      let recHtml = "";
      if (pct < 50) {
        recHtml = `<div class="warn-box ar">📌 <strong>توصية المنصة ليك:</strong> الأفضل تبدأ <strong>من الصفر بالترتيب (من شابتر 1 لـ 4)</strong> بوضع <strong>"شرح من الصفر"</strong> وبعد كل شابتر تحل أسئلته في بنك Zumdahl.${breakdownHtml}<button class="btn btn-sm btn-primary" style="margin-top:8px;" onclick="App.closeReport();App.navigate('chapter','ch1','scratch')">ابدأ من شابتر 1 الآن ←</button></div>`;
      } else if (weakIds.length > 0) {
        recHtml = `<div class="tip-box ar">🎯 <strong>توصية المنصة ليك:</strong> مستواك الأساسي كويس! ركّز وقتك على الشباتر اللي أقل من 80% الأول:${breakdownHtml}
          <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">
            ${weakIds.map((id) => `<button class="btn btn-sm btn-primary" style="background:${window.CHEM_DATA.chapters[id].color};" onclick="App.closeReport();App.navigate('chapter','${id}','scratch')">${window.CHEM_DATA.chapters[id].shortTitleAr} (${byChapterPct[id]}%)</button>`).join("")}
          </div></div>`;
      } else {
        recHtml = `<div class="ar-box">🏆 <strong>ممتاز جداً (${pct}%)!</strong> أنت جاهز تحل <strong>بنك أسئلة Zumdahl</strong> وتدخل <strong>محاكي الفاينل الـ 60 سؤال MCQ</strong>!${breakdownHtml}<button class="btn btn-sm btn-accent" style="margin-top:8px;" onclick="App.closeReport();App.navigate('final')">ادخل محاكي الفاينل الآن ←</button></div>`;
      }

      this.openDetailedReport({
        title: "تقرير اختبار تحديد المستوى (25 سؤال)",
        earned: st.correctCount,
        total: pt.questions.length,
        pct,
        extraHtml: recHtml,
        items: pt.questions.map((q, i) => ({
          q,
          userIdx: st.answers[i],
          isRight: st.answers[i] === q.correctIndex,
          chapterId: q.chapterId,
          topicId: q.topicId
        }))
      });

      this.placementState = null;
      this.renderPlacementView();
    },

    /* =========================================================
       8. CHAPTER VIEW (6 TABS + MCQ QUIZ ENGINE)
       ========================================================= */
    renderChapterView(chId) {
      const ch = window.CHEM_DATA.chapters[chId];
      const box = document.getElementById("chapterContainer");
      if (!ch || !box) return;

      const activeTab = State.data.chapterActiveTab[chId] || "scratch";
      const tabs = [
        { id: "scratch", ar: "📖 شرح من الصفر", en: "📖 From Scratch" },
        { id: "summary", ar: "⚡ ملخص المراجعة", en: "⚡ Quick Summary" },
        { id: "formulas", ar: "📐 القوانين والرموز", en: "📐 Formulas" },
        { id: "problems", ar: "🧮 المسائل خطوة بخطوة", en: "🧮 Worked Problems" },
        { id: "mistakes", ar: "⚠️ الأخطاء الشائعة", en: "⚠️ Mistakes" },
        { id: "quiz", ar: `✅ اختبار الشابتر (${ch.quiz.length} MCQ)`, en: `✅ Chapter Quiz (${ch.quiz.length})` }
      ];

      const chPct = this.getChapterEffectivePct(chId);

      box.innerHTML = `
        <div class="chapter-hero" style="--ch-color:${ch.color};">
          <div class="chapter-hero-top">
            <span class="gpa-pill">${ch.icon} ${ch.number === 5 ? "Zumdahl Ch. 20 Extras" : "Chapter " + ch.number} • ⭐ By Gpa 4</span>
            <span class="hero-exam-date"><span class="ar">${chPct !== null ? `مستواك الحالي: ${chPct}%` : "لم يُختبر بعد"}</span><span class="en-only-label en">${chPct !== null ? `Your progress: ${chPct}%` : "Not tested yet"}</span></span>
          </div>
          <h2 class="en-block">${UI.esc(ch.titleEn)}</h2>
          <div class="switchable-ar ar-block" style="font-size:1.05rem;font-weight:700;color:#fde68a;margin-bottom:6px;">${UI.esc(ch.titleAr)}</div>
          <p class="switchable-ar ar" style="font-size:0.9rem;color:#e2e8f0;">${UI.esc(ch.subtitleAr)}</p>
          <p class="switchable-en en" style="font-size:0.9rem;color:#e2e8f0;">${UI.esc(ch.subtitleEn)}</p>
        </div>

        <div class="chapter-tabs" style="--ch-color:${ch.color};">
          ${tabs.map((t) => `
            <button class="ch-tab-btn ${activeTab === t.id ? "active" : ""}" onclick="App.switchChapterTab('${chId}','${t.id}')">
              <span class="ar">${t.ar}</span><span class="en-only-label en">${t.en}</span>
            </button>
          `).join("")}
        </div>

        <div id="chapterTabBody" style="--ch-color:${ch.color};"></div>
      `;

      const body = document.getElementById("chapterTabBody");
      if (activeTab === "scratch") this.renderChapterScratch(ch, body);
      else if (activeTab === "summary") this.renderChapterSummary(ch, body);
      else if (activeTab === "formulas") this.renderChapterFormulas(ch, body);
      else if (activeTab === "problems") this.renderChapterProblems(ch, body);
      else if (activeTab === "mistakes") this.renderChapterMistakes(ch, body);
      else if (activeTab === "quiz") this.renderChapterQuiz(ch, body);
      this.applyChapterLanguageMode(document.body.classList.contains("hide-ar"));
    },

    applyChapterLanguageMode(enabled) {
      const chapter = document.getElementById("chapterContainer");
      if (!chapter) return;

      chapter.querySelectorAll("details").forEach((details) => {
        if (enabled) {
          if (!details.open) {
            details.dataset.openedByEnglishMode = "true";
            details.open = true;
          }
        } else if (details.dataset.openedByEnglishMode === "true") {
          details.open = false;
          delete details.dataset.openedByEnglishMode;
        }
      });
    },

    switchChapterTab(chId, tabId) {
      SoundEngine.playTransition();
      State.data.chapterActiveTab[chId] = tabId;
      State.save();
      this.renderChapterView(chId);
    },

    renderChapterScratch(ch, body) {
      const objHtml = `
        <section class="chapter-detail-section chapter-objectives" style="--chapter-accent:${ch.color};">
          <div class="chapter-section-heading"><span>🎯</span><div><span class="chapter-section-kicker ar-block">هدفنا واضح</span><span class="chapter-section-kicker en-only-label en">Learning goals</span><h4 class="ar-block">بعد الشابتر ده هتعرف تعمل إيه؟</h4><h4 class="en-only-label en">What you will learn</h4></div></div>
          <div class="chapter-objective-grid">${ch.objectivesAr.map((o, idx) => `<article class="chapter-objective-card"><span>${String(idx + 1).padStart(2, "0")}</span><div class="switchable-ar ar-block">${UI.mixed(o)}</div></article>`).join("")}</div>
          <details class="objective-english"><summary><span class="ar-block">أهداف الشابتر بصياغة الكتاب</span><span class="en-only-label en">Chapter objectives</span></summary><ul>${ch.objectivesEn.map((o) => `<li>${UI.ltr(o)}</li>`).join("")}</ul></details>
        </section>`;

      const lessonsHtml = ch.lessons.map((l) => `
        <article class="lesson-card" id="lesson-${l.id}">
          <div class="lesson-header">
            <div>
              <h3 class="en-block">${UI.esc(l.titleEn)}</h3>
              <div class="ar-block" style="font-weight:700;font-size:0.95rem;color:var(--text);">${UI.esc(l.titleAr)}</div>
            </div>
            <span class="source-tag">${UI.esc(l.source)}</span>
          </div>

          <section class="lesson-explainer" aria-label="شرح الدرس خطوة بخطوة">
            <div class="lesson-explainer-heading">
              <span class="lesson-heading-icon">🧠</span>
              <div><span class="lesson-kicker ar-block">بالهداوة خطوة خطوة</span><span class="lesson-kicker en-only-label en">Step by step</span><h4 class="ar-block">نفهم الفكرة الأول</h4><h4 class="en-only-label en">Understand the idea</h4></div>
              <span class="lesson-reading-time ar-block">${l.arExplanation.split(/<br\s*\/?\s*>/i).length} أفكار صغيرة</span>
            </div>
            <div class="lesson-step-list">${UI.lessonBlocks(l.arExplanation)}</div>
          </section>

          ${l.definitions?.length ? `
            <section class="chapter-detail-section">
              <div class="chapter-section-heading"><span>📎</span><div><span class="chapter-section-kicker ar-block">كلمات ومعاني مهمة</span><span class="chapter-section-kicker en-only-label en">Key terms</span><h4 class="ar-block">قاموس الدرس الصغير</h4><h4 class="en-only-label en">Lesson glossary</h4></div></div>
              <div class="definition-card-grid">${l.definitions.map((d) => `
                <article class="definition-card"><strong>${UI.ltr(d.term)}</strong><details><summary><span class="ar-block">شرح المصطلح في الكتاب</span><span class="en-only-label en">Term definition</span></summary><div>${UI.ltr(d.text)}</div></details></article>
              `).join("")}</div>
            </section>` : ""}

          ${l.table ? `
            <section class="chapter-detail-section lesson-table-section">
              <div class="chapter-section-heading"><span>🧩</span><div><span class="chapter-section-kicker ar-block">بصّة سريعة</span><span class="chapter-section-kicker en-only-label en">Quick view</span><h4 class="ar-block">نرتّب المعلومات في جدول</h4><h4 class="en-only-label en">Information at a glance</h4></div></div>
              <div class="chem-table-wrap">
              <table class="chem-table en-block">
                <thead><tr>${l.table.headers.map((h) => `<th>${UI.esc(h)}</th>`).join("")}</tr></thead>
                <tbody>
                  ${l.table.rows.map((r) => `<tr>${r.map((c) => `<td>${UI.esc(c)}</td>`).join("")}</tr>`).join("")}
                </tbody>
              </table>
              </div>
            </section>
          ` : ""}

          ${l.examTip ? `
              <div class="tip-box">
              <strong><span class="ar-block">★ تريكة الامتحان:</span><span class="en-only-label en">★ Exam tip:</span></strong>
              <div class="switchable-ar ar-block lesson-tip-ar" dir="rtl" style="margin-top:4px;">${UI.mixed(l.examTip.ar)}</div>
              <div class="en-block explanation-en-text" dir="ltr" style="margin-top:4px;">${UI.ltr(l.examTip.en)}</div>
            </div>
          ` : ""}

          ${l.warning ? `
            <div class="warn-box">
              <strong><span class="ar-block">⚠️ خلي بالك من الغلطة دي:</span><span class="en-only-label en">⚠️ Watch for this mistake:</span></strong>
              <div class="switchable-ar ar-block lesson-tip-ar" dir="rtl" style="margin-top:4px;">${UI.mixed(l.warning.ar)}</div>
              <div class="en-block explanation-en-text" dir="ltr" style="margin-top:4px;">${UI.ltr(l.warning.en)}</div>
            </div>
          ` : ""}
        </article>
      `).join("");

      const studied = !!State.data.chapterStudied[ch.id];
      const footerActions = `
        <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <button class="btn ${studied ? "btn-secondary" : "btn-outline"}" onclick="App.toggleChapterStudied('${ch.id}')">
            ${studied ? "✅ تمت مذاكرة الشابتر (اضغط للإلغاء)" : "📌 علّم إنك ذاكرت الشابتر ده"}
          </button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-outline" onclick="App.navigate('zumdahl')">📘 بنك أسئلة Zumdahl</button>
            <button class="btn btn-primary" style="background:${ch.color};" onclick="App.switchChapterTab('${ch.id}','quiz')">✅ اختبر نفسك في الشابتر ←</button>
          </div>
        </div>`;

      body.innerHTML = objHtml + lessonsHtml + footerActions;
    },

    toggleChapterStudied(chId) {
      State.data.chapterStudied[chId] = !State.data.chapterStudied[chId];
      State.save();
      this.refreshGlobalUI();
      if (State.data.chapterStudied[chId]) SoundEngine.playCorrect();
      else SoundEngine.playTransition();
      this.renderChapterView(chId);
    },

    renderChapterSummary(ch, body) {
      body.innerHTML = `
        <div class="chapter-summary-page" style="--chapter-accent:${ch.color};">
          <section class="summary-hero">
            <div class="summary-hero-copy"><span class="summary-eyebrow ar-block">مراجعة سريعة قبل الامتحان</span><span class="summary-eyebrow en-only-label en">Exam review</span>
              <h3 class="ar-block">خلّي كل فكرة في مكانها</h3><h3 class="en-only-label en">Keep each idea clear</h3>
              <p class="ar-block">اقرأ الخلاصة بالمصري الأول. المعادلة أو صياغة الكتاب تحتها عشان تربط المعنى بالسؤال.</p><p class="en-only-label en">Review each key point, then open the matching formula or textbook wording when you need it.</p>
            </div><div class="summary-hero-art" aria-hidden="true"><span class="orbit orbit-one"></span><span class="orbit orbit-two"></span><span class="summary-hero-symbol">${ch.icon}</span><span class="orbit-dot"></span></div>
          </section>
          <div class="summary-section-title"><div><span class="chapter-section-kicker ar-block">أهم الأفكار — واحدة واحدة</span><span class="chapter-section-kicker en-only-label en">Key ideas, one at a time</span><h3 class="ar-block">كروت ليلة الامتحان</h3><h3 class="en-only-label en">Exam review cards</h3></div><span class="summary-count"><span class="ar-block">${ch.quickSummary.length} نقاط</span><span class="en-only-label en">${ch.quickSummary.length} points</span></span></div>
          <div class="summary-card-grid">
            ${ch.quickSummary.map((item, idx) => {
              const summaryArabic = ch.id === "ch1" && idx === 1
                ? '<span style="display:block;">النقي: عنصر (نوع ذرات واحد حتى لو <bdi dir="ltr">H₂</bdi>)</span><span style="display:block;">أو مركب (<bdi dir="ltr">NaCl</bdi>).</span><span style="display:block;">المخلوط: متجانس (هواء، سبيكة <bdi dir="ltr">Brass</bdi>) أو غير متجانس.</span>'
                : UI.mixed(item.ar);
              return `
              <article class="summary-card" style="--card-index:${idx};">
                <div class="summary-card-top"><span class="summary-number">${String(idx + 1).padStart(2, "0")}</span><span class="summary-card-tag ar-block">${idx === 0 ? "الفكرة الأساسية" : idx === ch.quickSummary.length - 1 ? "فخ امتحان" : "ثبّت المعلومة"}</span><span class="summary-card-tag en-only-label en">${idx === 0 ? "Core idea" : idx === ch.quickSummary.length - 1 ? "Exam trap" : "Remember this"}</span></div>
                <p class="summary-ar switchable-ar ar-block">${summaryArabic}</p>
                <details class="summary-english"><summary><span class="ar-block">المعادلة / صياغة الكتاب</span><span class="en-only-label en">Formula / textbook wording</span></summary><div>${UI.ltr(item.en)}</div></details>
              </article>
            `;
            }).join("")}
          </div>
        </div>

        <section class="chapter-detail-section comparison-section">
          <div class="chapter-section-heading"><span>⚖️</span><div><span class="chapter-section-kicker ar-block">المتشابهات اللي بتلخبط</span><span class="chapter-section-kicker en-only-label en">Easy-to-confuse ideas</span><h4 class="ar-block">فرّق بينهم بسرعة</h4><h4 class="en-only-label en">Compare them quickly</h4></div></div>
          <div class="comparison-card-grid">
            ${ch.comparisons.map((c) => `
              <article class="comparison-card"><h5>${UI.ltr(c.pair)}</h5><details class="comparison-details"><summary><span class="ar-block">افتح المقارنة بصياغة الكتاب</span><span class="en-only-label en">Show textbook comparison</span></summary><div class="comparison-versus"><div><span class="ar-block">الأول</span><span class="en-only-label en">First</span><p>${UI.ltr(c.first)}</p></div><b>↔</b><div><span class="ar-block">التاني</span><span class="en-only-label en">Second</span><p>${UI.ltr(c.second)}</p></div></div></details></article>
            `).join("")}
          </div>
        </section>`;
    },

    renderChapterFormulas(ch, body) {
      body.innerHTML = `
        <div class="formula-grid">
          ${ch.formulas.map((f) => `
            <div class="formula-card">
              <div class="formula-eq"><span class="formula-caption ar-block">القانون في سطر</span><span class="formula-caption en-only-label en">Formula</span>${UI.ltr(f.eq)}</div>
              <div class="formula-body">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
                  <div class="formula-name"><span class="formula-name-ar switchable-ar ar-block">${UI.esc(f.nameAr)}</span><small class="formula-name-en en" dir="ltr">${UI.esc(f.nameEn)}</small></div>
                  <span class="source-tag">${UI.esc(f.source)}</span>
                </div>
                <ul class="symbols-list">
                  ${f.symbols.map((s) => `<li><strong>${UI.esc(s.sym)}</strong> — ${UI.esc(s.meaning)} <span style="color:#0f766e;font-weight:700;">[${UI.esc(s.unit)}]</span></li>`).join("")}
                </ul>
                <div class="tip-box ar" style="margin:10px 0 0;padding:8px 11px;font-size:0.84rem;">💡 ${UI.esc(f.noteAr)}</div>
              </div>
            </div>
          `).join("")}
        </div>`;
    },

    renderChapterProblems(ch, body) {
      body.innerHTML = ch.problems.map((p, idx) => {
        const guide = (CHAPTER_PROBLEM_AR[ch.id] || [])[idx] || {};
        return `
          <div class="problem-card">
            <div class="lesson-header">
              <div>
                <h3 class="switchable-ar ar-block">${UI.esc(p.typeAr)}</h3>
                <div class="en-block" style="font-size:0.78rem;color:var(--text-muted);">${UI.esc(p.typeEn)}</div>
              </div>
              <span class="source-tag">${UI.esc(p.source)}</span>
            </div>

            <div class="problem-spot problem-spot-card">
              <div class="problem-spot-title"><span>🔎</span><div><small class="ar-block">أول ما تشوف السؤال</small><small class="en-only-label en">When you first see the question</small><strong class="ar-block">إزاي تعرف إن دي مسألتنا؟</strong><strong class="en-only-label en">How to recognize this problem</strong></div></div>
              <div class="switchable-ar ar-block problem-spot-ar">${UI.mixed(p.howToSpotAr)}</div>
              <details class="problem-spot-en"><summary><span class="ar-block">لو عايز تشوفها بصياغة الكتاب</span><span class="en-only-label en">Textbook wording</span></summary><div>${UI.ltr(p.howToSpotEn)}</div></details>
            </div>

            <div class="problem-q problem-question-card"><span class="chapter-section-kicker ar-block">السؤال — خُد نفس واقرأ المطلوب</span><strong>مسألة ${idx + 1}</strong><div class="problem-question-ar switchable-ar ar-block">${UI.mixed(guide.question || p.typeAr)}</div><details><summary>صياغة السؤال الأصلية بالإنجليزي</summary><div>${UI.ltr(p.questionEn)}</div></details></div>

            <section class="solution-steps-section"><div class="chapter-section-heading"><span>🪜</span><div><span class="chapter-section-kicker ar-block">امشي معايا بالترتيب</span><span class="chapter-section-kicker en-only-label en">Follow the sequence</span><h4 class="ar-block">الحل خطوة خطوة</h4><h4 class="en-only-label en">Step-by-step solution</h4></div></div>
              <div class="solution-step-cards">${p.steps.map((s, stepIdx) => `<article class="solution-step-card"><span>${String(stepIdx + 1).padStart(2, "0")}</span><div><p class="solution-step-ar switchable-ar ar-block">${UI.mixed((guide.steps || [])[stepIdx] || "بصّ على الخطوة، وطبّق القانون المكتوب مع الحفاظ على الوحدات.")}</p><details><summary>الحساب الأصلي بالإنجليزي</summary><div>${UI.ltr(s)}</div></details></div></article>`).join("")}</div>
            </section>

            <div class="def-box" style="margin-top:12px;background:#ecfdf5;border-left-color:#16a34a;">
              <strong><span class="ar-block">✅ الإجابة في الآخر:</span><span class="en-only-label en">✅ Final answer:</span></strong> <span class="mono" style="font-weight:700;color:#14532d;">${UI.ltr(p.finalAnswer)}</span>
            </div>
          </div>`;
      }).join("");
    },

    renderChapterMistakes(ch, body) {
      body.innerHTML = `
        <div class="card">
          <h3 class="ar" style="color:#dc2626;margin-bottom:14px;">⚠️ أكثر الأخطاء الشائعة في ${UI.esc(ch.shortTitleAr)}</h3>
          <h3 class="en-only-label en" dir="ltr" style="color:#dc2626;margin-bottom:14px;">⚠️ Common Mistakes in ${UI.esc(ch.shortTitleEn)}</h3>
          ${ch.mistakes.map((m) => `
            <div class="warn-box" style="margin-bottom:12px;">
              <div class="ar-block mistake-ar-tip" dir="rtl" style="margin-top:5px;color:#7f1d1d;">💡 <strong>التريكة بالمصري:</strong> ${UI.mixed(m.arTip)}</div>
              <div class="en-block explanation-en-text" dir="ltr"><strong>❌ Wrong:</strong> ${UI.ltr(m.wrong)}</div>
              <div class="en-block explanation-en-text" dir="ltr" style="color:#14532d;margin-top:5px;"><strong>✅ Right:</strong> ${UI.ltr(m.right)}</div>
              <div style="margin-top:6px;"><span class="source-tag">${UI.esc(m.source)}</span></div>
            </div>
          `).join("")}
        </div>`;
    },

    renderChapterQuiz(ch, body) {
      if (!this.activeQuiz || this.activeQuiz.chId !== ch.id) {
        const prev = State.data.chapterScores[ch.id];
        body.innerHTML = `
          <div class="quiz-wrapper" style="text-align:center;">
            <h3 class="ar" style="margin-bottom:8px;">✅ اختبار تفاعلي (MCQ) على ${UI.esc(ch.titleAr)}</h3>
            <h3 class="en-only-label en" dir="ltr" style="margin-bottom:8px;">✅ ${UI.esc(ch.shortTitleEn)} Quiz</h3>
            <p class="ar" style="color:var(--text-muted);margin-bottom:14px;">
              ${ch.quiz.length} سؤال اختيار من متعدد متغطي بيهم كل أفكار الشابتر — مع تصحيح فوري وشرح ليه الصح صح وليه كل اختيار غلط (سواء جاوبت صح أو غلط!).
            </p>
            ${prev ? `<div class="tip-box ar" style="max-width:460px;margin:0 auto 16px;">أعلى/آخر درجة لك في الشابتر: <strong>${prev.correct} / ${prev.total} (${prev.pct}%)</strong></div>` : ""}
            <button class="btn btn-primary btn-lg" style="background:${ch.color};" onclick="App.startChapterQuiz('${ch.id}')">
              🚀 <span class="ar">ابدأ اختبار الشابتر الآن</span><span class="en-only-label en">Start Chapter Quiz</span>
            </button>
          </div>`;
        return;
      }

      const st = this.activeQuiz;
      const q = ch.quiz[st.index];
      const answered = st.answers[st.index] !== undefined;
      const pctBar = Math.round(((st.index + (answered ? 1 : 0)) / ch.quiz.length) * 100);

      body.innerHTML = `
        <div class="quiz-wrapper">
          <div class="quiz-topbar">
            <div>
              <strong class="en">${UI.esc(ch.shortTitleEn)} Quiz</strong>
              <span class="source-tag" style="margin-right:8px;">Q ${st.index + 1} / ${ch.quiz.length}</span>
            </div>
            <button class="btn btn-sm btn-outline" onclick="App.startChapterQuiz('${ch.id}')">🔄 إعادة</button>
          </div>
          <div class="quiz-progress-track"><div class="quiz-progress-fill" style="width:${pctBar}%;background:${ch.color};"></div></div>

          <div class="quiz-question-card" id="chQuizCard">
            <div class="quiz-meta">
              <span class="ch-badge" style="background:${ch.color};">Q${st.index + 1}</span>
              <span class="source-tag">${UI.esc(q.source)}</span>
            </div>
            <div class="quiz-q-text">${UI.ltr(q.questionEn)}</div>
            <div class="quiz-options">
              ${q.options.map((opt, idx) => {
                let cls = "";
                if (answered) {
                  if (idx === q.correctIndex) cls = "correct";
                  else if (idx === st.answers[st.index]) cls = "wrong";
                }
                return `
                  <button class="quiz-opt-btn ${cls}" ${answered ? "disabled" : ""} onclick="App.answerChapterQuiz(${idx})">
                    <span class="opt-letter">${LETTERS[idx]}</span>
                    <span>${UI.ltr(opt)}</span>
                  </button>`;
              }).join("")}
            </div>
            ${answered ? UI.renderOptionExplanation(q, st.answers[st.index]) : ""}
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="ar" style="font-size:0.86rem;color:var(--text-muted);">الصح حتى الآن: <strong>${st.correctCount}</strong> / ${Object.keys(st.answers).length}</span>
            ${answered ? `<button class="btn btn-primary" style="background:${ch.color};" onclick="App.nextChapterQuiz()">${st.index + 1 < ch.quiz.length ? "السؤال التالي ←" : "إنهاء وعرض التقرير 🏆"}</button>` : ""}
          </div>
        </div>`;
    },

    startChapterQuiz(chId) {
      SoundEngine.playTransition();
      this.activeQuiz = { chId, index: 0, answers: {}, correctCount: 0 };
      this.renderChapterView(chId);
    },

    answerChapterQuiz(idx) {
      const st = this.activeQuiz;
      const ch = window.CHEM_DATA.chapters[st.chId];
      const q = ch.quiz[st.index];
      if (st.answers[st.index] !== undefined) return;
      st.answers[st.index] = idx;
      if (idx === q.correctIndex) {
        st.correctCount++;
        SoundEngine.playCorrect();
      } else {
        SoundEngine.playWrong();
      }
      this.renderChapterView(st.chId);
      if (idx !== q.correctIndex) {
        const card = document.getElementById("chQuizCard");
        if (card) card.classList.add("shake");
      }
    },

    nextChapterQuiz() {
      const st = this.activeQuiz;
      const ch = window.CHEM_DATA.chapters[st.chId];
      if (st.index + 1 < ch.quiz.length) {
        st.index++;
        SoundEngine.playTransition();
        this.renderChapterView(st.chId);
        return;
      }

      const pct = Math.round((st.correctCount / ch.quiz.length) * 100);
      const prev = State.data.chapterScores[ch.id];
      State.data.chapterScores[ch.id] = {
        correct: st.correctCount,
        total: ch.quiz.length,
        pct,
        attempts: (prev ? prev.attempts : 0) + 1
      };
      if (pct >= 70) State.data.chapterStudied[ch.id] = true;
      State.save();
      this.refreshGlobalUI();
      SoundEngine.playCelebrate();

      this.openDetailedReport({
        title: `تقرير اختبار ${ch.shortTitleAr}`,
        earned: st.correctCount,
        total: ch.quiz.length,
        pct,
        items: ch.quiz.map((q, i) => ({
          q,
          userIdx: st.answers[i],
          isRight: st.answers[i] === q.correctIndex,
          chapterId: ch.id,
          topicId: q.topicId
        }))
      });

      this.activeQuiz = null;
      this.renderChapterView(ch.id);
    },

    /* =========================================================
       9. COMPLETE ZUMDAHL QUESTION BANK VIEW (100% MCQ)
       ========================================================= */
    getZumdahlBank() {
      return window.CHEM_DATA.zumdahlChapters || {};
    },

    getZumdahlChapterStats(zKey) {
      const bank = this.getZumdahlBank();
      const zCh = bank[zKey];
      if (!zCh || !zCh.questions) return { total: 0, answered: 0, correct: 0, wrong: 0, pct: 0 };
      const ansMap = State.data.zumdahlAnswers[zKey] || {};
      let answered = 0;
      let correct = 0;
      let wrong = 0;
      zCh.questions.forEach((q) => {
        if (ansMap[q.id] !== undefined) {
          answered++;
          if (ansMap[q.id] === q.correctIndex) correct++;
          else wrong++;
        }
      });
      const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;
      return { total: zCh.questions.length, answered, correct, wrong, pct };
    },

    renderZumdahlView() {
      const box = document.getElementById("zumdahlContainer");
      if (!box) return;
      const bank = this.getZumdahlBank();
      const availableKeys = ZUMDAHL_ORDER.filter((k) => bank[k] && bank[k].questions && bank[k].questions.length > 0);

      // Dashboard Lobby View
      if (!this.zumdahlActiveKey || !bank[this.zumdahlActiveKey]) {
        let grandTotal = 0;
        let grandAnswered = 0;
        let grandCorrect = 0;
        availableKeys.forEach((k) => {
          const st = this.getZumdahlChapterStats(k);
          grandTotal += st.total;
          grandAnswered += st.answered;
          grandCorrect += st.correct;
        });

        box.innerHTML = `
          <div class="card">
            <div class="card-header-flex">
              <div>
                <h2 class="ar">📘 بنك أسئلة كتاب Zumdahl الكامل (اختيارات فقط MCQ)</h2>
                <h2 class="en-only-label en" dir="ltr">📘 Complete Zumdahl Question Bank (100% MCQ)</h2>
              </div>
              <span class="gpa-badge-sm">${grandTotal} MCQs • ⭐ By Gpa 4</span>
            </div>
            <p class="ar" style="margin-bottom:10px;">
              كل أسئلة الاختيار من متعدد والصح والغلط من ملف <strong>Zumdahl_selected_pages.pdf</strong> المرفق (فصول 1، 2، 3، 7، 8، 9، 20) محلولة بالكامل ومتراجعة بدقة — مع تصحيح فوري وشرح ليه الإجابة الصح صح وليه كل اختيار من الباقيين غلط! تقدمك بيتحفظ تلقائياً في المتصفح.
            </p>
            <div class="def-box" style="margin-bottom:14px;">
              <strong>Overall Bank Progress:</strong> Solved <strong>${grandAnswered} / ${grandTotal}</strong> MCQs • Accuracy: <strong>${grandAnswered > 0 ? Math.round((grandCorrect / grandAnswered) * 100) : 0}%</strong> (${grandCorrect} correct)
            </div>

            ${availableKeys.length === 0 ? `<div class="warn-box ar">⚠️ لم يتم تحميل ملفات بنك Zumdahl بعد — تأكد من وجود ملفات <code>zumdahl-ch*.js</code> في نفس الفولدر.</div>` : `
              <div class="chapters-grid">
                ${availableKeys.map((k) => {
                  const zCh = bank[k];
                  const st = this.getZumdahlChapterStats(k);
                  const fill = st.total > 0 ? Math.round((st.answered / st.total) * 100) : 0;
                  const pillCls = st.answered === 0 ? "" : st.pct >= 80 ? "good" : st.pct >= 60 ? "mid" : "low";
                  return `
                    <div class="ch-card" style="--ch-color:${zCh.color || "#2563eb"};">
                      <div>
                        <div class="ch-card-head">
                          <span class="ch-badge">Zumdahl Ch. ${zCh.num}</span>
                          <span class="ch-score-pill ${pillCls}">${st.answered > 0 ? `دقة: ${st.pct}% (${st.correct}/${st.answered})` : `${st.total} سؤال MCQ`}</span>
                        </div>
                        <h4 class="en-block" style="margin-top:8px;">${UI.esc(zCh.titleEn)}</h4>
                        <div class="ar-block" style="font-weight:700;color:${zCh.color || "#2563eb"};font-size:0.9rem;margin:3px 0 6px;">${UI.esc(zCh.titleAr)}</div>
                        <p class="ch-card-sub ar">محلول: ${st.answered} من ${st.total} | أخطاء: ${st.wrong}</p>
                      </div>
                      <div>
                        <div class="ch-progress-bar" style="margin-bottom:12px;">
                          <div class="ch-progress-fill" style="width:${fill}%;"></div>
                        </div>
                        <div style="display:flex;gap:8px;flex-wrap:wrap;">
                          <button class="btn btn-sm btn-primary" style="background:${zCh.color || "#2563eb"};flex:1;" onclick="App.openZumdahlChapter('${k}','all')">
                            🚀 <span class="ar">${st.answered > 0 ? "استكمل الحل" : "ابدأ الحل"}</span><span class="en-only-label en">Practice</span>
                          </button>
                          ${st.wrong > 0 ? `<button class="btn btn-sm btn-outline" style="border-color:#dc2626;color:#dc2626;" onclick="App.openZumdahlChapter('${k}','wrong')">❌ أخطائي (${st.wrong})</button>` : ""}
                          ${st.answered > 0 ? `<button class="btn btn-sm btn-outline" onclick="App.showZumdahlReport('${k}')">📊 تقرير</button>` : ""}
                        </div>
                      </div>
                    </div>`;
                }).join("")}
              </div>
            `}
          </div>`;
        return;
      }

      // Active Zumdahl Chapter Practice Session
      const zKey = this.zumdahlActiveKey;
      const zCh = bank[zKey];
      const ansMap = State.data.zumdahlAnswers[zKey] || {};
      const st = this.getZumdahlChapterStats(zKey);

      const filteredIndices = [];
      zCh.questions.forEach((q, idx) => {
        const u = ansMap[q.id];
        if (this.zumdahlFilter === "all") filteredIndices.push(idx);
        else if (this.zumdahlFilter === "unanswered" && u === undefined) filteredIndices.push(idx);
        else if (this.zumdahlFilter === "wrong" && u !== undefined && u !== q.correctIndex) filteredIndices.push(idx);
        else if (this.zumdahlFilter === "right" && u === q.correctIndex) filteredIndices.push(idx);
      });

      if (filteredIndices.length === 0) {
        box.innerHTML = `
          <div class="card" style="text-align:center;">
            <h3 class="ar" style="margin-bottom:10px;">🎉 لا توجد أسئلة مطابقة لهذا الفلتر في ${UI.esc(zCh.titleAr)}!</h3>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
              <button class="btn btn-primary" onclick="App.setZumdahlFilter('all')">عرض كل الأسئلة (${zCh.questions.length})</button>
              <button class="btn btn-outline" onclick="App.closeZumdahlChapter()">↩️ العودة لقائمة فصول Zumdahl</button>
            </div>
          </div>`;
        return;
      }

      if (this.zumdahlIndex >= filteredIndices.length) this.zumdahlIndex = 0;
      if (this.zumdahlIndex < 0) this.zumdahlIndex = 0;

      const realIdx = filteredIndices[this.zumdahlIndex];
      const q = zCh.questions[realIdx];
      const picked = ansMap[q.id];
      const answered = picked !== undefined;

      box.innerHTML = `
        <div class="final-timer-bar" style="background:linear-gradient(135deg, ${zCh.color || "#1d4ed8"}, #0f172a);">
          <div>
            <strong class="en">📘 ${UI.esc(zCh.titleEn)}</strong>
            <div class="ar" style="font-size:0.82rem;color:#e2e8f0;">
              محلول: ${st.answered} / ${st.total} • صح: ${st.correct} • غلط: ${st.wrong} ${st.answered > 0 ? `(الدقة ${st.pct}%)` : ""}
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm btn-ghost" onclick="App.showZumdahlReport('${zKey}')">📊 التقرير</button>
            <button class="btn btn-sm btn-ghost" onclick="App.resetZumdahlChapter('${zKey}')">🔄 تصفير الفصل</button>
            <button class="btn btn-sm btn-ghost" onclick="App.closeZumdahlChapter()">↩️ كل الفصول</button>
          </div>
        </div>

        <div class="pt-controls" style="margin-bottom:14px;">
          <button class="pt-filter-btn ${this.zumdahlFilter === "all" ? "active" : ""}" onclick="App.setZumdahlFilter('all')">الكل (${st.total})</button>
          <button class="pt-filter-btn ${this.zumdahlFilter === "unanswered" ? "active" : ""}" onclick="App.setZumdahlFilter('unanswered')">لم يُحل (${st.total - st.answered})</button>
          <button class="pt-filter-btn ${this.zumdahlFilter === "wrong" ? "active" : ""}" onclick="App.setZumdahlFilter('wrong')">❌ أخطائي (${st.wrong})</button>
          <button class="pt-filter-btn ${this.zumdahlFilter === "right" ? "active" : ""}" onclick="App.setZumdahlFilter('right')">✅ صحيح (${st.correct})</button>
        </div>

        <div class="final-layout">
          <div class="quiz-wrapper">
            <div class="quiz-question-card" id="zumdahlQCard" style="margin-bottom:14px;">
              <div class="quiz-meta">
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                  <span class="ch-badge" style="background:${zCh.color || "#2563eb"};">Zumdahl Ch.${zCh.num} • Q${q.zNum}</span>
                  ${q.dif ? `<span class="source-tag">${UI.esc(q.dif)}</span>` : ""}
                  ${q.ref ? `<span class="source-tag">Ref ${UI.esc(q.ref)}</span>` : ""}
                </div>
                <span class="source-tag">${this.zumdahlIndex + 1} / ${filteredIndices.length}</span>
              </div>

              ${q.context ? `<div class="def-box" style="margin-bottom:10px;background:#fffbeb;border-left-color:#f59e0b;white-space:pre-line;">${UI.contextNote(q.context)}</div>` : ""}

              <div class="quiz-q-text">${UI.ltr(q.questionEn)}</div>

              <div class="quiz-options">
                ${q.options.map((opt, idx) => {
                  let cls = "";
                  if (answered) {
                    if (idx === q.correctIndex) cls = "correct";
                    else if (idx === picked) cls = "wrong";
                  }
                  return `
                    <button class="quiz-opt-btn ${cls}" ${answered ? "disabled" : ""} onclick="App.answerZumdahl('${zKey}', '${q.id}', ${idx})">
                      <span class="opt-letter">${LETTERS[idx]}</span>
                      <span>${UI.ltr(opt)}</span>
                    </button>`;
                }).join("")}
              </div>

              ${answered ? UI.renderOptionExplanation(q, picked) : ""}
              ${answered ? `<div style="margin-top:10px;text-align:left;" dir="ltr"><button class="btn btn-sm btn-outline" onclick="App.retryZumdahlQuestion('${zKey}','${q.id}')">🔄 Retry This Question</button></div>` : ""}
            </div>

            <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
              <button class="btn btn-outline" ${this.zumdahlIndex === 0 ? "disabled" : ""} onclick="App.jumpZumdahl(${this.zumdahlIndex - 1})">→ السابق</button>
              <button class="btn btn-primary" style="background:${zCh.color || "#2563eb"};" ${this.zumdahlIndex >= filteredIndices.length - 1 ? "disabled" : ""} onclick="App.jumpZumdahl(${this.zumdahlIndex + 1})">التالي ←</button>
            </div>
          </div>

          <aside class="exam-nav-panel">
            <div style="font-weight:800;font-size:0.9rem;margin-bottom:4px;" class="ar">خريطة أسئلة الفصل (${filteredIndices.length})</div>
            <div style="font-size:0.74rem;color:var(--text-muted);" class="ar">🟢 صح | 🔴 غلط | 🔵 الحالي</div>
            <div class="exam-nav-grid" style="max-height:360px;overflow-y:auto;padding-right:2px;">
              ${filteredIndices.map((rIdx, fIdx) => {
                const item = zCh.questions[rIdx];
                const u = ansMap[item.id];
                const isCurr = fIdx === this.zumdahlIndex;
                let style = "";
                if (!isCurr && u !== undefined) {
                  if (u === item.correctIndex) style = "background:#dcfce7;border-color:#22c55e;color:#14532d;";
                  else style = "background:#fee2e2;border-color:#ef4444;color:#991b1b;";
                }
                return `<button class="exam-num-btn ${isCurr ? "current" : ""}" style="${style}" onclick="App.jumpZumdahl(${fIdx})" title="Q${item.zNum}">${item.zNum}</button>`;
              }).join("")}
            </div>
          </aside>
        </div>`;
    },

    openZumdahlChapter(zKey, filter = "all") {
      SoundEngine.playTransition();
      this.zumdahlActiveKey = zKey;
      this.zumdahlFilter = filter;
      // Jump to first unanswered if filter is 'all'
      const bank = this.getZumdahlBank();
      const zCh = bank[zKey];
      const ansMap = State.data.zumdahlAnswers[zKey] || {};
      if (filter === "all" && zCh) {
        const firstUnans = zCh.questions.findIndex((q) => ansMap[q.id] === undefined);
        this.zumdahlIndex = firstUnans >= 0 ? firstUnans : 0;
      } else {
        this.zumdahlIndex = 0;
      }
      this.renderZumdahlView();
    },

    closeZumdahlChapter() {
      SoundEngine.playTransition();
      this.zumdahlActiveKey = null;
      this.renderZumdahlView();
    },

    setZumdahlFilter(f) {
      SoundEngine.playTransition();
      this.zumdahlFilter = f;
      this.zumdahlIndex = 0;
      this.renderZumdahlView();
    },

    jumpZumdahl(fIdx) {
      SoundEngine.playTransition();
      this.zumdahlIndex = fIdx;
      this.renderZumdahlView();
    },

    answerZumdahl(zKey, qId, optIdx) {
      const bank = this.getZumdahlBank();
      const zCh = bank[zKey];
      if (!zCh) return;
      const q = zCh.questions.find((x) => x.id === qId);
      if (!q) return;

      if (!State.data.zumdahlAnswers[zKey]) State.data.zumdahlAnswers[zKey] = {};
      if (State.data.zumdahlAnswers[zKey][qId] !== undefined) return;

      State.data.zumdahlAnswers[zKey][qId] = optIdx;
      State.save();

      if (optIdx === q.correctIndex) {
        SoundEngine.playCorrect();
      } else {
        SoundEngine.playWrong();
      }

      // Check if chapter just reached 100% solved
      const st = this.getZumdahlChapterStats(zKey);
      if (st.answered === st.total) {
        SoundEngine.playCelebrate();
        UI.toast(`🎉 مبروك! خلصت كل أسئلة ${zCh.titleAr} (${st.pct}%)`);
      }

      this.renderZumdahlView();
      if (optIdx !== q.correctIndex) {
        const card = document.getElementById("zumdahlQCard");
        if (card) card.classList.add("shake");
      }
    },

    retryZumdahlQuestion(zKey, qId) {
      if (State.data.zumdahlAnswers[zKey]) {
        delete State.data.zumdahlAnswers[zKey][qId];
        State.save();
        SoundEngine.playTransition();
        this.renderZumdahlView();
      }
    },

    resetZumdahlChapter(zKey) {
      if (!confirm("هل تريد مسح إجاباتك في هذا الفصل من بنك Zumdahl وإعادة حله من البداية؟")) return;
      State.data.zumdahlAnswers[zKey] = {};
      State.save();
      this.zumdahlIndex = 0;
      this.zumdahlFilter = "all";
      UI.toast("🔄 تم تصفير الفصل بنجاح");
      this.renderZumdahlView();
    },

    showZumdahlReport(zKey) {
      const bank = this.getZumdahlBank();
      const zCh = bank[zKey];
      if (!zCh) return;
      const ansMap = State.data.zumdahlAnswers[zKey] || {};
      const answeredQs = zCh.questions.filter((q) => ansMap[q.id] !== undefined);
      if (answeredQs.length === 0) {
        UI.toast("حل سؤال واحد على الأقل عشان نطلعلك التقرير!");
        return;
      }
      const correct = answeredQs.filter((q) => ansMap[q.id] === q.correctIndex).length;
      const pct = Math.round((correct / answeredQs.length) * 100);

      this.openDetailedReport({
        title: `تقرير بنك Zumdahl — ${zCh.titleAr}`,
        earned: correct,
        total: answeredQs.length,
        pct,
        extraHtml: `<div class="tip-box ar">📘 تم حل <strong>${answeredQs.length}</strong> من إجمالي <strong>${zCh.questions.length}</strong> سؤال في هذا الفصل.</div>`,
        items: answeredQs.map((q) => ({
          q,
          userIdx: ansMap[q.id],
          isRight: ansMap[q.id] === q.correctIndex,
          chapterId: q.chapterId || zCh.courseChapterId || "ch1",
          topicId: q.topicId || window.CHEM_DATA.chapters[zCh.courseChapterId || "ch1"].lessons[0].id
        }))
      });
    },

    /* =========================================================
       10. 60-QUESTION FINAL EXAM SIMULATOR (100% MCQ ONLY)
       ========================================================= */
    renderFinalView() {
      const box = document.getElementById("finalContainer");
      const exam = window.CHEM_DATA.finalExam;
      if (!box || !exam) return;

      const att = State.data.finalAttempt;
      if (!att || att.status === "lobby") {
        const bestHtml = State.data.finalBest
          ? `<div class="tip-box ar">🏆 أفضل نتيجة لك في محاكي الفاينل: <strong>${State.data.finalBest.earned} / ${State.data.finalBest.total} (${State.data.finalBest.pct}%)</strong></div>`
          : "";

        box.innerHTML = `
          <div class="card">
            <div class="card-header-flex">
              <div>
                <h2 class="ar">📝 ${exam.titleAr}</h2>
                <h2 class="en-only-label en" dir="ltr">📝 ${exam.titleEn}</h2>
              </div>
              <span class="gpa-badge-sm">60 MCQs • 60 Marks • 2 Hours</span>
            </div>

            <p class="ar" style="margin-bottom:10px;">
              امتحان متكامل يحاكي ورقة الفاينل الفعلية بنظام <strong>الاختيار من متعدد بالكامل (60 سؤال MCQ فقط)</strong> موزعين على كل الشباتر والمسائل والتريكات، بمؤقت <strong>ساعتين (120 دقيقة)</strong> وتصحيح تلقائي فوري مع شرح كامل ليه الإجابة الصح صح وليه التلات اختيارات التانيين غلط.
            </p>
            <div class="def-box">
              <strong>Exam Structure:</strong> 60 Multiple-Choice Questions (1 mark each = 60 marks) covering Ch. 1, Ch. 2, Ch. 3, Ch. 4 &amp; Ch. 20 Extras — conceptual traps, calculations, periodic trends, Lewis/VSEPR/Hybridization, and MO theory.
            </div>
            ${bestHtml}
            <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:18px;">
              <button class="btn btn-accent btn-lg" onclick="App.startFinalExam('exam')">
                ⏱️ <span class="ar">ابدأ محاكاة الفاينل الحقيقية (ساعتين • تصحيح عند التسليم)</span><span class="en-only-label en">Start Timed Exam Mode (2h)</span>
              </button>
              <button class="btn btn-primary btn-lg" onclick="App.startFinalExam('practice')">
                💡 <span class="ar">ابدأ وضع التدريب (شرح فوري بعد كل سؤال)</span><span class="en-only-label en">Start Instant-Feedback Mode</span>
              </button>
            </div>
          </div>`;
        return;
      }

      this.ensureFinalTimer();
      const q = exam.questions[att.currentIndex];
      const chColor = window.CHEM_DATA.chapters[q.chapterId].color;
      const answeredCount = Object.keys(att.mcqAnswers).length;
      const picked = att.mcqAnswers[q.id];
      const showFeedback = (att.mode === "practice" && picked !== undefined) || att.status === "submitted";

      box.innerHTML = `
        <div class="final-timer-bar">
          <div>
            <strong>📝 ${att.mode === "exam" ? "محاكاة الفاينل (60 MCQ)" : "وضع التدريب الفوري (60 MCQ)"}</strong>
            <div style="font-size:0.8rem;color:#cbd5e1;">تمت الإجابة: ${answeredCount} / ${exam.questions.length}</div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="exam-clock" id="finalExamClock">${this.formatSeconds(att.secondsLeft)}</span>
            ${att.status !== "submitted"
              ? `<button class="btn btn-sm btn-primary" style="background:#16a34a;" onclick="App.submitFinalExam()">✅ تسليم وعرض التقرير</button>`
              : `<button class="btn btn-sm btn-primary" onclick="App.showLastFinalReport()">📊 فتح التقرير</button>`}
            <button class="btn btn-sm btn-ghost" onclick="App.exitFinalExam()">↩️ القائمة</button>
          </div>
        </div>

        <div class="final-layout">
          <div class="quiz-wrapper">
            <div class="quiz-question-card" id="finalQCard" style="margin-bottom:14px;">
              <div class="quiz-meta">
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                  <span class="ch-badge" style="background:${chColor};">Q${att.currentIndex + 1} • MCQ (1 pt)</span>
                  <span class="source-tag">${window.CHEM_DATA.chapters[q.chapterId].shortTitleEn}</span>
                </div>
                <span class="source-tag">${UI.esc(q.source)}</span>
              </div>
              <div class="quiz-q-text">${att.currentIndex + 1}. ${UI.ltr(q.questionEn)}</div>
              <div class="quiz-options">
                ${q.options.map((opt, idx) => {
                  let cls = "";
                  if (showFeedback) {
                    if (idx === q.correctIndex) cls = "correct";
                    else if (idx === picked) cls = "wrong";
                  } else if (idx === picked) {
                    cls = "selected";
                  }
                  return `
                    <button class="quiz-opt-btn ${cls}" ${showFeedback ? "disabled" : ""} onclick="App.answerFinalMcq('${q.id}', ${idx})">
                      <span class="opt-letter">${LETTERS[idx]}</span>
                      <span>${UI.ltr(opt)}</span>
                    </button>`;
                }).join("")}
              </div>
              ${showFeedback && picked !== undefined ? UI.renderOptionExplanation(q, picked) : ""}
              ${att.status === "submitted" && picked === undefined ? `<div class="warn-box ar">⚠️ لم تقم بالإجابة على هذا السؤال.</div>${UI.renderOptionExplanation(q, -1)}` : ""}
            </div>

            <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
              <button class="btn btn-outline" ${att.currentIndex === 0 ? "disabled" : ""} onclick="App.jumpFinalQuestion(${att.currentIndex - 1})">→ السابق</button>
              <button class="btn btn-primary" ${att.currentIndex === exam.questions.length - 1 ? "disabled" : ""} onclick="App.jumpFinalQuestion(${att.currentIndex + 1})">التالي ←</button>
            </div>
          </div>

          <aside class="exam-nav-panel">
            <div style="font-weight:800;font-size:0.9rem;margin-bottom:4px;" class="ar">خريطة الأسئلة (1–60 MCQ)</div>
            <div style="font-size:0.75rem;color:var(--text-muted);" class="ar">${att.status === "submitted" ? "🟢 صح | 🔴 غلط" : "اضغط على أي رقم للانتقال المباشر"}</div>
            <div class="exam-nav-grid">
              ${exam.questions.map((item, idx) => {
                const isCurr = idx === att.currentIndex;
                const u = att.mcqAnswers[item.id];
                const isAns = u !== undefined;
                let style = "";
                if (!isCurr && (att.status === "submitted" || (att.mode === "practice" && isAns))) {
                  if (u === item.correctIndex) style = "background:#dcfce7;border-color:#22c55e;color:#14532d;";
                  else if (isAns || att.status === "submitted") style = "background:#fee2e2;border-color:#ef4444;color:#991b1b;";
                }
                return `<button class="exam-num-btn ${isCurr ? "current" : ""} ${isAns ? "answered" : ""}" style="${style}" onclick="App.jumpFinalQuestion(${idx})">${idx + 1}</button>`;
              }).join("")}
            </div>
            ${att.status !== "submitted"
              ? `<button class="btn btn-accent" style="width:100%;" onclick="App.submitFinalExam()">🏁 تسليم الامتحان وحساب الدرجة</button>`
              : `<button class="btn btn-primary" style="width:100%;" onclick="App.startFinalExam('${att.mode}')">🔄 محاولة جديدة</button>`}
          </aside>
        </div>`;
    },

    startFinalExam(mode) {
      SoundEngine.playTransition();
      this.stopFinalTimer();
      State.data.finalAttempt = {
        mode,
        status: "running",
        currentIndex: 0,
        secondsLeft: window.CHEM_DATA.finalExam.durationMinutes * 60,
        mcqAnswers: {}
      };
      State.save();
      this.renderFinalView();
    },

    exitFinalExam() {
      this.stopFinalTimer();
      if (State.data.finalAttempt) {
        State.data.finalAttempt.status = "lobby";
        State.save();
      }
      this.renderFinalView();
    },

    ensureFinalTimer() {
      const att = State.data.finalAttempt;
      if (!att || att.status !== "running" || this.finalTimerId) return;
      this.finalTimerId = setInterval(() => {
        if (!State.data.finalAttempt || State.data.finalAttempt.status !== "running") {
          this.stopFinalTimer();
          return;
        }
        State.data.finalAttempt.secondsLeft = Math.max(0, State.data.finalAttempt.secondsLeft - 1);
        const clk = document.getElementById("finalExamClock");
        if (clk) clk.textContent = this.formatSeconds(State.data.finalAttempt.secondsLeft);
        if (State.data.finalAttempt.secondsLeft % 15 === 0) State.save();
        if (State.data.finalAttempt.secondsLeft === 0) {
          UI.toast("⏰ انتهى وقت الامتحان (ساعتين) — جاري عرض التقرير!");
          this.submitFinalExam(true);
        }
      }, 1000);
    },

    stopFinalTimer() {
      if (this.finalTimerId) {
        clearInterval(this.finalTimerId);
        this.finalTimerId = null;
      }
    },

    formatSeconds(sec) {
      const h = Math.floor(sec / 3600);
      const m = Math.floor((sec % 3600) / 60);
      const s = sec % 60;
      const p = (n) => String(n).padStart(2, "0");
      return `${p(h)}:${p(m)}:${p(s)}`;
    },

    jumpFinalQuestion(idx) {
      const att = State.data.finalAttempt;
      if (!att) return;
      att.currentIndex = Math.max(0, Math.min(window.CHEM_DATA.finalExam.questions.length - 1, idx));
      State.save();
      SoundEngine.playTransition();
      this.renderFinalView();
    },

    answerFinalMcq(qId, optIdx) {
      const att = State.data.finalAttempt;
      if (!att || att.status === "submitted") return;
      const q = window.CHEM_DATA.finalExam.questions.find((x) => x.id === qId);
      if (att.mode === "practice" && att.mcqAnswers[qId] !== undefined) return;
      att.mcqAnswers[qId] = optIdx;
      State.save();

      if (att.mode === "practice") {
        if (optIdx === q.correctIndex) SoundEngine.playCorrect();
        else SoundEngine.playWrong();
      } else {
        SoundEngine.playTransition();
      }
      this.renderFinalView();
    },

    recalculateFinalBest() {
      const att = State.data.finalAttempt;
      const exam = window.CHEM_DATA.finalExam;
      let earned = 0;
      exam.questions.forEach((q) => {
        if (att.mcqAnswers[q.id] === q.correctIndex) earned += q.marks;
      });
      const pct = Math.round((earned / exam.totalMarks) * 100);
      if (!State.data.finalBest || pct >= State.data.finalBest.pct) {
        State.data.finalBest = { earned, total: exam.totalMarks, pct };
      }
      State.save();
      this.refreshGlobalUI();
      return { earned, total: exam.totalMarks, pct };
    },

    submitFinalExam(forced = false) {
      const att = State.data.finalAttempt;
      if (!att) return;
      const answered = Object.keys(att.mcqAnswers).length;
      if (!forced && answered < 60) {
        if (!confirm(`جاوبت على ${answered} من 60 سؤال. هل تريد تسليم الامتحان الآن وعرض التقرير المفصل؟`)) {
          return;
        }
      }
      this.stopFinalTimer();
      att.status = "submitted";
      State.save();
      SoundEngine.playCelebrate();
      this.renderFinalView();
      this.showLastFinalReport();
    },

    showLastFinalReport() {
      const att = State.data.finalAttempt;
      const exam = window.CHEM_DATA.finalExam;
      if (!att) return;
      const score = this.recalculateFinalBest();

      const items = exam.questions.map((q) => {
        const picked = att.mcqAnswers[q.id];
        return {
          q,
          userIdx: picked === undefined ? -1 : picked,
          isRight: picked === q.correctIndex,
          chapterId: q.chapterId,
          topicId: q.topicId
        };
      });

      this.openDetailedReport({
        title: "التقرير الشامل لمحاكي امتحان الفاينل (60 سؤال MCQ)",
        earned: score.earned,
        total: score.total,
        pct: score.pct,
        items
      });
    },

    /* =========================================================
       11. DETAILED DIAGNOSTIC REPORT MODAL (100% MCQ)
       ========================================================= */
    openDetailedReport({ title, earned, total, pct, extraHtml = "", items }) {
      const modal = document.getElementById("reportModal");
      const titleEl = document.getElementById("reportModalTitle");
      const bodyEl = document.getElementById("reportModalBody");
      if (!modal || !bodyEl) return;

      titleEl.textContent = title;

      const wrongItems = items.filter((it) => !it.isRight);
      const weakTopicMap = {};
      wrongItems.forEach((it) => {
        const key = `${it.chapterId}::${it.topicId}`;
        if (!weakTopicMap[key]) weakTopicMap[key] = { chId: it.chapterId, topicId: it.topicId, count: 0 };
        weakTopicMap[key].count++;
      });

      const weakLinksHtml = Object.values(weakTopicMap).length
        ? `<div class="card" style="background:#fff7ed;border-color:#fed7aa;padding:14px;">
            <h4 class="ar" style="color:#9a3412;margin-bottom:8px;">🎯 النقاط اللي محتاجة مراجعة (اضغط عشان تروح للشرح فوراً):</h4>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${Object.values(weakTopicMap).map((w) => {
                const ch = window.CHEM_DATA.chapters[w.chId];
                if (!ch) return "";
                const les = ch.lessons.find((l) => l.id === w.topicId);
                const lbl = les ? les.titleAr : ch.shortTitleAr;
                return `<button class="btn btn-sm btn-outline" style="border-color:${ch.color};color:${ch.color};" onclick="App.goToTopic('${w.chId}','${w.topicId}')">📖 ${UI.esc(lbl)} (${w.count}) ←</button>`;
              }).join("")}
            </div>
           </div>`
        : `<div class="ar-box">🎉 مفيش ولا نقطة ضعف في الاختبار ده — أداء ممتاز جداً!</div>`;

      const mistakesDetailHtml = wrongItems.length
        ? wrongItems.map((it, idx) => {
            const ch = window.CHEM_DATA.chapters[it.chapterId] || window.CHEM_DATA.chapters.ch1;
            return `
              <div class="lesson-card" style="padding:14px;margin-bottom:12px;">
                <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
                  <span class="ch-badge" style="background:${ch.color};">خطأ #${idx + 1} • ${ch.shortTitleEn}</span>
                  <button class="btn btn-sm btn-outline" onclick="App.goToTopic('${it.chapterId}','${it.topicId}')">📖 راجع الشرح</button>
                </div>
                <div class="quiz-q-text" style="font-size:0.95rem;">${UI.ltr(it.q.questionEn)}</div>
                ${UI.renderOptionExplanation(it.q, it.userIdx)}
              </div>`;
          }).join("")
        : "";

      bodyEl.innerHTML = `
        <div class="report-score-hero">
          <div class="report-score-num">${earned} / ${total} (${pct}%)</div>
          <div class="ar" style="font-size:0.95rem;margin-top:4px;">
            ${pct >= 85 ? "🏆 ممتاز جداً! مستواك يؤهلك للتقفيل بإذن الله." : pct >= 65 ? "👏 مستوى جيد جداً — راجع الغلطات البسيطة دي وهتقفّل!" : "💪 بداية كويسة — ركّز على لينكات الشرح تحت وعيّد الاختبار وهتفرق معاك جداً!"}
          </div>
          <div style="font-size:0.78rem;color:#cbd5e1;margin-top:4px;">الدرجة التقديرية بالبانر العلوي تم تحديثها تلقائياً (تقديرية).</div>
        </div>
        ${extraHtml}
        ${weakLinksHtml}
        ${wrongItems.length ? `<h4 class="ar" style="margin:14px 0 10px;">📋 مراجعة الأخطاء بالتفصيل (${wrongItems.length}):</h4>${mistakesDetailHtml}` : ""}
      `;

      modal.classList.remove("hidden");
    },

    closeReport() {
      const modal = document.getElementById("reportModal");
      if (modal) modal.classList.add("hidden");
    },

    /* =========================================================
       12. INTERACTIVE PERIODIC TABLE VIEW
       ========================================================= */
    renderPeriodicView() {
      const box = document.getElementById("periodicContainer");
      const pt = window.CHEM_DATA.periodicTable;
      if (!box || !pt) return;

      const filters = [
        { id: "all", label: "الكل (118)" },
        { id: "course", label: "★ عناصر المنهج المهمة" },
        { id: "alkali", label: "قلوية (1A)" },
        { id: "alkaline", label: "قلوية أرضية (2A)" },
        { id: "transition", label: "انتقالية (d)" },
        { id: "metalloid", label: "أشباه فلزات" },
        { id: "nonmetal", label: "لافلزات" },
        { id: "halogen", label: "هالوجينات (7A)" },
        { id: "noble", label: "غازات نبيلة (8A)" }
      ];

      const selected = pt.elements.find((e) => e.z === this.ptSelectedZ) || pt.elements[23];
      const q = this.ptSearch.trim().toLowerCase();

      box.innerHTML = `
        <div class="card">
          <div class="card-header-flex">
            <div>
              <h2 class="ar">🧬 الجدول الدوري التفاعلي (مرتبط بملاحظات المنهج)</h2>
              <h2 class="en-only-label en" dir="ltr">🧬 Interactive Periodic Table</h2>
            </div>
            <input type="text" class="search-input" id="ptSearchInput" value="${UI.esc(this.ptSearch)}" placeholder="ابحث بالرمز أو الاسم أو العدد الذري (مثلاً: Cr أو 24)..." />
          </div>

          <div class="pt-trends-banner">
            <div><strong class="en">Across Period (→):</strong> Z_eff ↑, IE₁ ↑, EN ↑ | Atomic radius ↓, Metallic character ↓</div>
            <div><strong class="en">Down Group (↓):</strong> Atomic radius ↑, Metallic character ↑ | IE₁ ↓, EN ↓</div>
          </div>

          <div class="pt-controls">
            ${filters.map((f) => `<button class="pt-filter-btn ${this.ptFilter === f.id ? "active" : ""}" onclick="App.setPtFilter('${f.id}')">${f.label}</button>`).join("")}
          </div>

          <div class="pt-scroll">
            <div class="pt-grid">
              ${pt.elements.map((el) => {
                let match = true;
                if (this.ptFilter === "course") match = el.hasCourseNote;
                else if (this.ptFilter !== "all") match = el.cat === this.ptFilter;
                if (match && q) {
                  match = el.sym.toLowerCase().includes(q) || el.name.toLowerCase().includes(q) || String(el.z) === q;
                }
                const isSel = el.z === selected.z;
                return `
                  <div class="el-cell cat-${el.cat} ${isSel ? "selected" : ""} ${!match ? "dimmed" : ""}"
                       style="grid-column:${el.col};grid-row:${el.row};"
                       onclick="App.selectElement(${el.z})"
                       title="${el.name} (Z=${el.z})">
                    <span class="el-num">${el.z}${el.hasCourseNote ? "★" : ""}</span>
                    <span class="el-sym">${el.sym}</span>
                    <span class="el-mass">${el.mass}</span>
                  </div>`;
              }).join("")}
            </div>
          </div>

          <div class="el-inspector" id="elInspector">
            <div class="el-inspector-grid">
              <div class="el-big-tile cat-${selected.cat}">
                <span style="font-size:0.78rem;font-weight:700;">Z = ${selected.z}</span>
                <span class="sym">${selected.sym}</span>
                <span style="font-size:0.75rem;font-weight:700;">${selected.mass}</span>
              </div>
              <div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <h3 class="en" dir="ltr" style="font-size:1.3rem;">${selected.name} (${selected.sym})</h3>
                  <span class="gpa-badge-sm">${pt.categories[selected.cat].en}</span>
                  <span class="source-tag">Period ${selected.period} • Group ${selected.group || "f-block"} • ${selected.block}-block</span>
                </div>
                <div class="el-props-grid">
                  <div class="el-prop-item"><strong class="en">Electron Config:</strong><div class="mono" style="margin-top:3px;color:#1d4ed8;font-weight:700;">${selected.config}</div></div>
                  <div class="el-prop-item"><strong class="en">Electronegativity (Pauling):</strong><div class="mono" style="margin-top:3px;font-weight:700;">${selected.en !== null ? selected.en : "N/A (Noble gas)"}</div></div>
                  <div class="el-prop-item"><strong class="en">Classification:</strong><div style="margin-top:3px;">${pt.categories[selected.cat].ar}</div></div>
                </div>
                <div class="tip-box" style="margin-top:12px;">
                  <strong>📌 Course Exam Note / ملاحظة الامتحان:</strong>
                  <div class="en-block" style="margin-top:4px;">${UI.esc(selected.noteEn)}</div>
                  <div class="ar-block" style="margin-top:4px;">${UI.esc(selected.noteAr)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>`;

      const inp = document.getElementById("ptSearchInput");
      if (inp) {
        inp.addEventListener("input", (e) => {
          this.ptSearch = e.target.value;
          this.renderPeriodicView();
          const newInp = document.getElementById("ptSearchInput");
          if (newInp) {
            newInp.focus();
            newInp.setSelectionRange(newInp.value.length, newInp.value.length);
          }
        });
      }
    },

    setPtFilter(f) {
      SoundEngine.playTransition();
      this.ptFilter = f;
      this.renderPeriodicView();
    },

    selectElement(z) {
      SoundEngine.playTransition();
      this.ptSelectedZ = z;
      this.renderPeriodicView();
    },

    /* =========================================================
       13. CONSTANTS & REFERENCE NUMBERS PAGE
       ========================================================= */
    renderConstantsView() {
      const box = document.getElementById("constantsContainer");
      const data = window.CHEM_DATA.constantsData;
      if (!box || !data) return;

      box.innerHTML = `
        <div class="card">
          <div class="card-header-flex">
            <div>
              <h2 class="ar">🔢 صفحة الثوابت والأرقام المهمة للفاينل</h2>
              <h2 class="en-only-label en" dir="ltr">🔢 Physical Constants, SI Units &amp; Key Numbers</h2>
            </div>
            <span class="gpa-badge-sm">⭐ By Gpa 4</span>
          </div>

          <h3 class="ar" style="color:var(--primary);margin:10px 0 8px;">1) الثوابت الفيزيائية والكيميائية الأساسية</h3>
          <div class="chem-table-wrap">
            <table class="chem-table en-block">
              <thead><tr><th>Constant</th><th>Symbol</th><th>Value</th><th>Used In</th><th>Source</th></tr></thead>
              <tbody>
                ${data.physicalConstants.map((c) => `
                  <tr>
                    <td><strong>${UI.esc(c.name)}</strong></td>
                    <td class="mono" style="font-weight:700;color:#1d4ed8;">${UI.esc(c.sym)}</td>
                    <td class="mono">${UI.esc(c.val)}</td>
                    <td>${UI.esc(c.usage)}</td>
                    <td><span class="source-tag">${UI.esc(c.source)}</span></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>

          <h3 class="ar" style="color:var(--secondary);margin:20px 0 8px;">2) الوحدات الأساسية الـ 7 في النظام الدولي (SI Base Units)</h3>
          <div class="chem-table-wrap">
            <table class="chem-table en-block">
              <thead><tr><th>Physical Quantity</th><th>Base Unit</th><th>Symbol</th></tr></thead>
              <tbody>
                ${data.siBaseUnits.map((u) => `<tr><td>${UI.esc(u.qty)}</td><td><strong>${UI.esc(u.unit)}</strong></td><td class="mono">${UI.esc(u.sym)}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>

          <h3 class="ar" style="color:var(--accent);margin:20px 0 8px;">3) تحويلات مهمة لازم تبقى حاضرة في ذهنك</h3>
          <div class="formula-grid">
            ${data.conversions.map((cv) => `
              <div class="def-box" style="margin:0;">
                <div class="mono" style="font-weight:700;color:#1e3a8a;">${UI.ltr(cv.eq)}</div>
                <div style="font-size:0.82rem;color:var(--text-muted);margin-top:3px;">${UI.ltr(cv.note)}</div>
              </div>
            `).join("")}
          </div>

          <h3 class="ar" style="color:#be123c;margin:22px 0 8px;">4) أرقام مرجعية ومقاييس متكررة في الامتحانات</h3>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${data.referenceNumbers.map((r) => `
              <div class="def-box" style="margin:0;border-left-color:#be123c;">
                <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <strong>${UI.esc(r.label)}</strong>
                  <span class="source-tag">${UI.esc(r.source)}</span>
                </div>
                <div style="margin-top:4px;">${UI.ltr(r.val)}</div>
              </div>
            `).join("")}
          </div>
        </div>`;
    },

    /* =========================================================
       14. CONSOLIDATED COMMON MISTAKES & ERRATA PAGE
       ========================================================= */
    renderMistakesView() {
      const box = document.getElementById("mistakesContainer");
      const errata = window.CHEM_DATA.commonMistakesPage.errata;
      if (!box) return;

      const chaptersToShow = this.mistakesFilter === "all" ? CHAPTER_ORDER : [this.mistakesFilter];

      box.innerHTML = `
        <div class="card">
          <div class="card-header-flex">
            <div>
              <h2 class="ar">⚠️ بنك الأخطاء الشائعة + تصحيح أخطاء الطباعة في الملفات</h2>
              <h2 class="en-only-label en" dir="ltr">⚠️ Common Exam Mistakes &amp; Verified Course Errata</h2>
            </div>
            <span class="gpa-badge-sm">⭐ By Gpa 4</span>
          </div>

          <div class="pt-controls" style="margin-bottom:16px;">
            <button class="pt-filter-btn ${this.mistakesFilter === "all" ? "active" : ""}" onclick="App.setMistakesFilter('all')">كل الشباتر</button>
            ${CHAPTER_ORDER.map((id) => {
              const ch = window.CHEM_DATA.chapters[id];
              return `<button class="pt-filter-btn ${this.mistakesFilter === id ? "active" : ""}" onclick="App.setMistakesFilter('${id}')">${ch.icon} ${ch.shortTitleAr}</button>`;
            }).join("")}
          </div>

          ${chaptersToShow.map((id) => {
            const ch = window.CHEM_DATA.chapters[id];
            return `
              <h3 class="ar" style="color:${ch.color};margin:14px 0 8px;">${ch.icon} ${UI.esc(ch.titleAr)}</h3>
              ${ch.mistakes.map((m) => `
                <div class="warn-box" style="margin-bottom:10px;">
                  <div class="ar-block mistake-ar-tip" dir="rtl" style="margin-top:4px;">💡 <strong>التريكة بالمصري:</strong> ${UI.mixed(m.arTip)}</div>
                  <div class="en-block explanation-en-text" dir="ltr"><strong>❌ Wrong:</strong> ${UI.ltr(m.wrong)}</div>
                  <div class="en-block explanation-en-text" dir="ltr" style="color:#14532d;margin-top:4px;"><strong>✅ Right:</strong> ${UI.ltr(m.right)}</div>
                  <div style="margin-top:6px;"><span class="source-tag">${UI.esc(m.source)}</span></div>
                </div>
              `).join("")}
            `;
          }).join("")}
        </div>

        <div class="card" style="border-top:4px solid #f59e0b;">
          <h3 class="ar" style="color:#92400e;margin-bottom:10px;">🔍 تنبيه هام: تصحيح أخطاء الطباعة المكتشفة في الملفات الأصلية</h3>
          <p class="ar" style="font-size:0.88rem;color:var(--text-muted);margin-bottom:12px;">
            عشان متتلخبطش لو رجعت للمحاضرات أو بنك Zumdahl، دي الـ 5 أخطاء مطبعية اللي تم رصدها ومراجعتها علمياً:
          </p>
          <div class="chem-table-wrap">
            <table class="chem-table en-block">
              <thead><tr><th>Source File</th><th>Misprinted Value</th><th>Verified Correct Value</th></tr></thead>
              <tbody>
                ${errata.map((e) => `
                  <tr>
                    <td><strong>${UI.esc(e.file)}</strong></td>
                    <td style="color:#b91c1c;">${UI.esc(e.printed)}</td>
                    <td style="color:#15803d;"><strong>${UI.esc(e.correct)}</strong><div class="ar-block" dir="rtl" style="color:#475569;font-size:0.8rem;margin-top:3px;">${UI.mixed(e.arNote)}</div></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>`;
    },

    setMistakesFilter(f) {
      SoundEngine.playTransition();
      this.mistakesFilter = f;
      this.renderMistakesView();
    }
  };

  window.App = App;
  document.addEventListener("DOMContentLoaded", () => {
    App.init();
    if (new URLSearchParams(window.location.search).has("chapter-preview")) {
      const overlay = document.getElementById("startOverlay");
      if (overlay) overlay.classList.add("dismissed");
      const tab = new URLSearchParams(window.location.search).get("chapter-preview") || "summary";
      const validTabs = ["scratch", "summary", "formulas", "problems", "mistakes"];
      App.navigate("chapter", "ch1", validTabs.includes(tab) ? tab : "summary");
    }
  });
})();
