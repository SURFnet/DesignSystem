import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-C3SDKb83.js";import{l as n,t as r}from"./dist-CYGS2nmy.js";import{n as i,t as a}from"./textarea-CcKIQlYM.js";import{o,t as s}from"./field-NoHufp6h.js";import{t as c}from"./field-BSqfXdRM.js";var l,u,d,f,p,m;e((()=>{r(),c(),i(),l=t(),u={title:`Components/Textarea`,component:a,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=177-367`}},argTypes:{placeholder:{control:`text`},disabled:{control:`boolean`},optional:{control:`boolean`,description:'Fields are required by default (`aria-required="true"`). Story control for the wrapping `<Field optional>`: the label gets "(optioneel)" and the control drops `aria-required`.',table:{defaultValue:{summary:`false`}}}},args:{placeholder:`Type something…`,disabled:!1,optional:!1}},d={render:({optional:e,...t})=>(0,l.jsxs)(s,{optional:e,className:`w-72`,children:[(0,l.jsx)(o,{htmlFor:`textarea-default`,children:`Toelichting`}),(0,l.jsx)(a,{id:`textarea-default`,...t})]})},f={args:{disabled:!0,placeholder:`Cannot type here`}},p={args:{placeholder:`This field has an error`},parameters:{controls:{exclude:[`optional`]}},render:({optional:e,...t})=>(0,l.jsx)(a,{"aria-invalid":`true`,...t})},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: ({
    optional,
    ...args
  }) => <Field optional={optional} className="w-72">
      <FieldLabel htmlFor="textarea-default">Toelichting</FieldLabel>
      <Textarea id="textarea-default" {...args} />
    </Field>
}`,...d.parameters?.docs?.source},description:{story:"Default textarea with its label — auto-sizes to content; toggle `optional` to see the label suffix.",...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    placeholder: 'Cannot type here'
  }
}`,...f.parameters?.docs?.source},description:{story:`Disabled state.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'This field has an error'
  },
  parameters: {
    controls: {
      exclude: ['optional']
    }
  },
  render: ({
    optional: _optional,
    ...args
  }) => <Textarea aria-invalid="true" {...args} />
}`,...p.parameters?.docs?.source},description:{story:`Invalid state (e.g. after failed form validation).`,...p.parameters?.docs?.description}}},m=[`Default`,`Disabled`,`Invalid`]}))();export{d as Default,f as Disabled,p as Invalid,m as __namedExportsOrder,u as default};