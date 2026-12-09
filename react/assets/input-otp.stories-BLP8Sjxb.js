import{i as e,s as t}from"./preload-helper-xPQekRTU.js";import{F as n,o as r}from"./iframe-Br7l_FEA.js";import{it as i,t as a}from"./dist-DgXMlefj.js";import{t as o}from"./button-BcSkkFXJ.js";import{t as s}from"./button-B7-iEAON.js";import{o as c,r as l,t as u}from"./field-BCc9bAZs.js";import{t as d}from"./field-DwpnoQL5.js";import{a as f,i as p,n as m,o as h,r as g,s as _,t as v}from"./input-otp-B3iJajY5.js";var y,b,x,S,C,w,T,E,D,O;e((()=>{y=t(n(),1),a(),_(),s(),d(),f(),b=r(),x=({maxLength:e,disabled:t,completeAnnouncement:n})=>({maxLength:e,disabled:t,completeAnnouncement:n}),S={title:`Components/InputOTP`,tags:[`a11y-gap`],component:v,parameters:{docs:{description:{component:i.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=430-17451&t=e05qWfQcPmc0GJEw-4`}},argTypes:{maxLength:{control:`number`},disabled:{control:`boolean`},completeAnnouncement:{control:`text`,description:`Screen-reader announcement when every slot is filled, including after paste.`},variant:{control:`inline-radio`,options:i.props.variants,description:i.props.variants.map(e=>`\`${e}\` — ${i.docs.variants[e]}`).join(`

`),table:{defaultValue:{summary:i.defaults.variants}}}},args:{maxLength:6,disabled:!1,variant:i.defaults.variants}},C={render:e=>(0,b.jsx)(v,{...x(e),"aria-label":`One-time password`,children:(0,b.jsxs)(m,{variant:e.variant,children:[(0,b.jsx)(p,{index:0}),(0,b.jsx)(p,{index:1}),(0,b.jsx)(p,{index:2}),(0,b.jsx)(p,{index:3}),(0,b.jsx)(p,{index:4}),(0,b.jsx)(p,{index:5})]})})},w={render:e=>(0,b.jsxs)(v,{...x(e),"aria-label":`One-time password`,children:[(0,b.jsxs)(m,{variant:e.variant,children:[(0,b.jsx)(p,{index:0}),(0,b.jsx)(p,{index:1}),(0,b.jsx)(p,{index:2})]}),(0,b.jsx)(g,{}),(0,b.jsxs)(m,{variant:e.variant,children:[(0,b.jsx)(p,{index:3}),(0,b.jsx)(p,{index:4}),(0,b.jsx)(p,{index:5})]})]})},T={args:{variant:`with-spacing`},render:e=>(0,b.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,b.jsx)(v,{...x(e),"aria-label":`One-time password`,children:(0,b.jsxs)(m,{variant:e.variant,children:[(0,b.jsx)(p,{index:0}),(0,b.jsx)(p,{index:1}),(0,b.jsx)(p,{index:2}),(0,b.jsx)(p,{index:3}),(0,b.jsx)(p,{index:4}),(0,b.jsx)(p,{index:5})]})}),(0,b.jsx)(v,{...x(e),disabled:!0,defaultValue:`123456`,"aria-label":`One-time password, disabled`,children:(0,b.jsxs)(m,{variant:e.variant,children:[(0,b.jsx)(p,{index:0}),(0,b.jsx)(p,{index:1}),(0,b.jsx)(p,{index:2}),(0,b.jsx)(p,{index:3}),(0,b.jsx)(p,{index:4}),(0,b.jsx)(p,{index:5})]})})]})},E={args:{disabled:!0},render:e=>(0,b.jsxs)(v,{...x(e),defaultValue:`123456`,"aria-label":`One-time password`,children:[(0,b.jsxs)(m,{variant:e.variant,children:[(0,b.jsx)(p,{index:0}),(0,b.jsx)(p,{index:1}),(0,b.jsx)(p,{index:2})]}),(0,b.jsx)(g,{}),(0,b.jsxs)(m,{variant:e.variant,children:[(0,b.jsx)(p,{index:3}),(0,b.jsx)(p,{index:4}),(0,b.jsx)(p,{index:5})]})]})},D={argTypes:{disabled:{table:{disable:!0}}},render:e=>{let[t,n]=(0,y.useState)(``),[r,i]=(0,y.useState)(``);return(0,b.jsxs)(u,{className:`w-72`,children:[(0,b.jsx)(c,{htmlFor:`otp`,children:`Verification code`}),(0,b.jsxs)(v,{id:`otp`,maxLength:e.maxLength,completeAnnouncement:e.completeAnnouncement,pattern:h,value:t,onChange:n,onComplete:i,children:[(0,b.jsxs)(m,{variant:e.variant,children:[(0,b.jsx)(p,{index:0}),(0,b.jsx)(p,{index:1}),(0,b.jsx)(p,{index:2})]}),(0,b.jsx)(g,{}),(0,b.jsxs)(m,{variant:e.variant,children:[(0,b.jsx)(p,{index:3}),(0,b.jsx)(p,{index:4}),(0,b.jsx)(p,{index:5})]})]}),(0,b.jsx)(l,{children:r?`Code ${r} verified.`:`Enter the 6-digit code sent to your email.`}),(0,b.jsx)(o,{disabled:t.length<e.maxLength,children:`Verify`})]})}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <InputOTP {...otpProps(args)} aria-label="One-time password">
      <InputOTPGroup variant={args.variant}>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
}`,...C.parameters?.docs?.source},description:{story:"The default 6-digit OTP input — tweak `maxLength`/`disabled`/`variant` via the controls.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <InputOTP {...otpProps(args)} aria-label="One-time password">
      <InputOTPGroup variant={args.variant}>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup variant={args.variant}>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
}`,...w.parameters?.docs?.source},description:{story:`Slots split into two groups with a separator, the common six-digit layout.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'with-spacing'
  },
  render: args => <div className="flex flex-col gap-4">
      <InputOTP {...otpProps(args)} aria-label="One-time password">
        <InputOTPGroup variant={args.variant}>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <InputOTP {...otpProps(args)} disabled defaultValue="123456" aria-label="One-time password, disabled">
        <InputOTPGroup variant={args.variant}>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
    </div>
}`,...T.parameters?.docs?.source},description:{story:'The `with-spacing` variant: set `variant="with-spacing"` on `InputOTPGroup` to give\neach slot its own rounded border, with a gap between slots.',...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  render: args => <InputOTP {...otpProps(args)} defaultValue="123456" aria-label="One-time password">
      <InputOTPGroup variant={args.variant}>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup variant={args.variant}>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
}`,...E.parameters?.docs?.source},description:{story:`Disabled state, pre-filled with a value.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  // \`disabled\` stays off here, matching the Angular story's reactive form.
  argTypes: {
    disabled: {
      table: {
        disable: true
      }
    }
  },
  render: args => {
    const [value, setValue] = useState('');
    const [submitted, setSubmitted] = useState('');
    return <Field className="w-72">
        <FieldLabel htmlFor="otp">Verification code</FieldLabel>
        <InputOTP id="otp" maxLength={args.maxLength} completeAnnouncement={args.completeAnnouncement} pattern={REGEXP_ONLY_DIGITS} value={value} onChange={setValue} onComplete={setSubmitted}>
          <InputOTPGroup variant={args.variant}>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup variant={args.variant}>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
        <FieldDescription>
          {submitted ? \`Code \${submitted} verified.\` : 'Enter the 6-digit code sent to your email.'}
        </FieldDescription>
        <Button disabled={value.length < args.maxLength}>Verify</Button>
      </Field>;
  }
}`,...D.parameters?.docs?.source},description:{story:`A realistic composed example: a labelled, digit-only verification code field that
enables its submit button once all slots are filled.`,...D.parameters?.docs?.description}}},O=[`Default`,`WithSeparator`,`WithSpacing`,`Disabled`,`VerificationForm`]}))();export{C as Default,E as Disabled,D as VerificationForm,w as WithSeparator,T as WithSpacing,O as __namedExportsOrder,S as default};