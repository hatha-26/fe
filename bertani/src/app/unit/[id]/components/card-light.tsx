"use client";
import { Badge } from "@/components/ui/badge";
import { Sun } from "lucide-react";
import LightBackground from "./light-background";

interface CardLightProps {
  level: number;
  maxIntensity: number;
  minIntensity: number;
  className?: string;
}
const CardLight = ({
  level,
  className,
  maxIntensity,
  minIntensity,
}: CardLightProps) => {
  return (
    <div
      className={`p-1 rounded-2xl shadow-md border grid grid-cols-2 relative ${className} overflow-hidden bg-yellow-100`}
    >
      <div className="p-2 rounded-2xl shadow-md items-center justify-between text-center bg-[#fafafa] z-10 border flex md:flex-col">
        <div className="flex md:flex-col items-center justify-center">
          <Sun className="text-yellow-500 h-5 w-5 fill-yellow-400" />
          <p>Light</p>
        </div>
        <Badge className="z-10 bg-green-500 mx-2">good</Badge>
      </div>
      <div className="flex text-center justify-center items-center font-bold z-10">
        {level}%
      </div>

      {/* background display */}
      <div className="absolute top-0 right-0 h-full w-full z-[1] flex items-end">
        <LightBackground
          lightIntensity={level}
          maxIntensity={maxIntensity}
          minIntensity={minIntensity}
        />
      </div>
    </div>
  );
};

export default CardLight;
