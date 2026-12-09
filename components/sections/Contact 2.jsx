export default function Contact() {
  return (
    <section
      id="contact"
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
            Enquire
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
            Tell Us What You’d Like to Know.
          </h2>
          <p
            style={{
              margin: "18px 0 0",
              maxWidth: "38em",
              fontSize: "1em",
              color: "#3C4A45",
            }}
          >
            From residences and amenities to floor plans and visiting details,
            our team is here to help you explore SVAVASS.
          </p>
        </div>
        <div style={{ gridColumn: "7 / span 6" }}>
          <form
            aria-label="Enquire about SVAVASS"
            style={{
              background: "#FFFFFF",
              borderRadius: "24px 24px 0 0",
              boxShadow: "0 18px 40px rgba(16, 48, 42, 0.1)",
              padding: "clamp(24px, 3vw, 40px)",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
              gap: "18px 20px",
            }}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <label
                htmlFor="c-name"
                style={{ fontSize: "0.86em", fontWeight: "700" }}
              >
                Full Name
                <span aria-hidden="true" style={{ color: "#7A6232" }}>
                  {" "}
                  *
                </span>
              </label>
              <input
                id="c-name"
                type="text"
                autoComplete="name"
                required
                aria-required="true"
                style={{
                  height: "56px",
                  padding: "0 16px",
                  font: "inherit",
                  color: "#194339",
                  background: "#FFFFFF",
                  border: "2px solid #8F8A80",
                  borderRadius: "4px",
                }}
              />
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <label
                htmlFor="c-mobile"
                style={{ fontSize: "0.86em", fontWeight: "700" }}
              >
                Mobile Number
                <span aria-hidden="true" style={{ color: "#7A6232" }}>
                  {" "}
                  *
                </span>
              </label>
              <input
                id="c-mobile"
                type="tel"
                autoComplete="tel"
                required
                aria-required="true"
                style={{
                  height: "56px",
                  padding: "0 16px",
                  font: "inherit",
                  color: "#194339",
                  background: "#FFFFFF",
                  border: "2px solid #8F8A80",
                  borderRadius: "4px",
                }}
              />
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "6px" }}
              >
                <label
                  htmlFor="c-email"
                  style={{ fontSize: "0.86em", fontWeight: "700" }}
                >
                  Email Address
                </label>
                <input
                  id="c-email"
                  type="email"
                  autoComplete="email"
                  style={{
                    height: "56px",
                    padding: "0 16px",
                    font: "inherit",
                    color: "#194339",
                    background: "#FFFFFF",
                    border: "2px solid #8F8A80",
                    borderRadius: "4px",
                  }}
                />
              </div>
            </div>
            <fieldset
              style={{
                gridColumn: "1 / -1",
                margin: "0",
                padding: "0",
                border: "0",
                minWidth: "0",
              }}
            >
              <legend
                style={{
                  padding: "0",
                  marginBottom: "4px",
                  fontSize: "0.86em",
                  fontWeight: "700",
                }}
              >
                Interested In
              </legend>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0 22px" }}>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    minHeight: "44px",
                    fontSize: "0.92em",
                  }}
                >
                  <input
                    type="radio"
                    name="c-interest"
                    value="1 bhk"
                    style={{
                      width: "22px",
                      height: "22px",
                      margin: "0",
                      accentColor: "#194339",
                    }}
                  />
                  1 BHK
                </label>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    minHeight: "44px",
                    fontSize: "0.92em",
                  }}
                >
                  <input
                    type="radio"
                    name="c-interest"
                    value="2 bhk"
                    style={{
                      width: "22px",
                      height: "22px",
                      margin: "0",
                      accentColor: "#194339",
                    }}
                  />
                  2 BHK
                </label>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    minHeight: "44px",
                    fontSize: "0.92em",
                  }}
                >
                  <input
                    type="radio"
                    name="c-interest"
                    value="3 bhk"
                    style={{
                      width: "22px",
                      height: "22px",
                      margin: "0",
                      accentColor: "#194339",
                    }}
                  />
                  3 BHK
                </label>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    minHeight: "44px",
                    fontSize: "0.92em",
                  }}
                >
                  <input
                    type="radio"
                    name="c-interest"
                    value="exploring options"
                    style={{
                      width: "22px",
                      height: "22px",
                      margin: "0",
                      accentColor: "#194339",
                    }}
                  />
                  Exploring Options
                </label>
              </div>
            </fieldset>
            <fieldset
              style={{
                gridColumn: "1 / -1",
                margin: "0",
                padding: "0",
                border: "0",
                minWidth: "0",
              }}
            >
              <legend
                style={{
                  padding: "0",
                  marginBottom: "4px",
                  fontSize: "0.86em",
                  fontWeight: "700",
                }}
              >
                Enquiring For
              </legend>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0 22px" }}>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    minHeight: "44px",
                    fontSize: "0.92em",
                  }}
                >
                  <input
                    type="radio"
                    name="c-for"
                    value="myself"
                    style={{
                      width: "22px",
                      height: "22px",
                      margin: "0",
                      accentColor: "#194339",
                    }}
                  />
                  Myself
                </label>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    minHeight: "44px",
                    fontSize: "0.92em",
                  }}
                >
                  <input
                    type="radio"
                    name="c-for"
                    value="family"
                    style={{
                      width: "22px",
                      height: "22px",
                      margin: "0",
                      accentColor: "#194339",
                    }}
                  />
                  Family
                </label>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    minHeight: "44px",
                    fontSize: "0.92em",
                  }}
                >
                  <input
                    type="radio"
                    name="c-for"
                    value="other"
                    style={{
                      width: "22px",
                      height: "22px",
                      margin: "0",
                      accentColor: "#194339",
                    }}
                  />
                  Other
                </label>
              </div>
            </fieldset>
            <div
              style={{
                gridColumn: "1 / -1",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              <label
                htmlFor="c-msg"
                style={{ fontSize: "0.86em", fontWeight: "700" }}
              >
                Message (optional)
              </label>
              <textarea
                id="c-msg"
                rows="4"
                style={{
                  padding: "14px 16px",
                  font: "inherit",
                  color: "#194339",
                  background: "#FFFFFF",
                  border: "2px solid #8F8A80",
                  borderRadius: "4px",
                  resize: "vertical",
                }}
              ></textarea>
            </div>
            <div
              style={{
                gridColumn: "1 / -1",
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
              }}
            >
              <button
                className="btn-gold"
                type="submit"
                style={{
                  flex: "1 1 220px",
                  minHeight: "58px",
                  padding: "0 28px",
                  background: "#BB9A58",
                  color: "#231F20",
                  font: "inherit",
                  fontWeight: "700",
                  border: "0",
                  borderRadius: "999px",
                  cursor: "pointer",
                }}
              >
                Request a Call Back
              </button>
              <button
                className="btn-line"
                type="button"
                style={{
                  flex: "1 1 220px",
                  minHeight: "58px",
                  padding: "0 28px",
                  background: "transparent",
                  color: "#194339",
                  font: "inherit",
                  fontWeight: "700",
                  border: "2px solid #194339",
                  borderRadius: "999px",
                  cursor: "pointer",
                }}
              >
                Plan a Private Visit
              </button>
            </div>
            <p
              style={{
                gridColumn: "1 / -1",
                margin: "0",
                fontSize: "0.8em",
                color: "#56625E",
              }}
            >
              We will use the details you share to respond to your SVAVASS
              enquiry. Please refer to our <a href="#privacy">Privacy Policy</a>
              .
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
