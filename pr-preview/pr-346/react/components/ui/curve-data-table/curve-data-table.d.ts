import { RowData } from '@tanstack/react-table';
import { CurveDataTableRowEvent, ICurveDataTableColumn } from './curve-data-table-columns';
import * as React from '../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react';
interface CurveDataTableProps<TData extends RowData> extends Omit<React.ComponentProps<'div'>, 'children'> {
    data: TData[];
    columns: ICurveDataTableColumn[];
    /** Field name to search on. `null` (the default) hides the search field. */
    searchColumn?: string | null;
    hasColumnFilter?: boolean;
    /** Called when someone picks an action from a row's "⋯" menu. */
    onRowActionTriggered?: (event: CurveDataTableRowEvent<TData>) => void;
}
/**
 * React counterpart of the Angular `curve-data-table`.
 */
declare function CurveDataTable<TData extends RowData>({ data, columns, searchColumn, hasColumnFilter, onRowActionTriggered, className, ...props }: CurveDataTableProps<TData>): React.JSX.Element;
export { CurveDataTable, type CurveDataTableProps };
