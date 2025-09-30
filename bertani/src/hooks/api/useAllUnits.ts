"use client";

import useAxios from "@/hooks/useAxios";
import {
  PageableResponse,
  PaginationQueries,
} from "@/types/search/response/PaginationResponse";
import { Unit } from "@/types/units";
import { useQuery } from "@tanstack/react-query";

interface GetAllUnitsQueries extends PaginationQueries {
  search?: string;
}

const useGetAllUnits = (queries?: GetAllUnitsQueries) => {
  const { axiosInstance } = useAxios();
  return useQuery({
    queryKey: ["allUnits", queries],
    queryFn: async () => {
      console.log("Fetching all units with queries:", queries);
      const { data } = await axiosInstance.get<PageableResponse<Unit>>(
        `/units`,
        {
          params: queries,
        }
      );
      return data;
    },
    refetchInterval: 60000, // Refetch every 1 minute
  });
};
export default useGetAllUnits;
