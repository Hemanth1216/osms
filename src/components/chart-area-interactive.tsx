"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import { useIsMobile } from "@/hooks/use-mobile";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export const description = "An interactive area chart";

const chartData = [
  { date: "2024-04-01", seats: 222, rooms: 150 },
  { date: "2024-04-02", seats: 97, rooms: 180 },
  { date: "2024-04-03", seats: 167, rooms: 120 },
  { date: "2024-04-04", seats: 242, rooms: 260 },
  { date: "2024-04-05", seats: 373, rooms: 290 },
  { date: "2024-04-06", seats: 301, rooms: 340 },
  { date: "2024-04-07", seats: 245, rooms: 180 },
  { date: "2024-04-08", seats: 409, rooms: 320 },
  { date: "2024-04-09", seats: 59, rooms: 110 },
  { date: "2024-04-10", seats: 261, rooms: 190 },
  { date: "2024-04-11", seats: 327, rooms: 350 },
  { date: "2024-04-12", seats: 292, rooms: 210 },
  { date: "2024-04-13", seats: 342, rooms: 380 },
  { date: "2024-04-14", seats: 137, rooms: 220 },
  { date: "2024-04-15", seats: 120, rooms: 170 },
  { date: "2024-04-16", seats: 138, rooms: 190 },
  { date: "2024-04-17", seats: 446, rooms: 360 },
  { date: "2024-04-18", seats: 364, rooms: 410 },
  { date: "2024-04-19", seats: 243, rooms: 180 },
  { date: "2024-04-20", seats: 89, rooms: 150 },
  { date: "2024-04-21", seats: 137, rooms: 200 },
  { date: "2024-04-22", seats: 224, rooms: 170 },
  { date: "2024-04-23", seats: 138, rooms: 230 },
  { date: "2024-04-24", seats: 387, rooms: 290 },
  { date: "2024-04-25", seats: 215, rooms: 250 },
  { date: "2024-04-26", seats: 75, rooms: 130 },
  { date: "2024-04-27", seats: 383, rooms: 420 },
  { date: "2024-04-28", seats: 122, rooms: 180 },
  { date: "2024-04-29", seats: 315, rooms: 240 },
  { date: "2024-04-30", seats: 454, rooms: 380 },
  { date: "2024-05-01", seats: 165, rooms: 220 },
  { date: "2024-05-02", seats: 293, rooms: 310 },
  { date: "2024-05-03", seats: 247, rooms: 190 },
  { date: "2024-05-04", seats: 385, rooms: 420 },
  { date: "2024-05-05", seats: 481, rooms: 390 },
  { date: "2024-05-06", seats: 498, rooms: 520 },
  { date: "2024-05-07", seats: 388, rooms: 300 },
  { date: "2024-05-08", seats: 149, rooms: 210 },
  { date: "2024-05-09", seats: 227, rooms: 180 },
  { date: "2024-05-10", seats: 293, rooms: 330 },
  { date: "2024-05-11", seats: 335, rooms: 270 },
  { date: "2024-05-12", seats: 197, rooms: 240 },
  { date: "2024-05-13", seats: 197, rooms: 160 },
  { date: "2024-05-14", seats: 448, rooms: 490 },
  { date: "2024-05-15", seats: 473, rooms: 380 },
  { date: "2024-05-16", seats: 338, rooms: 400 },
  { date: "2024-05-17", seats: 499, rooms: 420 },
  { date: "2024-05-18", seats: 315, rooms: 350 },
  { date: "2024-05-19", seats: 235, rooms: 180 },
  { date: "2024-05-20", seats: 177, rooms: 230 },
  { date: "2024-05-21", seats: 82, rooms: 140 },
  { date: "2024-05-22", seats: 81, rooms: 120 },
  { date: "2024-05-23", seats: 252, rooms: 290 },
  { date: "2024-05-24", seats: 294, rooms: 220 },
  { date: "2024-05-25", seats: 201, rooms: 250 },
  { date: "2024-05-26", seats: 213, rooms: 170 },
  { date: "2024-05-27", seats: 420, rooms: 460 },
  { date: "2024-05-28", seats: 233, rooms: 190 },
  { date: "2024-05-29", seats: 78, rooms: 130 },
  { date: "2024-05-30", seats: 340, rooms: 280 },
  { date: "2024-05-31", seats: 178, rooms: 230 },
  { date: "2024-06-01", seats: 178, rooms: 200 },
  { date: "2024-06-02", seats: 470, rooms: 410 },
  { date: "2024-06-03", seats: 103, rooms: 160 },
  { date: "2024-06-04", seats: 439, rooms: 380 },
  { date: "2024-06-05", seats: 88, rooms: 140 },
  { date: "2024-06-06", seats: 294, rooms: 250 },
  { date: "2024-06-07", seats: 323, rooms: 370 },
  { date: "2024-06-08", seats: 385, rooms: 320 },
  { date: "2024-06-09", seats: 438, rooms: 480 },
  { date: "2024-06-10", seats: 155, rooms: 200 },
  { date: "2024-06-11", seats: 92, rooms: 150 },
  { date: "2024-06-12", seats: 492, rooms: 420 },
  { date: "2024-06-13", seats: 81, rooms: 130 },
  { date: "2024-06-14", seats: 426, rooms: 380 },
  { date: "2024-06-15", seats: 307, rooms: 350 },
  { date: "2024-06-16", seats: 371, rooms: 310 },
  { date: "2024-06-17", seats: 475, rooms: 520 },
  { date: "2024-06-18", seats: 107, rooms: 170 },
  { date: "2024-06-19", seats: 341, rooms: 290 },
  { date: "2024-06-20", seats: 408, rooms: 450 },
  { date: "2024-06-21", seats: 169, rooms: 210 },
  { date: "2024-06-22", seats: 317, rooms: 270 },
  { date: "2024-06-23", seats: 480, rooms: 530 },
  { date: "2024-06-24", seats: 132, rooms: 180 },
  { date: "2024-06-25", seats: 141, rooms: 190 },
  { date: "2024-06-26", seats: 434, rooms: 380 },
  { date: "2024-06-27", seats: 448, rooms: 490 },
  { date: "2024-06-28", seats: 149, rooms: 200 },
  { date: "2024-06-29", seats: 103, rooms: 160 },
  { date: "2024-06-30", seats: 446, rooms: 400 },
];

