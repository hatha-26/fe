import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import React from "react";

const CardEditUnits = () => {
  return (
    <div className="border rounded-lg p-4 shadow-sm flex flex-col space-y-2 my-4 bg-white">
      <Button variant="outline">Edit Unit</Button>
      <Button variant="destructive" className="border-2 border-destructive">
        Delete Unit
      </Button>
    </div>
  );
};

export default CardEditUnits;
