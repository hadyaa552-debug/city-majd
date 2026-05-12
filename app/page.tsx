"use client"
import React, { useState, useEffect } from "react"

const PHONE = "+201111136040"
const WA = "https://wa.me/201111136040"
const EMAIL = "apkzoz85@gmail.com"
const CC = "Ahmed.a.rahim23@gmail.com"

// Brand colors — Sky Innovo dark navy + gold
const NAVY = "#0D1B2E"
const GOLD = "#B8965A"
const LIGHT = "#F7F5F2"

const OFFICE_TYPES = [
  { type: "مكاتب استاندرد", size: "150 – 310 م²", floor: "الدور الأول — الرابع", price: "185,000", icon: "🏢" },
  { type: "مكاتب بريستيدج", size: "305 – 380 م²", floor: "الدور الثالث", price: "195,000", icon: "🏛" },
  { type: "Presidential Office", size: "715 – 1,960 م²", floor: "الدور الخامس — الثامن", price: "تواصل للسعر", icon: "👑" },
]

const FEATURES = [
  { title: "LEED Certified", sub: "معايير Grade A" },
  { title: "ارتفاع 4م دور لدور", sub: "واجهات زجاج عالي الأداء" },
  { title: "BMS ذكي", sub: "Smart Building System" },
  { title: "مصاعد فائقة السرعة", sub: "مصعد خدمة منفصل" },
  { title: "تكييف مياه مبردة", sub: "FCU & Thermostat Ready" },
  { title: "أمن وكاميرات CCTV", sub: "منظومة أمنية متكاملة" },
]

const AMENITIES = [
  "Social Hub", "Juice Bar & Wellness Deli", "Brainstorming Deck",
  "Lifestyle Terraces", "High-Performance Gym", "Locker Room",
  "Yoga Studio", "Spinning Studio", "Luxury Spa & Recovery Area",
]

const SERVICES = [
  "Full-time Housekeeping", "Private Barista", "Valet & Doorman",
  "IT Support", "On-Demand Concierge", "Facility Management",
  "Car Wash On-Demand", "Package Handling", "Property Management",
]

/* ── Lead Form ─────────────────────────────────────── */
function LeadForm({ subject, dark = false }: { subject: string; dark?: boolean }) {
  const [form, setForm] = useState({ name: "", phone: "", unit: "" })
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true)
    try {
      await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, _subject: subject, _captcha: "false", _template: "table", _cc: CC }),
      })
      setSent(true)
    } catch { setLoading(false) }
  }

  if (sent) return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>✅</div>
      <p style={{ fontWeight: 900, fontSize: "1.1rem", color: dark ? "white" : NAVY }}>تم الإرسال!</p>
      <p style={{ fontSize: "0.8rem", marginTop: "0.5rem", color: dark ? "rgba(255,255,255,0.5)" : "#888" }}>سيتواصل معك فريقنا خلال ٢٤ ساعة</p>
    </div>
  )

  const b = dark ? "rgba(255,255,255,0.2)" : "#ccc"
  const tc = dark ? "white" : NAVY
  const ph = dark ? "rgba(255,255,255,0.35)" : "#999"

  return (
    <form onSubmit={submit}>
      <style>{`.cs-inp::placeholder{color:${ph}}.cs-inp:focus{border-bottom-color:${GOLD}!important}`}</style>
      <input className="cs-inp" placeholder="الاسم الكريم *" value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} required
        style={{ width: "100%", background: "transparent", border: "none", borderBottom: `1px solid ${b}`, padding: "12px 0", fontSize: "0.85rem", color: tc, outline: "none", marginBottom: "12px", display: "block" }} />
      <input className="cs-inp" type="tel" placeholder="رقم الهاتف *" value={form.phone} dir="ltr"
        onChange={e => setForm({ ...form, phone: e.target.value })} required
        style={{ width: "100%", background: "transparent", border: "none", borderBottom: `1px solid ${b}`, padding: "12px 0", fontSize: "0.85rem", color: tc, outline: "none", marginBottom: "12px", display: "block" }} />
      <select value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })}
        style={{ width: "100%", background: "transparent", border: "none", borderBottom: `1px solid ${b}`, padding: "12px 0", fontSize: "0.85rem", color: form.unit ? tc : ph, outline: "none", marginBottom: "20px", cursor: "pointer", display: "block" }}>
        <option value="">نوع المكتب</option>
        {OFFICE_TYPES.map(o => <option key={o.type} value={o.type} style={{ color: NAVY }}>{o.type} — {o.size}</option>)}
      </select>
      <button type="submit" disabled={loading}
        style={{ width: "100%", padding: "14px", background: dark ? "white" : NAVY, color: dark ? NAVY : "white", fontWeight: 900, fontSize: "0.85rem", letterSpacing: "0.1em", border: "none", cursor: "pointer", opacity: loading ? 0.7 : 1, transition: "opacity 0.2s", fontFamily: "Cairo, sans-serif" }}>
        {loading ? "جارٍ الإرسال..." : "احجز عرض سعر مجاناً"}
      </button>
    </form>
  )
}