const chartConfig = {
  visitors: {
    label: "Bookings",
  },
  seats: {
    label: "Seats",
    color: "var(--primary)",
  },
  rooms: {
    label: "Rooms",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

export function ChartAreaInteractive() {
  const isMobile = useIsMobile();
  const [timeRange, setTimeRange] = React.useState("90d");

  React.useEffect(() => {
    if (isMobile) {
      setTimeRange("7d");
    }
  }, [isMobile]);

  const filteredData = chartData.filter((item) => {
    const date = new Date(item.date);
    const referenceDate = new Date("2024-06-30");
    let daysToSubtract = 90;
    if (timeRange === "30d") {
      daysToSubtract = 30;
    } else if (timeRange === "7d") {
      daysToSubtract = 7;
    }
    const startDate = new Date(referenceDate);
    startDate.setDate(startDate.getDate() - daysToSubtract);
    return date >= startDate;
  });

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>Total Bookings</CardTitle>
        <CardDescription>
          <span className="hidden @[540px]/card:block">
            Total for the last 3 months
          </span>
          <span className="@[540px]/card:hidden">Last 3 months</span>
        </CardDescription>
        <CardAction>
          <ToggleGroup
            type="single"
            value={timeRange}
            onValueChange={setTimeRange}
            variant="outline"
            className="hidden *:data-[slot=toggle-group-item]:px-4! @[767px]/card:flex"
          >
            <ToggleGroupItem value="90d">Last 3 months</ToggleGroupItem>
            <ToggleGroupItem value="30d">Last 30 days</ToggleGroupItem>
            <ToggleGroupItem value="7d">Last 7 days</ToggleGroupItem>
          </ToggleGroup>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger
              className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden"
              size="sm"
              aria-label="Select a value"
            >
              <SelectValue placeholder="Last 3 months" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="90d" className="rounded-lg">
                Last 3 months
              </SelectItem>
              <SelectItem value="30d" className="rounded-lg">
                Last 30 days
              </SelectItem>
              <SelectItem value="7d" className="rounded-lg">
                Last 7 days
              </SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-62.5 w-full"
        >
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-seats)"
                  stopOpacity={1.0}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-seats)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-rooms)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-rooms)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                });
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    });
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="rooms"
              type="natural"
              fill="url(#fillMobile)"
              stroke="var(--color-rooms)"
              stackId="a"
            />
            <Area
              dataKey="seats"
              type="natural"
              fill="url(#fillDesktop)"
              stroke="var(--color-seats)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
