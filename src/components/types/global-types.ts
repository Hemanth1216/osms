export type Seat = {
  id: string;
  floor: number;
  status?: "Available" | "Occupied";
  location: string;
  seatNumber: string;
};

export type SeatFormData = {
  seatNumber: string,
  floor: number,
  location: string
}

export type SeatBookingForm = {
  startTime: string;
  endTime: string;
  floor: number;
}

export type SeatModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCloseAction: () => void;
  mode: Mode;
  seatId?: string
};

export type SeatBookingPayload = {
  startTime: string;
  endTime: string;  
  floor: number;
  seatId: number;
  userId: number
}

export type SeatBooking = {
  id: number;
  userId: number
  startTime: string;
  endTime: string;
  bookingStatus: "Active" | "Cancelled" | "Completed";
  seat: Seat
};


export type Mode = 'Add' | 'Edit' | 'View';