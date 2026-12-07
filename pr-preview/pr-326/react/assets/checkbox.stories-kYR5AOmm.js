import{i as e,s as t}from"./preload-helper-xPQekRTU.js";import{F as n,o as r}from"./iframe-DysCFSyU.js";import{Nt as i,t as a}from"./dist-CtsYJBUZ.js";import{t as o}from"./label-BS52kSXA.js";import{t as s}from"./label-3WpaE9dy.js";import{n as c,t as l}from"./checkbox-CH5C0Smp2.js";var u,d,f,p,m,h,g,_,v,y,b,x;e((()=>{a(),u=t(n(),1),s(),c(),d=r(),f={title:`Components/Checkbox`,component:l,parameters:{docs:{description:{component:i.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=18692-39410&t=vT3gKkMDSpQaeqci-4`}},argTypes:{disabled:{control:`boolean`}},args:{disabled:!1}},p={render:e=>{let[t,n]=(0,u.useState)(!0);return(0,d.jsx)(l,{...e,checked:t,onCheckedChange:n,"aria-label":`Checkbox`})}},m={render:e=>(0,d.jsxs)(o,{className:`gap-2`,children:[(0,d.jsx)(l,{defaultChecked:!0,...e}),`Accept terms and conditions`]})},h={render:e=>(0,d.jsxs)(o,{className:`gap-2`,children:[(0,d.jsx)(l,{...e}),`Unchecked`]})},g={render:e=>(0,d.jsxs)(o,{className:`gap-2`,children:[(0,d.jsx)(l,{defaultChecked:!0,...e}),`Checked`]})},_={render:e=>(0,d.jsxs)(o,{className:`gap-2`,children:[(0,d.jsx)(l,{indeterminate:!0,...e}),`Indeterminate`]})},v={args:{disabled:!0},render:e=>(0,d.jsxs)(o,{className:`gap-2`,children:[(0,d.jsx)(l,{...e}),`Disabled`]})},y={args:{disabled:!0},render:e=>(0,d.jsxs)(o,{className:`gap-2`,children:[(0,d.jsx)(l,{defaultChecked:!0,...e}),`Disabled checked`]})},b={render:e=>{let[t,n]=(0,u.useState)(!1);return(0,d.jsxs)(o,{className:`gap-2`,"data-invalid":!0,children:[(0,d.jsx)(l,{...e,checked:t,onCheckedChange:n,"aria-invalid":!0}),`I accept the terms`]})}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [checked, setChecked] = useState(true);
    return <Checkbox {...args} checked={checked} onCheckedChange={setChecked} aria-label="Checkbox" />;
  }
}`,...p.parameters?.docs?.source},description:{story:`A controlled checkbox driven by React state — the typical usage pattern.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <Label className="gap-2">
      <Checkbox defaultChecked {...args} />
      Accept terms and conditions
    </Label>
}`,...m.parameters?.docs?.source},description:{story:`A checkbox paired with a clickable label.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <Label className="gap-2">
      <Checkbox {...args} />
      Unchecked
    </Label>
}`,...h.parameters?.docs?.source},description:{story:`An unchecked checkbox.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <Label className="gap-2">
      <Checkbox defaultChecked {...args} />
      Checked
    </Label>
}`,...g.parameters?.docs?.source},description:{story:`A checked checkbox.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => <Label className="gap-2">
      <Checkbox indeterminate {...args} />
      Indeterminate
    </Label>
}`,..._.parameters?.docs?.source},description:{story:`An indeterminate checkbox.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  render: args => <Label className="gap-2">
      <Checkbox {...args} />
      Disabled
    </Label>
}`,...v.parameters?.docs?.source},description:{story:`A disabled unchecked checkbox.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  render: args => <Label className="gap-2">
      <Checkbox defaultChecked {...args} />
      Disabled checked
    </Label>
}`,...y.parameters?.docs?.source},description:{story:`A disabled checked checkbox.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [checked, setChecked] = useState(false);
    return <Label className="gap-2" data-invalid>
        <Checkbox {...args} checked={checked} onCheckedChange={setChecked} aria-invalid />I accept
        the terms
      </Label>;
  }
}`,...b.parameters?.docs?.source},description:{story:`A required checkbox left unchecked: the field shows its error message.`,...b.parameters?.docs?.description}}},x=[`Default`,`WithLabel`,`Unchecked`,`Checked`,`Indeterminate`,`Disabled`,`DisabledChecked`,`Invalid`]}))();export{g as Checked,p as Default,v as Disabled,y as DisabledChecked,_ as Indeterminate,b as Invalid,h as Unchecked,m as WithLabel,x as __namedExportsOrder,f as default};