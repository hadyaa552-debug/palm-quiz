"use client"
import React, { useState, useEffect } from "react"

const PHONE = "+201117322733"
const WA = "https://wa.me/201117322733"
const WEB3_KEY = "ab215000-8677-4e65-b340-524decf6641f"
const CC_EMAIL = "Info@nurlinebrokerage.com"

const PROJECTS = [
  {
    id: "disney", name: "أرض ديزني", nameEn: "Disney Land",
    location: "الساحل الشمالي", price: "تواصل للسعر", payment: "قريباً",
    desc: "أول مشروع Palm Hills المرتبط بعالم ديزني في مصر — إطلاق قريباً على الساحل الشمالي.",
    features: ["موقع استراتيجي","أول مشروع من نوعه","فرصة استثمارية","تصميم عالمي"],
    img: "/images/disney-land.webp", coming: true,
    budgetRange: "all", unitTypes: ["شاليه","فيلا"], area: "sahel",
  },
  {
    id: "bay", name: "Hacienda Bay", nameEn: "Hacienda Bay",
    location: "كيلو 124 — الساحل الشمالي", price: "من 13.5 مليون", payment: "5% مقدم — 10 سنوات",
    desc: "واحدة من أرقى قرى الساحل الشمالي على مساحة 574 فداناً. شاليهات وتاون هاوس وفيلات مباشرة على البحر.",
    features: ["574 فدان","شاطئ خاص","تصميم أوروبي","كيلو 124"],
    units: [{type:"شاليه",price:"من 13,500,000 ج"},{type:"تاون هاوس",price:"من 25,000,000 ج"},{type:"توين هاوس",price:"من 37,326,715 ج"},{type:"فيلا",price:"من 40,397,965 ج"}],
    img: "/images/hacienda-bay.webp", coming: false,
    budgetRange: "high", unitTypes: ["شاليه","تاون هاوس","توين هاوس","فيلا"], area: "sahel",
  },
  {
    id: "waters", name: "Hacienda Waters", nameEn: "Hacienda Waters",
    location: "كيلو 190 — رأس الحكمة", price: "من 10 مليون", payment: "2.5% مقدم — 12 سنة",
    desc: "أحدث مشاريع Palm Hills — قلب رأس الحكمة. 161 فداناً مع إطلالة بحر وأقل مقدم في السوق.",
    features: ["161 فدان","مقدم 2.5%","تقسيط 12 سنة","رأس الحكمة"],
    units: [{type:"كابينة",price:"من 6,800,000 ج"},{type:"شاليه 2 غرفة",price:"من 10,000,000 ج"},{type:"شاليه 3 غرف",price:"من 14,000,000 ج"},{type:"فيلا",price:"تواصل للسعر"}],
    img: "/images/hacienda-waters.png", coming: false,
    budgetRange: "mid", unitTypes: ["كابينة","شاليه","فيلا"], area: "hekma",
  },
]

const HERO_IMGS = ["/images/disney-land.webp","/images/hacienda-bay.webp","/images/hacienda-waters.png"]

/* ── Quiz Steps Config ── */
const QUIZ_STEPS = [
  {
    id: "budget",
    icon: "💰",
    question: "ميزانيتك تقريباً كام؟",
    subtitle: "عشان نرشحلك المشروع المناسب",
    options: [
      { label: "أقل من 10 مليون", value: "low", icon: "🏠" },
      { label: "10 — 20 مليون", value: "mid", icon: "🏡" },
      { label: "أكثر من 20 مليون", value: "high", icon: "🏰" },
      { label: "مش محدد", value: "all", icon: "🤔" },
    ],
  },
  {
    id: "unit",
    icon: "🏗",
    question: "بتفضل أي نوع وحدة؟",
    subtitle: "ممكن تختار أكتر من واحد",
    options: [
      { label: "شاليه", value: "شاليه", icon: "🌊" },
      { label: "تاون هاوس", value: "تاون هاوس", icon: "🏘" },
      { label: "توين هاوس", value: "توين هاوس", icon: "🏠" },
      { label: "فيلا", value: "فيلا", icon: "🏰" },
    ],
  },
  {
    id: "area",
    icon: "📍",
    question: "تفضل أي منطقة؟",
    subtitle: "الساحل الشمالي ولا رأس الحكمة؟",
    options: [
      { label: "الساحل الشمالي", value: "sahel", icon: "🏖" },
      { label: "رأس الحكمة", value: "hekma", icon: "🌅" },
      { label: "مش فارق", value: "all", icon: "🗺" },
    ],
  },
]

