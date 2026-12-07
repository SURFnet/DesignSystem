import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-BwKGcCpy.js";import{H as n,t as r}from"./dist-CYGS2nmy.js";import{n as i,r as a,t as o}from"./progress-CMDUqa0p.js";var s,c,l,u,d,f,p;e((()=>{r(),a(),s=t(),c={title:`Components/Progress`,component:o,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=65-441`}},argTypes:{label:{control:`text`,description:"Accessible name for the progress bar. Use `aria-label` when the name is not shown visually, or visible text linked with `aria-labelledby`."},value:{control:{type:`range`,min:0,max:100,step:1},description:"The current value, from `0` to `max`. `null` renders an indeterminate progress bar."}},args:{value:50,label:`Progress`}},l={render:({label:e,...t})=>(0,s.jsx)(o,{...t,"aria-label":e,className:`w-72`})},u={args:{label:`Uploading file…`},render:({label:e,...t})=>(0,s.jsx)(o,{...t,"aria-labelledby":`upload-label`,className:`w-72`,children:(0,s.jsxs)(`div`,{className:`flex justify-between text-sm`,children:[(0,s.jsx)(`span`,{id:`upload-label`,children:e}),(0,s.jsx)(i,{})]})})},d={args:{value:null,label:`Loading…`},render:({label:e,...t})=>(0,s.jsx)(o,{...t,"aria-label":e,className:`w-72`})},f={args:{label:`Task`},render:({label:e})=>(0,s.jsx)(`div`,{className:`flex w-72 flex-col gap-4`,children:[10,40,75,100].map(t=>(0,s.jsx)(o,{value:t,"aria-labelledby":`task-${t}-label`,children:(0,s.jsxs)(`div`,{className:`flex justify-between text-sm`,children:[(0,s.jsxs)(`span`,{id:`task-${t}-label`,children:[e,` `,t]}),(0,s.jsx)(i,{})]})},t))})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: ({
    label,
    ...args
  }) => <Progress {...args} aria-label={label} className="w-72" />
}`,...l.parameters?.docs?.source},description:{story:"The default progress bar — tweak `value` via the controls.",...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Uploading file…'
  },
  render: ({
    label,
    ...args
  }) => <Progress {...args} aria-labelledby="upload-label" className="w-72">
      <div className="flex justify-between text-sm">
        <span id="upload-label">{label}</span>
        <ProgressValue />
      </div>
    </Progress>
}`,...u.parameters?.docs?.source},description:{story:"A labelled progress bar — a visible label linked with `aria-labelledby`.",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    value: null,
    label: 'Loading…'
  },
  render: ({
    label,
    ...args
  }) => <Progress {...args} aria-label={label} className="w-72" />
}`,...d.parameters?.docs?.source},description:{story:"Indeterminate state — `value` is `null` while the task's completion is unknown.",...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Task'
  },
  render: ({
    label
  }) => <div className="flex w-72 flex-col gap-4">
      {[10, 40, 75, 100].map(value => <Progress key={value} value={value} aria-labelledby={\`task-\${value}-label\`}>
          <div className="flex justify-between text-sm">
            <span id={\`task-\${value}-label\`}>
              {label} {value}
            </span>
            <ProgressValue />
          </div>
        </Progress>)}
    </div>
}`,...f.parameters?.docs?.source},description:{story:`Several tasks at different points of completion, each labelled with its percentage.`,...f.parameters?.docs?.description}}},p=[`Default`,`WithLabel`,`Indeterminate`,`Values`]}))();export{l as Default,d as Indeterminate,f as Values,u as WithLabel,p as __namedExportsOrder,c as default};