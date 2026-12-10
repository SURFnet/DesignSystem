import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-B-I4Wq9-.js";import{Gt as n,t as r}from"./dist-DgXMlefj.js";import{R as i,Ut as a,t as o}from"./index.es-CNdqw6It.js";import{r as s,t as c}from"./button-7JL8XTLL.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;e((()=>{o(),r(),s(),l=t(),u={title:`Components/Button`,tags:[`a11y-minor`],component:c,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=17085-177606&t=T6LHdnRRLuad5nDS-4`}},argTypes:{variant:{control:`select`,options:n.props.variants,description:`Visual style of the button.`,table:{defaultValue:{summary:n.defaults.variants}}},size:{control:`select`,options:n.props.sizes,description:`Size of the button.`,table:{defaultValue:{summary:n.defaults.sizes}}},disabled:{control:`boolean`}},args:{children:`Button`,variant:n.defaults.variants,size:n.defaults.sizes,disabled:!1}},d={},f={tags:[`!autodocs`],args:{variant:`default`,children:`Default`,title:n.docs.variants.default}},p={tags:[`!autodocs`],args:{variant:`outline`,children:`Outline`,title:n.docs.variants.outline}},m={tags:[`!autodocs`],args:{variant:`secondary`,children:`Secondary`,title:n.docs.variants.secondary}},h={tags:[`!autodocs`],args:{variant:`ghost`,children:`Ghost`,title:n.docs.variants.ghost}},g={tags:[`!autodocs`],args:{variant:`destructive`,children:`Destructive`,title:n.docs.variants.destructive}},_={tags:[`!autodocs`],args:{variant:`link`,children:`Link`,title:n.docs.variants.link}},v={tags:[`!autodocs`],args:{size:`sm`,children:`Small`,title:n.docs.sizes.sm}},y={tags:[`!autodocs`],args:{size:`lg`,children:`Large`,title:n.docs.sizes.lg}},b={tags:[`!autodocs`],args:{size:`icon-xs`,children:(0,l.jsx)(i,{}),"aria-label":`Add`,title:n.docs.sizes[`icon-xs`]}},x={tags:[`!autodocs`],args:{size:`icon-sm`,children:(0,l.jsx)(i,{}),"aria-label":`Add`,title:n.docs.sizes[`icon-sm`]}},S={tags:[`!autodocs`],args:{size:`icon-lg`,children:(0,l.jsx)(i,{}),"aria-label":`Add`,title:n.docs.sizes[`icon-lg`]}},C={args:{children:(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(i,{"data-icon":`inline-start`}),`Add item`]})}},w={args:{variant:`secondary`,children:(0,l.jsxs)(l.Fragment,{children:[`Continue`,(0,l.jsx)(a,{"data-icon":`inline-end`})]})}},T={tags:[`!autodocs`],args:{disabled:!0,children:`Default`}},E={tags:[`!autodocs`],args:{variant:`outline`,disabled:!0,children:`Outline`}},D={tags:[`!autodocs`],args:{variant:`secondary`,disabled:!0,children:`Secondary`}},O={tags:[`!autodocs`],args:{variant:`ghost`,disabled:!0,children:`Ghost`}},k={tags:[`!autodocs`],args:{variant:`destructive`,disabled:!0,children:`Destructive`}},A={tags:[`!autodocs`],args:{variant:`link`,disabled:!0,children:`Link`}},j={args:{variant:`link`,children:`Visit SURF`,render:(0,l.jsx)(`a`,{href:`https://www.surf.nl`})},argTypes:{disabled:{table:{disable:!0}},render:{table:{disable:!0}}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source},description:{story:`The default button — rendered with the default args; tweak them via the controls.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'default',
    children: 'Default',
    title: buttonContract.docs.variants['default']
  }
}`,...f.parameters?.docs?.source},description:{story:`Primary brand fill — use for the single most important action on a page.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'outline',
    children: 'Outline',
    title: buttonContract.docs.variants['outline']
  }
}`,...p.parameters?.docs?.source},description:{story:`Bordered, transparent fill — secondary actions beside a primary button.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'secondary',
    children: 'Secondary',
    title: buttonContract.docs.variants['secondary']
  }
}`,...m.parameters?.docs?.source},description:{story:`Muted fill — general-purpose secondary action.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'ghost',
    children: 'Ghost',
    title: buttonContract.docs.variants['ghost']
  }
}`,...h.parameters?.docs?.source},description:{story:`No background or border — tertiary actions and icon toolbars.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'destructive',
    children: 'Destructive',
    title: buttonContract.docs.variants['destructive']
  }
}`,...g.parameters?.docs?.source},description:{story:`Solid danger fill — destructive or irreversible actions.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'link',
    children: 'Link',
    title: buttonContract.docs.variants['link']
  }
}`,..._.parameters?.docs?.source},description:{story:`Looks like a hyperlink — inline or contextual navigation actions.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'sm',
    children: 'Small',
    title: buttonContract.docs.sizes['sm']
  }
}`,...v.parameters?.docs?.source},description:{story:`Small — secondary controls, filter bars.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'lg',
    children: 'Large',
    title: buttonContract.docs.sizes['lg']
  }
}`,...y.parameters?.docs?.source},description:{story:`Large — prominent calls to action.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'icon-xs',
    children: <PlusIcon />,
    'aria-label': 'Add',
    title: buttonContract.docs.sizes['icon-xs']
  }
}`,...b.parameters?.docs?.source},description:{story:`Square icon-only button at extra-small size.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'icon-sm',
    children: <PlusIcon />,
    'aria-label': 'Add',
    title: buttonContract.docs.sizes['icon-sm']
  }
}`,...x.parameters?.docs?.source},description:{story:`Square icon-only button at small size.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'icon-lg',
    children: <PlusIcon />,
    'aria-label': 'Add',
    title: buttonContract.docs.sizes['icon-lg']
  }
}`,...S.parameters?.docs?.source},description:{story:`Square icon-only button at large size.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <PlusIcon data-icon="inline-start" />
        Add item
      </>
  }
}`,...C.parameters?.docs?.source},description:{story:'Icon alongside text. Use `data-icon="inline-start"` for left alignment.',...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    children: <>
        Continue
        <ArrowRightIcon data-icon="inline-end" />
      </>
  }
}`,...w.parameters?.docs?.source},description:{story:'Icon alongside text. Use `data-icon="inline-end"` for right alignment.',...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    disabled: true,
    children: 'Default'
  }
}`,...T.parameters?.docs?.source},description:{story:`Disabled default variant.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'outline',
    disabled: true,
    children: 'Outline'
  }
}`,...E.parameters?.docs?.source},description:{story:`Disabled outline variant.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'secondary',
    disabled: true,
    children: 'Secondary'
  }
}`,...D.parameters?.docs?.source},description:{story:`Disabled secondary variant.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'ghost',
    disabled: true,
    children: 'Ghost'
  }
}`,...O.parameters?.docs?.source},description:{story:`Disabled ghost variant.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'destructive',
    disabled: true,
    children: 'Destructive'
  }
}`,...k.parameters?.docs?.source},description:{story:`Disabled destructive variant.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'link',
    disabled: true,
    children: 'Link'
  }
}`,...A.parameters?.docs?.source},description:{story:`Disabled link variant.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'link',
    children: 'Visit SURF',
    render: <a href="https://www.surf.nl" />
  },
  argTypes: {
    disabled: {
      table: {
        disable: true
      }
    },
    render: {
      table: {
        disable: true
      }
    }
  }
}`,...j.parameters?.docs?.source},description:{story:"Base UI's polymorphic `render` prop swaps the underlying element while keeping\nthe button styling — here the button renders as an anchor.",...j.parameters?.docs?.description}}},M=[`Default`,`DefaultVariant`,`Outline`,`Secondary`,`Ghost`,`Destructive`,`Link`,`Sm`,`Lg`,`IconXs`,`IconSm`,`IconLg`,`IconLeft`,`IconRight`,`DisabledDefault`,`DisabledOutline`,`DisabledSecondary`,`DisabledGhost`,`DisabledDestructive`,`DisabledLink`,`AsLink`]}))();export{j as AsLink,d as Default,f as DefaultVariant,g as Destructive,T as DisabledDefault,k as DisabledDestructive,O as DisabledGhost,A as DisabledLink,E as DisabledOutline,D as DisabledSecondary,h as Ghost,C as IconLeft,S as IconLg,w as IconRight,x as IconSm,b as IconXs,y as Lg,_ as Link,p as Outline,m as Secondary,v as Sm,M as __namedExportsOrder,u as default};