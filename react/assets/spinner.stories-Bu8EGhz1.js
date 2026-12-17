import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-5W083xr5.js";import{_ as n,t as r}from"./dist-Cien0occ.js";import{t as i}from"./button-fhhxdvxw.js";import{t as a}from"./button-BxqxIfiI.js";import{r as o,t as s}from"./card-CoIWv1Gu.js";import{t as c}from"./card-lpB0nafm.js";import{n as l,t as u}from"./spinner-C5COcFa4.js";import{a as d,i as f,r as p,t as m}from"./empty-CyJkhekw.js";import{t as h}from"./empty-hdYp70No.js";var g,_,v,y,b,x,S,C,w;e((()=>{r(),a(),c(),h(),l(),g=t(),_={title:`Components/Spinner`,component:u,tags:[`skip-visual`],parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=184-890`}}},v={render:()=>(0,g.jsx)(u,{})},y={render:()=>(0,g.jsxs)(`div`,{className:`flex flex-wrap items-center gap-4`,children:[(0,g.jsx)(u,{className:`size-6`}),(0,g.jsx)(u,{className:`size-10`})]})},b={render:()=>(0,g.jsxs)(`div`,{className:`flex items-center gap-2 text-sm text-fg-subtle`,children:[(0,g.jsx)(u,{}),`Loading…`]})},x={render:()=>(0,g.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,g.jsxs)(i,{disabled:!0,children:[(0,g.jsx)(u,{"data-icon":`inline-start`}),`Please wait`]}),(0,g.jsx)(i,{variant:`secondary`,size:`icon`,disabled:!0,"aria-label":`Loading`,children:(0,g.jsx)(u,{})})]})},S={render:()=>(0,g.jsx)(s,{className:`w-64`,children:(0,g.jsx)(o,{className:`flex items-center justify-center py-10`,children:(0,g.jsx)(u,{className:`size-6 text-fg-subtle`})})})},C={render:()=>(0,g.jsx)(m,{className:`w-full max-w-sm`,children:(0,g.jsxs)(f,{children:[(0,g.jsx)(d,{children:(0,g.jsx)(u,{className:`size-8`})}),(0,g.jsx)(p,{children:`Fetching your documents…`})]})})},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <Spinner />
}`,...v.parameters?.docs?.source},description:{story:`The default spinner. Its size is 4x the spacing value (1rem).`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap items-center gap-4">
      <Spinner className="size-6" />
      <Spinner className="size-10" />
    </div>
}`,...y.parameters?.docs?.source},description:{story:`You can override the size of the spinner directly by adding a css class that applies width+height.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-2 text-sm text-fg-subtle">
      <Spinner />
      Loading…
    </div>
}`,...b.parameters?.docs?.source},description:{story:`Paired with text, inline, for a lightweight loading message.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap items-center gap-3">
      <Button disabled>
        <Spinner data-icon="inline-start" />
        Please wait
      </Button>
      <Button variant="secondary" size="icon" disabled aria-label="Loading">
        <Spinner />
      </Button>
    </div>
}`,...x.parameters?.docs?.source},description:{story:"Inside a disabled `Button` while an action is in flight.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <Card className="w-64">
      <CardContent className="flex items-center justify-center py-10">
        <Spinner className="size-6 text-fg-subtle" />
      </CardContent>
    </Card>
}`,...S.parameters?.docs?.source},description:{story:"As the sole content of a `Card`, centering the spinner while data loads.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <Empty className="w-full max-w-sm">
      <EmptyHeader>
        <EmptyMedia>
          <Spinner className="size-8" />
        </EmptyMedia>
        <EmptyDescription>Fetching your documents…</EmptyDescription>
      </EmptyHeader>
    </Empty>
}`,...C.parameters?.docs?.source},description:{story:"As the media of an `Empty` state, e.g. while a list is being fetched.",...C.parameters?.docs?.description}}},w=[`Default`,`Sizes`,`WithLabel`,`InButton`,`CardLoading`,`EmptyLoading`]}))();export{S as CardLoading,v as Default,C as EmptyLoading,x as InButton,y as Sizes,b as WithLabel,w as __namedExportsOrder,_ as default};