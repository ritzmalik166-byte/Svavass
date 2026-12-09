export default function Pricing() {
  return (
    <section
      id="pricing"
      className="pattern-cream"
      style={{ background: "#FFFFFF", padding: "clamp(72px, 8vw, 120px) 0" }}
    >
      <div className="wrap g" style={{ alignItems: "start" }}>
        <div style={{ gridColumn: "1 / span 5" }}>
          <p
            style={{
              margin: "0",
              fontSize: "0.72em",
              fontWeight: "700",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#7A6232",
            }}
          >
            Residence details
          </p>
          <h2
            className="reveal"
            style={{
              margin: "18px 0 0",
              fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
              fontWeight: "400",
              fontSize: "clamp(2em, 3.2vw, 3em)",
              lineHeight: "1.1",
            }}
          >
            Pricing &amp; Payment Plan
          </h2>
          <p
            style={{
              margin: "18px 0 0",
              maxWidth: "38em",
              fontSize: "1em",
              color: "#3C4A45",
            }}
          >
            Explore the one-, two- and three-bedroom options. Our team can help
            with approved floor plans, current inventory and the applicable cost
            sheet once released.
          </p>
          <div style={{ marginTop: "28px" }}>
            <a
              className="btn-gold"
              href="#contact"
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
              Request Floor Plans &amp; Pricing
            </a>
          </div>
        </div>
        <div style={{ gridColumn: "7 / span 6" }}>
          <div
            style={{
              overflowX: "auto",
              background: "#FFFFFF",
              borderRadius: "24px 24px 0 0",
              boxShadow: "0 18px 40px rgba(16, 48, 42, 0.1)",
            }}
          >
            <table
              style={{
                width: "100%",
                minWidth: "520px",
                borderCollapse: "collapse",
              }}
            >
              <caption className="sr-only">
                Planned residence configurations
              </caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    style={{
                      padding: "16px 20px",
                      textAlign: "left",
                      fontSize: "0.72em",
                      fontWeight: "700",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#7A6232",
                      borderBottom: "2px solid #194339",
                    }}
                  >
                    Configuration
                  </th>
                  <th
                    scope="col"
                    style={{
                      padding: "16px 20px",
                      textAlign: "left",
                      fontSize: "0.72em",
                      fontWeight: "700",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#7A6232",
                      borderBottom: "2px solid #194339",
                    }}
                  >
                    Planned homes
                  </th>
                  <th
                    scope="col"
                    style={{
                      padding: "16px 20px",
                      textAlign: "left",
                      fontSize: "0.72em",
                      fontWeight: "700",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#7A6232",
                      borderBottom: "2px solid #194339",
                    }}
                  >
                    Unit area
                  </th>
                  <th
                    scope="col"
                    style={{
                      padding: "16px 20px",
                      textAlign: "left",
                      fontSize: "0.72em",
                      fontWeight: "700",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#7A6232",
                      borderBottom: "2px solid #194339",
                    }}
                  >
                    Price
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th
                    scope="row"
                    style={{
                      padding: "18px 20px",
                      borderBottom: "1px solid #E8E0CF",
                      fontSize: "0.95em",
                      textAlign: "left",
                      fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                      fontWeight: "400",
                      fontSize: "1.25em",
                    }}
                  >
                    1 BHK
                  </th>
                  <td
                    style={{
                      padding: "18px 20px",
                      borderBottom: "1px solid #E8E0CF",
                      fontSize: "0.95em",
                    }}
                  >
                    40 planned homes
                  </td>
                  <td
                    style={{
                      padding: "18px 20px",
                      borderBottom: "1px solid #E8E0CF",
                      fontSize: "0.95em",
                    }}
                  >
                    [TBC]
                  </td>
                  <td
                    style={{
                      padding: "18px 20px",
                      borderBottom: "1px solid #E8E0CF",
                      fontSize: "0.95em",
                      fontWeight: "700",
                    }}
                  >
                    On request
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    style={{
                      padding: "18px 20px",
                      borderBottom: "1px solid #E8E0CF",
                      fontSize: "0.95em",
                      textAlign: "left",
                      fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                      fontWeight: "400",
                      fontSize: "1.25em",
                    }}
                  >
                    2 BHK
                  </th>
                  <td
                    style={{
                      padding: "18px 20px",
                      borderBottom: "1px solid #E8E0CF",
                      fontSize: "0.95em",
                    }}
                  >
                    40 planned homes
                  </td>
                  <td
                    style={{
                      padding: "18px 20px",
                      borderBottom: "1px solid #E8E0CF",
                      fontSize: "0.95em",
                    }}
                  >
                    [TBC]
                  </td>
                  <td
                    style={{
                      padding: "18px 20px",
                      borderBottom: "1px solid #E8E0CF",
                      fontSize: "0.95em",
                      fontWeight: "700",
                    }}
                  >
                    On request
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    style={{
                      padding: "18px 20px",
                      borderBottom: "1px solid #E8E0CF",
                      fontSize: "0.95em",
                      textAlign: "left",
                      fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                      fontWeight: "400",
                      fontSize: "1.25em",
                    }}
                  >
                    3 BHK
                  </th>
                  <td
                    style={{
                      padding: "18px 20px",
                      borderBottom: "1px solid #E8E0CF",
                      fontSize: "0.95em",
                    }}
                  >
                    20 planned homes
                  </td>
                  <td
                    style={{
                      padding: "18px 20px",
                      borderBottom: "1px solid #E8E0CF",
                      fontSize: "0.95em",
                    }}
                  >
                    [TBC]
                  </td>
                  <td
                    style={{
                      padding: "18px 20px",
                      borderBottom: "1px solid #E8E0CF",
                      fontSize: "0.95em",
                      fontWeight: "700",
                    }}
                  >
                    On request
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div
            style={{
              marginTop: "16px",
              padding: "18px 20px",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "6px 20px",
              border: "1px dashed #D5C7A8",
              borderRadius: "14px",
            }}
          >
            <span
              style={{
                fontSize: "0.72em",
                fontWeight: "700",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#7A6232",
              }}
            >
              Payment plan
            </span>
            <span style={{ fontWeight: "700" }}>[To be confirmed]</span>
          </div>
        </div>
      </div>
    </section>
  );
}
