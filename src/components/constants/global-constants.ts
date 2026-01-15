import type { Seat, SeatBooking } from "../types/global-types";


export const DUMMY_DATA: Seat[] = [
  {
    id: "1",
    location: "near hub",
    seatNumber: "1A1",
    floor: 1,
    status: "Available",
  },
  {
    id: "2",
    location: "window side",
    seatNumber: "1A2",
    floor: 1,
    status: "Occupied",
  },
  {
    id: "3",
    location: "near lift",
    seatNumber: "1B1",
    floor: 1,
    status: "Available",
  },
  {
    id: "4",
    location: "near hub",
    seatNumber: "2A1",
    floor: 2,
    status: "Available",
  },
  {
    id: "5",
    location: "corner",
    seatNumber: "2B1",
    floor: 2,
    status: "Occupied",
  },
];

export const SEAT_BOOKINGS_MOCK_DATA: SeatBooking[] = [
  {
    id: 1,
    startTime: "25/12/2025 - 10:00",
    endTime: "25/12/2025 - 12:00",
    userId: 0,
    bookingStatus: "Active",
    seat: {
      id: "",
      floor: 0,
      status: undefined,
      location: "",
      seatNumber: ""
    }
  },
  {
    startTime: "25/12/2025 - 09:00",
    endTime: "25/12/2025 - 10:00",
    id: 0,
    userId: 0,
    seat: {
      id: "",
      floor: 0,
      status: undefined,
      location: "",
      seatNumber: ""
    },
    bookingStatus: "Active"
  },
  {
    startTime: "26/12/2025 - 10:00",
    endTime: "26/12/2025 - 10:00",
    id: 0,
    userId: 0,
    seat: {
      id: "",
      floor: 0,
      status: undefined,
      location: "",
      seatNumber: ""
    },
    bookingStatus: "Active"
  },
  {
    startTime: "25/12/2025 - 01:00",
    endTime: "25/12/2025 - 02:00",
    id: 0,
    userId: 0,
    seat: {
      id: "",
      floor: 0,
      status: undefined,
      location: "",
      seatNumber: ""
    },
    bookingStatus: "Active"
  },
  {
    startTime: "25/12/2025 - 04:00",
    endTime: "25/12/2025 - 06:00",
    id: 0,
    userId: 0,
    seat: {
      id: "",
      floor: 0,
      status: undefined,
      location: "",
      seatNumber: ""
    },
    bookingStatus: "Active"
  },
];

export const STATUS_LABELS: Record<string, string> = {
  ACTIVE: "Active",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

export const STATUS_CLASSES: Record<string, string> = {
  ACTIVE: "text-green-400",
  COMPLETED: "text-blue-400",
  CANCELLED: "text-red-400",
};
