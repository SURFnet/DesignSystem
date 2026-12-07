import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-CzXz5-0O.js";import{t as n,xt as r}from"./dist-CYGS2nmy.js";import{t as i}from"./badge-C5V1fuEI.js";import{t as a}from"./badge-DyWwRSBH.js";import{a as o,i as s,n as c,o as l,r as u,s as d,t as f}from"./curve-data-table-CGJz8nMe.js";function p(e){navigator.clipboard?.writeText(e.record.id)}var m,h,g,_,v,y,b;e((()=>{n(),a(),c(),d(),m=t(),h=[{id:`m5gr84i9`,amount:630.44,status:`success`,email:`Michael.MITC@example.com`},{id:`3u1reuv4`,amount:767.5,status:`success`,email:`felicia.reid@example.com`},{id:`derv1ws0`,amount:396.84,status:`processing`,email:`Georgia.Young@example.com`},{id:`5kma53ae`,amount:47512,status:`success`,email:`alma.lawson@example.com`},{id:`bhqecj4p`,amount:275.43,status:`failed`,email:`dolores.chambers@example.com`}],g=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`EUR`}),_=[new o,new s(`status`,`Status`,e=>(0,m.jsx)(i,{variant:{pending:`secondary`,processing:`outline`,success:`success`,failed:`danger`}[e.status],children:e.status})),new l(`email`,`Email`,void 0,{sortable:!0}),new l(`amount`,`Amount`,e=>g.format(e),{sortable:!0,align:`left`}),new u([`Copy payment ID`,`View customer`,`View payment details`])],v={title:`Components/CurveDataTable`,tags:[`a11y-gap`],component:f,parameters:{docs:{description:{component:r.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=18759-269141&t=vT3gKkMDSpQaeqci-0`}},argTypes:{searchColumn:{control:`inline-radio`,options:[`status`,`email`,`amount`,null],description:"The column the search field filters on. `null` hides the search field."},hasColumnFilter:{control:`boolean`,description:`Show the "Columns" menu for hiding and showing columns.`},data:{control:!1},columns:{control:!1}},args:{data:h,columns:_,searchColumn:`email`,hasColumnFilter:!0,onRowActionTriggered:p}},y={parameters:{docs:{source:{code:`const columns: ICurveDataTableColumn[] = [
  new CurveDataTableSelectionColumn(),
  new CurveDataTableCustomColumn('status', 'Status', (payment) => {
    const variants = {
      pending: 'secondary',
      processing: 'outline',
      success: 'success',
      failed: 'danger',
    } as const;

    return <Badge variant={variants[payment.status]}>{payment.status}</Badge>;
  }),
  new CurveDataTableStringColumn('email', 'Email', undefined, {sortable: true}),
  new CurveDataTableStringColumn<number>('amount', 'Amount', (value) => currency.format(value), {align: 'left'}),
  new CurveDataTableActionColumn(['Copy payment ID', 'View customer', 'View payment details']),
];

<CurveDataTable
  data={payments}
  columns={columns}
  searchColumn="email"
  onRowActionTriggered={(event) => navigator.clipboard.writeText(event.record.id)}
/>`}}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`const columns: ICurveDataTableColumn[] = [
  new CurveDataTableSelectionColumn(),
  new CurveDataTableCustomColumn('status', 'Status', (payment) => {
    const variants = {
      pending: 'secondary',
      processing: 'outline',
      success: 'success',
      failed: 'danger',
    } as const;

    return <Badge variant={variants[payment.status]}>{payment.status}</Badge>;
  }),
  new CurveDataTableStringColumn('email', 'Email', undefined, {sortable: true}),
  new CurveDataTableStringColumn<number>('amount', 'Amount', (value) => currency.format(value), {align: 'left'}),
  new CurveDataTableActionColumn(['Copy payment ID', 'View customer', 'View payment details']),
];

<CurveDataTable
  data={payments}
  columns={columns}
  searchColumn="email"
  onRowActionTriggered={(event) => navigator.clipboard.writeText(event.record.id)}
/>\`
      }
    }
  }
}`,...y.parameters?.docs?.source},description:{story:`Full table: filter input, column-visibility toggle, row selection, sortable Email column,
right-aligned Amount, row actions, and Previous/Next pagination.
NOTE:
- Filtering on amount currently does not work, because the search compares text.
- Cells can't take extra CSS classes yet (for example to change text case). Numbers are
  right-aligned automatically.
- Each column has one type, so a column with an image and text together isn't supported.`,...y.parameters?.docs?.description}}},b=[`Default`]}))();export{y as Default,b as __namedExportsOrder,v as default};