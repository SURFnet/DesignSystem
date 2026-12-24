import{i as e,s as t}from"./preload-helper-xPQekRTU.js";import{B as n,o as r}from"./iframe-CmFOXUG1.js";import{a as i,s as a,t as o}from"./dist-BKVXTq3l.js";import{D as s,S as c,T as l,_ as u,t as d,v as f,x as p}from"./index.es-Ltmoyixd.js";import{n as m,r as h,t as g}from"./toggle-group-B6bD_InL.js";function _(e){let[t,n]=(0,y.useState)([`bold`]);return(0,b.jsxs)(g,{...e,value:t,onValueChange:n,children:[(0,b.jsx)(m,{value:`bold`,"aria-label":`Toggle bold`,children:(0,b.jsx)(p,{})}),(0,b.jsx)(m,{value:`italic`,"aria-label":`Toggle italic`,children:(0,b.jsx)(f,{})}),(0,b.jsx)(m,{value:`underline`,"aria-label":`Toggle underline`,children:(0,b.jsx)(u,{})})]})}function v(e){let[t,n]=(0,y.useState)([`left`]);return(0,b.jsxs)(g,{...e,value:t,onValueChange:n,children:[(0,b.jsx)(m,{value:`left`,"aria-label":`Align left`,children:(0,b.jsx)(l,{})}),(0,b.jsx)(m,{value:`center`,"aria-label":`Align center`,children:(0,b.jsx)(s,{})}),(0,b.jsx)(m,{value:`right`,"aria-label":`Align right`,children:(0,b.jsx)(c,{})})]})}var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;e((()=>{y=t(n(),1),d(),o(),h(),b=r(),x={title:`Components/ToggleGroup`,component:g,parameters:{docs:{description:{component:i.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=123-75`}},argTypes:{variant:{control:`select`,options:a.props.variants,description:a.props.variants.map(e=>`\`${e}\` — ${a.docs.variants[e]}`).join(`

`),table:{defaultValue:{summary:a.defaults.variants}}},size:{control:`select`,options:a.props.sizes,description:a.props.sizes.map(e=>`\`${e}\` — ${a.docs.sizes[e]}`).join(`

`),table:{defaultValue:{summary:a.defaults.sizes}}},orientation:{control:`inline-radio`,options:[`horizontal`,`vertical`],description:`Lays items out in a row, or stacks them in a column.`,table:{defaultValue:{summary:`horizontal`}}},multiple:{control:`boolean`,description:`Allows more than one item to be pressed at once.`,table:{defaultValue:{summary:`false`}}},disabled:{control:`boolean`},spacing:{control:`number`,description:`The spacing between the items. 0 gives the default 'merged' look.`}},args:{variant:a.defaults.variants,size:a.defaults.sizes,orientation:`horizontal`,multiple:!1,disabled:!1,spacing:0}},S=({disabledItem:e}={})=>t=>(0,b.jsxs)(g,{...t,defaultValue:[`bold`],children:[(0,b.jsx)(m,{value:`bold`,"aria-label":`Toggle bold`,children:(0,b.jsx)(p,{})}),(0,b.jsx)(m,{value:`italic`,"aria-label":`Toggle italic`,disabled:e===`italic`||void 0,children:(0,b.jsx)(f,{})}),(0,b.jsx)(m,{value:`underline`,"aria-label":`Toggle underline`,children:(0,b.jsx)(u,{})})]}),C={render:S()},w={tags:[`!autodocs`],args:{variant:`outline`},render:S()},T={tags:[`!autodocs`],args:{size:`sm`},render:S()},E={tags:[`!autodocs`],args:{size:`lg`},render:S()},D={args:{spacing:2},render:S()},O={args:{orientation:`vertical`},render:S()},k={args:{variant:`outline`,multiple:!0},render:e=>(0,b.jsx)(_,{...e})},A={render:e=>(0,b.jsx)(v,{...e})},j={tags:[`!autodocs`],args:{disabled:!0},render:S()},M={tags:[`!autodocs`],render:S({disabledItem:`italic`})},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: renderFormatGroup()
}`,...C.parameters?.docs?.source},description:{story:`The default toggle group — rendered with the default args; tweak them via the controls.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'outline'
  },
  render: renderFormatGroup()
}`,...w.parameters?.docs?.source},description:{story:`Outline variant — bordered, transparent fill.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'sm'
  },
  render: renderFormatGroup()
}`,...T.parameters?.docs?.source},description:{story:`Small size — compact toggle group for toolbars.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'lg'
  },
  render: renderFormatGroup()
}`,...E.parameters?.docs?.source},description:{story:`Large size — prominent controls.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    spacing: 2
  },
  render: renderFormatGroup()
}`,...D.parameters?.docs?.source},description:{story:`You can specify the spacing between the items. 0 gives the default 'merged' look.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical'
  },
  render: renderFormatGroup()
}`,...O.parameters?.docs?.source},description:{story:`Items stacked in a column instead of a row.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'outline',
    multiple: true
  },
  render: args => <TextFormattingExample {...args} />
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: args => <TextAlignmentExample {...args} />
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    disabled: true
  },
  render: renderFormatGroup()
}`,...j.parameters?.docs?.source},description:{story:`Disabling the whole group.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  render: renderFormatGroup({
    disabledItem: 'italic'
  })
}`,...M.parameters?.docs?.source},description:{story:`Disabling a single item within the group.`,...M.parameters?.docs?.description}}},N=[`Default`,`Outline`,`Sm`,`Lg`,`WithSpacing`,`OrientationVertical`,`TextFormatting`,`TextAlignment`,`Disabled`,`DisabledItem`]}))();export{C as Default,j as Disabled,M as DisabledItem,E as Lg,O as OrientationVertical,w as Outline,T as Sm,A as TextAlignment,k as TextFormatting,D as WithSpacing,N as __namedExportsOrder,x as default};