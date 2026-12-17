import{i as e,s as t}from"./preload-helper-xPQekRTU.js";import{R as n,o as r,r as i,t as a}from"./iframe-B2y_z6yi.js";import{a as o}from"./accordion-CB4QYmEB.js";import{t as s}from"./button-DCgeM2CB.js";import{t as c}from"./button-Bx-nHYH7.js";import{d as l}from"./alert-dialog-DPXzkMl-.js";import{a as u,i as ee,r as d,t as f}from"./alert-BbICYjN-.js";import{t as p}from"./card-CY7-APHS.js";import{n as m}from"./aspect-ratio-FZwaOgjt.js";import{t as h}from"./input-BAe1JGiW.js";import{t as g}from"./input-Bfw6sizI.js";import{t as _}from"./separator-BvXaLupx.js";import{i as te}from"./button-group-5lJtW-52.js";import{t as ne}from"./spinner-CO5V4--c.js";import{o as re}from"./carousel-CQMtJIoZ.js";import{t as ie}from"./label-DwEgq5p9.js";import{t as v}from"./checkbox-BrH4lDFZ.js";import{c as ae}from"./input-group-BGRzihLY.js";import{t as oe}from"./input-group-Cszva2GC.js";import{t as se}from"./kbd-jsgXzWD8.js";import{d as ce,u as le}from"./command-DbtYwIss.js";import{h as ue}from"./context-menu-Bpwrc8yB.js";import{t as de}from"./badge-BuUdGISP.js";import{t as fe}from"./checkbox-BCP1xAw_.js";import{s as pe}from"./use-data-table-BhlVqxCB.js";import{c as me,n as y,s as b}from"./curve-data-table-a01JJKVO.js";import{t as x}from"./dropdown-menu-CpT8sGxa.js";import{A as S,O as C,c as w,j as T,p as E}from"./curve-filter-sheet-CLeHMiCp.js";import{t as D}from"./sheet-ComdL6H0.js";import{i as O}from"./curve-page-footer-97lcUBjX.js";import{d as k,u as A}from"./curve-page-header-Bpd9IFo4.js";import{a as j,i as M,l as N,o as P,r as F,s as I,t as L}from"./field-B50GibCQ.js";import{t as R}from"./field-BwYwKexy.js";import{o as z}from"./curve-stepper-DT8ORutb.js";import{o as he,s as ge}from"./date-picker-input-CBA3B5jH.js";import{a as _e,i as ve}from"./hover-card-LMLIofC9.js";import{a as ye}from"./input-otp-BPHY_4eb.js";import{d as be}from"./item-ghAPndRI.js";import{i as xe}from"./native-select-Drk-BJEw.js";import{s as Se}from"./navigation-menu-P-COfRJu.js";import{d as Ce}from"./numbered-pagination-DS36fDLP.js";import{r as we}from"./progress-9Xwgt1XB.js";import{n as Te,r as Ee,t as De}from"./radio-group-CKHo8rip.js";import{i as Oe}from"./resizable-B99xsbTj.js";import{r as ke}from"./scroll-area-CGOuiFsJ.js";import{_ as Ae,v as je,y as Me}from"./sidebar-BhloCccw.js";import{n as Ne}from"./slider-YKfBIUE-.js";import{n as Pe}from"./sonner-D_R65969.js";import{t as Fe}from"./empty-DDCgchHj.js";import{n as Ie}from"./switch-Cyc9VSpa.js";import{a as Le}from"./tabs-CsLYowyL.js";import{i as Re,r as ze}from"./toggle-group-6XmTEJIP.js";import{n as Be,t as Ve}from"./pagination-65ZfxZIF.js";var He=e((()=>{o()})),Ue=e((()=>{u()})),We=e((()=>{l()})),Ge=e((()=>{m()})),Ke=e((()=>{te()})),qe=e((()=>{re()})),Je=e((()=>{le()})),Ye=e((()=>{ue()})),Xe=e((()=>{y(),b()})),Ze=e((()=>{O()})),Qe=e((()=>{C(),E(),w()})),$e=e((()=>{A()})),et=e((()=>{z()})),tt=e((()=>{ve()})),nt=e((()=>{ye()})),rt=e((()=>{be()})),it=e((()=>{xe()})),at=e((()=>{Se()})),ot=e((()=>{we()})),st=e((()=>{Ee()})),ct=e((()=>{Oe()})),lt=e((()=>{ke()})),ut=e((()=>{Ae()})),dt=e((()=>{Ne()})),ft=e((()=>{Pe()})),pt=e((()=>{Ie()})),mt=e((()=>{Le()})),B=e((()=>{ze()})),ht=e((()=>{a(),He(),Ue(),We(),Ge(),_e(),de(),k(),c(),Ke(),ge(),p(),qe(),fe(),T(),Je(),Ye(),Xe(),Ze(),Qe(),$e(),et(),me(),Be(),ce(),x(),Fe(),R(),tt(),g(),oe(),nt(),rt(),se(),ie(),it(),at(),Ve(),he(),ot(),st(),ct(),lt(),Ce(),_(),D(),ut(),Me(),S(),dt(),ft(),ne(),pt(),pe(),mt(),ae(),Re(),B(),je(),i()}));function gt(e){let t=[];return String(e.get(`name`)??``).trim()||t.push(`name`),/^\S+@\S+\.\S+$/.test(String(e.get(`email`)??``).trim())||t.push(`email`),e.get(`contact`)||t.push(`contact`),e.getAll(`topics`).length===0&&t.push(`topics`),e.get(`consent`)||t.push(`consent`),t}function V({initialErrors:e=[]}){let[t,n]=(0,H.useState)(e),[r,i]=(0,H.useState)(0),a=(0,H.useRef)(null);(0,H.useEffect)(()=>{a.current?.focus()},[r]);function o(e){e.preventDefault();let t=gt(new FormData(e.currentTarget));if(n(t),t.length>0){i(e=>e+1);return}}let c=e=>t.includes(e),l=(e,t=!0)=>[t&&`${e}-description`,c(e)&&`${e}-error`].filter(Boolean).join(` `)||void 0,u=(e,t=!0)=>({"aria-describedby":l(e,t),"aria-invalid":c(e)||void 0,"aria-errormessage":c(e)?`${e}-error`:void 0});return(0,U.jsx)(`form`,{noValidate:!0,onSubmit:o,children:(0,U.jsxs)(j,{children:[(0,U.jsx)(`h2`,{className:`text-xl font-semibold`,children:`Form title`}),t.length>0&&(0,U.jsxs)(f,{ref:a,id:`error-summary`,variant:`danger`,tabIndex:-1,children:[(0,U.jsx)(ee,{children:`There are errors in the form.`}),(0,U.jsx)(d,{children:(0,U.jsx)(`ul`,{children:t.map(e=>(0,U.jsx)(`li`,{children:(0,U.jsx)(`a`,{href:`#${G[e]}`,children:W[e]})},e))})})]}),(0,U.jsxs)(N,{children:[(0,U.jsx)(I,{children:(0,U.jsx)(`h3`,{children:`About you`})}),(0,U.jsxs)(j,{children:[(0,U.jsxs)(L,{"data-invalid":c(`name`),children:[(0,U.jsx)(P,{htmlFor:`name`,children:`Name`}),(0,U.jsx)(F,{id:`name-description`,children:`Enter your full name.`}),(0,U.jsx)(h,{id:`name`,name:`name`,type:`text`,placeholder:`Jan Smit`,required:!0,spellCheck:!1,autoComplete:`name`,...u(`name`)}),c(`name`)&&(0,U.jsx)(M,{id:`name-error`,children:W.name})]}),(0,U.jsxs)(L,{"data-invalid":c(`email`),children:[(0,U.jsx)(P,{htmlFor:`email`,children:`Email address`}),(0,U.jsx)(F,{id:`email-description`,children:`Enter your email address.`}),(0,U.jsx)(h,{id:`email`,name:`email`,type:`email`,placeholder:`jan.smit@example.com`,required:!0,spellCheck:!1,autoComplete:`email`,...u(`email`)}),c(`email`)&&(0,U.jsx)(M,{id:`email-error`,children:W.email})]})]})]}),(0,U.jsxs)(N,{children:[(0,U.jsx)(I,{children:(0,U.jsx)(`h3`,{children:`Your preferences`})}),(0,U.jsxs)(j,{children:[(0,U.jsxs)(N,{children:[(0,U.jsx)(I,{variant:`label`,children:`How would you like us to contact you?`}),(0,U.jsx)(F,{id:`contact-description`,children:`We only contact you about your registration.`}),(0,U.jsx)(De,{name:`contact`,required:!0,children:K.map(e=>(0,U.jsxs)(L,{orientation:`horizontal`,children:[(0,U.jsx)(Te,{id:`contact-${e.value}`,value:e.value,...u(`contact`)}),(0,U.jsx)(P,{htmlFor:`contact-${e.value}`,children:e.label})]},e.value))}),c(`contact`)&&(0,U.jsx)(M,{id:`contact-error`,children:W.contact})]}),(0,U.jsxs)(N,{children:[(0,U.jsx)(I,{variant:`label`,children:`Which topics are you interested in?`}),(0,U.jsx)(F,{id:`topics-description`,children:`Choose one or more.`}),(0,U.jsx)(j,{children:q.map(e=>(0,U.jsxs)(L,{orientation:`horizontal`,children:[(0,U.jsx)(v,{id:`topics-${e.value}`,name:`topics`,value:e.value,...u(`topics`)}),(0,U.jsx)(P,{htmlFor:`topics-${e.value}`,children:e.label})]},e.value))}),c(`topics`)&&(0,U.jsx)(M,{id:`topics-error`,children:W.topics})]})]})]}),(0,U.jsxs)(L,{"data-invalid":c(`consent`),children:[(0,U.jsxs)(L,{orientation:`horizontal`,children:[(0,U.jsx)(v,{id:`consent`,name:`consent`,value:`yes`,required:!0,...u(`consent`,!1)}),(0,U.jsx)(P,{htmlFor:`consent`,children:`I agree to the privacy statement.`})]}),c(`consent`)&&(0,U.jsx)(M,{id:`consent-error`,children:W.consent})]}),(0,U.jsx)(L,{orientation:`horizontal`,children:(0,U.jsx)(s,{type:`submit`,children:`Submit`})})]})})}var H,U,W,G,K,q,_t=e((()=>{H=t(n(),1),ht(),U=r(),W={name:`Enter your first and last name.`,email:`Enter a valid email address, such as jan.smit@example.com.`,contact:`Choose how you would like us to contact you.`,topics:`Choose at least one topic.`,consent:`Agree to the privacy statement to continue.`},G={name:`name`,email:`email`,contact:`contact-email`,topics:`topics-research`,consent:`consent`},K=[{value:`email`,label:`Email`},{value:`phone`,label:`Phone`},{value:`post`,label:`Post`}],q=[{value:`research`,label:`Research`},{value:`education`,label:`Education`},{value:`security`,label:`Security`}],V.__docgenInfo={description:``,methods:[],displayName:`ExampleForm`,props:{initialErrors:{required:!1,tsType:{name:`Array`,elements:[{name:`union`,raw:`'name' | 'email' | 'contact' | 'topics' | 'consent'`,elements:[{name:`literal`,value:`'name'`},{name:`literal`,value:`'email'`},{name:`literal`,value:`'contact'`},{name:`literal`,value:`'topics'`},{name:`literal`,value:`'consent'`}]}],raw:`FieldName[]`},description:`Fields that are already invalid when the page loads, e.g. after server-side validation.`,defaultValue:{value:`[]`,computed:!1}}}}})),J,vt=e((()=>{J=`'use client';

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
`})),Y,X,Z,Q,$;e((()=>{_t(),vt(),Y=r(),X={title:`Examples/Forms`,component:V,tags:[`autodocs`],decorators:[e=>(0,Y.jsx)(`div`,{className:`w-full max-w-md min-w-100`,children:(0,Y.jsx)(e,{})})],parameters:{docs:{description:{component:`A form with accessible error messages, built with Curve components. Submit the empty form to see the error summary: focus moves to it, and each error links to its field. Why each part is there is explained in [Formulieren bouwen](?path=/docs/curve-voor-developers--formulieren-bouwen).`},source:{code:J.replace(`from '@/index'`,`from '@surfnet/curve-react'`),language:`tsx`}}}},Z={},Q={args:{initialErrors:[`name`,`email`]}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source},description:{story:`The empty form. Press Submit to see the validation.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    initialErrors: ['name', 'email']
  }
}`,...Q.parameters?.docs?.source},description:{story:`The page loads with errors, e.g. after server-side validation: focus starts on the summary.`,...Q.parameters?.docs?.description}}},$=[`Default`,`WithErrors`]}))();export{Z as Default,Q as WithErrors,$ as __namedExportsOrder,X as default};