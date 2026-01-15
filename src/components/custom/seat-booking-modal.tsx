import { useForm } from "react-hook-form";
import type {
  Seat,
  SeatBookingPayload,
} from "../types/global-types";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { DateTimeCalendar } from "../date-time-calendar";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller } from "react-hook-form";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";
import { cn } from "@/lib/utils";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiClient } from "../api/api-client";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Label } from "../ui/label";
import { toast } from "sonner";

function SeatBookingModal({ open, onOpenChange, onCloseAction }: any) {
  const seatBookingMutation = useMutation({
    mutationFn: (paylaod: SeatBookingPayload) => {
      return apiClient.post("seatbooking", paylaod);
    },
    onSuccess: () => {
      toast.success("Seat Booked");
      onCloseAction();
      onOpenChange(false);
    },
  });

  function formatDate(date: Date, time: string): string {
    const [hours, minutes, seconds] = time.split(":").map(Number);

    const d = new Date(date);
    d.setHours(hours, minutes, seconds || 0);

    return d.toISOString();
  }

  const formSchema = z.object({
    floor: z
      .number()
      .refine((v) => v >= 1, {
        message: "Minimum floor is 1",
      })
      .refine((v) => v <= 7, {
        message: "Maximum floor is 7",
      })

      .refine((val) => val !== undefined, {
        message: "Floor is required",
      }),
    availableSeats: z.number().refine((val) => val != undefined, {
      message: "Please select a seat",
    }),
    dateTime: z.object({
      date: z.date().refine((val) => val !== undefined, {
        message: "Date is required",
      }),
      from: z.string().refine((val) => val !== undefined, {
        message: "Start date is required",
      }),
      to: z.string().refine((val) => val !== undefined, {
        message: "End date is required",
      }),
    }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      dateTime: {
        date: new Date(),
        from: "10:30:00",
        to: "12:30:00",
      },
      floor: 1,
      availableSeats: undefined,
    },
  });

  const floor = form.watch("floor");
  const dateTime = form.watch("dateTime");

  const startTime = dateTime
    ? formatDate(dateTime.date, dateTime.from)
    : undefined;

  const endTime = dateTime ? formatDate(dateTime.date, dateTime.to) : undefined;

  const { data: availableSeats } = useQuery({
    queryKey: ["availableSeats", floor, startTime, endTime],
    queryFn: () =>
      apiClient.get<Seat[]>("/availability/seats", {
        params: { floor, startTime, endTime },
      }),
    enabled: !!floor && !!startTime && !!endTime,
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    const payload: SeatBookingPayload = {
      startTime: startTime ?? "",
      endTime: endTime ?? "",
      floor: floor,
      seatId: values.availableSeats,
      userId: 1,
    };
    seatBookingMutation.mutate(payload);
  }

  const resetForm = () => {
    form.reset({
      floor: 1,
      availableSeats: undefined,
      dateTime: {
        date: new Date(),
        from: "10:30:00",
        to: "12:30:00",
      },
    });
  };

  return (
    <div>
      <Dialog
        open={open}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            resetForm(); // ✅ reset form
          }
          onOpenChange(isOpen);
        }}
      >
        <DialogContent onInteractOutside={(event) => event?.preventDefault()}>
          <DialogHeader>
            <DialogTitle>Add Seat Form</DialogTitle>
            <DialogDescription>Fill all the required fields</DialogDescription>
          </DialogHeader>
          <form id="book-seat-form" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup className="mb-3">
              <Controller
                name="dateTime"
                control={form.control}
                render={({ field, fieldState }) => {
                  return (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="date">Date</FieldLabel>
                      <DateTimeCalendar
                        value={field.value}
                        onChange={field.onChange}
                      ></DateTimeCalendar>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  );
                }}
              ></Controller>
              <Controller
                name="floor"
                control={form.control}
                render={({ field, fieldState }) => {
                  return (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="floor">Floor</FieldLabel>
                      <Input
                        className={cn(
                          fieldState.invalid && "focus-visible:ring-red-400"
                        )}
                        id="floor"
                        type="number"
                        value={field.value ?? ""}
                        min="1"
                        max="7"
                        onChange={(e) => {
                          const value = e.target.value;
                          field.onChange(
                            value === "" ? undefined : Number(value)
                          );
                        }}
                        placeholder="Floor"
                      ></Input>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  );
                }}
              ></Controller>
              <Controller
                name="availableSeats"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Label>Available Seat</Label>

                    <Select
                      value={field.value ? field.value.toString() : undefined}
                      onValueChange={(value) => field.onChange(Number(value))}
                    >
                      <SelectTrigger className="w-70">
                        <SelectValue
                          placeholder={
                            availableSeats?.length
                              ? "Select a seat"
                              : "No seats available"
                          }
                        />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectGroup>
                          {availableSeats?.length &&
                            availableSeats.map((seat) => (
                              <SelectItem
                                key={seat.id}
                                value={seat.id.toString()}
                              >
                                Seat {seat.seatNumber}
                              </SelectItem>
                            ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline" onClick={() => ({})}>
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit">Book Seat</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default SeatBookingModal;
