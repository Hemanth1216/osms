import Layout from "./components/layout";
import { Route, Routes } from "react-router-dom";
import SeatManagement from "./components/custom/seat-management";
import RoomManagement from "./components/custom/room-management";
import BookingManagement from "./components/custom/booking-management";
import Dashboard from "./components/custom/dashboard";

export default function Page() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="seats" element={<SeatManagement />} />
        <Route path="rooms" element={<RoomManagement />} />
        <Route path="bookings" element={<BookingManagement />} />
      </Route>
    </Routes>
  );
}
