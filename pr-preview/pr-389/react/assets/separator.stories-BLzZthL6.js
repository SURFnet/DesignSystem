import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-CmFOXUG1.js";import{M as n,t as r}from"./dist-BKVXTq3l.js";import{n as i,t as a}from"./separator-BPTCqerA.js";var o,s,c,l,u;e((()=>{r(),i(),o=t(),s={title:`Components/Separator`,component:a,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=118-2682`}},argTypes:{orientation:{control:`inline-radio`,options:n.props.orientations,description:n.props.orientations.map(e=>`\`${e}\` — ${n.docs.orientations[e]}`).join(`

`),table:{defaultValue:{summary:n.defaults.orientations}}}},args:{orientation:n.defaults.orientations}},c={render:e=>(0,o.jsxs)(`div`,{className:e.orientation===`vertical`?`flex h-5 items-center gap-3 text-sm`:`flex w-72 flex-col gap-3 text-sm`,children:[(0,o.jsx)(`span`,{children:`One`}),(0,o.jsx)(a,{...e}),(0,o.jsx)(`span`,{children:`Two`})]})},l={args:{orientation:`vertical`},render:e=>(0,o.jsxs)(`div`,{className:`flex h-5 items-center gap-3 text-sm`,children:[(0,o.jsx)(`span`,{children:`Docs`}),(0,o.jsx)(a,{...e}),(0,o.jsx)(`span`,{children:`Source`}),(0,o.jsx)(a,{...e}),(0,o.jsx)(`span`,{children:`Storybook`})]})},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => <div className={args.orientation === 'vertical' ? 'flex h-5 items-center gap-3 text-sm' : 'flex w-72 flex-col gap-3 text-sm'}>
      <span>One</span>
      <Separator {...args} />
      <span>Two</span>
    </div>
}`,...c.parameters?.docs?.source},description:{story:"Interactive playground — flip `orientation` in the controls to see both directions.",...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical'
  },
  render: args => <div className="flex h-5 items-center gap-3 text-sm">
      <span>Docs</span>
      <Separator {...args} />
      <span>Source</span>
      <Separator {...args} />
      <span>Storybook</span>
    </div>
}`,...l.parameters?.docs?.source},description:{story:`A vertical divider between inline items.`,...l.parameters?.docs?.description}}},u=[`Default`,`OrientationVertical`]}))();export{c as Default,l as OrientationVertical,u as __namedExportsOrder,s as default};