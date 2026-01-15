"use client";

import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table";
import { ArrowUpDown, ChevronDown, Trash } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { SeatBooking } from "../types/global-types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "../api/api-client";
import { STATUS_CLASSES, STATUS_LABELS } from "../constants/global-constants";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import SeatBookingModal from "./seat-booking-modal";

export default function RoomManagement() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [isSeatBookingModalOpen, setSeatBookingModalOpen] =
    React.useState(false);
  const queryClient = useQueryClient();

  const columns = React.useMemo<ColumnDef<SeatBooking>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(value) =>
              table.toggleAllPageRowsSelected(!!value)
            }
            aria-label="Select all"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row"
          />
        ),
        enableSorting: false,
        enableHiding: false,
      },
      {
        accessorKey: "id",
        sortingFn: "basic",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              Booking Id
              <ArrowUpDown />
            </Button>
          );
        },
        cell: ({ row }) => <div className="capitalize">{row.original.id}</div>,
      },
      {
        accessorKey: "seatNumber",
        accessorFn: (row) => row.seat.seatNumber,
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              Seat Number
              <ArrowUpDown />
            </Button>
          );
        },
        cell: ({ getValue }) => (
          <div className="capitalize">{getValue<string>()}</div>
        ),
      },
      {
        accessorKey: "floor",
        sortingFn: "basic",
        accessorFn: (row) => row.seat.floor,
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              Floor
              <ArrowUpDown />
            </Button>
          );
        },
        cell: ({ getValue }) => (
          <div className="text-left font-medium">{getValue<string>()}</div>
        ),
      },
      {
        accessorKey: "startTime",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              Start Time
              <ArrowUpDown />
            </Button>
          );
        },
        cell: ({ row }) => (
          <div className="capitalize">
            {formatDateTime(row.original.startTime)}
          </div>
        ),
      },
      {
        accessorKey: "endTime",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              End Time
              <ArrowUpDown />
            </Button>
          );
        },
        cell: ({ row }) => (
          <div className="capitalize">
            {formatDateTime(row.original.endTime)}
          </div>
        ),
      },
      {
        accessorKey: "location",
        accessorFn: (row) => row.seat.location,
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              Location
              <ArrowUpDown />
            </Button>
          );
        },
        cell: ({ getValue }) => {
          return (
            <div className="text-left font-medium">{getValue<string>()}</div>
          );
        },
      },
      {
        accessorKey: "status",
        header: () => <div className="text-left">Status</div>,
        cell: ({ row }) => {
          const status = row.original.bookingStatus;

          return (
            <span
              className={`font-medium ${
                STATUS_CLASSES[status] ?? "text-muted-foreground"
              }`}
            >
              {STATUS_LABELS[status] ?? status}
            </span>
          );
        },
      },
      {
        header: "Actions",
        cell: ({ row }) => {
          const status = row.original.bookingStatus;
          return (
            <div className="flex gap-2">
              <Trash
                className={cn(
                  "size-5 cursor-pointer",
                  STATUS_LABELS[status] !== "Active" &&
                    "opacity-50 cursor-not-allowed pointer-events-none"
                )}
                onClick={() => cancelSeatBooking.mutate(row.original.id)}
              />
            </div>
          );
        },
      },
    ],
    []
  );

  const { data: bookings } = useQuery({
    queryKey: ["bookings"],
    queryFn: async () => {
      return await apiClient.get<SeatBooking[]>(`seatbookings`);
    },
  });

  const cancelSeatBooking = useMutation({
    mutationFn: (bookingId: number) => {
      return apiClient.delete(`seatbooking/${bookingId}`);
    },
    onSuccess: () => {
      toast.success("Booking Cancelled");
      queryClient.invalidateQueries({
        queryKey: ["bookings"],
      });
    },
  });

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);

    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(date);
  };

  const table = useReactTable({
    data: bookings ?? [],
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  const closeAddSeatModal = () => {
    setSeatBookingModalOpen(true);
    queryClient.invalidateQueries({
      queryKey: ["bookings"],
    });
  };

  return (
    <div className="w-full">
      <SeatBookingModal
        open={isSeatBookingModalOpen}
        onOpenChange={setSeatBookingModalOpen}
        onCloseAction={closeAddSeatModal}
      ></SeatBookingModal>
      <div className="flex items-center py-4 justify-between mx-3">
        <Input
          placeholder="Filter seat number..."
          value={
            (table.getColumn("seatNumber")?.getFilterValue() as string) ?? ""
          }
          onChange={(event) =>
            table.getColumn("seatNumber")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
        <div className="flex justify-center items-center gap-4">
          <Button
            variant="default"
            onClick={() => {
              setSeatBookingModalOpen(true);
            }}
          >
            Book Seat
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="ml-auto">
                Columns <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {table
                .getAllColumns()
                .filter((column) => column.getCanHide())
                .map((column) => {
                  return (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      className="capitalize"
                      checked={column.getIsVisible()}
                      onCheckedChange={(value) =>
                        column.toggleVisibility(!!value)
                      }
                    >
                      {column.id}
                    </DropdownMenuCheckboxItem>
                  );
                })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="text-muted-foreground flex-1 text-sm">
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
