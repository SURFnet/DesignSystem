import { ReactNode } from '../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react';
export type CurveDataTableAlignment = 'left' | 'center' | 'right';
export interface CurveDataTableColumnOptions {
    align?: CurveDataTableAlignment;
    sortable?: boolean;
}
/** Base shape of every Curve data table column. */
export interface ICurveDataTableColumn {
    header?: string;
    options?: CurveDataTableColumnOptions;
}
/** A checkbox column for selecting rows, with a "select all" checkbox in the header. */
export declare class CurveDataTableSelectionColumn implements ICurveDataTableColumn {
    header?: string;
}
/** A text column. Numbers are right-aligned automatically. */
export declare class CurveDataTableStringColumn<TFieldType = unknown> implements ICurveDataTableColumn {
    header?: string;
    fieldName: string;
    displayMethod: (fieldValue: TFieldType) => string;
    options: CurveDataTableColumnOptions;
    constructor(fieldName: string, header?: string, displayMethod?: (fieldValue: TFieldType) => string, options?: CurveDataTableColumnOptions);
}
/** A 40×40 image column. Rows without an image URL show a placeholder icon. */
export declare class CurveDataTableImageColumn implements ICurveDataTableColumn {
    header?: string;
    fieldName: string;
    constructor(fieldName: string, header?: string);
}
/** A "⋯" menu per row. Picking an action calls `onRowActionTriggered`. */
export declare class CurveDataTableActionColumn implements ICurveDataTableColumn {
    header?: string;
    actions: string[];
    options: CurveDataTableColumnOptions;
    constructor(actions: string[], header?: string, options?: CurveDataTableColumnOptions);
}
/** What `onRowActionTriggered` receives: the action label and the row's data. */
export interface CurveDataTableRowEvent<TData> {
    action: string;
    record: TData;
}
/** A custom React column that renders a cell using the complete row record. */
export declare class CurveDataTableCustomColumn<TData = unknown> implements ICurveDataTableColumn {
    id: string;
    header: string;
    render: (record: TData) => ReactNode;
    constructor(id: string, header: string, render: (record: TData) => ReactNode);
}
