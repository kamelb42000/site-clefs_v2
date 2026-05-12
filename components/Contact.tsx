"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";
import emailjs from "@emailjs/browser";

const EMAILJS_PUBLIC_KEY  = "P_RueLmv5dz3UGmLR";
const EMAILJS_SERVICE_ID  = "service_1qiexnc";
const EMAILJS_TEMPLATE_ID = "template_5p78rur";

const contactInfo = [
  {
    Icon: Mail,
    label: "Email",
    value: "contact@association-laclefs.fr",
    href: "mailto:contact@association-laclefs.fr",
  },
  {
    Icon: Phone,
    label: "Téléphone",
    value: "06 79 14 93 40",
    href: "tel:+33679149340",
  },
  {
    Icon: MapPin,
    label: "Zone d'intervention",
    value: "Proximité locale",
    href: null,
  },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px 0px" });

  const [form, setForm] = useState({ name: "", email: "", telephone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          nom:       form.name,
          email:     form.email,
          telephone: form.telephone,
          sujet:     form.subject,
          message:   form.message,
        },
        EMAILJS_PUBLIC_KEY
      );
      setSent(true);
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer ou nous appeler directement.");
    } finally {
      setSending(false);
    }
  };

  const inputBase: React.CSSProperties = {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "12px",
    border: "1px solid #EDE8E0",
    backgroundColor: "#FAF8F4",
    color: "#1C1C1A",
    fontFamily: "'Inter', sans-serif",
    fontSize: "15px",
    outline: "none",
    transition: "all 0.2s",
  };

  const focusStyle = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = "#6B8F71";
    e.target.style.boxShadow = "0 0 0 3px rgba(107,143,113,0.14)";
    e.target.style.backgroundColor = "#FFFFFF";
  };

  const blurStyle = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = "#EDE8E0";
    e.target.style.boxShadow = "none";
    e.target.style.backgroundColor = "#FAF8F4";
  };

  return (
    <section id="contact" style={{ padding: "112px 24px", backgroundColor: "#FAF8F4" }}>
      <div ref={ref} style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "64px" }}
        >
          <span
            style={{
              display: "inline-block",
              padding: "6px 16px",
              borderRadius: "999px",
              backgroundColor: "#E8F0E9",
              color: "#3D6B42",
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              fontWeight: 500,
              marginBottom: "16px",
            }}
          >
            Contact
          </span>
          <h2
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(32px, 4vw, 52px)",
              letterSpacing: "-1px",
              color: "#1C1C1A",
              lineHeight: 1.1,
            }}
          >
            Besoin d'un{" "}
            <span style={{ color: "#3D6B42" }}>Devis</span>
          </h2>
          <p
            style={{
              marginTop: "16px",
              fontFamily: "'Inter', sans-serif",
              fontSize: "17px",
              color: "#6B6860",
              maxWidth: "440px",
              margin: "16px auto 0",
              lineHeight: 1.7,
            }}
          >
            Nous sommes à votre écoute pour toute demande, question ou projet.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "32px",
          }}
          className="lg:grid-cols-[2fr_3fr]"
        >
          {/* Left: info + intervention rapide */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            {contactInfo.map((c) => (
              <div
                key={c.label}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "16px",
                  padding: "20px",
                  borderRadius: "20px",
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #EDE8E0",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    backgroundColor: "#E8F0E9",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <c.Icon size={20} color="#3D6B42" />
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "11px",
                      fontWeight: 500,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "#8B8577",
                      marginBottom: "4px",
                    }}
                  >
                    {c.label}
                  </p>
                  {c.href ? (
                    <a
                      href={c.href}
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 500,
                        fontSize: "15px",
                        color: "#1C1C1A",
                        textDecoration: "none",
                        transition: "color 0.2s",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#3D6B42")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#1C1C1A")}
                    >
                      {c.value}
                    </a>
                  ) : (
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 500,
                        fontSize: "15px",
                        color: "#1C1C1A",
                      }}
                    >
                      {c.value}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {/* Intervention rapide */}
            <div
              style={{
                padding: "24px",
                borderRadius: "20px",
                backgroundColor: "#3D6B42",
              }}
            >
              <h4
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 700,
                  fontSize: "17px",
                  color: "#FFFFFF",
                  marginBottom: "8px",
                }}
              >
                Intervention rapide
              </h4>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.72)",
                  lineHeight: 1.65,
                  marginBottom: "16px",
                }}
              >
                Besoin urgent ? Contactez-nous directement par téléphone pour une prise en charge prioritaire.
              </p>
              <a
                href="tel:+33679149340"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 20px",
                  borderRadius: "12px",
                  backgroundColor: "#FFFFFF",
                  color: "#3D6B42",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: "14px",
                  textDecoration: "none",
                  transition: "background-color 0.2s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#E8F0E9")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#FFFFFF")}
              >
                <Phone size={15} />
                Appeler maintenant
              </a>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            style={{
              padding: "40px",
              borderRadius: "28px",
              backgroundColor: "#FFFFFF",
              border: "1px solid #EDE8E0",
              backdropFilter: "blur(10px)",
            }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  textAlign: "center",
                  padding: "48px 0",
                }}
              >
                <CheckCircle size={52} color="#3D6B42" style={{ margin: "0 auto 16px" }} />
                <h3
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontWeight: 800,
                    fontSize: "24px",
                    color: "#1C1C1A",
                    marginBottom: "8px",
                  }}
                >
                  Message envoyé !
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", color: "#6B6860", fontSize: "15px" }}>
                  Nous vous répondrons dans les meilleurs délais.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div>
                    <label
                      htmlFor="name"
                      style={{
                        display: "block",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "13px",
                        fontWeight: 500,
                        color: "#1C1C1A",
                        marginBottom: "6px",
                      }}
                    >
                      Nom complet
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Votre nom"
                      value={form.name}
                      onChange={handleChange("name")}
                      style={inputBase}
                      onFocus={focusStyle}
                      onBlur={blurStyle}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      style={{
                        display: "block",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "13px",
                        fontWeight: 500,
                        color: "#1C1C1A",
                        marginBottom: "6px",
                      }}
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="votre@email.fr"
                      value={form.email}
                      onChange={handleChange("email")}
                      style={inputBase}
                      onFocus={focusStyle}
                      onBlur={blurStyle}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="telephone"
                    style={{
                      display: "block",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#1C1C1A",
                      marginBottom: "6px",
                    }}
                  >
                    Téléphone <span style={{ color: "#8B8577", fontWeight: 400 }}>(optionnel)</span>
                  </label>
                  <input
                    id="telephone"
                    type="tel"
                    placeholder="06 XX XX XX XX"
                    value={form.telephone}
                    onChange={handleChange("telephone")}
                    style={inputBase}
                    onFocus={focusStyle}
                    onBlur={blurStyle}
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    style={{
                      display: "block",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#1C1C1A",
                      marginBottom: "6px",
                    }}
                  >
                    Sujet
                  </label>
                  <input
                    id="subject"
                    type="text"
                    required
                    placeholder="Débarras, déménagement, travaux..."
                    value={form.subject}
                    onChange={handleChange("subject")}
                    style={inputBase}
                    onFocus={focusStyle}
                    onBlur={blurStyle}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    style={{
                      display: "block",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#1C1C1A",
                      marginBottom: "6px",
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    placeholder="Décrivez votre besoin en détail..."
                    value={form.message}
                    onChange={handleChange("message")}
                    style={{ ...inputBase, resize: "none" }}
                    onFocus={focusStyle}
                    onBlur={blurStyle}
                  />
                </div>

                {error && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "10px",
                      padding: "12px 16px",
                      borderRadius: "12px",
                      backgroundColor: "#FEF2F2",
                      border: "1px solid #FECACA",
                    }}
                  >
                    <AlertCircle size={18} color="#DC2626" style={{ flexShrink: 0, marginTop: "1px" }} />
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "14px",
                        color: "#DC2626",
                        lineHeight: 1.5,
                      }}
                    >
                      {error}
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    padding: "14px 24px",
                    borderRadius: "14px",
                    backgroundColor: "#3D6B42",
                    color: "white",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: "15px",
                    border: "none",
                    cursor: sending ? "not-allowed" : "pointer",
                    opacity: sending ? 0.75 : 1,
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (!sending) {
                      e.currentTarget.style.backgroundColor = "#2d5231";
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = "0 8px 24px rgba(61,107,66,0.3)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#3D6B42";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {sending ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                        style={{
                          display: "block",
                          width: "16px",
                          height: "16px",
                          borderRadius: "50%",
                          border: "2px solid rgba(255,255,255,0.3)",
                          borderTopColor: "white",
                        }}
                      />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Envoyer le message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
