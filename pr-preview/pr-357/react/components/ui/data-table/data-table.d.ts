import { RowData } from '@tanstack/react-table';
import { DataTable, DataTableColumnDef } from './use-data-table';
import * as React from '../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react';
interface DataTableToolbarProps extends React.ComponentProps<'div'> {
}
declare function DataTableToolbar({ className, ...props }: DataTableToolbarProps): React.JSX.Element;
interface DataTableContentProps<TData extends RowData> extends React.ComponentProps<'div'> {
    table: DataTable<TData>;
    columns: DataTableColumnDef<TData>[];
    /** Content shown in the body when there are no rows. */
    noResultsLabel?: React.ReactNode;
}
declare function DataTableContent<TData extends RowData>({ table, columns, noResultsLabel: noResultsLabelProp, className, ...props }: DataTableContentProps<TData>): React.JSX.Element;
interface DataTablePaginationProps<TData extends RowData> extends React.ComponentProps<'div'> {
    table: DataTable<TData>;
    /** Label for the "previous page" button. */
    previousLabel?: React.ReactNode;
    /** Label for the "next page" button. */
    nextLabel?: React.ReactNode;
    /** Builds the selection-summary text from the selected and total row counts. */
    selectionLabel?: (selectedCount: number, totalCount: number) => React.ReactNode;
}
declare function DataTablePagination<TData extends RowData>({ table, previousLabel: previousLabelProp, nextLabel: nextLabelProp, selectionLabel, className, ...props }: DataTablePaginationProps<TData>): React.JSX.Element;
export { DataTableContent, DataTablePagination, DataTableToolbar, type DataTableContentProps, type DataTablePaginationProps, type DataTableToolbarProps, };
