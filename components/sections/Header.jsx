export default function Header() {
  return (
    <header
      style={{
        position: "sticky",
        top: "0",
        zIndex: "40",
        background: "rgba(255, 255, 255, 0.97)",
        borderBottom: "1px solid #E8E0CF",
        boxShadow: "0 6px 20px rgba(16, 48, 42, 0.06)",
      }}
    >
      <div
        className="wrap"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px 28px",
          paddingTop: "14px",
          paddingBottom: "14px",
        }}
      >
        <a
          href="#top"
          aria-label="DFPL Group home"
          style={{ display: "block" }}
        >
          <img
            src="/assets/logo-dfpl.png"
            alt="DFPL Group"
            style={{ height: "54px", width: "auto", display: "block" }}
          />
        </a>
        <nav
          className="nav"
          aria-label="Main"
          style={{ display: "flex", flexWrap: "wrap", gap: "6px 22px" }}
        >
          <a href="#estate" style={{ fontSize: "0.86em", fontWeight: "500" }}>
            The Estate
          </a>
          <a href="#day" style={{ fontSize: "0.86em", fontWeight: "500" }}>
            A Day Here
          </a>
          <a
            href="#residences"
            style={{ fontSize: "0.86em", fontWeight: "500" }}
          >
            Residences
          </a>
          <a href="#care" style={{ fontSize: "0.86em", fontWeight: "500" }}>
            Wellness &amp; Care
          </a>
          <a href="#club" style={{ fontSize: "0.86em", fontWeight: "500" }}>
            The Club
          </a>
          <a href="#gallery" style={{ fontSize: "0.86em", fontWeight: "500" }}>
            Gallery
          </a>
          <a href="#location" style={{ fontSize: "0.86em", fontWeight: "500" }}>
            Location
          </a>
          <a
            href="#questions"
            style={{ fontSize: "0.86em", fontWeight: "500" }}
          >
            Questions
          </a>
        </nav>
        <a
          className="btn-gold"
          href="#visit"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            minHeight: "52px",
            padding: "0 26px",
            background: "#BB9A58",
            color: "#231F20",
            fontSize: "0.95em",
            fontWeight: "700",
            textDecoration: "none",
            borderRadius: "999px",
          }}
        >
          Plan a Private Visit
        </a>
      </div>
    </header>
  );
}
