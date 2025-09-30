"use client";
import { Badge } from "@/components/ui/badge";
import { Thermometer } from "lucide-react";

interface CardTemperatureProps {
  value: number;
  maxValue: number;
  minValue: number;
  className?: string;
}

const CardTemperature = ({
  value,
  className,
  maxValue,
  minValue,
}: CardTemperatureProps) => {
  const rescaledValue = ((value - minValue) / (maxValue - minValue)) * 100; // Rescale value to a percentage
  const clampedValue = Math.max(0, Math.min(rescaledValue, 100));

  const fillHeight = `${clampedValue}%`;

  const hue = 240 - clampedValue * 2.4;

  const backgroundColor = `hsl(${hue}, 70%, 50%)`;

  return (
    <div
      className={`p-1 rounded-2xl shadow-md border grid grid-cols-2 relative ${className} overflow-hidden bg-gray-100`}
    >
      {/* Left section: Thermometer icon and "Temperature" label */}
      <div className="p-2 rounded-2xl shadow-md items-center justify-between md:justify-center text-center bg-[#fafafa] z-10 border flex md:flex-col">
        {/* Thermometer icon from lucide-react */}
        <div className="flex md:flex-col items-center justify-center">
          <Thermometer className="text-orange-500 h-5 w-5" />
          <p>Temperature</p>
        </div>
        <Badge className="z-10 bg-green-500 mx-2">good</Badge>
      </div>

      {/* Right section: Display of the temperature value */}
      <div className="flex text-center justify-center items-center font-bold z-10">
        <p
          className=""
          style={{
            color: hue < 120 ? "#fff" : "#222",
            textShadow: hue < 120 ? "0 1px 4px rgba(0,0,0,0.3)" : undefined,
          }}
        >
          {value}°C
        </p>
        {/* Displays the actual temperature value with Celsius degree symbol */}
      </div>

      {/* Animated background fill representing the temperature */}
      <div
        className="absolute bottom-0 left-0 w-full rounded-2xl transition-all duration-500 ease-in-out"
        style={{ height: fillHeight, backgroundColor: backgroundColor }}
      ></div>
    </div>
  );
};

export default CardTemperature;
