import { ColumnDef, ColumnFiltersState, PaginationState, ReactTable, RowData, SortingState, ColumnVisibilityState } from '@tanstack/react-table';
/**
 * The TanStack Table features every Curve data table uses. The filter and sort functions are
 * the ones TanStack's `'auto'` mode picks from, so columns sort and filter like they did in v8.
 */
declare const dataTableFeatures: {
    columnFilteringFeature: import('@tanstack/react-table').TableFeature;
    columnVisibilityFeature: import('@tanstack/react-table').TableFeature;
    rowPaginationFeature: import('@tanstack/react-table').TableFeature;
    rowSelectionFeature: import('@tanstack/react-table').TableFeature;
    rowSortingFeature: import('@tanstack/react-table').TableFeature;
    filteredRowModel: (table: import('@tanstack/react-table').Table<any, any>) => () => import('@tanstack/react-table').RowModel<any, any>;
    sortedRowModel: (table: import('@tanstack/react-table').Table<any, any>) => () => import('@tanstack/react-table').RowModel<any, any>;
    paginatedRowModel: (table: import('@tanstack/react-table').Table<any, any>) => () => import('@tanstack/react-table').RowModel<any, any>;
    filterFns: {
        arrIncludes: import('@tanstack/react-table').CreatedFilterFn<any, any>;
        equals: import('@tanstack/react-table').CreatedFilterFn<any, any>;
        inDateRange: import('@tanstack/react-table').CreatedFilterFn<any, any>;
        inNumberRange: import('@tanstack/react-table').CreatedFilterFn<any, any>;
        includesString: import('@tanstack/react-table').CreatedFilterFn<any, any>;
        weakEquals: import('@tanstack/react-table').CreatedFilterFn<any, any>;
    };
    sortFns: {
        alphanumeric: import('@tanstack/react-table').CreatedSortFn<any, any>;
        basic: import('@tanstack/react-table').CreatedSortFn<any, any>;
        datetime: import('@tanstack/react-table').CreatedSortFn<any, any>;
        text: import('@tanstack/react-table').CreatedSortFn<any, any>;
    };
};
type DataTableFeatures = typeof dataTableFeatures;
/** A column definition for a Curve data table. */
type DataTableColumnDef<TData extends RowData, TValue = unknown> = ColumnDef<DataTableFeatures, TData, TValue>;
/** The table instance `useDataTable` returns. */
type DataTable<TData extends RowData> = ReactTable<DataTableFeatures, TData>;
interface UseDataTableOptions<TData extends RowData> {
    data: TData[];
    columns: DataTableColumnDef<TData>[];
    initialSorting?: SortingState;
    initialColumnFilters?: ColumnFiltersState;
    initialColumnVisibility?: ColumnVisibilityState;
    initialPagination?: PaginationState;
}
declare function useDataTable<TData extends RowData>({ data, columns, initialSorting, initialColumnFilters, initialColumnVisibility, initialPagination, }: UseDataTableOptions<TData>): DataTable<TData>;
export { dataTableFeatures, useDataTable, type DataTable, type DataTableColumnDef, type DataTableFeatures, type UseDataTableOptions, };