/* ── Quiz Funnel Component ── */
function QuizFunnel() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string,string>>({})
  const [form, setForm] = useState({ name: "", phone: "" })
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [result, setResult] = useState<typeof PROJECTS[0] | null>(null)
  const [animating, setAnimating] = useState(false)

  const goNext = (key: string, value: string) => {
    setAnimating(true)
    const newAnswers = { ...answers, [key]: value }
    setAnswers(newAnswers)
    setTimeout(() => {
      setStep(s => s + 1)
      setAnimating(false)
    }, 300)
  }

  const getMatch = () => {
    const budget = answers.budget
    const area = answers.area
    let matches = [...PROJECTS]
    if (budget && budget !== "all") {
      if (budget === "low") matches = matches.filter(p => p.budgetRange === "mid" || p.budgetRange === "all")
      else if (budget === "mid") matches = matches.filter(p => p.budgetRange === "mid" || p.budgetRange === "high" || p.budgetRange === "all")
      else matches = matches.filter(p => p.budgetRange === "high" || p.budgetRange === "all")
    }
    if (area && area !== "all") {
      const areaMatches = matches.filter(p => p.area === area || p.area === "all")
      if (areaMatches.length > 0) matches = areaMatches
    }
    return matches[0] || PROJECTS[0]
  }

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true)
    const matched = getMatch()
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3_KEY, name: form.name, phone: form.phone,
          budget: answers.budget || "—", unit_type: answers.unit || "—", area: answers.area || "—",
          matched_project: matched.name,
          subject: `Quiz Lead — ${matched.name} — Palm Hills`, cc: CC_EMAIL,
        }),
      })
      if (res.ok) { setSent(true); setResult(matched) } else setLoading(false)
    } catch { setLoading(false) }
  }

  const totalSteps = QUIZ_STEPS.length + 1
  const progress = ((step) / totalSteps) * 100

  // Result screen
  if (sent && result) {
    return (
      <div style={{ animation: "quizFadeIn .5s ease" }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: "2.5rem", marginBottom: 8 }}>🎯</div>
          <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.6rem", fontWeight: 500, color: "#fff", marginBottom: 6 }}>المشروع المثالي ليك</h3>
          <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.45)" }}>بناءً على اختياراتك</p>
        </div>
        <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 16, overflow: "hidden", border: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ height: 180, position: "relative", overflow: "hidden" }}>
            <img src={result.img} alt={result.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            {result.coming && <div style={{ position: "absolute", top: 12, right: 12, background: "#8B1A1A", color: "#fff", padding: "5px 12px", borderRadius: 8, fontSize: "0.68rem", fontWeight: 700 }}>🔥 قريباً</div>}
          </div>
          <div style={{ padding: "20px 24px" }}>
            <h4 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.4rem", fontWeight: 500, color: "#fff", marginBottom: 4 }}>{result.name}</h4>
            <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.4)", marginBottom: 12 }}>{result.location}</p>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              <div><div style={{ fontSize: "0.62rem", color: "rgba(255,255,255,0.3)" }}>السعر</div><div style={{ fontSize: "1rem", fontWeight: 600, color: "#C8A97E" }}>{result.price}</div></div>
              <div style={{ textAlign: "left" }}><div style={{ fontSize: "0.62rem", color: "rgba(255,255,255,0.3)" }}>السداد</div><div style={{ fontSize: "1rem", fontWeight: 600, color: "#C8A97E" }}>{result.payment}</div></div>
            </div>
            <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.8, marginTop: 8 }}>{result.desc}</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 16 }}>
              <a href={`${WA}?text=${encodeURIComponent(`مرحباً، أنا مهتم بـ ${result.name} من Palm Hills — عملت الكويز وده المشروع المناسب ليا`)}`}
                target="_blank" rel="noopener noreferrer"
                style={{ padding: "14px", background: "#25D366", color: "#fff", fontWeight: 700, fontSize: "0.8rem", textAlign: "center", textDecoration: "none", borderRadius: 10 }}>
                💬 واتساب
              </a>
              <a href={`tel:${PHONE}`} style={{ padding: "14px", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", fontWeight: 700, fontSize: "0.8rem", textAlign: "center", textDecoration: "none", borderRadius: 10 }}>
                📞 اتصل الآن
              </a>
            </div>
          </div>
        </div>
        <p style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.25)", textAlign: "center", marginTop: 16 }}>✅ تم إرسال بياناتك — هنتواصل معاك خلال 24 ساعة</p>
      </div>
    )
  }

  return (
    <div>
      {/* Progress bar */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.35)" }}>الخطوة {step + 1} من {totalSteps}</span>
          <span style={{ fontSize: "0.68rem", color: "#C8A97E", fontWeight: 600 }}>{Math.round(progress)}%</span>
        </div>
        <div style={{ height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 4, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg,#8B1A1A,#C8A97E)", borderRadius: 4, transition: "width .5s ease" }} />
        </div>
      </div>

      <div style={{ opacity: animating ? 0 : 1, transform: animating ? "translateX(-20px)" : "translateX(0)", transition: "all .3s ease" }}>
        {step < QUIZ_STEPS.length ? (
          // Quiz questions
          <div>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontSize: "2rem", marginBottom: 8 }}>{QUIZ_STEPS[step].icon}</div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.3rem", fontWeight: 500, color: "#fff", marginBottom: 6 }}>
                {QUIZ_STEPS[step].question}
              </h3>
              <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.4)" }}>{QUIZ_STEPS[step].subtitle}</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {QUIZ_STEPS[step].options.map(opt => (
                <button key={opt.value} onClick={() => goNext(QUIZ_STEPS[step].id, opt.value)}
                  style={{
                    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 12, padding: "18px 14px", cursor: "pointer", textAlign: "center",
                    transition: "all .2s", fontFamily: "'Almarai',sans-serif",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(139,26,26,0.15)"; e.currentTarget.style.borderColor = "#8B1A1A" }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)" }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: 6 }}>{opt.icon}</div>
                  <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "#fff" }}>{opt.label}</div>
                </button>
              ))}
            </div>
            {step > 0 && (
              <button onClick={() => { setAnimating(true); setTimeout(() => { setStep(s => s - 1); setAnimating(false) }, 200) }}
                style={{ marginTop: 16, background: "none", border: "none", color: "rgba(255,255,255,0.3)", fontSize: "0.78rem", cursor: "pointer", fontFamily: "'Almarai',sans-serif" }}>
                → رجوع
              </button>
            )}
          </div>
        ) : (
          // Registration step
          <div>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontSize: "2rem", marginBottom: 8 }}>📋</div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.3rem", fontWeight: 500, color: "#fff", marginBottom: 6 }}>
                أخر خطوة!
              </h3>
              <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.4)" }}>سجّل بياناتك عشان نبعتلك النتيجة والتفاصيل</p>
            </div>
            <form onSubmit={submitForm}>
              <style>{`.q-inp::placeholder{color:rgba(255,255,255,0.3)}.q-inp:focus{border-color:#8B1A1A!important;box-shadow:0 0 0 3px rgba(139,26,26,0.15)!important}`}</style>
              <input className="q-inp" placeholder="الاسم الكريم *" value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })} required
                style={{
                  width: "100%", padding: "15px 16px", marginBottom: 10,
                  background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 10, color: "#fff", fontSize: "0.88rem", outline: "none",
                  fontFamily: "'Almarai',sans-serif", transition: "all .2s",
                }} />
              <input className="q-inp" type="tel" placeholder="رقم الهاتف *" value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })} required dir="ltr"
                style={{
                  width: "100%", padding: "15px 16px", marginBottom: 16,
                  background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 10, color: "#fff", fontSize: "0.88rem", outline: "none",
                  fontFamily: "'Almarai',sans-serif", transition: "all .2s",
                }} />
              <button type="submit" disabled={loading} style={{
                width: "100%", padding: "16px", background: "#8B1A1A", color: "#fff", border: "none",
                borderRadius: 10, fontWeight: 700, fontSize: "0.9rem", cursor: "pointer",
                fontFamily: "'Almarai',sans-serif", opacity: loading ? 0.7 : 1, transition: "all .2s",
              }}>
                {loading ? "جاري البحث..." : "🎯 اعرض المشروع المناسب ليا"}
              </button>
            </form>
            <button onClick={() => { setAnimating(true); setTimeout(() => { setStep(s => s - 1); setAnimating(false) }, 200) }}
              style={{ marginTop: 12, background: "none", border: "none", color: "rgba(255,255,255,0.3)", fontSize: "0.78rem", cursor: "pointer", fontFamily: "'Almarai',sans-serif", width: "100%", textAlign: "center" }}>
              → رجوع
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/* ── Main Page ── */
export default function Home() {
  const [scrolled, setScrolled] = useState(false)
  const [heroIdx, setHeroIdx] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", fn)
    const ti = setInterval(() => setHeroIdx(i => (i + 1) % HERO_IMGS.length), 5000)
    return () => { window.removeEventListener("scroll", fn); clearInterval(ti) }
  }, [])

  const scroll = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })

  return (
    <div dir="rtl">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        body{background:#0F0F0F;color:#fff;font-family:'Almarai',sans-serif;font-size:16px;direction:rtl}
        @keyframes quizFadeIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}

        @media(max-width:768px){
          .nav{padding:0 16px!important;height:56px!important}
          .nav-links{display:none!important}
          .hero-inner{flex-direction:column!important;padding:80px 20px 40px!important;gap:32px!important}
          .hero-text h1{font-size:2rem!important}
          .quiz-card{width:100%!important;max-width:100%!important}
          .projects-grid{grid-template-columns:1fr!important}
          .detail-grid{grid-template-columns:1fr!important}
          .detail-img{min-height:220px!important}
          .detail-info{padding:28px 20px!important}
          .about-grid{grid-template-columns:1fr!important}
          .about-img{min-height:220px!important}
          .about-text{padding:32px 20px!important}
          .cta-section{padding:40px 20px!important}
          .footer-inner{flex-direction:column!important;gap:12px!important;text-align:center!important;padding-bottom:80px!important}
          .float-btns{display:none!important}
        }
      `}</style>

      {/* ── NAV ── */}
      <nav className="nav" style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 40px", height: 64, transition: "all .3s",
        background: scrolled ? "rgba(15,15,15,0.95)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
        backdropFilter: scrolled ? "blur(20px)" : "none",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 22, height: 22, background: "#8B1A1A", transform: "rotate(45deg)" }} />
          <span style={{ fontFamily: "'Playfair Display',serif", fontSize: "1rem", fontWeight: 600, letterSpacing: "0.15em", color: "#fff" }}>PALM HILLS</span>
        </div>
        <div className="nav-links" style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {[["المشاريع", "projects"], ["التفاصيل", "details"], ["تواصل", "cta"]].map(([l, id]) => (
            <button key={id} onClick={() => scroll(id)} style={{
              background: "none", border: "none", cursor: "pointer", fontSize: "0.75rem", fontWeight: 600,
              color: "rgba(255,255,255,0.45)", letterSpacing: "0.06em", transition: "color .2s",
            }}>{l}</button>
          ))}
          <a href={`tel:${PHONE}`} dir="ltr" style={{ fontSize: "0.82rem", fontWeight: 700, color: "#fff", textDecoration: "none" }}>0111 732 2733</a>
        </div>
      </nav>

      {/* ── HERO + QUIZ ── */}
      <section style={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}>
        {mounted && HERO_IMGS.map((img, i) => (
          <div key={i} style={{ position: "absolute", inset: 0, transition: "opacity 1.2s", opacity: i === heroIdx ? 1 : 0 }}>
            <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        ))}
        {!mounted && <div style={{ position: "absolute", inset: 0, background: "#0F0F0F" }} />}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(15,15,15,0.94) 0%,rgba(15,15,15,0.75) 50%,rgba(15,15,15,0.6) 100%)" }} />

        <div className="hero-inner" style={{
          position: "relative", zIndex: 10, minHeight: "100vh",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          maxWidth: 1200, margin: "0 auto", width: "100%", padding: "100px 40px 60px", gap: 48,
        }}>
          {/* Left text */}
          <div className="hero-text" style={{ flex: 1, maxWidth: 480 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 20, padding: "6px 14px", background: "rgba(139,26,26,0.7)", borderRadius: 20 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80", animation: "pulse 1.5s infinite" }} />
              <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "#fff", letterSpacing: "0.06em" }}>🔥 أرض ديزني — إطلاق قريباً</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(2.2rem,5vw,3.8rem)", fontWeight: 500, color: "#fff", lineHeight: 1.05, marginBottom: 20 }}>
              اكتشف المشروع<br />المثالي ليك<br />
              <span style={{ color: "#C8A97E", fontStyle: "italic", fontWeight: 400 }}>في 30 ثانية</span>
            </h1>
            <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.4)", lineHeight: 1.9, marginBottom: 32, maxWidth: 400 }}>
              جاوب 3 أسئلة سريعة وهنرشحلك المشروع المناسب لميزانيتك واحتياجاتك من مشاريع Palm Hills الساحلية.
            </p>
            <div style={{ display: "flex", gap: 20, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 20 }}>
              {[{ v: "3", l: "أسئلة فقط" }, { v: "30s", l: "وقت الكويز" }, { v: "🎯", l: "نتيجة مخصصة" }].map((s, i) => (
                <div key={i}>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.3rem", fontWeight: 500, color: "#C8A97E" }}>{s.v}</div>
                  <div style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.2)", marginTop: 2 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quiz card */}
          <div className="quiz-card" style={{
            width: 420, flexShrink: 0,
            background: "rgba(20,20,20,0.85)", backdropFilter: "blur(24px)",
            borderRadius: 20, border: "1px solid rgba(255,255,255,0.06)",
            padding: "32px 28px", boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
          }}>
            <QuizFunnel />
          </div>
        </div>

        {mounted && (
          <div style={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8, zIndex: 10 }}>
            {HERO_IMGS.map((_, i) => (
              <button key={i} onClick={() => setHeroIdx(i)} style={{
                width: i === heroIdx ? 28 : 8, height: 8, borderRadius: 4,
                background: i === heroIdx ? "#fff" : "rgba(255,255,255,0.2)",
                border: "none", cursor: "pointer", transition: "all .3s",
              }} />
            ))}
          </div>
        )}
      </section>

      {/* ── PROJECTS OVERVIEW ── */}
      <section id="projects" style={{ padding: "64px 40px", background: "#0F0F0F" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.25em", color: "#8B1A1A", marginBottom: 8 }}>PALM HILLS DEVELOPMENTS</p>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "2rem", fontWeight: 500, color: "#fff" }}>مشاريعنا على الساحل</h2>
          </div>
          <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
            {PROJECTS.map(p => (
              <div key={p.id} onClick={() => scroll(p.id)} style={{
                background: "rgba(255,255,255,0.03)", borderRadius: 16, overflow: "hidden", cursor: "pointer",
                border: "1px solid rgba(255,255,255,0.05)", transition: "all .3s",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = "rgba(139,26,26,0.3)" }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)" }}>
                <div style={{ height: 180, position: "relative", overflow: "hidden" }}>
                  <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  {p.coming && <div style={{ position: "absolute", top: 12, right: 12, background: "#8B1A1A", color: "#fff", padding: "5px 12px", borderRadius: 8, fontSize: "0.68rem", fontWeight: 700 }}>🔥 قريباً</div>}
                </div>
                <div style={{ padding: "18px 20px" }}>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.2rem", fontWeight: 500, marginBottom: 4, color: "#fff" }}>{p.name}</h3>
                  <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.35)", marginBottom: 12 }}>{p.location}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                    <div>
                      <div style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.25)" }}>يبدأ من</div>
                      <div style={{ fontFamily: "'Playfair Display',serif", fontSize: "1rem", color: "#C8A97E", fontWeight: 600 }}>{p.price}</div>
                    </div>
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: "rgba(139,26,26,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", color: "#C8A97E" }}>↓</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECT DETAILS ── */}
      <div id="details">
        {PROJECTS.map((p, pi) => (
          <section key={p.id} id={p.id} style={{ background: pi % 2 === 0 ? "#0F0F0F" : "#141414" }}>
            <div className="detail-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "55vh" }}>
              <div className="detail-img" style={{ position: "relative", overflow: "hidden", minHeight: "40vw", order: pi % 2 === 0 ? 1 : 2 }}>
                <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0, transition: "transform .6s" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")} />
                {p.coming && <div style={{ position: "absolute", top: 20, right: 20, background: "#8B1A1A", color: "#fff", padding: "6px 14px", borderRadius: 8, fontSize: "0.7rem", fontWeight: 700 }}>🔥 قريباً</div>}
              </div>
              <div className="detail-info" style={{ padding: "48px 44px", display: "flex", flexDirection: "column", justifyContent: "center", order: pi % 2 === 0 ? 2 : 1 }}>
                <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.2em", color: "#8B1A1A", marginBottom: 12 }}>PALM HILLS</p>
                <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "2rem", fontWeight: 500, color: "#fff", marginBottom: 6 }}>{p.name}</h3>
                <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em", marginBottom: 20 }}>{p.location}</p>
                <div style={{ width: 32, height: 2, background: "#8B1A1A", borderRadius: 2, marginBottom: 20 }} />
                <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.9, marginBottom: 24 }}>{p.desc}</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 20 }}>
                  {p.features.map((f, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.8rem", color: "rgba(255,255,255,0.5)" }}>
                      <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#8B1A1A", flexShrink: 0 }} />{f}
                    </div>
                  ))}
                </div>
                {p.units && (
                  <div style={{ marginBottom: 20, background: "rgba(255,255,255,0.03)", borderRadius: 12, padding: 14, border: "1px solid rgba(255,255,255,0.04)" }}>
                    {p.units.map((u, i) => (
                      <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: i < p.units!.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
                        <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#fff" }}>{u.type}</span>
                        <span style={{ fontSize: "0.8rem", color: "#C8A97E", fontWeight: 600 }}>{u.price}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <button onClick={() => scroll("cta")} style={{ padding: "14px", background: "#8B1A1A", color: "#fff", border: "none", borderRadius: 10, fontWeight: 700, fontSize: "0.82rem", cursor: "pointer", fontFamily: "'Almarai',sans-serif" }}>سجّل الآن</button>
                  <a href={`${WA}?text=${encodeURIComponent(`مرحباً، أنا مهتم بـ ${p.name} من Palm Hills`)}`} target="_blank" rel="noopener noreferrer"
                    style={{ padding: "14px", background: "#25D366", color: "#fff", borderRadius: 10, fontWeight: 700, fontSize: "0.82rem", textAlign: "center", textDecoration: "none" }}>💬 واتساب</a>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* ── ABOUT ── */}
      <section style={{ background: "#0A0A0A" }}>
        <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "45vh" }}>
          <div className="about-img" style={{ position: "relative", overflow: "hidden", minHeight: "35vw" }}>
            <img src="/images/palm-hills-aerial.jpg" alt="Palm Hills" style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }} />
          </div>
          <div className="about-text" style={{ padding: "48px 44px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.25em", color: "#C8A97E", marginBottom: 10 }}>PALM HILLS DEVELOPMENTS</p>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.8rem", fontWeight: 500, color: "#fff", lineHeight: 1.15, marginBottom: 14 }}>أكثر من 55 عاماً من التميز</h2>
            <div style={{ width: 32, height: 2, background: "#8B1A1A", borderRadius: 2, marginBottom: 16 }} />
            <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.4)", lineHeight: 1.9, marginBottom: 24 }}>
              واحدة من أكبر المطورين العقاريين في مصر والشرق الأوسط. مدرجة في بورصة لندن ومصر مع أكثر من 35 مشروعاً.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[{ v: "35+", l: "مشروع" }, { v: "55+", l: "سنة خبرة" }, { v: "15,000+", l: "عميل" }, { v: "LSE", l: "بورصة لندن" }].map((s, i) => (
                <div key={i} style={{ padding: "14px", background: "rgba(255,255,255,0.03)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.04)" }}>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.3rem", fontWeight: 600, color: "#C8A97E" }}>{s.v}</div>
                  <div style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.25)", marginTop: 2 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section id="cta" className="cta-section" style={{ padding: "64px 40px", background: "#0F0F0F", textAlign: "center" }}>
        <div style={{ maxWidth: 500, margin: "0 auto" }}>
          <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.25em", color: "#8B1A1A", marginBottom: 10 }}>سجّل الآن</p>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "2rem", fontWeight: 500, color: "#fff", marginBottom: 8 }}>ابدأ رحلتك نحو الساحل</h2>
          <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.35)", marginBottom: 28 }}>هنتواصل معاك خلال 24 ساعة بأحدث الأسعار</p>
          <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 16, padding: "28px 24px", border: "1px solid rgba(255,255,255,0.05)" }}>
            <QuizFunnel />
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 20 }}>
            <a href={`${WA}?text=${encodeURIComponent("مرحباً، أنا مهتم بمشاريع Palm Hills الساحلية")}`} target="_blank" rel="noopener noreferrer"
              style={{ padding: "14px 28px", background: "#25D366", color: "#fff", fontWeight: 700, fontSize: "0.82rem", textDecoration: "none", borderRadius: 10 }}>💬 واتساب</a>
            <a href={`tel:${PHONE}`} style={{ padding: "14px 28px", border: "1px solid rgba(255,255,255,0.12)", color: "#fff", fontWeight: 700, fontSize: "0.82rem", textDecoration: "none", borderRadius: 10 }}>📞 اتصل الآن</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#0A0A0A", padding: "20px 40px 80px", borderTop: "1px solid rgba(255,255,255,0.03)" }}>
        <div className="footer-inner" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 18, height: 18, background: "#8B1A1A", transform: "rotate(45deg)" }} />
            <span style={{ fontFamily: "'Playfair Display',serif", fontSize: "0.85rem", letterSpacing: "0.15em", color: "#C8A97E" }}>PALM HILLS</span>
          </div>
          <span style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.15)" }}>© 2026 Palm Hills Developments | وكيل معتمد</span>
        </div>
      </footer>

      {/* FLOAT BUTTONS */}
      <div className="float-btns" style={{ position: "fixed", bottom: 80, left: 24, zIndex: 50, display: "flex", flexDirection: "column", gap: 10 }}>
        <a href={`tel:${PHONE}`} style={{ width: 48, height: 48, borderRadius: 12, background: "#8B1A1A", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(139,26,26,0.3)", textDecoration: "none" }}>
          <svg viewBox="0 0 24 24" style={{ width: 20, height: 20, fill: "#fff" }}><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" /></svg>
        </a>
        <a href={`${WA}?text=${encodeURIComponent("مرحباً، أنا مهتم بمشاريع Palm Hills الساحلية")}`} target="_blank" rel="noopener noreferrer"
          style={{ width: 48, height: 48, borderRadius: 12, background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(37,211,102,0.3)", textDecoration: "none" }}>
          <svg viewBox="0 0 24 24" style={{ width: 20, height: 20, fill: "#fff" }}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
        </a>
      </div>

      {/* MOBILE BAR */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 40, display: "grid", gridTemplateColumns: "1fr 1fr" }}>
        <a href={`tel:${PHONE}`} style={{ padding: "16px", background: "#8B1A1A", color: "#fff", fontWeight: 700, fontSize: "0.78rem", textAlign: "center", textDecoration: "none" }}>📞 اتصل الآن</a>
        <a href={`${WA}?text=${encodeURIComponent("مرحباً، أنا مهتم بمشاريع Palm Hills الساحلية")}`} target="_blank" rel="noopener noreferrer"
          style={{ padding: "16px", background: "#25D366", color: "#fff", fontWeight: 700, fontSize: "0.78rem", textAlign: "center", textDecoration: "none" }}>💬 واتساب</a>
      </div>
    </div>
  )
}
