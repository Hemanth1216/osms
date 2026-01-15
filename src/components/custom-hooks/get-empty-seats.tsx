import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../api/api-client";
import type { Seat } from "../types/global-types";

function useEmptySeats() {
    return useQuery({
        queryKey: ["emptySeats"],
        queryFn: () => apiClient.get<Seat[]>(`availability/seats/now`),
    });
}

export default useEmptySeats;