import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-CmFOXUG1.js";import{t as n,tn as r}from"./dist-BKVXTq3l.js";import{a as i,i as a,n as o,o as s,r as c,t as l}from"./avatar-CoEZ5q3Y.js";var u,d,f,p,m,h,g,_;e((()=>{n(),s(),u=t(),d={title:`Components/Avatar`,component:l,parameters:{docs:{description:{component:r.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=296-5188&t=vT3gKkMDSpQaeqci-4`}},argTypes:{size:{control:`inline-radio`,options:r.props.sizes,description:r.props.sizes.map(e=>`\`${e}\` — ${r.docs.sizes[e]}`).join(`

`),table:{defaultValue:{summary:r.defaults.sizes}}}},args:{size:r.defaults.sizes}},f={render:e=>(0,u.jsxs)(l,{title:r.docs.sizes.default,...e,children:[(0,u.jsx)(i,{src:`https://i.pravatar.cc/80?img=12`,alt:`Ada Lovelace`}),(0,u.jsx)(o,{children:`AL`})]})},p={args:{size:`sm`},render:e=>(0,u.jsxs)(l,{title:r.docs.sizes.sm,...e,children:[(0,u.jsx)(i,{src:`https://i.pravatar.cc/80?img=12`,alt:`Ada Lovelace`}),(0,u.jsx)(o,{children:`SM`})]})},m={args:{size:`lg`},render:e=>(0,u.jsxs)(l,{title:r.docs.sizes.lg,...e,children:[(0,u.jsx)(i,{src:`https://i.pravatar.cc/80?img=12`,alt:`Ada Lovelace`}),(0,u.jsx)(o,{children:`LG`})]})},h={render:e=>(0,u.jsxs)(l,{...e,children:[(0,u.jsx)(i,{src:`https://example.com/does-not-exist.jpg`,alt:`Grace Hopper`}),(0,u.jsx)(o,{children:`GH`})]})},g={render:e=>(0,u.jsxs)(c,{children:[(0,u.jsx)(l,{...e,children:(0,u.jsx)(o,{children:`AL`})}),(0,u.jsx)(l,{...e,children:(0,u.jsx)(o,{children:`GH`})}),(0,u.jsx)(l,{...e,children:(0,u.jsx)(o,{children:`KJ`})}),(0,u.jsx)(a,{children:`+3`})]})},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => <Avatar title={avatarContract.docs.sizes['default']} {...args}>
      <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
}`,...f.parameters?.docs?.source},description:{story:`An avatar with an image and a fallback.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm'
  },
  render: args => <Avatar title={avatarContract.docs.sizes['sm']} {...args}>
      <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
      <AvatarFallback>SM</AvatarFallback>
    </Avatar>
}`,...p.parameters?.docs?.source},description:{story:`Compact size for dense lists and inline mentions.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg'
  },
  render: args => <Avatar title={avatarContract.docs.sizes['lg']} {...args}>
      <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
      <AvatarFallback>LG</AvatarFallback>
    </Avatar>
}`,...m.parameters?.docs?.source},description:{story:`Large size for profile headers and prominent placements.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <Avatar {...args}>
      <AvatarImage src="https://example.com/does-not-exist.jpg" alt="Grace Hopper" />
      <AvatarFallback>GH</AvatarFallback>
    </Avatar>
}`,...h.parameters?.docs?.source},description:{story:`When the image fails to load, the initials fallback shows.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <AvatarGroup>
      <Avatar {...args}>
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar {...args}>
        <AvatarFallback>GH</AvatarFallback>
      </Avatar>
      <Avatar {...args}>
        <AvatarFallback>KJ</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+3</AvatarGroupCount>
    </AvatarGroup>
}`,...g.parameters?.docs?.source},description:{story:`Stacked avatars with an overflow count.`,...g.parameters?.docs?.description}}},_=[`Default`,`SizeSm`,`SizeLg`,`Fallback`,`Group`]}))();export{f as Default,h as Fallback,g as Group,m as SizeLg,p as SizeSm,_ as __namedExportsOrder,d as default};