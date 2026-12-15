import{i as e,s as t}from"./preload-helper-xPQekRTU.js";import{R as n,o as r,r as i,t as a}from"./iframe-B4NPqIbu.js";import{a as o}from"./accordion-CiAOt4zK.js";import{t as s}from"./button-Bh5lir9L.js";import{t as c}from"./button-DnzvRf3Q.js";import{d as l}from"./alert-dialog-FJIvE_Nn.js";import{a as u,i as ee,r as d,t as f}from"./alert-CIJReL1a.js";import{t as p}from"./card-C-DojQHu.js";import{n as m}from"./aspect-ratio-7ebJKh_Z.js";import{t as h}from"./input-Bu338Kr5.js";import{t as g}from"./input-CO2TY3VH.js";import{t as _}from"./separator-DER_srU2.js";import{i as te}from"./button-group-C9Q5jstY.js";import{t as ne}from"./spinner-DKWNTz3y.js";import{o as re}from"./carousel-D7l9joP_.js";import{t as ie}from"./label-CWVY8j5u.js";import{t as v}from"./checkbox-DWd4l54o.js";import{c as ae}from"./input-group-5LvWuzKz.js";import{t as oe}from"./input-group-B8NF3gOd.js";import{t as se}from"./kbd-UA2mpVZ-.js";import{d as ce,u as le}from"./command-bqUsF0mf.js";import{h as ue}from"./context-menu-DLLHVzb2.js";import{t as de}from"./badge-DTLm1dJO.js";import{t as fe}from"./checkbox-DZfsw4EQ.js";import{s as pe}from"./use-data-table-BfLFTdy9.js";import{c as me,n as y,s as b}from"./curve-data-table-DXRjGOiD.js";import{t as x}from"./dropdown-menu-DdeCaKRP.js";import{A as S,O as C,c as w,j as T,p as E}from"./curve-filter-sheet-um2R2Yn6.js";import{t as D}from"./sheet-Bywuwajm.js";import{a as O,i as k}from"./curve-language-toggle-B6nkXVc-.js";import{i as A}from"./curve-page-footer-C1WZa70r.js";import{d as j,u as M}from"./curve-page-header-D0zbQm-R.js";import{a as N,i as P,l as F,o as I,r as L,s as R,t as z}from"./field-Cu2zyGUV.js";import{t as he}from"./field-kyFG-HEV.js";import{o as ge}from"./curve-stepper-D4KPeuu3.js";import{o as _e,s as ve}from"./date-picker-input-C9BaenCM.js";import{a as ye,i as be}from"./hover-card-BLxzwVaK.js";import{a as xe}from"./input-otp-D5wcNQvO.js";import{d as Se}from"./item-DiUUOMq2.js";import{s as Ce}from"./navigation-menu-BZwuuccn.js";import{d as we}from"./numbered-pagination-CWOe5usI.js";import{r as Te}from"./progress-DhIBTuWC.js";import{n as Ee,r as De,t as Oe}from"./radio-group-Dy_wDSVo.js";import{i as ke}from"./resizable-Ba1vGdtr.js";import{r as Ae}from"./scroll-area-C76dWqMw.js";import{_ as je,v as Me,y as Ne}from"./sidebar-BeW0BDvX.js";import{n as Pe}from"./slider-BL67xLF4.js";import{n as Fe}from"./sonner-ZGAI_nAX.js";import{t as Ie}from"./empty-CJGPTpZH.js";import{n as Le}from"./switch-CKFJllEv.js";import{a as Re}from"./tabs-DL77T0xZ.js";import{i as ze,r as Be}from"./toggle-group-1zNagYrr.js";import{n as Ve,t as He}from"./pagination-DXlULvv4.js";var Ue=e((()=>{o()})),We=e((()=>{u()})),Ge=e((()=>{l()})),Ke=e((()=>{m()})),qe=e((()=>{te()})),Je=e((()=>{re()})),Ye=e((()=>{le()})),Xe=e((()=>{ue()})),Ze=e((()=>{y(),b()})),Qe=e((()=>{k()})),$e=e((()=>{A()})),et=e((()=>{C(),E(),w()})),tt=e((()=>{M()})),nt=e((()=>{ge()})),rt=e((()=>{be()})),it=e((()=>{xe()})),at=e((()=>{Se()})),ot=e((()=>{Ce()})),st=e((()=>{Te()})),ct=e((()=>{De()})),lt=e((()=>{ke()})),ut=e((()=>{Ae()})),dt=e((()=>{je()})),ft=e((()=>{Pe()})),pt=e((()=>{Fe()})),mt=e((()=>{Le()})),ht=e((()=>{Re()})),gt=e((()=>{Be()})),_t=e((()=>{a(),Ue(),We(),Ge(),Ke(),ye(),de(),j(),c(),qe(),ve(),p(),Je(),fe(),T(),Ye(),Xe(),Ze(),Qe(),$e(),et(),tt(),nt(),me(),Ve(),ce(),x(),Ie(),he(),rt(),g(),oe(),it(),at(),se(),ie(),O(),ot(),He(),_e(),st(),ct(),lt(),ut(),we(),_(),D(),dt(),Ne(),S(),ft(),pt(),ne(),mt(),pe(),ht(),ae(),ze(),gt(),Me(),i()}));function vt(e){let t=[];return String(e.get(`name`)??``).trim()||t.push(`name`),/^\S+@\S+\.\S+$/.test(String(e.get(`email`)??``).trim())||t.push(`email`),e.get(`contact`)||t.push(`contact`),e.getAll(`topics`).length===0&&t.push(`topics`),e.get(`consent`)||t.push(`consent`),t}function B({initialErrors:e=[]}){let[t,n]=(0,V.useState)(e),[r,i]=(0,V.useState)(0),a=(0,V.useRef)(null);(0,V.useEffect)(()=>{a.current?.focus()},[r]);function o(e){e.preventDefault();let t=vt(new FormData(e.currentTarget));if(n(t),t.length>0){i(e=>e+1);return}}let c=e=>t.includes(e),l=(e,t=!0)=>[t&&`${e}-description`,c(e)&&`${e}-error`].filter(Boolean).join(` `)||void 0,u=(e,t=!0)=>({"aria-describedby":l(e,t),"aria-invalid":c(e)||void 0,"aria-errormessage":c(e)?`${e}-error`:void 0});return(0,H.jsx)(`form`,{noValidate:!0,onSubmit:o,children:(0,H.jsxs)(N,{children:[(0,H.jsx)(`h2`,{className:`text-xl font-semibold`,children:`Form title`}),t.length>0&&(0,H.jsxs)(f,{ref:a,id:`error-summary`,variant:`danger`,tabIndex:-1,children:[(0,H.jsx)(ee,{children:`There are errors in the form.`}),(0,H.jsx)(d,{children:(0,H.jsx)(`ul`,{children:t.map(e=>(0,H.jsx)(`li`,{children:(0,H.jsx)(`a`,{href:`#${W[e]}`,children:U[e]})},e))})})]}),(0,H.jsxs)(F,{children:[(0,H.jsx)(R,{children:(0,H.jsx)(`h3`,{children:`About you`})}),(0,H.jsxs)(N,{children:[(0,H.jsxs)(z,{"data-invalid":c(`name`),children:[(0,H.jsx)(I,{htmlFor:`name`,children:`Name`}),(0,H.jsx)(L,{id:`name-description`,children:`Enter your full name.`}),(0,H.jsx)(h,{id:`name`,name:`name`,type:`text`,placeholder:`Jan Smit`,required:!0,spellCheck:!1,autoComplete:`name`,...u(`name`)}),c(`name`)&&(0,H.jsx)(P,{id:`name-error`,children:U.name})]}),(0,H.jsxs)(z,{"data-invalid":c(`email`),children:[(0,H.jsx)(I,{htmlFor:`email`,children:`Email address`}),(0,H.jsx)(L,{id:`email-description`,children:`Enter your email address.`}),(0,H.jsx)(h,{id:`email`,name:`email`,type:`email`,placeholder:`jan.smit@example.com`,required:!0,spellCheck:!1,autoComplete:`email`,...u(`email`)}),c(`email`)&&(0,H.jsx)(P,{id:`email-error`,children:U.email})]})]})]}),(0,H.jsxs)(F,{children:[(0,H.jsx)(R,{children:(0,H.jsx)(`h3`,{children:`Your preferences`})}),(0,H.jsxs)(N,{children:[(0,H.jsxs)(F,{children:[(0,H.jsx)(R,{variant:`label`,children:`How would you like us to contact you?`}),(0,H.jsx)(L,{id:`contact-description`,children:`We only contact you about your registration.`}),(0,H.jsx)(Oe,{name:`contact`,required:!0,children:G.map(e=>(0,H.jsxs)(z,{orientation:`horizontal`,children:[(0,H.jsx)(Ee,{id:`contact-${e.value}`,value:e.value,...u(`contact`)}),(0,H.jsx)(I,{htmlFor:`contact-${e.value}`,children:e.label})]},e.value))}),c(`contact`)&&(0,H.jsx)(P,{id:`contact-error`,children:U.contact})]}),(0,H.jsxs)(F,{children:[(0,H.jsx)(R,{variant:`label`,children:`Which topics are you interested in?`}),(0,H.jsx)(L,{id:`topics-description`,children:`Choose one or more.`}),(0,H.jsx)(N,{children:K.map(e=>(0,H.jsxs)(z,{orientation:`horizontal`,children:[(0,H.jsx)(v,{id:`topics-${e.value}`,name:`topics`,value:e.value,...u(`topics`)}),(0,H.jsx)(I,{htmlFor:`topics-${e.value}`,children:e.label})]},e.value))}),c(`topics`)&&(0,H.jsx)(P,{id:`topics-error`,children:U.topics})]})]})]}),(0,H.jsxs)(z,{"data-invalid":c(`consent`),children:[(0,H.jsxs)(z,{orientation:`horizontal`,children:[(0,H.jsx)(v,{id:`consent`,name:`consent`,value:`yes`,required:!0,...u(`consent`,!1)}),(0,H.jsx)(I,{htmlFor:`consent`,children:`I agree to the privacy statement.`})]}),c(`consent`)&&(0,H.jsx)(P,{id:`consent-error`,children:U.consent})]}),(0,H.jsx)(z,{orientation:`horizontal`,children:(0,H.jsx)(s,{type:`submit`,children:`Submit`})})]})})}var V,H,U,W,G,K,q=e((()=>{V=t(n(),1),_t(),H=r(),U={name:`Enter your first and last name.`,email:`Enter a valid email address, such as jan.smit@example.com.`,contact:`Choose how you would like us to contact you.`,topics:`Choose at least one topic.`,consent:`Agree to the privacy statement to continue.`},W={name:`name`,email:`email`,contact:`contact-email`,topics:`topics-research`,consent:`consent`},G=[{value:`email`,label:`Email`},{value:`phone`,label:`Phone`},{value:`post`,label:`Post`}],K=[{value:`research`,label:`Research`},{value:`education`,label:`Education`},{value:`security`,label:`Security`}],B.__docgenInfo={description:``,methods:[],displayName:`ExampleForm`,props:{initialErrors:{required:!1,tsType:{name:`Array`,elements:[{name:`union`,raw:`'name' | 'email' | 'contact' | 'topics' | 'consent'`,elements:[{name:`literal`,value:`'name'`},{name:`literal`,value:`'email'`},{name:`literal`,value:`'contact'`},{name:`literal`,value:`'topics'`},{name:`literal`,value:`'consent'`}]}],raw:`FieldName[]`},description:`Fields that are already invalid when the page loads, e.g. after server-side validation.`,defaultValue:{value:`[]`,computed:!1}}}}})),J,yt=e((()=>{J=`'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Checkbox,
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Input,
  RadioGroup,
  RadioGroupItem,
} from '@/index';

type FieldName = 'name' | 'email' | 'contact' | 'topics' | 'consent';

const messages: Record<FieldName, string> = {
  name: 'Enter your first and last name.',
  email: 'Enter a valid email address, such as jan.smit@example.com.',
  contact: 'Choose how you would like us to contact you.',
  topics: 'Choose at least one topic.',
  consent: 'Agree to the privacy statement to continue.',
};

// Where each link in the error summary goes. For a group, that's its first option.
const targets: Record<FieldName, string> = {
  name: 'name',
  email: 'email',
  contact: 'contact-email',
  topics: 'topics-research',
  consent: 'consent',
};

const contactOptions = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' },
  { value: 'post', label: 'Post' },
];

const topicOptions = [
  { value: 'research', label: 'Research' },
  { value: 'education', label: 'Education' },
  { value: 'security', label: 'Security' },
];

function validate(data: FormData): FieldName[] {
  const errors: FieldName[] = [];
  if (!String(data.get('name') ?? '').trim()) errors.push('name');
  if (!/^\\S+@\\S+\\.\\S+$/.test(String(data.get('email') ?? '').trim())) errors.push('email');
  if (!data.get('contact')) errors.push('contact');
  if (data.getAll('topics').length === 0) errors.push('topics');
  if (!data.get('consent')) errors.push('consent');
  return errors;
}

export type ExampleFormProps = {
  /** Fields that are already invalid when the page loads, e.g. after server-side validation. */
  initialErrors?: FieldName[];
};

export function ExampleForm({ initialErrors = [] }: ExampleFormProps) {
  const [errors, setErrors] = useState<FieldName[]>(initialErrors);
  const [attempt, setAttempt] = useState(0);
  const errorSummary = useRef<HTMLDivElement>(null);

  // After every failed submit, and on load when there are errors already: move focus to the
  // summary. An effect runs after rendering, so the element exists by then.
  useEffect(() => {
    errorSummary.current?.focus();
  }, [attempt]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const newErrors = validate(new FormData(event.currentTarget));
    setErrors(newErrors);
    if (newErrors.length > 0) {
      setAttempt((a) => a + 1);
      return;
    }
    // Submit…
  }

  const hasError = (field: FieldName) => errors.includes(field);

  // Link the description (if the field has one) always, and the error message only when there is one.
  const describedBy = (field: FieldName, hasDescription = true) =>
    [hasDescription && \`\${field}-description\`, hasError(field) && \`\${field}-error\`]
      .filter(Boolean)
      .join(' ') || undefined;

  // The props every invalid control needs, so its error is styled, announced and linked.
  const invalidProps = (field: FieldName, hasDescription = true) => ({
    'aria-describedby': describedBy(field, hasDescription),
    'aria-invalid': hasError(field) || undefined,
    'aria-errormessage': hasError(field) ? \`\${field}-error\` : undefined,
  });

  return (
    <form noValidate onSubmit={submit}>
      <FieldGroup>
        <h2 className="text-xl font-semibold">Form title</h2>

        {errors.length > 0 && (
          <Alert ref={errorSummary} id="error-summary" variant="danger" tabIndex={-1}>
            <AlertTitle>There are errors in the form.</AlertTitle>
            <AlertDescription>
              <ul>
                {errors.map((field) => (
                  <li key={field}>
                    <a href={\`#\${targets[field]}\`}>{messages[field]}</a>
                  </li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        )}

        <FieldSet>
          <FieldLegend>
            <h3>About you</h3>
          </FieldLegend>

          <FieldGroup>
            <Field data-invalid={hasError('name')}>
              <FieldLabel htmlFor="name">Name</FieldLabel>
              <FieldDescription id="name-description">Enter your full name.</FieldDescription>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Jan Smit"
                required
                spellCheck={false}
                autoComplete="name"
                {...invalidProps('name')}
              />
              {hasError('name') && <FieldError id="name-error">{messages.name}</FieldError>}
            </Field>

            <Field data-invalid={hasError('email')}>
              <FieldLabel htmlFor="email">Email address</FieldLabel>
              <FieldDescription id="email-description">Enter your email address.</FieldDescription>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="jan.smit@example.com"
                required
                spellCheck={false}
                autoComplete="email"
                {...invalidProps('email')}
              />
              {hasError('email') && <FieldError id="email-error">{messages.email}</FieldError>}
            </Field>
          </FieldGroup>
        </FieldSet>

        <FieldSet>
          <FieldLegend>
            <h3>Your preferences</h3>
          </FieldLegend>

          <FieldGroup>
            {/* Radio group: one choice. The fieldset's legend is the question. */}
            <FieldSet>
              <FieldLegend variant="label">How would you like us to contact you?</FieldLegend>
              <FieldDescription id="contact-description">
                We only contact you about your registration.
              </FieldDescription>
              <RadioGroup name="contact" required>
                {contactOptions.map((option) => (
                  <Field key={option.value} orientation="horizontal">
                    <RadioGroupItem
                      id={\`contact-\${option.value}\`}
                      value={option.value}
                      {...invalidProps('contact')}
                    />
                    <FieldLabel htmlFor={\`contact-\${option.value}\`}>{option.label}</FieldLabel>
                  </Field>
                ))}
              </RadioGroup>
              {hasError('contact') && (
                <FieldError id="contact-error">{messages.contact}</FieldError>
              )}
            </FieldSet>

            {/* Checkbox group: one or more choices. */}
            <FieldSet>
              <FieldLegend variant="label">Which topics are you interested in?</FieldLegend>
              <FieldDescription id="topics-description">Choose one or more.</FieldDescription>
              <FieldGroup>
                {topicOptions.map((option) => (
                  <Field key={option.value} orientation="horizontal">
                    <Checkbox
                      id={\`topics-\${option.value}\`}
                      name="topics"
                      value={option.value}
                      {...invalidProps('topics')}
                    />
                    <FieldLabel htmlFor={\`topics-\${option.value}\`}>{option.label}</FieldLabel>
                  </Field>
                ))}
              </FieldGroup>
              {hasError('topics') && <FieldError id="topics-error">{messages.topics}</FieldError>}
            </FieldSet>
          </FieldGroup>
        </FieldSet>

        {/* A single checkbox: its label is the statement you agree to. */}
        <Field data-invalid={hasError('consent')}>
          <Field orientation="horizontal">
            <Checkbox
              id="consent"
              name="consent"
              value="yes"
              required
              {...invalidProps('consent', false)}
            />
            <FieldLabel htmlFor="consent">I agree to the privacy statement.</FieldLabel>
          </Field>
          {hasError('consent') && <FieldError id="consent-error">{messages.consent}</FieldError>}
        </Field>

        <Field orientation="horizontal">
          <Button type="submit">Submit</Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
`})),Y,X,Z,Q,$;e((()=>{q(),yt(),Y=r(),X={title:`Examples/Forms`,component:B,tags:[`autodocs`],decorators:[e=>(0,Y.jsx)(`div`,{className:`w-full max-w-md min-w-100`,children:(0,Y.jsx)(e,{})})],parameters:{docs:{description:{component:`A form with accessible error messages, built with Curve components. Submit the empty form to see the error summary: focus moves to it, and each error links to its field. Why each part is there is explained in [Formulieren bouwen](?path=/docs/curve-voor-developers--formulieren-bouwen).`},source:{code:J.replace(`from '@/index'`,`from '@surfnet/curve-react'`),language:`tsx`}}}},Z={},Q={args:{initialErrors:[`name`,`email`]}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source},description:{story:`The empty form. Press Submit to see the validation.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    initialErrors: ['name', 'email']
  }
}`,...Q.parameters?.docs?.source},description:{story:`The page loads with errors, e.g. after server-side validation: focus starts on the summary.`,...Q.parameters?.docs?.description}}},$=[`Default`,`WithErrors`]}))();export{Z as Default,Q as WithErrors,$ as __namedExportsOrder,X as default};