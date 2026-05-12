"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Recycle, TrendingDown, TreePine, Handshake, ArrowUpRight, MoveRight } from "lucide-react";

const pillars = [
  {
    Icon: Recycle,
    tag: "Réemploi",
    title: "Une seconde vie pour chaque objet",
    body: "Avant toute mise en décharge, chaque objet collecté est soigneusement trié et évalué. Ceux qui peuvent encore être utilisés sont orientés vers des filières de réemploi : dons à des associations partenaires, ventes solidaires ou redistribution directe à des personnes dans le besoin. Cette démarche réduit concrètement la production de déchets et donne du sens à chaque intervention.",
    detail: "Meubles, électroménager, vêtements, livres, jouets — tout ce qui peut servir à quelqu'un est valorisé avant d'être éliminé.",
  },
  {
    Icon: TrendingDown,
    tag: "Réduction des déchets",
    title: "Moins de déchets, plus de ressources",
    body: "CLEFS applique une logique de tri rigoureux à chaque débarras : matériaux recyclables, objets réutilisables et encombrants non valorisables sont séparés dès la collecte. Cette organisation permet d'orienter chaque flux vers la filière la plus adaptée, limitant drastiquement ce qui finit en enfouissement ou en incinération.",
    detail: "Une approche méthodique qui transforme chaque débarras en acte écologique concret, pas seulement en prestation de service.",
  },
  {
    Icon: TreePine,
    tag: "Impact environnemental",
    title: "Des actions qui préservent l'environnement",
    body: "En favorisant le réemploi et le recyclage plutôt que la mise en décharge, CLEFS contribue directement à la réduction des émissions de CO₂ liées à la fabrication de nouveaux produits. Chaque objet sauvé représente des ressources naturelles économisées, de l'énergie préservée et des émissions évitées dans la chaîne de production industrielle.",
    detail: "Réparer, réutiliser et recycler, c'est agir en faveur du climat à l'échelle locale, un geste simple mais d'impact réel.",
  },
  {
    Icon: Handshake,
    tag: "Solidarité locale",
    title: "Renforcer le tissu humain et local",
    body: "CLEFS intervient au cœur des quartiers et des communes pour tisser des liens durables entre habitants, associations et acteurs locaux. Les objets collectés profitent en priorité aux personnes les plus vulnérables du territoire : familles en difficulté, personnes isolées, bénéficiaires d'associations partenaires. L'économie circulaire devient ici un vecteur de cohésion sociale.",
    detail: "Agir local, c'est aussi agir humain : chaque intervention de CLEFS renforce la solidarité de proximité.",
  },
];

export default function Impact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section
      id="impact"
      style={{ padding: "112px 24px", backgroundColor: "#1C2E1D", position: "relative", overflow: "hidden" }}
    >
      {/* Background organic shapes */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <motion.div
          animate={{ scale: [1, 1.08, 1], rotate: [0, 6, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            top: "-160px",
            right: "-160px",
            width: "520px",
            height: "520px",
            borderRadius: "50%",
            backgroundColor: "rgba(107,143,113,0.1)",
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.06, 1], rotate: [0, -5, 0] }}
          transition={{ duration: 17, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          style={{
            position: "absolute",
            bottom: "-120px",
            left: "-120px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            backgroundColor: "rgba(168,197,160,0.07)",
          }}
        />
      </div>

      <div ref={ref} style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 10 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "72px" }}
        >
          <span
            style={{
              display: "inline-block",
              padding: "6px 16px",
              borderRadius: "999px",
              backgroundColor: "rgba(168,197,160,0.12)",
              color: "#A8C5A0",
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              fontWeight: 500,
              marginBottom: "16px",
              border: "1px solid rgba(168,197,160,0.25)",
            }}
          >
            Impact écologique
          </span>
          <h2
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(32px, 4vw, 52px)",
              letterSpacing: "-1px",
              color: "#FFFFFF",
              lineHeight: 1.1,
              marginBottom: "20px",
            }}
          >
            Une démarche circulaire,{" "}
            <span style={{ color: "#A8C5A0" }}>concrète et locale</span>
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "17px",
              color: "rgba(255,255,255,0.55)",
              maxWidth: "600px",
              margin: "0 auto",
              lineHeight: 1.75,
            }}
          >
            Chez CLEFS, chaque intervention est pensée comme un acte écologique. Nous ne nous contentons pas de rendre service — nous agissons en faveur d'un avenir plus sobre, plus solidaire et plus respectueux des ressources.
          </p>
        </motion.div>

        {/* Pillars — 2 colonnes */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
            marginBottom: "56px",
          }}
        >
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 36 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.12 + i * 0.13 }}
              style={{
                padding: "32px",
                borderRadius: "24px",
                backgroundColor: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(168,197,160,0.15)",
                backdropFilter: "blur(8px)",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              {/* Tag + icon */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "14px",
                    backgroundColor: "rgba(168,197,160,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <p.Icon size={20} color="#A8C5A0" />
                </div>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#A8C5A0",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  {p.tag}
                </span>
              </div>

              {/* Title */}
              <h3
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 700,
                  fontSize: "19px",
                  color: "#FFFFFF",
                  lineHeight: 1.3,
                }}
              >
                {p.title}
              </h3>

              {/* Body */}
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.6)",
                  lineHeight: 1.75,
                  flexGrow: 1,
                }}
              >
                {p.body}
              </p>

              {/* Detail highlight */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "8px",
                  paddingTop: "16px",
                  borderTop: "1px solid rgba(168,197,160,0.12)",
                }}
              >
                <MoveRight size={14} color="#A8C5A0" style={{ flexShrink: 0, marginTop: "2px" }} />
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    color: "rgba(255,255,255,0.4)",
                    lineHeight: 1.6,
                    fontStyle: "italic",
                  }}
                >
                  {p.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          style={{ textAlign: "center" }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "17px",
              color: "rgba(255,255,255,0.55)",
              marginBottom: "24px",
            }}
          >
            Rejoignez le mouvement pour un quotidien plus solidaire et durable
          </p>
          <a
            href="#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 28px",
              borderRadius: "16px",
              backgroundColor: "#A8C5A0",
              color: "#1C2E1D",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: "15px",
              textDecoration: "none",
              transition: "all 0.25s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#6B8F71";
              e.currentTarget.style.color = "#FFFFFF";
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 12px 32px rgba(107,143,113,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#A8C5A0";
              e.currentTarget.style.color = "#1C2E1D";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Nous rejoindre
            <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
