"use client";

import { useEffect, useState, Suspense } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const Scene = dynamic(() => import("./components/Scene"), { ssr: false });

/* ================================================================== */
/*  TYPEWRITER                                                         */
/* ================================================================== */
function useTypewriter(text: string, speed = 38, startDelay = 0, active = true) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(t);
  }, [startDelay, active]);

  useEffect(() => {
    if (!started || !active) return;
    if (displayed.length >= text.length) {
      setDone(true);
      return;
    }
    const t = setTimeout(
      () => setDisplayed(text.slice(0, displayed.length + 1)),
      speed
    );
    return () => clearTimeout(t);
  }, [started, displayed, text, speed, active]);

  return { displayed, done };
}

function Typewriter({
  text,
  speed = 38,
  startDelay = 0,
  active = true,
  className,
  style,
}: {
  text: string;
  speed?: number;
  startDelay?: number;
  active?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { displayed, done } = useTypewriter(text, speed, startDelay, active);
  if (!active) return null;
  return (
    <span className={className} style={style}>
      {displayed}
      {!done && (
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.7, repeat: Infinity }}
          style={{ color: "#C8102E", fontWeight: 700 }}
        >
          |
        </motion.span>
      )}
    </span>
  );
}

/* ================================================================== */
/*  PHASE 1: Oakley greets Nikki                                       */
/* ================================================================== */
function OakleyGreeting({ onReveal }: { onReveal: () => void }) {
  const [showBubble, setShowBubble] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowBubble(true), 800);
    const t2 = setTimeout(() => setShowButton(true), 4500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-20 flex flex-col items-center justify-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.9, y: -40 }}
      transition={{ duration: 0.7 }}
    >
      {/* Oakley image with entrance animation */}
      <motion.div
        className="relative"
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 12, delay: 0.2 }}
      >
        <div
          className="rounded-full overflow-hidden w-40 h-40 sm:w-[220px] sm:h-[220px] lg:w-[260px] lg:h-[260px]"
          style={{
            border: "5px solid #C8102E",
            boxShadow: "0 0 60px rgba(200,16,46,0.35), 0 0 120px rgba(200,16,46,0.15)",
          }}
        >
          <Image
            src="/oakley-popup.png"
            alt="Oakley the dog"
            width={260}
            height={260}
            priority
            className="object-cover w-full h-full"
            style={{ objectPosition: "center top" }}
          />
        </div>

        {/* Paw prints around the image */}
        <motion.span
          className="absolute -top-3 -right-3 text-2xl"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: "spring" }}
        >
          🐾
        </motion.span>
        <motion.span
          className="absolute -bottom-2 -left-4 text-xl"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8, type: "spring" }}
        >
          🐾
        </motion.span>
      </motion.div>

      {/* Name */}
      <motion.h2
        className="mt-10 sm:mt-12 text-3xl sm:text-4xl lg:text-5xl"
        style={{ fontFamily: "var(--font-jockey-one)", color: "#ffffff" }}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        Oakley
      </motion.h2>

      {/* Speech bubble */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            className="mt-10 sm:mt-14 max-w-[90vw] sm:max-w-md lg:max-w-lg w-full rounded-2xl px-8 py-7 sm:px-10 sm:py-9 text-center relative"
            style={{
              background: "#FFF9EB",
              boxShadow: "0 8px 40px rgba(0,0,0,0.3), 0 0 0 2px rgba(200,16,46,0.15)",
            }}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
          >
            {/* Speech bubble tail */}
            <div
              className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45"
              style={{ background: "#FFF9EB" }}
            />

            <p
              className="text-base sm:text-lg lg:text-xl leading-relaxed"
              style={{
                fontFamily: "var(--font-barlow)",
                color: "#212121",
                minHeight: "3em",
              }}
            >
              <Typewriter
                text="Hi Nikki! 🐾 Abrar has a special Valentine's message for you..."
                speed={40}
                startDelay={300}
              />
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reveal button */}
      <AnimatePresence>
        {showButton && (
          <motion.button
            onClick={onReveal}
            className="mt-12 sm:mt-16 px-12 sm:px-14 lg:px-16 py-4 sm:py-5 lg:py-6 rounded-full text-white font-semibold text-lg sm:text-xl lg:text-2xl cursor-pointer"
            style={{
              fontFamily: "var(--font-jockey-one)",
              background: "#C8102E",
              boxShadow: "0 0 30px rgba(200,16,46,0.45), 0 6px 24px rgba(0,0,0,0.35)",
              letterSpacing: "0.06em",
              border: "3px solid rgba(255,255,255,0.15)",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.06, boxShadow: "0 0 55px rgba(200,16,46,0.65), 0 8px 30px rgba(0,0,0,0.4)" }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            Click to Find Out ❤️
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ================================================================== */
/*  PHASE 2: The Valentine message                                     */
/* ================================================================== */
function ValentineMessage() {
  return (
    <motion.div
      className="fixed inset-0 z-20 flex items-center justify-center px-4 py-6 sm:px-6 overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        className="w-full max-w-[92vw] sm:max-w-xl md:max-w-2xl lg:max-w-3xl mx-auto rounded-3xl p-8 sm:p-12 md:p-14 lg:p-16 text-center"
        style={{
          background: "#FFF9EB",
          border: "4px solid #C8102E",
          boxShadow:
            "0 0 80px rgba(200,16,46,0.2), 0 20px 60px rgba(0,0,0,0.4)",
        }}
        initial={{ scale: 0.8, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 70, damping: 14 }}
      >
        {/* Small Oakley avatar at top */}
        <motion.div
          className="mx-auto mb-8 sm:mb-10 rounded-full overflow-hidden"
          style={{
            width: 90,
            height: 90,
            border: "4px solid #C8102E",
            boxShadow: "0 0 30px rgba(200,16,46,0.25)",
          }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 150 }}
        >
          <Image
            src="/oakley-popup.png"
            alt="Oakley"
            width={90}
            height={90}
            className="object-cover"
            style={{ objectPosition: "center top" }}
          />
        </motion.div>

        {/* Valentine greeting — big, bold */}
        <motion.h1
          className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl leading-snug mb-3 sm:mb-4"
          style={{
            fontFamily: "var(--font-jockey-one)",
            color: "#C8102E",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          Happy Valentine&rsquo;s Day
        </motion.h1>

        <motion.h2
          className="text-xl sm:text-3xl md:text-4xl mb-6 sm:mb-8"
          style={{
            fontFamily: "var(--font-jockey-one)",
            color: "#212121",
          }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          Nikki — Oakley&rsquo;s Mom! ❤️
        </motion.h2>

        {/* Red divider */}
        <motion.div
          className="mx-auto mb-8 sm:mb-10 h-[3px] w-20 sm:w-24 rounded-full"
          style={{ background: "#C8102E" }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.0, duration: 0.5 }}
        />

        {/* Main message — typewriter */}
        <div
          className="text-base sm:text-lg md:text-xl leading-relaxed mb-10 sm:mb-12 px-2 sm:px-6 md:px-10"
          style={{
            fontFamily: "var(--font-barlow)",
            color: "#212121",
            minHeight: "4.5em",
          }}
        >
          <Typewriter
            text="Hi Oakley's Mom! The incredible design queen of SEMO MarCom — we truly appreciate everything you do. The SEMO brand soars higher because of your work."
            speed={32}
            startDelay={1200}
          />
        </div>

        {/* Signature */}
        <motion.div
          className="pt-4 sm:pt-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 7, duration: 0.7 }}
        >
          <p
            className="text-[11px] sm:text-xs tracking-[0.25em] uppercase mb-2"
            style={{
              fontFamily: "var(--font-barlow)",
              color: "rgba(33,33,33,0.4)",
            }}
          >
            From
          </p>
          <p
            className="text-sm sm:text-base md:text-lg italic"
            style={{
              fontFamily: "var(--font-besley)",
              color: "#212121",
            }}
          >
            The Greatest Web Developer
          </p>
          <p
            className="text-xl sm:text-2xl md:text-3xl font-bold mt-2"
            style={{
              fontFamily: "var(--font-jockey-one)",
              color: "#C8102E",
            }}
          >
            Abrar Saleheen
          </p>
        </motion.div>

        {/* SEMO brand tag */}
        <motion.p
          className="mt-8 sm:mt-10 text-[9px] sm:text-[11px] tracking-[0.3em] sm:tracking-[0.4em] uppercase"
          style={{
            fontFamily: "var(--font-jockey-one)",
            color: "rgba(200,16,46,0.3)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 7.8, duration: 0.6 }}
        >
          SEMO &bull; Find Your Fearless
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

/* ================================================================== */
/*  MAIN PAGE                                                          */
/* ================================================================== */
export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [phase, setPhase] = useState<"oakley" | "message">("oakley");

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {/* Loading */}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            key="loader"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center"
            style={{ background: "#1a1018" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="text-5xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              🐾
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Three.js 3D background */}
      <Suspense fallback={null}>
        <Scene />
      </Suspense>

      {/* Overlay content */}
      <AnimatePresence mode="wait">
        {loaded && phase === "oakley" && (
          <OakleyGreeting
            key="oakley"
            onReveal={() => setPhase("message")}
          />
        )}
        {loaded && phase === "message" && (
          <ValentineMessage key="message" />
        )}
      </AnimatePresence>
    </>
  );
}
