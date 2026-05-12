export default function ThankYou() {
  return (
    <main dir="rtl" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem", fontFamily: "Cairo, sans-serif", background: "#F7F5F2" }}>
      <div style={{ textAlign: "center", maxWidth: 400 }}>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
        <h1 style={{ fontSize: "1.8rem", fontWeight: 900, marginBottom: "0.5rem", color: "#0D1B2E" }}>تم الإرسال!</h1>
        <p style={{ color: "#666", marginBottom: "2rem", fontSize: "0.9rem" }}>سيتواصل معك فريق المبيعات خلال ٢٤ ساعة</p>
        <div style={{ border: "1px solid #ddd", padding: "20px", marginBottom: "20px", textAlign: "right" }}>
          <a href="tel:+201111136040" style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #eee", textDecoration: "none", color: "#0D1B2E" }}>
            <span style={{ fontWeight: 700 }} dir="ltr">01111136040</span>
            <span style={{ fontSize: "0.75rem", color: "#888" }}>اتصال مباشر</span>
          </a>
          <a href="https://wa.me/201111136040" target="_blank" rel="noopener noreferrer" style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", textDecoration: "none" }}>
            <span style={{ fontWeight: 700, color: "#25D366" }}>واتساب</span>
            <span style={{ fontSize: "0.75rem", color: "#888" }}>رد فوري</span>
          </a>
        </div>
        <a href="/" style={{ display: "inline-block", background: "#B8965A", color: "white", padding: "12px 32px", fontWeight: 900, fontSize: "0.85rem", textDecoration: "none", letterSpacing: "0.1em" }}>
          العودة للرئيسية
        </a>
      </div>
    </main>
  )
}
