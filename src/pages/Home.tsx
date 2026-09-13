import { TalentIcon } from "@/components/TalentIcon";
import { CLASSES, hasTalentData } from "@/data/roster";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router";

/**
 * The calculator itself is the landing page — no hero, no call to action. The
 * only decision on arrival is which class, so that's all this shows.
 */
export function Home() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6">
      <h1 className="sr-only">Talent calculator</h1>
      {/* On its own surface rather than bare: the background art is only
          dimmed, not darkened to a solid, so loose text over it can't be
          relied on to stay legible. */}

      <motion.ul
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
        initial={reduceMotion ? false : "hidden"}
        animate="shown"
        variants={{ shown: { transition: { staggerChildren: 0.05 } } }}
      >
        {CLASSES.map((cls) => (
          <motion.li
            key={cls.id}
            variants={{
              hidden: { opacity: 0, y: 16, scale: 0.92 },
              shown: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.4, ease: [0, 0, 0.2, 1] },
              },
            }}
          >
            <Link
              to={`/${cls.id}`}
              style={{ "--color-class": cls.color } as React.CSSProperties}
              className="group flex items-center gap-3 rounded-[var(--radius-card)] border border-border bg-card/92 p-3 backdrop-blur-sm transition-[border-color,background-color] duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:border-[var(--color-class)] hover:bg-surface/90"
            >
              <span className="size-12 shrink-0 overflow-hidden rounded-[var(--radius-tile)] border-2 border-border-strong transition-colors duration-[var(--duration-fast)] group-hover:border-[var(--color-class)]">
                <TalentIcon icon={cls.icon} name={cls.name} />
              </span>

              <span className="min-w-0">
                <span className="block truncate font-semibold text-[var(--color-class)]">{cls.name}</span>
                <span className="block truncate text-xs text-muted-foreground">
                  {hasTalentData(cls) ? `${cls.trees.map((t) => t.name).join(" · ")}` : "Talent data coming soon"}
                </span>
              </span>
            </Link>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
