import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-B-I4Wq9-.js";import{Zt as n,t as r}from"./dist-DgXMlefj.js";import{Ct as i,t as a}from"./index.es-CNdqw6It.js";import{n as o,t as s}from"./badge-BFxun4Je.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;e((()=>{a(),r(),o(),c=t(),l={title:`Components/Badge`,component:s,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=300-1086&t=vT3gKkMDSpQaeqci-4`}},argTypes:{variant:{control:`select`,options:n.props.variants,description:`Visual style of the badge.`,table:{defaultValue:{summary:n.defaults.variants}}}},args:{children:`Badge`,variant:n.defaults.variants}},u={},d={tags:[`!autodocs`],args:{variant:`default`,children:`Default`,title:n.docs.variants.default}},f={tags:[`!autodocs`],args:{variant:`secondary`,children:`Secondary`,title:n.docs.variants.secondary}},p={tags:[`!autodocs`],args:{variant:`info`,children:`Info`,title:n.docs.variants.info}},m={tags:[`!autodocs`],args:{variant:`success`,children:`Success`,title:n.docs.variants.success}},h={tags:[`!autodocs`],args:{variant:`warning`,children:`Warning`,title:n.docs.variants.warning}},g={tags:[`!autodocs`],args:{variant:`danger`,children:`Danger`,title:n.docs.variants.danger}},_={tags:[`!autodocs`],args:{variant:`outline`,children:`Outline`,title:n.docs.variants.outline}},v={tags:[`!autodocs`],args:{variant:`ghost`,children:`Ghost`,title:n.docs.variants.ghost}},y={tags:[`!autodocs`],args:{variant:`link`,children:`Link`,title:n.docs.variants.link}},b={args:{variant:`secondary`},render:e=>(0,c.jsx)(`div`,{className:`flex flex-wrap items-center gap-3`,children:(0,c.jsxs)(s,{...e,children:[(0,c.jsx)(i,{"data-icon":`inline-start`}),`Verified`]})})},x={tags:[`!autodocs`],args:{children:`8`},render:e=>(0,c.jsx)(s,{...e,className:`h-5 min-w-5 rounded-full px-1 font-mono tabular-nums`})},S={tags:[`!autodocs`],args:{variant:`danger`,children:`99`},render:e=>(0,c.jsx)(s,{...e,className:`h-5 min-w-5 rounded-full px-1 font-mono tabular-nums`})},C={tags:[`!autodocs`],args:{variant:`outline`,children:`20+`},render:e=>(0,c.jsx)(s,{...e,className:`h-5 min-w-5 rounded-full px-1 font-mono tabular-nums`})},w={args:{variant:`link`,children:`Visit SURF`},render:e=>(0,c.jsx)(s,{...e,render:(0,c.jsx)(`a`,{href:`https://www.surf.nl`})})},T={parameters:{controls:{disable:!0}},render:()=>(0,c.jsxs)(`ul`,{className:`flex w-80 flex-col gap-2 text-sm`,children:[(0,c.jsxs)(`li`,{className:`flex items-center justify-between rounded-md border border-border px-3 py-2`,children:[(0,c.jsx)(`span`,{children:`Deploy to production`}),(0,c.jsx)(s,{variant:`default`,children:`Live`})]}),(0,c.jsxs)(`li`,{className:`flex items-center justify-between rounded-md border border-border px-3 py-2`,children:[(0,c.jsx)(`span`,{children:`Migrate database schema`}),(0,c.jsx)(s,{variant:`secondary`,children:`In progress`})]}),(0,c.jsxs)(`li`,{className:`flex items-center justify-between rounded-md border border-border px-3 py-2`,children:[(0,c.jsx)(`span`,{children:`Rotate API credentials`}),(0,c.jsx)(s,{variant:`danger`,children:`Overdue`})]}),(0,c.jsxs)(`li`,{className:`flex items-center justify-between rounded-md border border-border px-3 py-2`,children:[(0,c.jsx)(`span`,{children:`Archive old backups`}),(0,c.jsx)(s,{variant:`outline`,children:`Scheduled`})]})]})},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source},description:{story:`The default badge — rendered with the default args; tweak them via the controls.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'default',
    children: 'Default',
    title: badgeContract.docs.variants['default']
  }
}`,...d.parameters?.docs?.source},description:{story:`Primary brand fill — the most prominent badge style.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'secondary',
    children: 'Secondary',
    title: badgeContract.docs.variants['secondary']
  }
}`,...f.parameters?.docs?.source},description:{story:`Muted fill — general-purpose secondary label.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'info',
    children: 'Info',
    title: badgeContract.docs.variants['info']
  }
}`,...p.parameters?.docs?.source},description:{story:`Informational tint — does not require immediate action.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'success',
    children: 'Success',
    title: badgeContract.docs.variants['success']
  }
}`,...m.parameters?.docs?.source},description:{story:`Success tint — confirms a successful action or state.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'warning',
    children: 'Warning',
    title: badgeContract.docs.variants['warning']
  }
}`,...h.parameters?.docs?.source},description:{story:`Warning tint — highlights something that needs attention.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'danger',
    children: 'Danger',
    title: badgeContract.docs.variants['danger']
  }
}`,...g.parameters?.docs?.source},description:{story:`Danger tint — errors, warnings, or destructive states.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'outline',
    children: 'Outline',
    title: badgeContract.docs.variants['outline']
  }
}`,..._.parameters?.docs?.source},description:{story:`Bordered, transparent fill — low-emphasis label.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'ghost',
    children: 'Ghost',
    title: badgeContract.docs.variants['ghost']
  }
}`,...v.parameters?.docs?.source},description:{story:`No background or border — minimal label.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'link',
    children: 'Link',
    title: badgeContract.docs.variants['link']
  }
}`,...y.parameters?.docs?.source},description:{story:`Looks like a hyperlink — inline actionable label.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary'
  },
  render: args => <div className="flex flex-wrap items-center gap-3">
      <Badge {...args}>
        <CheckIcon data-icon="inline-start" />
        Verified
      </Badge>
    </div>
}`,...b.parameters?.docs?.source},description:{story:'Icons alongside text. Tag the icon with `data-icon="inline-start"` or\n`data-icon="inline-end"` so the badge tightens the padding on that side.',...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    children: '8'
  },
  render: args => <Badge {...args} className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums" />
}`,...x.parameters?.docs?.source},description:{story:`Single-digit count.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'danger',
    children: '99'
  },
  render: args => <Badge {...args} className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums" />
}`,...S.parameters?.docs?.source},description:{story:`Double-digit count.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'outline',
    children: '20+'
  },
  render: args => <Badge {...args} className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums" />
}`,...C.parameters?.docs?.source},description:{story:`Count with plus suffix.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'link',
    children: 'Visit SURF'
  },
  render: args => <Badge {...args} render={<a href="https://www.surf.nl" />} />
}`,...w.parameters?.docs?.source},description:{story:"Base UI's polymorphic `render` prop swaps the underlying element while keeping\nthe badge styling — here the badge renders as an anchor.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ul className="flex w-80 flex-col gap-2 text-sm">
      <li className="flex items-center justify-between rounded-md border border-border px-3 py-2">
        <span>Deploy to production</span>
        <Badge variant="default">Live</Badge>
      </li>
      <li className="flex items-center justify-between rounded-md border border-border px-3 py-2">
        <span>Migrate database schema</span>
        <Badge variant="secondary">In progress</Badge>
      </li>
      <li className="flex items-center justify-between rounded-md border border-border px-3 py-2">
        <span>Rotate API credentials</span>
        <Badge variant="danger">Overdue</Badge>
      </li>
      <li className="flex items-center justify-between rounded-md border border-border px-3 py-2">
        <span>Archive old backups</span>
        <Badge variant="outline">Scheduled</Badge>
      </li>
    </ul>
}`,...T.parameters?.docs?.source},description:{story:`Realistic composed usage: status labels attached to a list of items.`,...T.parameters?.docs?.description}}},E=[`Default`,`DefaultVariant`,`Secondary`,`Info`,`Success`,`Warning`,`Danger`,`Outline`,`Ghost`,`Link`,`WithIcon`,`CountSingleDigit`,`CountDoubleDigit`,`CountPlus`,`AsLink`,`StatusList`]}))();export{w as AsLink,S as CountDoubleDigit,C as CountPlus,x as CountSingleDigit,g as Danger,u as Default,d as DefaultVariant,v as Ghost,p as Info,y as Link,_ as Outline,f as Secondary,T as StatusList,m as Success,h as Warning,b as WithIcon,E as __namedExportsOrder,l as default};