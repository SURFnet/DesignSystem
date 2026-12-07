import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-BwKGcCpy.js";import{P as n,t as r}from"./dist-CYGS2nmy.js";import{a as i,c as a,i as o,l as s,n as c,o as l,r as u,s as d,t as f}from"./select-DUPX3DEY.js";var p,m,h,g,_,v,y,b,x,S,C,w;e((()=>{r(),s(),p=t(),m={title:`Components/Select`,component:f,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=118-1264`}},argTypes:{size:{control:`select`,options:[...n.props.sizes],description:`Size of the select trigger.`,table:{type:{summary:n.props.sizes.join(` | `)},defaultValue:{summary:n.defaults.sizes}}},disabled:{control:`boolean`}},args:{size:n.defaults.sizes,disabled:!1}},h=[{label:`All`,value:`all`},{label:`Identity`,value:`identity`},{label:`Storage`,value:`storage`},{label:`Marketplace`,value:`marketplace`}],g=[{label:`Apple`,value:`apple`},{label:`Banana`,value:`banana`},{label:`Orange`,value:`orange`}],_=[{label:`Carrot`,value:`carrot`},{label:`Cucumber`,value:`cucumber`},{label:`Tomato`,value:`tomato`}],v=[...g,..._],y={render:({size:e,...t})=>(0,p.jsxs)(f,{...t,items:h,children:[(0,p.jsx)(d,{size:e,className:`w-56`,"aria-label":`Category`,children:(0,p.jsx)(a,{placeholder:`Category: All`})}),(0,p.jsx)(c,{children:h.map(e=>(0,p.jsx)(o,{value:e.value,children:e.label}))})]})},b={args:{size:`sm`},render:({size:e,...t})=>(0,p.jsx)(`div`,{className:`flex items-center gap-3`,children:(0,p.jsxs)(f,{...t,items:h,defaultValue:h[0],children:[(0,p.jsx)(d,{size:e,className:`w-40`,title:n.docs.sizes.sm,children:(0,p.jsx)(a,{placeholder:`Category`})}),(0,p.jsx)(c,{children:h.map(e=>(0,p.jsx)(o,{value:e.value,children:e.label},e.value))})]})})},x={render:({size:e,...t})=>(0,p.jsxs)(f,{...t,items:v,defaultValue:v[0],children:[(0,p.jsx)(d,{size:e,className:`w-56`,"aria-label":`Category`,children:(0,p.jsx)(a,{placeholder:`Pick a category`})}),(0,p.jsxs)(c,{children:[(0,p.jsxs)(u,{children:[(0,p.jsx)(i,{children:`Fruits`}),g.map(e=>(0,p.jsx)(o,{value:e.value,children:e.label},e.value))]}),(0,p.jsx)(l,{}),(0,p.jsxs)(u,{children:[(0,p.jsx)(i,{children:`Veggies`}),_.map(e=>(0,p.jsx)(o,{value:e.value,children:e.label},e.value))]})]})]})},S={args:{disabled:!0},render:({size:e,...t})=>(0,p.jsxs)(f,{...t,items:h,children:[(0,p.jsx)(d,{size:e,className:`w-56`,"aria-label":`Category`,children:(0,p.jsx)(a,{placeholder:`Category: All`})}),(0,p.jsx)(c,{children:h.map(e=>(0,p.jsx)(o,{value:e.value,children:e.label},e.value))})]})},C={render:({size:e,...t})=>(0,p.jsxs)(f,{...t,items:h,defaultValue:``,children:[(0,p.jsx)(d,{size:e,className:`w-56`,"aria-label":`Category`,"aria-invalid":!0,children:(0,p.jsx)(a,{placeholder:`Pick a category`})}),(0,p.jsx)(c,{children:h.map(e=>(0,p.jsx)(o,{value:e.value,children:e.label},e.value))})]})},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: ({
    size,
    ...args
  }) => <Select {...args} items={items}>
      <SelectTrigger size={size} className="w-56" aria-label="Category">
        <SelectValue placeholder="Category: All" />
      </SelectTrigger>
      <SelectContent>
        {items.map(item => <SelectItem value={item.value}>{item.label}</SelectItem>)}
      </SelectContent>
    </Select>
}`,...y.parameters?.docs?.source},description:{story:`A select with a placeholder until a value is chosen.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm'
  },
  render: ({
    size,
    ...args
  }) => <div className="flex items-center gap-3">
      <Select {...args} items={items} defaultValue={items[0]}>
        <SelectTrigger size={size} className="w-40" title={selectContract.docs.sizes.sm}>
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          {items.map(item => <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>)}
        </SelectContent>
      </Select>
    </div>
}`,...b.parameters?.docs?.source},description:{story:`Small size — compact forms and toolbars.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: ({
    size,
    ...args
  }) => <Select {...args} items={allFoodItems} defaultValue={allFoodItems[0]}>
      <SelectTrigger size={size} className="w-56" aria-label="Category">
        <SelectValue placeholder="Pick a category" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          {fruitItems.map(fruit => <SelectItem key={fruit.value} value={fruit.value}>
              {fruit.label}
            </SelectItem>)}
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Veggies</SelectLabel>
          {veggieItems.map(veggie => <SelectItem key={veggie.value} value={veggie.value}>
              {veggie.label}
            </SelectItem>)}
        </SelectGroup>
      </SelectContent>
    </Select>
}`,...x.parameters?.docs?.source},description:{story:`A pre-selected value with grouped, labelled options.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  render: ({
    size,
    ...args
  }) => <Select {...args} items={items}>
      <SelectTrigger size={size} className="w-56" aria-label="Category">
        <SelectValue placeholder="Category: All" />
      </SelectTrigger>
      <SelectContent>
        {items.map(item => <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>)}
      </SelectContent>
    </Select>
}`,...S.parameters?.docs?.source},description:{story:`Disabled trigger.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: ({
    size,
    ...args
  }) => <Select {...args} items={items} defaultValue="">
      <SelectTrigger size={size} className="w-56" aria-label="Category" aria-invalid>
        <SelectValue placeholder="Pick a category" />
      </SelectTrigger>
      <SelectContent>
        {items.map(item => <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>)}
      </SelectContent>
    </Select>
}`,...C.parameters?.docs?.source},description:{story:"Invalid state, driven by `aria-invalid` on the trigger.",...C.parameters?.docs?.description}}},w=[`Default`,`SizeSm`,`Grouped`,`Disabled`,`Invalid`]}))();export{y as Default,S as Disabled,x as Grouped,C as Invalid,b as SizeSm,w as __namedExportsOrder,m as default};