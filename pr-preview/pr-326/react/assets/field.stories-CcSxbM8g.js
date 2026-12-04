import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-BnYSR7Ym.js";import{dt as n,t as r}from"./dist-CYGS2nmy.js";import{t as i}from"./input-DYl8JBAd.js";import{t as a}from"./input-DFt1bEQA.js";import{t as o}from"./checkbox-B2cmC1O72.js";import{t as s}from"./checkbox-CC03R7os.js";import{a as c,c as l,d as u,i as d,o as f,r as p,t as m}from"./field-zhoWnFEJ.js";var h,g,_,v,y,b,x,S,C,w;e((()=>{r(),s(),a(),u(),h=t(),g={title:`Components/Field`,component:m,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=28934-79420`}},argTypes:{orientation:{control:`inline-radio`,options:n.props.orientations,description:n.props.orientations.map(e=>`\`${e}\` — ${n.docs.orientations[e]}`).join(`

`),table:{defaultValue:{summary:n.defaults.orientations}}},optional:{control:`boolean`,description:n.props.necessities.map(e=>`\`${e}\` — ${n.docs.necessities[e]}`).join(`

`),table:{defaultValue:{summary:`false`}}}},args:{orientation:n.defaults.orientations,optional:!1}},_={render:e=>(0,h.jsxs)(m,{...e,className:`w-72`,children:[(0,h.jsx)(f,{htmlFor:`email`,children:`Email`}),(0,h.jsx)(p,{children:`This is an input description.`}),(0,h.jsx)(i,{id:`email`,type:`email`,placeholder:`you@surf.nl`})]})},v={args:{orientation:`horizontal`},render:e=>(0,h.jsxs)(m,{...e,className:`w-72`,children:[(0,h.jsx)(o,{id:`remember`}),(0,h.jsx)(f,{htmlFor:`remember`,children:`Remember me`})]})},y={render:e=>(0,h.jsxs)(m,{...e,"data-invalid":!0,className:`w-72`,children:[(0,h.jsx)(f,{htmlFor:`password`,children:`Password`}),(0,h.jsx)(i,{id:`password`,type:`password`,"aria-invalid":!0,"aria-describedby":`password-error`}),(0,h.jsx)(d,{id:`password-error`,children:`Password must be at least 8 characters.`})]})},b={render:e=>(0,h.jsxs)(m,{...e,"data-invalid":!0,className:`w-72`,children:[(0,h.jsx)(f,{htmlFor:`code`,children:`Code`}),(0,h.jsx)(i,{id:`code`,defaultValue:`a1`,"aria-invalid":!0,"aria-describedby":`code-error`}),(0,h.jsx)(d,{id:`code-error`,errors:[{message:`Vul minimaal 6 tekens in.`},{message:`De invoer heeft niet het juiste formaat.`}]})]})},x={render:e=>(0,h.jsxs)(c,{className:`w-72`,children:[(0,h.jsxs)(m,{...e,children:[(0,h.jsx)(f,{htmlFor:`g-email`,children:`Email`}),(0,h.jsx)(i,{id:`g-email`,type:`email`,placeholder:`you@surf.nl`})]}),(0,h.jsx)(l,{children:`Or continue with`}),(0,h.jsxs)(m,{...e,children:[(0,h.jsx)(f,{htmlFor:`g-password`,children:`Password`}),(0,h.jsx)(i,{id:`g-password`,type:`password`})]})]})},S={args:{optional:!0},render:e=>(0,h.jsxs)(m,{...e,className:`w-72`,children:[(0,h.jsx)(f,{htmlFor:`phone`,children:`Telefoonnummer`}),(0,h.jsx)(i,{id:`phone`,type:`tel`,autoComplete:`tel`})]})},C={parameters:{controls:{disable:!0}},render:()=>(0,h.jsxs)(c,{className:`w-72`,children:[(0,h.jsxs)(m,{children:[(0,h.jsx)(f,{htmlFor:`mixed-name`,children:`Full name`}),(0,h.jsx)(i,{id:`mixed-name`,autoComplete:`name`})]}),(0,h.jsxs)(m,{children:[(0,h.jsx)(f,{htmlFor:`mixed-email`,children:`Email`}),(0,h.jsx)(i,{id:`mixed-email`,type:`email`,autoComplete:`email`})]}),(0,h.jsxs)(m,{optional:!0,children:[(0,h.jsx)(f,{htmlFor:`mixed-phone`,optionalText:`(optional)`,children:`Phone number`}),(0,h.jsx)(p,{children:`Only used if we can't reach you by email.`}),(0,h.jsx)(i,{id:`mixed-phone`,type:`tel`,autoComplete:`tel`})]}),(0,h.jsxs)(m,{orientation:`horizontal`,optional:!0,children:[(0,h.jsx)(o,{id:`mixed-newsletter`}),(0,h.jsx)(f,{htmlFor:`mixed-newsletter`,optionalText:`(optional)`,children:`Send me the newsletter`})]}),(0,h.jsxs)(m,{orientation:`horizontal`,children:[(0,h.jsx)(o,{id:`mixed-terms`}),(0,h.jsx)(f,{htmlFor:`mixed-terms`,children:`I accept the terms of use`})]})]})},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => <Field {...args} className="w-72">
      <FieldLabel htmlFor="email">Email</FieldLabel>
      <FieldDescription>This is an input description.</FieldDescription>
      <Input id="email" type="email" placeholder="you@surf.nl" />
    </Field>
}`,..._.parameters?.docs?.source},description:{story:`A label, input, and helper description.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'horizontal'
  },
  render: args => <Field {...args} className="w-72">
      <Checkbox id="remember" />
      <FieldLabel htmlFor="remember">Remember me</FieldLabel>
    </Field>
}`,...v.parameters?.docs?.source},description:{story:`A horizontal field, e.g. a checkbox with its label.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <Field {...args} data-invalid className="w-72">
      <FieldLabel htmlFor="password">Password</FieldLabel>
      <Input id="password" type="password" aria-invalid aria-describedby="password-error" />
      <FieldError id="password-error">Password must be at least 8 characters.</FieldError>
    </Field>
}`,...y.parameters?.docs?.source},description:{story:`An invalid field showing an error message.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <Field {...args} data-invalid className="w-72">
      <FieldLabel htmlFor="code">Code</FieldLabel>
      <Input id="code" defaultValue="a1" aria-invalid aria-describedby="code-error" />
      <FieldError id="code-error" errors={[{
      message: 'Vul minimaal 6 tekens in.'
    }, {
      message: 'De invoer heeft niet het juiste formaat.'
    }]} />
    </Field>
}`,...b.parameters?.docs?.source},description:{story:"Several errors (e.g. from a form library's `errors`) render as a list.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup className="w-72">
      <Field {...args}>
        <FieldLabel htmlFor="g-email">Email</FieldLabel>
        <Input id="g-email" type="email" placeholder="you@surf.nl" />
      </Field>
      <FieldSeparator>Or continue with</FieldSeparator>
      <Field {...args}>
        <FieldLabel htmlFor="g-password">Password</FieldLabel>
        <Input id="g-password" type="password" />
      </Field>
    </FieldGroup>
}`,...x.parameters?.docs?.source},description:{story:`Several fields grouped, with a labelled separator.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    optional: true
  },
  render: args => <Field {...args} className="w-72">
      <FieldLabel htmlFor="phone">Telefoonnummer</FieldLabel>
      <Input id="phone" type="tel" autoComplete="tel" />
    </Field>
}`,...S.parameters?.docs?.source},description:{story:'Fields are required by default. Mark the exception with `optional`: the label gets an\n"(optioneel)" suffix and the control loses `aria-required`.',...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <FieldGroup className="w-72">
      <Field>
        <FieldLabel htmlFor="mixed-name">Full name</FieldLabel>
        <Input id="mixed-name" autoComplete="name" />
      </Field>
      <Field>
        <FieldLabel htmlFor="mixed-email">Email</FieldLabel>
        <Input id="mixed-email" type="email" autoComplete="email" />
      </Field>
      <Field optional>
        <FieldLabel htmlFor="mixed-phone" optionalText="(optional)">
          Phone number
        </FieldLabel>
        <FieldDescription>Only used if we can't reach you by email.</FieldDescription>
        <Input id="mixed-phone" type="tel" autoComplete="tel" />
      </Field>
      <Field orientation="horizontal" optional>
        <Checkbox id="mixed-newsletter" />
        <FieldLabel htmlFor="mixed-newsletter" optionalText="(optional)">
          Send me the newsletter
        </FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="mixed-terms" />
        <FieldLabel htmlFor="mixed-terms">I accept the terms of use</FieldLabel>
      </Field>
    </FieldGroup>
}`,...C.parameters?.docs?.source},description:{story:"Required and optional fields side by side. Only the optional ones are marked; `optionalText`\nswaps the suffix for an English form. A consent checkbox stays required, a newsletter one is optional.",...C.parameters?.docs?.description}}},w=[`Default`,`Horizontal`,`WithError`,`WithErrors`,`Group`,`Optional`,`MixedForm`]}))();export{_ as Default,x as Group,v as Horizontal,C as MixedForm,S as Optional,y as WithError,b as WithErrors,w as __namedExportsOrder,g as default};