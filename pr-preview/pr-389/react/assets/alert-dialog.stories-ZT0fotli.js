import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-CmFOXUG1.js";import{an as n,t as r}from"./dist-BKVXTq3l.js";import{l as i,t as a}from"./index.es-Ltmoyixd.js";import{t as o}from"./button-B9HantH_.js";import{t as s}from"./button-BFczXnTh.js";import{a as c,c as l,d as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./alert-dialog-s26CdJ4p.js";var y,b,x,S,C,w;e((()=>{a(),r(),s(),u(),y=t(),b={title:`Components/AlertDialog`,component:_,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=22-307&p=f&t=vT3gKkMDSpQaeqci-0`}},argTypes:{size:{control:`inline-radio`,options:n.props.sizes,description:n.props.sizes.map(e=>`\`${e}\` — ${n.docs.sizes[e]}`).join(`

`),table:{defaultValue:{summary:n.defaults.sizes}}}},args:{size:n.defaults.sizes}},x={render:({size:e,...t})=>(0,y.jsxs)(_,{...t,children:[(0,y.jsx)(v,{render:(0,y.jsx)(o,{variant:`outline`,children:`Show dialog`})}),(0,y.jsxs)(d,{size:e,children:[(0,y.jsxs)(g,{children:[(0,y.jsx)(f,{children:`Are you absolutely sure?`}),(0,y.jsx)(c,{children:`This action cannot be undone. This will permanently delete your account and remove your data from our servers.`})]}),(0,y.jsxs)(m,{children:[(0,y.jsx)(h,{children:`Cancel`}),(0,y.jsx)(p,{children:`Continue`})]})]})]})},S={render:({size:e,...t})=>(0,y.jsxs)(_,{...t,children:[(0,y.jsx)(v,{render:(0,y.jsx)(o,{variant:`destructive`,children:`Delete account`})}),(0,y.jsxs)(d,{size:e,children:[(0,y.jsxs)(g,{children:[(0,y.jsx)(l,{children:(0,y.jsx)(i,{})}),(0,y.jsx)(f,{children:`Delete account?`}),(0,y.jsx)(c,{children:`This will permanently delete your account and all associated data. This action cannot be undone.`})]}),(0,y.jsxs)(m,{children:[(0,y.jsx)(h,{children:`Cancel`}),(0,y.jsx)(p,{variant:`destructive`,children:`Delete account`})]})]})]})},C={args:{size:`sm`},render:({size:e,...t})=>(0,y.jsxs)(_,{...t,children:[(0,y.jsx)(v,{render:(0,y.jsx)(o,{variant:`outline`,children:`Leave page`})}),(0,y.jsxs)(d,{size:e,children:[(0,y.jsxs)(g,{children:[(0,y.jsx)(f,{children:`Leave without saving?`}),(0,y.jsx)(c,{children:`Your changes will be lost.`})]}),(0,y.jsxs)(m,{children:[(0,y.jsx)(h,{children:`Stay`}),(0,y.jsx)(p,{children:`Leave`})]})]})]})},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: ({
    size,
    ...args
  }) => <AlertDialog {...args}>
      <AlertDialogTrigger render={<Button variant="outline">Show dialog</Button>} />
      <AlertDialogContent size={size}>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your account and remove your
            data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
}`,...x.parameters?.docs?.source},description:{story:`The confirm/cancel pattern — interrupts the user before an irreversible action.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: ({
    size,
    ...args
  }) => <AlertDialog {...args}>
      <AlertDialogTrigger render={<Button variant="destructive">Delete account</Button>} />
      <AlertDialogContent size={size}>
        <AlertDialogHeader>
          <AlertDialogMedia>
            <WarningIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete account?</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete your account and all associated data. This action cannot be
            undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete account</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
}`,...S.parameters?.docs?.source},description:{story:`A destructive confirmation, using an icon in the media slot and a destructive action button.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm'
  },
  render: ({
    size,
    ...args
  }) => <AlertDialog {...args}>
      <AlertDialogTrigger render={<Button variant="outline">Leave page</Button>} />
      <AlertDialogContent size={size}>
        <AlertDialogHeader>
          <AlertDialogTitle>Leave without saving?</AlertDialogTitle>
          <AlertDialogDescription>Your changes will be lost.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Stay</AlertDialogCancel>
          <AlertDialogAction>Leave</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
}`,...C.parameters?.docs?.source},description:{story:"The compact (`sm`) content size — footer buttons switch to a two-column grid.",...C.parameters?.docs?.description}}},w=[`Default`,`WithMedia`,`SizeSm`]}))();export{x as Default,C as SizeSm,S as WithMedia,w as __namedExportsOrder,b as default};