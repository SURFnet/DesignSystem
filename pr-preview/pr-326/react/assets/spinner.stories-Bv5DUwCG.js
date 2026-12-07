import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-DysCFSyU.js";import{_ as n,t as r}from"./dist-CtsYJBUZ.js";import{t as i}from"./button-CyjEOeps.js";import{t as a}from"./button-BgwVkBnb.js";import{r as o,t as s}from"./card-CprFB_T7.js";import{t as c}from"./card-CMbounrZ.js";import{a as l,i as u,r as d,t as f}from"./empty-CFZ7rVEH.js";import{n as p,r as m,t as h}from"./spinner-Dx33Ea12.js";var g,_,v,y,b,x,S,C,w;e((()=>{r(),a(),c(),m(),p(),g=t(),_={title:`Components/Spinner`,component:h,tags:[`skip-visual`],parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=184-890`}}},v={render:()=>(0,g.jsx)(h,{})},y={render:()=>(0,g.jsxs)(`div`,{className:`flex flex-wrap items-center gap-4`,children:[(0,g.jsx)(h,{className:`size-6`}),(0,g.jsx)(h,{className:`size-10`})]})},b={render:()=>(0,g.jsxs)(`div`,{className:`flex items-center gap-2 text-sm text-foreground-subtle`,children:[(0,g.jsx)(h,{}),`Loading…`]})},x={render:()=>(0,g.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,g.jsxs)(i,{disabled:!0,children:[(0,g.jsx)(h,{"data-icon":`inline-start`}),`Please wait`]}),(0,g.jsx)(i,{variant:`secondary`,size:`icon`,disabled:!0,"aria-label":`Loading`,children:(0,g.jsx)(h,{})})]})},S={render:()=>(0,g.jsx)(s,{className:`w-64`,children:(0,g.jsx)(o,{className:`flex items-center justify-center py-10`,children:(0,g.jsx)(h,{className:`size-6 text-foreground-subtle`})})})},C={render:()=>(0,g.jsx)(f,{className:`w-full max-w-sm`,children:(0,g.jsxs)(u,{children:[(0,g.jsx)(l,{children:(0,g.jsx)(h,{className:`size-8`})}),(0,g.jsx)(d,{children:`Fetching your documents…`})]})})},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <Spinner />
}`,...v.parameters?.docs?.source},description:{story:`The default spinner. Its size is 4x the spacing value (1rem).`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap items-center gap-4">
      <Spinner className="size-6" />
      <Spinner className="size-10" />
    </div>
}`,...y.parameters?.docs?.source},description:{story:`You can override the size of the spinner directly by adding a css class that applies width+height.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-2 text-sm text-foreground-subtle">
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
        <Spinner className="size-6 text-foreground-subtle" />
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