import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-C3SDKb83.js";import{Zt as n,t as r}from"./dist-CYGS2nmy.js";import{i,o as a,r as o,s,t as c}from"./card-DjtIeI61.js";import{t as l}from"./card-RA15hAe2.js";import{n as u,t as d}from"./aspect-ratio-m4EYFv-2.js";var f,p,m,h,g,_;e((()=>{r(),l(),u(),f=t(),p={title:`Components/AspectRatio`,component:d,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=17079-164406&t=vT3gKkMDSpQaeqci-4`}},argTypes:{ratio:{control:`number`,description:`Width / height ratio the content is constrained to.`}},args:{ratio:16/9}},m={render:e=>(0,f.jsx)(d,{...e,className:`w-80 overflow-hidden rounded-lg bg-background-base`,children:(0,f.jsx)(`img`,{src:`https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80`,alt:`Mountain landscape`,className:`size-full object-cover`})})},h={parameters:{controls:{disable:!0}},render:()=>(0,f.jsx)(`div`,{className:`flex flex-wrap gap-4`,children:[{ratio:1,label:`Square — 1/1`},{ratio:4/3,label:`Standard — 4/3`},{ratio:16/9,label:`Widescreen — 16/9`},{ratio:21/9,label:`Ultrawide — 21/9`}].map(({ratio:e,label:t})=>(0,f.jsxs)(`figure`,{className:`w-40`,children:[(0,f.jsx)(d,{ratio:e,className:`overflow-hidden rounded-lg bg-background-base`,children:(0,f.jsx)(`img`,{src:`https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80`,alt:t,className:`size-full object-cover`})}),(0,f.jsx)(`figcaption`,{className:`mt-1 text-center text-xs text-foreground-subtle`,children:t})]},t))})},g={render:e=>(0,f.jsxs)(c,{className:`w-80`,children:[(0,f.jsxs)(a,{children:[(0,f.jsx)(s,{children:`Mountain sunrise`}),(0,f.jsx)(i,{children:`A 16/9 image constrained by AspectRatio.`})]}),(0,f.jsx)(o,{children:(0,f.jsx)(d,{...e,className:`overflow-hidden rounded-lg bg-background-base`,children:(0,f.jsx)(`img`,{src:`https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80`,alt:`Mountain range at sunrise`,className:`size-full object-cover`})})})]})},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <AspectRatio {...args} className="w-80 overflow-hidden rounded-lg bg-background-base">
      <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80" alt="Mountain landscape" className="size-full object-cover" />
    </AspectRatio>
}`,...m.parameters?.docs?.source},description:{story:"The default aspect ratio — tweak `ratio` via the controls.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap gap-4">
      {([{
      ratio: 1,
      label: 'Square — 1/1'
    }, {
      ratio: 4 / 3,
      label: 'Standard — 4/3'
    }, {
      ratio: 16 / 9,
      label: 'Widescreen — 16/9'
    }, {
      ratio: 21 / 9,
      label: 'Ultrawide — 21/9'
    }] as const).map(({
      ratio,
      label
    }) => <figure key={label} className="w-40">
          <AspectRatio ratio={ratio} className="overflow-hidden rounded-lg bg-background-base">
            <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80" alt={label} className="size-full object-cover" />
          </AspectRatio>
          <figcaption className="mt-1 text-center text-xs text-foreground-subtle">
            {label}
          </figcaption>
        </figure>)}
    </div>
}`,...h.parameters?.docs?.source},description:{story:`Common ratios side by side, each constraining the same photo.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <Card className="w-80">
      <CardHeader>
        <CardTitle>Mountain sunrise</CardTitle>
        <CardDescription>A 16/9 image constrained by AspectRatio.</CardDescription>
      </CardHeader>
      <CardContent>
        <AspectRatio {...args} className="overflow-hidden rounded-lg bg-background-base">
          <img src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80" alt="Mountain range at sunrise" className="size-full object-cover" />
        </AspectRatio>
      </CardContent>
    </Card>
}`,...g.parameters?.docs?.source},description:{story:"Composed inside `Card` — a media block constrained to 16/9 above the copy.",...g.parameters?.docs?.description}}},_=[`Default`,`Ratios`,`InCard`]}))();export{m as Default,g as InCard,h as Ratios,_ as __namedExportsOrder,p as default};