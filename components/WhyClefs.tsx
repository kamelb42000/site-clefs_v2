"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, MapPin, RefreshCw, Leaf, UserCheck, Globe, Zap } from "lucide-react";

const reasons = [
  { Icon: Users, title: "Approche humaine et solidaire", desc: "Nous plaçons l'humain au cœur de chaque intervention, avec écoute et bienveillance." },
  { Icon: MapPin, title: "Services accessibles et locaux", desc: "Des services de proximité adaptés à chaque situation et chaque budget." },
  { Icon: RefreshCw, title: "Valorisation de la réutilisation", desc: "Chaque objet récupéré est une nouvelle vie donnée, loin de la décharge." },
  { Icon: Leaf, title: "Réduction du gaspillage", desc: "Nous agissons concrètement contre le gaspillage et la surproduction de déchets." },
  { Icon: UserCheck, title: "Accompagnement personnalisé", desc: "Un suivi sur mesure pour chaque projet, de A à Z, sans compromis sur la qualité." },
  { Icon: Globe, title: "Impact positif sur l'environnement", desc: "Nos actions contribuent directement à préserver un environnement plus sain." },
  { Icon: Zap, title: "Intervention rapide et professionnelle", desc: "Réactivité et professionnalisme à chaque intervention, dans les meilleurs délais." },
];

export default function WhyClefs() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section id="why" style={{ padding: "112px 24px", backgroundColor: "#FFFFFF" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          ref={ref}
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
            Pourquoi nous choisir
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
            Ce qui fait la{" "}
            <span style={{ color: "#3D6B42" }}>différence CLEFS</span>
          </h2>
        </motion.div>

        {/* Grid 7 items */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.08 + i * 0.09 }}
              style={{
                padding: "28px",
                borderRadius: "20px",
                backgroundColor: "#FAF8F4",
                border: "1px solid #EDE8E0",
                transition: "all 0.3s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.backgroundColor = "#F5F9F5";
                el.style.borderColor = "#A8C5A0";
                el.style.transform = "translateY(-3px)";
                el.style.boxShadow = "0 12px 40px rgba(0,0,0,0.07)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.backgroundColor = "#FAF8F4";
                el.style.borderColor = "#EDE8E0";
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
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
                  marginBottom: "16px",
                }}
              >
                <r.Icon size={20} color="#3D6B42" />
              </div>
              <h3
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 700,
                  fontSize: "16px",
                  color: "#1C1C1A",
                  marginBottom: "8px",
                  lineHeight: 1.3,
                }}
              >
                {r.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  color: "#6B6860",
                  lineHeight: 1.65,
                }}
              >
                {r.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
