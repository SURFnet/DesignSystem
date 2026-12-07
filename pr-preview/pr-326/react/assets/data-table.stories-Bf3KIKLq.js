import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-DysCFSyU.js";import{Ct as n,t as r}from"./dist-CtsYJBUZ.js";import{pt as i,t as a,zt as o}from"./index.es-BWGCw8Yp.js";import{t as s}from"./button-CyjEOeps.js";import{t as c}from"./button-BgwVkBnb.js";import{t as l}from"./input-DSzXiRKe.js";import{t as u}from"./input-Ce4DNLDG.js";import{t as d}from"./checkbox-CH5C0Smp2.js";import{t as f}from"./checkbox-BE_HmcGH.js";import{a as p,i as m,n as h,o as g,r as _,t as v}from"./use-data-table-BzVbuEaY.js";import{a as y,i as b,l as x,n as S,o as C,r as w,s as T,t as E}from"./dropdown-menu-6Rso36Fv.js";import{t as D}from"./dropdown-menu-ha6aFggE.js";var O,k,A,j,M,N,P,F;e((()=>{r(),a(),c(),f(),D(),u(),g(),v(),O=t(),k=[{id:`m5gr84i9`,amount:630.44,status:`success`,email:`michael.mitc@example.com`},{id:`3u1reuv4`,amount:767.5,status:`success`,email:`felicia.reid@example.com`},{id:`derv1ws0`,amount:396.84,status:`processing`,email:`georgia.young@example.com`},{id:`5kma53ae`,amount:475.22,status:`success`,email:`alma.lawson@example.com`},{id:`bhqecj4p`,amount:275.43,status:`failed`,email:`dolores.chambers@example.com`}],A=[{id:`select`,header:({table:e})=>(0,O.jsx)(d,{checked:e.getIsAllPageRowsSelected(),indeterminate:e.getIsSomePageRowsSelected()&&!e.getIsAllPageRowsSelected(),onCheckedChange:t=>e.toggleAllPageRowsSelected(!!t),"aria-label":`Select all`}),cell:({row:e})=>(0,O.jsx)(d,{checked:e.getIsSelected(),onCheckedChange:t=>e.toggleSelected(!!t),"aria-label":`Select row`}),enableSorting:!1,enableHiding:!1},{accessorKey:`status`,header:`Status`,cell:({row:e})=>(0,O.jsx)(`span`,{className:`capitalize`,children:e.getValue(`status`)})},{accessorKey:`email`,header:({column:e})=>(0,O.jsxs)(s,{variant:`ghost`,size:`sm`,onClick:()=>e.toggleSorting(e.getIsSorted()===`asc`),children:[`Email`,(0,O.jsx)(o,{"data-icon":`inline-end`})]}),cell:({row:e})=>(0,O.jsx)(`span`,{className:`lowercase`,children:e.getValue(`email`)})},{accessorKey:`amount`,header:()=>(0,O.jsx)(`div`,{className:`text-right`,children:`Amount`}),cell:({row:e})=>{let t=parseFloat(e.getValue(`amount`));return(0,O.jsx)(`div`,{className:`text-right font-medium`,children:new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`EUR`}).format(t)})}},{id:`actions`,enableHiding:!1,cell:({row:e})=>{let t=e.original;return(0,O.jsxs)(E,{children:[(0,O.jsx)(x,{render:(0,O.jsx)(s,{variant:`ghost`,size:`icon-sm`,"aria-label":`Open menu`,children:(0,O.jsx)(i,{})})}),(0,O.jsxs)(w,{align:`end`,children:[(0,O.jsxs)(b,{children:[(0,O.jsx)(C,{children:`Actions`}),(0,O.jsx)(y,{onClick:()=>navigator.clipboard.writeText(t.id),children:`Copy payment ID`})]}),(0,O.jsx)(T,{}),(0,O.jsx)(y,{children:`View customer`}),(0,O.jsx)(y,{children:`View payment details`})]})]})}}],j={title:`Components/DataTable`,tags:[`a11y-gap`],parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=18759-269141&t=vT3gKkMDSpQaeqci-0`}}},M={parameters:{docs:{source:{code:`function PaymentTable() {
  const table = useDataTable({ data, columns });
  const emailCol = table.getColumn('email');

  return (
    <div className="w-full">
      <DataTableToolbar>
        <Input
          placeholder="Filter emails…"
          value={(emailCol?.getFilterValue() as string) ?? ''}
          onChange={(e) => emailCol?.setFilterValue(e.target.value)}
          className="max-w-sm"
        />
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="outline" className="ml-auto">
                Columns
              </Button>
            }
          />
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((col) => col.getCanHide())
              .map((col) => (
                <DropdownMenuCheckboxItem
                  key={col.id}
                  className="capitalize"
                  checked={col.getIsVisible()}
                  onCheckedChange={(value) => col.toggleVisibility(!!value)}
                >
                  {col.id}
                </DropdownMenuCheckboxItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </DataTableToolbar>
      <DataTableContent table={table} columns={columns} />
      <DataTablePagination table={table} />
    </div>
  );
}`}}},render:()=>{function e(){let e=h({data:k,columns:A}),t=e.getColumn(`email`);return(0,O.jsxs)(`div`,{className:`w-full`,children:[(0,O.jsxs)(p,{children:[(0,O.jsx)(l,{placeholder:`Filter emails…`,value:t?.getFilterValue()??``,onChange:e=>t?.setFilterValue(e.target.value),className:`max-w-sm`}),(0,O.jsxs)(E,{children:[(0,O.jsx)(x,{render:(0,O.jsx)(s,{variant:`outline`,className:`ml-auto`,children:`Columns`})}),(0,O.jsx)(w,{align:`end`,children:e.getAllColumns().filter(e=>e.getCanHide()).map(e=>(0,O.jsx)(S,{className:`capitalize`,checked:e.getIsVisible(),onCheckedChange:t=>e.toggleVisibility(!!t),children:e.id},e.id))})]})]}),(0,O.jsx)(_,{table:e,columns:A}),(0,O.jsx)(m,{table:e})]})}return(0,O.jsx)(e,{})}},N={parameters:{docs:{source:{code:`function EmptyTable() {
  const table = useDataTable({ data: [], columns });
  return (
    <div className="w-full">
      <DataTableContent table={table} columns={columns} noResultsLabel="No payments found." />
    </div>
  );
}`}}},render:()=>{function e(){return(0,O.jsx)(`div`,{className:`w-full`,children:(0,O.jsx)(_,{table:h({data:[],columns:A}),columns:A,noResultsLabel:`No payments found.`})})}return(0,O.jsx)(e,{})}},P={parameters:{docs:{source:{code:`function CustomTable() {
  const table = useDataTable({ data, columns });
  return (
    <div className="w-full">
      <DataTableToolbar className="justify-between">
        <span className="font-medium">Recent payments</span>
        <Button size="sm">Export</Button>
      </DataTableToolbar>
      <DataTableContent table={table} columns={columns} />
      <DataTablePagination table={table} />
    </div>
  );
}`}}},render:()=>{function e(){let e=h({data:k,columns:A});return(0,O.jsxs)(`div`,{className:`w-full`,children:[(0,O.jsxs)(p,{className:`justify-between`,children:[(0,O.jsx)(`span`,{className:`font-medium`,children:`Recent payments`}),(0,O.jsx)(s,{size:`sm`,children:`Export`})]}),(0,O.jsx)(_,{table:e,columns:A}),(0,O.jsx)(m,{table:e})]})}return(0,O.jsx)(e,{})}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`function PaymentTable() {
  const table = useDataTable({ data, columns });
  const emailCol = table.getColumn('email');

  return (
    <div className="w-full">
      <DataTableToolbar>
        <Input
          placeholder="Filter emails…"
          value={(emailCol?.getFilterValue() as string) ?? ''}
          onChange={(e) => emailCol?.setFilterValue(e.target.value)}
          className="max-w-sm"
        />
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="outline" className="ml-auto">
                Columns
              </Button>
            }
          />
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((col) => col.getCanHide())
              .map((col) => (
                <DropdownMenuCheckboxItem
                  key={col.id}
                  className="capitalize"
                  checked={col.getIsVisible()}
                  onCheckedChange={(value) => col.toggleVisibility(!!value)}
                >
                  {col.id}
                </DropdownMenuCheckboxItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </DataTableToolbar>
      <DataTableContent table={table} columns={columns} />
      <DataTablePagination table={table} />
    </div>
  );
}\`
      }
    }
  },
  render: () => {
    function PaymentTable() {
      const table = useDataTable({
        data,
        columns
      });
      const emailCol = table.getColumn('email');
      return <div className="w-full">
          <DataTableToolbar>
            <Input placeholder="Filter emails…" value={emailCol?.getFilterValue() as string ?? ''} onChange={e => emailCol?.setFilterValue(e.target.value)} className="max-w-sm" />
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" className="ml-auto">
                    Columns
                  </Button>} />
              <DropdownMenuContent align="end">
                {table.getAllColumns().filter(col => col.getCanHide()).map(col => <DropdownMenuCheckboxItem key={col.id} className="capitalize" checked={col.getIsVisible()} onCheckedChange={value => col.toggleVisibility(!!value)}>
                      {col.id}
                    </DropdownMenuCheckboxItem>)}
              </DropdownMenuContent>
            </DropdownMenu>
          </DataTableToolbar>
          <DataTableContent table={table} columns={columns} />
          <DataTablePagination table={table} />
        </div>;
    }
    return <PaymentTable />;
  }
}`,...M.parameters?.docs?.source},description:{story:`Full table: filter input, column-visibility toggle, row selection, sortable Email
column, right-aligned Amount, row actions, and Previous/Next pagination.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`function EmptyTable() {
  const table = useDataTable({ data: [], columns });
  return (
    <div className="w-full">
      <DataTableContent table={table} columns={columns} noResultsLabel="No payments found." />
    </div>
  );
}\`
      }
    }
  },
  render: () => {
    function EmptyTable() {
      const table = useDataTable({
        data: [],
        columns
      });
      return <div className="w-full">
          <DataTableContent table={table} columns={columns} noResultsLabel="No payments found." />
        </div>;
    }
    return <EmptyTable />;
  }
}`,...N.parameters?.docs?.source},description:{story:`Empty state — no rows to display.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`function CustomTable() {
  const table = useDataTable({ data, columns });
  return (
    <div className="w-full">
      <DataTableToolbar className="justify-between">
        <span className="font-medium">Recent payments</span>
        <Button size="sm">Export</Button>
      </DataTableToolbar>
      <DataTableContent table={table} columns={columns} />
      <DataTablePagination table={table} />
    </div>
  );
}\`
      }
    }
  },
  render: () => {
    function CustomTable() {
      const table = useDataTable({
        data,
        columns
      });
      return <div className="w-full">
          <DataTableToolbar className="justify-between">
            <span className="font-medium">Recent payments</span>
            <Button size="sm">Export</Button>
          </DataTableToolbar>
          <DataTableContent table={table} columns={columns} />
          <DataTablePagination table={table} />
        </div>;
    }
    return <CustomTable />;
  }
}`,...P.parameters?.docs?.source},description:{story:`Custom toolbar layout: heading on the left, action button on the right.`,...P.parameters?.docs?.description}}},F=[`Default`,`Empty`,`CustomToolbar`]}))();export{P as CustomToolbar,M as Default,N as Empty,F as __namedExportsOrder,j as default};