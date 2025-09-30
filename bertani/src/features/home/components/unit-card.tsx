"use client";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  Droplet,
  MessageCircleWarningIcon,
  Sun,
  Thermometer,
  Waves,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { FC } from "react";
import Wave from "../../../components/wave";
interface UnitCardProps {
  name: string;
  displayHumidity: boolean; // Optional display flag for future use
  displayTemperature: boolean; // Optional display flag for future use
  displayLight: boolean; // Optional display flag for future use
  displaySoilMoisture: boolean; // Optional display flag for future use
  humidity?: number;
  humidityTopThreshold?: number; // Optional humidity threshold for future use
  humidityBottomThreshold?: number; // Optional humidity threshold for future use
  lightIntensity?: number;
  lightIntensityTopThreshold?: number; // Optional light intensity threshold for future use
  lightIntensityBottomThreshold?: number; // Optional light intensity threshold for future use
  soilMoisture?: number;
  soilMoistureTopThreshold?: number; // Optional soil moisture threshold for future use
  soilMoistureBottomThreshold?: number; // Optional soil moisture threshold for future use
  temperature?: number;
  temperatureTopThreshold?: number; // Optional temperature threshold for future use
  temperatureBottomThreshold?: number; // Optional temperature threshold for future use
  unitId: string; // Optional unit ID for future use
}

const UnitCard: FC<UnitCardProps> = ({
  name,
  displayHumidity,
  displayTemperature,
  displayLight,
  displaySoilMoisture,
  humidity,
  humidityTopThreshold,
  humidityBottomThreshold,
  lightIntensity,
  lightIntensityTopThreshold,
  lightIntensityBottomThreshold,
  soilMoisture,
  soilMoistureTopThreshold,
  soilMoistureBottomThreshold,
  temperature,
  temperatureTopThreshold,
  temperatureBottomThreshold,
  unitId,
}) => {
  const router = useRouter();
  const handleNavigate = () => {
    router.push(`/unit/${unitId}`);
  };
  const checkThreshold = (
    value: number | undefined,
    topThreshold?: number,
    bottomThreshold?: number
  ) => {
    if (value === undefined) return "";
    if (topThreshold !== undefined && value > topThreshold) {
      return true;
    } else if (bottomThreshold !== undefined && value < bottomThreshold) {
      return true;
    } else {
      return false;
    }
  };

  const isHumidityWarning = checkThreshold(
    humidity,
    humidityTopThreshold,
    humidityBottomThreshold
  );
  const isLightIntensityWarning = checkThreshold(
    lightIntensity,
    lightIntensityTopThreshold,
    lightIntensityBottomThreshold
  );
  const isSoilMoistureWarning = checkThreshold(
    soilMoisture,
    soilMoistureTopThreshold,
    soilMoistureBottomThreshold
  );
  const isTemperatureWarning = checkThreshold(
    temperature,
    temperatureTopThreshold,
    temperatureBottomThreshold
  );

  return (
    <Card
      onClick={handleNavigate}
      className="w-full  hover:shadow-lg shadow-md transition-shadow cursor-pointer py-4 gap-2 relative overflow-hidden"
    >
      <CardHeader className="flex space-y-2 z-10">
        <div className="grow">
          <h2 className="text-xl font-semibold">{name}</h2>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4 relative">
        {humidity && displayHumidity && (
          <div className="flex items-center space-x-2 justify-between">
            <div className="flex items-center space-x-2">
              <Droplet className="text-blue-500 h-5 w-5" />
              <span className="font-semibold">{humidity}</span>
              <span>%</span>
            </div>
            {isHumidityWarning && (
              <div className="text-red-500 animate-pulse">
                <AlertCircle className="w-6 h-6 transition-all duration-500" />
              </div>
            )}
          </div>
        )}
        {lightIntensity && displayLight && (
          <div className="flex items-center space-x-2 justify-between">
            <div className="flex items-center space-x-2">
              <Sun className="text-yellow-500 h-5 w-5" />
              <span className="font-semibold">{lightIntensity}</span>
              <span>lux</span>
            </div>
            {isLightIntensityWarning && (
              <div className="text-red-500 animate-pulse">
                <AlertCircle className="w-6 h-6 transition-all duration-500" />
              </div>
            )}
          </div>
        )}

        {temperature && displayTemperature && (
          <div className="flex items-center space-x-2 justify-between">
            <div className="flex items-center space-x-2">
              <Thermometer className="text-red-500 h-5 w-5" />
              <span className="font-semibold">{temperature}</span>
              <span>°C</span>
            </div>
            {isTemperatureWarning && (
              <div className="text-red-500 animate-pulse">
                <AlertCircle className="w-6 h-6 transition-all duration-500" />
              </div>
            )}
          </div>
        )}

        {soilMoisture && displaySoilMoisture && (
          <div className="flex items-center space-x-2 justify-between">
            <div className="flex items-center space-x-2">
              <Waves className="text-green-700 h-5 w-5" />
              <span className="font-semibold">{soilMoisture}</span>
              <span>%</span>
            </div>
            {isSoilMoistureWarning && (
              <div className="text-red-500 animate-pulse">
                <AlertCircle className="w-6 h-6 transition-all duration-500" />
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default UnitCard;
