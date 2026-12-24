import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-CmFOXUG1.js";import{s as n,t as r}from"./dist-BKVXTq3l.js";import{Vt as i,_ as a,t as o,v as s,x as c}from"./index.es-Ltmoyixd.js";import{n as l,t as u}from"./toggle-BgzysDwI.js";var d,f,p,m,h,g,_,v,y,b,x;e((()=>{o(),r(),l(),d=t(),f={title:`Components/Toggle`,component:u,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=132-1671`}},argTypes:{variant:{control:`select`,options:n.props.variants,description:`Visual style of the toggle.`,table:{defaultValue:{summary:n.defaults.variants}}},size:{control:`select`,options:n.props.sizes,description:`Size of the toggle.`,table:{defaultValue:{summary:n.defaults.sizes}}},disabled:{control:`boolean`}},args:{children:`Toggle`,variant:n.defaults.variants,size:n.defaults.sizes,disabled:!1}},p={},m={args:{variant:`outline`,title:n.docs.variants.outline,children:`Outline`}},h={args:{size:`sm`,title:n.docs.sizes.sm,defaultPressed:!0,children:`Small`}},g={args:{size:`lg`,title:n.docs.sizes.lg,defaultPressed:!0,children:`Large`}},_={args:{variant:`outline`,"aria-label":`Toggle bookmark`},render:e=>(0,d.jsxs)(u,{...e,children:[(0,d.jsx)(i,{"data-icon":`inline-start`}),`Bookmark`]})},v={render:e=>(0,d.jsxs)(`div`,{className:`flex items-center gap-1 rounded-md border border-border-field p-1`,children:[(0,d.jsx)(u,{...e,"aria-label":`Toggle bold`,defaultPressed:!0,children:(0,d.jsx)(c,{})}),(0,d.jsx)(u,{...e,"aria-label":`Toggle italic`,children:(0,d.jsx)(s,{})}),(0,d.jsx)(u,{...e,"aria-label":`Toggle underline`,children:(0,d.jsx)(a,{})})]})},y={args:{disabled:!0,children:`Default`}},b={args:{variant:`outline`,disabled:!0,children:`Outline`}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source},description:{story:`The default toggle — rendered with the default args; tweak them via the controls.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'outline',
    title: toggleContract.docs.variants.outline,
    children: 'Outline'
  }
}`,...m.parameters?.docs?.source},description:{story:`Outline variant — bordered, transparent fill.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    title: toggleContract.docs.sizes.sm,
    defaultPressed: true,
    children: 'Small'
  }
}`,...h.parameters?.docs?.source},description:{story:`Small size — compact toggle for toolbars.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    title: toggleContract.docs.sizes.lg,
    defaultPressed: true,
    children: 'Large'
  }
}`,...g.parameters?.docs?.source},description:{story:`Large size — prominent controls.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'outline',
    'aria-label': 'Toggle bookmark'
  },
  render: args => <Toggle {...args}>
      <BookmarkSimpleIcon data-icon="inline-start" />
      Bookmark
    </Toggle>
}`,..._.parameters?.docs?.source},description:{story:'Icon alongside text. Tag the icon with `data-icon="inline-start"` or\n`data-icon="inline-end"` so the toggle tightens the padding on that side.',..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <div className="flex items-center gap-1 rounded-md border border-border-field p-1">
      <Toggle {...args} aria-label="Toggle bold" defaultPressed>
        <TextBIcon />
      </Toggle>
      <Toggle {...args} aria-label="Toggle italic">
        <TextItalicIcon />
      </Toggle>
      <Toggle {...args} aria-label="Toggle underline">
        <TextUnderlineIcon />
      </Toggle>
    </div>
}`,...v.parameters?.docs?.source},description:{story:`A realistic composed usage: a formatting toolbar built from standalone,
independently pressed toggles — each one tracks its own on/off state.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    children: 'Default'
  }
}`,...y.parameters?.docs?.source},description:{story:`Disabled default variant.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'outline',
    disabled: true,
    children: 'Outline'
  }
}`,...b.parameters?.docs?.source},description:{story:`Disabled outline variant.`,...b.parameters?.docs?.description}}},x=[`Default`,`Outline`,`SizeSm`,`SizeLg`,`WithIcon`,`FormattingToolbar`,`DisabledDefault`,`DisabledOutline`]}))();export{p as Default,y as DisabledDefault,b as DisabledOutline,v as FormattingToolbar,m as Outline,g as SizeLg,h as SizeSm,_ as WithIcon,x as __namedExportsOrder,f as default};