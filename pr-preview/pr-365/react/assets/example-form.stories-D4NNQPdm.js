import{i as e,s as t}from"./preload-helper-xPQekRTU.js";import{R as n,o as r,r as i,t as a}from"./iframe-CyyRGPlh.js";import{a as o}from"./accordion-BqKsv8XS.js";import{t as s}from"./button-DA5tiRA2.js";import{t as c}from"./button-Ch6jMozQ.js";import{d as l}from"./alert-dialog-BOCW2u7s.js";import{a as u,i as ee,r as d,t as f}from"./alert-CBaBIic9.js";import{t as p}from"./card-Dt6bVbIy.js";import{n as m}from"./aspect-ratio-DK65kgMg.js";import{t as h}from"./input-B_ng6RSf.js";import{t as g}from"./input-DiXr3BWY.js";import{t as _}from"./separator-BLBJGhrw.js";import{i as te}from"./button-group-JdqM_l3M.js";import{o as ne}from"./carousel-Bu5TudFy.js";import{t as re}from"./label-B1sRxjwY.js";import{t as v}from"./checkbox-BYcCaPoD.js";import{c as ie}from"./input-group-ulnvC4nu.js";import{t as ae}from"./input-group-DPoU-FYJ.js";import{t as oe}from"./kbd-CH-0Q1tU.js";import{d as se,u as ce}from"./command-Cw2w2Ju6.js";import{h as le}from"./context-menu-BwMKaszC.js";import{t as ue}from"./badge-DkRPAm3y.js";import{t as de}from"./checkbox-IhhrgAI3.js";import{s as fe}from"./use-data-table-D6ZDcOOI.js";import{c as pe,n as me,s as y}from"./curve-data-table-jgViSe3C.js";import{t as b}from"./dropdown-menu-D9JNbGyF.js";import{A as x,O as S,c as C,j as w,p as T}from"./curve-filter-sheet-DB25UHyo.js";import{t as E}from"./sheet-pDTpgGih.js";import{i as D}from"./curve-page-footer-CB1EHFXu.js";import{d as O,u as k}from"./curve-page-header-XBEsRJgQ.js";import{a as A,i as j,l as M,o as N,r as P,s as F,t as I}from"./field-DZYR5oSI.js";import{t as L}from"./field-Be09GT1T.js";import{o as R}from"./curve-stepper-Ck_vQaLH.js";import{o as z,s as he}from"./date-picker-input-CZmfhNMs.js";import{a as ge,i as _e}from"./hover-card-CsfrQ__H.js";import{a as ve}from"./input-otp-6S0MG-aV.js";import{d as ye}from"./item-CX9B9oWp.js";import{i as be}from"./native-select-BtbAatcc.js";import{s as xe}from"./navigation-menu-CQlaOc-K.js";import{d as Se}from"./numbered-pagination-DrmE4Q1w.js";import{r as Ce}from"./progress-BObWWM38.js";import{n as we,r as Te,t as Ee}from"./radio-group-SOevfiSm.js";import{i as De}from"./resizable-BkPVO-IJ.js";import{r as Oe}from"./scroll-area-DALJI-Ja.js";import{_ as ke,v as Ae,y as je}from"./sidebar-CGJmpqF4.js";import{n as Me}from"./slider-CgHSD5AZ.js";import{n as Ne}from"./sonner-BZmJ5vnq.js";import{n as Pe,r as Fe}from"./spinner-8halQZy4.js";import{n as Ie}from"./switch-DF_n2FXN.js";import{a as Le}from"./tabs-Yd1Ykjmc.js";import{i as Re,r as ze}from"./toggle-group-5PcdEbGG.js";import{n as Be,t as Ve}from"./pagination-C6s_avzM.js";var He=e((()=>{o()})),Ue=e((()=>{u()})),We=e((()=>{l()})),Ge=e((()=>{m()})),Ke=e((()=>{te()})),qe=e((()=>{ne()})),Je=e((()=>{ce()})),Ye=e((()=>{le()})),Xe=e((()=>{me(),y()})),Ze=e((()=>{D()})),Qe=e((()=>{S(),T(),C()})),$e=e((()=>{k()})),et=e((()=>{R()})),tt=e((()=>{_e()})),nt=e((()=>{ve()})),rt=e((()=>{ye()})),it=e((()=>{be()})),at=e((()=>{xe()})),ot=e((()=>{Ce()})),st=e((()=>{Te()})),ct=e((()=>{De()})),lt=e((()=>{Oe()})),ut=e((()=>{ke()})),dt=e((()=>{Me()})),ft=e((()=>{Ne()})),pt=e((()=>{Pe()})),mt=e((()=>{Ie()})),ht=e((()=>{Le()})),gt=e((()=>{ze()})),_t=e((()=>{a(),He(),Ue(),We(),Ge(),ge(),ue(),O(),c(),Ke(),he(),p(),qe(),de(),w(),Je(),Ye(),Xe(),Ze(),Qe(),$e(),et(),pe(),Be(),se(),b(),Fe(),L(),tt(),g(),ae(),nt(),rt(),oe(),re(),it(),at(),Ve(),z(),ot(),st(),ct(),lt(),Se(),_(),E(),ut(),je(),x(),dt(),ft(),pt(),mt(),fe(),ht(),ie(),Re(),gt(),Ae(),i()}));function vt(e){let t=[];return String(e.get(`name`)??``).trim()||t.push(`name`),/^\S+@\S+\.\S+$/.test(String(e.get(`email`)??``).trim())||t.push(`email`),e.get(`contact`)||t.push(`contact`),e.getAll(`topics`).length===0&&t.push(`topics`),e.get(`consent`)||t.push(`consent`),t}function B({initialErrors:e=[]}){let[t,n]=(0,V.useState)(e),[r,i]=(0,V.useState)(0),a=(0,V.useRef)(null);(0,V.useEffect)(()=>{a.current?.focus()},[r]);function o(e){e.preventDefault();let t=vt(new FormData(e.currentTarget));if(n(t),t.length>0){i(e=>e+1);return}}let c=e=>t.includes(e),l=(e,t=!0)=>[t&&`${e}-description`,c(e)&&`${e}-error`].filter(Boolean).join(` `)||void 0,u=(e,t=!0)=>({"aria-describedby":l(e,t),"aria-invalid":c(e)||void 0,"aria-errormessage":c(e)?`${e}-error`:void 0});return(0,H.jsx)(`form`,{noValidate:!0,onSubmit:o,children:(0,H.jsxs)(A,{children:[(0,H.jsx)(`h2`,{className:`text-xl font-semibold`,children:`Form title`}),t.length>0&&(0,H.jsxs)(f,{ref:a,id:`error-summary`,variant:`danger`,tabIndex:-1,children:[(0,H.jsx)(ee,{children:`There are errors in the form.`}),(0,H.jsx)(d,{children:(0,H.jsx)(`ul`,{children:t.map(e=>(0,H.jsx)(`li`,{children:(0,H.jsx)(`a`,{href:`#${W[e]}`,children:U[e]})},e))})})]}),(0,H.jsxs)(M,{children:[(0,H.jsx)(F,{children:(0,H.jsx)(`h3`,{children:`About you`})}),(0,H.jsxs)(A,{children:[(0,H.jsxs)(I,{"data-invalid":c(`name`),children:[(0,H.jsx)(N,{htmlFor:`name`,children:`Name`}),(0,H.jsx)(P,{id:`name-description`,children:`Enter your full name.`}),(0,H.jsx)(h,{id:`name`,name:`name`,type:`text`,placeholder:`Jan Smit`,required:!0,spellCheck:!1,autoComplete:`name`,...u(`name`)}),c(`name`)&&(0,H.jsx)(j,{id:`name-error`,children:U.name})]}),(0,H.jsxs)(I,{"data-invalid":c(`email`),children:[(0,H.jsx)(N,{htmlFor:`email`,children:`Email address`}),(0,H.jsx)(P,{id:`email-description`,children:`Enter your email address.`}),(0,H.jsx)(h,{id:`email`,name:`email`,type:`email`,placeholder:`jan.smit@example.com`,required:!0,spellCheck:!1,autoComplete:`email`,...u(`email`)}),c(`email`)&&(0,H.jsx)(j,{id:`email-error`,children:U.email})]})]})]}),(0,H.jsxs)(M,{children:[(0,H.jsx)(F,{children:(0,H.jsx)(`h3`,{children:`Your preferences`})}),(0,H.jsxs)(A,{children:[(0,H.jsxs)(M,{children:[(0,H.jsx)(F,{variant:`label`,children:`How would you like us to contact you?`}),(0,H.jsx)(P,{id:`contact-description`,children:`We only contact you about your registration.`}),(0,H.jsx)(Ee,{name:`contact`,required:!0,children:G.map(e=>(0,H.jsxs)(I,{orientation:`horizontal`,children:[(0,H.jsx)(we,{id:`contact-${e.value}`,value:e.value,...u(`contact`)}),(0,H.jsx)(N,{htmlFor:`contact-${e.value}`,children:e.label})]},e.value))}),c(`contact`)&&(0,H.jsx)(j,{id:`contact-error`,children:U.contact})]}),(0,H.jsxs)(M,{children:[(0,H.jsx)(F,{variant:`label`,children:`Which topics are you interested in?`}),(0,H.jsx)(P,{id:`topics-description`,children:`Choose one or more.`}),(0,H.jsx)(A,{children:K.map(e=>(0,H.jsxs)(I,{orientation:`horizontal`,children:[(0,H.jsx)(v,{id:`topics-${e.value}`,name:`topics`,value:e.value,...u(`topics`)}),(0,H.jsx)(N,{htmlFor:`topics-${e.value}`,children:e.label})]},e.value))}),c(`topics`)&&(0,H.jsx)(j,{id:`topics-error`,children:U.topics})]})]})]}),(0,H.jsxs)(I,{"data-invalid":c(`consent`),children:[(0,H.jsxs)(I,{orientation:`horizontal`,children:[(0,H.jsx)(v,{id:`consent`,name:`consent`,value:`yes`,required:!0,...u(`consent`,!1)}),(0,H.jsx)(N,{htmlFor:`consent`,children:`I agree to the privacy statement.`})]}),c(`consent`)&&(0,H.jsx)(j,{id:`consent-error`,children:U.consent})]}),(0,H.jsx)(I,{orientation:`horizontal`,children:(0,H.jsx)(s,{type:`submit`,children:`Submit`})})]})})}var V,H,U,W,G,K,q=e((()=>{V=t(n(),1),_t(),H=r(),U={name:`Enter your first and last name.`,email:`Enter a valid email address, such as jan.smit@example.com.`,contact:`Choose how you would like us to contact you.`,topics:`Choose at least one topic.`,consent:`Agree to the privacy statement to continue.`},W={name:`name`,email:`email`,contact:`contact-email`,topics:`topics-research`,consent:`consent`},G=[{value:`email`,label:`Email`},{value:`phone`,label:`Phone`},{value:`post`,label:`Post`}],K=[{value:`research`,label:`Research`},{value:`education`,label:`Education`},{value:`security`,label:`Security`}],B.__docgenInfo={description:``,methods:[],displayName:`ExampleForm`,props:{initialErrors:{required:!1,tsType:{name:`Array`,elements:[{name:`union`,raw:`'name' | 'email' | 'contact' | 'topics' | 'consent'`,elements:[{name:`literal`,value:`'name'`},{name:`literal`,value:`'email'`},{name:`literal`,value:`'contact'`},{name:`literal`,value:`'topics'`},{name:`literal`,value:`'consent'`}]}],raw:`FieldName[]`},description:`Fields that are already invalid when the page loads, e.g. after server-side validation.`,defaultValue:{value:`[]`,computed:!1}}}}})),J,yt=e((()=>{J=`'use client';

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