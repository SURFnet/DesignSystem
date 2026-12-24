import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-CmFOXUG1.js";import{Gt as n,t as r}from"./dist-BKVXTq3l.js";import{Z as i,_t as a,bt as o,t as s}from"./index.es-Ltmoyixd.js";import{t as c}from"./button-B9HantH_.js";import{t as l}from"./button-BFczXnTh.js";import{t as u}from"./input-DTeMB3R-.js";import{t as d}from"./input-D7PM_q7K.js";import{i as f,n as p,r as m,t as h}from"./button-group-kn8z-9_6.js";var g,_,v,y,b,x,S,C;e((()=>{s(),r(),l(),d(),f(),g=t(),_={title:`Components/ButtonGroup`,component:h,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=18686-6893&t=vT3gKkMDSpQaeqci-4`}},argTypes:{orientation:{control:`inline-radio`,options:n.props.orientations,description:n.props.orientations.map(e=>`\`${e}\` — ${n.docs.orientations[e]}`).join(`

`),table:{defaultValue:{summary:n.defaults.orientations}}}},args:{orientation:n.defaults.orientations}},v={render:e=>(0,g.jsxs)(h,{...e,children:[(0,g.jsx)(c,{variant:`outline`,children:`One`}),(0,g.jsx)(c,{variant:`outline`,children:`Two`}),(0,g.jsx)(c,{variant:`outline`,children:`Three`})]})},y={args:{orientation:`vertical`},render:e=>(0,g.jsxs)(h,{...e,children:[(0,g.jsx)(c,{variant:`outline`,children:`One`}),(0,g.jsx)(c,{variant:`outline`,children:`Two`}),(0,g.jsx)(c,{variant:`outline`,children:`Three`})]})},b={render:e=>(0,g.jsxs)(h,{...e,children:[(0,g.jsx)(h,{children:(0,g.jsx)(c,{variant:`outline`,size:`icon`,"aria-label":`Copy`,children:(0,g.jsx)(o,{})})}),(0,g.jsx)(p,{}),(0,g.jsxs)(h,{children:[(0,g.jsx)(c,{variant:`outline`,children:`Cut`}),(0,g.jsx)(c,{variant:`outline`,children:`Paste`})]})]})},x={render:e=>(0,g.jsxs)(h,{...e,children:[(0,g.jsx)(c,{variant:`outline`,children:`Previous`}),(0,g.jsx)(m,{children:`Page 1 of 10`}),(0,g.jsx)(c,{variant:`outline`,children:`Next`})]})},S={render:e=>(0,g.jsxs)(h,{...e,className:`w-80`,children:[(0,g.jsx)(u,{placeholder:`Search…`,"aria-label":`Search`}),(0,g.jsx)(c,{variant:`outline`,size:`icon`,"aria-label":`Search`,children:(0,g.jsx)(i,{})}),(0,g.jsx)(c,{variant:`outline`,size:`icon`,"aria-label":`More options`,children:(0,g.jsx)(a,{})})]})},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <ButtonGroup {...args}>
      <Button variant="outline">One</Button>
      <Button variant="outline">Two</Button>
      <Button variant="outline">Three</Button>
    </ButtonGroup>
}`,...v.parameters?.docs?.source},description:{story:"The default button group — rendered with the default args; tweak `orientation` via the controls.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical'
  },
  render: args => <ButtonGroup {...args}>
      <Button variant="outline">One</Button>
      <Button variant="outline">Two</Button>
      <Button variant="outline">Three</Button>
    </ButtonGroup>
}`,...y.parameters?.docs?.source},description:{story:`Buttons stacked in a column instead of a row.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <ButtonGroup {...args}>
      <ButtonGroup>
        <Button variant="outline" size="icon" aria-label="Copy">
          <CopyIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroupSeparator />
      <ButtonGroup>
        <Button variant="outline">Cut</Button>
        <Button variant="outline">Paste</Button>
      </ButtonGroup>
    </ButtonGroup>
}`,...b.parameters?.docs?.source},description:{story:"Nesting groups (with a `ButtonGroupSeparator` between them) splits the buttons into\nlogical clusters while keeping the connected-border look within each cluster.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => <ButtonGroup {...args}>
      <Button variant="outline">Previous</Button>
      <ButtonGroupText>Page 1 of 10</ButtonGroupText>
      <Button variant="outline">Next</Button>
    </ButtonGroup>
}`,...x.parameters?.docs?.source},description:{story:"`ButtonGroupText` renders a non-interactive, label-styled slot alongside the buttons.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => <ButtonGroup {...args} className="w-80">
      <Input placeholder="Search…" aria-label="Search" />
      <Button variant="outline" size="icon" aria-label="Search">
        <MagnifyingGlassIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="More options">
        <DotsThreeIcon />
      </Button>
    </ButtonGroup>
}`,...S.parameters?.docs?.source},description:{story:"A real-world composed example: a search field grouped with a submit button and an\noverflow menu trigger. The group's CSS makes the `<Input>` flex to fill the space.",...S.parameters?.docs?.description}}},C=[`Default`,`OrientationVertical`,`WithSeparator`,`WithText`,`WithInput`]}))();export{v as Default,y as OrientationVertical,S as WithInput,b as WithSeparator,x as WithText,C as __namedExportsOrder,_ as default};