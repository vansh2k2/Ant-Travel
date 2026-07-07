import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Linkedin, Youtube } from "lucide-react";
import banner2 from "../../assets/banner/banner5.png";

const Footer = () => {
  return (
    <footer
      style={{
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Inter', sans-serif",
        color: "#fff",
        marginTop: "4rem",
      }}
    >
      {/* Background Image with Parallax Effect */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${banner2})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          zIndex: 0,
        }}
      />
      {/* Dark Overlay for readability */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(10, 15, 25, 0.65)",
          zIndex: 1,
        }}
      />

      {/* Subtle top border accent */}
      <div style={{
        position: "relative",
        zIndex: 2,
        height: 2,
        background: "linear-gradient(90deg, transparent, oklch(0.53 0.12 125 / 0.4), oklch(0.53 0.12 125), oklch(0.53 0.12 125 / 0.4), transparent)",
      }} />

      {/* Faint geometric bg pattern */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
          backgroundImage: `radial-gradient(circle at 80% 20%, oklch(0.53 0.12 125 / 0.05) 0%, transparent 50%),
            radial-gradient(circle at 10% 80%, oklch(0.53 0.12 125 / 0.03) 0%, transparent 40%)`,
        }}
      />
      {/* Fine dot grid */}
      <div aria-hidden="true" style={{
        position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }} />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl" style={{ position: "relative", zIndex: 5 }}>

        {/* ── MAIN GRID ── */}
        <div 
          className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6"
          style={{
            padding: "64px 0 36px",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-4 lg:col-span-3">
            {/* Logo */}
            <div style={{ marginBottom: 20 }}>
              <Link to="/">
                <img
                  src="/logo.png"
                  alt="ANT Tourist"
                  style={{
                    height: 52,
                    width: "auto",
                    background: "#fff",
                    padding: "6px 12px",
                    borderRadius: 12,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                />
              </Link>
            </div>

            <p style={{
              fontSize: 13,
              color: "rgba(255,255,255,0.8)",
              lineHeight: 1.75,
              marginBottom: 24,
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
            }}>
              ANT Travels delivers reliable bus, car, and traveller rental services for local, outstation, corporate, wedding, and tour bookings. Safe rides, trained drivers, and transparent pricing for every journey.
            </p>

            {/* Social icons */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
              {[
                { Icon: Facebook,  link: "#" },
                { Icon: Instagram, link: "#" },
                { Icon: Twitter,   link: "#" },
                { Icon: Linkedin,  link: "#" },
                { Icon: Youtube,   link: "#" },
              ].map(({ Icon, link }, i) => (
                <a
                  key={i}
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    width: 34, height: 34, borderRadius: "50%",
                    background: "oklch(0.53 0.12 125)",
                    border: "1px solid oklch(0.53 0.12 125)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#fff", transition: "all 0.3s ease",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = "oklch(0.45 0.12 125)";
                    e.currentTarget.style.borderColor = "oklch(0.45 0.12 125)";
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = "oklch(0.53 0.12 125)";
                    e.currentTarget.style.borderColor = "oklch(0.53 0.12 125)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns Container */}
          <div className="col-span-1 md:col-span-8 lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 lg:gap-8 mt-8 md:mt-0">
            <FooterCol
              title="Company"
              items={[
                "About Us",
                "Blog",
                "Online Payment",
                "FeedBack",
                "Disclaimer",
                "Travel Tips",
                "Site Map",
              ]}
            />
            <FooterCol
              title="Our Services"
              items={[
                "Rent Bus",
                "Rent Car",
                "Rent Traveller / Mini Van",
                "Book Bus Ticket",
                "Popular Destination",
                "Send Enquiry",
              ]}
            />
            <FooterCol
              title="Book a Car"
              items={[
                "Swift Dzire Car Hire",
                "Hyundai Aura Car Hire",
                "Innova Crysta Car Hire",
                "Honda City Car Hire",
                "Toyota Fortuner Car Hire",
                "Ertica Car Hire",
              ]}
            />
            <FooterCol
              title="Coach Hire"
              items={[
                "Mini Bus Hire",
                "Bus Hire for Local City Tour",
                "Bus Hire for Airport Transfer",
                "Bus Hire for Outstation",
                "Bus Hire for Wedding",
                "Bus Hire for Chardham Yatra",
                "Bus Hire for Corporate Event",
              ]}
            />
          </div>
        </div>

        {/* ── BOTTOM BAR ── */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          padding: "20px 0 16px",
        }}>
          <div>
            <p style={{
              fontSize: 11, color: "rgba(255,255,255,0.9)",
              fontWeight: 600, textTransform: "uppercase",
              letterSpacing: "0.1em", marginBottom: 4,
            }}>
              © {new Date().getFullYear()} ANT TRAVEL PRIVATE LTD.
            </p>
            <p style={{
              fontSize: 10, color: "rgba(255,255,255,0.5)",
              lineHeight: 1.5,
            }}>
              ALL RIGHTS RESERVED.
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", alignItems: "center" }}>
            {[
              { text: "Privacy Policy", link: "/privacy" },
              { text: "Terms & Conditions", link: "/terms" },
              { text: "Refund Policy & Cancellation", link: "/refund" },
            ].map((item, i, arr) => (
              <React.Fragment key={item.text}>
                <Link
                  to={item.link}
                  style={{
                    fontSize: 11, color: "rgba(255,255,255,0.7)",
                    textDecoration: "none",
                    letterSpacing: "0.05em",
                    transition: "color 0.2s",
                    textTransform: "uppercase"
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = "oklch(0.53 0.12 125)"}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.7)"}
                >
                  {item.text}
                </Link>
                {i < arr.length - 1 && (
                  <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 10 }}>|</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
};

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div style={{
        fontSize: 13,
        fontWeight: 800,
        color: "#ffffff",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        marginBottom: 20,
        borderBottom: "2px solid #ffffff",
        paddingBottom: 6,
        display: "inline-block",
      }}>
        {title}
      </div>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {items.map((item) => (
          <li key={item}>
            <Link
              to="#"
              style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.75)",
                textDecoration: "none",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.paddingLeft = "4px";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = "rgba(255,255,255,0.75)";
                e.currentTarget.style.paddingLeft = "0px";
              }}
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Footer;
