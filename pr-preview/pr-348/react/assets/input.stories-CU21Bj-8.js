import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-pNcQhNPN.js";import{ct as n,t as r}from"./dist-BPaRlP0H.js";import{n as i,t as a}from"./input-Dtq6CPSq.js";import{o,t as s}from"./field-CiCcIH52.js";import{t as c}from"./field-PiwEYiwh.js";var l,u,d,f,p,m,h;e((()=>{r(),c(),i(),l=t(),u={title:`Components/Input`,tags:[`a11y-minor`],component:a,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=65-520`}},argTypes:{type:{control:`select`,options:[`text`,`email`,`password`,`number`,`search`,`tel`,`url`],description:`The native input type.`},placeholder:{control:`text`},disabled:{control:`boolean`},optional:{control:`boolean`,description:'Fields are required by default (`aria-required="true"`). Story control for the wrapping `<Field optional>`: the label gets "(optioneel)" and the control drops `aria-required`.',table:{defaultValue:{summary:`false`}}}},args:{type:`text`,placeholder:`Type something…`,disabled:!1,optional:!1}},d={render:({optional:e,...t})=>(0,l.jsxs)(s,{optional:e,className:`w-72`,children:[(0,l.jsx)(o,{htmlFor:`input-default`,children:`Naam`}),(0,l.jsx)(a,{id:`input-default`,...t})]})},f={parameters:{controls:{disable:!0}},render:()=>(0,l.jsxs)(`div`,{className:`flex w-72 flex-col gap-3`,children:[(0,l.jsx)(a,{type:`text`,placeholder:`Text`}),(0,l.jsx)(a,{type:`email`,placeholder:`Email`}),(0,l.jsx)(a,{type:`password`,placeholder:`Password`}),(0,l.jsx)(a,{type:`search`,placeholder:`Search`})]})},p={args:{disabled:!0,placeholder:`Disabled`}},m={args:{placeholder:`Invalid value`},argTypes:{optional:{table:{disable:!0}}},render:({optional:e,...t})=>(0,l.jsx)(a,{...t,"aria-invalid":!0,className:`w-72`})},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: ({
    optional,
    ...args
  }) => <Field optional={optional} className="w-72">
      <FieldLabel htmlFor="input-default">Naam</FieldLabel>
      <Input id="input-default" {...args} />
    </Field>
}`,...d.parameters?.docs?.source},description:{story:"The default input with its label — tweak it via the controls; toggle `optional` to see the label suffix.",...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex w-72 flex-col gap-3">
      <Input type="text" placeholder="Text" />
      <Input type="email" placeholder="Email" />
      <Input type="password" placeholder="Password" />
      <Input type="search" placeholder="Search" />
    </div>
}`,...f.parameters?.docs?.source},description:{story:`Common input types side by side.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    placeholder: 'Disabled'
  }
}`,...p.parameters?.docs?.source},description:{story:`Disabled state.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Invalid value'
  },
  argTypes: {
    optional: {
      table: {
        disable: true
      }
    }
  },
  // No wrapping Field here, so leave \`optional\` off the input.
  render: ({
    optional: _optional,
    ...args
  }) => <Input {...args} aria-invalid className="w-72" />
}`,...m.parameters?.docs?.source},description:{story:"Invalid state, driven by `aria-invalid`.",...m.parameters?.docs?.description}}},h=[`Default`,`Types`,`Disabled`,`Invalid`]}))();export{d as Default,p as Disabled,m as Invalid,f as Types,h as __namedExportsOrder,u as default};