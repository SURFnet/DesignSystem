import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-PNWm28tf.js";import{r as n,t as r}from"./dist-BPaRlP0H.js";import{R as i,t as a}from"./index.es-MF9awRMq.js";import{t as o}from"./button-DjDgfXaL.js";import{t as s}from"./button-BAh_SExR.js";import{t as c}from"./kbd-BrHICSX2.js";import{a as l,i as u,n as d,r as f,t as p}from"./tooltip-BAHj3rP7.js";import{t as m}from"./kbd-D6C93qKe.js";var h,g,_,v,y,b,x,S,C,w,T,E;e((()=>{a(),r(),s(),m(),l(),h=t(),g={title:`Components/Tooltip`,component:p,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=122-10`}},argTypes:{content:{control:`text`,description:"Tooltip text, rendered inside `TooltipContent`."},position:{control:`select`,options:[`top`,`bottom`,`left`,`right`],description:"Preferred side of the trigger the tooltip opens on (`TooltipContent` `side`; flips to stay in view).",table:{defaultValue:{summary:`top`}}},tooltipDisabled:{control:`boolean`,description:"Disables showing the tooltip (`Tooltip` `disabled`)."}},args:{content:`Add to library`,position:`top`,tooltipDisabled:!1}},_=(e,{delay:t,extra:n}={})=>({content:r,position:i,tooltipDisabled:a})=>(0,h.jsx)(f,{delay:t,children:(0,h.jsxs)(p,{disabled:a,children:[(0,h.jsx)(u,{render:e}),(0,h.jsxs)(d,{side:i,children:[r,n]})]})}),v={render:_((0,h.jsx)(o,{variant:`outline`,children:`Hover me`}))},y={args:{content:`Positioned on the top.`,position:`top`},render:_((0,h.jsx)(o,{variant:`outline`,children:`Top`}))},b={args:{content:`Positioned on the right.`,position:`right`},render:_((0,h.jsx)(o,{variant:`outline`,children:`Right`}))},x={args:{content:`Positioned on the bottom.`,position:`bottom`},render:_((0,h.jsx)(o,{variant:`outline`,children:`Bottom`}))},S={args:{content:`Positioned on the left.`,position:`left`},render:_((0,h.jsx)(o,{variant:`outline`,children:`Left`}))},C={args:{content:`Add item`},render:_((0,h.jsx)(o,{variant:`outline`,size:`icon`,"aria-label":`Add item`,children:(0,h.jsx)(i,{})}))},w={args:{content:`Save changes`},render:_((0,h.jsx)(o,{variant:`outline`,children:`Save`}),{extra:(0,h.jsx)(c,{children:`⌘S`})})},T={args:{content:`Appears after ~700ms`},render:_((0,h.jsx)(o,{variant:`outline`,children:`Hover and hold`}),{delay:700})},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: renderTooltip(<Button variant="outline">Hover me</Button>)
}`,...v.parameters?.docs?.source},description:{story:"A button trigger with a short informative label. Wrap the tree in `TooltipProvider` once.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    content: 'Positioned on the top.',
    position: 'top'
  },
  render: renderTooltip(<Button variant="outline">Top</Button>)
}`,...y.parameters?.docs?.source},description:{story:`The tooltip opens above the trigger.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    content: 'Positioned on the right.',
    position: 'right'
  },
  render: renderTooltip(<Button variant="outline">Right</Button>)
}`,...b.parameters?.docs?.source},description:{story:`The tooltip opens to the right of the trigger.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    content: 'Positioned on the bottom.',
    position: 'bottom'
  },
  render: renderTooltip(<Button variant="outline">Bottom</Button>)
}`,...x.parameters?.docs?.source},description:{story:`The tooltip opens below the trigger.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    content: 'Positioned on the left.',
    position: 'left'
  },
  render: renderTooltip(<Button variant="outline">Left</Button>)
}`,...S.parameters?.docs?.source},description:{story:`The tooltip opens to the left of the trigger.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    content: 'Add item'
  },
  render: renderTooltip(<Button variant="outline" size="icon" aria-label="Add item">
      <PlusIcon />
    </Button>)
}`,...C.parameters?.docs?.source},description:{story:`An icon-only action still needs an accessible name — the tooltip surfaces it visually too.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    content: 'Save changes'
  },
  render: renderTooltip(<Button variant="outline">Save</Button>, {
    extra: <Kbd>⌘S</Kbd>
  })
}`,...w.parameters?.docs?.source},description:{story:"A `Kbd` inside the content renders with matching contrast against the tooltip background.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    content: 'Appears after ~700ms'
  },
  render: renderTooltip(<Button variant="outline">Hover and hold</Button>, {
    delay: 700
  })
}`,...T.parameters?.docs?.source},description:{story:"`TooltipProvider`'s `delay` (milliseconds before the first tooltip in a group opens)\ndefaults to `0` in this package, unlike upstream Base UI. Raise it to require a\ndeliberate hover before the popup appears.",...T.parameters?.docs?.description}}},E=[`Default`,`Top`,`Right`,`Bottom`,`Left`,`IconTrigger`,`WithShortcut`,`DelayedOpen`]}))();export{x as Bottom,v as Default,T as DelayedOpen,C as IconTrigger,S as Left,b as Right,y as Top,w as WithShortcut,E as __namedExportsOrder,g as default};