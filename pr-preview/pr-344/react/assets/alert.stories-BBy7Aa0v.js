import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-B-I4Wq9-.js";import{an as n,t as r}from"./dist-DgXMlefj.js";import{X as i,bt as a,l as o,o as s,t as c}from"./index.es-CNdqw6It.js";import{t as l}from"./button-7JL8XTLL.js";import{t as u}from"./button-e7eUHMu3.js";import{a as d,i as f,n as p,r as m,t as h}from"./alert-Bxc-qk9_.js";var g,_,v,y,b,x,S,C,w,T;e((()=>{c(),r(),u(),d(),g=t(),_={title:`Components/Alert`,component:h,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=21-322&p=f&t=vT3gKkMDSpQaeqci-0`}},argTypes:{variant:{control:`select`,options:n.props.variants,description:`Visual style of the alert.`,table:{defaultValue:{summary:n.defaults.variants}}}},args:{variant:n.defaults.variants}},v={render:e=>(0,g.jsxs)(h,{...e,className:`w-96`,children:[(0,g.jsx)(a,{}),(0,g.jsx)(f,{children:`Update available`}),(0,g.jsx)(m,{children:`A new version is ready to install.`})]})},y={args:{variant:`info`},render:e=>(0,g.jsxs)(h,{...e,className:`w-96`,children:[(0,g.jsx)(i,{}),(0,g.jsx)(f,{children:`Notification`}),(0,g.jsx)(m,{children:`New features are available in your dashboard.`})]})},b={args:{variant:`success`},render:e=>(0,g.jsxs)(h,{...e,className:`w-96`,children:[(0,g.jsx)(a,{}),(0,g.jsx)(f,{children:`Changes saved`}),(0,g.jsx)(m,{children:`Your preferences have been updated successfully.`})]})},x={args:{variant:`warning`},render:e=>(0,g.jsxs)(h,{...e,className:`w-96`,children:[(0,g.jsx)(o,{}),(0,g.jsx)(f,{children:`Session expiring`}),(0,g.jsx)(m,{children:`Your session will expire in 5 minutes. Save your work.`})]})},S={args:{variant:`danger`},render:e=>(0,g.jsxs)(h,{...e,className:`w-96`,children:[(0,g.jsx)(s,{}),(0,g.jsx)(f,{children:`Unable to process payment`}),(0,g.jsx)(m,{children:`Please verify your billing details and try again.`})]})},C={render:e=>(0,g.jsxs)(h,{...e,className:`w-96`,children:[(0,g.jsx)(a,{}),(0,g.jsx)(f,{children:`Update available`}),(0,g.jsx)(m,{children:`A new version is ready to install.`}),(0,g.jsx)(p,{children:(0,g.jsx)(l,{size:`sm`,variant:`outline`,children:`Update`})})]})},w={render:e=>(0,g.jsx)(h,{...e,className:`w-96`,children:(0,g.jsx)(f,{children:`Heads up, this action can't be undone.`})})},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <Alert {...args} className="w-96">
      <CheckCircleIcon />
      <AlertTitle>Update available</AlertTitle>
      <AlertDescription>A new version is ready to install.</AlertDescription>
    </Alert>
}`,...v.parameters?.docs?.source},description:{story:`The default alert — rendered with an icon, title, and description; tweak the variant via controls.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'info'
  },
  render: args => <Alert {...args} className="w-96">
      <InfoIcon />
      <AlertTitle>Notification</AlertTitle>
      <AlertDescription>New features are available in your dashboard.</AlertDescription>
    </Alert>
}`,...y.parameters?.docs?.source},description:{story:`Info variant with info icon.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'success'
  },
  render: args => <Alert {...args} className="w-96">
      <CheckCircleIcon />
      <AlertTitle>Changes saved</AlertTitle>
      <AlertDescription>Your preferences have been updated successfully.</AlertDescription>
    </Alert>
}`,...b.parameters?.docs?.source},description:{story:`Success variant with check icon.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'warning'
  },
  render: args => <Alert {...args} className="w-96">
      <WarningIcon />
      <AlertTitle>Session expiring</AlertTitle>
      <AlertDescription>Your session will expire in 5 minutes. Save your work.</AlertDescription>
    </Alert>
}`,...x.parameters?.docs?.source},description:{story:`Warning variant with warning icon.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'danger'
  },
  render: args => <Alert {...args} className="w-96">
      <WarningCircleIcon />
      <AlertTitle>Unable to process payment</AlertTitle>
      <AlertDescription>Please verify your billing details and try again.</AlertDescription>
    </Alert>
}`,...S.parameters?.docs?.source},description:{story:`Danger variant with error icon.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <Alert {...args} className="w-96">
      <CheckCircleIcon />
      <AlertTitle>Update available</AlertTitle>
      <AlertDescription>A new version is ready to install.</AlertDescription>
      <AlertAction>
        <Button size="sm" variant="outline">
          Update
        </Button>
      </AlertAction>
    </Alert>
}`,...C.parameters?.docs?.source},description:{story:`An action slot (e.g. a button) anchored to the top-right of the alert.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <Alert {...args} className="w-96">
      <AlertTitle>Heads up, this action can&apos;t be undone.</AlertTitle>
    </Alert>
}`,...w.parameters?.docs?.source},description:{story:`Title only — no icon or description.`,...w.parameters?.docs?.description}}},T=[`Default`,`Info`,`Success`,`Warning`,`Danger`,`WithAction`,`TitleOnly`]}))();export{S as Danger,v as Default,y as Info,b as Success,w as TitleOnly,x as Warning,C as WithAction,T as __namedExportsOrder,_ as default};