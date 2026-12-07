import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-DysCFSyU.js";import{pt as n,t as r}from"./dist-CtsYJBUZ.js";import{I as i,h as a,ot as o,q as s,t as c}from"./index.es-BWGCw8Yp.js";import{t as l}from"./button-CyjEOeps.js";import{t as u}from"./button-BgwVkBnb.js";import{a as d,i as f,n as p,o as m,r as h,s as g,t as _}from"./empty-CFZ7rVEH.js";var v,y,b,x,S,C,w,T,E,D,O,k,A;e((()=>{c(),r(),u(),g(),v=t(),y={title:`Components/Empty`,component:_,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=18672-1039`}},argTypes:{variant:{control:`inline-radio`,options:n.props.variants,description:n.props.variants.map(e=>`\`${e}\` — ${n.docs.variants[e]}`).join(`

`),table:{defaultValue:{summary:n.defaults.variants}}},appearance:{control:`inline-radio`,options:n.props.appearances,description:n.props.appearances.map(e=>`\`${e}\` — ${n.docs.appearances[e]}`).join(`

`),table:{defaultValue:{summary:n.defaults.appearances}}}},args:{variant:n.defaults.variants,appearance:n.defaults.appearances}},b={args:{variant:`icon`},render:({variant:e,appearance:t})=>(0,v.jsxs)(_,{appearance:t,className:`w-full max-w-sm`,children:[(0,v.jsxs)(f,{children:[(0,v.jsx)(d,{variant:e,title:n.docs.variants.icon,children:(0,v.jsx)(o,{})}),(0,v.jsx)(m,{children:`No documents yet`}),(0,v.jsx)(h,{children:`Create your first document to get started.`})]}),(0,v.jsx)(p,{children:(0,v.jsxs)(l,{children:[(0,v.jsx)(i,{"data-icon":`inline-start`}),`New document`]})})]})},x={args:{variant:`default`},render:({variant:e})=>(0,v.jsx)(_,{className:`w-64`,children:(0,v.jsxs)(f,{children:[(0,v.jsx)(d,{variant:e,title:n.docs.variants.default,children:(0,v.jsx)(o,{className:`size-10`})}),(0,v.jsx)(m,{children:`Default`})]})})},S={args:{variant:`icon`},render:({variant:e})=>(0,v.jsx)(_,{className:`w-64`,children:(0,v.jsxs)(f,{children:[(0,v.jsx)(d,{variant:e,title:n.docs.variants.icon,children:(0,v.jsx)(o,{})}),(0,v.jsx)(m,{children:`Icon`})]})})},C={render:({variant:e})=>(0,v.jsx)(_,{className:`w-full max-w-sm`,children:(0,v.jsxs)(f,{children:[(0,v.jsx)(d,{variant:e,children:(0,v.jsx)(s,{className:`size-10`})}),(0,v.jsx)(m,{children:`No results found`}),(0,v.jsx)(h,{children:`Try adjusting your search or filters.`})]})})},w={args:{variant:`icon`},render:({variant:e})=>(0,v.jsxs)(_,{className:`w-full max-w-sm`,children:[(0,v.jsxs)(f,{children:[(0,v.jsx)(d,{variant:e,children:(0,v.jsx)(a,{})}),(0,v.jsx)(m,{children:`Inbox zero`}),(0,v.jsx)(h,{children:`You're all caught up — nothing left to review.`})]}),(0,v.jsx)(p,{children:(0,v.jsxs)(`div`,{className:`flex gap-2`,children:[(0,v.jsx)(l,{variant:`outline`,children:`Import messages`}),(0,v.jsx)(l,{children:`Compose`})]})})]})},T=({variant:e,appearance:t})=>(0,v.jsxs)(_,{appearance:t,className:`w-full max-w-sm`,children:[(0,v.jsxs)(f,{children:[(0,v.jsx)(d,{variant:e,children:(0,v.jsx)(o,{})}),(0,v.jsx)(m,{children:`No documents yet`}),(0,v.jsx)(h,{children:`Create your first document to get started.`})]}),(0,v.jsx)(p,{children:(0,v.jsxs)(l,{children:[(0,v.jsx)(i,{"data-icon":`inline-start`}),`New document`]})})]}),E={args:{variant:`icon`,appearance:`transparent`},render:T},D={args:{variant:`icon`,appearance:`boxed`},render:T},O={args:{variant:`icon`,appearance:`filled`},render:e=>(0,v.jsx)(`div`,{className:`bg-background-section p-6 rounded-xl`,children:T(e)})},k={args:{variant:`icon`,appearance:`muted`},render:T},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'icon'
  },
  render: ({
    variant,
    appearance
  }) => <Empty appearance={appearance} className="w-full max-w-sm">
      <EmptyHeader>
        <EmptyMedia variant={variant} title={emptyContract.docs.variants.icon}>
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
    variant: 'default'
  },
  render: ({
    variant
  }) => <Empty className="w-64">
      <EmptyHeader>
        <EmptyMedia variant={variant} title={emptyContract.docs.variants.default}>
          <FolderIcon className="size-10" />
        </EmptyMedia>
        <EmptyTitle>Default</EmptyTitle>
      </EmptyHeader>
    </Empty>
}`,...x.parameters?.docs?.source},description:{story:`Default media variant — renders the media as-is for a custom illustration.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'icon'
  },
  render: ({
    variant
  }) => <Empty className="w-64">
      <EmptyHeader>
        <EmptyMedia variant={variant} title={emptyContract.docs.variants.icon}>
          <FolderIcon />
        </EmptyMedia>
        <EmptyTitle>Icon</EmptyTitle>
      </EmptyHeader>
    </Empty>
}`,...S.parameters?.docs?.source},description:{story:`Icon media variant — adds a rounded badge background.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source},description:{story:`A "no results" search state — plain media lets a larger illustrative icon sit un-badged.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source},description:{story:"An empty inbox with two competing actions in `EmptyContent`.",...w.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'icon',
    appearance: 'transparent'
  },
  render: renderAppearance
}`,...E.parameters?.docs?.source},description:{story:`Transparent appearance — no border, no background.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'icon',
    appearance: 'boxed'
  },
  render: renderAppearance
}`,...D.parameters?.docs?.source},description:{story:`Boxed appearance (default) — dashed border, no background.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'icon',
    appearance: 'filled'
  },
  render: args => <div className="bg-background-section p-6 rounded-xl">{renderAppearance(args)}</div>
}`,...O.parameters?.docs?.source},description:{story:`Filled appearance — panel background. Shown on a section background so the panel stands out.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'icon',
    appearance: 'muted'
  },
  render: renderAppearance
}`,...k.parameters?.docs?.source},description:{story:`Muted appearance — subtle section background.`,...k.parameters?.docs?.description}}},A=[`Default`,`MediaDefault`,`MediaIcon`,`NoResults`,`WithMultipleActions`,`Transparent`,`Boxed`,`Filled`,`Muted`]}))();export{D as Boxed,b as Default,O as Filled,x as MediaDefault,S as MediaIcon,k as Muted,C as NoResults,E as Transparent,w as WithMultipleActions,A as __namedExportsOrder,y as default};