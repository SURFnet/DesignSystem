import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-DbYHg07w.js";import{kt as n,t as r}from"./dist-CtsYJBUZ.js";import{a as i,c as a,d as o,f as s,h as c,i as l,l as u,m as d,n as f,o as p,p as m,r as h,s as g,t as _,u as v}from"./context-menu-KGR8Ps9O.js";var y,b,x,S,C,w,T,E;e((()=>{r(),c(),y=t(),b={title:`Components/ContextMenu`,tags:[`a11y-gap`],component:_,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=430-18718&t=vT3gKkMDSpQaeqci-4`}}},x=`flex h-32 w-64 items-center justify-center rounded-md border border-dashed text-sm text-foreground-subtle select-none`,S={render:()=>(0,y.jsxs)(_,{children:[(0,y.jsx)(d,{className:x,children:`Right click here`}),(0,y.jsxs)(h,{className:`w-48`,children:[(0,y.jsxs)(l,{children:[(0,y.jsx)(p,{children:`My account`}),(0,y.jsxs)(i,{children:[`Profile`,(0,y.jsx)(v,{children:`⇧⌘P`})]}),(0,y.jsx)(i,{children:`Settings`})]}),(0,y.jsx)(u,{}),(0,y.jsx)(i,{variant:`destructive`,children:`Delete`})]})]})},C={render:()=>(0,y.jsxs)(_,{children:[(0,y.jsx)(d,{className:x,children:`Right click here`}),(0,y.jsx)(h,{className:`w-44`,children:(0,y.jsxs)(l,{children:[(0,y.jsx)(p,{children:`Toggle columns`}),(0,y.jsx)(f,{checked:!0,children:`Name`}),(0,y.jsx)(f,{checked:!0,children:`Category`}),(0,y.jsx)(f,{children:`Status`})]})})]})},w={render:()=>(0,y.jsxs)(_,{children:[(0,y.jsx)(d,{className:x,children:`Right click here`}),(0,y.jsx)(h,{className:`w-44`,children:(0,y.jsxs)(g,{defaultValue:`list`,children:[(0,y.jsx)(p,{children:`View`}),(0,y.jsx)(a,{value:`list`,children:`List`}),(0,y.jsx)(a,{value:`grid`,children:`Grid`}),(0,y.jsx)(a,{value:`board`,children:`Board`})]})})]})},T={render:()=>(0,y.jsxs)(_,{children:[(0,y.jsx)(d,{className:x,children:`Right click here`}),(0,y.jsxs)(h,{className:`w-48`,children:[(0,y.jsx)(i,{children:`Back`}),(0,y.jsx)(i,{children:`Forward`}),(0,y.jsx)(u,{}),(0,y.jsxs)(o,{children:[(0,y.jsx)(m,{children:`More tools`}),(0,y.jsxs)(s,{children:[(0,y.jsx)(i,{children:`Save page as…`}),(0,y.jsx)(i,{children:`Create shortcut…`}),(0,y.jsx)(i,{children:`Developer tools`})]})]})]})]})},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <ContextMenu>
      <ContextMenuTrigger className={triggerAreaClassName}>Right click here</ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuGroup>
          <ContextMenuLabel>My account</ContextMenuLabel>
          <ContextMenuItem>
            Profile
            <ContextMenuShortcut>⇧⌘P</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem>Settings</ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
}`,...S.parameters?.docs?.source},description:{story:`Right-click the area to reveal a menu with a label, grouped items, and a destructive action.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <ContextMenu>
      <ContextMenuTrigger className={triggerAreaClassName}>Right click here</ContextMenuTrigger>
      <ContextMenuContent className="w-44">
        <ContextMenuGroup>
          <ContextMenuLabel>Toggle columns</ContextMenuLabel>
          <ContextMenuCheckboxItem checked>Name</ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem checked>Category</ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem>Status</ContextMenuCheckboxItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
}`,...C.parameters?.docs?.source},description:{story:`Checkbox items for toggling options.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <ContextMenu>
      <ContextMenuTrigger className={triggerAreaClassName}>Right click here</ContextMenuTrigger>
      <ContextMenuContent className="w-44">
        <ContextMenuRadioGroup defaultValue="list">
          <ContextMenuLabel>View</ContextMenuLabel>
          <ContextMenuRadioItem value="list">List</ContextMenuRadioItem>
          <ContextMenuRadioItem value="grid">Grid</ContextMenuRadioItem>
          <ContextMenuRadioItem value="board">Board</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
      </ContextMenuContent>
    </ContextMenu>
}`,...w.parameters?.docs?.source},description:{story:`Radio items for choosing a single option from a set.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <ContextMenu>
      <ContextMenuTrigger className={triggerAreaClassName}>Right click here</ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>Back</ContextMenuItem>
        <ContextMenuItem>Forward</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuSub>
          <ContextMenuSubTrigger>More tools</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Save page as…</ContextMenuItem>
            <ContextMenuItem>Create shortcut…</ContextMenuItem>
            <ContextMenuItem>Developer tools</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
      </ContextMenuContent>
    </ContextMenu>
}`,...T.parameters?.docs?.source},description:{story:`A submenu nested inside the main menu, opened via a sub-trigger item.`,...T.parameters?.docs?.description}}},E=[`Default`,`WithCheckboxItems`,`WithRadioItems`,`WithSubmenu`]}))();export{S as Default,C as WithCheckboxItems,w as WithRadioItems,T as WithSubmenu,E as __namedExportsOrder,b as default};