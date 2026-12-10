import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-DJtzIRsB.js";import{W as n,t as r}from"./dist-BPaRlP0H.js";import{t as i}from"./button-eNOf9uG_.js";import{t as a}from"./button-C_J3Jz67.js";import{t as o}from"./input-Bk3z_nvv.js";import{t as s}from"./input-DM9FZhhP.js";import{a as c,i as l,n as u,o as d,r as f,s as p,t as m}from"./popover-CrRj-fPM.js";import{t as h}from"./label-ChNKG5VO.js";import{t as g}from"./label-aaP8xUnE.js";var _,v,y,b,x,S,C,w,T,E,D;e((()=>{r(),a(),s(),g(),p(),_=t(),v={title:`Components/Popover`,component:m,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=193-1388`}},argTypes:{align:{control:`select`,options:[`start`,`center`,`end`],description:`Where the popup is aligned relative to its trigger.`,table:{defaultValue:{summary:`center`}}},side:{control:`select`,options:[`top`,`right`,`bottom`,`left`],description:`Which side of the trigger the popup opens on.`,table:{defaultValue:{summary:`bottom`}}}},args:{align:`center`,side:`bottom`}},y={render:({align:e,side:t,...n})=>(0,_.jsxs)(m,{...n,children:[(0,_.jsx)(d,{render:(0,_.jsx)(i,{variant:`outline`,children:`Open popover`})}),(0,_.jsxs)(u,{align:e,side:t,children:[(0,_.jsxs)(l,{children:[(0,_.jsx)(c,{children:`Dimensions`}),(0,_.jsx)(f,{children:`Set the dimensions for the layer.`})]}),(0,_.jsxs)(`div`,{className:`grid gap-2`,children:[(0,_.jsxs)(`div`,{className:`grid grid-cols-3 items-center gap-4`,children:[(0,_.jsx)(h,{htmlFor:`width`,children:`Width`}),(0,_.jsx)(o,{id:`width`,defaultValue:`100%`,className:`col-span-2 h-8`})]}),(0,_.jsxs)(`div`,{className:`grid grid-cols-3 items-center gap-4`,children:[(0,_.jsx)(h,{htmlFor:`maxWidth`,children:`Max. width`}),(0,_.jsx)(o,{id:`maxWidth`,defaultValue:`300px`,className:`col-span-2 h-8`})]}),(0,_.jsxs)(`div`,{className:`grid grid-cols-3 items-center gap-4`,children:[(0,_.jsx)(h,{htmlFor:`height`,children:`Height`}),(0,_.jsx)(o,{id:`height`,defaultValue:`25px`,className:`col-span-2 h-8`})]})]})]})]})},b={args:{side:`top`},render:({align:e,side:t,...n})=>(0,_.jsx)(`div`,{className:`flex items-center justify-center p-12`,children:(0,_.jsxs)(m,{...n,children:[(0,_.jsx)(d,{render:(0,_.jsx)(i,{variant:`outline`,children:`Top`})}),(0,_.jsx)(u,{align:e,side:t,className:`w-48`,children:(0,_.jsx)(`p`,{className:`text-sm`,children:`Positioned on the top.`})})]})})},x={args:{side:`right`},render:({align:e,side:t,...n})=>(0,_.jsx)(`div`,{className:`flex items-center justify-center p-12`,children:(0,_.jsxs)(m,{...n,children:[(0,_.jsx)(d,{render:(0,_.jsx)(i,{variant:`outline`,children:`Right`})}),(0,_.jsx)(u,{align:e,side:t,className:`w-48`,children:(0,_.jsx)(`p`,{className:`text-sm`,children:`Positioned on the right.`})})]})})},S={args:{side:`bottom`},render:({align:e,side:t,...n})=>(0,_.jsx)(`div`,{className:`flex items-center justify-center p-12`,children:(0,_.jsxs)(m,{...n,children:[(0,_.jsx)(d,{render:(0,_.jsx)(i,{variant:`outline`,children:`Bottom`})}),(0,_.jsx)(u,{align:e,side:t,className:`w-48`,children:(0,_.jsx)(`p`,{className:`text-sm`,children:`Positioned on the bottom.`})})]})})},C={args:{side:`left`},render:({align:e,side:t,...n})=>(0,_.jsx)(`div`,{className:`flex items-center justify-center p-12`,children:(0,_.jsxs)(m,{...n,children:[(0,_.jsx)(d,{render:(0,_.jsx)(i,{variant:`outline`,children:`Left`})}),(0,_.jsx)(u,{align:e,side:t,className:`w-48`,children:(0,_.jsx)(`p`,{className:`text-sm`,children:`Positioned on the left.`})})]})})},w={args:{align:`start`},render:({align:e,side:t,...n})=>(0,_.jsx)(`div`,{className:`flex items-center justify-center p-12`,children:(0,_.jsxs)(m,{...n,children:[(0,_.jsx)(d,{render:(0,_.jsx)(i,{variant:`outline`,children:`Start`})}),(0,_.jsx)(u,{align:e,side:t,className:`w-48`,children:(0,_.jsx)(`p`,{className:`text-sm`,children:`Aligned to start.`})})]})})},T={args:{align:`center`},render:({align:e,side:t,...n})=>(0,_.jsx)(`div`,{className:`flex items-center justify-center p-12`,children:(0,_.jsxs)(m,{...n,children:[(0,_.jsx)(d,{render:(0,_.jsx)(i,{variant:`outline`,children:`Center`})}),(0,_.jsx)(u,{align:e,side:t,className:`w-48`,children:(0,_.jsx)(`p`,{className:`text-sm`,children:`Aligned to center.`})})]})})},E={args:{align:`end`},render:({align:e,side:t,...n})=>(0,_.jsx)(`div`,{className:`flex items-center justify-center p-12`,children:(0,_.jsxs)(m,{...n,children:[(0,_.jsx)(d,{render:(0,_.jsx)(i,{variant:`outline`,children:`End`})}),(0,_.jsx)(u,{align:e,side:t,className:`w-48`,children:(0,_.jsx)(`p`,{className:`text-sm`,children:`Aligned to end.`})})]})})},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: ({
    align,
    side,
    ...args
  }) => <Popover {...args}>
      <PopoverTrigger render={<Button variant="outline">Open popover</Button>} />
      <PopoverContent align={align} side={side}>
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
        </PopoverHeader>
        <div className="grid gap-2">
          <div className="grid grid-cols-3 items-center gap-4">
            <Label htmlFor="width">Width</Label>
            <Input id="width" defaultValue="100%" className="col-span-2 h-8" />
          </div>
          <div className="grid grid-cols-3 items-center gap-4">
            <Label htmlFor="maxWidth">Max. width</Label>
            <Input id="maxWidth" defaultValue="300px" className="col-span-2 h-8" />
          </div>
          <div className="grid grid-cols-3 items-center gap-4">
            <Label htmlFor="height">Height</Label>
            <Input id="height" defaultValue="25px" className="col-span-2 h-8" />
          </div>
        </div>
      </PopoverContent>
    </Popover>
}`,...y.parameters?.docs?.source},description:{story:`A composed popover with a header, description, and a small form.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    side: 'top'
  },
  render: ({
    align,
    side,
    ...args
  }) => <div className="flex items-center justify-center p-12">
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline">Top</Button>} />
        <PopoverContent align={align} side={side} className="w-48">
          <p className="text-sm">Positioned on the top.</p>
        </PopoverContent>
      </Popover>
    </div>
}`,...b.parameters?.docs?.source},description:{story:`The popup can open above the trigger.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    side: 'right'
  },
  render: ({
    align,
    side,
    ...args
  }) => <div className="flex items-center justify-center p-12">
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline">Right</Button>} />
        <PopoverContent align={align} side={side} className="w-48">
          <p className="text-sm">Positioned on the right.</p>
        </PopoverContent>
      </Popover>
    </div>
}`,...x.parameters?.docs?.source},description:{story:`The popup can open to the right of the trigger.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    side: 'bottom'
  },
  render: ({
    align,
    side,
    ...args
  }) => <div className="flex items-center justify-center p-12">
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline">Bottom</Button>} />
        <PopoverContent align={align} side={side} className="w-48">
          <p className="text-sm">Positioned on the bottom.</p>
        </PopoverContent>
      </Popover>
    </div>
}`,...S.parameters?.docs?.source},description:{story:`The popup can open below the trigger.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    side: 'left'
  },
  render: ({
    align,
    side,
    ...args
  }) => <div className="flex items-center justify-center p-12">
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline">Left</Button>} />
        <PopoverContent align={align} side={side} className="w-48">
          <p className="text-sm">Positioned on the left.</p>
        </PopoverContent>
      </Popover>
    </div>
}`,...C.parameters?.docs?.source},description:{story:`The popup can open to the left of the trigger.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    align: 'start'
  },
  render: ({
    align,
    side,
    ...args
  }) => <div className="flex items-center justify-center p-12">
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline">Start</Button>} />
        <PopoverContent align={align} side={side} className="w-48">
          <p className="text-sm">Aligned to start.</p>
        </PopoverContent>
      </Popover>
    </div>
}`,...w.parameters?.docs?.source},description:{story:`The popup can align to the start of the trigger.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    align: 'center'
  },
  render: ({
    align,
    side,
    ...args
  }) => <div className="flex items-center justify-center p-12">
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline">Center</Button>} />
        <PopoverContent align={align} side={side} className="w-48">
          <p className="text-sm">Aligned to center.</p>
        </PopoverContent>
      </Popover>
    </div>
}`,...T.parameters?.docs?.source},description:{story:`The popup can align to the center of the trigger.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    align: 'end'
  },
  render: ({
    align,
    side,
    ...args
  }) => <div className="flex items-center justify-center p-12">
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline">End</Button>} />
        <PopoverContent align={align} side={side} className="w-48">
          <p className="text-sm">Aligned to end.</p>
        </PopoverContent>
      </Popover>
    </div>
}`,...E.parameters?.docs?.source},description:{story:`The popup can align to the end of the trigger.`,...E.parameters?.docs?.description}}},D=[`Default`,`SideTop`,`SideRight`,`SideBottom`,`SideLeft`,`AlignStart`,`AlignCenter`,`AlignEnd`]}))();export{T as AlignCenter,E as AlignEnd,w as AlignStart,y as Default,S as SideBottom,C as SideLeft,x as SideRight,b as SideTop,D as __namedExportsOrder,v as default};