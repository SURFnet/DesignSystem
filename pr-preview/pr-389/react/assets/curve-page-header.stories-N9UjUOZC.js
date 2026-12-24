import{i as e}from"./preload-helper-xPQekRTU.js";import{o as t}from"./iframe-CmFOXUG1.js";import{jt as n,t as r}from"./dist-BKVXTq3l.js";import{U as i,nt as a,pt as o,t as s,z as c}from"./index.es-Ltmoyixd.js";import{t as l}from"./badge-C463kwDj.js";import{a as u,i as d,o as f,r as p,s as m,t as h}from"./breadcrumb-D7XtEc6a.js";import{t as g}from"./badge-5-CviojZ.js";import{a as _,c as v,d as y,i as b,l as x,n as S,o as C,r as w,s as T,t as E,u as D}from"./curve-page-header-DdR6d-er.js";var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X;e((()=>{s(),r(),g(),y(),D(),O=t(),k=[{id:`view`,label:`View`,icon:o},{id:`share`,label:`Share`,icon:c},{id:`edit`,label:`Edit`,icon:i},{id:`publish`,label:`Publish`,primary:!0}],A=[{value:`overview`,label:`Overview`},{value:`settings`,label:`Settings`},{value:`members`,label:`Members`},{value:`activity`,label:`Activity`}],j=e=>console.log(`Action triggered:`,e.id),M=(0,O.jsx)(h,{children:(0,O.jsxs)(u,{children:[(0,O.jsx)(p,{children:(0,O.jsx)(d,{href:`#`,children:`Home`})}),(0,O.jsx)(m,{}),(0,O.jsx)(p,{children:(0,O.jsx)(d,{href:`#`,children:`Apps`})}),(0,O.jsx)(m,{}),(0,O.jsx)(p,{children:(0,O.jsx)(f,{children:`App catalog`})})]})}),N=(0,O.jsx)(x,{children:`App catalog`}),P=(0,O.jsxs)(w,{children:[(0,O.jsx)(l,{variant:`success`,children:`Published`}),(0,O.jsx)(l,{variant:`secondary`,children:`SURFconext`})]}),F=(0,O.jsx)(_,{children:`Browse, connect and manage the applications that are available to your institution.`}),I=(0,O.jsx)(C,{children:(0,O.jsx)(a,{"aria-hidden":`true`,size:36})}),L=e=>(0,O.jsx)(v,{children:A.map(t=>(0,O.jsx)(T,{href:`#${t.value}`,active:t.value===e,children:t.label},t.value))}),R=(0,O.jsxs)(E,{children:[M,I,(0,O.jsxs)(b,{children:[N,P,F]}),(0,O.jsx)(S,{actions:k,onActionTriggered:j}),L(`overview`)]}),z={title:`Components/CurvePageHeader`,component:E,parameters:{layout:`padded`,docs:{description:{component:n.docs.description}}}},B={render:()=>R},V={render:()=>(0,O.jsx)(E,{children:(0,O.jsx)(b,{children:N})})},H={render:()=>(0,O.jsx)(E,{children:(0,O.jsxs)(b,{children:[N,F]})})},U={render:()=>(0,O.jsxs)(E,{children:[M,(0,O.jsxs)(b,{children:[N,F]})]})},W={tags:[`!autodocs`],render:()=>(0,O.jsxs)(E,{children:[(0,O.jsx)(C,{variant:`icon`,children:(0,O.jsx)(a,{"aria-hidden":`true`})}),(0,O.jsx)(b,{children:(0,O.jsx)(x,{children:`Icon media`})})]})},G={tags:[`!autodocs`],render:()=>(0,O.jsxs)(E,{children:[(0,O.jsx)(C,{variant:`image`,children:(0,O.jsx)(`img`,{src:`https://github.com/shadcn.png`,alt:``})}),(0,O.jsx)(b,{children:(0,O.jsx)(x,{children:`Image media`})})]})},K={render:()=>(0,O.jsx)(E,{children:(0,O.jsxs)(b,{children:[N,P,F]})})},q={render:()=>(0,O.jsxs)(E,{children:[(0,O.jsxs)(b,{children:[N,F]}),(0,O.jsx)(S,{actions:k,onActionTriggered:j})]})},J={render:()=>(0,O.jsxs)(E,{children:[(0,O.jsxs)(b,{children:[N,F]}),L(`settings`)]})},Y={render:()=>(0,O.jsx)(`div`,{className:`max-w-sm`,children:R})},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => fullHeader
}`,...B.parameters?.docs?.source},description:{story:`Every part in place.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => <CurvePageHeader>
      <CurvePageHeaderContent>{title}</CurvePageHeaderContent>
    </CurvePageHeader>
}`,...V.parameters?.docs?.source},description:{story:`Only the title: the one part that is always required.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => <CurvePageHeader>
      <CurvePageHeaderContent>
        {title}
        {description}
      </CurvePageHeaderContent>
    </CurvePageHeader>
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => <CurvePageHeader>
      {crumbs}
      <CurvePageHeaderContent>
        {title}
        {description}
      </CurvePageHeaderContent>
    </CurvePageHeader>
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  render: () => <CurvePageHeader>
      <CurvePageHeaderMedia variant="icon">
        <GlobeIcon aria-hidden="true" />
      </CurvePageHeaderMedia>
      <CurvePageHeaderContent>
        <CurvePageHeaderTitle>Icon media</CurvePageHeaderTitle>
      </CurvePageHeaderContent>
    </CurvePageHeader>
}`,...W.parameters?.docs?.source},description:{story:`Icon media variant — adds a muted tile background.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  render: () => <CurvePageHeader>
      <CurvePageHeaderMedia variant="image">
        <img src="https://github.com/shadcn.png" alt="" />
      </CurvePageHeaderMedia>
      <CurvePageHeaderContent>
        <CurvePageHeaderTitle>Image media</CurvePageHeaderTitle>
      </CurvePageHeaderContent>
    </CurvePageHeader>
}`,...G.parameters?.docs?.source},description:{story:`Image media variant — crops a square thumbnail.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => <CurvePageHeader>
      <CurvePageHeaderContent>
        {title}
        {badges}
        {description}
      </CurvePageHeaderContent>
    </CurvePageHeader>
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <CurvePageHeader>
      <CurvePageHeaderContent>
        {title}
        {description}
      </CurvePageHeaderContent>
      <CurvePageHeaderActions actions={actions} onActionTriggered={logAction} />
    </CurvePageHeader>
}`,...q.parameters?.docs?.source},description:{story:`Secondary actions are ghost buttons with an icon; the primary action is on the right.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => <CurvePageHeader>
      <CurvePageHeaderContent>
        {title}
        {description}
      </CurvePageHeaderContent>
      {tabNav('settings')}
    </CurvePageHeader>
}`,...J.parameters?.docs?.source},description:{story:'Tabs are page-level navigation links. The `active` one gets `aria-current="page"`.',...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <div className="max-w-sm">{fullHeader}</div>
}`,...Y.parameters?.docs?.source},description:{story:`In a narrow container the actions move below the description. The primary action comes
first, then one secondary action; the rest are in the "More actions" menu.`,...Y.parameters?.docs?.description}}},X=[`Default`,`TitleOnly`,`WithDescription`,`WithBreadcrumbs`,`MediaVariantIcon`,`MediaVariantImage`,`WithBadges`,`WithActions`,`WithTabs`,`Narrow`]}))();export{B as Default,W as MediaVariantIcon,G as MediaVariantImage,Y as Narrow,V as TitleOnly,q as WithActions,K as WithBadges,U as WithBreadcrumbs,H as WithDescription,J as WithTabs,X as __namedExportsOrder,z as default};