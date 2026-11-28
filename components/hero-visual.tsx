import { FibreFallback } from "@/components/fibre-fallback";

/**
 * Keep the fibre artwork without a permanent WebGL render loop. Browsers
 * throttle CSS animation in background tabs, while global reduced-motion
 * styles disable it for visitors who request less motion.
 */
export function HeroVisual() {
  return <FibreFallback animated />;
}
