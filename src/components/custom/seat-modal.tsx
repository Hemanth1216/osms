import { Button } from "../ui/button";
import { CardContent } from "../ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { useForm } from "react-hook-form";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import type { Mode, Seat, SeatFormData } from "../types/global-types";
import { cn } from "@/lib/utils";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiClient } from "../api/api-client";
import { toast } from "sonner";
import { useEffect } from "react";

type SeatModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCloseAction: () => void;
  mode: Mode;
  seatId?: string
};

function SeatModal({ open, onOpenChange, onCloseAction, mode, seatId }: SeatModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SeatFormData>();

  const { data } = useQuery({
    queryKey: ["seat", seatId],
    queryFn: () => apiClient.get<Seat>(`/seat/${seatId}`),
    enabled: open && !!seatId && mode !== "Add"
  });

  const mutation = useMutation({
    mutationFn: (data: SeatFormData) =>
      (mode == "Add" ? apiClient.post<SeatFormData>("seat", data) 
                : apiClient.put<SeatFormData>(`seat/${seatId}`, data)),
    onSuccess: () => {
      reset({});
      onCloseAction();
      toast.success(mode == "Add" ? "Seat added" : "Seat Updated");
    },
    onError(error: any) {
      toast.error(error.response?.data?.message);
    },
  });

  useEffect(() => {
    if(mode == "Add") {
        reset({})
    } else {
        reset({
            seatNumber: data?.seatNumber,
            floor: data?.floor,
            location: data?.location
        })
    }
  }, [mode, data, reset])

  function onSubmit(data: any) {
    mutation.mutate(data);
  }

  return (
    <Dialog open={open}  onOpenChange={(isOpen) => {
            onOpenChange(isOpen);
            if (!isOpen) reset({});
        }}>
      <DialogContent onInteractOutside={(event) => event?.preventDefault()}>
        <DialogHeader>
          <DialogTitle>Add Seat Form</DialogTitle>
          <DialogDescription>Fill all the required fields</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <fieldset disabled = {mode == "View"}>
            <CardContent>
                <div className="grid w-full max-w-sm items-center gap-3 mb-3">
                <Label htmlFor="seat-number">Seat Number</Label>
                <Input
                    className={cn(errors.seatNumber && "border-red-400")}
                    id="seat-number"
                    placeholder="Seat Number"
                    {...register("seatNumber", {
                    required: "This field is required",
                    })}
                ></Input>
                {errors.seatNumber && (
                    <p className="text-red-400 text-xs">
                    {errors.seatNumber.message}
                    </p>
                )}
                </div>
                <div className="grid w-full max-w-sm items-center gap-3 mb-3">
                <Label htmlFor="floor">Floor</Label>
                <Input
                    className={cn(errors.floor && "border-red-400")}
                    id="floor"
                    placeholder="Floor"
                    type="number"
                    {...register("floor", {
                    required: "This field is required",
                    min: { value: 1, message: "Minimum floor is 1" },
                    max: { value: 7, message: "Maximum floor is 7" },
                    valueAsNumber: true,
                    })}
                ></Input>
                {errors.floor && (
                    <p className="text-red-400 text-xs">{errors.floor.message}</p>
                )}
                </div>
                <div className="grid w-full max-w-sm items-center gap-3 mb-3">
                <Label htmlFor="location">Location</Label>
                <Textarea
                    id="location"
                    placeholder="Location"
                    {...register("location")}
                ></Textarea>
                </div>
            </CardContent>
          </fieldset>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" onClick={() => reset({})}>
                Cancel
              </Button>
            </DialogClose>
            { mode !== "View" && <Button type="submit"> {mode === "Edit" ? "Update Seat" : "Add Seat"}</Button> }
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default SeatModal;
