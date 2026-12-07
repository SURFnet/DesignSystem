import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-C3SDKb83.js";import{Ft as n,t as r}from"./dist-CYGS2nmy.js";import{r as i,t as a}from"./card-DjtIeI61.js";import{t as o}from"./card-RA15hAe2.js";import{a as s,i as c,n as l,o as u,r as d,t as f}from"./carousel-EHB9tLqE.js";var p,m,h,g,_,v;e((()=>{r(),o(),u(),p=t(),m={title:`Components/Carousel`,tags:[`a11y-minor`],component:f,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=399-1140&t=vT3gKkMDSpQaeqci-0`}},argTypes:{orientation:{control:`inline-radio`,options:n.props.orientations,description:n.props.orientations.map(e=>`\`${e}\` — ${n.docs.orientations[e]}`).join(`

`),table:{defaultValue:{summary:n.defaults.orientations}}}},args:{orientation:n.defaults.orientations}},h={render:e=>(0,p.jsxs)(f,{...e,className:e.orientation===`vertical`?`h-72 w-full max-w-xs`:`w-full max-w-xs`,children:[(0,p.jsx)(l,{className:e.orientation===`vertical`?`h-72`:void 0,children:Array.from({length:5}).map((e,t)=>(0,p.jsx)(d,{children:(0,p.jsx)(a,{children:(0,p.jsx)(i,{className:`flex aspect-square items-center justify-center`,children:(0,p.jsx)(`span`,{className:`text-4xl font-semibold`,children:t+1})})})},t))}),(0,p.jsx)(s,{}),(0,p.jsx)(c,{})]})},g={args:{orientation:`horizontal`},render:e=>(0,p.jsxs)(f,{...e,className:e.orientation===`vertical`?`h-72 w-full max-w-xs`:`w-full max-w-xs`,children:[(0,p.jsx)(l,{className:e.orientation===`vertical`?`h-72`:void 0,children:Array.from({length:5}).map((e,t)=>(0,p.jsx)(d,{children:(0,p.jsx)(a,{children:(0,p.jsx)(i,{className:`flex aspect-square items-center justify-center`,children:(0,p.jsx)(`span`,{className:`text-4xl font-semibold`,children:t+1})})})},t))}),(0,p.jsx)(s,{}),(0,p.jsx)(c,{})]})},_={args:{orientation:`vertical`},render:e=>(0,p.jsxs)(f,{...e,className:e.orientation===`vertical`?`h-72 w-full max-w-xs`:`w-full max-w-xs`,children:[(0,p.jsx)(l,{className:e.orientation===`vertical`?`h-72`:void 0,children:Array.from({length:5}).map((e,t)=>(0,p.jsx)(d,{children:(0,p.jsx)(a,{children:(0,p.jsx)(i,{className:`flex items-center justify-center p-6`,children:(0,p.jsx)(`span`,{className:`text-4xl font-semibold`,children:t+1})})})},t))}),(0,p.jsx)(s,{}),(0,p.jsx)(c,{})]})},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <Carousel {...args} className={args.orientation === 'vertical' ? 'h-72 w-full max-w-xs' : 'w-full max-w-xs'}>
      <CarouselContent className={args.orientation === 'vertical' ? 'h-72' : undefined}>
        {Array.from({
        length: 5
      }).map((_, index) => <CarouselItem key={index}>
            <Card>
              <CardContent className="flex aspect-square items-center justify-center">
                <span className="text-4xl font-semibold">{index + 1}</span>
              </CardContent>
            </Card>
          </CarouselItem>)}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
}`,...h.parameters?.docs?.source},description:{story:"Interactive playground — flip `orientation` in the controls to see both directions.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'horizontal'
  },
  render: args => <Carousel {...args} className={args.orientation === 'vertical' ? 'h-72 w-full max-w-xs' : 'w-full max-w-xs'}>
      <CarouselContent className={args.orientation === 'vertical' ? 'h-72' : undefined}>
        {Array.from({
        length: 5
      }).map((_, index) => <CarouselItem key={index}>
            <Card>
              <CardContent className="flex aspect-square items-center justify-center">
                <span className="text-4xl font-semibold">{index + 1}</span>
              </CardContent>
            </Card>
          </CarouselItem>)}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
}`,...g.parameters?.docs?.source},description:{story:'`orientation="horizontal"` — slides pan left/right (the default).',...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical'
  },
  render: args => <Carousel {...args} className={args.orientation === 'vertical' ? 'h-72 w-full max-w-xs' : 'w-full max-w-xs'}>
      <CarouselContent className={args.orientation === 'vertical' ? 'h-72' : undefined}>
        {Array.from({
        length: 5
      }).map((_, index) => <CarouselItem key={index}>
            <Card>
              <CardContent className="flex items-center justify-center p-6">
                <span className="text-4xl font-semibold">{index + 1}</span>
              </CardContent>
            </Card>
          </CarouselItem>)}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
}`,..._.parameters?.docs?.source},description:{story:'`orientation="vertical"` — slides pan up/down.',..._.parameters?.docs?.description}}},v=[`Default`,`Horizontal`,`Vertical`]}))();export{h as Default,g as Horizontal,_ as Vertical,v as __namedExportsOrder,m as default};