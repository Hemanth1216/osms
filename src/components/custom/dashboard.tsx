import { useQuery } from "@tanstack/react-query";
import { ChartAreaInteractive } from "../chart-area-interactive";
import useEmptySeats from "../custom-hooks/get-empty-seats";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardFooter,
  CardContent,
} from "../ui/card";
import { apiClient } from "../api/api-client";
import type { Seat } from "../types/global-types";
import React from "react";
import SeatBookingModal from "./seat-booking-modal";

function Dashboard() {
  const [isSeatBookingModalOpen, setSeatBookingModalOpen] =
    React.useState(false);
  const { data: emptySeats } = useEmptySeats();

  const { data: totalSeats } = useQuery({
    queryKey: ["seats"],
    queryFn: () => apiClient.get<Seat[]>("seats"),
  });

  function calculateAvailableSeatsPercentage(
    availableSeats: number,
    totalSeats: number
  ): number {
    if (totalSeats === 0) return 0; // avoid division by zero
    return Math.round((availableSeats / totalSeats) * 100);
  }

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <SeatBookingModal
        open={isSeatBookingModalOpen}
        onOpenChange={setSeatBookingModalOpen}
      ></SeatBookingModal>
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
        <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-3">
          <Card className="@container/card gap-2">
            <CardHeader>
              <CardDescription>Available Seats</CardDescription>
              <CardAction>
                <Badge variant="outline">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex size-2 rounded-full bg-green-500"></span>
                  </span>
                  {calculateAvailableSeatsPercentage(
                    emptySeats ? emptySeats.length : 0,
                    totalSeats ? totalSeats.length : 0
                  )}{" "}
                  %
                </Badge>
              </CardAction>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {emptySeats ? emptySeats.length : 0} /{" "}
                {totalSeats ? totalSeats.length : 0}
              </CardTitle>
            </CardContent>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="flex justify-between items-center w-full">
                <div className="text-muted-foreground">Book seat from here</div>
                <div>
                  <Button onClick={() => setSeatBookingModalOpen(true)}>
                    Book Seat
                  </Button>
                </div>
              </div>
            </CardFooter>
          </Card>
          <Card className="@container/card gap-2">
            <CardHeader>
              <CardDescription>Available Rooms</CardDescription>
              <CardAction>
                <Badge variant="outline">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex size-2 rounded-full bg-green-500"></span>
                  </span>
                  48%
                </Badge>
              </CardAction>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                12 / 25
              </CardTitle>
            </CardContent>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="flex justify-between items-center w-full">
                <div className="text-muted-foreground">Book room from here</div>
                <div>
                  <Button>Book Room</Button>
                </div>
              </div>
            </CardFooter>
          </Card>
          <Card className="@container/card gap-2">
            <CardHeader>
              <CardDescription>Occupancy Rate</CardDescription>
              <CardAction>
                <Badge variant="outline">55%</Badge>
              </CardAction>
            </CardHeader>

            <CardContent className="flex divide-x-2 pt-3">
              <div className="flex-1 flex flex-col gap-3 justify-between items-center pr-4">
                <CardDescription>Seats</CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                  36%
                </CardTitle>
              </div>
              <div className="flex-1 flex flex-col gap-3 justify-between items-center pl-4">
                <CardDescription>Rooms</CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                  72%
                </CardTitle>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="flex">
          <div className="px-4 lg:px-6 w-full">
            <ChartAreaInteractive />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
