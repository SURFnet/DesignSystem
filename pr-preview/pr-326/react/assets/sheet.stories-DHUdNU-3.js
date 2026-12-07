import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-BW-BsKvl.js";import{A as n,t as r}from"./dist-CYGS2nmy.js";import{t as i}from"./button-CWs_dKB0.js";import{t as a}from"./button-Bn8iPJn_.js";import{t as o}from"./input-B6jeyK10.js";import{t as s}from"./input-C5c1iT8l.js";import{t as c}from"./label-xK7HsfHd.js";import{t as l}from"./label-CPBgq2FF.js";import{a as u,c as d,i as f,l as p,n as m,o as h,r as g,s as _,t as v}from"./sheet-BDwmB4WP.js";var y,b,x,S,C,w,T,E,D;e((()=>{r(),a(),s(),l(),p(),y=t(),b={title:`Components/Sheet`,component:v,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=216-3314`}},argTypes:{side:{control:`inline-radio`,options:n.props.sides,description:n.props.sides.map(e=>`\`${e}\` — ${n.docs.sides[e]}`).join(`

`),table:{defaultValue:{summary:n.defaults.sides}}},showCloseButton:{control:`boolean`,description:`Show the close icon in the corner of the sheet.`,table:{defaultValue:{summary:`true`}}}},args:{side:n.defaults.sides,showCloseButton:!0}},x={render:({side:e,showCloseButton:t,...n})=>(0,y.jsxs)(v,{...n,children:[(0,y.jsx)(d,{render:(0,y.jsx)(i,{variant:`outline`,children:`Edit profile`})}),(0,y.jsxs)(g,{side:e,showCloseButton:t,children:[(0,y.jsxs)(h,{children:[(0,y.jsx)(_,{children:`Edit profile`}),(0,y.jsx)(f,{children:`Make changes to your profile here. Click save when you're done.`})]}),(0,y.jsxs)(`div`,{className:`grid gap-4 px-4`,children:[(0,y.jsxs)(`div`,{className:`grid gap-2`,children:[(0,y.jsx)(c,{htmlFor:`sheet-name`,children:`Name`}),(0,y.jsx)(o,{id:`sheet-name`,defaultValue:`Pedro Duarte`})]}),(0,y.jsxs)(`div`,{className:`grid gap-2`,children:[(0,y.jsx)(c,{htmlFor:`sheet-username`,children:`Username`}),(0,y.jsx)(o,{id:`sheet-username`,defaultValue:`@peduarte`})]})]}),(0,y.jsxs)(u,{children:[(0,y.jsx)(i,{type:`submit`,children:`Save changes`}),(0,y.jsx)(m,{render:(0,y.jsx)(i,{variant:`outline`,children:`Cancel`})})]})]})]})},S={args:{showCloseButton:!1},render:({side:e,showCloseButton:t,...n})=>(0,y.jsxs)(v,{...n,children:[(0,y.jsx)(d,{render:(0,y.jsx)(i,{variant:`outline`,children:`Show terms`})}),(0,y.jsxs)(g,{side:e,showCloseButton:t,children:[(0,y.jsxs)(h,{children:[(0,y.jsx)(_,{children:`Terms of service`}),(0,y.jsx)(f,{children:`Please read and accept our terms of service before continuing.`})]}),(0,y.jsx)(u,{children:(0,y.jsx)(m,{render:(0,y.jsx)(i,{variant:`outline`,children:`Close`})})})]})]})},C={args:{side:`top`},render:({side:e,showCloseButton:t,...n})=>(0,y.jsxs)(v,{...n,children:[(0,y.jsx)(d,{render:(0,y.jsx)(i,{variant:`outline`,children:`Top`})}),(0,y.jsxs)(g,{side:e,showCloseButton:t,children:[(0,y.jsxs)(h,{children:[(0,y.jsx)(_,{children:`Top sheet`}),(0,y.jsx)(f,{children:`Slides in from the top of the screen.`})]}),(0,y.jsx)(u,{children:(0,y.jsx)(m,{render:(0,y.jsx)(i,{variant:`outline`,children:`Close`})})})]})]})},w={args:{side:`right`},render:({side:e,showCloseButton:t,...n})=>(0,y.jsxs)(v,{...n,children:[(0,y.jsx)(d,{render:(0,y.jsx)(i,{variant:`outline`,children:`Right`})}),(0,y.jsxs)(g,{side:e,showCloseButton:t,children:[(0,y.jsxs)(h,{children:[(0,y.jsx)(_,{children:`Right sheet`}),(0,y.jsx)(f,{children:`Slides in from the right of the screen.`})]}),(0,y.jsx)(u,{children:(0,y.jsx)(m,{render:(0,y.jsx)(i,{variant:`outline`,children:`Close`})})})]})]})},T={args:{side:`bottom`},render:({side:e,showCloseButton:t,...n})=>(0,y.jsxs)(v,{...n,children:[(0,y.jsx)(d,{render:(0,y.jsx)(i,{variant:`outline`,children:`Bottom`})}),(0,y.jsxs)(g,{side:e,showCloseButton:t,children:[(0,y.jsxs)(h,{children:[(0,y.jsx)(_,{children:`Bottom sheet`}),(0,y.jsx)(f,{children:`Slides in from the bottom of the screen.`})]}),(0,y.jsx)(u,{children:(0,y.jsx)(m,{render:(0,y.jsx)(i,{variant:`outline`,children:`Close`})})})]})]})},E={args:{side:`left`},render:({side:e,showCloseButton:t,...n})=>(0,y.jsxs)(v,{...n,children:[(0,y.jsx)(d,{render:(0,y.jsx)(i,{variant:`outline`,children:`Left`})}),(0,y.jsxs)(g,{side:e,showCloseButton:t,children:[(0,y.jsxs)(h,{children:[(0,y.jsx)(_,{children:`Left sheet`}),(0,y.jsx)(f,{children:`Slides in from the left of the screen.`})]}),(0,y.jsx)(u,{children:(0,y.jsx)(m,{render:(0,y.jsx)(i,{variant:`outline`,children:`Close`})})})]})]})},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: ({
    side,
    showCloseButton,
    ...args
  }) => <Sheet {...args}>
      <SheetTrigger render={<Button variant="outline">Edit profile</Button>} />
      <SheetContent side={side} showCloseButton={showCloseButton}>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 px-4">
          <div className="grid gap-2">
            <Label htmlFor="sheet-name">Name</Label>
            <Input id="sheet-name" defaultValue="Pedro Duarte" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="sheet-username">Username</Label>
            <Input id="sheet-username" defaultValue="@peduarte" />
          </div>
        </div>
        <SheetFooter>
          <Button type="submit">Save changes</Button>
          <SheetClose render={<Button variant="outline">Cancel</Button>} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
}`,...x.parameters?.docs?.source},description:{story:`A composed sheet with a trigger, a form, and a footer action — slides in from the right.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    showCloseButton: false
  },
  render: ({
    side,
    showCloseButton,
    ...args
  }) => <Sheet {...args}>
      <SheetTrigger render={<Button variant="outline">Show terms</Button>} />
      <SheetContent side={side} showCloseButton={showCloseButton}>
        <SheetHeader>
          <SheetTitle>Terms of service</SheetTitle>
          <SheetDescription>
            Please read and accept our terms of service before continuing.
          </SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose render={<Button variant="outline">Close</Button>} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
}`,...S.parameters?.docs?.source},description:{story:"`showCloseButton={false}` on `SheetContent` hides the corner close icon — pair it with an\nexplicit `SheetClose` action in the footer so the user still has a way to dismiss.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    side: 'top'
  },
  render: ({
    side,
    showCloseButton,
    ...args
  }) => <Sheet {...args}>
      <SheetTrigger render={<Button variant="outline">Top</Button>} />
      <SheetContent side={side} showCloseButton={showCloseButton}>
        <SheetHeader>
          <SheetTitle>Top sheet</SheetTitle>
          <SheetDescription>Slides in from the top of the screen.</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose render={<Button variant="outline">Close</Button>} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
}`,...C.parameters?.docs?.source},description:{story:`The sheet slides in from the top of the screen.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    side: 'right'
  },
  render: ({
    side,
    showCloseButton,
    ...args
  }) => <Sheet {...args}>
      <SheetTrigger render={<Button variant="outline">Right</Button>} />
      <SheetContent side={side} showCloseButton={showCloseButton}>
        <SheetHeader>
          <SheetTitle>Right sheet</SheetTitle>
          <SheetDescription>Slides in from the right of the screen.</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose render={<Button variant="outline">Close</Button>} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
}`,...w.parameters?.docs?.source},description:{story:`The sheet slides in from the right of the screen.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    side: 'bottom'
  },
  render: ({
    side,
    showCloseButton,
    ...args
  }) => <Sheet {...args}>
      <SheetTrigger render={<Button variant="outline">Bottom</Button>} />
      <SheetContent side={side} showCloseButton={showCloseButton}>
        <SheetHeader>
          <SheetTitle>Bottom sheet</SheetTitle>
          <SheetDescription>Slides in from the bottom of the screen.</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose render={<Button variant="outline">Close</Button>} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
}`,...T.parameters?.docs?.source},description:{story:`The sheet slides in from the bottom of the screen.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    side: 'left'
  },
  render: ({
    side,
    showCloseButton,
    ...args
  }) => <Sheet {...args}>
      <SheetTrigger render={<Button variant="outline">Left</Button>} />
      <SheetContent side={side} showCloseButton={showCloseButton}>
        <SheetHeader>
          <SheetTitle>Left sheet</SheetTitle>
          <SheetDescription>Slides in from the left of the screen.</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose render={<Button variant="outline">Close</Button>} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
}`,...E.parameters?.docs?.source},description:{story:`The sheet slides in from the left of the screen.`,...E.parameters?.docs?.description}}},D=[`Default`,`WithoutCloseButton`,`Top`,`Right`,`Bottom`,`Left`]}))();export{T as Bottom,x as Default,E as Left,w as Right,C as Top,S as WithoutCloseButton,D as __namedExportsOrder,b as default};