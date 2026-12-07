import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-DysCFSyU.js";import{D as n,O as r,t as i}from"./dist-CtsYJBUZ.js";import{at as a,d as o,k as s,rt as c,t as l}from"./index.es-BWGCw8Yp.js";import{_ as u,a as d,c as f,d as p,f as m,g as h,h as g,i as _,l as v,m as y,n as b,o as x,p as S,r as C,s as w,t as T,u as E}from"./sidebar-DRPcEiFX.js";var D,O,k,A,j,M;e((()=>{i(),l(),u(),D=t(),O={title:`Components/Sidebar`,component:T,parameters:{layout:`fullscreen`,docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=25594-28607`}},argTypes:{side:{control:`inline-radio`,options:[`left`,`right`],description:`Which edge of the screen the sidebar sits on.`,table:{defaultValue:{summary:`left`}}},variant:{control:`inline-radio`,options:[`sidebar`,`floating`,`inset`],description:`Visual style: flush against the edge, floating, or inset next to the content.`,table:{defaultValue:{summary:`sidebar`}}},collapsible:{control:`inline-radio`,options:[`offcanvas`,`icon`,`none`],description:`How the sidebar collapses: slide off screen, shrink to an icon rail, or not at all.`,table:{defaultValue:{summary:`offcanvas`}}}},args:{side:`left`,variant:`sidebar`,collapsible:`offcanvas`}},k=[{title:`Dashboard`,icon:a,active:!0},{title:`Apps`,icon:s},{title:`Users`,icon:o}],A={args:{collapsible:`icon`},render:e=>(0,D.jsxs)(g,{children:[(0,D.jsxs)(T,{...e,children:[(0,D.jsx)(w,{children:(0,D.jsx)(v,{children:(0,D.jsx)(p,{children:(0,D.jsxs)(E,{size:`lg`,children:[(0,D.jsx)(s,{}),(0,D.jsx)(`span`,{children:`App catalog`})]})})})}),(0,D.jsx)(b,{children:(0,D.jsxs)(_,{children:[(0,D.jsx)(x,{children:`Platform`}),(0,D.jsx)(d,{children:(0,D.jsx)(v,{children:k.map(e=>(0,D.jsxs)(p,{children:[(0,D.jsxs)(E,{isActive:e.active,tooltip:e.title,children:[(0,D.jsx)(e.icon,{}),(0,D.jsx)(`span`,{children:e.title})]}),e.title===`Apps`&&(0,D.jsxs)(m,{children:[(0,D.jsx)(y,{children:(0,D.jsx)(S,{children:`Catalog`})}),(0,D.jsx)(y,{children:(0,D.jsx)(S,{children:`Installed`})})]})]},e.title))})})]})}),(0,D.jsx)(C,{children:(0,D.jsx)(v,{children:(0,D.jsx)(p,{children:(0,D.jsxs)(E,{tooltip:`Settings`,children:[(0,D.jsx)(c,{}),(0,D.jsx)(`span`,{children:`Settings`})]})})})})]}),(0,D.jsxs)(f,{children:[(0,D.jsxs)(`header`,{className:`flex h-12 items-center gap-2 border-b px-4`,children:[(0,D.jsx)(h,{}),(0,D.jsx)(`span`,{className:`text-sm font-medium`,children:`App catalog`})]}),(0,D.jsx)(`div`,{className:`p-4 text-sm text-foreground-subtle`,children:`Page content goes here.`})]})]})},j={parameters:{controls:{disable:!0}},render:()=>(0,D.jsx)(g,{children:(0,D.jsx)(T,{collapsible:`none`,className:`w-64 border-r`,children:(0,D.jsxs)(b,{children:[(0,D.jsxs)(_,{children:[(0,D.jsx)(x,{children:`Variants`}),(0,D.jsx)(d,{children:(0,D.jsx)(v,{children:r.props.variants.map(e=>(0,D.jsx)(p,{children:(0,D.jsxs)(E,{variant:e,title:r.docs.variants[e],children:[(0,D.jsx)(s,{}),(0,D.jsx)(`span`,{children:e})]})},e))})})]}),(0,D.jsxs)(_,{children:[(0,D.jsx)(x,{children:`Sizes`}),(0,D.jsx)(d,{children:(0,D.jsx)(v,{children:r.props.sizes.map(e=>(0,D.jsx)(p,{children:(0,D.jsxs)(E,{size:e,title:r.docs.sizes[e],children:[(0,D.jsx)(s,{}),(0,D.jsx)(`span`,{children:e})]})},e))})})]})]})})})},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    collapsible: 'icon'
  },
  render: args => <SidebarProvider>
      <Sidebar {...args}>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg">
                <SquaresFourIcon />
                <span>App catalog</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {nav.map(item => <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton isActive={item.active} tooltip={item.title}>
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                    {item.title === 'Apps' && <SidebarMenuSub>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton>Catalog</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton>Installed</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      </SidebarMenuSub>}
                  </SidebarMenuItem>)}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings">
                <GearIcon />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <span className="text-sm font-medium">App catalog</span>
        </header>
        <div className="p-4 text-sm text-foreground-subtle">Page content goes here.</div>
      </SidebarInset>
    </SidebarProvider>
}`,...A.parameters?.docs?.source},description:{story:`A full sidebar with a collapsible icon rail, grouped menu, submenu, and trigger.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <SidebarProvider>
      <Sidebar collapsible="none" className="w-64 border-r">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Variants</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {sidebarMenuButtonContract.props.variants.map(variant => <SidebarMenuItem key={variant}>
                    <SidebarMenuButton variant={variant} title={sidebarMenuButtonContract.docs.variants[variant]}>
                      <SquaresFourIcon />
                      <span>{variant}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>)}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Sizes</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {sidebarMenuButtonContract.props.sizes.map(size => <SidebarMenuItem key={size}>
                    <SidebarMenuButton size={size} title={sidebarMenuButtonContract.docs.sizes[size]}>
                      <SquaresFourIcon />
                      <span>{size}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>)}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
}`,...j.parameters?.docs?.source},description:{story:"The `SidebarMenuButton` variants and sizes declared in the contract.",...j.parameters?.docs?.description}}},M=[`Default`,`MenuButtonVariants`]}))();export{A as Default,j as MenuButtonVariants,M as __namedExportsOrder,O as default};