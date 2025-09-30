import ChartAreaGradient from "@/app/unit/[id]/components/plant-graph-report";
import { ArrowLeftCircle } from "lucide-react";
import Link from "next/link";
import CardEditUnits from "./components/card-edit-units";
import CardHumidity from "./components/card-humidity";
import CardLight from "./components/card-light";
import CardMoisture from "./components/card-moisture";
import CardTemperature from "./components/card-temperature";
import Control from "./components/control";

const unitDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-center items-center mb-4">
        <Link href="/" className=" hover:underline">
          <ArrowLeftCircle className="h-6 w-6 mr-2" />
        </Link>
        <div className="grow s text-center text-gray-800  border-green-400 pb-2">
          <h1 className="text-2xl md:text-3xl font-semibold">
            Unit <span className="font-bold">{id}</span>
          </h1>
          <p className="text-center">Last updated: 12/12/2023 12:00</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ">
        {/* card moisture */}
        <CardMoisture level={100} />
        <CardTemperature value={30} maxValue={100} minValue={0} />
        <CardHumidity level={30} />
        <CardLight level={100} maxIntensity={100} minIntensity={0} />
      </div>
      <div>
        <Control className="mb-4" />
      </div>
      <ChartAreaGradient className="w-full px-0 " />
      <CardEditUnits />
    </div>
  );
};

export default unitDetails;
