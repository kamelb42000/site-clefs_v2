"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Trash2, Truck, Sparkles, Wrench } from "lucide-react";

const missions = [
  {
    number: "01",
    Icon: Trash2,
    title: "Service de débarras d'encombrants",
    desc: "Collecte, tri et valorisation des objets afin de favoriser le réemploi et limiter les déchets.",
    accent: "#6B8F71",
    bg: "#E8F0E9",
  },
  {
    number: "02",
    Icon: Truck,
    title: "Aide au déménagement",
    desc: "Accompagnement solidaire et local pour faciliter les déménagements.",
    accent: "#7A8577",
    bg: "#F2EDE4",
  },
  {
    number: "03",
    Icon: Sparkles,
    title: "Nettoyage intensif et remise en état",
    desc: "Interventions de nettoyage approfondi dans le respect des personnes et des lieux.",
    accent: "#4E8080",
    bg: "#E0EDED",
  },
  {
    number: "04",
    Icon: Wrench,
    title: "Travaux du quotidien",
    desc: "Petits travaux, réparations et aides du quotidien.",
    accent: "#7A5E8A",
    bg: "#EDE4F0",
  },
];

export default function Missions() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section id="missions" style={{ padding: "112px 24px", backgroundColor: "#FAF8F4" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: "64px" }}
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
              marginBottom: "20px",
            }}
          >
            Nos missions
          </span>

          {/* Titre étendu sur toute la largeur */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0px", marginBottom: "24px" }}>
            <h2
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(36px, 5.5vw, 68px)",
                letterSpacing: "-2px",
                color: "#1C1C1A",
                lineHeight: 1.0,
                margin: 0,
              }}
            >
              Quatre axes
            </h2>
            <h2
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(36px, 5.5vw, 68px)",
                letterSpacing: "-2px",
                color: "#3D6B42",
                lineHeight: 1.05,
                margin: 0,
              }}
            >
              d&apos;action solidaire,
            </h2>
            <h2
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(36px, 5.5vw, 68px)",
                letterSpacing: "-2px",
                color: "#3D6B42",
                lineHeight: 1.05,
                margin: 0,
                opacity: 0.6,
              }}
            >
              écologique et responsable
            </h2>
          </div>

          {/* Ligne décorative + sous-titre */}
          <div style={{ display: "flex", alignItems: "center", gap: "20px", maxWidth: "680px" }}>
            <div
              style={{
                width: "48px",
                height: "3px",
                borderRadius: "999px",
                backgroundColor: "#A8C5A0",
                flexShrink: 0,
              }}
            />
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "17px",
                color: "#6B6860",
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              Des services du quotidien pensés pour allier utilité, accessibilité et respect de l&apos;environnement.
            </p>
          </div>
        </motion.div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          }}
        >
          {missions.map((m, i) => (
            <motion.div
              key={m.number}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.12 }}
              style={{
                position: "relative",
                padding: "32px",
                borderRadius: "24px",
                backgroundColor: "#FFFFFF",
                border: "1px solid #EDE8E0",
                overflow: "hidden",
                transition: "all 0.35s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.transform = "translateY(-4px)";
                el.style.boxShadow = "0 24px 64px rgba(0,0,0,0.1)";
                el.style.borderColor = m.accent + "55";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
                el.style.borderColor = "#EDE8E0";
              }}
            >
              {/* Top row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  marginBottom: "24px",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "16px",
                    backgroundColor: m.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <m.Icon size={24} color={m.accent} />
                </div>
                <span
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontWeight: 900,
                    fontSize: "52px",
                    color: m.accent,
                    opacity: 0.1,
                    lineHeight: 1,
                  }}
                >
                  {m.number}
                </span>
              </div>

              <h3
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 700,
                  fontSize: "19px",
                  color: "#1C1C1A",
                  marginBottom: "10px",
                  lineHeight: 1.3,
                }}
              >
                {m.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "15px",
                  color: "#6B6860",
                  lineHeight: 1.7,
                }}
              >
                {m.desc}
              </p>

              {/* Hover bottom accent */}
              <motion.div
                initial={{ width: "0%" }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  height: "3px",
                  borderBottomLeftRadius: "24px",
                  borderBottomRightRadius: "24px",
                  backgroundColor: m.accent,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
