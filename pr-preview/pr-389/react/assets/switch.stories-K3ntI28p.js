import{i as e,s as t}from"./preload-helper-xPQekRTU.js";import{B as n,o as r}from"./iframe-CmFOXUG1.js";import{h as i,t as a}from"./dist-BKVXTq3l.js";import{t as o}from"./label-KMj3bbOB.js";import{t as s}from"./label-C5RX33nW.js";import{n as c,t as l}from"./switch-BsrO8oSa.js";var u,d,f,p,m,h,g,_,v,y,b,x;e((()=>{u=t(n(),1),a(),s(),c(),d=r(),f={title:`Components/Switch`,component:l,parameters:{docs:{description:{component:i.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=60-438`}},argTypes:{size:{control:`inline-radio`,options:i.props.sizes,description:i.props.sizes.map(e=>`\`${e}\` — ${i.docs.sizes[e]}`).join(`

`),table:{defaultValue:{summary:i.defaults.sizes}}},disabled:{control:`boolean`}},args:{size:i.defaults.sizes,disabled:!1}},p={render:e=>{let[t,n]=(0,u.useState)(!0);return(0,d.jsx)(l,{...e,"aria-label":`Enable notifications`,checked:t,onCheckedChange:n})}},m=(e,t={})=>n=>(0,d.jsxs)(o,{className:`gap-2`,children:[(0,d.jsx)(l,{...n,...t}),e]}),h={render:m(`Enable notifications`,{defaultChecked:!0})},g={args:{size:`sm`},render:m(`Small switch`,{defaultChecked:!0,title:i.docs.sizes.sm})},_={render:m(`Unchecked`)},v={render:m(`Checked`,{defaultChecked:!0})},y={args:{disabled:!0},render:m(`Disabled`)},b={args:{disabled:!0},render:m(`Disabled checked`,{defaultChecked:!0})},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [checked, setChecked] = useState(true);
    return <Switch {...args} aria-label="Enable notifications" checked={checked} onCheckedChange={setChecked} />;
  }
}`,...p.parameters?.docs?.source},description:{story:`A controlled switch driven by React state — the typical usage pattern.`,...p.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: renderLabelled('Enable notifications', {
    defaultChecked: true
  })
}`,...h.parameters?.docs?.source},description:{story:`A switch paired with a clickable label.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm'
  },
  render: renderLabelled('Small switch', {
    defaultChecked: true,
    title: switchContract.docs.sizes.sm
  })
}`,...g.parameters?.docs?.source},description:{story:`Small size — compact forms and toolbars.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: renderLabelled('Unchecked')
}`,..._.parameters?.docs?.source},description:{story:`An unchecked switch.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: renderLabelled('Checked', {
    defaultChecked: true
  })
}`,...v.parameters?.docs?.source},description:{story:`A checked switch.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  render: renderLabelled('Disabled')
}`,...y.parameters?.docs?.source},description:{story:`A disabled unchecked switch.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  render: renderLabelled('Disabled checked', {
    defaultChecked: true
  })
}`,...b.parameters?.docs?.source},description:{story:`A disabled checked switch.`,...b.parameters?.docs?.description}}},x=[`Default`,`WithLabel`,`SizeSm`,`Unchecked`,`Checked`,`Disabled`,`DisabledChecked`]}))();export{v as Checked,p as Default,y as Disabled,b as DisabledChecked,g as SizeSm,_ as Unchecked,h as WithLabel,x as __namedExportsOrder,f as default};