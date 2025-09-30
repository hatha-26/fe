import { Unit } from "./units";

export type Sensor = {
    id: number;
    unitId: string;
    humidity: number;
    temperature: number;
    light: number;
    soilMoisture: number;
    unit: Unit;
    createdAt: Date;
    updatedAt: Date;
    deletedAt?: Date | null;
};
