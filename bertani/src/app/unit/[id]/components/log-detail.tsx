import PaginationComponent from "@/components/PaginationComponent";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const Dummy = [
  {
    Date: "2023-10-01",
    Moisture: "12%",
    Temperature: "22°C",
    Humidity: "60%",
    Light: "300 Lux",
    Valve: true,
  },
  {
    Date: "2023-10-02",
    Moisture: "15%",
    Temperature: "24°C",
    Humidity: "55%",
    Light: "320 Lux",
    Valve: false,
  },
  {
    Date: "2023-10-03",
    Moisture: "10%",
    Temperature: "21°C",
    Humidity: "65%",
    Light: "280 Lux",
    Valve: true,
  },
  {
    Date: "2023-10-04",
    Moisture: "13%",
    Temperature: "23°C",
    Humidity: "58%",
    Light: "310 Lux",
    Valve: false,
  },
  {
    Date: "2023-10-05",
    Moisture: "11%",
    Temperature: "22°C",
    Humidity: "62%",
    Light: "295 Lux",
    Valve: true,
  },
  {
    Date: "2023-10-06",
    Moisture: "14%",
    Temperature: "25°C",
    Humidity: "57%",
    Light: "330 Lux",
    Valve: false,
  },
  {
    Date: "2023-10-07",
    Moisture: "12%",
    Temperature: "20°C",
    Humidity: "63%",
    Light: "270 Lux",
    Valve: true,
  },
];

export function LogDetail() {
  return (
    <div className="mb-4 flex flex-col px-6">
      <Select defaultValue="day">
        <div className="w-full flex flex-col">
          <Label htmlFor="interval-select" className="text-sm">
            Select Interval
          </Label>
          <SelectTrigger className="w-full px-4">
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
        </div>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Interval</SelectLabel>
            <SelectItem value="day">Day</SelectItem>
            <SelectItem value="week">Week</SelectItem>
            <SelectItem value="month">Month</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="">Date</TableHead>
            <TableHead>Mois</TableHead>
            <TableHead>Temp</TableHead>
            <TableHead>Hum</TableHead>
            <TableHead>Light</TableHead>
            <TableHead className="text-center">Valve</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Dummy.map((dummy, idx) => (
            <TableRow key={idx}>
              <TableCell className="font-medium whitespace-nowrap">
                {dummy.Date}
              </TableCell>
              <TableCell>{dummy.Moisture}</TableCell>
              <TableCell>{dummy.Temperature}</TableCell>
              <TableCell>{dummy.Humidity}</TableCell>
              <TableCell>{dummy.Light}</TableCell>
              <TableCell className="text-center">
                <Badge variant={dummy.Valve ? "outline" : "destructive"}>
                  {dummy.Valve ? "Open" : "Closed"}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <PaginationComponent
        paginationMeta={{
          page: 2,
          totalPages: 10,
          total: 100,
          take: 6,
          hasPrevious: true,
          hasNext: true,
        }}
        isLoading={false}
        onPageChange={() => {}}
      />
    </div>
  );
}
