import{i as e,s as t}from"./preload-helper-xPQekRTU.js";import{F as n,o as r}from"./iframe-B-I4Wq9-.js";import{t as i,yt as a}from"./dist-DgXMlefj.js";import{a as o,l as s,o as c,r as l}from"./calendar-qZFVrXAd.js";import{i as u,o as d,r as f,t as p}from"./field-BjYvDxFv.js";import{t as m}from"./field-B3uK6VM4.js";import{a as h,i as g,n as _,r as v,t as y}from"./date-picker-input-DSOGZDiH.js";var b,x,S,C,w,T,E,D,O,k;e((()=>{b=t(n(),1),c(),l(),i(),m(),h(),_(),x=r(),S={title:`Components/DatePicker`,tags:[`a11y-minor`],component:v,parameters:{docs:{description:{component:a.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=302-6273&t=vT3gKkMDSpQaeqci-4`}}},C={render:function(){let[e,t]=b.useState();return(0,x.jsx)(v,{date:e,onDateChange:t})}},w={render:function(){let[e,t]=b.useState(new Date);return(0,x.jsx)(v,{date:e,onDateChange:t})}},T={render:function(){let[e,t]=b.useState();return(0,x.jsx)(g,{dateRange:e,onDateRangeChange:t})}},E={render:function(){let[e,t]=b.useState(new Date(2026,9,26)),[n,r]=b.useState({from:new Date(2026,9,26),to:new Date(2026,9,30)});return(0,x.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,x.jsx)(v,{date:e,onDateChange:t,locale:o,formatDate:e=>s(e,`PPP`,{locale:o})}),(0,x.jsx)(g,{dateRange:n,onDateRangeChange:r,locale:o,formatDate:e=>s(e,`d MMM y`,{locale:o}),formatRange:(e,t)=>`${s(e,`d MMM y`,{locale:o})} t/m ${s(t,`d MMM y`,{locale:o})}`})]})}},D={render:function(){let[e,t]=b.useState();return(0,x.jsxs)(p,{className:`w-72`,children:[(0,x.jsx)(d,{htmlFor:`start-date`,children:`Start date`}),(0,x.jsx)(y,{id:`start-date`,date:e,onDateChange:t,placeholder:`Oct 26, 2026`,"aria-describedby":`start-date-description`}),(0,x.jsx)(f,{id:`start-date-description`,children:`Type a date or use the calendar.`})]})}},O={render:function(){let[e,t]=b.useState();return(0,x.jsxs)(p,{"data-invalid":!0,className:`w-72`,children:[(0,x.jsx)(d,{htmlFor:`end-date`,children:`End date`}),(0,x.jsx)(y,{id:`end-date`,date:e,onDateChange:t,"aria-invalid":!0,"aria-describedby":`end-date-error`}),(0,x.jsx)(u,{id:`end-date-error`,children:`Enter an end date.`})]})}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: function DefaultDatePicker() {
    const [date, setDate] = React.useState<Date | undefined>();
    return <DatePicker date={date} onDateChange={setDate} />;
  }
}`,...C.parameters?.docs?.source},description:{story:`A single-date picker — click the trigger to open the calendar popover.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function DatePickerWithValue() {
    const [date, setDate] = React.useState<Date | undefined>(new Date());
    return <DatePicker date={date} onDateChange={setDate} />;
  }
}`,...w.parameters?.docs?.source},description:{story:`Pre-filled with a selected date.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function DateRangePickerStory() {
    const [range, setRange] = React.useState<DateRange | undefined>();
    return <DateRangePicker dateRange={range} onDateRangeChange={setRange} />;
  }
}`,...T.parameters?.docs?.source},description:{story:`A date-range picker showing two months and a from/to summary in the trigger.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: function DatePickerCustomFormat() {
    const [date, setDate] = React.useState<Date | undefined>(new Date(2026, 9, 26));
    const [range, setRange] = React.useState<DateRange | undefined>({
      from: new Date(2026, 9, 26),
      to: new Date(2026, 9, 30)
    });
    return <div className="flex flex-col gap-4">
        <DatePicker date={date} onDateChange={setDate} locale={nl} formatDate={value => format(value, 'PPP', {
        locale: nl
      })} />
        <DateRangePicker dateRange={range} onDateRangeChange={setRange} locale={nl} formatDate={value => format(value, 'd MMM y', {
        locale: nl
      })} formatRange={(from, to) => \`\${format(from, 'd MMM y', {
        locale: nl
      })} t/m \${format(to, 'd MMM y', {
        locale: nl
      })}\`} />
      </div>;
  }
}`,...E.parameters?.docs?.source},description:{story:"Your own date notation, e.g. in Dutch: pass `formatDate` (and for a range `formatRange`) to\nchange the text on the trigger. Pass the same `locale` to translate the calendar itself.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: function DatePickerInputStory() {
    const [date, setDate] = React.useState<Date | undefined>();
    return <Field className="w-72">
        <FieldLabel htmlFor="start-date">Start date</FieldLabel>
        <DatePickerInput id="start-date" date={date} onDateChange={setDate} placeholder="Oct 26, 2026" aria-describedby="start-date-description" />
        <FieldDescription id="start-date-description">
          Type a date or use the calendar.
        </FieldDescription>
      </Field>;
  }
}`,...D.parameters?.docs?.source},description:{story:`\`DatePickerInput\`: type a date or pick one from the calendar. Use this in forms. The label
points at the text input (\`id\` is required for that), so screen readers hear "Start date" as
the name and the date as the value. Press Arrow Down in the input to open the calendar.
Type something that isn't a date and leave the field: the input marks itself invalid.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: function DatePickerInputInvalidStory() {
    const [date, setDate] = React.useState<Date | undefined>();
    return <Field data-invalid className="w-72">
        <FieldLabel htmlFor="end-date">End date</FieldLabel>
        <DatePickerInput id="end-date" date={date} onDateChange={setDate} aria-invalid aria-describedby="end-date-error" />
        <FieldError id="end-date-error">Enter an end date.</FieldError>
      </Field>;
  }
}`,...O.parameters?.docs?.source},description:{story:"`DatePickerInput` in its invalid state. `aria-invalid` goes on the text input, where it is\nallowed, and turns the whole input group red; `aria-describedby` links the error message.",...O.parameters?.docs?.description}}},k=[`Default`,`WithValue`,`Range`,`CustomFormat`,`Input`,`InputInvalid`]}))();export{E as CustomFormat,C as Default,D as Input,O as InputInvalid,T as Range,w as WithValue,k as __namedExportsOrder,S as default};