import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-B-I4Wq9-.js";import{sn as n,t as r}from"./dist-DgXMlefj.js";import{a as i,i as a,n as o,r as s,t as c}from"./accordion-C901LHsI.js";var l,u,d,f,p,m,h;e((()=>{r(),i(),l=t(),u={title:`Components/Accordion`,component:c,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=1-434&p=f&t=vT3gKkMDSpQaeqci-0`}},argTypes:{multiple:{control:`boolean`,description:`Whether multiple items can be expanded at the same time.`,table:{defaultValue:{summary:`false`}}},orientation:{control:!1,table:{disable:!0}},disabled:{control:`boolean`,description:`Whether the whole accordion should ignore user interaction.`,table:{defaultValue:{summary:`false`}}}},args:{multiple:!1,disabled:!1}},d=[{value:`item-1`,question:`Is it accessible?`,answer:`Yes. It adheres to the WAI-ARIA accordion design pattern.`},{value:`item-2`,question:`Is it styled?`,answer:`Yes. It comes with default styles that match the rest of the design system.`},{value:`item-3`,question:`Is it animated?`,answer:`Yes. It's animated by default, but you can disable it if you prefer.`}],f={render:e=>(0,l.jsx)(c,{...e,defaultValue:[`item-1`],className:`w-96`,children:d.map(({value:e,question:t,answer:n})=>(0,l.jsxs)(s,{value:e,children:[(0,l.jsx)(a,{children:t}),(0,l.jsx)(o,{children:n})]},e))})},p={args:{multiple:!0},render:e=>(0,l.jsx)(c,{...e,defaultValue:[`item-1`,`item-2`],className:`w-96`,children:d.map(({value:e,question:t,answer:n})=>(0,l.jsxs)(s,{value:e,children:[(0,l.jsx)(a,{children:t}),(0,l.jsx)(o,{children:n})]},e))})},m={render:e=>(0,l.jsxs)(c,{...e,defaultValue:[`item-1`],className:`w-96`,children:[(0,l.jsxs)(s,{value:`item-1`,children:[(0,l.jsx)(a,{children:`Is it accessible?`}),(0,l.jsx)(o,{children:`Yes. It adheres to the WAI-ARIA accordion design pattern.`})]}),(0,l.jsxs)(s,{value:`item-2`,disabled:!0,children:[(0,l.jsx)(a,{children:`Disabled item`}),(0,l.jsx)(o,{children:`This content is unreachable while the item is disabled.`})]})]})},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => <Accordion {...args} defaultValue={['item-1']} className="w-96">
      {faqItems.map(({
      value,
      question,
      answer
    }) => <AccordionItem key={value} value={value}>
          <AccordionTrigger>{question}</AccordionTrigger>
          <AccordionContent>{answer}</AccordionContent>
        </AccordionItem>)}
    </Accordion>
}`,...f.parameters?.docs?.source},description:{story:"The default accordion — tweak `multiple` and `disabled` via the controls.",...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    multiple: true
  },
  render: args => <Accordion {...args} defaultValue={['item-1', 'item-2']} className="w-96">
      {faqItems.map(({
      value,
      question,
      answer
    }) => <AccordionItem key={value} value={value}>
          <AccordionTrigger>{question}</AccordionTrigger>
          <AccordionContent>{answer}</AccordionContent>
        </AccordionItem>)}
    </Accordion>
}`,...p.parameters?.docs?.source},description:{story:"With `multiple`, several items can stay expanded at the same time.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <Accordion {...args} defaultValue={['item-1']} className="w-96">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          Yes. It adheres to the WAI-ARIA accordion design pattern.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2" disabled>
        <AccordionTrigger>Disabled item</AccordionTrigger>
        <AccordionContent>This content is unreachable while the item is disabled.</AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...m.parameters?.docs?.source},description:{story:`A single item can be disabled independently of the rest of the accordion.`,...m.parameters?.docs?.description}}},h=[`Default`,`Multiple`,`DisabledItem`]}))();export{f as Default,m as DisabledItem,p as Multiple,h as __namedExportsOrder,u as default};