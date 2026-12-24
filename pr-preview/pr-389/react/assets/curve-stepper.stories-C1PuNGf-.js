import{i as e,s as t}from"./preload-helper-xPQekRTU.js";import{B as n,o as r}from"./iframe-CmFOXUG1.js";import{kt as i,t as a}from"./dist-BKVXTq3l.js";import{K as o,p as s,t as c,vt as l}from"./index.es-Ltmoyixd.js";import{t as u}from"./button-B9HantH_.js";import{t as d}from"./button-BFczXnTh.js";import{t as f}from"./input-DTeMB3R-.js";import{t as p}from"./input-D7PM_q7K.js";import{i as m,o as h,t as g}from"./field-DOMOdi3M.js";import{t as _}from"./field-Bvg6UOGw.js";import{a as v,i as y,n as b,o as x,r as S,t as C}from"./curve-stepper-8K5AxU2V.js";var w,T,E,D,O,k,A,j,M,N,P,F,I,L;e((()=>{w=t(n(),1),c(),a(),d(),_(),p(),x(),T=r(),E={title:`Components/CurveStepper`,component:b,parameters:{layout:`padded`,docs:{description:{component:i.docs.description}}},argTypes:{orientation:{control:`radio`,options:i.props.orientations,description:`Lay the steps out in a row or stacked.`,table:{defaultValue:{summary:i.defaults.orientations}}},labelPosition:{control:`radio`,options:i.props.labelPositions,description:`Where a step's label sits next to its indicator (horizontal only).`,table:{defaultValue:{summary:i.defaults.labelPositions}}},headerPosition:{control:`radio`,options:i.props.headerPositions,description:`Step headers above or below the content (horizontal only).`,table:{defaultValue:{summary:i.defaults.headerPositions}}},indicatorMode:{control:`radio`,options:i.props.indicatorModes,description:`What the round step indicator shows.`,table:{defaultValue:{summary:i.defaults.indicatorModes}}},linear:{control:`boolean`,description:`Steps must be completed in order.`,table:{defaultValue:{summary:`false`}}},animationsEnabled:{control:`boolean`,description:`Animate step changes (always off with reduced motion).`,table:{defaultValue:{summary:`true`}}}},args:{orientation:i.defaults.orientations,labelPosition:i.defaults.labelPositions,headerPosition:i.defaults.headerPositions,indicatorMode:i.defaults.indicatorModes,linear:!1,animationsEnabled:!0}},D=[(0,T.jsxs)(C,{label:`Account`,icon:(0,T.jsx)(s,{}),children:[(0,T.jsx)(`p`,{children:`Content of step 1.`}),(0,T.jsx)(S,{children:(0,T.jsx)(y,{children:`Next`})})]},`account`),(0,T.jsxs)(C,{label:`Payment`,icon:(0,T.jsx)(l,{}),children:[(0,T.jsx)(`p`,{children:`Content of step 2.`}),(0,T.jsxs)(S,{children:[(0,T.jsx)(v,{variant:`outline`,children:`Back`}),(0,T.jsx)(y,{children:`Next`})]})]},`payment`),(0,T.jsxs)(C,{label:`Delivery`,icon:(0,T.jsx)(o,{}),children:[(0,T.jsx)(`p`,{children:`Content of step 3.`}),(0,T.jsxs)(S,{children:[(0,T.jsx)(v,{variant:`outline`,children:`Back`}),(0,T.jsx)(u,{children:`Finish`})]})]},`delivery`)],O=e=>(0,T.jsx)(b,{...e,children:D}),k={render:O},A={tags:[`!autodocs`],args:{orientation:`vertical`,defaultValue:1},parameters:{docs:{description:{story:i.docs.orientations.vertical}}},render:O},j={tags:[`!autodocs`],args:{labelPosition:`bottom`,defaultValue:1},parameters:{docs:{description:{story:i.docs.labelPositions.bottom}}},render:O},M={tags:[`!autodocs`],args:{headerPosition:`bottom`,defaultValue:1},parameters:{docs:{description:{story:i.docs.headerPositions.bottom}}},render:O},N={tags:[`!autodocs`],args:{indicatorMode:`number`,defaultValue:1},parameters:{docs:{description:{story:i.docs.indicatorModes.number}}},render:O},P={tags:[`!autodocs`],args:{indicatorMode:`icon`,defaultValue:1},parameters:{docs:{description:{story:i.docs.indicatorModes.icon}}},render:O},F={render:function(){let[e,t]=w.useState(``),[n,r]=w.useState(!1),i=e.trim()===``;return(0,T.jsxs)(b,{linear:!0,children:[(0,T.jsxs)(C,{label:`Identity`,completed:!i,hasError:n&&i,errorMessage:`Name is required`,children:[(0,T.jsxs)(g,{"data-invalid":n&&i,children:[(0,T.jsx)(h,{htmlFor:`stepper-name`,children:`Name`}),(0,T.jsx)(f,{id:`stepper-name`,value:e,"aria-invalid":n&&i,placeholder:`Required before continuing`,onChange:e=>t(e.target.value),onBlur:()=>r(!0)}),n&&i&&(0,T.jsx)(m,{children:`This field is required.`})]}),(0,T.jsx)(S,{children:(0,T.jsx)(y,{onClick:()=>r(!0),children:`Next`})})]}),(0,T.jsxs)(C,{label:`Security`,optional:!0,children:[(0,T.jsx)(`p`,{children:`Content of step 2.`}),(0,T.jsxs)(S,{children:[(0,T.jsx)(v,{variant:`outline`,children:`Back`}),(0,T.jsx)(y,{children:`Next`})]})]}),(0,T.jsxs)(C,{label:`Review`,children:[(0,T.jsx)(`p`,{children:`Content of step 3.`}),(0,T.jsxs)(S,{children:[(0,T.jsx)(v,{variant:`outline`,children:`Back`}),(0,T.jsx)(u,{children:`Finish`})]})]})]})}},I={render:()=>(0,T.jsxs)(b,{defaultValue:2,children:[(0,T.jsx)(C,{label:`Account`,children:(0,T.jsx)(`p`,{children:`Content of step 1.`})}),(0,T.jsx)(C,{label:`Payment`,hasError:!0,errorMessage:`Card was declined`,children:(0,T.jsx)(`p`,{children:`Content of step 2.`})}),(0,T.jsxs)(C,{label:`Delivery`,children:[(0,T.jsx)(`p`,{children:`Content of step 3.`}),(0,T.jsxs)(S,{children:[(0,T.jsx)(v,{variant:`outline`,children:`Back`}),(0,T.jsx)(u,{children:`Finish`})]})]})]})},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: renderStepper
}`,...k.parameters?.docs?.source},description:{story:`Playground: every control above is live here.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    orientation: 'vertical',
    defaultValue: 1
  },
  parameters: {
    docs: {
      description: {
        story: curveStepperContract.docs.orientations.vertical
      }
    }
  },
  render: renderStepper
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    labelPosition: 'bottom',
    defaultValue: 1
  },
  parameters: {
    docs: {
      description: {
        story: curveStepperContract.docs.labelPositions.bottom
      }
    }
  },
  render: renderStepper
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    headerPosition: 'bottom',
    defaultValue: 1
  },
  parameters: {
    docs: {
      description: {
        story: curveStepperContract.docs.headerPositions.bottom
      }
    }
  },
  render: renderStepper
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    indicatorMode: 'number',
    defaultValue: 1
  },
  parameters: {
    docs: {
      description: {
        story: curveStepperContract.docs.indicatorModes.number
      }
    }
  },
  render: renderStepper
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    indicatorMode: 'icon',
    defaultValue: 1
  },
  parameters: {
    docs: {
      description: {
        story: curveStepperContract.docs.indicatorModes.icon
      }
    }
  },
  render: renderStepper
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [name, setName] = React.useState('');
    const [touched, setTouched] = React.useState(false);
    const invalid = name.trim() === '';
    return <CurveStepper linear>
        <CurveStep label="Identity" completed={!invalid} hasError={touched && invalid} errorMessage="Name is required">
          <Field data-invalid={touched && invalid}>
            <FieldLabel htmlFor="stepper-name">Name</FieldLabel>
            <Input id="stepper-name" value={name} aria-invalid={touched && invalid} placeholder="Required before continuing" onChange={event => setName(event.target.value)} onBlur={() => setTouched(true)} />
            {touched && invalid && <FieldError>This field is required.</FieldError>}
          </Field>
          <CurveStepperActions>
            <CurveStepperNext onClick={() => setTouched(true)}>Next</CurveStepperNext>
          </CurveStepperActions>
        </CurveStep>
        <CurveStep label="Security" optional>
          <p>Content of step 2.</p>
          <CurveStepperActions>
            <CurveStepperPrevious variant="outline">Back</CurveStepperPrevious>
            <CurveStepperNext>Next</CurveStepperNext>
          </CurveStepperActions>
        </CurveStep>
        <CurveStep label="Review">
          <p>Content of step 3.</p>
          <CurveStepperActions>
            <CurveStepperPrevious variant="outline">Back</CurveStepperPrevious>
            <Button>Finish</Button>
          </CurveStepperActions>
        </CurveStep>
      </CurveStepper>;
  }
}`,...F.parameters?.docs?.source},description:{story:"With `linear`, a step that isn't complete blocks the steps after it.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <CurveStepper defaultValue={2}>
      <CurveStep label="Account">
        <p>Content of step 1.</p>
      </CurveStep>
      <CurveStep label="Payment" hasError errorMessage="Card was declined">
        <p>Content of step 2.</p>
      </CurveStep>
      <CurveStep label="Delivery">
        <p>Content of step 3.</p>
        <CurveStepperActions>
          <CurveStepperPrevious variant="outline">Back</CurveStepperPrevious>
          <Button>Finish</Button>
        </CurveStepperActions>
      </CurveStep>
    </CurveStepper>
}`,...I.parameters?.docs?.source},description:{story:"A step with `hasError` shows a warning icon and its `errorMessage`.",...I.parameters?.docs?.description}}},L=[`Default`,`OrientationVertical`,`LabelPositionBottom`,`HeaderPositionBottom`,`IndicatorModeNumber`,`IndicatorModeIcon`,`Linear`,`WithError`]}))();export{k as Default,M as HeaderPositionBottom,P as IndicatorModeIcon,N as IndicatorModeNumber,j as LabelPositionBottom,F as Linear,A as OrientationVertical,I as WithError,L as __namedExportsOrder,E as default};