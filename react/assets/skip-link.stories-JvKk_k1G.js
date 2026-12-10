import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-BfDbeaVN.js";import{C as n,t as r}from"./dist-DgXMlefj.js";import{n as i,t as a}from"./skip-link-CxatH9vu.js";function o({mainId:e,navId:t,children:n}){return(0,s.jsxs)(`div`,{className:`relative w-96 rounded-lg border`,children:[n,(0,s.jsx)(`div`,{className:`border-b p-4`,children:(0,s.jsxs)(`div`,{id:t,className:`flex gap-4 text-sm`,children:[(0,s.jsx)(`a`,{href:`#`,children:`Home`}),(0,s.jsx)(`a`,{href:`#`,children:`Services`}),(0,s.jsx)(`a`,{href:`#`,children:`About`}),(0,s.jsx)(`a`,{href:`#`,children:`Contact`})]})}),(0,s.jsxs)(`div`,{id:e,className:`p-4 text-sm`,children:[(0,s.jsx)(`h2`,{className:`text-lg font-semibold`,children:`Main content`}),(0,s.jsx)(`p`,{children:`Press Tab from the top of the page to reveal the skip link, then Enter to move focus here.`})]})]})}var s,c,l,u,d,f;e((()=>{r(),i(),s=t(),c={title:`Components/SkipLink`,component:a,parameters:{docs:{description:{component:n.docs.description}},a11y:{options:{rules:[{id:`target-size`,enabled:!1}]}}},args:{children:`Skip to main content`,href:`#main-content`},argTypes:{children:{control:`text`},href:{control:`text`}}},l={render:e=>(0,s.jsx)(o,{mainId:`main-content`,children:(0,s.jsx)(a,{...e})})},u={args:{href:`#focused-main-content`},render:e=>(0,s.jsx)(o,{mainId:`focused-main-content`,children:(0,s.jsx)(a,{...e})}),play:async({canvasElement:e})=>{e.querySelector(`[data-slot="skip-link"]`)?.focus()}},d={args:{href:`#multiple-main-content`},render:e=>(0,s.jsxs)(o,{mainId:`multiple-main-content`,navId:`multiple-navigation`,children:[(0,s.jsx)(a,{...e}),(0,s.jsx)(a,{href:`#multiple-navigation`,children:`Skip to navigation`})]})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => <Page mainId="main-content">
      <SkipLink {...args} />
    </Page>
}`,...l.parameters?.docs?.source},description:{story:`Hidden until it receives keyboard focus — click the canvas, then press Tab.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    href: '#focused-main-content'
  },
  render: args => <Page mainId="focused-main-content">
      <SkipLink {...args} />
    </Page>,
  play: async ({
    canvasElement
  }) => {
    canvasElement.querySelector<HTMLAnchorElement>('[data-slot="skip-link"]')?.focus();
  }
}`,...u.parameters?.docs?.source},description:{story:`The visible state, as shown once the link has keyboard focus.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    href: '#multiple-main-content'
  },
  render: args => <Page mainId="multiple-main-content" navId="multiple-navigation">
      <SkipLink {...args} />
      <SkipLink href="#multiple-navigation">Skip to navigation</SkipLink>
    </Page>
}`,...d.parameters?.docs?.source},description:{story:`Several skip links in a row; each one only shows while it has focus.`,...d.parameters?.docs?.description}}},f=[`Default`,`Focused`,`MultipleLinks`]}))();export{l as Default,u as Focused,d as MultipleLinks,f as __namedExportsOrder,c as default};