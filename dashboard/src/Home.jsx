import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

const WORD = "SENSORA";
// Each 7-character row marks the lit dots in one 7-by-9 letter.
const LETTERS = {
  S: ["0111110", "1100011", "1100000", "0111100", "0000110", "0000011", "1100011", "1100011", "0111110"],
  E: ["1111111", "1100000", "1100000", "1100000", "1111110", "1100000", "1100000", "1100000", "1111111"],
  N: ["1100011", "1110011", "1110011", "1111011", "1101111", "1100111", "1100011", "1100011", "1100011"],
  O: ["0111110", "1100011", "1100011", "1100011", "1100011", "1100011", "1100011", "1100011", "0111110"],
  R: ["1111110", "1100011", "1100011", "1100011", "1111110", "1101100", "1100110", "1100011", "1100011"],
  A: ["0011100", "0110110", "1100011", "1100011", "1111111", "1100011", "1100011", "1100011", "1100011"],
};

// Build the falling binary columns once so they stay stable across renders.
const MATRIX_COLUMNS = Array.from({ length: 28 }, (_, column) => {
  const length = 12 + (column * 7) % 17;
  return {
    left: `${(column / 28) * 100}%`,
    duration: `${9 + (column * 11) % 12}s`,
    delay: `${-((column * 13) % 20)}s`,
    characters: Array.from({ length }, (_, row) =>
      (column + row * 3) % 2 === 0 ? "1" : "0"
    ),
  };
});

function LogoDot({ dot, index, scattering, pointerX, pointerY }) {
  // Shift each dot slightly with the smoothed pointer for a 3D parallax effect.
  const x = useTransform(pointerX, (value) => value * (5 + Math.abs(dot.x) * 4));
  const y = useTransform(pointerY, (value) => value * (5 + Math.abs(dot.y) * 4));

  return (
    <motion.span
      className="sensora-dot-position"
      style={{ gridColumn: dot.columnIndex + 1, gridRow: dot.rowIndex + 1, x, y, z: dot.z }}
    >
      {/* On entry, send the dot outward from its original letter position. */}
      <motion.span
        className="sensora-dot"
        animate={
          scattering
            ? {
                x: dot.scatterX,
                y: dot.scatterY,
                z: dot.scatterZ,
                scale: 0.1,
                opacity: 0,
              }
            : {}
        }
        transition={{
          duration: 1.55,
          delay: (index % 13) * 0.012,
          ease: [0.16, 1, 0.3, 1],
        }}
      />
    </motion.span>
  );
}

function LogoDots({ scattering, pointerX, pointerY }) {
  const dots = [];
  // Turn only lit cells into positioned dots and calculate their scatter paths.
  WORD.split("").forEach((letter, letterIndex) => {
    LETTERS[letter].forEach((row, rowIndex) => {
      row.split("").forEach((lit, columnIndex) => {
        if (lit !== "1") return;
        const x = (letterIndex * 8 + columnIndex - 27) / 27;
        const y = (rowIndex - 4) / 4;
        const angle = Math.atan2(y, x);
        const distance = 145 + ((letterIndex * 31 + rowIndex * 13 + columnIndex * 7) % 90);
        dots.push({
          key: `${letterIndex}-${rowIndex}-${columnIndex}`,
          letterIndex,
          rowIndex,
          columnIndex,
          x,
          y,
          z: (letterIndex - 3) * 1.5 + (rowIndex - 4) * 0.5,
          scatterX: Math.cos(angle) * distance,
          scatterY: Math.sin(angle) * distance,
          scatterZ: Math.sin(angle + letterIndex) * distance * 0.55,
        });
      });
    });
  });

  const rotateX = useTransform(pointerY, [-1, 1], [9, -9]);
  const rotateY = useTransform(pointerX, [-1, 1], [-13, 13]);

  return (
    <motion.span
      className="sensora-dot-logo"
      aria-hidden="true"
      style={{ rotateX, rotateY, transformPerspective: 900 }}
    >
      {WORD.split("").map((letter, letterIndex) => (
        <span className="sensora-letter" key={`${letter}-${letterIndex}`}>
          {dots
            .filter((dot) => dot.letterIndex === letterIndex)
            .map((dot, index) => (
              <LogoDot
                key={dot.key}
                dot={dot}
                index={index}
                scattering={scattering}
                pointerX={pointerX}
                pointerY={pointerY}
              />
            ))}
        </span>
      ))}
    </motion.span>
  );
}

export default function Home({ onEnter, t }) {
  // Keep the scatter state separate from pointer motion so the launch is one-shot.
  const [scattering, setScattering] = useState(false);
  const pointerTargetX = useMotionValue(0);
  const pointerTargetY = useMotionValue(0);
  // Springs smooth pointer movement instead of snapping the logo to the cursor.
  const pointerX = useSpring(pointerTargetX, { stiffness: 120, damping: 22 });
  const pointerY = useSpring(pointerTargetY, { stiffness: 120, damping: 22 });

  function moveWithPointer(event) {
    // Convert the cursor's position within the button to a -1..1 range.
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerTargetX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    pointerTargetY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  }

  function resetPointer() {
    // Return the logo to its neutral pose after the cursor leaves.
    pointerTargetX.set(0);
    pointerTargetY.set(0);
  }

  function enterDashboard() {
    if (scattering) return;
    setScattering(true);
    // Allow the dots to disperse before App switches to the overview.
    window.setTimeout(onEnter, 2200);
  }

  return (
    <motion.main
      className="home-screen"
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 1.035, filter: "blur(14px)" }}
      transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Ambient binary rain sits behind the interactive logo. */}
      <div className="matrix-rain" aria-hidden="true">
        {MATRIX_COLUMNS.map((column, index) => (
          <div
            className="matrix-column"
            key={index}
            style={{
              left: column.left,
              animationDuration: column.duration,
              animationDelay: column.delay,
            }}
          >
            {column.characters.map((character, row) => (
              <span key={row}>{character}</span>
            ))}
          </div>
        ))}
      </div>

      <section className="home-content">
        <p className="home-eyebrow">{t("landingEyebrow")}</p>
        {/* Pointer handlers tilt and shift the dots; clicking starts the transition. */}
        <button
          className="sensora-launch"
          type="button"
          aria-label={t("landingAria")}
          disabled={scattering}
          onClick={enterDashboard}
          onPointerMove={moveWithPointer}
          onPointerLeave={resetPointer}
        >
          <LogoDots
            scattering={scattering}
            pointerX={pointerX}
            pointerY={pointerY}
          />
        </button>
        {/* Reflect the launch state while the scatter animation is running. */}
        <p className="home-prompt">
          {scattering ? t("landingConnecting") : t("landingPrompt")}
        </p>
      </section>

      <p className="home-footer">CIS CHALLENGE <span>·</span> {t("landingFooter")}</p>
    </motion.main>
  );
}
