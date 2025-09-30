"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Separator } from "@/components/ui/separator";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { FC } from "react";
import { LogDetail } from "./log-detail";
import { Label } from "@/components/ui/label";

export const description = "An area chart with gradient fill";

const chartData = [
  { month: "January", desktop: 186, mobile: 250 },
  { month: "February", desktop: 305, mobile: 250 },
  { month: "March", desktop: 237, mobile: 250 },
  { month: "April", desktop: 73, mobile: 250 },
  { month: "May", desktop: 209, mobile: 250 },
  { month: "June", desktop: 214, mobile: 250 },
];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "blue",
  },
  mobile: {
    label: "Mobile",
    color: "blue",
  },
} satisfies ChartConfig;

interface ChartAreaGradientProps {
  className?: string;
}
const ChartAreaGradient: FC<ChartAreaGradientProps> = ({ className }) => {
  return (
    <Card className={className}>
      <CardHeader className="flex items-center justify-center">
        <h2 className="text-lg font-semibold text-center">
          Plant Graph Reports
        </h2>
      </CardHeader>

      <CardContent className="p-0 ">
        <ChartContainer
          config={chartConfig}
          className=" w-full m-0 p-0 h-[40vh]"
        >
          <AreaChart
            accessibilityLayer
            data={chartData}
            className="p-0 m-0 w-full"
          >
            <CartesianGrid vertical={true} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            {/* Added YAxis with domain up to 500 */}
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              domain={[0, 500]}
              className="absolute right-0 top-0 h-full"
            />
            <ChartTooltip cursor={true} content={<ChartTooltipContent />} />
            <defs>
              <linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-desktop)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-desktop)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-mobile)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-mobile)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>

            <Area
              dataKey="desktop"
              type="natural"
              fill="url(#fillDesktop)"
              fillOpacity={0.4}
              stroke="var(--color-desktop)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
        <div className="flex items-center justify-between px-6 ">
          <Select defaultValue="temperature">
            <div className="w-full flex flex-col">
              <Label htmlFor="sensor-select" className="text-sm">
                Select Sensor
              </Label>
              <SelectTrigger className="w-full px-4">
                <SelectValue placeholder="Select a Sensor" />
              </SelectTrigger>
            </div>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Sensors</SelectLabel>
                <SelectItem value="temperature">Temperature</SelectItem>
                <SelectItem value="humidity">Humidity</SelectItem>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="moisture">Moisture</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
      <LogDetail />
    </Card>
  );
};

export default ChartAreaGradient;
