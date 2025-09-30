"use client";

import { cn } from "@/lib/utils";

interface LightBackgroundProps {
  lightIntensity: number;
  maxIntensity?: number;
  className?: string;
  minIntensity?: number;
}

export default function LightBackground({
  lightIntensity,
  maxIntensity = 100,
  className,
  minIntensity = 0,
}: LightBackgroundProps) {
  // Clamp the lightIntensity to be within the min and max range
  const clampedIntensity = Math.max(
    minIntensity,
    Math.min(maxIntensity, lightIntensity)
  ); // Normalize the clamped intensity to a value between 0 and 1

  const normalizedIntensity =
    (clampedIntensity - minIntensity) / (maxIntensity - minIntensity); // Calculate the lightness value for HSL, mapping normalized intensity to a range (e.g., 30% to 100%) // Lighter colors for higher intensity

  const lightness = 30 + normalizedIntensity * 20; // The color will be a shade of blue, so the hue is constant (e.g., 210 for a cool blue)

  const hue = 20;
  const saturation = 100; // Construct the HSL color string

  const color = `hsl(${hue}, ${saturation}%, ${lightness}%)`;

  return (
    <div
      className={cn(
        "absolute top-0 right-0 translate-x-[10%]  translate-y-[20%] h-full w-full z-[1] flex items-end",
        className
      )}
    >
      <div className="absolute  flex items-start justify-end w-full h-full mb-8 pointer-events-none">
        {[...Array(5)].map((_, index) => (
          <div
            key={index}
            className="absolute rounded-full animate-pulse transition-all duration-300"
            style={{
              width: `${100 - index * 20}%`,
              height: `${150 - index * 20}%`,
              zIndex: 5 - index,
              backgroundColor: color,
              opacity: (5 - index) * 0.02,
            }}
          />
        ))}
      </div>
    </div>
  );
}
