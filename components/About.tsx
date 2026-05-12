"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Target, Lightbulb, Eye } from "lucide-react";

const cards = [
  {
    Icon: Target,
    title: "Notre mission",
    body: "CLEFS accompagne les professionnels, les particuliers ainsi que les personnes ayant besoin d'aide dans les tâches du quotidien tout en favorisant la réutilisation, la solidarité et l'économie circulaire.",
  },
  {
    Icon: Lightbulb,
    title: "Notre objectif",
    body: "Proposer des services utiles, accessibles et responsables afin d'améliorer le quotidien tout en limitant le gaspillage et en valorisant l'entraide locale.",
  },
  {
    Icon: Eye,
    title: "Notre vision",
    body: "Chaque action, même petite, contribue à un impact positif sur notre communauté et notre environnement.",
  },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section id="about" style={{ padding: "112px 24px", backgroundColor: "#FFFFFF" }}>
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
            À propos
          </span>
          <h2
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(32px, 4vw, 52px)",
              letterSpacing: "-1px",
              color: "#1C1C1A",
              lineHeight: 1.1,
              marginBottom: "16px",
            }}
          >
            Une association au service
            <br />
            de <span style={{ color: "#3D6B42" }}>votre quotidien</span>
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "17px",
              color: "#6B6860",
              maxWidth: "480px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Conciergerie Locale d'Entraide et de Facilitation Solidaire
          </p>
        </motion.div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.13 }}
              style={{
                padding: "32px",
                borderRadius: "24px",
                backgroundColor: "#FAF8F4",
                border: "1px solid #EDE8E0",
                transition: "all 0.3s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "#A8C5A0";
                el.style.backgroundColor = "#FFFFFF";
                el.style.transform = "translateY(-4px)";
                el.style.boxShadow = "0 20px 60px rgba(0,0,0,0.08)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "#EDE8E0";
                el.style.backgroundColor = "#FAF8F4";
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "14px",
                  backgroundColor: "#E8F0E9",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px",
                }}
              >
                <card.Icon size={22} color="#3D6B42" />
              </div>
              <h3
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 700,
                  fontSize: "20px",
                  color: "#1C1C1A",
                  marginBottom: "12px",
                }}
              >
                {card.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "15px",
                  color: "#6B6860",
                  lineHeight: 1.75,
                }}
              >
                {card.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
