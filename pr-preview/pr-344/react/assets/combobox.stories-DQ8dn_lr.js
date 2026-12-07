import{i as e,s as t}from"./preload-helper-xPQekRTU.js";import{F as n,o as r}from"./iframe-C3SDKb83.js";import{jt as i,t as a}from"./dist-CYGS2nmy.js";import{a as o,c as s,d as c,f as l,g as u,h as d,i as f,l as p,m,n as h,o as g,p as _,r as v,s as y,t as b,u as x}from"./combobox-CrNEKMhW.js";var S,C,w,T,E,D,O,k,A,j,M;e((()=>{S=t(n(),1),a(),d(),C=r(),w=[`Belgium`,`Denmark`,`Finland`,`France`,`Germany`,`Iceland`,`Netherlands`,`Norway`,`Sweden`,`United Kingdom`],T=[{value:`Frontend`,items:[`React`,`Angular`,`Vue`,`Svelte`]},{value:`Backend`,items:[`Express`,`NestJS`,`Django`,`Rails`]}],E=[`TypeScript`,`JavaScript`,`Python`,`Rust`,`Go`],D={title:`Components/Combobox`,tags:[`a11y-gap`],component:b,parameters:{docs:{description:{component:i.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=466-336&t=vT3gKkMDSpQaeqci-4`}},argTypes:{disabled:{control:`boolean`}},args:{disabled:!1}},O={render:e=>(0,C.jsxs)(b,{...e,items:w,children:[(0,C.jsx)(p,{placeholder:`Search a country…`,showClear:!0,className:`w-64`}),(0,C.jsxs)(g,{children:[(0,C.jsx)(y,{children:`No countries found.`}),(0,C.jsx)(l,{children:e=>(0,C.jsx)(x,{value:e,children:e},e)})]})]})},k={render:e=>(0,C.jsxs)(b,{...e,items:T,children:[(0,C.jsx)(p,{placeholder:`Search a framework…`,className:`w-64`}),(0,C.jsxs)(g,{children:[(0,C.jsx)(y,{children:`No frameworks found.`}),(0,C.jsx)(l,{children:(e,t)=>(0,C.jsxs)(S.Fragment,{children:[t>0&&(0,C.jsx)(_,{}),(0,C.jsxs)(s,{items:e.items,children:[(0,C.jsx)(c,{children:e.value}),(0,C.jsx)(o,{children:e=>(0,C.jsx)(x,{value:e,children:e},e)})]})]},e.value)})]})]})},A={render:function(e){let t=u();return(0,C.jsxs)(b,{disabled:e.disabled,items:E,multiple:!0,defaultValue:[`TypeScript`],children:[(0,C.jsx)(`div`,{ref:t,children:(0,C.jsx)(v,{children:(0,C.jsx)(m,{children:e=>(0,C.jsxs)(C.Fragment,{children:[e.map(e=>(0,C.jsx)(h,{removeLabel:`Remove ${e}`,children:e},e)),(0,C.jsx)(f,{placeholder:`Add a language…`})]})})})}),(0,C.jsxs)(g,{anchor:t,children:[(0,C.jsx)(y,{children:`No languages found.`}),(0,C.jsx)(l,{children:e=>(0,C.jsx)(x,{value:e,children:e},e)})]})]})}},j={args:{disabled:!0},render:e=>(0,C.jsxs)(b,{...e,items:w,defaultValue:`Netherlands`,children:[(0,C.jsx)(p,{placeholder:`Search a country…`,showClear:!0,className:`w-64`}),(0,C.jsx)(g,{children:(0,C.jsx)(l,{children:e=>(0,C.jsx)(x,{value:e,children:e},e)})})]})},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: args => <Combobox {...args} items={countries}>
      <ComboboxInput placeholder="Search a country…" showClear className="w-64" />
      <ComboboxContent>
        <ComboboxEmpty>No countries found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
}`,...O.parameters?.docs?.source},description:{story:`A searchable, filterable select — type to filter, with a trigger and clear button.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: args => <Combobox {...args} items={frameworkGroups}>
      <ComboboxInput placeholder="Search a framework…" className="w-64" />
      <ComboboxContent>
        <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
        <ComboboxList>
          {(group: (typeof frameworkGroups)[number], index: number) => <React.Fragment key={group.value}>
              {index > 0 && <ComboboxSeparator />}
              <ComboboxGroup items={group.items}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(item: string) => <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>}
                </ComboboxCollection>
              </ComboboxGroup>
            </React.Fragment>}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
}`,...k.parameters?.docs?.source},description:{story:`Options organized into labelled, independently-filtered groups.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: function MultipleCombobox(args) {
    const anchor = useComboboxAnchor();
    return <Combobox disabled={args.disabled} items={languages} multiple defaultValue={['TypeScript']}>
        <div ref={anchor}>
          <ComboboxChips>
            <ComboboxValue>
              {(value: string[]) => <>
                  {value.map(language => <ComboboxChip key={language} removeLabel={\`Remove \${language}\`}>
                      {language}
                    </ComboboxChip>)}
                  <ComboboxChipsInput placeholder="Add a language…" />
                </>}
            </ComboboxValue>
          </ComboboxChips>
        </div>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>No languages found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>;
  }
}`,...A.parameters?.docs?.source},description:{story:`Multi-select with removable chips, anchored to the chips row instead of the input.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  render: args => <Combobox {...args} items={countries} defaultValue="Netherlands">
      <ComboboxInput placeholder="Search a country…" showClear className="w-64" />
      <ComboboxContent>
        <ComboboxList>
          {(item: string) => <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
}`,...j.parameters?.docs?.source},description:{story:`Disabled state — the input, trigger, and clear button all ignore interaction.`,...j.parameters?.docs?.description}}},M=[`Default`,`Grouped`,`Multiple`,`Disabled`]}))();export{O as Default,j as Disabled,k as Grouped,A as Multiple,M as __namedExportsOrder,D as default};