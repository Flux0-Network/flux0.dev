/**
 * Animiertes Film-Grain über der ganzen Seite (reines CSS, keine JS-Kosten).
 * Sehr geringe Deckkraft, pointer-events: none, monochrom.
 * Ersetzt automatisch das statische body::after-Grain aus style.css.
 * Bei reduced motion steht das Grain still.
 */
export interface GrainProps {
  /** Deckkraft (Default 0.05). */
  opacity?: number;
}

export default function Grain({ opacity }: GrainProps) {
  return (
    <div
      aria-hidden="true"
      className="motion-grain"
      style={opacity !== undefined ? { opacity } : undefined}
    />
  );
}
