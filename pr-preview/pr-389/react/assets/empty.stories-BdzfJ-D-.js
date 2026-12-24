import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-CmFOXUG1.js";import{pt as n,t as r}from"./dist-BKVXTq3l.js";import{B as i,Z as a,h as o,t as s,ut as c}from"./index.es-Ltmoyixd.js";import{t as l}from"./button-B9HantH_.js";import{t as u}from"./button-BFczXnTh.js";import{a as d,i as f,n as p,o as m,r as h,s as g,t as _}from"./empty-CZHy5oyM.js";var v,y,b,x,S,C,w,T,E,D,O;e((()=>{s(),r(),u(),g(),v=t(),y={title:`Components/Empty`,component:_,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=18672-1039`}},argTypes:{variant:{control:`inline-radio`,options:n.props.mediaVariants,description:n.props.mediaVariants.map(e=>`\`${e}\` — ${n.docs.mediaVariants[e]}`).join(`

`),table:{defaultValue:{summary:n.defaults.mediaVariants}}},appearance:{control:`inline-radio`,options:n.props.appearances,description:n.props.appearances.map(e=>`\`${e}\` — ${n.docs.appearances[e]}`).join(`

`),table:{defaultValue:{summary:n.defaults.appearances}}}},args:{variant:n.defaults.mediaVariants,appearance:n.defaults.appearances}},b={render:({variant:e,appearance:t})=>(0,v.jsxs)(_,{appearance:t,className:`w-full max-w-sm`,children:[(0,v.jsxs)(f,{children:[(0,v.jsx)(d,{variant:e,title:n.docs.mediaVariants.icon,children:(0,v.jsx)(c,{})}),(0,v.jsx)(m,{children:`No documents yet`}),(0,v.jsx)(h,{children:`Create your first document to get started.`})]}),(0,v.jsx)(p,{children:(0,v.jsxs)(l,{children:[(0,v.jsx)(i,{"data-icon":`inline-start`}),`New document`]})})]})},x={args:{variant:`icon`},render:({variant:e})=>(0,v.jsx)(_,{className:`w-64`,children:(0,v.jsxs)(f,{children:[(0,v.jsx)(d,{variant:e,title:n.docs.mediaVariants.icon,children:(0,v.jsx)(c,{})}),(0,v.jsx)(m,{children:`Icon`})]})})},S={render:({variant:e})=>(0,v.jsx)(_,{className:`w-full max-w-sm`,children:(0,v.jsxs)(f,{children:[(0,v.jsx)(d,{variant:e,children:(0,v.jsx)(a,{className:`size-10`})}),(0,v.jsx)(m,{children:`No results found`}),(0,v.jsx)(h,{children:`Try adjusting your search or filters.`})]})})},C={args:{variant:`icon`},render:({variant:e})=>(0,v.jsxs)(_,{className:`w-full max-w-sm`,children:[(0,v.jsxs)(f,{children:[(0,v.jsx)(d,{variant:e,children:(0,v.jsx)(o,{})}),(0,v.jsx)(m,{children:`Inbox zero`}),(0,v.jsx)(h,{children:`You're all caught up — nothing left to review.`})]}),(0,v.jsx)(p,{children:(0,v.jsxs)(`div`,{className:`flex gap-2`,children:[(0,v.jsx)(l,{variant:`outline`,children:`Import messages`}),(0,v.jsx)(l,{children:`Compose`})]})})]})},w=({variant:e,appearance:t})=>(0,v.jsxs)(_,{appearance:t,className:`w-full max-w-sm`,children:[(0,v.jsxs)(f,{children:[(0,v.jsx)(d,{variant:e,children:(0,v.jsx)(c,{})}),(0,v.jsx)(m,{children:`No documents yet`}),(0,v.jsx)(h,{children:`Create your first document to get started.`})]}),(0,v.jsx)(p,{children:(0,v.jsxs)(l,{children:[(0,v.jsx)(i,{"data-icon":`inline-start`}),`New document`]})})]}),T={args:{variant:`icon`,appearance:`transparent`},render:w},E={args:{variant:`icon`,appearance:`filled`},render:e=>(0,v.jsx)(`div`,{className:`bg-bg-section p-6 rounded-xl`,children:w(e)})},D={args:{variant:`icon`,appearance:`muted`},render:w},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: ({
    variant,
    appearance
  }) => <Empty appearance={appearance} className="w-full max-w-sm">
      <EmptyHeader>
        <EmptyMedia variant={variant} title={emptyContract.docs.mediaVariants.icon}>
          <FolderIcon />
        </EmptyMedia>
        <EmptyTitle>No documents yet</EmptyTitle>
        <EmptyDescription>Create your first document to get started.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>
          <PlusIcon data-icon="inline-start" />
          New document
        </Button>
      </EmptyContent>
    </Empty>
}`,...b.parameters?.docs?.source},description:{story:`A "no documents" state with an icon-badged media, title, description, and a call to action.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'icon'
  },
  render: ({
    variant
  }) => <Empty className="w-64">
      <EmptyHeader>
        <EmptyMedia variant={variant} title={emptyContract.docs.mediaVariants.icon}>
          <FolderIcon />
        </EmptyMedia>
        <EmptyTitle>Icon</EmptyTitle>
      </EmptyHeader>
    </Empty>
}`,...x.parameters?.docs?.source},description:{story:`Icon media variant — adds a rounded badge background.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: ({
    variant
  }) => <Empty className="w-full max-w-sm">
      <EmptyHeader>
        <EmptyMedia variant={variant}>
          <MagnifyingGlassIcon className="size-10" />
        </EmptyMedia>
        <EmptyTitle>No results found</EmptyTitle>
        <EmptyDescription>Try adjusting your search or filters.</EmptyDescription>
      </EmptyHeader>
    </Empty>
}`,...S.parameters?.docs?.source},description:{story:`A "no results" search state — plain media lets a larger illustrative icon sit un-badged.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'icon'
  },
  render: ({
    variant
  }) => <Empty className="w-full max-w-sm">
      <EmptyHeader>
        <EmptyMedia variant={variant}>
          <TrayIcon />
        </EmptyMedia>
        <EmptyTitle>Inbox zero</EmptyTitle>
        <EmptyDescription>You&apos;re all caught up — nothing left to review.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <Button variant="outline">Import messages</Button>
          <Button>Compose</Button>
        </div>
      </EmptyContent>
    </Empty>
}`,...C.parameters?.docs?.source},description:{story:"An empty inbox with two competing actions in `EmptyContent`.",...C.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'icon',
    appearance: 'transparent'
  },
  render: renderAppearance
}`,...T.parameters?.docs?.source},description:{story:`Transparent appearance — no border, no background.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'icon',
    appearance: 'filled'
  },
  render: args => <div className="bg-bg-section p-6 rounded-xl">{renderAppearance(args)}</div>
}`,...E.parameters?.docs?.source},description:{story:`Filled appearance — panel background. Shown on a section background so the panel stands out.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'icon',
    appearance: 'muted'
  },
  render: renderAppearance
}`,...D.parameters?.docs?.source},description:{story:`Muted appearance — subtle section background.`,...D.parameters?.docs?.description}}},O=[`Default`,`MediaVariantIcon`,`NoResults`,`WithMultipleActions`,`AppearanceTransparent`,`AppearanceFilled`,`AppearanceMuted`]}))();export{E as AppearanceFilled,D as AppearanceMuted,T as AppearanceTransparent,b as Default,x as MediaVariantIcon,S as NoResults,C as WithMultipleActions,O as __namedExportsOrder,y as default};