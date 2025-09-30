"use client";
import { Badge } from "@/components/ui/badge";
import Wave from "@/components/wave";
import { cn } from "@/lib/utils";
import { Droplet, Waves, Wheat } from "lucide-react";
import Image from "next/image";

interface CardMoistureProps {
  level: number;
  className?: string;
}
const CardMoisture = ({ level, className }: CardMoistureProps) => {
  return (
    <div
      className={`p-1 rounded-2xl shadow-md border grid grid-cols-2 relative ${className} overflow-hidden  bg-green-200`}
    >
      <div className="p-2 rounded-2xl shadow-md  items-center  justify-between md:justify-center text-center bg-[#fafafa]  z-10  border flex md:flex-col">
        <div className="flex md:flex-col items-center justify-center">
          <div className="w-5 h-5 relative mx-2">
            <Image
              src={"/icons/soilMo.svg"}
              alt="soilMoisture"
              fill
              className="fill-green-700"
            />
          </div>
          Moisture
        </div>
        <Badge className="z-10 bg-green-500 mx-2">good</Badge>
      </div>
      <div className="flex text-center justify-center items-center font-bold z-10">
        {level}%
      </div>

      {/* background display */}
      <div className="absolute top-0 right-0 h-full w-full z-[1] flex items-end">
        <div
          className={cn(
            "relative w-full  flex flex-col rounded-b-2xl transition-all duration-500"
          )}
          style={{ height: `${level}%` }}
        >
          <Wave />
          <div className="bg-[#2db47c] grow"></div>
        </div>
      </div>
    </div>
  );
};

export default CardMoisture;
