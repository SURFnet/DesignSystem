import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-BZ8naBxu.js";import{X as n,t as r}from"./dist-ZlSFgBde.js";import{t as i}from"./label-Bxihw59J.js";import{t as a}from"./label-BwG_OdHZ.js";import{i as o,n as s,r as c,t as l}from"./native-select-DidHeA4t.js";var u,d,f,p,m,h,g,_;e((()=>{r(),a(),o(),u=t(),d={title:`Components/NativeSelect`,component:l,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=21886-14793`}},argTypes:{size:{control:`select`,options:n.props.sizes,description:`Size of the native select.`,table:{defaultValue:{summary:n.defaults.sizes}}},disabled:{control:`boolean`},"aria-label":{control:`text`}},args:{size:n.defaults.sizes,disabled:!1,"aria-label":`Select an option`}},f={render:e=>(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{htmlFor:`default-select`,className:`sr-only`,children:`Select label`}),(0,u.jsxs)(l,{...e,id:`default-select`,children:[(0,u.jsx)(c,{value:`apple`,children:`Apple`}),(0,u.jsx)(c,{value:`banana`,children:`Banana`}),(0,u.jsx)(c,{value:`cherry`,children:`Cherry`})]})]})},p={args:{size:`sm`,"aria-label":void 0},render:e=>(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{htmlFor:`sm-select`,className:`sr-only`,children:`Small select`}),(0,u.jsxs)(l,{...e,title:n.docs.sizes.sm,id:`sm-select`,children:[(0,u.jsx)(c,{value:`apple`,children:`Apple`}),(0,u.jsx)(c,{value:`banana`,children:`Banana`}),(0,u.jsx)(c,{value:`cherry`,children:`Cherry`})]})]})},m={args:{"aria-label":`Favorite fruit or vegetable`},render:e=>(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{htmlFor:`with-option-groups-select`,className:`sr-only`,children:`With Option Groups select`}),(0,u.jsxs)(l,{...e,id:`with-option-groups-select`,defaultValue:`apple`,children:[(0,u.jsxs)(s,{label:`Fruit`,children:[(0,u.jsx)(c,{value:`apple`,children:`Apple`}),(0,u.jsx)(c,{value:`banana`,children:`Banana`}),(0,u.jsx)(c,{value:`cherry`,children:`Cherry`})]}),(0,u.jsxs)(s,{label:`Vegetable`,children:[(0,u.jsx)(c,{value:`carrot`,children:`Carrot`}),(0,u.jsx)(c,{value:`potato`,children:`Potato`})]})]})]})},h={args:{disabled:!0,"aria-label":void 0},render:e=>(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{htmlFor:`disabled-select`,className:`sr-only`,children:`Disabled select`}),(0,u.jsxs)(l,{...e,id:`disabled-select`,defaultValue:`apple`,children:[(0,u.jsx)(c,{value:`apple`,children:`Apple`}),(0,u.jsx)(c,{value:`banana`,children:`Banana`})]})]})},g={args:{"aria-label":void 0},render:e=>(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{htmlFor:`invalid-select`,className:`sr-only`,children:`Invalid select`}),(0,u.jsxs)(l,{...e,id:`invalid-select`,"aria-invalid":!0,defaultValue:``,children:[(0,u.jsx)(c,{value:``,disabled:!0,children:`Choose an option`}),(0,u.jsx)(c,{value:`apple`,children:`Apple`}),(0,u.jsx)(c,{value:`banana`,children:`Banana`})]})]})},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => <>
      <Label htmlFor="default-select" className="sr-only">
        Select label
      </Label>
      <NativeSelect {...args} id="default-select">
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
        <NativeSelectOption value="cherry">Cherry</NativeSelectOption>
      </NativeSelect>
    </>
}`,...f.parameters?.docs?.source},description:{story:`The default native select — rendered with the default args; tweak them via the controls.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    'aria-label': undefined
  },
  render: args => <>
      <Label htmlFor="sm-select" className="sr-only">
        Small select
      </Label>
      <NativeSelect {...args} title={nativeSelectContract.docs.sizes.sm} id="sm-select">
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
        <NativeSelectOption value="cherry">Cherry</NativeSelectOption>
      </NativeSelect>
    </>
}`,...p.parameters?.docs?.source},description:{story:`Small size — compact forms and toolbars.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Favorite fruit or vegetable'
  },
  render: args => <>
      <Label htmlFor="with-option-groups-select" className="sr-only">
        With Option Groups select
      </Label>
      <NativeSelect {...args} id="with-option-groups-select" defaultValue="apple">
        <NativeSelectOptGroup label="Fruit">
          <NativeSelectOption value="apple">Apple</NativeSelectOption>
          <NativeSelectOption value="banana">Banana</NativeSelectOption>
          <NativeSelectOption value="cherry">Cherry</NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOptGroup label="Vegetable">
          <NativeSelectOption value="carrot">Carrot</NativeSelectOption>
          <NativeSelectOption value="potato">Potato</NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>
    </>
}`,...m.parameters?.docs?.source},description:{story:`Composed usage with grouped options, mirroring a real form field.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    'aria-label': undefined
  },
  render: args => <>
      <Label htmlFor="disabled-select" className="sr-only">
        Disabled select
      </Label>
      <NativeSelect {...args} id="disabled-select" defaultValue="apple">
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
      </NativeSelect>
    </>
}`,...h.parameters?.docs?.source},description:{story:`Disabled state.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': undefined
  },
  render: args => <>
      <Label htmlFor="invalid-select" className="sr-only">
        Invalid select
      </Label>
      <NativeSelect {...args} id="invalid-select" aria-invalid defaultValue="">
        <NativeSelectOption value="" disabled>
          Choose an option
        </NativeSelectOption>
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
      </NativeSelect>
    </>
}`,...g.parameters?.docs?.source},description:{story:"Invalid state, driven by `aria-invalid`.",...g.parameters?.docs?.description}}},_=[`Default`,`SizeSm`,`WithOptionGroups`,`Disabled`,`Invalid`]}))();export{f as Default,h as Disabled,g as Invalid,p as SizeSm,m as WithOptionGroups,_ as __namedExportsOrder,d as default};