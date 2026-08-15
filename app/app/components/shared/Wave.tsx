// components/shared/Wave.tsx
interface WaveProps {
  /** Fill color — normally the background color of the section that follows. */
  color: string;
  className?: string;
}

/**
 * A full-bleed curvy divider sat at the bottom edge of a section, painted in
 * the *next* section's color so the two backgrounds appear to melt into one
 * another instead of meeting at a hard edge.
 */
export default function Wave({ color, className = "" }: WaveProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 leading-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-14 w-full sm:h-20 md:h-24"
      >
        <path
          fill={color}
          d="M0,64 C240,120 480,0 720,32 C960,64 1200,112 1440,48 L1440,120 L0,120 Z"
        />
      </svg>
    </div>
  );
}
