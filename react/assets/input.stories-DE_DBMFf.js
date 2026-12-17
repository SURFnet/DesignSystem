import{i as e}from"./preload-helper-xPQekRTU.js";import{_ as t,i as n,o as r,r as i,s as a}from"./iframe-CpeSB8MV.js";import{ct as o,t as s}from"./dist-Cien0occ.js";import{n as c,t as l}from"./input-DMaAmBNX.js";import{i as u,o as d,t as f}from"./field-DAF3U69G.js";import{t as p}from"./field-BmCZUDlG.js";function m({optional:e,globals:r,...i}){let a=n();return(0,h.jsxs)(`div`,{className:`flex w-72 flex-col gap-3`,children:[(0,h.jsxs)(f,{optional:e,"data-invalid":!0,children:[(0,h.jsx)(d,{htmlFor:`invalid-name`,children:t(r,{en:`Name`,nl:`Naam`})}),(0,h.jsx)(l,{id:`invalid-name`,...i,"aria-invalid":!0,"aria-describedby":`invalid-name-error`}),(0,h.jsx)(u,{id:`invalid-name-error`,children:a[`field.error.required`]})]}),(0,h.jsxs)(f,{optional:e,"data-invalid":!0,children:[(0,h.jsx)(d,{htmlFor:`invalid-email`,children:t(r,{en:`Email`,nl:`E-mail`})}),(0,h.jsx)(l,{id:`invalid-email`,type:`email`,defaultValue:`test.example.com`,"aria-invalid":!0,"aria-describedby":`invalid-email-error`}),(0,h.jsx)(u,{id:`invalid-email-error`,children:a[`field.error.email`]})]})]})}var h,g,_,v,y,b,x;e((()=>{s(),a(),p(),i(),c(),h=r(),g={title:`Components/Input`,tags:[`a11y-minor`],component:l,parameters:{docs:{description:{component:o.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=65-520`}},argTypes:{type:{control:`select`,options:[`text`,`email`,`password`,`number`,`search`,`tel`,`url`],description:`The native input type.`},placeholder:{control:`text`},disabled:{control:`boolean`},optional:{control:`boolean`,description:'Fields are required by default (`aria-required="true"`). Story control for the wrapping `<Field optional>`: the label gets "(optioneel)" and the control drops `aria-required`.',table:{defaultValue:{summary:`false`}}}},args:{type:`text`,placeholder:`Type something…`,disabled:!1,optional:!1}},_={render:({optional:e,...n},{globals:r})=>(0,h.jsxs)(f,{optional:e,className:`w-72`,children:[(0,h.jsx)(d,{htmlFor:`input-default`,children:t(r,{en:`Name`,nl:`Naam`})}),(0,h.jsx)(l,{id:`input-default`,...n})]})},v={parameters:{controls:{disable:!0}},render:()=>(0,h.jsxs)(`div`,{className:`flex w-72 flex-col gap-3`,children:[(0,h.jsx)(l,{type:`text`,placeholder:`Text`}),(0,h.jsx)(l,{type:`email`,placeholder:`Email`}),(0,h.jsx)(l,{type:`password`,placeholder:`Password`}),(0,h.jsx)(l,{type:`search`,placeholder:`Search`})]})},y={args:{disabled:!0,placeholder:`Disabled`}},b={args:{placeholder:``},argTypes:{disabled:{table:{disable:!0}}},render:(e,{globals:t})=>(0,h.jsx)(m,{...e,globals:t})},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: ({
    optional,
    ...args
  }, {
    globals
  }) => <Field optional={optional} className="w-72">
      <FieldLabel htmlFor="input-default">
        {storyText(globals, {
        en: 'Name',
        nl: 'Naam'
      })}
      </FieldLabel>
      <Input id="input-default" {...args} />
    </Field>
}`,..._.parameters?.docs?.source},description:{story:"The default input with its label — tweak it via the controls; toggle `optional` to see the label suffix.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source},description:{story:`Common input types side by side.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    placeholder: 'Disabled'
  }
}`,...y.parameters?.docs?.source},description:{story:`Disabled state.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: ''
  },
  argTypes: {
    disabled: {
      table: {
        disable: true
      }
    }
  },
  render: (args, {
    globals
  }) => <InvalidFields {...args} globals={globals} />
}`,...b.parameters?.docs?.source},description:{story:`Invalid state: a required field left empty, and an email field filled in with a faulty value, each show their error message (from microcopy).`,...b.parameters?.docs?.description}}},x=[`Default`,`Types`,`Disabled`,`Invalid`]}))();export{_ as Default,y as Disabled,b as Invalid,v as Types,x as __namedExportsOrder,g as default};