import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT_EXPO } from "../../../lib/motion.js";
import type { Tulip as TulipShape } from "../../../lib/tulipPatch.js";
import type { Season } from "../../../lib/season.js";
import { SnowCap } from "./SnowCap.js";
import { Tulip } from "./Tulip.js";

interface TulipPatchProps {
  readonly tulips: readonly TulipShape[];
  readonly season: Season;
}

/**
 * Sits over the hero text, so every bloom is drawn whole: petals and snow stay
 * crisp against the letters and nothing is clipped by a glyph.
 *
 * Growth is a scale from the base rather than a move, which is what makes the
 * decoration read as growing up from each letter.
 */
export function TulipPatch({ tulips, season }: TulipPatchProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {tulips.map((tulip) => (
        <div
          key={tulip.id}
          className="absolute"
          style={{
            left: tulip.x,
            // Snow overlaps the ink a little, so it sits on the letter.
            top:
              tulip.y +
              (season === "winter" ? Math.max(tulip.height * 0.08, 0.75) : 0),
            // bottom-centre of the stem lands exactly on the plant point
            transform: "translate(-50%, -100%)",
          }}
        >
          <motion.div
            style={
              reducedMotion
                ? { transformOrigin: "bottom center", rotate: tulip.rotate }
                : { transformOrigin: "bottom center" }
            }
            initial={
              reducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scaleY: 0.12,
                    y: 8,
                    rotate: tulip.rotate - 4,
                  }
            }
            animate={
              reducedMotion
                ? { opacity: [0, tulip.opacity, tulip.opacity, 0] }
                : {
                    opacity: [0, tulip.opacity, tulip.opacity, 0],
                    scaleY: [0.12, 1.06, 1, 1],
                    y: [8, -2, 0, 0],
                    rotate: [
                      tulip.rotate - 4,
                      tulip.rotate + 2,
                      tulip.rotate,
                      tulip.rotate,
                    ],
                  }
            }
            transition={
              reducedMotion
                ? {
                    duration: tulip.duration,
                    delay: tulip.delay,
                    times: [0, 0.06, 0.84, 1],
                    ease: "linear",
                  }
                : {
                    opacity: {
                      duration: tulip.duration,
                      delay: tulip.delay,
                      times: [0, 0.05, 0.84, 1],
                      ease: "linear",
                    },
                    scaleY: {
                      duration: tulip.duration,
                      delay: tulip.delay,
                      times: [0, 0.16, 0.24, 1],
                      ease: EASE_OUT_EXPO,
                    },
                    y: {
                      duration: tulip.duration,
                      delay: tulip.delay,
                      times: [0, 0.16, 0.28, 1],
                      ease: EASE_OUT_EXPO,
                    },
                    rotate: {
                      duration: tulip.duration,
                      delay: tulip.delay,
                      times: [0, 0.15, 0.3, 1],
                      ease: "easeOut",
                    },
                  }
            }
          >
            {season === "winter" ? (
              <SnowCap height={tulip.height} color={tulip.color} />
            ) : (
              <Tulip height={tulip.height} color={tulip.color} />
            )}
          </motion.div>
        </div>
      ))}
    </div>
  );
}
