"use client";

import * as React from "react";

import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/components/shared/empty-state";
import { cn } from "cn";

export interface Column<T> {
  /** Stable key used as React key and optional header key. */
  key: string;
  header?: string;
  /** Class applied to the <th> for this column. */
  headerClassName?: string;
  /** Class applied to every <td> in this column. */
  cellClassName?: string;
  /** Render the cell value. When omitted, the value is coerced to string. */
  render?: (row: T) => React.ReactNode;
  /** Align cell content right (numbers, actions). */
  align?: "left" | "right";
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  /** Unique key field on each row. */
  rowKey: (row: T) => string;
  loading?: boolean;
  emptyMessage?: string;
  emptyDescription?: string;
}

/**
 * Generic table over any typed row. Handles loading skeletons and empty state.
 * Columns are configured by the caller; no module-specific logic lives here.
 */
export function DataTable<T>({
  data,
  columns,
  rowKey,
  loading = false,
  emptyMessage = "No records found",
  emptyDescription,
}: DataTableProps<T>) {
  if (loading) {
    return (
      <div className="flex flex-col gap-2" aria-busy="true" aria-label="Loading">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </div>
    );
  }

  if (data.length === 0) {
    return <EmptyState title={emptyMessage} description={emptyDescription} />;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          {columns.map((col) => (
            <TableHead
              key={col.key}
              className={cn(col.headerClassName, col.align === "right" && "text-right")}
            >
              {col.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row) => (
          <TableRow key={rowKey(row)}>
            {columns.map((col) => (
              <TableCell
                key={col.key}
                className={cn(
                  col.cellClassName,
                  col.align === "right" && "text-right"
                )}
              >
                {col.render ? col.render(row) : String((row as Record<string, unknown>)[col.key] ?? "")}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}