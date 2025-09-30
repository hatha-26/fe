"use client";
import { Badge } from "@/components/ui/badge";
import { Droplet } from "lucide-react";

interface CardHumidityProps {
  level: number;
  className?: string;
}
const CardHumidity = ({ level, className }: CardHumidityProps) => {
  return (
    <div
      className={`p-1 rounded-2xl shadow-md border grid grid-cols-2 relative ${className} overflow-hidden  bg-blue-200`}
    >
      <div className="p-2 rounded-2xl shadow-md  items-center justify-between text-center bg-[#fafafa]  z-10  border flex md:flex-col">
        <div className="flex md:flex-col items-center justify-center">
          <Droplet className="text-blue-500 h-5 w-5 fill-blue-500" />
        </div>
        <p>Humidity</p>
        <Badge className="z-10 bg-green-500 mx-2">good</Badge>
      </div>
      <div className="flex  text-center justify-center items-center font-bold z-10">
        <p>{level}%</p>
      </div>

      {/* background display */}
      <div className="absolute top-0 right-0 h-full w-full z-[1] flex items-end">
      <svg
        className="w-full h-3/4 animate-pulse"
        viewBox="0 0 200 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g>
          <ellipse
            cx="40"
            cy="60"
            rx="18"
            ry="8"
            fill="#60a5fa"
            opacity="0.3"
          />
          <ellipse
            cx="100"
            cy="90"
            rx="22"
            ry="10"
            fill="#3b82f6"
            opacity="0.2"
          />
          <ellipse
            cx="160"
            cy="70"
            rx="15"
            ry="7"
            fill="#2563eb"
            opacity="0.25"
          />
          <ellipse
            cx="70"
            cy="110"
            rx="10"
            ry="5"
            fill="#38bdf8"
            opacity="0.18"
          />
          <ellipse
            cx="130"
            cy="105"
            rx="12"
            ry="6"
            fill="#0ea5e9"
            opacity="0.22"
          />
        </g>
      </svg>
        {/*  */}
      </div>
    </div>
  );
};

export default CardHumidity;
