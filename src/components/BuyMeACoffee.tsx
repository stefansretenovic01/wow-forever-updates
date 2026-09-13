import { Coffee } from "lucide-react";
import { useAnimate, useReducedMotion } from "motion/react";
import { useEffect } from "react";

const PROFILE_URL = "https://buymeacoffee.com/stefdev";

// Long enough that the first nudge lands after the page has been read, not on
// top of someone mid-click. The repeat is slow on purpose: a button that hops
// every few seconds reads as an ad.
const FIRST_BOUNCE_MS = 12_000;
const REPEAT_BOUNCE_MS = 180_000;

/**
 * Support link, as a floating button rather than Buy Me a Coffee's own embed.
 *
 * Their `widget.prod.min.js` was rejected: it injects a third-party iframe and
 * a second chat bubble, brings its own fonts and colours that ignore every
 * token in `index.css`, and puts a tracker on a site that otherwise makes no
 * third-party requests. A plain anchor reaches the same page with none of that,
 * and can be styled and contrast-checked like everything else here.
 */
export function BuyMeACoffee() {
  const [scope, animate] = useAnimate<HTMLAnchorElement>();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    // The only self-starting animation in the app, so it is the one that has to
    // be skipped outright under reduced motion — there is no static fallback to
    // fall back to, the button simply sits still.
    if (reduceMotion) return;

    let repeat: ReturnType<typeof setInterval> | undefined;

    const bounce = () => {
      if (!scope.current) return;
      // Three decaying hops with squash and stretch. All three tracks share one
      // set of keyframe times so the squash lands exactly on the floor contacts.
      // The per-segment easing is what makes it read as a bounce rather than a
      // wobble: up decelerates, down accelerates.
      animate(
        scope.current,
        {
          y: [0, -126, 0, -13, 0, -5, 0],
          // Stretched on the way up, squashed on impact. Small numbers — past
          // about 8% the pill visibly distorts its own text.
          scaleY: [1, 1.06, 0.92, 1.04, 0.96, 1.02, 1],
          scaleX: [1, 0.96, 1.07, 0.98, 1.03, 0.99, 1],
          // A tilt is what catches peripheral vision; pure vertical motion in a
          // corner is easy to miss. Pivot is bottom-centre (`origin-bottom`), so
          // it reads as the cup rocking on its base.
          rotate: [0, -5, 4, -3, 2, -1, 0],
        },
        {
          duration: 1.1,
          times: [0, 0.16, 0.34, 0.48, 0.64, 0.78, 1],
          ease: ["easeOut", "easeIn", "easeOut", "easeIn", "easeOut", "easeIn"],
        },
      );
    };

    const first = setTimeout(() => {
      bounce();
      repeat = setInterval(bounce, REPEAT_BOUNCE_MS);
    }, FIRST_BOUNCE_MS);

    return () => {
      clearTimeout(first);
      clearInterval(repeat);
    };
  }, [animate, reduceMotion, scope]);

  return (
    <a
      ref={scope}
      href={PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Buy me a coffee"
      // Below the tooltip layer (z-50) so a tooltip near the corner still wins.
      // Hover is brightness and shadow, never a transform: the bounce owns this
      // element's transform and the two would overwrite each other.
      className="fixed right-4 bottom-4 z-40 flex origin-bottom min-h-11 items-center gap-2 rounded-full bg-coffee px-4 text-sm font-semibold text-background shadow-lg shadow-black/40 transition-[filter,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:shadow-xl hover:brightness-110 sm:right-6 sm:bottom-6"
    >
      <Coffee className="size-5 shrink-0" aria-hidden="true" />
      {/* Hidden on phones, where the corner is tight and the cup is enough. */}
      <span className="hidden sm:inline">Buy me a coffee</span>
    </a>
  );
}
