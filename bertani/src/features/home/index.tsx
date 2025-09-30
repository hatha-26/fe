"use client";
import PaginationComponent from "@/components/PaginationComponent";
import SearchBar from "@/components/search-bar";
import UnitCard from "@/features/home/components/unit-card";
import useGetAllUnits from "@/hooks/api/useAllUnits";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function HomePage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const { data: fetch, isLoading } = useGetAllUnits({ page, search });

  return (
    <div className="container mx-auto p-4 ">
      <div className="flex w-full h-fit items-center mb-4">
        <SearchBar className="grow" input={(value) => setSearch(value)} />
        <Link href="/unit/add" className="ml-4 hover:cursor-pointer ">
          <PlusCircle className="h-full aspect-square" />
        </Link>
      </div>
      {/* display card */}
      <div className="grid grid-cols-1 md:grid-cols-2  gap-2  md:max-h-[600px] ">
        {isLoading ? (
          <div>Loading...</div>
        ) : fetch && fetch?.data.length > 0 ? (
          fetch.data.map((unit) => (
            <div key={unit.id}>
              <UnitCard
                displayHumidity={unit.display_humidity}
                displayLight={unit.display_light}
                displaySoilMoisture={unit.display_soilMoisture}
                displayTemperature={unit.display_temperature}
                name={unit.name}
                unitId={unit.unitId}
                humidity={unit.Sensor[0].humidity}
                lightIntensity={unit.Sensor[0].light}
                soilMoisture={unit.Sensor[0].soilMoisture}
                temperature={unit.Sensor[0].temperature}
              />
            </div>
          ))
        ) : (
          <div>No units found</div>
        )}
      </div>
      <PaginationComponent
        paginationMeta={{
          page: page,
          totalPages: fetch ? fetch.meta.totalPages : 1,
          total: fetch ? fetch.meta.total : 0,
          take: fetch ? fetch.meta.take : 10,
          hasPrevious: fetch ? fetch.meta.hasPrevious : false,
          hasNext: fetch ? fetch.meta.hasNext : false,
        }}
        isLoading={false}
        onPageChange={() => {}}
      />
    </div>
  );
}
