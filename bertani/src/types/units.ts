import { Sensor } from "./sensor";

export type Unit = {
  id: number;
  name: string;
  unitId: string;
  description?: string;
  display_humidity: boolean;
  display_temperature: boolean;
  display_light: boolean;
  display_soilMoisture: boolean;
  top_range_humidity?: number;
  top_range_temperature?: number;
  top_range_light?: number;
  top_range_soilMoisture?: number;
  bottom_range_humidity?: number;
  bottom_range_temperature?: number;
  bottom_range_light?: number;
  bottom_range_soilMoisture?: number;
  createdAt: Date;
  updatedAt: Date;
  Sensor: Sensor[]; // Replace 'any' with your actual Sensor type if available
};
