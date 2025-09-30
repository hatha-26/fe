"use client";
import { Card, CardHeader } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";

interface ControlProps {
  className?: string;
}

const Control = ({ className }: ControlProps) => {
  const [isValveOpen, setIsValveOpen] = useState(false);

  return (
    <div className="my-4  space-y-0 rounded-xl border shadow-sm p-4 bg-white">
      <CardHeader className="flex items-center justify-center">
        <h2 className="text-lg font-semibold text-center">Control Panel</h2>
      </CardHeader>
      <div className="grid grid-cols-1 gap-4">
        <div className="flex items-center justify-between">
          <p className="grow">Water Valve</p>
          <Switch
            checked={isValveOpen}
            onCheckedChange={setIsValveOpen}
            className="col-span-2 "
            aria-label="Water Valve Control"
          />
        </div>
      </div>
    </div>
  );
};

export default Control;
