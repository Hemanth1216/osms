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
import { ArrowUpDown, ChevronDown, Eye, Pencil, Trash } from "lucide-react";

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
import { apiClient } from "../api/api-client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Mode, Seat } from "../types/global-types";
import { Skeleton } from "../ui/skeleton";
import SeatModal from "./seat-modal";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function SeatManagement() {
  const columns: ColumnDef<Seat>[] = [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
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
      accessorKey: "seatNumber",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Seat Number
            <ArrowUpDown />
          </Button>
        );
      },
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("seatNumber")}</div>
      ),
    },
    {
      accessorKey: "floor",
      sortingFn: "basic",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Floor
            <ArrowUpDown />
          </Button>
        );
      },
      cell: ({ row }) => (
        <div className="text-left font-medium">{row.getValue("floor")}</div>
      ),
    },
    {
      accessorKey: "location",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Location
            <ArrowUpDown />
          </Button>
        );
      },
      cell: ({ row }) => {
        return (
          <div className="text-left font-medium">
            {row.getValue("location")}
          </div>
        );
      },
    },
    {
      accessorKey: "status",
      header: () => <div className="text-left">Status</div>,
      cell: ({ row }) => {
        return (
          <div className="text-left font-medium">
            {row.getValue("status") == "Occupied" ? (
              <div className="flex gap-2 items-center">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex size-2 rounded-full bg-red-500"></span>
                </span>{" "}
                Occupied{" "}
              </div>
            ) : (
              <div className="flex gap-2 items-center">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex size-2 rounded-full bg-green-500"></span>
                </span>{" "}
                Avaialble{" "}
              </div>
            )}
          </div>
        );
      },
    },
    {
      header: "Actions",
      cell: (row) => (
        <div className="flex gap-2">
          <Pencil
            className="size-5"
            onClick={() => {
              setOpen(true);
              setMode("Edit");
              setSeatId(row.row.original.id);
            }}
          />
          <Eye
            className="size-5"
            onClick={() => {
              setOpen(true);
              setMode("View");
              setSeatId(row.row.original.id);
            }}
          />
          <Trash
            className={cn(
              "size-5 cursor-pointer",
              row.row.original.status === "Occupied" &&
                "opacity-50 cursor-not-allowed pointer-events-none"
            )}
            onClick={() => deleteSeat(row.row.original.id)}
          />
        </div>
      ),
    },
  ];
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [open, setOpen] = React.useState(false);
  const [mode, setMode] = React.useState<Mode>("Add");
  const [seatId, setSeatId] = React.useState("");
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["seats"],
    queryFn: () => apiClient.get<Seat[]>("seats"),
  });

  const deleteSeatMutation = useMutation({
    mutationFn: (seatId: string) => {
      return apiClient.delete(`seat/${seatId}`);
    },
    onSuccess: () => {
      toast.success("Seat deleted");
      queryClient.invalidateQueries({
        queryKey: ["seats"],
      });
    },
    onError: (error: any) => {
      return toast.error(error.response?.data?.message);
    },
  });

  const { data: emptySeats } = useQuery({
    queryKey: ["emptySeats"],
    queryFn: () => apiClient.get<Seat[]>(`availability/seats/now`),
  });

  const finalSeatsData = React.useMemo<Seat[]>(() => {
    const availableSeatIds = new Set(emptySeats?.map((seat) => seat.id));
    return data && data.length > 0
      ? data.map((row) => ({
          ...row,
          status: availableSeatIds.has(row.id) ? "Available" : "Occupied",
        }))
      : [];
  }, [emptySeats, data]);

  const table = useReactTable({
    data: finalSeatsData ?? [],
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
    setOpen(false);
    queryClient.invalidateQueries({
      queryKey: ["seats"],
    });
    queryClient.invalidateQueries({ queryKey: ["emptySeats"] });
  };

  const deleteSeat = (seatId: string) => {
    deleteSeatMutation.mutate(seatId);
  };

  return isLoading ? (
    <Skeleton className="size-full"></Skeleton>
  ) : (
    <div className="w-full">
      <SeatModal
        open={open}
        onOpenChange={setOpen}
        onCloseAction={closeAddSeatModal}
        mode={mode}
        seatId={seatId}
      ></SeatModal>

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
              setOpen(true);
              setMode("Add");
            }}
          >
            Add Seat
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
