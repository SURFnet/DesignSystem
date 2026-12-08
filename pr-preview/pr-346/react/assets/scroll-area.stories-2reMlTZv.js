import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-DbgRB3wW.js";import{I as n,t as r}from"./dist-CtsYJBUZ.js";import{t as i}from"./separator-DdIC2Lrt.js";import{t as a}from"./separator-BWAAFpeF.js";import{n as o,r as s,t as c}from"./scroll-area-BR246K3w.js";var l,u,d,f,p,m;e((()=>{r(),a(),s(),l=t(),u={title:`Components/ScrollArea`,component:c,parameters:{docs:{description:{component:n.docs.description}},design:{type:`figma`,url:`https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=296-207`}}},d=Array.from({length:50}).map((e,t,n)=>`v1.2.0-beta.${n.length-t}`),f={render:e=>(0,l.jsx)(c,{...e,className:`h-72 w-48 rounded-md border`,children:(0,l.jsxs)(`div`,{className:`p-4`,children:[(0,l.jsx)(`h4`,{className:`mb-4 text-sm leading-none font-medium`,children:`Tags`}),d.map(e=>(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`div`,{className:`text-sm`,children:e}),(0,l.jsx)(i,{className:`my-2`})]},e))]})})},p={render:e=>(0,l.jsxs)(c,{...e,className:`w-96 rounded-md border whitespace-nowrap`,children:[(0,l.jsx)(`div`,{className:`flex w-max gap-4 p-4`,children:[`Ornella Binni`,`Tom Byrom`,`Vladimir Malyavko`].map(e=>(0,l.jsxs)(`figure`,{className:`shrink-0`,children:[(0,l.jsx)(`div`,{className:`flex aspect-[3/4] h-40 items-center justify-center rounded-md bg-background-base text-xs text-foreground-subtle`,children:`Artwork`}),(0,l.jsxs)(`figcaption`,{className:`pt-2 text-xs text-foreground-subtle`,children:[`Photo by `,(0,l.jsx)(`span`,{className:`font-semibold text-foreground`,children:e})]})]},e))}),(0,l.jsx)(o,{orientation:`horizontal`})]})},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => <ScrollArea {...args} className="h-72 w-48 rounded-md border">
      <div className="p-4">
        <h4 className="mb-4 text-sm leading-none font-medium">Tags</h4>
        {tags.map(tag => <div key={tag}>
            <div className="text-sm">{tag}</div>
            <Separator className="my-2" />
          </div>)}
      </div>
    </ScrollArea>
}`,...f.parameters?.docs?.source},description:{story:`A vertical scroll area constraining a long list of tags.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <ScrollArea {...args} className="w-96 rounded-md border whitespace-nowrap">
      <div className="flex w-max gap-4 p-4">
        {['Ornella Binni', 'Tom Byrom', 'Vladimir Malyavko'].map(artist => <figure key={artist} className="shrink-0">
            <div className="flex aspect-[3/4] h-40 items-center justify-center rounded-md bg-background-base text-xs text-foreground-subtle">
              Artwork
            </div>
            <figcaption className="pt-2 text-xs text-foreground-subtle">
              Photo by <span className="font-semibold text-foreground">{artist}</span>
            </figcaption>
          </figure>)}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
}`,...p.parameters?.docs?.source},description:{story:'`ScrollBar orientation="horizontal"` swaps in a horizontal track — pair it with a\n`whitespace-nowrap` and `flex w-max` content wrapper so the row doesn\'t collapse.',...p.parameters?.docs?.description}}},m=[`Default`,`Horizontal`]}))();export{f as Default,p as Horizontal,m as __namedExportsOrder,u as default};