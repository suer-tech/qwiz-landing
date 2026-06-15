import "../styles/fonts.css";
import { Shield, Lock, ChevronRight, Scale } from "lucide-react";
import { QuizCard } from "./components/QuizCard";

const mobileStyles = `
  .header-badges { 
    display: flex; 
    align-items: center;
    gap: 0.75rem; 
  }
  .badge-item {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.35rem 0.75rem;
    border-radius: 999px;
  }
  .badge-item-blue { border: 1px solid #BFDBFE; background-color: #EFF6FF; }
  .badge-item-green { border: 1px solid #D1FAE5; background-color: #ECFDF5; }
  .badge-text { font-family: Inter, sans-serif; font-weight: 500; font-size: 0.72rem; white-space: nowrap; }
  .badge-text-blue { color: #1E3A8A; }
  .badge-text-green { color: #059669; }

  @media (max-width: 600px) {
    .header-container { padding: 0 1rem !important; }
    .header-badges { 
      flex-direction: column;
      align-items: flex-end;
      gap: 0.3rem;
    }
    .badge-item { padding: 0.2rem 0.5rem; gap: 0.25rem; }
    .badge-text { font-size: 0.6rem; }
    /* Make SVG slightly smaller on mobile */
    .badge-item svg { width: 10px; height: 10px; }
    
    .hero-main {
      padding: 2rem 1rem 3rem !important;
    }
  }
`;

export default function App() {
  return (
    <div
      style={{
        fontFamily: "Inter, sans-serif",
        backgroundColor: "#F9FAFB",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* MARKER-MAKE-KIT-INVOKED */}
      <style>{mobileStyles}</style>
      {/* ─── HEADER ─── */}
      <header
        style={{
          backgroundColor: "#ffffff",
          borderBottom: "1px solid rgba(0,0,0,0.07)",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          className="header-container"
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "0 1.5rem",
            height: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
            <div
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "8px",
                backgroundColor: "#1E3A8A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Scale size={18} color="#ffffff" />
            </div>
            <div>
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  color: "#1E3A8A",
                  letterSpacing: "-0.01em",
                }}
              >
                ЮрЗащита
              </span>
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 400,
                  fontSize: "0.72rem",
                  color: "#6B7280",
                  display: "block",
                  lineHeight: 1,
                  marginTop: "1px",
                }}
              >
                Правовой центр
              </span>
            </div>
          </div>

          {/* Trust badges */}
          <div className="header-badges">
            <div className="badge-item badge-item-blue">
              <Shield size={12} color="#1E3A8A" />
              <span className="badge-text badge-text-blue">
                ФЗ №127
              </span>
            </div>
            <div className="badge-item badge-item-green">
              <Lock size={12} color="#059669" />
              <span className="badge-text badge-text-green">
                100% анонимно
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ─── HERO ─── */}
      <main className="hero-main" style={{ flex: 1, padding: "4rem 1.5rem 5rem" }}>
        <div
          style={{
            maxWidth: "720px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "2.25rem",
          }}
        >
          {/* Label pill */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.4rem 1rem",
              borderRadius: "999px",
              backgroundColor: "#EFF6FF",
              border: "1px solid #BFDBFE",
            }}
          >
            <div
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                backgroundColor: "#10B981",
              }}
            />
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 500,
                fontSize: "0.8rem",
                color: "#1E3A8A",
              }}
            >
              Федеральная программа по списанию долгов · 2026
            </span>
          </div>

          {/* Headline */}
          <div style={{ textAlign: "center" }}>
            <h1
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 800,
                fontSize: "clamp(1.85rem, 4.5vw, 2.75rem)",
                lineHeight: 1.2,
                color: "#111827",
                letterSpacing: "-0.025em",
                marginBottom: "1.1rem",
              }}
            >
              Узнайте, можете ли вы{" "}
              <span style={{ color: "#1E3A8A" }}>законно списать долги</span>{" "}
              в 2026 году
            </h1>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 400,
                fontSize: "1.05rem",
                color: "#6B7280",
                lineHeight: 1.7,
                maxWidth: "560px",
                margin: "0 auto",
              }}
            >
              Пройдите анонимный тест за 1 минуту — проверьте право на списание по федеральной программе и получите{" "}
              <strong style={{ fontWeight: 600, color: "#374151" }}>
                бесплатное руководство по защите от коллекторов
              </strong>
              .
            </p>
          </div>

          {/* Trust stats — 3 columns with dividers, always in one row */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr auto 1fr",
              alignItems: "center",
              width: "100%",
              maxWidth: "480px",
              backgroundColor: "#ffffff",
              borderRadius: "1rem",
              border: "1px solid #E5E7EB",
              padding: "0.875rem 0",
              boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
            }}
          >
            {[
              { value: "14 800+", label: "Дел закрыто" },
              { value: "98%", label: "Успешных списаний" },
              { value: "Бесплатно", label: "Консультация" },
            ].flatMap((stat, i, arr) => {
              const el = (
                <div
                  key={stat.label}
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", padding: "0 0.5rem" }}
                >
                  <span
                    style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "1rem", color: "#1E3A8A", whiteSpace: "nowrap" }}
                  >
                    {stat.value}
                  </span>
                  <span
                    style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: "0.72rem", color: "#9CA3AF", whiteSpace: "nowrap" }}
                  >
                    {stat.label}
                  </span>
                </div>
              );
              if (i < arr.length - 1) {
                return [el, <div key={`div-${i}`} style={{ width: "1px", height: "32px", backgroundColor: "#E5E7EB" }} />];
              }
              return [el];
            })}
          </div>

          {/* Quiz Card */}
          <div style={{ width: "100%" }}>
            <QuizCard />
          </div>

          {/* Below-quiz assurance row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.75rem",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {[
              { icon: <Shield size={13} />, text: "Данные защищены" },
              { icon: <Lock size={13} />, text: "Без регистрации" },
              { icon: <ChevronRight size={13} />, text: "Результат мгновенно" },
            ].map((item) => (
              <div
                key={item.text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  color: "#9CA3AF",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.8rem",
                }}
              >
                {item.icon}
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* ─── FOOTER ─── */}
      <footer
        style={{
          borderTop: "1px solid rgba(0,0,0,0.07)",
          backgroundColor: "#ffffff",
          padding: "1.25rem 1.5rem",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "0.75rem",
          }}
        >
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.75rem",
              color: "#9CA3AF",
            }}
          >
            © 2026 ЮрЗащита. Все права защищены.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
            {/* using <a> instead of a kit nav link: there is no kit installed in this project */}
            <a
              href="#"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.75rem",
                color: "#6B7280",
                textDecoration: "none",
                transition: "color 0.15s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#1E3A8A")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#6B7280")}
            >
              Политика конфиденциальности
            </a>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.35rem",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.75rem",
                color: "#6B7280",
              }}
            >
              <Lock size={12} color="#10B981" />
              Шифрование данных SSL
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
