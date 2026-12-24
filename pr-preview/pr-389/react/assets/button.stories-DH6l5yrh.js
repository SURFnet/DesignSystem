import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-CmFOXUG1.js";import{qt as n,t as r}from"./dist-BKVXTq3l.js";import{B as i,qt as a,t as o}from"./index.es-Ltmoyixd.js";import{i as s,n as c,t as l}from"./button-B9HantH_.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;e((()=>{o(),r(),s(),u=t(),d={title:`Components/Button`,tags:[`a11y-minor`],component:l,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=17085-177606&t=T6LHdnRRLuad5nDS-4`}},argTypes:{variant:{control:`select`,options:n.props.variants,description:`Visual style of the button.`,table:{defaultValue:{summary:n.defaults.variants}}},size:{control:`select`,options:n.props.sizes,description:`Size of the button.`,table:{defaultValue:{summary:n.defaults.sizes}}},brand:{control:`select`,options:n.props.brands,description:'Only with `variant="branded"`: whose colours the button uses.',table:{defaultValue:{summary:n.defaults.brands}}},disabled:{control:`boolean`}},args:{children:`Button`,variant:n.defaults.variants,size:n.defaults.sizes,disabled:!1}},f={},p={tags:[`!autodocs`],args:{variant:`outline`,children:`Outline`,title:n.docs.variants.outline}},m={tags:[`!autodocs`],args:{variant:`secondary`,children:`Secondary`,title:n.docs.variants.secondary}},h={tags:[`!autodocs`],args:{variant:`ghost`,children:`Ghost`,title:n.docs.variants.ghost}},g={tags:[`!autodocs`],args:{variant:`destructive`,children:`Destructive`,title:n.docs.variants.destructive}},_={tags:[`!autodocs`],args:{variant:`link`,children:`Link`,title:n.docs.variants.link}},v=e=>(0,u.jsx)(`img`,{src:`assets/brand-logos/${e}.svg`,alt:``}),y={tags:[`!autodocs`],args:{variant:`branded`},argTypes:{brand:{table:{disable:!0}}},render:e=>(0,u.jsxs)(l,{...e,children:[(0,u.jsx)(c,{children:v(`app`)}),`Open application`]})},b={tags:[`!autodocs`],args:{variant:`branded`,brand:`digid`},argTypes:{brand:{table:{disable:!0}}},render:e=>(0,u.jsxs)(l,{...e,children:[(0,u.jsx)(c,{children:v(`digid`)}),`Sign in with DigiD`]})},x={tags:[`!autodocs`],args:{variant:`branded`,brand:`eduid`},argTypes:{brand:{table:{disable:!0}}},render:e=>(0,u.jsxs)(l,{...e,children:[(0,u.jsx)(c,{children:v(`eduid`)}),`Sign in with eduID`]})},S={tags:[`!autodocs`],args:{size:`sm`,children:`Small`,title:n.docs.sizes.sm}},C={tags:[`!autodocs`],args:{size:`lg`,children:`Large`,title:n.docs.sizes.lg}},w={tags:[`!autodocs`],args:{size:`icon`,children:(0,u.jsx)(i,{}),"aria-label":`Add`,title:n.docs.sizes.icon}},T={tags:[`!autodocs`],args:{size:`icon-xs`,children:(0,u.jsx)(i,{}),"aria-label":`Add`,title:n.docs.sizes[`icon-xs`]}},E={tags:[`!autodocs`],args:{size:`icon-sm`,children:(0,u.jsx)(i,{}),"aria-label":`Add`,title:n.docs.sizes[`icon-sm`]}},D={tags:[`!autodocs`],args:{size:`icon-lg`,children:(0,u.jsx)(i,{}),"aria-label":`Add`,title:n.docs.sizes[`icon-lg`]}},O={args:{children:(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{"data-icon":`inline-start`}),`Add item`]})}},k={args:{variant:`secondary`,children:(0,u.jsxs)(u.Fragment,{children:[`Continue`,(0,u.jsx)(a,{"data-icon":`inline-end`})]})}},A={tags:[`!autodocs`],args:{disabled:!0,children:`Default`}},j={tags:[`!autodocs`],args:{variant:`outline`,disabled:!0,children:`Outline`}},M={tags:[`!autodocs`],args:{variant:`secondary`,disabled:!0,children:`Secondary`}},N={tags:[`!autodocs`],args:{variant:`ghost`,disabled:!0,children:`Ghost`}},P={tags:[`!autodocs`],args:{variant:`destructive`,disabled:!0,children:`Destructive`}},F={tags:[`!autodocs`],args:{variant:`link`,disabled:!0,children:`Link`}},I={args:{variant:`link`,children:`Visit SURF`,render:(0,u.jsx)(`a`,{href:`https://www.surf.nl`})},argTypes:{disabled:{table:{disable:!0}},render:{table:{disable:!0}}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source},description:{story:`The default button — rendered with the default args; tweak them via the controls.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source},description:{story:`Looks like a hyperlink — inline or contextual navigation actions.`,..._.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'branded'
  },
  argTypes: {
    brand: {
      table: {
        disable: true
      }
    }
  },
  render: args => <Button {...args}>
      <ButtonBrandLogo>{brandLogo('app')}</ButtonBrandLogo>
      Open application
    </Button>
}`,...y.parameters?.docs?.source},description:{story:"Large button with a logo tile before the label, in the colours of a brand (see `brand`). Use it to sign in with DigiD or eduID, or to open an application.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'branded',
    brand: 'digid'
  },
  argTypes: {
    brand: {
      table: {
        disable: true
      }
    }
  },
  render: args => <Button {...args}>
      <ButtonBrandLogo>{brandLogo('digid')}</ButtonBrandLogo>
      Sign in with DigiD
    </Button>
}`,...b.parameters?.docs?.source},description:{story:"The `branded` variant in DigiD orange — signing in with DigiD.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'branded',
    brand: 'eduid'
  },
  argTypes: {
    brand: {
      table: {
        disable: true
      }
    }
  },
  render: args => <Button {...args}>
      <ButtonBrandLogo>{brandLogo('eduid')}</ButtonBrandLogo>
      Sign in with eduID
    </Button>
}`,...x.parameters?.docs?.source},description:{story:"The `branded` variant in eduID blue — signing in with eduID.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'sm',
    children: 'Small',
    title: buttonContract.docs.sizes['sm']
  }
}`,...S.parameters?.docs?.source},description:{story:`Small — secondary controls, filter bars.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'lg',
    children: 'Large',
    title: buttonContract.docs.sizes['lg']
  }
}`,...C.parameters?.docs?.source},description:{story:`Large — prominent calls to action.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'icon',
    children: <PlusIcon />,
    'aria-label': 'Add',
    title: buttonContract.docs.sizes['icon']
  }
}`,...w.parameters?.docs?.source},description:{story:`Square icon-only button at the default size.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'icon-xs',
    children: <PlusIcon />,
    'aria-label': 'Add',
    title: buttonContract.docs.sizes['icon-xs']
  }
}`,...T.parameters?.docs?.source},description:{story:`Square icon-only button at extra-small size.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'icon-sm',
    children: <PlusIcon />,
    'aria-label': 'Add',
    title: buttonContract.docs.sizes['icon-sm']
  }
}`,...E.parameters?.docs?.source},description:{story:`Square icon-only button at small size.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'icon-lg',
    children: <PlusIcon />,
    'aria-label': 'Add',
    title: buttonContract.docs.sizes['icon-lg']
  }
}`,...D.parameters?.docs?.source},description:{story:`Square icon-only button at large size.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <PlusIcon data-icon="inline-start" />
        Add item
      </>
  }
}`,...O.parameters?.docs?.source},description:{story:'Icon alongside text. Use `data-icon="inline-start"` for left alignment.',...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    children: <>
        Continue
        <ArrowRightIcon data-icon="inline-end" />
      </>
  }
}`,...k.parameters?.docs?.source},description:{story:'Icon alongside text. Use `data-icon="inline-end"` for right alignment.',...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    disabled: true,
    children: 'Default'
  }
}`,...A.parameters?.docs?.source},description:{story:`Disabled default variant.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'outline',
    disabled: true,
    children: 'Outline'
  }
}`,...j.parameters?.docs?.source},description:{story:`Disabled outline variant.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'secondary',
    disabled: true,
    children: 'Secondary'
  }
}`,...M.parameters?.docs?.source},description:{story:`Disabled secondary variant.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'ghost',
    disabled: true,
    children: 'Ghost'
  }
}`,...N.parameters?.docs?.source},description:{story:`Disabled ghost variant.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'destructive',
    disabled: true,
    children: 'Destructive'
  }
}`,...P.parameters?.docs?.source},description:{story:`Disabled destructive variant.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'link',
    disabled: true,
    children: 'Link'
  }
}`,...F.parameters?.docs?.source},description:{story:`Disabled link variant.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source},description:{story:"Base UI's polymorphic `render` prop swaps the underlying element while keeping\nthe button styling — here the button renders as an anchor.",...I.parameters?.docs?.description}}},L=[`Default`,`Outline`,`Secondary`,`Ghost`,`Destructive`,`Link`,`Branded`,`BrandDigid`,`BrandEduid`,`SizeSm`,`SizeLg`,`SizeIcon`,`SizeIconXs`,`SizeIconSm`,`SizeIconLg`,`IconLeft`,`IconRight`,`DisabledDefault`,`DisabledOutline`,`DisabledSecondary`,`DisabledGhost`,`DisabledDestructive`,`DisabledLink`,`AsLink`]}))();export{I as AsLink,b as BrandDigid,x as BrandEduid,y as Branded,f as Default,g as Destructive,A as DisabledDefault,P as DisabledDestructive,N as DisabledGhost,F as DisabledLink,j as DisabledOutline,M as DisabledSecondary,h as Ghost,O as IconLeft,k as IconRight,_ as Link,p as Outline,m as Secondary,w as SizeIcon,D as SizeIconLg,E as SizeIconSm,T as SizeIconXs,C as SizeLg,S as SizeSm,L as __namedExportsOrder,d as default};