/* ── Main ─────────────────────────────────────────── */
export default function Home() {
  const [scrolled, setScrolled] = useState(false)
  const [activeUnit, setActiveUnit] = useState(0)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", fn)
    return () => window.removeEventListener("scroll", fn)
  }, [])

  const scroll = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&display=swap');
        *{font-family:'Cairo',sans-serif;box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        body{background:white;color:${NAVY};direction:rtl}
        .hover-gold:hover{color:${GOLD}!important;transition:color 0.2s}
        .hover-scale:hover{transform:scale(1.03);transition:transform 0.5s}
        @keyframes fade-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        .fade-in{animation:fade-in 0.8s ease forwards}
      `}</style>

      {/* ── NAV ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 48px", transition: "all 0.3s",
        background: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
        borderBottom: scrolled ? "1px solid #eee" : "none",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.06)" : "none",
      }}>
        <div>
          <div style={{ fontWeight: 900, fontSize: "1rem", letterSpacing: "0.15em", color: scrolled ? NAVY : "white" }}>PARK ST. SIGNATURE</div>
          <div style={{ fontSize: "0.55rem", letterSpacing: "0.2em", color: scrolled ? GOLD : "rgba(255,255,255,0.5)", marginTop: 2 }}>CITYSTARS PARK ST. — SKY INNOVO</div>
        </div>
        <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {[["المشروع", "about"], ["المكاتب", "offices"], ["المميزات", "features"], ["تواصل", "contact"]].map(([l, id]) => (
            <button key={id} onClick={() => scroll(id)} className="hover-gold"
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.05em", color: scrolled ? "#666" : "rgba(255,255,255,0.65)", display: "none" }}
              onMouseEnter={e => (e.currentTarget.style.display = "block")} >
              {l}
            </button>
          ))}
          <div className="hidden lg:flex gap-8">
            {[["المشروع", "about"], ["المكاتب", "offices"], ["المميزات", "features"], ["تواصل", "contact"]].map(([l, id]) => (
              <button key={id} onClick={() => scroll(id)} className="hover-gold"
                style={{ background: "none", border: "none", cursor: "pointer", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.05em", color: scrolled ? "#666" : "rgba(255,255,255,0.65)" }}>
                {l}
              </button>
            ))}
          </div>
          <a href={`tel:${PHONE}`} style={{ fontSize: "0.85rem", fontWeight: 900, color: scrolled ? NAVY : "white", textDecoration: "none" }} dir="ltr">01111136040</a>
          <button onClick={() => scroll("contact")}
            style={{ background: GOLD, color: "white", border: "none", padding: "10px 22px", fontWeight: 900, fontSize: "0.72rem", letterSpacing: "0.1em", cursor: "pointer", fontFamily: "Cairo, sans-serif" }}>
            احجز الآن
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <img src="https://cdn.prod.website-files.com/69b3c58141dd909cc8cc964e/69ca6a60c3cbad5d3711efcc_Updated%20Project%20Image%20(Masterplan)%20(1).jpg"
            alt="Citystars Park St." style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${NAVY} 0%, rgba(13,27,46,0.7) 50%, rgba(13,27,46,0.3) 100%)` }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", pointerEvents: "none" }}>
            <span style={{ fontSize: "min(12rem,20vw)", fontWeight: 900, letterSpacing: "0.2em", color: "rgba(255,255,255,0.03)", whiteSpace: "nowrap" }}>PARK ST.</span>
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 1280, margin: "0 auto", padding: "120px 48px 80px", display: "grid", gridTemplateColumns: "1fr 400px", gap: 60, alignItems: "flex-end" }}>
          <div className="fade-in">
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, flexDirection: "row-reverse", justifyContent: "flex-end" }}>
              <div style={{ width: 32, height: 1, background: GOLD }} />
              <span style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.25em", color: GOLD }}>CITYSTARS PARK ST. — SKY INNOVO DEVELOPMENTS</span>
            </div>
            <h1 style={{ fontSize: "min(5rem,8vw)", fontWeight: 900, color: "white", lineHeight: 1, marginBottom: 12, letterSpacing: "-0.02em" }}>
              Park St.<br /><span style={{ fontWeight: 300, color: "rgba(255,255,255,0.55)" }}>Signature</span>
            </h1>
            <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.15em", marginBottom: 24, textTransform: "uppercase" }}>
              مكاتب إدارية بمعايير ضيافة راقية
            </p>
            <p style={{ fontSize: "0.88rem", lineHeight: 1.9, color: "rgba(255,255,255,0.6)", maxWidth: 480, marginBottom: 36 }}>
              وجهة أعمال متميزة صُممت للشركات الباحثة عن بيئة عمل أكثر حيوية وتكاملاً. داخل مجتمع متعدد الاستخدامات يضم فندق Fairmont، والمنطقة التجارية، والمطاعم والمقاهي الراقية.
            </p>
            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 0, borderTop: `1px solid rgba(184,150,90,0.25)`, paddingTop: 28 }}>
              {[{ v: "185K", l: "ج/م² يبدأ السعر" }, { v: "5%", l: "أدنى مقدم" }, { v: "8 سنوات", l: "أقصى تقسيط" }].map((s, i) => (
                <div key={i} style={{ borderLeft: i < 2 ? "1px solid rgba(255,255,255,0.1)" : "none", paddingLeft: i > 0 ? 24 : 0, marginLeft: i > 0 ? 24 : 0 }}>
                  <div style={{ fontSize: "1.8rem", fontWeight: 900, color: GOLD }}>{s.v}</div>
                  <div style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.3)", marginTop: 4, letterSpacing: "0.1em" }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Form */}
          <div style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(12px)", border: `1px solid rgba(184,150,90,0.25)`, padding: 32 }}>
            <h2 style={{ color: "white", fontSize: "1rem", fontWeight: 900, marginBottom: 4 }}>احجز عرض سعر مجاناً</h2>
            <p style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.35)", marginBottom: 24 }}>سيتواصل معك فريق المبيعات خلال ٢٤ ساعة</p>
            <LeadForm subject="Lead – Park St. Signature" dark />
            <div style={{ display: "flex", gap: 10, marginTop: 16, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              <a href={`${WA}?text=${encodeURIComponent("مرحباً، أنا مهتم بمكاتب Park St. Signature في Citystars Park St.")}`}
                target="_blank" rel="noopener noreferrer"
                style={{ flex: 1, padding: "12px", background: "#25D366", color: "white", fontWeight: 900, fontSize: "0.75rem", textAlign: "center", textDecoration: "none" }}>
                💬 واتساب
              </a>
              <a href={`tel:${PHONE}`}
                style={{ flex: 1, padding: "12px", border: "1px solid rgba(255,255,255,0.15)", color: "white", fontWeight: 900, fontSize: "0.75rem", textAlign: "center", textDecoration: "none" }}>
                📞 اتصل
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: "80px 48px", background: LIGHT }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.25em", color: GOLD, marginBottom: 16, textTransform: "uppercase" }}>عن المشروع</p>
            <h2 style={{ fontSize: "2.8rem", fontWeight: 900, lineHeight: 1.1, marginBottom: 20, color: NAVY }}>
              Citystars<br /><span style={{ fontWeight: 300, color: "#888" }}>Park St.</span>
            </h2>
            <p style={{ fontSize: "0.88rem", lineHeight: 1.9, color: "#666", marginBottom: 28 }}>
              Park St. Signature مكاتب إدارية راقية داخل Citystars Park St. — وجهة متكاملة متعددة الاستخدامات على طريق الدائري في القاهرة الجديدة. يجمع بين المكاتب الإدارية، وفندق Fairmont، والوحدات التجارية، والمطاعم والمقاهي، والخدمات اليومية في موقع استراتيجي واحد على مسافة كيلومتر واحد من الدائري.
            </p>
            {/* Highlights */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: "#ddd" }}>
              {[
                { v: "140,000 م²", l: "مساحة المشروع الكلية" },
                { v: "1 كم", l: "واجهة على الدائري" },
                { v: "540,000 م²", l: "مساحة قابلة للاستخدام" },
                { v: "5,000", l: "موقف سيارات" },
                { v: "36,000 م²", l: "تجزئة ومطاعم" },
                { v: "Fairmont", l: "فندق 5 نجوم" },
              ].map((s, i) => (
                <div key={i} style={{ background: "white", padding: "20px 24px" }}>
                  <div style={{ fontSize: "1.3rem", fontWeight: 900, color: GOLD }}>{s.v}</div>
                  <div style={{ fontSize: "0.7rem", color: "#888", marginTop: 4 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <img src="https://cdn.prod.website-files.com/69b3c58141dd909cc8cc964e/69ca6a60c3cbad5d3711efcc_Updated%20Project%20Image%20(Masterplan)%20(1).jpg"
              alt="Masterplan" className="hover-scale"
              style={{ width: "100%", height: 450, objectFit: "cover", display: "block" }} />
            {/* Location pills */}
            <div style={{ padding: "20px 0 0", display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["شمال تيسين ٢ كم — ٥ دقائق", "Cairo Airport 20 دقيقة", "AUC 25 دقيقة", "Citystars Mall 25 دقيقة", "Park St. Edition 10 دقائق"].map((t, i) => (
                <span key={i} style={{ fontSize: "0.65rem", fontWeight: 600, padding: "5px 12px", border: `1px solid rgba(13,27,46,0.15)`, color: NAVY }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PAYMENT STRIP ── */}
      <section style={{ padding: "48px", background: NAVY }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", textAlign: "center" }}>
          {[{ v: "185,000 ج", l: "السعر يبدأ من للمتر" }, { v: "150 م²", l: "أدنى مساحة" }, { v: "5%", l: "أدنى مقدم" }, { v: "8 سنوات", l: "أقصى تقسيط" }].map((s, i) => (
            <div key={i} style={{ borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.1)" : "none", padding: "8px 24px" }}>
              <div style={{ fontSize: "1.8rem", fontWeight: 900, color: GOLD }}>{s.v}</div>
              <div style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.4)", marginTop: 6, letterSpacing: "0.1em" }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── OFFICES ── */}
      <section id="offices" style={{ padding: "80px 48px", background: "white" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.25em", color: GOLD, marginBottom: 12, textTransform: "uppercase" }}>المكاتب</p>
          <h2 style={{ fontSize: "2.5rem", fontWeight: 900, color: NAVY, marginBottom: 8 }}>اختر مكتبك</h2>
          <p style={{ fontSize: "0.85rem", color: "#888", marginBottom: 48 }}>مكاتب استاندرد • بريستيدج • Presidential — من ١٥٠ م² حتى ١٩٦٠ م²</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 1, background: "#eee", marginBottom: 60 }}>
            {OFFICE_TYPES.map((o, i) => (
              <div key={i} onClick={() => setActiveUnit(i)} style={{
                background: activeUnit === i ? "#f0ebe3" : "white",
                padding: 32, cursor: "pointer", transition: "all 0.2s",
                borderBottom: activeUnit === i ? `3px solid ${GOLD}` : "3px solid transparent"
              }}>
                <div style={{ fontSize: "2rem", marginBottom: 16 }}>{o.icon}</div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 900, color: NAVY, marginBottom: 4 }}>{o.type}</h3>
                <p style={{ fontSize: "0.72rem", color: "#888", marginBottom: 4 }}>{o.floor}</p>
                <p style={{ fontSize: "0.72rem", color: "#888", marginBottom: 20 }}>{o.size}</p>
                <div style={{ borderTop: "1px solid #eee", paddingTop: 16 }}>
                  <p style={{ fontSize: "0.65rem", color: "#999", marginBottom: 4 }}>السعر يبدأ من (للمتر)</p>
                  <p style={{ fontSize: "1.5rem", fontWeight: 900, color: GOLD }}>{o.price}</p>
                  {o.price !== "تواصل للسعر" && <p style={{ fontSize: "0.65rem", color: "#999", marginTop: 2 }}>جنيه مصري / م²</p>}
                </div>
                {activeUnit === i && (
                  <a href={`${WA}?text=${encodeURIComponent(`مرحباً، أنا مهتم بـ ${o.type} في Park St. Signature`)}`}
                    target="_blank" rel="noopener noreferrer"
                    style={{ display: "block", marginTop: 16, padding: "10px", background: GOLD, color: "white", fontWeight: 900, fontSize: "0.75rem", textAlign: "center", textDecoration: "none" }}>
                    استفسر عن هذا المكتب
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Register */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
            <div>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 900, color: NAVY, marginBottom: 12 }}>خطة السداد</h3>
              <p style={{ fontSize: "0.85rem", color: "#666", lineHeight: 1.9, marginBottom: 20 }}>
                أنظمة سداد مرنة تناسب الشركات — مقدم يبدأ من ٥٪ فقط مع تقسيط يصل إلى ٨ سنوات. التسليم خلال ٣.٥ سنوات.
              </p>
              {[{ k: "أدنى مقدم", v: "5% من قيمة الوحدة" }, { k: "أقصى تقسيط", v: "8 سنوات" }, { k: "التسليم", v: "3.5 سنوات من التعاقد" }, { k: "السعر يبدأ من", v: "185,000 جنيه/م²" }, { k: "المساحة من", v: "150 م² حتى 3,000 م²" }].map((d, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #eee" }}>
                  <span style={{ fontWeight: 700, color: NAVY, fontSize: "0.85rem" }}>{d.v}</span>
                  <span style={{ fontSize: "0.72rem", color: "#888" }}>{d.k}</span>
                </div>
              ))}
            </div>
            <LeadForm subject="Office Inquiry – Park St. Signature" />
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" style={{ padding: "80px 48px", background: NAVY }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.25em", color: GOLD, marginBottom: 12, textTransform: "uppercase" }}>المواصفات التقنية</p>
          <h2 style={{ fontSize: "2.5rem", fontWeight: 900, color: "white", marginBottom: 48 }}>Signature Features</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 1, background: "rgba(255,255,255,0.05)", marginBottom: 60 }}>
            {FEATURES.map((f, i) => (
              <div key={i} style={{ padding: 28, background: "rgba(255,255,255,0.02)", borderBottom: "2px solid transparent" }}
                onMouseEnter={e => (e.currentTarget.style.borderBottomColor = GOLD)}
                onMouseLeave={e => (e.currentTarget.style.borderBottomColor = "transparent")}>
                <h3 style={{ fontWeight: 900, color: "white", fontSize: "0.95rem", marginBottom: 6 }}>{f.title}</h3>
                <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)" }}>{f.sub}</p>
              </div>
            ))}
          </div>

          {/* Amenities */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
            <div>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 900, color: "white", marginBottom: 20 }}>Signature Amenities</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {AMENITIES.map((a, i) => (
                  <span key={i} style={{ fontSize: "0.72rem", fontWeight: 600, padding: "6px 14px", border: `1px solid rgba(184,150,90,0.3)`, color: GOLD }}>{a}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 900, color: "white", marginBottom: 20 }}>Integrated Services</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {SERVICES.map((s, i) => (
                  <span key={i} style={{ fontSize: "0.72rem", fontWeight: 600, padding: "6px 14px", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.5)" }}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "65vh" }}>
        <div style={{ padding: "80px 56px", background: NAVY, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.25em", color: GOLD, marginBottom: 20, textTransform: "uppercase" }}>تواصل معنا</p>
          <h2 style={{ fontSize: "2.8rem", fontWeight: 900, color: "white", lineHeight: 1.1, marginBottom: 16 }}>
            احجز جولة<br /><span style={{ color: GOLD }}>في المشروع</span>
          </h2>
          <a href={`tel:${PHONE}`} style={{ fontSize: "1.8rem", fontWeight: 900, color: "white", textDecoration: "none", display: "block", marginBottom: 32 }} dir="ltr"
            onMouseEnter={e => (e.currentTarget.style.color = GOLD)} onMouseLeave={e => (e.currentTarget.style.color = "white")}>
            01111136040
          </a>
          {[{ k: "المشروع", v: "Park St. Signature — Citystars Park St." }, { k: "الموقع", v: "القاهرة الجديدة — طريق الدائري" }, { k: "السعر", v: "185,000 ج/م² — تبدأ من 150 م²" }, { k: "المقدم", v: "5% فقط" }, { k: "التقسيط", v: "حتى 8 سنوات" }].map((d, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <span style={{ fontWeight: 700, color: "white", fontSize: "0.82rem" }}>{d.v}</span>
              <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.35)" }}>{d.k}</span>
            </div>
          ))}
        </div>
        <div style={{ padding: "80px 56px", background: LIGHT, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h3 style={{ fontSize: "1.5rem", fontWeight: 900, color: NAVY, marginBottom: 6 }}>احجز عرض سعر</h3>
          <p style={{ fontSize: "0.82rem", color: "#888", marginBottom: 28 }}>سيتواصل معك فريق المبيعات خلال ٢٤ ساعة</p>
          <LeadForm subject="Contact – Park St. Signature" />
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <a href={`${WA}?text=${encodeURIComponent("مرحباً، أنا مهتم بمكاتب Park St. Signature في Citystars Park St.")}`}
              target="_blank" rel="noopener noreferrer"
              style={{ flex: 1, padding: "12px", background: "#25D366", color: "white", fontWeight: 900, fontSize: "0.75rem", textAlign: "center", textDecoration: "none" }}>
              💬 واتساب
            </a>
            <a href={`tel:${PHONE}`}
              style={{ flex: 1, padding: "12px", border: `1px solid ${NAVY}`, color: NAVY, fontWeight: 900, fontSize: "0.75rem", textAlign: "center", textDecoration: "none" }}>
              📞 اتصل الآن
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ padding: "20px 48px 80px", background: NAVY, display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div>
          <div style={{ fontWeight: 900, letterSpacing: "0.15em", color: GOLD, fontSize: "0.9rem" }}>PARK ST. SIGNATURE</div>
          <div style={{ fontSize: "0.55rem", color: "rgba(255,255,255,0.3)", marginTop: 2, letterSpacing: "0.15em" }}>CITYSTARS PARK ST. — SKY INNOVO</div>
        </div>
        <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.2)" }}>© ٢٠٢٦ Sky Innovo Developments | Grandeur Spaces – وكيل معتمد</span>
      </footer>

      {/* ── FLOATS ── */}
      <div style={{ position: "fixed", bottom: 24, left: 24, zIndex: 50, display: "flex", flexDirection: "column", gap: 12 }}>
        <a href={`tel:${PHONE}`}
          style={{ width: 48, height: 48, borderRadius: "50%", background: GOLD, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.25)", textDecoration: "none", transition: "transform 0.2s" }}
          onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.1)")} onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}>
          <svg viewBox="0 0 24 24" style={{ width: 20, height: 20, fill: "white" }}><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" /></svg>
        </a>
        <a href={`${WA}?text=${encodeURIComponent("مرحباً، أنا مهتم بمكاتب Park St. Signature")}`} target="_blank" rel="noopener noreferrer"
          style={{ width: 48, height: 48, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.25)", textDecoration: "none", transition: "transform 0.2s" }}
          onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.1)")} onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}>
          <svg viewBox="0 0 24 24" style={{ width: 20, height: 20, fill: "white" }}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
        </a>
      </div>

      {/* ── MOBILE BAR ── */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 40, display: "grid", gridTemplateColumns: "1fr 1fr" }}>
        <a href={`tel:${PHONE}`} style={{ padding: "16px", background: GOLD, color: "white", fontWeight: 900, fontSize: "0.78rem", textAlign: "center", textDecoration: "none" }}>📞 اتصل الآن</a>
        <a href={`${WA}?text=${encodeURIComponent("مرحباً، أنا مهتم بمكاتب Park St. Signature")}`} target="_blank" rel="noopener noreferrer"
          style={{ padding: "16px", background: "#25D366", color: "white", fontWeight: 900, fontSize: "0.78rem", textAlign: "center", textDecoration: "none" }}>
          💬 واتساب
        </a>
      </div>
    </>
  )
}
