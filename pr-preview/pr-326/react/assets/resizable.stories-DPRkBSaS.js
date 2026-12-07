import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-BW-BsKvl.js";import{R as n,t as r}from"./dist-CYGS2nmy.js";import{i,n as a,r as o,t as s}from"./resizable-CWmReYhG.js";var c,l,u,d,f,p,m;e((()=>{r(),i(),c=t(),l={title:`Components/Resizable`,component:o,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=296-243`}},argTypes:{orientation:{control:`inline-radio`,options:n.props.directions,description:n.props.directions.map(e=>`\`${e}\` — ${n.docs.directions[e]}`).join(`

`),table:{defaultValue:{summary:n.defaults.directions}}}},args:{orientation:n.defaults.directions}},u={render:e=>(0,c.jsx)(`div`,{className:`h-64 w-full max-w-md`,children:(0,c.jsxs)(o,{...e,className:`h-full w-full rounded-lg border`,children:[(0,c.jsx)(a,{defaultSize:50,children:(0,c.jsx)(`div`,{className:`flex h-full items-center justify-center p-6`,children:(0,c.jsx)(`span`,{className:`font-mono text-sm`,children:`One`})})}),(0,c.jsx)(s,{withHandle:!0}),(0,c.jsx)(a,{defaultSize:50,children:(0,c.jsx)(`div`,{className:`flex h-full items-center justify-center p-6`,children:(0,c.jsx)(`span`,{className:`font-mono text-sm`,children:`Two`})})})]})})},d={args:{orientation:`vertical`},render:e=>(0,c.jsx)(`div`,{className:`h-64 w-full max-w-md`,children:(0,c.jsxs)(o,{...e,className:`h-full w-full rounded-lg border`,children:[(0,c.jsx)(a,{defaultSize:50,children:(0,c.jsx)(`div`,{className:`flex h-full items-center justify-center p-6`,children:(0,c.jsx)(`span`,{className:`font-mono text-sm`,children:`Top`})})}),(0,c.jsx)(s,{withHandle:!0}),(0,c.jsx)(a,{defaultSize:50,children:(0,c.jsx)(`div`,{className:`flex h-full items-center justify-center p-6`,children:(0,c.jsx)(`span`,{className:`font-mono text-sm`,children:`Bottom`})})})]})})},f={render:e=>(0,c.jsx)(`div`,{className:`h-80 w-full max-w-3xl`,children:(0,c.jsxs)(o,{...e,className:`h-full w-full rounded-lg border`,children:[(0,c.jsx)(a,{defaultSize:20,minSize:15,children:(0,c.jsxs)(`div`,{className:`flex h-full min-w-0 flex-col gap-1 p-4`,children:[(0,c.jsx)(`span`,{className:`truncate text-sm font-medium`,children:`Sidebar`}),(0,c.jsx)(`span`,{className:`truncate text-xs text-foreground-subtle`,children:`Navigation`})]})}),(0,c.jsx)(s,{withHandle:!0}),(0,c.jsx)(a,{defaultSize:55,children:(0,c.jsxs)(o,{orientation:`vertical`,children:[(0,c.jsx)(a,{defaultSize:70,children:(0,c.jsx)(`div`,{className:`flex h-full items-center justify-center p-4`,children:(0,c.jsx)(`span`,{className:`text-sm font-medium`,children:`Content`})})}),(0,c.jsx)(s,{withHandle:!0}),(0,c.jsx)(a,{defaultSize:30,children:(0,c.jsx)(`div`,{className:`flex h-full items-center justify-center p-4`,children:(0,c.jsx)(`span`,{className:`text-xs text-foreground-subtle`,children:`Console`})})})]})}),(0,c.jsx)(s,{withHandle:!0}),(0,c.jsx)(a,{defaultSize:25,minSize:15,children:(0,c.jsxs)(`div`,{className:`flex h-full min-w-0 flex-col gap-1 p-4`,children:[(0,c.jsx)(`span`,{className:`truncate text-sm font-medium`,children:`Inspector`}),(0,c.jsx)(`span`,{className:`truncate text-xs text-foreground-subtle`,children:`Properties`})]})})]})})},p={render:e=>(0,c.jsx)(`div`,{className:`h-64 w-full max-w-md`,children:(0,c.jsxs)(o,{...e,className:`h-full w-full rounded-lg border`,children:[(0,c.jsx)(a,{defaultSize:50,children:(0,c.jsx)(`div`,{className:`flex h-full items-center justify-center p-6`,children:(0,c.jsx)(`span`,{className:`font-mono text-sm`,children:`One`})})}),(0,c.jsx)(s,{}),(0,c.jsx)(a,{defaultSize:50,children:(0,c.jsx)(`div`,{className:`flex h-full items-center justify-center p-6`,children:(0,c.jsx)(`span`,{className:`font-mono text-sm`,children:`Two`})})})]})})},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <div className="h-64 w-full max-w-md">
      <ResizablePanelGroup {...args} className="h-full w-full rounded-lg border">
        <ResizablePanel defaultSize={50}>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-mono text-sm">One</span>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={50}>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-mono text-sm">Two</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
}`,...u.parameters?.docs?.source},description:{story:"Two panels split side by side; tweak `orientation` via the controls.",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical'
  },
  render: args => <div className="h-64 w-full max-w-md">
      <ResizablePanelGroup {...args} className="h-full w-full rounded-lg border">
        <ResizablePanel defaultSize={50}>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-mono text-sm">Top</span>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={50}>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-mono text-sm">Bottom</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
}`,...d.parameters?.docs?.source},description:{story:`Panels stacked top to bottom instead of side by side.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => <div className="h-80 w-full max-w-3xl">
      <ResizablePanelGroup {...args} className="h-full w-full rounded-lg border">
        <ResizablePanel defaultSize={20} minSize={15}>
          <div className="flex h-full min-w-0 flex-col gap-1 p-4">
            <span className="truncate text-sm font-medium">Sidebar</span>
            <span className="truncate text-xs text-foreground-subtle">Navigation</span>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={55}>
          <ResizablePanelGroup orientation="vertical">
            <ResizablePanel defaultSize={70}>
              <div className="flex h-full items-center justify-center p-4">
                <span className="text-sm font-medium">Content</span>
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={30}>
              <div className="flex h-full items-center justify-center p-4">
                <span className="text-xs text-foreground-subtle">Console</span>
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={25} minSize={15}>
          <div className="flex h-full min-w-0 flex-col gap-1 p-4">
            <span className="truncate text-sm font-medium">Inspector</span>
            <span className="truncate text-xs text-foreground-subtle">Properties</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
}`,...f.parameters?.docs?.source},description:{story:`A realistic composed layout: a sidebar and inspector flank a main content area, which
itself nests a vertical group to split content from a console.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <div className="h-64 w-full max-w-md">
      <ResizablePanelGroup {...args} className="h-full w-full rounded-lg border">
        <ResizablePanel defaultSize={50}>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-mono text-sm">One</span>
          </div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize={50}>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-mono text-sm">Two</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
}`,...p.parameters?.docs?.source},description:{story:`Handles without the visible grip, for a more minimal seam between panels.`,...p.parameters?.docs?.description}}},m=[`Default`,`Vertical`,`ComposedLayout`,`WithoutHandleGrip`]}))();export{f as ComposedLayout,u as Default,d as Vertical,p as WithoutHandleGrip,m as __namedExportsOrder,l as default};