import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-C3SDKb83.js";import{t as n,x as r}from"./dist-CYGS2nmy.js";import{o as i,r as a,t as o}from"./field-NoHufp6h.js";import{t as s}from"./field-BSqfXdRM.js";import{n as c,t as l}from"./slider-CAAcGdI3.js";var u,d,f,p,m,h,g,_,v;e((()=>{n(),s(),c(),u=t(),d={title:`Components/Slider`,tags:[`a11y-minor`],component:l,parameters:{docs:{description:{component:r.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=61-169`}},argTypes:{orientation:{control:`inline-radio`,options:r.props.orientations,description:r.props.orientations.map(e=>`\`${e}\` — ${r.docs.orientations[e]}`).join(`

`),table:{defaultValue:{summary:r.defaults.orientations}}},disabled:{control:`boolean`}},args:{orientation:r.defaults.orientations,defaultValue:50,disabled:!1}},f={render:e=>(0,u.jsx)(`div`,{className:e.orientation===`vertical`?`flex h-40 items-center`:`w-72`,children:(0,u.jsx)(l,{...e,"aria-label":`Volume`})})},p={args:{orientation:`horizontal`},render:e=>(0,u.jsx)(`div`,{className:`w-72`,children:(0,u.jsx)(l,{...e,"aria-label":`Volume`})})},m={args:{orientation:`vertical`},render:e=>(0,u.jsx)(`div`,{className:`flex h-40 items-center`,children:(0,u.jsx)(l,{...e,"aria-label":`Volume`})})},h={args:{defaultValue:[25,75]},render:e=>(0,u.jsx)(`div`,{className:`w-72`,children:(0,u.jsx)(l,{...e,getAriaLabel:e=>e===0?`Minimum price`:`Maximum price`})})},g={args:{disabled:!0},render:e=>(0,u.jsx)(`div`,{className:`w-72`,children:(0,u.jsx)(l,{...e,"aria-label":`Volume`})})},_={args:{defaultValue:60},render:e=>(0,u.jsxs)(o,{className:`w-72`,children:[(0,u.jsx)(i,{htmlFor:`volume`,children:`Volume`}),(0,u.jsx)(l,{...e,id:`volume`,"aria-label":`Volume`}),(0,u.jsx)(a,{children:`Drag the thumb or use the arrow keys to adjust.`})]})},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => <div className={args.orientation === 'vertical' ? 'flex h-40 items-center' : 'w-72'}>
      <Slider {...args} aria-label="Volume" />
    </div>
}`,...f.parameters?.docs?.source},description:{story:`Interactive playground — tweak the controls to see the slider react.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'horizontal'
  },
  render: args => <div className="w-72">
      <Slider {...args} aria-label="Volume" />
    </div>
}`,...p.parameters?.docs?.source},description:{story:`A track running left to right — the default orientation.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical'
  },
  render: args => <div className="flex h-40 items-center">
      <Slider {...args} aria-label="Volume" />
    </div>
}`,...m.parameters?.docs?.source},description:{story:`A track running bottom to top.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: [25, 75]
  },
  render: args => <div className="w-72">
      <Slider {...args} getAriaLabel={index => index === 0 ? 'Minimum price' : 'Maximum price'} />
    </div>
}`,...h.parameters?.docs?.source},description:{story:"A range slider with two thumbs, dragging independently between `min` and `max`.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  render: args => <div className="w-72">
      <Slider {...args} aria-label="Volume" />
    </div>
}`,...g.parameters?.docs?.source},description:{story:`Disabled state — the slider ignores pointer and keyboard interaction.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: 60
  },
  render: args => <Field className="w-72">
      <FieldLabel htmlFor="volume">Volume</FieldLabel>
      <Slider {...args} id="volume" aria-label="Volume" />
      <FieldDescription>Drag the thumb or use the arrow keys to adjust.</FieldDescription>
    </Field>
}`,..._.parameters?.docs?.source},description:{story:"A slider composed with a `Field` label and description, the typical form usage.",..._.parameters?.docs?.description}}},v=[`Default`,`Horizontal`,`Vertical`,`Range`,`Disabled`,`WithField`]}))();export{f as Default,g as Disabled,p as Horizontal,h as Range,m as Vertical,_ as WithField,v as __namedExportsOrder,d as default};