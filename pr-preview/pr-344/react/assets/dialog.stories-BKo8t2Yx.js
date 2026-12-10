import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-B-I4Wq9-.js";import{_t as n,t as r}from"./dist-DgXMlefj.js";import{t as i}from"./button-7JL8XTLL.js";import{t as a}from"./button-e7eUHMu3.js";import{t as o}from"./input-BsbIxJau.js";import{t as s}from"./input-CL865CE7.js";import{t as c}from"./label-DBmwz2w7.js";import{t as l}from"./label-CR-YavAI.js";import{a as u,c as d,i as f,l as p,n as m,o as h,r as g,s as _,t as v}from"./dialog-DXn0I2sj.js";function y({defaultOpen:e=!1}){return(0,b.jsxs)(v,{defaultOpen:e,children:[(0,b.jsx)(d,{render:(0,b.jsx)(i,{variant:`outline`,children:`Edit profile`})}),(0,b.jsxs)(g,{children:[(0,b.jsxs)(h,{children:[(0,b.jsx)(_,{children:`Edit profile`}),(0,b.jsx)(f,{children:`Make changes to your profile here. Click save when you're done.`})]}),(0,b.jsxs)(`div`,{className:`grid gap-4`,children:[(0,b.jsxs)(`div`,{className:`grid gap-2`,children:[(0,b.jsx)(c,{htmlFor:`name`,children:`Name`}),(0,b.jsx)(o,{id:`name`,defaultValue:`Pedro Duarte`})]}),(0,b.jsxs)(`div`,{className:`grid gap-2`,children:[(0,b.jsx)(c,{htmlFor:`username`,children:`Username`}),(0,b.jsx)(o,{id:`username`,defaultValue:`@peduarte`})]})]}),(0,b.jsxs)(u,{children:[(0,b.jsx)(m,{render:(0,b.jsx)(i,{variant:`outline`,children:`Cancel`})}),(0,b.jsx)(i,{type:`submit`,children:`Save changes`})]})]})]})}var b,x,S,C,w,T;e((()=>{r(),a(),s(),l(),p(),b=t(),x={title:`Components/Dialog`,component:v,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=424-7365&t=vT3gKkMDSpQaeqci-4`}}},S={render:()=>(0,b.jsx)(y,{})},C={tags:[`visual-fullpage`,`!autodocs`],render:()=>(0,b.jsx)(y,{defaultOpen:!0})},w={render:()=>(0,b.jsxs)(v,{children:[(0,b.jsx)(d,{render:(0,b.jsx)(i,{variant:`outline`,children:`Show terms`})}),(0,b.jsxs)(g,{showCloseButton:!1,children:[(0,b.jsxs)(h,{children:[(0,b.jsx)(_,{children:`Terms of service`}),(0,b.jsx)(f,{children:`Please read and accept our terms of service before continuing.`})]}),(0,b.jsx)(u,{showCloseButton:!0,children:(0,b.jsx)(i,{children:`Accept`})})]})]})},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <EditProfileDialog />
}`,...S.parameters?.docs?.source},description:{story:`A composed dialog with a trigger, a form, and a footer action.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  tags: ['visual-fullpage', '!autodocs'],
  render: () => <EditProfileDialog defaultOpen />
}`,...C.parameters?.docs?.source},description:{story:"The same dialog, open on load (`defaultOpen`). Shows the open dialog's padding, title\nand close button, and gives the visual tests a screenshot of it. Left off the Docs page\n(`!autodocs`) so it does not cover it.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog>
      <DialogTrigger render={<Button variant="outline">Show terms</Button>} />
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Terms of service</DialogTitle>
          <DialogDescription>
            Please read and accept our terms of service before continuing.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton>
          <Button>Accept</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...w.parameters?.docs?.source},description:{story:"`showCloseButton={false}` on `DialogContent` hides the corner close icon; pair it with\n`DialogFooter`'s own `showCloseButton` to give the user a single, explicit way to dismiss.",...w.parameters?.docs?.description}}},T=[`Default`,`Open`,`WithoutCloseButton`]}))();export{S as Default,C as Open,w as WithoutCloseButton,T as __namedExportsOrder,x as default};