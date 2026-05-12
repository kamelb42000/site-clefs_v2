"use client";

import Image from "next/image";
import { Mail, Phone } from "lucide-react";

const navLinks = [
  { label: "À propos", href: "#about" },
  { label: "Nos missions", href: "#missions" },
  { label: "Pourquoi CLEFS", href: "#why" },
  { label: "Impact écologique", href: "#impact" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Débarras d'encombrants",
  "Aide au déménagement",
  "Nettoyage intensif",
  "Travaux du quotidien",
];

export default function Footer() {
  return (
    <footer style={{ padding: "64px 24px 40px", backgroundColor: "#111812" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "40px",
            marginBottom: "48px",
          }}
        >
          {/* Brand */}
          <div style={{ gridColumn: "span 2" }} className="col-span-1 lg:col-span-2">
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  overflow: "hidden",
                  flexShrink: 0,
                  backgroundColor: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "3px",
                }}
              >
                <Image
                  src="/images/logo.jpg"
                  alt="CLEFS"
                  width={44}
                  height={44}
                  style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center" }}
                />
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontWeight: 700,
                    fontSize: "16px",
                    color: "#FFFFFF",
                    lineHeight: 1.2,
                  }}
                >
                  CLEFS
                </p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "11px",
                    color: "rgba(255,255,255,0.35)",
                    lineHeight: 1.3,
                  }}
                >
                  Conciergerie Locale d&apos;Entraide
                  <br />
                  et de Facilitation Solidaire
                </p>
              </div>
            </div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.75,
                maxWidth: "300px",
              }}
            >
              Une association au service du quotidien, de la solidarité locale et de l&apos;économie circulaire.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 600,
                fontSize: "14px",
                color: "#FFFFFF",
                marginBottom: "16px",
                letterSpacing: "0.02em",
              }}
            >
              Navigation
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "14px",
                      color: "rgba(255,255,255,0.48)",
                      textDecoration: "none",
                      transition: "color 0.2s",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.9)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.48)")}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 600,
                fontSize: "14px",
                color: "#FFFFFF",
                marginBottom: "16px",
                letterSpacing: "0.02em",
              }}
            >
              Nos services
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
              {services.map((s) => (
                <li
                  key={s}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "14px",
                    color: "rgba(255,255,255,0.48)",
                  }}
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 600,
                fontSize: "14px",
                color: "#FFFFFF",
                marginBottom: "16px",
                letterSpacing: "0.02em",
              }}
            >
              Contact
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <a
                href="mailto:contact@association-laclefs.fr"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.48)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                  cursor: "pointer",
                  wordBreak: "break-all",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#A8C5A0")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.48)")}
              >
                <Mail size={14} style={{ flexShrink: 0 }} />
                contact@association-laclefs.fr
              </a>
              <a
                href="tel:+33679149340"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.48)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#A8C5A0")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.48)")}
              >
                <Phone size={14} />
                06 79 14 93 40
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", backgroundColor: "rgba(255,255,255,0.07)", marginBottom: "24px" }} />

        {/* Bottom */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "8px",
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              color: "rgba(255,255,255,0.28)",
            }}
          >
            © 2025 Association CLEFS. Tous droits réservés.
          </p>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "12px",
              color: "rgba(255,255,255,0.2)",
            }}
          >
            Économie circulaire · Solidarité locale · Développement durable
          </p>
        </div>
      </div>
    </footer>
  );
}
