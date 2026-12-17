import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-BZu8Ne-4.js";import{qt as n,t as r}from"./dist-Cien0occ.js";import{B as i,qt as a,t as o}from"./index.es-4Wjrta4h.js";import{i as s,n as c,t as l}from"./button-CCrmjGMG.js";import{t as u}from"./spinner-BuqTznP4.js";import{t as d}from"./spinner-BbGFxwxc.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;e((()=>{o(),r(),d(),s(),f=t(),p={title:`Components/Button`,tags:[`a11y-minor`],component:l,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=17085-177606&t=T6LHdnRRLuad5nDS-4`}},argTypes:{variant:{control:`select`,options:n.props.variants,description:`Visual style of the button.`,table:{defaultValue:{summary:n.defaults.variants}}},size:{control:`select`,options:n.props.sizes,description:`Size of the button.`,table:{defaultValue:{summary:n.defaults.sizes}}},brand:{control:`select`,options:n.props.brands,description:'Only with `variant="branded"`: whose colours the button uses.',table:{defaultValue:{summary:n.defaults.brands}}},disabled:{control:`boolean`}},args:{children:`Button`,variant:n.defaults.variants,size:n.defaults.sizes,disabled:!1}},m={},h={tags:[`!autodocs`],args:{variant:`default`,children:`Default`,title:n.docs.variants.default}},g={tags:[`!autodocs`],args:{variant:`outline`,children:`Outline`,title:n.docs.variants.outline}},_={tags:[`!autodocs`],args:{variant:`secondary`,children:`Secondary`,title:n.docs.variants.secondary}},v={tags:[`!autodocs`],args:{variant:`ghost`,children:`Ghost`,title:n.docs.variants.ghost}},y={tags:[`!autodocs`],args:{variant:`destructive`,children:`Destructive`,title:n.docs.variants.destructive}},b={tags:[`!autodocs`],args:{variant:`link`,children:`Link`,title:n.docs.variants.link}},x={tags:[`!autodocs`],args:{size:`sm`,children:`Small`,title:n.docs.sizes.sm}},S={tags:[`!autodocs`],args:{size:`lg`,children:`Large`,title:n.docs.sizes.lg}},C={tags:[`!autodocs`],args:{size:`icon-xs`,children:(0,f.jsx)(i,{}),"aria-label":`Add`,title:n.docs.sizes[`icon-xs`]}},w={tags:[`!autodocs`],args:{size:`icon-sm`,children:(0,f.jsx)(i,{}),"aria-label":`Add`,title:n.docs.sizes[`icon-sm`]}},T={tags:[`!autodocs`],args:{size:`icon-lg`,children:(0,f.jsx)(i,{}),"aria-label":`Add`,title:n.docs.sizes[`icon-lg`]}},E={args:{children:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{"data-icon":`inline-start`}),`Add item`]})}},D={args:{variant:`secondary`,children:(0,f.jsxs)(f.Fragment,{children:[`Continue`,(0,f.jsx)(a,{"data-icon":`inline-end`})]})}},O={tags:[`!autodocs`],args:{disabled:!0,children:`Default`}},k={tags:[`!autodocs`],args:{variant:`outline`,disabled:!0,children:`Outline`}},A={tags:[`!autodocs`],args:{variant:`secondary`,disabled:!0,children:`Secondary`}},j={tags:[`!autodocs`],args:{variant:`ghost`,disabled:!0,children:`Ghost`}},M={tags:[`!autodocs`],args:{variant:`destructive`,disabled:!0,children:`Destructive`}},N={tags:[`!autodocs`],args:{variant:`link`,disabled:!0,children:`Link`}},P={args:{variant:`link`,children:`Visit SURF`,render:(0,f.jsx)(`a`,{href:`https://www.surf.nl`})},argTypes:{disabled:{table:{disable:!0}},render:{table:{disable:!0}}}},F=e=>(0,f.jsx)(`img`,{src:`assets/brand-logos/${e}.svg`,alt:``}),I=[{brand:`digid`,label:`Sign in with DigiD`,loadingLabel:`Signing in to DigiD`,logo:F(`digid`)},{brand:`eduid`,label:`Sign in with eduID`,loadingLabel:`Signing in to eduID`,logo:F(`eduid`)},{brand:`app`,label:`Open application`,loadingLabel:`Opening application`,logo:F(`app`)}],L={argTypes:{variant:{table:{disable:!0}},size:{table:{disable:!0}},disabled:{table:{disable:!0}}},render:()=>(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h3`,{children:`Default state: `}),(0,f.jsx)(`div`,{className:`flex flex-col md:flex-row gap-4`,children:I.map(({brand:e,label:t,logo:n})=>(0,f.jsxs)(l,{variant:`branded`,brand:e,children:[(0,f.jsx)(c,{children:n}),t]},e))}),(0,f.jsx)(`h3`,{children:`Loading state: `}),(0,f.jsx)(`div`,{className:`flex flex-col md:flex-row gap-4`,children:I.map(({brand:e,label:t,loadingLabel:n})=>(0,f.jsxs)(l,{variant:`branded`,brand:e,disabled:!0,"aria-busy":`true`,"aria-label":n,children:[(0,f.jsx)(c,{children:(0,f.jsx)(u,{})}),t]},e))}),(0,f.jsx)(`h3`,{children:`Disabled state: `}),(0,f.jsx)(`div`,{className:`flex flex-col md:flex-row gap-4`,children:I.map(({brand:e,label:t,logo:n})=>(0,f.jsxs)(l,{variant:`branded`,brand:e,disabled:!0,children:[(0,f.jsx)(c,{children:n}),t]},e))})]})},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source},description:{story:`The default button — rendered with the default args; tweak them via the controls.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'default',
    children: 'Default',
    title: buttonContract.docs.variants['default']
  }
}`,...h.parameters?.docs?.source},description:{story:`Primary brand fill — use for the single most important action on a page.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'outline',
    children: 'Outline',
    title: buttonContract.docs.variants['outline']
  }
}`,...g.parameters?.docs?.source},description:{story:`Bordered, transparent fill — secondary actions beside a primary button.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'secondary',
    children: 'Secondary',
    title: buttonContract.docs.variants['secondary']
  }
}`,..._.parameters?.docs?.source},description:{story:`Muted fill — general-purpose secondary action.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'ghost',
    children: 'Ghost',
    title: buttonContract.docs.variants['ghost']
  }
}`,...v.parameters?.docs?.source},description:{story:`No background or border — tertiary actions and icon toolbars.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'destructive',
    children: 'Destructive',
    title: buttonContract.docs.variants['destructive']
  }
}`,...y.parameters?.docs?.source},description:{story:`Solid danger fill — destructive or irreversible actions.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'link',
    children: 'Link',
    title: buttonContract.docs.variants['link']
  }
}`,...b.parameters?.docs?.source},description:{story:`Looks like a hyperlink — inline or contextual navigation actions.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'sm',
    children: 'Small',
    title: buttonContract.docs.sizes['sm']
  }
}`,...x.parameters?.docs?.source},description:{story:`Small — secondary controls, filter bars.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'lg',
    children: 'Large',
    title: buttonContract.docs.sizes['lg']
  }
}`,...S.parameters?.docs?.source},description:{story:`Large — prominent calls to action.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'icon-xs',
    children: <PlusIcon />,
    'aria-label': 'Add',
    title: buttonContract.docs.sizes['icon-xs']
  }
}`,...C.parameters?.docs?.source},description:{story:`Square icon-only button at extra-small size.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'icon-sm',
    children: <PlusIcon />,
    'aria-label': 'Add',
    title: buttonContract.docs.sizes['icon-sm']
  }
}`,...w.parameters?.docs?.source},description:{story:`Square icon-only button at small size.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    size: 'icon-lg',
    children: <PlusIcon />,
    'aria-label': 'Add',
    title: buttonContract.docs.sizes['icon-lg']
  }
}`,...T.parameters?.docs?.source},description:{story:`Square icon-only button at large size.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <PlusIcon data-icon="inline-start" />
        Add item
      </>
  }
}`,...E.parameters?.docs?.source},description:{story:'Icon alongside text. Use `data-icon="inline-start"` for left alignment.',...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    children: <>
        Continue
        <ArrowRightIcon data-icon="inline-end" />
      </>
  }
}`,...D.parameters?.docs?.source},description:{story:'Icon alongside text. Use `data-icon="inline-end"` for right alignment.',...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    disabled: true,
    children: 'Default'
  }
}`,...O.parameters?.docs?.source},description:{story:`Disabled default variant.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'outline',
    disabled: true,
    children: 'Outline'
  }
}`,...k.parameters?.docs?.source},description:{story:`Disabled outline variant.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'secondary',
    disabled: true,
    children: 'Secondary'
  }
}`,...A.parameters?.docs?.source},description:{story:`Disabled secondary variant.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'ghost',
    disabled: true,
    children: 'Ghost'
  }
}`,...j.parameters?.docs?.source},description:{story:`Disabled ghost variant.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'destructive',
    disabled: true,
    children: 'Destructive'
  }
}`,...M.parameters?.docs?.source},description:{story:`Disabled destructive variant.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    variant: 'link',
    disabled: true,
    children: 'Link'
  }
}`,...N.parameters?.docs?.source},description:{story:`Disabled link variant.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source},description:{story:"Base UI's polymorphic `render` prop swaps the underlying element while keeping\nthe button styling — here the button renders as an anchor.",...P.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  argTypes: {
    variant: {
      table: {
        disable: true
      }
    },
    size: {
      table: {
        disable: true
      }
    },
    disabled: {
      table: {
        disable: true
      }
    }
  },
  render: () => <div>
      <h3>Default state: </h3>
      <div className="flex flex-col md:flex-row gap-4">
        {brandedButtons.map(({
        brand,
        label,
        logo
      }) => <Button key={brand} variant="branded" brand={brand}>
            <ButtonBrandLogo>{logo}</ButtonBrandLogo>
            {label}
          </Button>)}
      </div>
      <h3>Loading state: </h3>
      <div className="flex flex-col md:flex-row gap-4">
        {brandedButtons.map(({
        brand,
        label,
        loadingLabel
      }) => <Button key={brand} variant="branded" brand={brand} disabled aria-busy="true" aria-label={loadingLabel}>
            <ButtonBrandLogo>
              <Spinner />
            </ButtonBrandLogo>
            {label}
          </Button>)}
      </div>
      <h3>Disabled state: </h3>
      <div className="flex flex-col md:flex-row gap-4">
        {brandedButtons.map(({
        brand,
        label,
        logo
      }) => <Button key={brand} variant="branded" brand={brand} disabled>
            <ButtonBrandLogo>{logo}</ButtonBrandLogo>
            {label}
          </Button>)}
      </div>
    </div>
}`,...L.parameters?.docs?.source},description:{story:`Branded buttons: a logo tile before the label, in the colours of DigiD, eduID or the
application (the theme's primary colour). Rows: normal, loading, disabled. Hover, press
and tab to a button to see the other states.

While loading, put a \`Spinner\` in the logo tile, set \`aria-busy\`, disable the button and give it
an \`aria-label\` that says what is happening ("Signing in to DigiD").`,...L.parameters?.docs?.description}}},R=[`Default`,`DefaultVariant`,`Outline`,`Secondary`,`Ghost`,`Destructive`,`Link`,`Sm`,`Lg`,`IconXs`,`IconSm`,`IconLg`,`IconLeft`,`IconRight`,`DisabledDefault`,`DisabledOutline`,`DisabledSecondary`,`DisabledGhost`,`DisabledDestructive`,`DisabledLink`,`AsLink`,`Branded`]}))();export{P as AsLink,L as Branded,m as Default,h as DefaultVariant,y as Destructive,O as DisabledDefault,M as DisabledDestructive,j as DisabledGhost,N as DisabledLink,k as DisabledOutline,A as DisabledSecondary,v as Ghost,E as IconLeft,T as IconLg,D as IconRight,w as IconSm,C as IconXs,S as Lg,b as Link,g as Outline,_ as Secondary,x as Sm,R as __namedExportsOrder,p as default};