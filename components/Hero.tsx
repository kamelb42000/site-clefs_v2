"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Leaf, Heart, Recycle } from "lucide-react";
import Image from "next/image";

const badges = [
  { Icon: Leaf, label: "Éco-responsable", delay: 0 },
  { Icon: Heart, label: "Solidaire", delay: 0.2 },
  { Icon: Recycle, label: "Circulaire", delay: 0.4 },
];

const values = [
  { Icon: Leaf,    label: "Économie circulaire",  desc: "Chaque objet récupéré reçoit une seconde vie" },
  { Icon: Heart,   label: "Solidarité locale",    desc: "Une aide humaine, accessible et de proximité" },
  { Icon: Recycle, label: "Zéro gaspillage",      desc: "Trier, valoriser et réemployer avant de jeter" },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const blobY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.7], ["0%", "10%"]);

  return (
    <section
      id="home"
      ref={ref}
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        backgroundColor: "#FAF8F4",
      }}
    >
      {/* Parallax background blobs */}
      <motion.div
        style={{ y: blobY, position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {/* Top-right large green blob */}
        <motion.div
          animate={{ scale: [1, 1.06, 1], rotate: [0, 4, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            top: "-160px",
            right: "-160px",
            width: "640px",
            height: "640px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(107,143,113,0.22) 0%, rgba(61,107,66,0.08) 100%)",
          }}
        />
        {/* Bottom-left beige blob */}
        <motion.div
          animate={{ scale: [1, 1.09, 1], rotate: [0, -5, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          style={{
            position: "absolute",
            bottom: "-180px",
            left: "-160px",
            width: "560px",
            height: "560px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(242,237,228,0.8) 0%, rgba(232,213,192,0.4) 100%)",
          }}
        />
        {/* Mid-right small accent */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], y: [0, -24, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          style={{
            position: "absolute",
            top: "38%",
            right: "22%",
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(168,197,160,0.18) 0%, rgba(107,143,113,0.06) 100%)",
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{
          opacity: contentOpacity,
          y: contentY,
          position: "relative",
          zIndex: 10,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "112px 24px 80px",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "48px",
            alignItems: "center",
          }}
          className="lg:grid-cols-[1fr_1fr]"
        >
          {/* Left: Text content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 16px",
                borderRadius: "999px",
                backgroundColor: "#E8F0E9",
                border: "1px solid #A8C5A0",
                marginBottom: "24px",
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  backgroundColor: "#3D6B42",
                  animation: "pulse 2s cubic-bezier(0.4,0,0.6,1) infinite",
                }}
              />
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "13px",
                  fontWeight: 500,
                  color: "#3D6B42",
                }}
              >
                Association CLEFS — Économie Circulaire & Solidarité
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.2 }}
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(42px, 5.5vw, 72px)",
                lineHeight: 1.05,
                letterSpacing: "-1.5px",
                color: "#1C1C1A",
                marginBottom: "24px",
              }}
            >
              Ensemble pour un{" "}
              <span style={{ position: "relative", display: "inline-block", color: "#3D6B42" }}>
                quotidien
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 1.0, ease: "easeOut" }}
                  style={{
                    position: "absolute",
                    bottom: "-4px",
                    left: 0,
                    right: 0,
                    height: "4px",
                    borderRadius: "999px",
                    backgroundColor: "#A8C5A0",
                    transformOrigin: "left",
                    display: "block",
                  }}
                />
              </span>
              <br />
              plus solidaire
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "18px",
                lineHeight: 1.75,
                color: "#6B6860",
                maxWidth: "520px",
                marginBottom: "40px",
              }}
            >
              CLEFS accompagne les particuliers et professionnels dans les besoins
              du quotidien tout en favorisant la réutilisation, l'entraide locale
              et l'économie circulaire.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "48px" }}
            >
              <a
                href="#missions"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 28px",
                  borderRadius: "16px",
                  backgroundColor: "#3D6B42",
                  color: "white",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: "15px",
                  textDecoration: "none",
                  transition: "all 0.25s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#2d5231";
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 12px 32px rgba(61,107,66,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#3D6B42";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                Découvrir nos missions
              </a>
              <a
                href="#contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 28px",
                  borderRadius: "16px",
                  border: "2px solid #3D6B42",
                  color: "#3D6B42",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: "15px",
                  textDecoration: "none",
                  transition: "all 0.25s ease",
                  cursor: "pointer",
                  backgroundColor: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#E8F0E9";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                Nous contacter
              </a>
            </motion.div>

            {/* Valeurs clés — 3 cartes en ligne */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              style={{
                paddingTop: "32px",
                borderTop: "1px solid #E8D5C0",
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "12px",
              }}
            >
              {values.map((v, i) => (
                <motion.div
                  key={v.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.75 + i * 0.1 }}
                  style={{
                    padding: "16px",
                    borderRadius: "16px",
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #EDE8E0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                    transition: "all 0.25s ease",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#A8C5A0";
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 8px 24px rgba(61,107,66,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#EDE8E0";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.04)";
                  }}
                >
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "10px",
                      backgroundColor: "#E8F0E9",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <v.Icon size={17} color="#3D6B42" />
                  </div>
                  <div>
                    <p
                      style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontWeight: 700,
                        fontSize: "13px",
                        color: "#1C1C1A",
                        marginBottom: "4px",
                        lineHeight: 1.3,
                      }}
                    >
                      {v.label}
                    </p>
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "12px",
                        color: "#8B8577",
                        lineHeight: 1.5,
                      }}
                    >
                      {v.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "420px",
            }}
            className="hidden lg:flex"
          >
            {/* Floating badges */}
            {badges.map((badge, i) => {
              const positions = [
                { top: "12%", left: "0%" },
                { top: "22%", right: "-2%" },
                { bottom: "18%", left: "-2%" },
              ];
              const pos = positions[i];
              return (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.9 + badge.delay }}
                  style={{ position: "absolute", zIndex: 20, ...pos }}
                >
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: badge.delay }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "10px 16px",
                      borderRadius: "16px",
                      backgroundColor: "rgba(255,255,255,0.85)",
                      backdropFilter: "blur(12px)",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
                      border: "1px solid rgba(255,255,255,0.7)",
                    }}
                  >
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 10,
                        backgroundColor: "#E8F0E9",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <badge.Icon size={16} color="#3D6B42" />
                    </div>
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 600,
                        fontSize: "13px",
                        color: "#1C1C1A",
                      }}
                    >
                      {badge.label}
                    </span>
                  </motion.div>
                </motion.div>
              );
            })}

            {/* Decorative rings */}
            <div
              style={{
                position: "absolute",
                width: "400px",
                height: "400px",
                borderRadius: "50%",
                border: "2px solid rgba(107,143,113,0.15)",
              }}
            />
            <div
              style={{
                position: "absolute",
                width: "480px",
                height: "480px",
                borderRadius: "50%",
                border: "1px solid rgba(107,143,113,0.08)",
              }}
            />

            {/* Logo image */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: "relative",
                width: "300px",
                height: "300px",
                borderRadius: "32px",
                overflow: "hidden",
                boxShadow: "0 40px 80px rgba(61,107,66,0.18), 0 10px 30px rgba(0,0,0,0.08)",
                border: "4px solid rgba(255,255,255,0.9)",
              }}
            >
              <Image
                src="/images/logo_denomination.jpg"
                alt="CLEFS — Conciergerie Locale d'Entraide et de Facilitation Solidaire"
                fill
                style={{ objectFit: "cover" }}
                priority
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          style={{
            position: "absolute",
            bottom: "32px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "6px",
            cursor: "pointer",
          }}
          onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#8B8577",
            }}
          >
            Découvrir
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={18} color="#6B8F71" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
