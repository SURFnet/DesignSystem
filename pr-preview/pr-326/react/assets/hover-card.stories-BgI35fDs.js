import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-DysCFSyU.js";import{lt as n,t as r}from"./dist-CtsYJBUZ.js";import{Mt as i,t as a}from"./index.es-BWGCw8Yp.js";import{t as o}from"./button-CyjEOeps.js";import{t as s}from"./button-BgwVkBnb.js";import{a as c,n as l,t as u}from"./avatar-DdoOVgB1.js";import{a as d,i as f,n as p,r as m,t as h}from"./hover-card-CL8-NNWd.js";var g,_,v,y,b,x,S,C,w;e((()=>{a(),r(),d(),s(),f(),g=t(),_={title:`Components/HoverCard`,component:h,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=216-2886`}},argTypes:{side:{control:`inline-radio`,options:[`top`,`right`,`bottom`,`left`],description:`Which side of the trigger the card opens on.`,table:{defaultValue:{summary:`bottom`}}}},args:{side:`bottom`}},v={render:({side:e})=>(0,g.jsxs)(h,{children:[(0,g.jsx)(m,{render:(0,g.jsx)(o,{variant:`link`,className:`px-0`,children:`@surfnet`})}),(0,g.jsx)(p,{side:e,children:(0,g.jsxs)(`div`,{className:`flex gap-3`,children:[(0,g.jsxs)(u,{children:[(0,g.jsx)(c,{src:`https://i.pravatar.cc/80?img=5`,alt:`@surfnet`}),(0,g.jsx)(l,{children:`SF`})]}),(0,g.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,g.jsx)(`p`,{className:`text-sm font-medium`,children:`@surfnet`}),(0,g.jsx)(`p`,{className:`text-sm text-foreground-subtle`,children:`Dutch collaborative organisation for IT in education and research.`}),(0,g.jsxs)(`div`,{className:`flex items-center gap-1 pt-1 text-xs text-foreground-subtle`,children:[(0,g.jsx)(i,{}),(0,g.jsx)(`span`,{children:`Joined December 2010`})]})]})]})})]})},y={args:{side:`top`},render:({side:e})=>(0,g.jsx)(`div`,{className:`flex items-center justify-center p-12`,children:(0,g.jsxs)(h,{children:[(0,g.jsx)(m,{render:(0,g.jsx)(o,{variant:`outline`,children:`Top`})}),(0,g.jsx)(p,{side:e,className:`w-48`,children:(0,g.jsx)(`p`,{className:`text-sm`,children:`Positioned on the top.`})})]})})},b={args:{side:`right`},render:({side:e})=>(0,g.jsx)(`div`,{className:`flex items-center justify-center p-12`,children:(0,g.jsxs)(h,{children:[(0,g.jsx)(m,{render:(0,g.jsx)(o,{variant:`outline`,children:`Right`})}),(0,g.jsx)(p,{side:e,className:`w-48`,children:(0,g.jsx)(`p`,{className:`text-sm`,children:`Positioned on the right.`})})]})})},x={args:{side:`bottom`},render:({side:e})=>(0,g.jsx)(`div`,{className:`flex items-center justify-center p-12`,children:(0,g.jsxs)(h,{children:[(0,g.jsx)(m,{render:(0,g.jsx)(o,{variant:`outline`,children:`Bottom`})}),(0,g.jsx)(p,{side:e,className:`w-48`,children:(0,g.jsx)(`p`,{className:`text-sm`,children:`Positioned on the bottom.`})})]})})},S={args:{side:`left`},render:({side:e})=>(0,g.jsx)(`div`,{className:`flex items-center justify-center p-12`,children:(0,g.jsxs)(h,{children:[(0,g.jsx)(m,{render:(0,g.jsx)(o,{variant:`outline`,children:`Left`})}),(0,g.jsx)(p,{side:e,className:`w-48`,children:(0,g.jsx)(`p`,{className:`text-sm`,children:`Positioned on the left.`})})]})})},C={render:({side:e})=>(0,g.jsxs)(`p`,{className:`max-w-sm text-sm`,children:[`Curve is maintained by`,` `,(0,g.jsxs)(h,{children:[(0,g.jsx)(m,{href:`#`,className:`font-medium underline underline-offset-4`,children:`SURF`}),(0,g.jsx)(p,{side:e,children:(0,g.jsx)(`p`,{className:`text-sm`,children:`SURF is the collaborative organisation for IT in Dutch education and research.`})})]}),`, providing a shared design system for React and Angular.`]})},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: ({
    side
  }) => <HoverCard>
      <HoverCardTrigger render={<Button variant="link" className="px-0">
            @surfnet
          </Button>} />
      <HoverCardContent side={side}>
        <div className="flex gap-3">
          <Avatar>
            <AvatarImage src="https://i.pravatar.cc/80?img=5" alt="@surfnet" />
            <AvatarFallback>SF</AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium">@surfnet</p>
            <p className="text-sm text-foreground-subtle">
              Dutch collaborative organisation for IT in education and research.
            </p>
            <div className="flex items-center gap-1 pt-1 text-xs text-foreground-subtle">
              <CalendarBlankIcon />
              <span>Joined December 2010</span>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
}`,...v.parameters?.docs?.source},description:{story:`A profile preview shown when hovering (or focusing) the trigger.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    side: 'top'
  },
  render: ({
    side
  }) => <div className="flex items-center justify-center p-12">
      <HoverCard>
        <HoverCardTrigger render={<Button variant="outline">Top</Button>} />
        <HoverCardContent side={side} className="w-48">
          <p className="text-sm">Positioned on the top.</p>
        </HoverCardContent>
      </HoverCard>
    </div>
}`,...y.parameters?.docs?.source},description:{story:`HoverCard opens above the trigger.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    side: 'right'
  },
  render: ({
    side
  }) => <div className="flex items-center justify-center p-12">
      <HoverCard>
        <HoverCardTrigger render={<Button variant="outline">Right</Button>} />
        <HoverCardContent side={side} className="w-48">
          <p className="text-sm">Positioned on the right.</p>
        </HoverCardContent>
      </HoverCard>
    </div>
}`,...b.parameters?.docs?.source},description:{story:`HoverCard opens to the right of the trigger.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    side: 'bottom'
  },
  render: ({
    side
  }) => <div className="flex items-center justify-center p-12">
      <HoverCard>
        <HoverCardTrigger render={<Button variant="outline">Bottom</Button>} />
        <HoverCardContent side={side} className="w-48">
          <p className="text-sm">Positioned on the bottom.</p>
        </HoverCardContent>
      </HoverCard>
    </div>
}`,...x.parameters?.docs?.source},description:{story:`HoverCard opens below the trigger.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    side: 'left'
  },
  render: ({
    side
  }) => <div className="flex items-center justify-center p-12">
      <HoverCard>
        <HoverCardTrigger render={<Button variant="outline">Left</Button>} />
        <HoverCardContent side={side} className="w-48">
          <p className="text-sm">Positioned on the left.</p>
        </HoverCardContent>
      </HoverCard>
    </div>
}`,...S.parameters?.docs?.source},description:{story:`HoverCard opens to the left of the trigger.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: ({
    side
  }) => <p className="max-w-sm text-sm">
      Curve is maintained by{' '}
      <HoverCard>
        <HoverCardTrigger href="#" className="font-medium underline underline-offset-4">
          SURF
        </HoverCardTrigger>
        <HoverCardContent side={side}>
          <p className="text-sm">
            SURF is the collaborative organisation for IT in Dutch education and research.
          </p>
        </HoverCardContent>
      </HoverCard>
      , providing a shared design system for React and Angular.
    </p>
}`,...C.parameters?.docs?.source},description:{story:`The trigger renders an anchor by default, so inline text links work without extra markup.`,...C.parameters?.docs?.description}}},w=[`Default`,`SideTop`,`SideRight`,`SideBottom`,`SideLeft`,`TextTrigger`]}))();export{v as Default,x as SideBottom,S as SideLeft,b as SideRight,y as SideTop,C as TextTrigger,w as __namedExportsOrder,_ as default};